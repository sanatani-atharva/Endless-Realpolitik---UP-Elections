#!/usr/bin/env python3
"""Bundle the game into ONE self-contained HTML file.

    python3 tools/build.py            -> dist/UP-2027.html

The source folder (index.html + css/ + js/) also works as-is on any static host
(GitHub Pages, Netlify, Cloudflare Pages). The single file is handy for sharing
by WhatsApp/email or opening straight from a phone's file manager.
"""
import os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "dist", "UP-2027.html")
html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()

def css(m):
    path = os.path.join(ROOT, m.group(1))
    return "<style>\n" + open(path, encoding="utf-8").read() + "\n</style>"
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)

parts = []
def js(m):
    path = os.path.join(ROOT, m.group(1))
    code = open(path, encoding="utf-8").read()
    if "</script" in code.lower():
        sys.exit("refusing to inline " + path + ": contains </script")
    parts.append(m.group(1))
    return "<script>/* " + m.group(1) + " */\n" + code + "\n</script>"
html = re.sub(r'<script src="([^"]+)"></script>', js, html)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, "w", encoding="utf-8").write(html)
print("bundled", len(parts), "scripts ->", os.path.relpath(OUT, ROOT), round(os.path.getsize(OUT) / 1024), "KB")
