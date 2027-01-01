"""Verify the owner-approved inventory, detail pages, index and SEO."""
from pathlib import Path
import re,json,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]
inventory=json.loads((ROOT/'domain-inventory.json').read_text())
names=[d for group in inventory for d in group['domains']]
assert len(inventory)==22 and len(names)==len(set(names))==31
index=(ROOT/'index.html').read_text()
cards=re.findall(r'<a class="domain-card" data-category="[^"]+" href="([^"]+)\.html">\s*<div class="domain-name">([^<]+)</div>',index)
assert cards==[(g['slug'],' / '.join(g['domains'])) for g in inventory[1:]]
brand=(ROOT/'brand.html').read_text()
assert re.findall(r'<a class="domain-combo-card"[^>]*><strong>([^<]+)</strong>',brand) == inventory[0]['domains'] or [x.lower() for x in re.findall(r'<a class="domain-combo-card"[^>]*><strong>([^<]+)</strong>',brand)] == inventory[0]['domains']
assert ' / '.join(inventory[0]['domains']) in index
expected={'brand.html'}|{g['slug']+'.html' for g in inventory[1:]}
assert {p.name for p in ROOT.glob('*.html')}-{'index.html','404.html','about.html','privacy.html'}==expected
seo=json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',index,re.S)[1])
items=next(g for g in seo['@graph'] if g['@type']=='ItemList')['itemListElement']
assert [i['name'] for i in items]==[' / '.join(g['domains']) for g in inventory]
urls={x.text for x in ET.parse(ROOT/'sitemap.xml').findall('.//{*}loc')}
assert expected <= {u.rsplit('/',1)[-1] for u in urls}
for g in inventory[1:]:
    page=(ROOT/(g['slug']+'.html')).read_text().lower()
    assert all(d in page for d in g['domains']),g
for p in ROOT.rglob('*.html'):
    source=p.read_text().lower()
    assert not re.search(r'supergobuy|joyhush|seekroam|jmtea|18hot|18hub|bobaup\.cn',source),p
print('PASS: 22 groups, 31 domains, detail pages, structured data and sitemap')
