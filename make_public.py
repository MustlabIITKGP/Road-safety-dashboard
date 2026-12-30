#!/usr/bin/env python3
"""Generate public/ (the public dashboard) from this admin folder.
Public build: no Data notes, no Data quality, no CSV downloads, a Request data access link.
Usage: python3 make_public.py   (run again after any change to the admin files, then commit public/)"""
import shutil, os, re
ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, 'public')
SKIP = {'public', '.git', 'make_public.py', 'README.md', '.gitignore'}
DROP = {'data/revisions.csv', 'data/checks.csv', 'data/coverage.csv'}  # only used by the Data quality panel
if os.path.exists(OUT): shutil.rmtree(OUT)
for dp, dn, fn in os.walk(ROOT):
    rel = os.path.relpath(dp, ROOT)
    if rel.split(os.sep)[0] in SKIP: dn[:] = []; continue
    for f in fn:
        r = os.path.normpath(os.path.join(rel, f))
        if r in SKIP or r in DROP: continue
        os.makedirs(os.path.join(OUT, rel), exist_ok=True)
        shutil.copy2(os.path.join(dp, f), os.path.join(OUT, r))
cfg = os.path.join(OUT, 'config.js')
t = open(cfg).read().replace("mode:'admin'", "mode:'public'")
open(cfg, 'w').write(t)
print('built', OUT)
