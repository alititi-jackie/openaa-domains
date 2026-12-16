import pathlib, urllib.request, json, re
root=pathlib.Path('.')
revision='78ab4aec02c18c3bc46161b0d58d45519c1eaec2'  # openaa-ui 0.24.1
def get(p):
    return urllib.request.urlopen('https://raw.githubusercontent.com/alititi-jackie/openaa-ui/'+revision+'/'+p,timeout=30).read()
def save(p,b):
    p=root/p;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b)
for p in ['subnav.css','dialog.css','dialog.js','lightbox.css','lightbox.js','floating-navigation.css','floating-navigation.js','tokens.css','layout.css','header.css','footer.css','navigation.css','controls.css','content.css','feedback.css','toast.js','progress.css','progress.js','install.css','scripts/install.js','scripts/actions.js','sites.json','themes/config.json','themes/theme.js','themes/theme.css','icons/grid.svg','icons/share.svg']:
    save('openaa-ui/'+p,get(p))
for p in ['logo.png','logo.webp','favicon.ico','favicon/apple-touch-icon.png','favicon/android-chrome-192x192.png','favicon/android-chrome-512x512.png']:
    save(p,get('assets/brand/'+p))
m=json.loads(get('pwa/manifest.template.json'));m.update(name='OpenAA 域名馆',short_name='OpenAA 域名馆')
save('site.webmanifest',json.dumps(m,ensure_ascii=False,indent=2).encode())
save('sw.js',get('pwa/sw.js'))
sites=json.loads(get('sites.json'))
links=''.join('<a href="'+s['url']+'"'+(' aria-current="page"' if s['id']=='domains' else '')+'>'+s['label']+'</a>' for s in sites)
header=get('templates/header.html').decode().replace('<a class="oa-brand">','<a class="oa-brand" href="/" aria-label="OpenAA 域名馆首页">').replace('<small></small>','<small>域名馆</small>')
header=header.replace('<div class="oa-actions">','<div class="oa-actions"><button type="button" class="oa-icon" data-find-domain aria-label="搜索域名" title="搜索域名"><span class="domain-glass" aria-hidden="true"></span></button>')
header=header.replace('aria-label="OpenAA 家族站点"></button>', 'aria-label="OpenAA 家族站点">'+(root/'openaa-ui/icons/grid.svg').read_text()+'</button>')
header=header.replace('id="share-page"', 'id="share-page" data-share').replace('aria-label="分享当前页面"></button>', 'aria-label="分享当前页面">'+(root/'openaa-ui/icons/share.svg').read_text()+'</button>')
header=header.replace('id="sitesMenu" hidden></nav>', 'id="sitesMenu" hidden>'+links+'</nav>')
footer=get('templates/footer.html').decode()
save('openaa-ui/themes/config.js',('window.OpenAAThemeConfig='+json.dumps(json.loads((root/'openaa-ui/themes/config.json').read_text()))+';').encode())
save('404.html',get('templates/404.html').replace(b'{{SITE_NAME}}','OpenAA 域名馆'.encode()))
count=0
for p in root.rglob('*.html'):
    if any(x.startswith('.') for x in p.parts):continue
    if 'openaa-ui' in p.parts or p.name=='404.html':continue
    s=p.read_text()
    if '</head>' in s and '/openaa-ui/floating-navigation.js' not in s:
        s=s.replace('</head>','<link rel="stylesheet" href="/openaa-ui/floating-navigation.css"><script defer src="/openaa-ui/floating-navigation.js"></script></head>',1)
        p.write_text(s)
    if 'class="site-header"' not in s:continue
    s=s.replace('<html lang="zh-CN">','<html lang="zh-CN" class="oa-layout">',1)
    s=re.sub(r'<link rel="(?:icon|apple-touch-icon)"[^>]*>','',s)
    head=''.join('<link rel="stylesheet" href="/openaa-ui/'+x+'.css">' for x in ['tokens','layout','header','footer','navigation','subnav','controls','content','feedback','dialog','lightbox','progress','install'])
    head+='<script src="/openaa-ui/dialog.js" defer></script><script src="/openaa-ui/lightbox.js" defer></script>'
    head+='<link rel="icon" href="/favicon.ico"><link rel="apple-touch-icon" href="/favicon/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><script src="/openaa-ui/scripts/install.js" defer></script><script src="/openaa-ui/toast.js" defer></script><script src="/openaa-ui/progress.js" defer></script>'
    head+='<link rel="stylesheet" href="/openaa-ui/themes/theme.css"><link rel="stylesheet" href="/domain-ui.css"><script src="/openaa-ui/themes/config.js"></script><script src="/openaa-ui/themes/theme.js"></script>'
    s=s.replace('<script src="/search.js"></script>','')
    head+='<script defer src="/search.js"></script>'
    s=s.replace('</head>',head+'</head>',1)
    s,n=re.subn(r'<header class="site-header".*?</header>',lambda _:header,s,count=1,flags=re.S)
    assert n==1,p
    def build_footer(match):
        local=re.search(r'<nav[^>]+aria-label="页脚导航"[^>]*>(.*?)</nav>',match[0],re.S)
        copy=re.search(r'<p class="uft-copy">(.*?)</p>',match[0],re.S)
        assert local and copy,p
        local_row=local[1].replace(' target="_blank" rel="noopener"','')
        return footer.replace('aria-label="页脚导航"></nav>','aria-label="页脚导航">'+local_row+'</nav>').replace('aria-label="OpenAA 家族站点"></nav>','aria-label="OpenAA 家族站点">'+links+'</nav>').replace('class="oa-footer-copy"></p>','class="oa-footer-copy">'+copy[1]+'</p>')
    s,n=re.subn(r'<footer class="uft".*?</footer>',build_footer,s,count=1,flags=re.S)
    assert n==1,p
    s,n=re.subn(r'  var deferred=null;\s*window.addEventListener\(\'beforeinstallprompt\'.*?window.addEventListener\(\'appinstalled\',function\(\)\{.*?\n  \}\);','',s,flags=re.S)
    if 'beforeinstallprompt' in s:raise RuntimeError('Legacy install handler remains: '+str(p))
    s=s.replace('</body>', '<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});</script></body>',1)
    p.write_text(s);count+=1
assert count>0
print('Updated',count,'domain pages')
