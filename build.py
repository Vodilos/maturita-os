#!/usr/bin/env python3
"""Sestaví jediný soubor dist/maturita_os.html.

Pořadí: vendor/*.js, content/*.js, src/export.js, src/app.js, src/cetba.js; CSS ze src/app.css.
Chybějící složky/soubory build neshodí.
"""
import glob
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))


def read(path):
    with open(path, "r", encoding="utf-8") as f:
        return f.read()


def script_block(label, code):
    # </script uvnitř inline skriptu by předčasně ukončilo tag
    code = code.replace("</script", "<\\/script").replace("<!--", "<\\!--")
    return "<script data-src=\"%s\">\n%s\n</script>" % (label, code)


def main():
    template = read(os.path.join(ROOT, "src", "index.html"))

    css_path = os.path.join(ROOT, "src", "app.css")
    css = read(css_path) if os.path.exists(css_path) else ""

    files = []
    files += sorted(glob.glob(os.path.join(ROOT, "vendor", "*.js")))
    files += sorted(glob.glob(os.path.join(ROOT, "content", "*.js")))
    for extra in ("export.js", "app.js", "cetba.js"):
        p = os.path.join(ROOT, "src", extra)
        if os.path.exists(p):
            files.append(p)

    blocks = []
    for p in files:
        blocks.append(script_block(os.path.relpath(p, ROOT), read(p)))

    out = template.replace("<!--CSS-->", css).replace("<!--JS-->", "\n".join(blocks))

    os.makedirs(os.path.join(ROOT, "dist"), exist_ok=True)
    target = os.path.join(ROOT, "dist", "maturita_os.html")
    with open(target, "w", encoding="utf-8") as f:
        f.write(out)
    print("OK  %s  (%.1f kB, %d skriptů)" % (os.path.relpath(target, ROOT), len(out.encode("utf-8")) / 1024, len(files)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
