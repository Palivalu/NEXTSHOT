/* NEXTSHOT ChatGPT-style navigation and conversation search shell */
(()=> {
 const $=s=>document.querySelector(s);
 const make=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e;};
 function init(){
  if(document.querySelector('.nx-topbar'))return;
  const top=make('header','nx-topbar',`<div class="nx-top-left"><button class="nx-icon" id="nxMenu" aria-label="Hap menynë">☰</button><div><span class="nx-top-title">NEXTSHOT</span><span class="nx-top-sub" id="nxViewTitle"></span></div></div><div class="nx-top-right"><button class="nx-icon" id="nxSearch" aria-label="Kërko">⌕</button><button class="nx-icon" id="nxMore" aria-label="Më shumë">⋮</button></div>`);
  const scrim=make('div','nx-drawer-scrim');
  const drawer=make('aside','nx-drawer',`<div class="nx-drawer-brand"><span>NEXTSHOT</span><small>Film knowledge · for life</small></div><div class="nx-drawer-search"><span>⌕</span><button id="nxDrawerSearch">Kërko në NEXTSHOT</button></div><div class="nx-drawer-section">HAPËSIRAT</div><button class="nx-drawer-item" data-view="home"><span class="nx-symbol">✎</span> Bisedë e re</button><button class="nx-drawer-item" data-view="learning"><span class="nx-symbol">◫</span> Mësimi dhe kurset</button><button class="nx-drawer-item" data-view="glossary"><span class="nx-symbol">▤</span> Referenca filmike</button><button class="nx-drawer-item" data-view="checks"><span class="nx-symbol">☷</span> Analiza</button><button class="nx-drawer-item" data-view="library"><span class="nx-symbol">▣</span> Biblioteka</button><button class="nx-drawer-item" data-view="studio"><span class="nx-symbol">✳</span> Studio e projekteve</button><div class="nx-drawer-section">TË TJERA</div><button class="nx-drawer-item" data-view="account"><span class="nx-symbol">◎</span> Profili dhe cilësimet</button><div class="nx-drawer-spacer"></div><div class="nx-profile"><div class="nx-avatar">NX</div><div><b>NEXTSHOT</b><small>Film Knowledge for Life</small></div></div>`);
  const menu=make('div','nx-more-menu',`<button data-nx-action="account">Profili dhe cilësimet</button><button data-nx-action="backup">Eksporto kopjen rezervë</button><button data-nx-action="admin">Administrimi</button>`);
  const composer=make('div','nx-composer-wrap',`<form class="nx-composer" id="nxComposer"><button type="button" class="nx-add" id="nxAdd" aria-label="Hap hapësirat">＋</button><input id="nxPrompt" autocomplete="off" placeholder="Pyet për filmin ose kërko një term…"><button class="nx-send" type="submit" aria-label="Kërko">↑</button></form>`);
  document.body.append(top,scrim,drawer,menu,composer);
  const close=()=>document.body.classList.remove('nx-drawer-open');
  $('#nxMenu').addEventListener('click',()=>document.body.classList.toggle('nx-drawer-open'));
  scrim.addEventListener('click',close);
  drawer.addEventListener('click',e=>{if(e.target.closest('[data-view]'))close();});
  $('#nxSearch').addEventListener('click',()=>{const p=$('#nxPrompt');p.focus();p.placeholder='Kërko në NEXTSHOT…';});
  $('#nxDrawerSearch').addEventListener('click',()=>{close();$('#nxPrompt').focus();});
  $('#nxMore').addEventListener('click',()=>menu.classList.toggle('open'));
  document.addEventListener('click',e=>{if(!e.target.closest('#nxMore')&&!e.target.closest('.nx-more-menu'))menu.classList.remove('open');});
  menu.addEventListener('click',e=>{const b=e.target.closest('[data-nx-action]');if(!b)return;menu.classList.remove('open');if(b.dataset.nxAction==='account')document.querySelector('#accountBtn')?.click();if(b.dataset.nxAction==='backup')document.querySelector('#exportData')?.click();if(b.dataset.nxAction==='admin')document.querySelector('#adminAccess')?.click();});
  $('#nxAdd').addEventListener('click',()=>{document.body.classList.add('nx-drawer-open');});
  $('#nxComposer').addEventListener('submit',e=>{e.preventDefault();const q=$('#nxPrompt').value.trim();if(!q)return;const h=$('#homeSearch');if(h){h.value=q;h.dispatchEvent(new Event('input',{bubbles:true}));}const glossary=$('#glossarySearch');if(glossary){glossary.value=q;glossary.dispatchEvent(new Event('input',{bubbles:true}));}if(!document.querySelector('#homeView.active'))document.querySelector('[data-view="glossary"]')?.click();else{const results=$('#homeSearchResults');const first=results?.querySelector('button');if(first)first.click();else{document.querySelector('[data-view="glossary"]')?.click();}}$('#nxPrompt').value='';});
  document.querySelectorAll('.nx-suggestion').forEach(b=>b.addEventListener('click',()=>{$('#nxPrompt').value=b.dataset.query||b.textContent.trim();$('#nxComposer').requestSubmit();}));
  const titles={home:'',learning:'· Mësimi',glossary:'· Referenca',checks:'· Analiza',library:'· Biblioteka',studio:'· Studio',account:'· Profili',admin:'· Administrimi',categories:'· Kategoritë'};
  const update=()=>{const active=document.querySelector('.view.active');const name=(active?.id||'homeView').replace('View','');$('#nxViewTitle').textContent=titles[name]||'';drawer.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===name));};
  const original=window.showView;
  if(typeof original==='function')window.showView=function(...args){const out=original.apply(this,args);update();return out;};
  document.addEventListener('click',e=>{if(e.target.closest('[data-view],[data-go]'))setTimeout(update,0);});
  const home=$('#homeView');
  if(home&&!home.querySelector('.nx-home-welcome')){
   const welcome=make('div','nx-home-welcome',`<h1>Çfarë dëshiron të mësosh për filmin?</h1><p>Kërko terma, eksploro konceptet, analizo një skenë ose vazhdo studimin tënd.</p><div class="nx-suggestions"><button class="nx-suggestion" data-query="Madhësitë e kuadrit"><b>Madhësitë e kuadrit</b><span>Kupto planet dhe përdorimin e tyre</span></button><button class="nx-suggestion" data-query="Si analizohet një skenë?"><b>Analizo një skenë</b><span>Hapat dhe lista praktike e kontrollit</span></button><button class="nx-suggestion" data-query="Kinematografia"><b>Kinematografia</b><span>Kamera, drita dhe kompozimi</span></button><button class="nx-suggestion" data-query="Montazhi"><b>Montazhi</b><span>Ritmi dhe ndërtimi i kohës filmike</span></button></div>`);
   home.prepend(welcome);
  }
  update();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();