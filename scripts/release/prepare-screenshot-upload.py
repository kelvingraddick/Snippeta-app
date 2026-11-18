#!/usr/bin/env python3
"""Prepare ten ordered Duo screenshots per localization without changing exports."""
import argparse
import hashlib
import json
import pathlib
import shutil

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / 'build/release-2.10'
ORDER = [
    ('outer', '01-saved-text'),
    ('outer', '02-keyboard'),
    ('inner', '03-organize'),
    ('outer', '04-search'),
    ('outer', '05-widgets'),
    ('inner', '06-editor'),
    ('inner', '01-saved-text'),
    ('inner', '02-keyboard'),
    ('inner', '04-search'),
    ('outer', '03-organize'),
]
metadata = json.loads((OUT / 'metadata/metadata.json').read_text())
parser = argparse.ArgumentParser()
parser.add_argument('--locales', nargs='+', choices=list(metadata), default=list(metadata))
parser.add_argument('--source', choices=['screenshots', 'canva-final'], default='screenshots')
args = parser.parse_args()
manifest = []
for locale in args.locales:
    folder = OUT / 'upload' / locale
    folder.mkdir(parents=True, exist_ok=True)
    assert not any(p.suffix != '.png' for p in folder.iterdir())
    for index, (display, scene) in enumerate(ORDER, 1):
        source = OUT / args.source / locale / display / (scene + '.png')
        target = folder / f'{index:02d}-{display}-{scene}.png'
        shutil.copy2(source, target)
        manifest.append({'locale': locale, 'position': index, 'display': display,
                         'scene': scene, 'path': str(target.relative_to(OUT)),
                         'sha256': hashlib.sha256(target.read_bytes()).hexdigest()})
    assert len(list(folder.glob('*.png'))) == 10
(OUT / 'upload-selection.json').write_text(json.dumps({
    'reason': 'One shared Duo slot accepts ten screenshots per locale. All six benefits lead, followed by four alternate-display views.',
    'count': len(manifest), 'images': manifest,
    'source': args.source,
}, indent=2) + '\n')
print(f'Prepared {len(manifest)} ordered uploads across {len(args.locales)} locales.')
