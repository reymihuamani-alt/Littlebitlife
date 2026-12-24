"""Regenera iconos/fluent y js/nucleo/fluent-lista.js con los emojis que usa el juego.
Uso: npm pack @iconify-json/fluent-emoji-flat, descomprimir y ejecutar:
  python3 herramientas/iconos-fluent.py RUTA/package
"""
import json, re, glob, os, sys
src = sys.argv[1]
chars = json.load(open(os.path.join(src, 'chars.json')))
icons = json.load(open(os.path.join(src, 'icons.json')))
txt = ''.join(open(f, encoding='utf8').read() for f in glob.glob('js/**/*.js', recursive=True) + ['index.html'])
E = r'(?:[\U0001F1E6-\U0001F1FF]{2}|[\u2600-\u27BF\U0001F000-\U0001FAFF\u2B00-\u2BFF\u2300-\u23FF\u2190-\u21FF\u3030\u303D\u3297\u3299\u00A9\u00AE\u203C\u2049\u2122\u2139](?:\uFE0F)?(?:[\U0001F3FB-\U0001F3FF])?(?:\u200D[\u2600-\u27BF\U0001F000-\U0001FAFF\u2640\u2642\u2695\u2696\u2708\u2764](?:\uFE0F)?(?:[\U0001F3FB-\U0001F3FF])?)*)'
os.makedirs('iconos/fluent', exist_ok=True)
claves = []
for e in set(re.findall(E, txt)):
    k = '-'.join('%x' % ord(c) for c in e if ord(c) != 0xfe0f)
    n = chars.get(k)
    ic = icons['icons'].get(n) if n else None
    if not ic and n in icons.get('aliases', {}): ic = icons['icons'][icons['aliases'][n]['parent']]
    if not ic: continue
    w, h = ic.get('width', icons.get('width', 32)), ic.get('height', icons.get('height', 32))
    open(f'iconos/fluent/{k}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">{ic["body"]}</svg>')
    claves.append(k)
open('js/nucleo/fluent-lista.js', 'w').write("/* Emojis disponibles en iconos/fluent (Fluent Emoji de Microsoft, licencia MIT). Generado por herramientas/iconos-fluent.py */\nconst FLUENT_LISTA = new Set('" + ' '.join(sorted(claves)) + "'.split(' '));\n")
print(len(claves), 'iconos')
