#!/usr/bin/env python3
"""Validate release exports and build a local, editable screenshot review gallery."""
import argparse
import hashlib
import html
import json
import pathlib
import struct

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / 'build/release-2.10'
SCENES = ['01-saved-text', '02-keyboard', '03-organize', '04-search', '05-widgets', '06-editor']
SIZES = {'outer': (1398, 2034), 'inner': (2007, 2853)}
parser = argparse.ArgumentParser()
parser.add_argument('--preview', action='store_true', help='Allow an incomplete set for internal review only.')
args = parser.parse_args()
metadata = json.loads((OUT / 'metadata/metadata.json').read_text())
canva_headlines = json.loads((ROOT / 'release/2.10/canva-headlines.json').read_text())
manifest, errors, cards = [], [], []
for locale, copy in metadata.items():
    for pose, expected in SIZES.items():
        for index, scene in enumerate(SCENES):
            relative = f'screenshots/{locale}/{pose}/{scene}.png'
            path = OUT / relative
            if not path.exists():
                errors.append(f'Missing: {relative}')
                continue
            data = path.read_bytes()
            assert data[:8] == b'\x89PNG\r\n\x1a\n', f'Invalid PNG: {path}'
            width, height, depth, color = struct.unpack('>IIBB', data[16:26])
            if (width, height) != expected:
                errors.append(f'Wrong dimensions: {relative}: {width} x {height}')
            if depth != 8 or color != 2:
                errors.append(f'Expected opaque 8-bit RGB: {relative}: depth={depth}, color={color}')
            manifest.append({'locale': locale, 'display': pose, 'scene': scene, 'width': width,
                             'height': height, 'sha256': hashlib.sha256(data).hexdigest(), 'path': relative})
            title = html.escape(canva_headlines[locale][index].replace('\n', ' '))
            cards.append(f'<figure data-locale="{locale}" data-display="{pose}"><a href="{relative}"><img loading="lazy" src="{relative}" alt="{title}"></a><figcaption><b>{locale} · {pose} · {index + 1}</b><br>{title}</figcaption></figure>')
options = ''.join(f'<option>{html.escape(locale)}</option>' for locale in metadata)
status = f'{len(manifest)} of 108 exports. ' + ('PREVIEW: incomplete or unverified assets.' if args.preview else 'Dimensions and color format validated. Visual review is still required.')
page = '''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Snippeta 2.10 screenshot review</title>
<style>body{font:16px -apple-system,BlinkMacSystemFont,sans-serif;background:#f6f4f0;color:#232733;margin:0;padding:32px}header{position:sticky;top:0;background:#f6f4f0ef;backdrop-filter:blur(12px);padding:12px 0;z-index:1}h1{margin:0 0 12px;font-size:28px}select{font:inherit;margin-right:12px;padding:8px}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:20px}figure{margin:0;background:white;padding:12px;border-radius:16px;box-shadow:0 3px 12px #0001}img{width:100%;height:auto;border-radius:8px}figcaption{font-size:13px;line-height:1.5;padding-top:8px}[hidden]{display:none}</style>
<header><h1>Snippeta 2.10</h1><p>STATUS</p><p><label>Locale <select id="locale"><option value="all">All locales</option>OPTIONS</select></label><label>Display <select id="display"><option value="all">Both displays</option><option value="outer">Outer</option><option value="inner">Inner</option></select></label></p><p>Review actual app UI, translated text, clipping, Pro labels, and private information. Open any image at full resolution.</p></header><main>CARDS</main>
<script>const locale=document.querySelector('#locale'),display=document.querySelector('#display');function filter(){document.querySelectorAll('figure').forEach(f=>{f.hidden=(locale.value!=='all'&&f.dataset.locale!==locale.value)||(display.value!=='all'&&f.dataset.display!==display.value)})}locale.onchange=display.onchange=filter;</script></html>'''
(OUT / 'screenshot-review.html').write_text(page.replace('STATUS', html.escape(status)).replace('OPTIONS', options).replace('CARDS', '\n'.join(cards)))
(OUT / 'screenshot-manifest.json').write_text(json.dumps({'count': len(manifest), 'preview': args.preview, 'errors': errors, 'images': manifest}, indent=2))
print(status)
if errors:
    print('\n'.join(errors))
if not args.preview and (errors or len(manifest) != 108):
    raise SystemExit('Final export validation failed.')
