#!/usr/bin/env python3
"""Seed fictional local data in the dedicated release simulator only.
Never runs against the user's ordinary Snippeta simulators or physical device.
"""
import argparse,json,pathlib,subprocess,os
ROOT=pathlib.Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser()
parser.add_argument('locale')
parser.add_argument('--dark',action='store_true')
args=parser.parse_args()
udid=os.environ.get('SNIPPETA_RELEASE_DEVICE') or (ROOT/'build/release-2.10/evidence/studio-device.txt').read_text().strip()
devices=json.loads(subprocess.check_output(['xcrun','simctl','list','devices','-j']))
assert any(d['udid']==udid and d['name'] in ['Snippeta 2.10 Release Studio','Snippeta 2.10 Phone QA','Snippeta 2.10 iPad QA'] for a in devices['devices'].values() for d in a),'Refusing to seed a non-release device'
subprocess.run(['xcrun','simctl','terminate',udid,'com.wavelinkllc.snippeta'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
data=json.loads((ROOT/'build/release-2.10/metadata/metadata.json').read_text())[args.locale]
container=pathlib.Path(subprocess.check_output(['xcrun','simctl','get_app_container',udid,'com.wavelinkllc.snippeta','data'],text=True).strip())
storage=container/'Library/Application Support/com.wavelinkllc.snippeta/RCTAsyncLocalStorage_V1'
storage.mkdir(parents=True,exist_ok=True)
manifest={'LANGUAGE':data['language'],'APPEARANCE_MODE':'dark' if args.dark else 'light','THEME_ID':'theme.rainbow','MILESTONE_NUMBER':'100','LAST_REVIEW_PROMPT_DATE':'2026-11-05T00:00:00.000Z','IS_FEATURE_ALERT_DISMISSED_KEYBOARD':'true','IS_FEATURE_ALERT_DISMISSED_WIDGET':'true'}
def item(id,title,content,color,order,parent=None,type=0):
 value={'id':'SNIPPET_'+id,'type':type,'source':'On device','title':title,'content':content,'color_id':color,'order_index':order,'time':'2026-11-05T00:00:00.000Z'}
 if parent:value['parent_id']='SNIPPET_'+parent
 manifest[value['id']]=json.dumps(value,ensure_ascii=False,separators=(',',':'))
for i in range(6):item(str(i),data['titles'][i],data['contents'][i],i%6+1,i)
for i in range(3):item('group'+str(i),data['groups'][i],'',i+1,6+i,type=1)
for i in range(5):item('reply'+str(i),data['groupTitles'][i],data['contents'][[0,2,4,0,2][i]],i%6+1,i,'group0')
item('nested',data['groups'][1],'',2,5,'group0',type=1)
item('nested-reply',data['titles'][4],data['contents'][4],3,0,'nested')
# Every value is <1024 UTF-16 characters and can use AsyncStorage's inline format.
assert all(len(s.encode('utf-16-le'))//2 <=1024 for s in manifest.values())
(storage/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False))
output=ROOT/'build/release-2.10/fixtures'
output.mkdir(parents=True,exist_ok=True)
(output/(args.locale+'.json')).write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
print('Seeded fictional data for',args.locale,'dark' if args.dark else 'light')
