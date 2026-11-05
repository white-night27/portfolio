"""Turn the Claude Design single-file bundle into a normal static site.
usage: python3 -I build.py <unpacked_dir> <video_dir> <out_dir>
Keeps the page's own logic: window.__resources maps resource ids to real files,
exactly as the bundle does, but the files are served separately (cacheable, streamable).
"""
import sys, os, json, shutil, re, hashlib
U, VID, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
template = open(f'{U}/template.html', encoding='utf-8').read()
meta = json.load(open(f'{U}/meta.json'))
files = {f.split('.')[0]: f for f in os.listdir(f'{U}/assets')}
if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(f'{OUT}/assets'); os.makedirs(f'{OUT}/vendor'); os.makedirs(f'{OUT}/fonts')

ext_by_uuid = {e['uuid']: e['id'] for e in meta['ext']}
paths = {}   # uuid -> published path
resources = {}  # resource id -> published path

def ext_of(fn): return fn.rsplit('.', 1)[1]

# 1. fonts: name them, convert to woff2 if possible
font_names = {'0ce86db5-e178-4e9d-b713-b25caa910bad': 'unbounded', 'eb9b1f64-5418-4232-83f0-429d26d4115a': 'onest', 'c83d96a9-9368-4f04-b7ff-30adad3aa9f4': 'jetbrains-mono'}
try:
    from fontTools.ttLib import TTFont
    woff2 = True
except Exception:
    woff2 = False
for u, name in font_names.items():
    src = f'{U}/assets/{files[u]}'
    if woff2:
        f = TTFont(src); f.flavor = 'woff2'; f.save(f'{OUT}/fonts/{name}.woff2'); paths[u] = f'fonts/{name}.woff2'
    else:
        shutil.copy(src, f'{OUT}/fonts/{name}.ttf'); paths[u] = f'fonts/{name}.ttf'
if woff2:
    template = template.replace('format("truetype")', 'format("woff2")')

# 2. scripts referenced by uuid in the template
script_names = {'ce6402a0-bed0-4342-bd1a-fc082e5b9217': 'vendor/dc-runtime.js', 'dd5883de-5e41-429c-b836-f1792a2530bb': 'vendor/design-system.js'}
for u, p in script_names.items():
    shutil.copy(f'{U}/assets/{files[u]}', f'{OUT}/{p}'); paths[u] = p

# 3. everything listed as an external resource (images, loops, posters, react)
for e in meta['ext']:
    u, rid = e['uuid'], e['id']
    fn = files[u]
    if rid.startswith('https://unpkg.com/react@'):
        p = 'vendor/react.production.min.js'
    elif rid.startswith('https://unpkg.com/react-dom@'):
        p = 'vendor/react-dom.production.min.js'
    else:
        base = rid[2:] if rid.startswith('r-') else rid
        base = re.sub(r'-(webp|jpg|jpeg|png|mp4|webm|svg)$', '', base)
        p = f'assets/{base}.{ext_of(fn)}'
    shutil.copy(f'{U}/assets/{fn}', f'{OUT}/{p}')
    resources[rid] = p; paths[u] = p

# 4. uuids not covered yet (should be none besides the thumbnail image)
left = [u for u in files if u not in paths]
print('assets not referenced by id:', left)
named = {'0e4e2ebf-7e10-49a7-98a0-d24204a07a85': 'assets/portrait-maksim.webp'}
for u in left:
    p = named[u]; shutil.copy(f'{U}/assets/{files[u]}', f'{OUT}/{p}'); paths[u] = p

# 5. full 720p versions of the motion reels (the page plays them "целиком со звуком")
for slug in ['bezdna-battle', 'bezdna-kraken', 'krutoyar', 'bezdna-final', 'bezdna-vidos']:
    p = f'assets/video-motion-{slug}-720.mp4'
    shutil.copy(f'{VID}/{slug}-720.mp4', f'{OUT}/{p}')
    resources[f'r-video-motion-{slug}-720-mp4'] = p

# 6. rewrite uuid references inside the template
for u, p in paths.items():
    template = template.replace(u, p)
left_in_tpl = [u for u in files if u in template]
assert not left_in_tpl, left_in_tpl

# 7. head: resource map first (same place the bundler puts it), then SEO/social meta
head_extra = open(sys.argv[4], encoding='utf-8').read() if len(sys.argv) > 4 else ''
res_script = '<script>window.__resources = ' + json.dumps(resources, ensure_ascii=False).replace('</', '<\\/') + ';</script>'
m = re.search(r'<head[^>]*>', template)
template = template[:m.end()] + '\n' + head_extra + res_script + template[m.end():]
template = template.replace('<html>', '<html lang="ru">', 1)
# 7. drop the "Made with Claude Design" badge that the export appends before </body>
template, n_badge = re.subn(r'<div id="__claude_design_branding">.*?</button></div>', '', template, flags=re.S)
assert n_badge <= 1
open(f'{OUT}/index.html', 'w', encoding='utf-8').write(template)
total = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(OUT) for f in fs)
print('resources:', len(resources), 'files:', sum(len(fs) for _, _, fs in os.walk(OUT)), 'total MB: %.1f' % (total / 1e6))
