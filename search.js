// OpenAA 域名馆全站搜索：数据与首页网格卡片一致，新增/下架域名时同步更新此索引。
(function(){
var DOMAINS = [
 {
  "name": "OpenAA.com",
  "href": "/brand.html",
  "desc": "OpenAA 品牌主站域名 · 美国华人生活平台",
  "tags": [
   "品牌",
   "主站",
   "华人平台"
  ],
  "cat": "品牌"
 },
 {
  "name": "Jozl.com/jozl.org",
  "href": "/jozl.html",
  "desc": "简短易记，品牌可塑性强。适合个人品牌、科技项目、生活方式平台或内容网站，具备长期打造国际化品牌的潜力。",
  "tags": [
   "品牌型",
   "国际化",
   "个人主页"
  ],
  "cat": "品牌型"
 },
 {
  "name": "NumberMobi.com/numbermobile.com",
  "href": "/numbermobi.html",
  "desc": "Number（号码）+ Mobi（手机），一看就懂是做号码的。适合手机靓号选号、号码交易、通信服务类项目，目前正用于美国手机靓号站。",
  "tags": [
   "品牌型",
   "手机靓号",
   "通信"
  ],
  "cat": "品牌型"
 },
 {
  "name": "OpenOMG.com",
  "href": "/openomg.html",
  "desc": "Open（打开）+ OMG（Oh My God），打开就是惊奇。适合奇闻趣事、娱乐资讯、科技新奇、自然奇观等内容品牌，全球都懂，听一遍就能拼对。",
  "tags": [
   "内容媒体",
   "奇闻趣事",
   "全球通用"
  ],
  "cat": "内容媒体"
 },
 {
  "name": "HelloNewYork.org",
  "href": "/hellonewyork.html",
  "desc": "纽约城市名直白好记，适合纽约城市生活导航、本地资讯、旅游攻略、社区服务或城市生活平台。",
  "tags": [
   "纽约生活",
   "旅游攻略",
   "城市平台"
  ],
  "cat": "华人市场"
 },
 {
  "name": "Meihuaren.com",
  "href": "/meihuaren.html",
  "desc": "直观表达“美华人/美国华人”概念，定位清晰，适合美国华人生活资讯、社区服务、分类信息、招聘租房或本地生活平台。",
  "tags": [
   "美国华人",
   "生活服务",
   "社区平台"
  ],
  "cat": "华人市场"
 },
 {
  "name": "Elale.com/elale.cn",
  "href": "/elale.html",
  "desc": "发音柔和，简短有品牌感，适合女性消费、时尚美妆、生活方式、跨境电商或新消费品牌，.com 与 .cn 组合更利于品牌保护。",
  "tags": [
   "品牌型",
   "购物电商",
   "生活方式"
  ],
  "cat": "品牌型"
 },
 {
  "name": "OneGoBuy.com",
  "href": "/onegobuy.html",
  "desc": "含义接近“一站式购买 / 一次搞定购物”，适合跨境电商、代购平台、导购网站、优惠信息站或综合购物服务品牌。",
  "tags": [
   "购物电商",
   "导购",
   "项目启动"
  ],
  "cat": "品牌型"
 },
 {
  "name": "SuperGoBuy.com",
  "href": "/supergobuy.html",
  "desc": "名字积极有冲击力，适合大型购物平台、折扣站、导购联盟、海外仓服务或跨境电商品牌，容易传达“更强、更快、更好买”。",
  "tags": [
   "购物电商",
   "折扣导购",
   "跨境平台"
  ],
  "cat": "品牌型"
 },
 {
  "name": "Bobaup.com",
  "href": "/bobaup.html",
  "desc": "Boba 直指珍珠奶茶与饮品文化，Up 代表升级和增长。适合奶茶品牌、饮品连锁、餐饮加盟、外卖饮品平台或年轻化消费品牌。",
  "tags": [
   "奶茶饮品",
   "购物电商",
   "年轻消费"
  ],
  "cat": "品牌型"
 },
 {
  "name": "FoxToday.com",
  "href": "/foxtoday.html",
  "desc": "名字具有媒体感和时效感，适合新闻资讯、热点内容、科技观察、商业资讯或垂直内容平台，易于打造每日更新型品牌。",
  "tags": [
   "新闻资讯",
   "内容媒体",
   "媒体品牌"
  ],
  "cat": "内容媒体"
 },
 {
  "name": "OpenDTV.com",
  "href": "/opendtv.html",
  "desc": "DTV 可关联数字电视、视频内容、直播平台或开放媒体技术。适合影视资讯、流媒体导航、电视应用、内容分发或影音工具项目。",
  "tags": [
   "视频媒体",
   "内容媒体",
   "影音工具"
  ],
  "cat": "内容媒体"
 },
 {
  "name": "JoyHush.com",
  "href": "/joyhush.html",
  "desc": "带有快乐、安静、治愈感的品牌气质，适合情绪陪伴、轻社交、生活方式、礼品、睡眠放松或年轻化内容社区。",
  "tags": [
   "生活方式",
   "内容媒体",
   "治愈品牌"
  ],
  "cat": "品牌型"
 },
 {
  "name": "HelloKu.com",
  "href": "/helloku.html",
  "desc": "Hello 开头亲和力强，Ku 简短有记忆点。适合工具站、社区产品、AI 助手、个人主页、知识库或年轻化互联网品牌。",
  "tags": [
   "品牌型",
   "内容媒体",
   "社区产品"
  ],
  "cat": "品牌型"
 },
 {
  "name": "HelloAs.com",
  "href": "/helloas.html",
  "desc": "简洁、友好、开放感强，适合 AI 助手、在线服务、SaaS 工具、问答平台、学习社区或品牌入口网站。",
  "tags": [
   "品牌型",
   "AI工具",
   "品牌入口"
  ],
  "cat": "品牌型"
 },
 {
  "name": "SeekRoam.com",
  "href": "/seekroam.html",
  "desc": "Seek 代表探索，Roam 代表漫游旅行，适合旅行攻略、户外探索、数字游民、路线规划、酒店民宿或跨境生活平台。",
  "tags": [
   "旅行",
   "内容媒体",
   "数字游民"
  ],
  "cat": "品牌型"
 },
 {
  "name": "69Nav.com",
  "href": "/69nav.html",
  "desc": "数字加 Nav 组合直观好记，适合导航站、网址大全、工具导航、资源聚合、垂直行业导航或流量入口型网站。",
  "tags": [
   "导航站",
   "内容媒体",
   "流量入口"
  ],
  "cat": "内容媒体"
 },
 {
  "name": "FengShiZuPu.com/fengshizupu.cn",
  "href": "/fengshizupu.html",
  "desc": "“冯氏族谱”含义明确，适合冯氏家族文化、族谱整理、寻根问祖、宗亲交流、家族资料库或姓氏文化平台。",
  "tags": [
   "拼音中文",
   "姓氏文化",
   "宗亲平台"
  ],
  "cat": "华人市场"
 },
 {
  "name": "ChinaBSR.org/cnbsr.org",
  "href": "/chinabsr.html",
  "desc": ".org 属性适合机构、协会、研究组织或公益项目。China/CN 组合有地域与组织感，适合行业联盟、研究中心、公益组织或标准化项目。",
  "tags": [
   "组织机构",
   "华人项目",
   "投资收藏"
  ],
  "cat": "华人市场"
 },
 {
  "name": "LuckyNumberUSA.com",
  "href": "/luckynumberusa.html",
  "desc": "定位清晰，直指美国幸运号码、手机靓号、车牌号、吉祥号码等业务，适合号码展示、号码交易或全美号码服务平台。",
  "tags": [
   "幸运号码",
   "华人市场",
   "投资收藏"
  ],
  "cat": "华人市场"
 },
 {
  "name": "Amani.love",
  "href": "/amani-love.html",
  "desc": "Amani 发音优雅，.love 后缀情感属性强，适合婚恋、情感咨询、礼品、女性品牌、情侣社区或具有温度的生活方式项目。",
  "tags": [
   "情感品牌",
   "婚恋",
   "礼品生活"
  ],
  "cat": "内容媒体"
 },
 {
  "name": "ASA.vip",
  "href": "/asa-vip.html",
  "desc": "三字母短域名，简洁稀缺，.vip 后缀适合会员、私域、俱乐部、高端服务、短链接或品牌专属入口。",
  "tags": [
   "三字母",
   "VIP会员",
   "投资收藏"
  ],
  "cat": "品牌型"
 },
 {
  "name": "MockDMVTest.com",
  "href": "/mockdmvtest.html",
  "desc": "Mock DMV Test 的完整英文词组域名，就是「模拟驾考练习」本身。适合驾考题库、模拟考试、考试指南和驾驶教育项目，一看就懂，听一遍就能拼对。",
  "tags": [
   "品牌型",
   "驾考练习",
   "英文词组"
  ],
  "cat": "品牌型"
 }
];
function ready(fn){ if(document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
ready(function(){
  var actions = document.querySelector('.oa-actions, .header-actions');
  if(!actions) return;
  var style = document.createElement('style');
  style.textContent = [
    '.domain-search-backdrop{position:fixed;inset:0;background:rgba(15,23,42,.38);z-index:200;opacity:0;pointer-events:none;transition:opacity .15s}',
    '.domain-search-backdrop.open{opacity:1;pointer-events:auto}',
    '.domain-search-panel{position:fixed;top:74px;left:50%;transform:translate(-50%,-8px);width:min(680px,calc(100vw - 24px));max-height:min(70vh,560px);overflow:auto;background:#fff;border:1px solid #e4e4e7;border-radius:14px;box-shadow:0 12px 32px rgba(15,23,42,.16);z-index:201;opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}',
    '.domain-search-panel.open{opacity:1;pointer-events:auto;transform:translate(-50%,0)}',
    '.domain-search-inputrow{position:sticky;top:0;background:#fff;padding:12px;border-bottom:1px solid #f0f0f2}',
    '.domain-search-input{width:100%;box-sizing:border-box;font-size:16px;padding:11px 14px;border:1px solid #d4d4d8;border-radius:10px;outline:none}',
    '.domain-search-input:focus{border-color:#2563eb}',
    '.domain-search-results{padding:6px}',
    '.domain-search-item{display:block;padding:10px 12px;border-radius:10px;text-decoration:none;color:inherit}',
    '.domain-search-item:hover,.domain-search-item:focus{background:#f4f4f5}',
    '.domain-search-name{font-size:16px;font-weight:700;display:flex;align-items:center;gap:8px}',
    '.domain-search-cat{font-size:11px;font-weight:600;color:#2563eb;background:#eff6ff;border:1px solid #bfdbfe;border-radius:999px;padding:1px 8px}',
    '.domain-search-desc{font-size:13px;color:#52525b;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.domain-search-empty{padding:22px 14px;text-align:center;color:#71717a;font-size:14px}'
  ].join('');
  document.head.appendChild(style);
  var backdrop = document.createElement('div'); backdrop.className = 'domain-search-backdrop';
  var panel = document.createElement('div'); panel.className = 'domain-search-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', '搜索域名');
  var inputRow = document.createElement('div'); inputRow.className = 'domain-search-inputrow';
  var input = document.createElement('input'); input.className = 'domain-search-input'; input.type = 'search';
  input.placeholder = '搜索域名，如 OpenAA、购物、视频…'; input.setAttribute('aria-label', '搜索域名');
  inputRow.appendChild(input);
  var results = document.createElement('div'); results.className = 'domain-search-results';
  panel.appendChild(inputRow); panel.appendChild(results);
  document.body.appendChild(backdrop); document.body.appendChild(panel);
  function render(q){
    results.innerHTML = '';
    var query = (q || '').trim().toLowerCase();
    var hits = DOMAINS.filter(function(d){
      if(!query) return true;
      var hay = (d.name + ' ' + d.desc + ' ' + d.tags.join(' ') + ' ' + d.cat).toLowerCase();
      return query.split(/\s+/).every(function(w){ return hay.indexOf(w) !== -1; });
    });
    if(!hits.length){
      var empty = document.createElement('div'); empty.className = 'domain-search-empty';
      empty.textContent = '没有找到匹配的域名，换个关键词试试';
      results.appendChild(empty); return;
    }
    hits.forEach(function(d){
      var a = document.createElement('a'); a.className = 'domain-search-item'; a.href = d.href;
      var nameRow = document.createElement('div'); nameRow.className = 'domain-search-name';
      var nameSpan = document.createElement('span'); nameSpan.textContent = d.name;
      var cat = document.createElement('span'); cat.className = 'domain-search-cat'; cat.textContent = d.cat;
      nameRow.appendChild(nameSpan); nameRow.appendChild(cat);
      var desc = document.createElement('div'); desc.className = 'domain-search-desc'; desc.textContent = d.desc;
      a.appendChild(nameRow); a.appendChild(desc);
      results.appendChild(a);
    });
  }
  var btn = document.createElement('button');
  btn.className = actions.classList.contains('oa-actions') ? 'oa-icon' : 'share-button'; btn.type = 'button';
  btn.setAttribute('aria-label', '搜索域名'); btn.title = '搜索域名';
  btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.8-3.8"></path></svg>';
  function openSearch(){ backdrop.classList.add('open'); panel.classList.add('open'); render(input.value); setTimeout(function(){ input.focus(); }, 30); }
  function closeSearch(){ backdrop.classList.remove('open'); panel.classList.remove('open'); }
  function toggleSearch(){ if(panel.classList.contains('open')) closeSearch(); else openSearch(); }
  btn.addEventListener('click', toggleSearch);
  backdrop.addEventListener('click', closeSearch);
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeSearch(); });
  input.addEventListener('input', function(){ render(input.value); });
  actions.insertBefore(btn, actions.firstChild);
});
})();

// 顶部导航加载进度条：点击同源站内链接时触发，与上方搜索逻辑独立、互不干扰。
(function(){
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var track = null, bar = null, timer = null;
  function ensure(){
    if(track) return;
    var style = document.createElement('style');
    style.textContent = [
      '.nav-progress-track{position:fixed;top:0;left:0;width:100%;height:3px;background:rgba(37,99,235,0.15);z-index:2147483647;pointer-events:none;opacity:0}',
      '.nav-progress-track.on{opacity:1}',
      '.nav-progress-bar{height:100%;width:0;background:#2563eb}',
      '.nav-progress-bar.go{transition:width 5s cubic-bezier(0.1, 0.6, 0.2, 1);width:70%}'
    ].join('');
    document.head.appendChild(style);
    track = document.createElement('div'); track.className = 'nav-progress-track'; track.setAttribute('aria-hidden', 'true');
    bar = document.createElement('div'); bar.className = 'nav-progress-bar';
    track.appendChild(bar);
    document.body.appendChild(track);
  }
  function reset(){
    if(timer){ clearTimeout(timer); timer = null; }
    if(!track) return;
    track.classList.remove('on');
    bar.classList.remove('go');
    bar.style.width = '0';
  }
  function start(){
    ensure();
    if(!track) return;
    reset();
    track.classList.add('on');
    void bar.offsetWidth;
    bar.style.width = '';
    bar.classList.add('go');
    timer = setTimeout(reset, 10000);
  }
  document.addEventListener('click', function(e){
    if(e.defaultPrevented) return;
    if(e.button !== undefined && e.button !== 0) return;
    if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var el = e.target;
    var a = el && el.closest ? el.closest('a[href]') : null;
    if(!a) return;
    if(a.target && a.target !== '_self') return;
    if(a.hasAttribute('download')) return;
    var raw = a.getAttribute('href') || '';
    if(!raw || raw.charAt(0) === '#') return;
    var url;
    try { url = new URL(a.href, window.location.href); } catch(err){ return; }
    if(url.protocol !== 'http:' && url.protocol !== 'https:') return;
    if(url.origin !== window.location.origin) return;
    if(url.pathname === window.location.pathname && url.search === window.location.search) return;
    start();
  }, true);
  window.addEventListener('pageshow', reset);
  function ready(fn){ if(document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(ensure);
})();
