#!/usr/bin/env python3
"""Write fictional extension caches using an entitled simulator helper and UserDefaults."""
import pathlib,subprocess,plistlib,json,time,sys,os
ROOT=pathlib.Path(__file__).resolve().parents[2]
OUT=ROOT/'build/release-2.10'
u=os.environ.get('SNIPPETA_RELEASE_DEVICE') or (OUT/'evidence/studio-device.txt').read_text().strip()
devices=json.loads(subprocess.check_output(['xcrun','simctl','list','devices','-j']))
assert any(d['udid']==u and d['name'] in ['Snippeta 2.10 Release Studio','Snippeta 2.10 Phone QA','Snippeta 2.10 iPad QA'] for a in devices['devices'].values() for d in a),'Refusing a non-release device'
APP=OUT/'SeedSharedFixtures.app';APP.mkdir(exist_ok=True)
binary=APP/'SeedSharedFixtures'
source=ROOT/'scripts/release/SeedSharedFixtures.swift'
if not binary.exists() or binary.stat().st_mtime < source.stat().st_mtime:
 sdk=subprocess.check_output(['xcrun','--sdk','iphonesimulator','--show-sdk-path'],text=True).strip()
 subprocess.run(['xcrun','swiftc','-parse-as-library','-target','arm64-apple-ios18.0-simulator','-sdk',sdk,str(source),'-o',str(binary)],check=True)
 info={'CFBundleIdentifier':'codes.kg.snippeta.SeedSharedFixtures','CFBundleName':'Release Fixtures','CFBundleExecutable':'SeedSharedFixtures','CFBundlePackageType':'APPL','CFBundleVersion':'1','CFBundleShortVersionString':'1.0','MinimumOSVersion':'18.0','UIDeviceFamily':[1,2],'UILaunchScreen':{},'UIApplicationSceneManifest':{'UIApplicationSupportsMultipleScenes':False}}
 (APP/'Info.plist').write_bytes(plistlib.dumps(info))
 real=pathlib.Path(subprocess.check_output(['xcrun','simctl','get_app_container',u,'com.wavelinkllc.snippeta','app'],text=True).strip())
 ent=plistlib.loads(subprocess.check_output(['codesign','-d','--entitlements',':-',str(real)],stderr=subprocess.DEVNULL))
 if 'application-identifier' in ent:
  ent['application-identifier']=ent['application-identifier'].split('.')[0]+'.codes.kg.snippeta.SeedSharedFixtures'
 ent['com.apple.security.application-groups']=['group.com.wavelinkllc.snippeta.shared']
 ep=OUT/'seed-fixtures.entitlements';ep.write_bytes(plistlib.dumps(ent))
 subprocess.run(['codesign','--force','--sign','-','--entitlements',str(ep),str(APP)],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
subprocess.run(['xcrun','simctl','install',u,str(APP)],check=True)
manifest=json.loads((OUT/f'fixtures/{sys.argv[1]}.json').read_text())
items=[json.loads(v) for k,v in manifest.items() if k.startswith('SNIPPET_')]
def children(parent):
 result=[]
 for value in sorted((v for v in items if v.get('parent_id')==parent),key=lambda v:v['order_index']):
  result.append({**value,'child_snippets':children(value['id'])})
 return result
keyboard=children(None)
groups=[{'id':'0','type':1,'source':'On device','title':'Snippets','content':'','color_id':100,'order_index':0,'snippets':[{**v,'snippets':None} for v in items if v.get('parent_id') is None]}]
for group in items:
 if group['type']==1:groups.append({**group,'snippets':[v for v in items if v.get('parent_id')==group['id']]})
container=pathlib.Path(subprocess.check_output(['xcrun','simctl','get_app_container',u,'codes.kg.snippeta.SeedSharedFixtures','data'],text=True).strip())
docs=container/'Documents';docs.mkdir(exist_ok=True)
for name in ['ready','error']:(docs/name).unlink(missing_ok=True)
(docs/'seed.json').write_text(json.dumps({'snippets':json.dumps(keyboard,ensure_ascii=False),'snippetGroups':json.dumps(groups,ensure_ascii=False)},ensure_ascii=False))
subprocess.run(['xcrun','simctl','terminate',u,'codes.kg.snippeta.SeedSharedFixtures'],capture_output=True)
subprocess.run(['xcrun','simctl','launch',u,'codes.kg.snippeta.SeedSharedFixtures'],check=True,stdout=subprocess.DEVNULL)
for _ in range(100):
 if (docs/'error').exists():raise RuntimeError((docs/'error').read_text())
 if (docs/'ready').exists():break
 time.sleep(.1)
else:raise RuntimeError('Shared fixture helper did not complete')
subprocess.run(['xcrun','simctl','terminate',u,'codes.kg.snippeta.SeedSharedFixtures'],capture_output=True)
print('Seeded extension caches through the entitled native fixture helper.')
