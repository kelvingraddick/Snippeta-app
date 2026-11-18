#!/usr/bin/env python3
"""Check release-tool guards and fresh-result requirements without touching a simulator."""
import contextlib
import io
import json
import pathlib
import runpy
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = pathlib.Path(__file__).resolve().parents[2]


class ReleaseToolTests(unittest.TestCase):
    def test_widget_harness_rejects_personal_shutdown_and_unknown_devices(self):
        for name, state, requested in [
            ('Personal iPhone', 'Booted', 'test-device'),
            ('Snippeta 2.10 Phone QA', 'Shutdown', 'test-device'),
            ('Snippeta 2.10 Phone QA', 'Booted', 'unknown-device'),
        ]:
            with self.subTest(name=name, state=state, requested=requested):
                devices = {'devices': {'runtime': [{'udid': 'test-device', 'name': name, 'state': state}]}}
                with patch.object(sys, 'argv', ['test-widgets.py', requested]), \
                     patch('subprocess.check_output', return_value=json.dumps(devices)), \
                     patch('subprocess.run') as run, \
                     patch('pathlib.Path.mkdir') as mkdir:
                    with self.assertRaisesRegex(SystemExit, 'dedicated release simulator'):
                        runpy.run_path(str(ROOT / 'scripts/release/test-widgets.py'), run_name='__main__')
                    run.assert_not_called()
                    mkdir.assert_not_called()

    def test_widget_harness_removes_old_report_before_launching(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            script = root / 'scripts/release/test-widgets.py'
            script.parent.mkdir(parents=True)
            script.write_text((ROOT / 'scripts/release/test-widgets.py').read_text())
            for name in ['SnippetGroup.swift', 'SnippetSource.swift', 'SnippetType.swift', 'Themer.swift',
                         'ColorExtension.swift', 'SnippetaWidget/GroupWidgetConfigurationIntent.swift',
                         'SnippetaWidget/ShortcutWidgetConfigurationIntent.swift',
                         'SnippetaWidget/GroupWidget.swift', 'SnippetaWidget/ShortcutWidget.swift']:
                source = root / 'ios' / name
                source.parent.mkdir(parents=True, exist_ok=True)
                source.write_text('// Fixture source for mocked compilation\n')
            container = root / 'harness-container'
            report = container / 'Documents/widget-tests.json'
            report.parent.mkdir(parents=True)
            report.write_text(json.dumps({'passed': 87, 'checks': ['stale']}))
            fresh = {'passed': 1, 'checks': ['fresh-run']}
            devices = {'devices': {'runtime': [{'udid': 'test-device', 'name': 'Snippeta 2.10 Phone QA', 'state': 'Booted'}]}}

            def output(command, **_):
                if command[:4] == ['xcrun', 'simctl', 'list', 'devices']:
                    return json.dumps(devices)
                if 'get_app_container' in command:
                    return str(container)
                if '--show-sdk-path' in command:
                    return str(root / 'sdk')
                raise AssertionError(command)

            def run(command, **_):
                if command[:3] == ['xcrun', 'simctl', 'launch']:
                    self.assertFalse(report.exists(), 'A prior run must not satisfy the new run')
                    report.write_text(json.dumps(fresh))
                return subprocess.CompletedProcess(command, 0)

            with patch.object(sys, 'argv', ['test-widgets.py', 'test-device']), \
                 patch('subprocess.check_output', side_effect=output), \
                 patch('subprocess.run', side_effect=run), \
                 contextlib.redirect_stdout(io.StringIO()):
                runpy.run_path(str(script), run_name='__main__')
            copied = root / 'build/release-2.10/widget-tests/results/widget-tests.json'
            self.assertEqual(json.loads(copied.read_text()), fresh)

    def test_packager_revalidates_exports_before_using_a_stale_manifest(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            script = root / 'scripts/release/package-screenshots.py'
            script.parent.mkdir(parents=True)
            script.write_text((ROOT / 'scripts/release/package-screenshots.py').read_text())
            output = root / 'build/release-2.10'
            output.mkdir(parents=True)
            (output / 'screenshot-manifest.json').write_text(json.dumps({
                'count': 108, 'preview': False, 'errors': [], 'images': [],
            }))
            with patch('subprocess.run', side_effect=subprocess.CalledProcessError(1, ['review-screenshots.py'])) as run:
                with self.assertRaises(subprocess.CalledProcessError):
                    runpy.run_path(str(script), run_name='__main__')
            run.assert_called_once_with([sys.executable, str((root / 'scripts/release/review-screenshots.py').resolve())], check=True)
            self.assertFalse((output / 'Snippeta-2.10-screenshots.zip').exists())


if __name__ == '__main__':
    unittest.main()
