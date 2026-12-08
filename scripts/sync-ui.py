import pathlib, urllib.request, json, re
root=pathlib.Path('.')
revision='75a6506902b2ea72c5ddf177ef868cd3d54c8c15'
def get(p):
    return urllib.request.urlopen('https://raw.githubusercontent.com/alititi-jackie/openaa-ui/'+revision+'/'+p,timeout=30).read()
def save(p,b):
    p=root/p;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b)
for p in ['floating-navigation.css','floating-navigation.js','tokens.css','layout.css','header.css','footer.css','navigation.css','controls.css','content.css','feedback.css','toast.js','progress.css','progress.js','install.css','scripts/install.js','scripts/actions.js','sites.json','icons/grid.svg','icons/share.svg']:
    save('openaa-ui/'+p,get(p))
for p in ['logo.png','logo.webp','favicon.ico','favicon/apple-touch-icon.png','favicon/android-chrome-192x192.png','favicon/android-chrome-512x512.png']:
    save(p,get('assets/brand/'+p))
m=json.loads(get('pwa/manifest.template.json'));m.update(name='OpenAA 域名馆',short_name='OpenAA 域名馆')
save('site.webmanifest',json.dumps(m,ensure_ascii=False,indent=2).encode())
save('sw.js',get('pwa/sw.js'))
sites=json.loads(get('sites.json'))
links=''.join('<a href="'+s['url']+'"'+(' aria-current="page"' if s['id']=='domains' else ' target="_blank" rel="noopener noreferrer"')+'>'+s['label']+'</a>' for s in sites)
count=0
for p in root.rglob('*.html'):
    if any(x.startswith('.') for x in p.parts):continue
    s=p.read_text()
    if '</head>' in s and '/openaa-ui/floating-navigation.js' not in s:
        s=s.replace('</head>','<link rel="stylesheet" href="/openaa-ui/floating-navigation.css"><script defer src="/openaa-ui/floating-navigation.js"></script></head>',1)
        p.write_text(s)
    if 'class="site-header"' not in s:continue
    s=s.replace('<html lang="zh-CN">','<html lang="zh-CN" class="oa-layout">',1)
    s=re.sub(r'<link rel="(?:icon|apple-touch-icon)"[^>]*>','',s)
    head=''.join('<link rel="stylesheet" href="/openaa-ui/'+x+'.css">' for x in ['tokens','layout','header','footer','navigation','controls','content','feedback','progress','install'])
    head+='<link rel="icon" href="/favicon.ico"><link rel="apple-touch-icon" href="/favicon/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><script src="/openaa-ui/scripts/install.js" defer></script><script src="/openaa-ui/toast.js" defer></script><script src="/openaa-ui/progress.js" defer></script>'
    head+='<style>html.oa-layout body{margin:0 auto;background:#fff;max-width:var(--oa-page)}.jozl-domain-main{box-sizing:border-box;width:100%;max-width:var(--oa-content);padding-inline:16px}.oa-footer{width:100%}</style>'
    s=s.replace('</head>',head+'</head>',1)
    mapping={'site-header':'oa-header','header-inner':'oa-header-inner','brand':'oa-brand','brand-name':'oa-brand-word','brand-dot':'oa-dot','header-actions':'oa-actions','sites-wrap':'oa-sites','share-button go-button':'oa-icon','share-button':'oa-icon','sites-menu':'oa-menu','uft':'oa-footer','uft-row':'oa-footer-row','uft-copy':'oa-footer-copy'}
    for a,b in mapping.items():s=s.replace('class="'+a+'"','class="'+b+'"')
    s=s.replace('src="https://img.openaa.com/logo.png"','src="/logo.webp"')
    s=re.sub(r'(<nav class="oa-menu"[^>]*>).*?(</nav>)',lambda m:m[1]+links+m[2],s,flags=re.S)
    s=re.sub(r'(<nav class="oa-footer-row" aria-label="OpenAA 家族站点"[^>]*>).*?(</nav>)',lambda m:m[1]+links+m[2],s,flags=re.S)
    s,n=re.subn(r'  var deferred=null;\s*window.addEventListener\(\'beforeinstallprompt\'.*?window.addEventListener\(\'appinstalled\',function\(\)\{.*?\n  \}\);','',s,flags=re.S)
    if 'beforeinstallprompt' in s:raise RuntimeError('Legacy install handler remains: '+str(p))
    s=s.replace('</body>', '<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});</script></body>',1)
    p.write_text(s);count+=1
assert count>0
print('Updated',count,'domain pages')
