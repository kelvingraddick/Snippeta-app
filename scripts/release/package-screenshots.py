#!/usr/bin/env python3
"""Package only reviewed release assets and editable sources, never build secrets."""
import hashlib
import json
import pathlib
import subprocess
import sys
import zipfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / 'build/release-2.10'
subprocess.run([sys.executable, str(ROOT / 'scripts/release/review-screenshots.py')], check=True)
manifest = json.loads((OUT / 'screenshot-manifest.json').read_text())
assert manifest['count'] == 108 and not manifest['preview'] and not manifest['errors']
paths = [(OUT / entry['path'], entry['path']) for entry in manifest['images']]
for path in (OUT / 'metadata').rglob('*'):
    if path.is_file() and path.suffix in ['.json', '.txt']:
        paths.append((path, str(path.relative_to(OUT))))
for name in [locale + '.png' for locale in sorted({e['locale'] for e in manifest['images']})] + ['all-108.png']:
    source = OUT / 'contact-sheets' / name
    assert source.is_file()
    paths.append((source, 'contact-sheets/' + name))
for entry in manifest['images']:
    source = OUT / entry['path'].replace('screenshots/', 'captures/', 1)
    assert source.is_file()
    paths.append((source, str(source.relative_to(OUT))))
    ocr = source.with_suffix('.ocr.json')
    if ocr.exists():
        paths.append((ocr, str(ocr.relative_to(OUT))))
for name in ['screenshot-manifest.json', 'screenshot-review.html', 'upload-selection.json', 'canva-export-provenance.json']:
    paths.append((OUT / name, name))
for name in ['import-canva-exports.py', 'make-contact-sheets.swift', 'review-screenshots.py',
             'prepare-copy.py', 'prepare-screenshot-upload.py', 'package-screenshots.py']:
    paths.append((ROOT / 'scripts/release' / name, 'editable/' + name))
paths.append((ROOT / 'release/2.10/localizations.json', 'editable/localizations.json'))
paths.append((ROOT / 'release/2.10/canva-headlines.json', 'editable/canva-headlines.json'))
for name in ['canva-design-registry.json', 'canva-localized-layout-audit.json', 'canva-no-bands-drafts.json']:
    paths.append((OUT / 'design-research' / name, 'editable/' + name))
for source in (OUT / 'design-research').glob('localized-*.json'):
    paths.append((source, 'editable/' + source.name))
for name in ['iPhone Duo - Night Sky - Outer Closed Portrait.png', 'iPhone Duo - Night Sky - Inner Open Portrait.png']:
    paths.append((OUT / 'design-assets/apple-duo' / name, 'editable/frames/' + name))
paths.append((OUT / 'design-assets/Apple-Design-Resources-License.txt', 'editable/frames/Apple-Design-Resources-License.txt'))
target = OUT / 'Snippeta-2.10-screenshots.zip'
with zipfile.ZipFile(target, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
    for source, name in sorted(paths, key=lambda pair: pair[1]):
        archive.write(source, name)
    assert archive.testzip() is None
report = {'path': str(target), 'files': len(paths), 'bytes': target.stat().st_size,
          'sha256': hashlib.sha256(target.read_bytes()).hexdigest(),
          'screenshots': 108, 'containsCredentialsArchivesOrDeviceLogs': False}
report['canvaSourceFolder'] = 'https://www.canva.com/folder/FAHaGLbgl54'
(OUT / 'evidence/screenshot-package.json').write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps(report, indent=2))
