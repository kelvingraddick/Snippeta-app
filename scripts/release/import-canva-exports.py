#!/usr/bin/env python3
"""Import the eighteen Canva PNG downloads without re-rendering the artwork."""
import argparse
import hashlib
import json
import pathlib
import shutil
import struct
import zipfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / 'build/release-2.10'
SCENES = ['01-saved-text', '02-keyboard', '03-organize', '04-search', '05-widgets', '06-editor']
SIZES = {'outer': (1398, 2034), 'inner': (2007, 2853)}
parser = argparse.ArgumentParser()
parser.add_argument('--locales', nargs='+', default=list(json.loads((ROOT / 'release/2.10/canva-headlines.json').read_text())))
parser.add_argument('--downloads', type=pathlib.Path, default=pathlib.Path.home() / 'Downloads')
parser.add_argument('--install', action='store_true', help='Install only the complete, approved 108-image set.')
args = parser.parse_args()
for locale in args.locales:
    for display, size in SIZES.items():
        title = f'Snippeta 2.10 · {locale} · Duo {display}'
        if locale == 'en-US':
            title = f'Snippeta 2.10 · Duo {display} · official device frames'
        archive = args.downloads / (title + '.zip')
        with zipfile.ZipFile(archive) as z:
            assert sorted(z.namelist()) == [f'{n}.png' for n in range(1, 7)], f'Unexpected pages in {archive.name}'
            for number, scene in enumerate(SCENES, 1):
                data = z.read(f'{number}.png')
                assert data[:8] == b'\x89PNG\r\n\x1a\n', 'Invalid PNG'
                width, height, depth, color = struct.unpack('>IIBB', data[16:26])
                assert (width, height) == size and depth == 8 and color == 2, f'Incorrect export format: {archive.name}/{number}.png'
                target = OUT / 'canva-final' / locale / display / (scene + '.png')
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(data)
        print(f'Imported {locale} {display}: six original Canva PNGs at {size[0]} x {size[1]}.')

if args.install:
    registry = json.loads((OUT / 'design-research/canva-design-registry.json').read_text())
    assert len(registry) == 18 and all(d['status'] == 'committed' for d in registry), 'Canva preview approval and save are required first.'
    locales = json.loads((ROOT / 'release/2.10/canva-headlines.json').read_text())
    files = [OUT / 'canva-final' / locale / display / (scene + '.png') for locale in locales for display in SIZES for scene in SCENES]
    assert len(files) == 108 and all(p.is_file() for p in files), 'The complete set is required.'
    manifest = []
    for source in files:
        target = OUT / 'screenshots' / source.relative_to(OUT / 'canva-final')
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
        manifest.append({'path': str(target.relative_to(OUT)), 'sha256': hashlib.sha256(target.read_bytes()).hexdigest(), 'source': 'Native Canva PNG export'})
    (OUT / 'canva-export-provenance.json').write_text(json.dumps(manifest, indent=2))
    print('Installed all 108 approved Canva exports. Run review-screenshots.py next.')
