(() => {
 const trigger=document.querySelector('[data-find-domain]');
 if(!trigger)return;
 const panel=document.createElement('section');
 panel.className='domain-search-panel';panel.hidden=true;panel.id='domain-search';
 panel.innerHTML='<form action="/" method="get" role="search"><input class="oa-search" name="q" type="search" aria-label="搜索域名" placeholder="输入域名或关键词"><button class="oa-btn" type="submit">搜索</button></form><output aria-live="polite"></output>';
 trigger.closest('header').after(panel);
 trigger.setAttribute('aria-controls',panel.id);
 const input=panel.querySelector('input');
 const cards=[...document.querySelectorAll('.domain-card[data-category]')];
 const brand=document.querySelector('[data-brand-domain]');
 const local=cards.length>0;
 let category='all';
 function open(show){panel.hidden=!show;trigger.setAttribute('aria-expanded',String(show));if(show)input.focus()}
 function filter(){
  const term=input.value.trim().toLowerCase();const words=term.split(/\s+/);let count=0;
  for(const card of cards){
   card.hidden=!(category==='all'||card.dataset.category.split(/\s+/).includes(category))||!words.every(word=>card.textContent.toLowerCase().includes(word));
   if(!card.hidden)count++;
  }
  if(brand){const show=(category==='all'||brand.dataset.category.split(/\s+/).includes(category))&&words.every(word=>brand.textContent.toLowerCase().includes(word));brand.hidden=!show;brand.style.display=show?'flex':'none';if(show)count++;}
  panel.querySelector('output').textContent=term?('找到 '+count+' 个域名'):'';
 }
 open(false);trigger.onclick=()=>open(panel.hidden);
 panel.onkeydown=e=>{if(e.key==='Escape'){open(false);trigger.focus()}};
 if(local){
  window.filterDomains=(value,event)=>{category=value;document.querySelectorAll('.oa-chips button').forEach(b=>b.classList.toggle('on',b===event?.currentTarget));filter()};
  document.querySelectorAll('.oa-chips button[onclick]').forEach(b=>{const match=b.getAttribute('onclick').match(/filterDomains\('([^']+)'/);if(match)b.onclick=e=>window.filterDomains(match[1],e)});
  input.oninput=filter;
  panel.querySelector('form').onsubmit=e=>{e.preventDefault();filter()};
  input.value=new URLSearchParams(location.search).get('q')||'';
  if(input.value){open(true);filter()}
 }
})();