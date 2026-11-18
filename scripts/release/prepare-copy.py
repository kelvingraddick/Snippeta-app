#!/usr/bin/env python3
"""Expand regional copy, validate Apple field limits, and export upload-ready text."""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'release/2.10/localizations.json'
OUT = ROOT / 'build/release-2.10/metadata'
source = json.loads(SOURCE.read_text())
expanded = {}
for locale, value in source.items():
    value = {**source.get(value.get('inherits'), {}), **value}
    value.pop('inherits', None)
    value['description'] += '\n\n' + value['termsLabel'] + ': https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
    for key, limit in [('subtitle',30),('keywords',100),('promotionalText',170),('description',4000),('releaseNotes',4000)]:
        assert len(value[key]) <= limit, (locale,key,len(value[key]),limit)
        assert '—' not in value[key], (locale,key,'em dash')
    for key in ['headlines','captions','titles','contents']:
        assert len(value[key]) == 6, (locale,key)
    target = OUT / locale
    target.mkdir(parents=True,exist_ok=True)
    for key in ['subtitle','keywords','promotionalText','description','releaseNotes']:
        (target / (key+'.txt')).write_text(value[key]+'\n')
    expanded[locale] = value
(OUT / 'metadata.json').write_text(json.dumps(expanded,indent=2,ensure_ascii=False)+'\n')
print(f'Validated and exported {len(expanded)} locales.')
for locale, value in expanded.items():
    print(locale, 'subtitle',len(value['subtitle']),'keywords',len(value['keywords']),'promo',len(value['promotionalText']))
