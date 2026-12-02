#!/usr/bin/env python3
"""Build Level Up's app.js from src/app.src.js.

Older iPad Safari (iOS 12) mishandles const/let ("Can't find variable"),
so Babel rewrites them as var. Everything else stays as written.
Needs Node with @babel/core and @babel/plugin-transform-block-scoping
installed (set BABEL_DIR to their node_modules folder's parent).
"""
import os, re, subprocess, time, pathlib
here = pathlib.Path(__file__).parent
babel_dir = os.environ.get('BABEL_DIR', '/tmp/babel')
js = f"""
const babel = require('{babel_dir}/node_modules/@babel/core');
const fs = require('fs');
const src = fs.readFileSync('{here}/src/app.src.js', 'utf8');
const out = babel.transformSync(src, {{ babelrc: false, configFile: false, compact: false, comments: true,
  plugins: [require.resolve('{babel_dir}/node_modules/@babel/plugin-transform-block-scoping')] }});
fs.writeFileSync('{here}/app.js', '/* Built from src/app.src.js by build.py. Do not edit by hand. */\\n' + out.code + '\\n');
"""
subprocess.run(['node', '-e', js], check=True)
html = (here / 'index.html').read_text()
ver = time.strftime('%Y%m%d%H%M%S')
html = re.sub(r'app\.js\?v=[^"]*', f'app.js?v={ver}', html)
(here / 'index.html').write_text(html)
print('built app.js, version', ver)
