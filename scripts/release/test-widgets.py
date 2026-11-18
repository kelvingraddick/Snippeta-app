#!/usr/bin/env python3
"""Render production widget bodies in an isolated iOS simulator test app.
Usage: python3 scripts/release/test-widgets.py SIMULATOR_UDID
The simulator must be dedicated to this release's disposable test fixtures.
"""
import argparse, json, pathlib, plistlib, shutil, subprocess, time
ROOT = pathlib.Path(__file__).resolve().parents[2]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('simulator_udid')
args = parser.parse_args()
udid = args.simulator_udid
devices = json.loads(subprocess.check_output(['xcrun', 'simctl', 'list', 'devices', '-j']))
release_names = {'Snippeta 2.10 Release Studio', 'Snippeta 2.10 Phone QA', 'Snippeta 2.10 iPad QA'}
if not any(device['udid'] == udid and device['name'] in release_names and device['state'] == 'Booted'
           for group in devices['devices'].values() for device in group):
    raise SystemExit('Refusing to run widget fixtures outside a booted, dedicated release simulator.')
OUT = ROOT / 'build/release-2.10/widget-tests'
OUT.mkdir(parents=True, exist_ok=True)
APP = OUT / 'WidgetRegressionHarness.app'
APP.mkdir(exist_ok=True)
SOURCES = ['SnippetGroup.swift', 'SnippetSource.swift', 'SnippetType.swift', 'Themer.swift', 'ColorExtension.swift', 'SnippetaWidget/GroupWidgetConfigurationIntent.swift', 'SnippetaWidget/ShortcutWidgetConfigurationIntent.swift', 'SnippetaWidget/GroupWidget.swift', 'SnippetaWidget/ShortcutWidget.swift']
files = []
for name in SOURCES:
    target = OUT / pathlib.Path(name).name
    target.write_text((ROOT / 'ios' / name).read_text().split('#Preview(')[0])
    files.append(str(target))
sdk = subprocess.check_output(['xcrun', '--sdk', 'iphonesimulator', '--show-sdk-path'], text=True).strip()
subprocess.run(['xcrun', 'swiftc', '-parse-as-library', '-target', 'arm64-apple-ios18.0-simulator', '-sdk', sdk, '-module-name', 'WidgetRegressionHarness', *files, str(ROOT / 'scripts/release/WidgetRegressionHarness.swift'), '-o', str(APP / 'WidgetRegressionHarness')], check=True)
with (APP / 'Info.plist').open('wb') as f:
    plistlib.dump({'CFBundleIdentifier': 'codes.kg.snippeta.widget-regression', 'CFBundleName': 'Widget Regression', 'CFBundleExecutable': 'WidgetRegressionHarness', 'CFBundlePackageType': 'APPL', 'CFBundleVersion': '1', 'CFBundleShortVersionString': '1.0', 'MinimumOSVersion': '18.0', 'UIDeviceFamily': [1,2], 'UILaunchScreen': {}, 'UIApplicationSceneManifest': {'UIApplicationSupportsMultipleScenes': False}}, f)
subprocess.run(['codesign', '--force', '--sign', '-', str(APP)], check=True)
subprocess.run(['xcrun', 'simctl', 'install', udid, str(APP)], check=True)
subprocess.run(['xcrun', 'simctl', 'terminate', udid, 'codes.kg.snippeta.widget-regression'], capture_output=True)
container = pathlib.Path(subprocess.check_output(['xcrun', 'simctl', 'get_app_container', udid, 'codes.kg.snippeta.widget-regression', 'data'], text=True).strip())
report = container / 'Documents/widget-tests.json'
report.unlink(missing_ok=True)
subprocess.run(['xcrun', 'simctl', 'launch', udid, 'codes.kg.snippeta.widget-regression'], check=True)
for _ in range(60):
    if report.exists():
        result = json.loads(report.read_text())
        if not result.get('checks') or result.get('passed') != len(result['checks']):
            raise SystemExit('Widget harness returned an invalid result.')
        shutil.copytree(container / 'Documents', OUT / 'results', dirs_exist_ok=True)
        print(report.read_text())
        break
    time.sleep(1)
else:
    raise SystemExit('Widget harness did not complete. Inspect simulator crash reports.')
