"""Run after an incremental content change: python update_offline.py 0.1.1"""
import json
import pathlib
import re
import sys
root = pathlib.Path(__file__).resolve().parent
version = sys.argv[1]
if not re.fullmatch(r'[A-Za-z0-9.-]+', version):
    raise SystemExit('Use a version made of letters, digits, periods or hyphens.')
files = ['index.html','engine.js','app.js','style.css','manifest.webmanifest','icon-192.png','icon-512.png','catalog.json','research.json','presets-added.json','offline.json','LICENSES.md']
files += [a['file'] for a in json.loads((root/'catalog.json').read_text())]
for file in files:
    if file != 'offline.json' and not (root/file).is_file():
        raise SystemExit('Missing '+file)
(root/'offline.json').write_text(json.dumps({'version':version,'files':files},indent=2))
worker = root/'sw.js'
worker.write_text(re.sub(r"const BUILD='[^']+';", "const BUILD='"+version+"';",worker.read_text()))
