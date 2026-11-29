#!/usr/bin/env python3
"""Baut index.html aus den Teilen in src/. Aufruf: python3 build.py"""
import pathlib
S = pathlib.Path(__file__).parent / 'src'
TEILE_JS = ['app_a.js', 'raum3d.js', 'szenen.js', 'inhalt.js', 'inhalt_neu.js', 'interaktiv.js', 'app_b.js']
def lies(n):
    p = S / n
    return p.read_text() if p.exists() else ''
html = lies('kopf.html') + '\n    <script>\n' + '\n'.join(lies(n) for n in TEILE_JS if (S / n).exists()) + '\n' + lies('fuss.html')
(S.parent / 'index.html').write_text(html)
print('index.html', round(len(html) / 1024), 'KB')
