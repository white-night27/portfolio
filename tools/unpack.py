import sys, json, base64, gzip, re, os, hashlib
src, out = sys.argv[1], sys.argv[2]
lines = open(src, encoding='utf-8').read().split('\n')
def block(kind):
    for i,l in enumerate(lines):
        if l.strip().startswith('<script type="__bundler/%s"' % kind):
            return json.loads(lines[i+1])
manifest = block('manifest'); ext = block('ext_resources'); order = block('page_order'); template = block('template')
print('assets', len(manifest), 'ext', len(ext), 'pages', len(order), 'template chars', len(template))
os.makedirs(out+'/assets', exist_ok=True)
ext_by_uuid = {e['uuid']: e['id'] for e in ext}
mime_ext = {'image/webp':'webp','image/jpeg':'jpg','image/png':'png','image/svg+xml':'svg','video/mp4':'mp4','video/webm':'webm','font/woff2':'woff2','font/woff':'woff','font/ttf':'ttf','application/javascript':'js','text/javascript':'js','text/css':'css','image/gif':'gif','audio/mpeg':'mp3','application/json':'json','text/html':'html'}
info = []
for u, e in manifest.items():
    b = base64.b64decode(e['data'])
    if e.get('compressed'): b = gzip.decompress(b)
    x = mime_ext.get(e['mime'], 'bin')
    info.append((u, e['mime'], len(b), ext_by_uuid.get(u), u in order))
    open(f"{out}/assets/{u}.{x}", 'wb').write(b)
json.dump(template, open(out+'/template.json','w'))
open(out+'/template.html','w', encoding='utf-8').write(template)
json.dump({'ext':ext,'order':order}, open(out+'/meta.json','w'), indent=1)
for i in sorted(info, key=lambda t:-t[2]): print(i)
