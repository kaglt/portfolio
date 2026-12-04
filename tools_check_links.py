# -*- coding: utf-8 -*-
"""Проверка локальных ссылок и ресурсов в HTML-файлах портфолио."""
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)

ok = True
checked = 0
files = sorted(f for f in os.listdir(".") if f.endswith(".html"))

for page in files:
    with open(page, encoding="utf-8") as fh:
        text = fh.read()
    for url in re.findall(r'(?:href|src)="([^"]+)"', text):
        u = url.split("#")[0].split("?")[0]
        if not u or u.startswith(("http:", "https:", "data:", "mailto:", "tel:")):
            continue
        checked += 1
        if not os.path.exists(u):
            print(f"MISSING: {page} -> {url}")
            ok = False

# проверка якорей вида index.html#about
for page in files:
    with open(page, encoding="utf-8") as fh:
        text = fh.read()
    for target, anchor in re.findall(r'href="([^"#]+\.html)#([^"]+)"', text):
        if not os.path.exists(target):
            print(f"MISSING PAGE: {page} -> {target}#{anchor}")
            ok = False
            continue
        with open(target, encoding="utf-8") as fh:
            if f'id="{anchor}"' not in fh.read():
                print(f"MISSING ANCHOR: {page} -> {target}#{anchor}")
                ok = False

print(f"pages={len(files)} local_refs={checked}")
print("LINKS OK" if ok else "LINKS FAIL")
sys.exit(0 if ok else 1)
