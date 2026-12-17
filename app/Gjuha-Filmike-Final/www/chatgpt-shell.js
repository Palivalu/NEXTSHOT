/* NEXTSHOT ChatGPT-style navigation and conversation search shell */
(()=> {
 const $=s=>document.querySelector(s);
 const make=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e;};
 function init(){
  if(document.querySelector('.nx-topbar'))return;
  const top=make('header','nx-topbar',`<div class="nx-top-left"><button class="nx-icon" id="nxMenu" aria-label="Hap menynë">☰</button><span class="nx-top-title">NEXTSHOT</span></div><div class="nx-top-right"><div class="nx-language"><button type="button" data-lang="sq" title="Shqip">🇦🇱</button><button type="button" data-lang="mk" title="Македонски">🇲🇰</button><button type="button" data-lang="en" title="English">🇬🇧</button></div><button class="nx-icon" id="nxMore" aria-label="Më shumë">⋮</button></div>`);
  const scrim=make('div','nx-drawer-scrim');
  const drawer=make('aside','nx-drawer',`<div class="nx-drawer-brand"><span>NEXTSHOT</span></div><div class="nx-drawer-search"><span>⌕</span><button id="nxDrawerSearch">Kërko në NEXTSHOT</button></div><div class="nx-drawer-section">HAPËSIRAT</div><button class="nx-drawer-item" data-view="home"><span class="nx-symbol">✎</span> Bisedë e re</button><button class="nx-drawer-item" data-view="learning"><span class="nx-symbol">◫</span> Mësimi dhe kurset</button><button class="nx-drawer-item" data-view="glossary"><span class="nx-symbol">▤</span> Referenca filmike</button><button class="nx-drawer-item" data-view="checks"><span class="nx-symbol">☷</span> Analiza</button><button class="nx-drawer-item" data-view="library"><span class="nx-symbol">▣</span> Biblioteka</button><button class="nx-drawer-item" data-view="studio"><span class="nx-symbol">✳</span> Studio e projekteve</button><button class="nx-drawer-item" id="nxStudentDocuments"><span class="nx-symbol">▧</span> Dokumentet e mia</button><div class="nx-drawer-section">TË TJERA</div><button class="nx-drawer-item" data-view="account"><span class="nx-symbol">◎</span> Profili dhe cilësimet</button><div class="nx-drawer-spacer"></div><div class="nx-profile"><div class="nx-avatar">NX</div><div><b>NEXTSHOT</b><small>Film Knowledge for Life</small></div></div>`);
  const menu=make('div','nx-more-menu',`<button data-nx-action="newchat">Bisedë e re</button><button data-nx-action="account">Profili dhe cilësimet</button><button data-nx-action="backup">Eksporto kopjen rezervë</button><button data-nx-action="admin" id="nxRoleAction">Hyr si admin</button>`);
  const plusMenu=make('div','nx-plus-menu',`<div class="nx-plus-heading" id="nxPlusHeading">Veprime të shpejta</div><div id="nxPlusActions"></div>`);
  const plusScrim=make('div','nx-plus-scrim');
  const composer=make('div','nx-composer-wrap',`<form class="nx-composer" id="nxComposer"><button type="button" class="nx-add" id="nxAdd" aria-label="Hap hapësirat">＋</button><input id="nxPrompt" autocomplete="off" placeholder="Pyet për filmin ose kërko një term…"><button class="nx-send" type="submit" aria-label="Kërko">↑</button></form>`);
  document.body.append(top,scrim,drawer,menu,plusScrim,plusMenu,composer);
  const close=()=>document.body.classList.remove('nx-drawer-open');
  $('#nxMenu').addEventListener('click',()=>document.body.classList.toggle('nx-drawer-open'));
  scrim.addEventListener('click',close);
  drawer.addEventListener('click',e=>{if(e.target.closest('[data-view]'))close();});

  $('#nxDrawerSearch').addEventListener('click',()=>{close();$('#nxPrompt').focus();});
  $('#nxMore').addEventListener('click',()=>menu.classList.toggle('open'));
  document.addEventListener('click',e=>{if(!e.target.closest('#nxMore')&&!e.target.closest('.nx-more-menu'))menu.classList.remove('open');});
  const isAdmin=()=>document.querySelector('#roleBadge')?.textContent.trim()==='ADMIN';
  const closePlus=()=>{plusMenu.classList.remove('open');plusScrim.classList.remove('open');};
  const openPlus=()=>{const admin=isAdmin();$('#nxPlusHeading').textContent=admin?'Krijo dhe menaxho':'Mjetet e mia të studimit';$('#nxPlusActions').innerHTML=admin
   ?'<button data-plus-action="idea"><span>✳</span><b>Ide / projekt i ri</b><small>Hap një projekt në Studio</small></button><button data-plus-action="book"><span>▤</span><b>Shto libër të ri</b><small>Krijo koleksion dhe kapituj</small></button><button data-plus-action="term"><span>＋</span><b>Term / pyetje–përgjigje e re</b><small>Shto përmbajtje në referencë</small></button><button data-plus-action="exercise"><span>☷</span><b>Menaxho ushtrimet</b><small>Hap mjetet e analizës</small></button>'
   :'<button data-plus-action="note"><span>✎</span><b>Shënim personal</b><small>Ruaj një ide gjatë studimit</small></button><button data-plus-action="saved"><span>☆</span><b>Materialet e ruajtura</b><small>Hap bibliotekën tënde</small></button><button data-plus-action="learning"><span>◫</span><b>Vazhdo mësimin</b><small>Kthehu te aktivitetet</small></button><button data-plus-action="question"><span>⌕</span><b>Kërko në referencë</b><small>Gjej një term ose koncept</small></button>';
   plusMenu.classList.add('open');plusScrim.classList.add('open');};
  $('#nxAdd').addEventListener('click',openPlus);plusScrim.addEventListener('click',closePlus);
  plusMenu.addEventListener('click',e=>{const b=e.target.closest('[data-plus-action]');if(!b)return;const action=b.dataset.plusAction;closePlus();
   if(action==='idea'){if(typeof showView==='function')showView('studio');setTimeout(()=>document.querySelector('#addStudioProject')?.click(),80);}
   if(action==='book')document.querySelector('#addBookBtn')?.click();
   if(action==='term')document.querySelector('#addTermBtn')?.click();
   if(action==='exercise')document.querySelector('[data-view="checks"]')?.click();
   if(action==='note')createStudentNote();
   if(action==='saved'){if(typeof showView==='function')showView('library');document.querySelector('[data-libtab="saved"]')?.click();}
   if(action==='learning')document.querySelector('[data-view="learning"]')?.click();
   if(action==='question'){$('#nxPrompt').focus();$('#nxPrompt').placeholder='Çfarë dëshiron të kërkosh?';}
  });
  const refreshRoleActions=()=>{const b=$('#nxRoleAction');if(b)b.textContent=isAdmin()?'Dil nga administrimi':'Hyr si admin';};
  const roleObserver=new MutationObserver(refreshRoleActions);const roleBadge=$('#roleBadge');if(roleBadge)roleObserver.observe(roleBadge,{childList:true,characterData:true,subtree:true});refreshRoleActions();
  menu.addEventListener('click',e=>{const b=e.target.closest('[data-nx-action]');if(!b)return;menu.classList.remove('open');if(b.dataset.nxAction==='account')document.querySelector('#accountBtn')?.click();if(b.dataset.nxAction==='backup')document.querySelector('#exportData')?.click();if(b.dataset.nxAction==='admin'){if(isAdmin())document.querySelector('#adminLogout')?.click();else document.querySelector('#adminAccess')?.click();}if(b.dataset.nxAction==='newchat'){historyItems=[];try{localStorage.removeItem('nextshot-conversation-v1')}catch{}welcome?.classList.remove('nx-welcome-hidden');renderHistory();$('#nxPrompt').focus();}});
  function createStudentNote(){if(typeof modal!=='function')return;modal('Shënim personal','<p>Shënimi ruhet lokalisht në bibliotekën tënde. Nuk ndryshon materialet zyrtare të NEXTSHOT.</p><div class="field"><label>TITULLI</label><input id="nxStudentNoteTitle" maxlength="100" placeholder="Titulli i shënimit"></div><div class="field"><label>SHËNIMI</label><textarea id="nxStudentNoteBody" rows="5" placeholder="Shkruaj idenë, pyetjen ose vërejtjen…"></textarea></div>','<button class="modal-cancel" onclick="closeModal()">Anulo</button><button class="modal-save" id="nxSaveStudentNote">Ruaj shënimin</button>');document.querySelector('#nxSaveStudentNote').onclick=()=>{const title=document.querySelector('#nxStudentNoteTitle').value.trim(),body=document.querySelector('#nxStudentNoteBody').value.trim();if(!title||!body){toast('Plotëso titullin dhe shënimin.');return;}saved.notes=saved.notes||{};saved.notes['note-'+(crypto.randomUUID?crypto.randomUUID():Date.now())]='['+title+'] '+body;persist();closeModal();toast('Shënimi u ruajt në bibliotekën tënde.');};}
  const transcript=make('section','nx-transcript');transcript.id='nxTranscript';let welcome=$('#homeView .nx-home-welcome');if(welcome)welcome.after(transcript);
  const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clean=v=>String(v||'').replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim();
  const loadHistory=()=>{try{return JSON.parse(localStorage.getItem('nextshot-conversation-v1')||'[]').slice(-30)}catch{return []}};
  let historyItems=loadHistory();
  const renderHistory=()=>{transcript.innerHTML=historyItems.map(m=>m.role==='user'?'<div class="nx-message nx-user-message"><div>'+safe(m.text)+'</div></div>':'<article class="nx-message nx-assistant-message"><div class="nx-answer-label"><span class="nx-avatar-small">NX</span><b>NEXTSHOT · REFERENCË OFFLINE</b></div><div class="nx-answer-copy">'+safe(m.text)+'</div>'+(m.results?.length?'<div class="nx-answer-results">'+m.results.map(x=>'<button class="nx-answer-result" '+(x.kind==='Kapitull libri'?'data-search-chapter="'+safe(x.id)+'" data-search-book="'+safe(x.bookId)+'"':'data-open="'+safe(x.id)+'"')+'><b>'+safe(x.title)+'</b><span>'+safe(x.kind)+'</span><small>'+safe(x.snippet)+'</small></button>').join('')+'</div>':'<div class="nx-no-match">Nuk u gjet material i drejtpërdrejtë në koleksionin lokal. Provo një term më të shkurtër ose hap Referencën Filmike.</div>')+'</article>').join('');transcript.scrollIntoView({block:'nearest',behavior:'smooth'});};
  const answerQuery=q=>{
   const tokens=q.toLocaleLowerCase().split(/[^\p{L}\p{N}]+/u).filter(x=>x.length>2);
   const terms=typeof allTerms==='function'?allTerms():[];
   const checks=typeof DB!=='undefined'?(DB.checks||[]):[];
   const books=typeof saved!=='undefined'?(saved.books||[]):[];
   const pool=[...terms.map(x=>({...x,_kind:'Fjalor'})),...checks.map(x=>({...x,_kind:'Listë analize'}))];
   const score=x=>{const title=clean(x.title).toLocaleLowerCase(),body=clean(x.text||x.search||'').toLocaleLowerCase();return tokens.reduce((n,t)=>n+(title.includes(t)?5:0)+(body.includes(t)?1:0),0)};
   const results=pool.map(x=>({x,score:score(x)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,6).map(({x})=>({id:x.id,title:x.title,kind:x._kind,snippet:clean(x.text||x.search).slice(0,230)}));
   if(!results.length){for(const book of books){const walk=nodes=>(nodes||[]).forEach(c=>{const text=[c.title,...(c.blocks||[]).map(b=>b.content||b.caption||'')].join(' ');const sc=tokens.reduce((n,t)=>n+(text.toLowerCase().includes(t)?1:0),0);if(sc)results.push({id:c.id,title:c.title,kind:'Kapitull libri',snippet:clean(text).slice(0,230),score:sc,bookId:book.id});walk(c.children);});walk(book.chapters);}results.sort((a,b)=>b.score-a.score);results.splice(6);}
   return results;
  };
  const submitQuestion=q=>{const question=q.trim();if(!question)return;historyItems.push({role:'user',text:question});const results=answerQuery(question);const response=results.length?'Gjeta materiale të lidhura në bibliotekën lokale të NEXTSHOT. Këto janë burimet që mund të hapësh dhe të studiosh. Përgjigjja bazohet te përmbajtja e indeksuar, jo te hamendësime.':'Nuk gjeta një burim të drejtpërdrejtë për këtë pyetje në koleksionin aktual. Mund ta kërkosh me një term tjetër ose të eksplorosh kategoritë e referencës.';historyItems.push({role:'assistant',text:response,results});historyItems=historyItems.slice(-30);try{localStorage.setItem('nextshot-conversation-v1',JSON.stringify(historyItems));}catch{}welcome?.classList.toggle('nx-welcome-hidden',historyItems.length>0);renderHistory();$('#nxPrompt').value='';};
  $('#nxComposer').addEventListener('submit',e=>{e.preventDefault();submitQuestion($('#nxPrompt').value);});
  
  if(historyItems.length){welcome?.classList.add('nx-welcome-hidden');renderHistory();}


  const titles={home:'',learning:'· Mësimi',glossary:'· Referenca',checks:'· Analiza',library:'· Biblioteka',studio:'· Studio',account:'· Profili',admin:'· Administrimi',categories:'· Kategoritë'};
  const update=()=>{const active=document.querySelector('.view.active');const name=(active?.id||'homeView').replace('View','');$('#nxViewTitle').textContent=titles[name]||'';drawer.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===name));};
  const original=window.showView;
  if(typeof original==='function')window.showView=function(...args){const out=original.apply(this,args);update();return out;};
  document.addEventListener('click',e=>{if(e.target.closest('[data-view],[data-go]'))setTimeout(update,0);});
  const home=$('#homeView');
  if(home&&!home.querySelector('.nx-home-welcome')){
   const welcome=make('div','nx-home-welcome',`<h1>Çfarë dëshiron të mësosh për filmin?</h1><p>Kërko terma, eksploro konceptet, analizo një skenë ose vazhdo studimin tënd.</p><div class="nx-suggestions"><button class="nx-suggestion" data-query="Madhësitë e kuadrit"><b>Madhësitë e kuadrit</b><span>Kupto planet dhe përdorimin e tyre</span></button><button class="nx-suggestion" data-query="Si analizohet një skenë?"><b>Analizo një skenë</b><span>Hapat dhe lista praktike e kontrollit</span></button><button class="nx-suggestion" data-query="Kinematografia"><b>Kinematografia</b><span>Kamera, drita dhe kompozimi</span></button><button class="nx-suggestion" data-query="Montazhi"><b>Montazhi</b><span>Ritmi dhe ndërtimi i kohës filmike</span></button></div>`);
   home.prepend(welcome);welcome=$('#homeView .nx-home-welcome');
  }
  home.addEventListener('click',e=>{const b=e.target.closest('.nx-suggestion');if(b)submitQuestion(b.dataset.query||b.textContent.trim());});
  const ui={sq:['Pyet për filmin ose kërko një term…','Çfarë dëshiron të mësosh për filmin?','Kërko terma, eksploro konceptet, analizo një skenë ose vazhdo studimin tënd.'],
    mk:['Прашај за филм или пребарај поим…','Што сакаш да научиш за филмот?','Пребарувај поими, истражувај концепти, анализирај сцена или продолжи со учењето.'],
    en:['Ask about film or search a term…','What would you like to learn about film?','Search terms, explore concepts, analyse a scene or continue learning.']};
  const applyLang=k=>{const v=ui[k]||ui.sq;try{localStorage.setItem('nextshot-interface-language',k)}catch(e){};document.documentElement.lang=k;$('#nxPrompt').placeholder=v[0];const h=$('#homeView .nx-home-welcome h1'),p=$('#homeView .nx-home-welcome p');if(h)h.textContent=v[1];if(p)p.textContent=v[2];document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===k));};
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>applyLang(b.dataset.lang)));
  applyLang(localStorage.getItem('nextshot-interface-language')||'sq');
  const ui={sq:['Pyet për filmin ose kërko një term…','Çfarë dëshiron të mësosh për filmin?','Kërko terma, eksploro konceptet, analizo një skenë ose vazhdo studimin tënd.'],mk:['Прашај за филм или пребарај поим…','Што сакаш да научиш за филмот?','Пребарувај поими, истражувај концепти, анализирај сцена или продолжи со учењето.'],en:['Ask about film or search a term…','What would you like to learn about film?','Search terms, explore concepts, analyse a scene or continue learning.']}; const applyLang=k=>{const v=ui[k]||ui.sq;try{localStorage.setItem('nextshot-interface-language',k)}catch(e){};document.documentElement.lang=k;$('#nxPrompt').placeholder=v[0];const h=$('#homeView .nx-home-welcome h1'),p=$('#homeView .nx-home-welcome p');if(h)h.textContent=v[1];if(p)p.textContent=v[2];document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===k));};document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>applyLang(b.dataset.lang)));applyLang(localStorage.getItem('nextshot-interface-language')||'sq');
  $('#nxStudentDocuments').addEventListener('click',()=>{close();let v=$('#nxStudentDocumentsView');if(!v){v=make('section','view','<header class="page-intro"><span class="eyebrow">NEXTSHOT / STUDENT SPACE</span><h1>Dokumentet e mia</h1><p>Hapësirë personale për dokumentet e studimit. Biblioteka zyrtare e universitetit do të jetë seksion i veçantë me burime të verifikuara.</p></header><label class="nx-doc-upload" for="nxStudentFiles">＋ Zgjidh dokumente</label><input id="nxStudentFiles" type="file" multiple accept=".pdf,.doc,.docx,.ppt,.pptx,.txt" hidden><div id="nxStudentDocList" class="nx-doc-list"></div><p class="nx-doc-note">Ky version paraqet vendin e dedikuar; ruajtja e sigurt e skedarëve dhe sinkronizimi me llogarinë studentore kërkojnë backend.</p>');v.id='nxStudentDocumentsView';$('#main').append(v);}if(typeof showView==='function')showView('studentDocuments');else{document.querySelectorAll('.view').forEach(x=>x.classList.remove('active'));v.classList.add('active');}});
  update();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();