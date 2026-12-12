/* ========= 1. SET YOUR GTM ID HERE (only place needed) ========= */
const GTM_ID = 'GTM-T8CPGWKG';

window.dataLayer = window.dataLayer || [];
const dl = o => { dataLayer.push(o); console.log('%cdataLayer','color:#ff4d2e;font-weight:bold',o); };
if (GTM_ID !== 'GTM-XXXXXXX') {
  dl({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID; document.head.appendChild(s);
}

/* ========= 2. Data ========= */
const CATS = { tech:['💻','Technology','#5b3df5,#00c6ff'], sports:['⚽','Sports','#ff4d2e,#ffb347'], business:['📈','Business','#11998e,#38ef7d'], world:['🌍','World','#f857a6,#ff5858'], science:['🔬','Science','#4776e6,#8e54e9'] };
const A = [
 [1,'tech','AI assistants now write a third of all code','Developers report huge productivity gains, but reviewers warn about hidden bugs and security gaps.','Teams across the industry have started pairing with AI tools daily.','Experts say review practices matter more than ever.','Companies are retraining engineers to supervise rather than type.','Alex Rao',4],
 [2,'sports','Underdogs stun champions in last-minute thriller','A 94th-minute goal rewrote the season in front of a roaring home crowd.','Fans spilled onto the pitch moments after the whistle.','The manager called it the proudest night of his career.','The league table now looks wide open.','Sam Patel',3],
 [3,'business','Startups shift from growth-at-all-costs to profit','Investors now ask about margins before they ask about users.','Hiring has slowed while revenue per employee is rising.','Analysts expect a wave of mergers next year.','Founders say discipline is the new hustle.','Priya Shah',5],
 [4,'world','Cities race to go car-free downtown','Pedestrian zones are boosting local shops and cutting air pollution.','Residents were skeptical at first, but surveys show strong support.','Several capitals plan similar bans within five years.','Critics worry about delivery access and costs.','Lena Ortiz',4],
 [5,'science','New telescope spots oldest galaxy ever recorded','Light from the galaxy travelled over 13 billion years to reach us.','Researchers say it challenges models of early star formation.','More observations are scheduled for next spring.','The finding is awaiting peer review.','Dr. Mia Chen',6],
 [6,'tech','Browsers get smarter about privacy by default','Third-party tracking is shrinking, changing how marketers measure.','First-party data and consent are now the centre of analytics.','Server-side tagging is gaining ground.','Expect more changes to cookies in the coming year.','Alex Rao',5],
 [7,'business','Remote work is reshaping small-town economies','Cafes and coworking spaces are thriving outside big cities.','Housing prices in some towns doubled in three years.','Local councils are scrambling to add services.','The trend shows few signs of reversing.','Priya Shah',4],
 [8,'science','Ocean batteries could store solar power for weeks','A pilot plant uses seawater pressure to hold energy cheaply.','Engineers say costs could fall below lithium within a decade.','Tests continue through winter.','Funding for a second site was approved.','Dr. Mia Chen',5],
 [9,'sports','Teen sprinter breaks national record twice in one day','She shaved another hundredth off her heat time in the final.','Coaches credit smarter recovery and sleep tracking.','She now eyes the world junior title.','Sponsors are already lining up.','Sam Patel',3],
 [10,'world','Global climate talks end with surprise funding pact','Rich nations agreed to a new fund for vulnerable regions.','Details on who pays and when are still vague.','Activists call it a start, not a solution.','A review is planned in twelve months.','Lena Ortiz',5]
].map(a => ({id:a[0],cat:a[1],title:a[2],sum:a[3],body:[a[3],a[4],a[5],a[6]],author:a[7],mins:a[8]}));

/* ========= 3. Helpers ========= */
const $ = s => document.querySelector(s);
const q = new URLSearchParams(location.search);
const ls = { get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}}, set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}} };
const toast = m => { const t=$('#toast'); t.textContent=m; t.className='s'; setTimeout(()=>t.className='',2200); };
const card = (a,big) => `<a class="card ${big?'big':''}" href="article.html?id=${a.id}" data-id="${a.id}" data-cat="${a.cat}" data-title="${a.title}">
 <div class="img" style="background:linear-gradient(135deg,${CATS[a.cat][2]})">${CATS[a.cat][0]}</div>
 <div class="t"><span class="tag">${CATS[a.cat][1]}</span><h3>${a.title}</h3><p class="mut">${a.sum}</p><p class="mut">${a.author} · ${a.mins} min read</p></div></a>`;

/* ========= 4. User properties (stored + pushed on every page) ========= */
const visits = ls.get('visits',0) + 1; ls.set('visits',visits);
const favs = ls.get('catClicks',{}); 
const favCat = Object.keys(favs).sort((a,b)=>favs[b]-favs[a])[0] || 'none';
let theme = ls.get('theme','light'); document.documentElement.dataset.theme = theme;
const page = document.body.dataset.page;

dl({ event:'user_data_ready', user_type: visits>1?'returning':'new', visit_count: visits, favorite_category: favCat, theme: theme, newsletter_subscriber: ls.get('subscribed',false)?'yes':'no' });

/* ========= 5. Layout ========= */
document.body.insertAdjacentHTML('afterbegin', `<div id="bar"></div><div id="toast"></div>
<div class="tick"><span>🔴 LIVE: ${A.map(a=>a.title).join('  •  ')}</span></div>
<header><div class="w nav"><a class="logo" href="index.html">Pulse<b>.</b>News</a>
${Object.entries(CATS).map(([k,v])=>`<a class="l" href="category.html?cat=${k}" data-nav="${k}">${v[1]}</a>`).join('')}
<a class="l" href="about.html">About</a><span class="sp"></span>
<input id="search" placeholder="Search news…" size="14"><button class="g" id="themeBtn">${theme==='dark'?'☀️':'🌙'}</button></div></header>
<main class="w" id="main"></main>
<footer><div class="w"><h2 style="margin:0">Get the daily Pulse 📬</h2><form id="nl"><input name="email" type="email" placeholder="you@email.com" required>
<select name="topic">${Object.entries(CATS).map(([k,v])=>`<option value="${k}">${v[1]}</option>`).join('')}</select><button>Subscribe</button></form>
<p class="mut">Demo site for learning Google Tag Manager. © Pulse.News</p></div></footer>`);

/* ========= 6. Page content ========= */
const M = $('#main'); let pageCat = 'none', pageTitle = document.title;
if (page === 'home') {
  M.innerHTML = `<div class="hero">${card(A[0],1)}<div style="display:grid;gap:20px">${card(A[1])}${card(A[2])}</div></div><h2>Latest stories</h2><div class="grid" id="grid">${A.slice(3).map(a=>card(a)).join('')}</div>`;
} else if (page === 'category') {
  const c = CATS[q.get('cat')] ? q.get('cat') : 'tech'; pageCat = c;
  M.innerHTML = `<h2>${CATS[c][0]} ${CATS[c][1]}</h2><div class="chips">${Object.entries(CATS).map(([k,v])=>`<a class="chip ${k===c?'on':''}" href="category.html?cat=${k}">${v[1]}</a>`).join('')}</div><div class="grid" id="grid">${A.filter(a=>a.cat===c).map(a=>card(a)).join('')}</div>`;
} else if (page === 'article') {
  const a = A.find(x=>x.id==q.get('id')) || A[0]; pageCat = a.cat; pageTitle = a.title; document.title = a.title;
  M.innerHTML = `<article><span class="tag">${CATS[a.cat][1]}</span><h1>${a.title}</h1><p class="mut">By ${a.author} · ${a.mins} min read</p>
  <div class="img" style="background:linear-gradient(135deg,${CATS[a.cat][2]});height:260px;border-radius:18px;display:grid;place-items:center;font-size:90px">${CATS[a.cat][0]}</div>
  <div class="actions"><button class="g" data-share="twitter">Share on X</button><button class="g" data-share="whatsapp">WhatsApp</button><button class="g" data-share="copy_link">Copy link</button><button id="bm" class="g">🔖 Bookmark</button></div>
  ${a.body.map(p=>`<p>${p}</p>`).join('')}<div id="end"></div></article>
  <h2>Related</h2><div class="grid">${A.filter(x=>x.cat===a.cat&&x.id!==a.id).concat(A.filter(x=>x.cat!==a.cat)).slice(0,3).map(x=>card(x)).join('')}</div>`;
  dl({ event:'article_view', article_id:a.id, article_title:a.title, article_category:a.cat, article_author:a.author, read_time_min:a.mins });
  document.querySelectorAll('[data-share]').forEach(b=>b.onclick=()=>{ dl({event:'share_click',method:b.dataset.share,article_id:a.id,article_title:a.title}); if(b.dataset.share==='copy_link'){navigator.clipboard?.writeText(location.href);} toast('Shared via '+b.dataset.share); });
  $('#bm').onclick=()=>{ dl({event:'bookmark_add',article_id:a.id,article_category:a.cat}); toast('Bookmarked!'); };
  let done=false; new IntersectionObserver(e=>{ if(e[0].isIntersecting&&!done){done=true; dl({event:'read_complete',article_id:a.id,article_title:a.title});} }).observe($('#end'));
  addEventListener('scroll',()=>{ $('#bar').style.width = (scrollY/(document.body.scrollHeight-innerHeight)*100)+'%'; });
} else if (page === 'about') {
  M.innerHTML = `<article><h1>About Pulse.News</h1><p>A practice site for learning Google Tag Manager: pages, clicks, forms, scrolls and user properties.</p><h2>Contact us</h2>
  <form id="cf"><p><input name="name" placeholder="Your name" required style="width:100%"></p><p><select name="reason" style="width:100%"><option>General</option><option>Advertising</option><option>Feedback</option></select></p><p><textarea name="msg" rows="4" placeholder="Message" required></textarea></p><button>Send</button></form></article>`;
  $('#cf').onsubmit = e => { e.preventDefault(); dl({event:'contact_submit',form_id:'contact_form',contact_reason:e.target.reason.value}); toast('Message sent (demo)'); e.target.reset(); };
}
if (page !== 'article') $('#bar').style.display='none';

/* ========= 7. Page-level data + global events ========= */
dl({ event:'page_data', page_type:page, content_category:pageCat, page_title_clean:pageTitle });

document.addEventListener('click', e => {
  const c = e.target.closest('.card');
  if (c) { favs[c.dataset.cat]=(favs[c.dataset.cat]||0)+1; ls.set('catClicks',favs);
    dl({ event:'article_click', article_id:c.dataset.id, article_title:c.dataset.title, article_category:c.dataset.cat, click_location:page }); }
  const n = e.target.closest('[data-nav]'); if (n) dl({ event:'nav_click', nav_item:n.dataset.nav });
});
$('#themeBtn').onclick = () => { theme = theme==='dark'?'light':'dark'; document.documentElement.dataset.theme=theme; ls.set('theme',theme); $('#themeBtn').textContent=theme==='dark'?'☀️':'🌙'; dl({event:'theme_toggle',theme:theme}); };
let st; $('#search').oninput = e => { clearTimeout(st); const v=e.target.value.trim(); const g=$('#grid');
  if(g){ g.querySelectorAll('.card').forEach(c=>c.style.display=c.dataset.title.toLowerCase().includes(v.toLowerCase())?'':'none'); }
  st=setTimeout(()=>{ if(v.length>2) dl({event:'search',search_term:v}); },800); };
$('#nl').onsubmit = e => { e.preventDefault(); ls.set('subscribed',true);
  dl({ event:'newsletter_signup', form_id:'newsletter_footer', newsletter_topic:e.target.topic.value, newsletter_subscriber:'yes' }); toast('Subscribed! 🎉'); e.target.reset(); };
