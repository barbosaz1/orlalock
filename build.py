#!/usr/bin/env python3
"""Junta src/page.html com os desenhos em parts/ e gera:
   - index.html        (página completa, para o GitHub Pages)
   - dist/fragmento.html (só o corpo, para a versão de pré-visualização)"""
from pathlib import Path
R = Path(__file__).parent
page = (R / "src/page.html").read_text()
for k, f in {"DEFS": "defs.svg", "MODULE": "module.svg", "DOOR": "door.svg", "XSVG": "xsvg.svg", "SVGJS": "svg.js"}.items():
    page = page.replace("{{%s}}" % k, (R / "parts" / f).read_text().rstrip("\n"))
assert "{{" not in page
(R / "dist").mkdir(exist_ok=True)
(R / "dist/fragmento.html").write_text(page)
fav = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='5' fill='%2306111B'/%3E"
       "%3Cpath d='M8 11V9a4 4 0 0 1 8 0v2' stroke='%23fff' stroke-width='2' fill='none' stroke-linecap='round'/%3E%3Crect x='5.5' y='11' width='13' height='9' rx='2' fill='%232F8FC8'/%3E%3C/svg%3E")
head = f"""<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="OrlaLock: cacifos inteligentes para a praia. Abres com a app ou com uma pulseira NFC e pagas 0,02 € por minuto, com teto de 6 € por dia.">
<meta name="theme-color" content="#06111B">
<meta property="og:title" content="OrlaLock · O cacifo inteligente da praia">
<meta property="og:description" content="A toalha guarda o lugar. Nós guardamos o resto.">
<meta property="og:type" content="website">
<link rel="icon" href="{fav}">
<style>:root{{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}}body{{margin:0}}[hidden]{{display:none!important}}</style>
"""
body = page.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', "")
# o <title> e os <link>/<style> ficam no head; o resto vai para o body
cut = body.index("<header>")
(R / "index.html").write_text(head + body[:cut] + "</head>\n<body>\n" + body[cut:] + "\n</body>\n</html>\n")
print("ok", len(page), "bytes")
