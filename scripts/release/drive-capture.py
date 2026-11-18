#!/usr/bin/env python3
"""Coordinate isolated fixture setup with Apple's XCTest runner.
All UI actions and screenshots run through XCTest, simctl, or Device Hub.
"""
import argparse,http.server,json,pathlib,plistlib,shutil,subprocess,threading,time,urllib.parse,unicodedata,os,struct
ROOT=pathlib.Path(__file__).resolve().parents[2]
OUT=ROOT/'build/release-2.10'
parser=argparse.ArgumentParser()
parser.add_argument('--pose',choices=['outer','inner','phone','tablet'],required=True)
parser.add_argument('--locales',nargs='+',default=['en-US'])
parser.add_argument('--no-server',action='store_true')
parser.add_argument('--scenes',nargs='+',default=['01-saved-text','02-keyboard','03-organize','04-search','05-widgets','06-editor'])
parser.add_argument('--test',default='testCaptureRelease')
parser.add_argument('--widgets',choices=['manual','skip'],default='manual')
args=parser.parse_args()
udid=os.environ.get('SNIPPETA_RELEASE_DEVICE') or (OUT/'evidence/studio-device.txt').read_text().strip()
devices=json.loads(subprocess.check_output(['xcrun','simctl','list','devices','-j']))
assert any(d['udid']==udid and d['name'] in ['Snippeta 2.10 Release Studio','Snippeta 2.10 Phone QA','Snippeta 2.10 iPad QA'] for a in devices['devices'].values() for d in a),'Refusing to automate a non-release device'
copy=json.loads((OUT/'metadata/metadata.json').read_text())
class Handler(http.server.BaseHTTPRequestHandler):
 def do_GET(self):
  locale=urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query).get('locale',['en-US'])[0]
  d=copy[locale]
  labels={'en':('Write a reply','Draft','Your saved text, ready to paste.'),'fr':('Rédiger une réponse','Brouillon','Vos textes enregistrés, prêts à coller.'),'de':('Eine Antwort schreiben','Entwurf','Gespeicherte Texte, bereit zum Einfügen.'),'ja':('返信を書く','下書き','保存した文章を、すぐに貼り付け。'),'pt':('Escrever uma resposta','Rascunho','Seus textos salvos, prontos para colar.'),'es':('Escribe una respuesta','Borrador','Tus textos guardados, listos para pegar.')}[d['language']]
  body=f'''<!doctype html><html lang="{d['language']}"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{labels[0]}</title><style>body{{margin:0;background:#fff9f4;color:#232733;font:18px -apple-system,sans-serif;padding:16px}}h1{{font-size:28px;margin:0 0 10px}}p{{color:#686f79;line-height:1.4}}textarea{{box-sizing:border-box;width:100%;height:160px;padding:18px;border:1px solid #e5dacf;border-radius:18px;background:white;color:#232733;font:19px -apple-system,sans-serif;line-height:1.5}}@media(min-height:800px){{textarea{{height:300px}}}}</style><textarea aria-label="{labels[1]}" placeholder="{labels[1]}"></textarea></html>'''.encode()
  self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8');self.send_header('Content-Length',str(len(body)));self.end_headers();self.wfile.write(body)
 def log_message(self,*_):pass
server=None
if not args.no_server:
 server=http.server.ThreadingHTTPServer(('127.0.0.1',8765),Handler)
 threading.Thread(target=server.serve_forever,daemon=True).start()
command=['xcodebuild','-project',str(OUT/'ReleaseCapture/ReleaseCapture.xcodeproj'),'-scheme','ReleaseCapture','-destination','platform=iOS Simulator,id='+udid,'-derivedDataPath',str(OUT/('ReleaseCapture/DerivedData' if args.pose in ['outer','inner'] else 'ReleaseCapture/DerivedData-'+args.pose)),'-parallel-testing-enabled','NO','-collect-test-diagnostics','never','-maximum-concurrent-test-simulator-destinations','1','ONLY_ACTIVE_ARCH=YES','-only-testing:ReleaseUITests/ReleaseUITests/'+args.test,'-resultBundlePath',str(OUT/f'evidence/capture-{args.pose}-{int(time.time())}.xcresult'),'test']
log=OUT/f'evidence/capture-{args.pose}.log'
handled=set(); docs=None; configured=False; started=time.time()
def sync_captures(source):
 if not source.exists():return
 for captured in source.rglob('*'):
  if not captured.is_file() or captured.stat().st_mtime < started:continue
  target=OUT/'captures'/captured.relative_to(source)
  if target.exists() and target.stat().st_mtime_ns==captured.stat().st_mtime_ns and target.stat().st_size==captured.stat().st_size:continue
  target.parent.mkdir(parents=True,exist_ok=True)
  shutil.copy2(captured,target)
with log.open('w') as stream:
 process=subprocess.Popen(command,cwd=ROOT,stdout=stream,stderr=subprocess.STDOUT)
 while process.poll() is None:
  if docs is None or not configured:
   found=subprocess.run(['xcrun','simctl','get_app_container',udid,'codes.kg.snippeta.ReleaseUITests.xctrunner','data'],capture_output=True,text=True)
   if found.returncode==0:docs=pathlib.Path(found.stdout.strip())/'Documents';docs.mkdir(exist_ok=True)
  if docs is not None:
   request=docs/'capture-request.json'
   if request.exists():
    try:r=json.loads(request.read_text())
    except json.JSONDecodeError:r={}
    if r.get('id') and r['id'] not in handled and request.stat().st_mtime >= started:
     handled.add(r['id']);action=r['action'];params=r['parameters'];result={}
     print('CAPTURE_ACTION',action,params,flush=True)
     try:
      if action=='config':
       configured=True
       result={'pose':args.pose,'locales':args.locales,'copy':copy,'scenes':args.scenes}
      elif action=='fixture':
       cmd=['python3',str(ROOT/'scripts/release/seed-screenshot-fixtures.py'),params['locale']]
       if params.get('dark'):cmd.append('--dark')
       subprocess.run(cmd,cwd=ROOT,check=True,stdout=subprocess.DEVNULL)
       subprocess.run(['python3',str(ROOT/'scripts/release/seed-shared-fixtures.py'),params['locale']],cwd=ROOT,check=True,stdout=subprocess.DEVNULL)
      elif action=='url':
       assert params['url'].startswith(('snippeta://','http://127.0.0.1:8765/'))
       subprocess.run(['xcrun','simctl','openurl',udid,params['url']],check=True)
      elif action=='widgets':
       if args.widgets=='skip':raise RuntimeError('Widget capture cannot be skipped in a final set.')
       (OUT/'evidence/widget-setup-request.json').write_text(json.dumps(params))
       flag=OUT/'evidence/widget-setup-ready'
       print('WAITING_FOR_WIDGET_CONFIGURATION',flush=True)
       for _ in range(600):
        if flag.exists():flag.unlink();break
        time.sleep(.1)
       else:raise RuntimeError('Manual widget configuration did not finish.')
      elif action=='probe-result':
       hc=pathlib.Path(subprocess.check_output(['xcrun','simctl','get_app_container',udid,'codes.kg.snippeta.SeedSharedFixtures','data'],text=True).strip())
       rp=hc/'Documents/probe-result.json'
       result=json.loads(rp.read_text()) if rp.exists() else {'missing':True}
       if rp.exists():rp.unlink()
      elif action=='capture-probe':
       assert params['name'] in ['before','portrait','landscapeLeft','landscapeRight']
       subprocess.run(['xcrun','simctl','io',udid,'screenshot','--display=3',str(OUT/f"evidence/inner-probe-{params['name']}.png")],check=True,capture_output=True,timeout=30)
      elif action=='capture-display':
       assert params['locale'] in copy and params['pose']=='inner' and params['scene'] in ['01-saved-text','02-keyboard','03-organize','04-search','05-widgets','06-editor']
       source=docs/f"captures/{params['locale']}/inner/{params['scene']}.png"
       source.parent.mkdir(parents=True,exist_ok=True)
       subprocess.run(['xcrun','simctl','io',udid,'screenshot','--display=3',str(source)],check=True,capture_output=True,timeout=30)
       size=struct.unpack('>II',source.read_bytes()[16:24])
       assert size==(2007,2853),'Inner display must be in portrait before capture'
       result={'width':size[0],'height':size[1]}
      elif action=='verify-capture':
       assert params['locale'] in copy and params['pose'] in ['outer','inner'] and params['scene']=='05-widgets'
       source=docs/f"captures/{params['locale']}/{params['pose']}/{params['scene']}.png"
       ocr=json.loads(subprocess.check_output([str(OUT/'check-capture-text'),str(source),copy[params['locale']]['language']],text=True))
       def normalized(value):return ''.join(c for c in unicodedata.normalize('NFKD',value).casefold() if c.isalnum())
       found=normalized(' '.join(x['text'] for x in ocr))
       expected=normalized(params['expectedText'])
       assert expected in found,'Localized widget text was not found in the actual screen capture'
       assert not any(word in found for word in ['releaseuitests','releasefixtures','widgetregress']),'Test helper icons are visible in the marketing capture'
       source.with_suffix('.ocr.json').write_text(json.dumps(ocr,ensure_ascii=False,indent=2))
       result={'verified':True}
      elif action=='verify-clipboard':
       expected=params['expectedText'];matches=False
       for _ in range(50):
        value=subprocess.check_output(['xcrun','simctl','pbpaste',udid],text=True)
        if value==expected:matches=True;break
        time.sleep(.1)
       assert matches,'The actual widget link did not copy the expected fictional snippet'
       result={'matches':True}
      elif action=='complete':result={'complete':True}
      else:raise ValueError('Unknown action '+action)
     except Exception as e:result={'error':str(e)}
     reply=docs/f'capture-reply-{r["id"]}.json'
     temporary=reply.with_suffix('.tmp')
     temporary.write_text(json.dumps(result))
     temporary.replace(reply)
   if (docs/'captures').exists():sync_captures(docs/'captures')
  time.sleep(.1)
 if docs and (docs/'captures').exists():sync_captures(docs/'captures')
if server:server.shutdown()
print('XCTest exit code:',process.returncode,flush=True)
raise SystemExit(process.returncode)
