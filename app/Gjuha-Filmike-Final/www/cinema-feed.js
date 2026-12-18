(()=>{'use strict';
const $=s=>document.querySelector(s),safe=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prompts=['Çfarë të mësojmë sot?','Çfarë të intereson sot?','Për çfarë ke qejf të mësosh?','Çfarë po kërkon të mësosh?','Çfarë të pëlqen të dish?','Cili koncept të ngjall kureshtje?','Zbulo më shumë për filmin...','Pyet për këtë skenë ose mëso...','Shkruaj një pyetje ose një term...','Pse është realizuar kështu kjo skenë?','Si funksionon kjo teknikë?','Ma shpjego këtë kuadër.'];
const rotate=()=>{const k=localStorage.getItem('nextshot-interface-language')||'sq',list=k==='en'?['What shall we learn today?','What interests you today?','Ask about this shot or learn...','Write a question or a film term...']:k==='mk'?['Што ќе учиме денес?','Што те интересира денес?','Прашај за оваа сцена...']:prompts;const p=$('#nxPrompt');if(p)p.placeholder=list[Math.floor(Math.random()*list.length)];};
const init=async()=>{const home=$('#homeView'),composer=$('#nxComposer');if(!home||!composer)return;const feed=document.createElement('section');feed.className='nx-cinema-feed';feed.id='nxCinemaFeed';feed.innerHTML='<div class="nx-feed-topline"><span>FILM KNOWLEDGE · FOR LIFE</span><span id="nxFeedCounter"></span></div><div class="nx-feed-cards" id="nxFeedCards"></div><button type="button" class="nx-minimize-chat" id="nxMinimizeChat" hidden aria-label="Minimizo" title="Minimizo">−</button>';home.prepend(feed);document.body.classList.add('nx-cinema-home');const syncHomeState=()=>document.body.classList.toggle('nx-cinema-home',home.classList.contains('active'));syncHomeState();new MutationObserver(syncHomeState).observe(home,{attributes:true,attributeFilter:['class']});
let data=[];try{const source=await fetch('content-index.json').then(r=>r.json());data=(source.terms||[]).filter(x=>x.title&&x.text);const custom=JSON.parse(localStorage.getItem('gjuha-filmike-v1')||'{}').customEntries||[];data=data.concat(custom.filter(x=>x.title&&x.text));}catch(e){console.warn('Feed source unavailable',e);}
const preferred=['kuadër','plan','dritë','montazh','kamerë','kompozim','fokus','lëvizje','tingull','ngjyrë','objektiv','thellësi'];const ordered=[];preferred.forEach(w=>{const x=data.find(t=>(t.title||'').toLowerCase().includes(w));if(x&&!ordered.some(y=>y.id===x.id))ordered.push(x)});data.forEach(x=>{if(ordered.length<30&&!ordered.some(y=>y.id===x.id))ordered.push(x)});data=ordered;
const learnedAtStart=new Set(JSON.parse(localStorage.getItem('nextshot-learned-feed-v1')||'[]'));
const cards=$('#nxFeedCards');cards.innerHTML=data.map((x,i)=>'<article class="nx-feed-card nx-scene-'+(['one','two','three','four','five'][i%5])+'" data-index="'+i+'"><div class="nx-scene-grain"></div><div class="nx-scene-composition"><span class="nx-scene-number">'+String(i+1).padStart(2,'0')+' / '+data.length+'</span><span class="nx-scene-visual-mark">'+['FRAME','LIGHT','MOVEMENT','FOCUS','EDIT'][i%5]+'</span></div><div class="nx-feed-actions"><button data-action="equipment" aria-label="Pajisjet">⌕</button><button data-action="learn" aria-label="Mësova">☆</button><button data-action="analyse" aria-label="Analizo">◎</button><button data-action="quiz" aria-label="Kuiz">?</button></div><div class="nx-feed-copy"><span class="nx-feed-topic">'+safe(x.section||'GJUHA FILMIKE')+'</span><h2>'+safe(x.title)+'</h2><p>'+safe(String(x.text).replace(/^.*?:\s*/, '').slice(0,145))+'… <button data-more>Më shumë</button></p></div></article>').join('');
cards.querySelectorAll('.nx-feed-card').forEach((card,i)=>{if(learnedAtStart.has(data[i]?.id)){const b=card.querySelector('[data-action="learn"]');if(b){b.classList.add('is-learned');b.textContent='★';}}});

/* Reuse the original offline book illustrations and clips for the feed. */
const loadSourceMedia=async()=>{
  const cardsNow=[...cards.querySelectorAll('.nx-feed-card')];
  await Promise.all(cardsNow.map(async(card,i)=>{
    const entry=data[i];if(!entry?.file)return;
    try{
      const pagePath='legacy/Lex/'+entry.file.split('/').map(encodeURIComponent).join('/');
      const response=await fetch(pagePath);if(!response.ok)return;
      const markup=await response.text();
      const doc=new DOMParser().parseFromString(markup,'text/html');
      const media=[...doc.querySelectorAll('img[src],video[src],video source[src]')].map(el=>el.getAttribute('src')).filter(Boolean);
      const themed=entry.title.toLocaleLowerCase();
      const fallback=themed.includes('drit')||themed.includes('ndri')?'Images/app_three_point_lighting.png':themed.includes('ngjyr')?'Images/col_colour_wheel_th.png':themed.includes('kompoz')?'Images/composition_axes.png':themed.includes('kamer')||themed.includes('plan')?'Images/camera_angle_ill.png':'Images/cinemat_bokeh.jpg';
      const source=media.find(src=>/^Images\//i.test(src)&&/\.(png|jpe?g|webp)$/i.test(src))||fallback;
      const sourceImage=[...doc.querySelectorAll('img[src]')].find(el=>el.getAttribute('src')===source);
      const asset='legacy/Lex/'+source.split('/').map(encodeURIComponent).join('/');
      card.style.setProperty('--nx-scene-image','url("'+asset.replace(/["\\]/g,'')+'")');
      card.dataset.sceneImage=asset;
      card.dataset.sceneAlt=sourceImage?.getAttribute('alt')||entry.title||'NEXTSHOT film illustration';
      card.dataset.sceneCaption=sourceImage?.closest('figure')?.querySelector('figcaption')?.textContent?.trim()||sourceImage?.getAttribute('data-caption')||entry.title||'';
      card.dataset.sceneCredit=sourceImage?.closest('figure')?.querySelector('.image-credit,.media-credit')?.textContent?.trim()||sourceImage?.getAttribute('data-credit')||'';
      const imageArea=card.querySelector('.nx-scene-composition');if(imageArea){imageArea.tabIndex=0;imageArea.setAttribute('role','button');imageArea.setAttribute('aria-label','Hap ilustrimin: '+(card.dataset.sceneAlt||entry.title));}
      card.classList.add('has-source-media');
    }catch(error){console.debug('Source illustration unavailable for',entry.id,error);}
  }));
};
loadSourceMedia();
const updateCount=()=>{const top=cards.getBoundingClientRect().top,items=[...cards.children];let n=0,d=Infinity;items.forEach((c,i)=>{const v=Math.abs(c.getBoundingClientRect().top-top);if(v<d){d=v;n=i}});$('#nxFeedCounter').textContent=items.length?(n+1)+' / '+items.length:''};cards.addEventListener('scroll',()=>requestAnimationFrame(()=>{updateCount();saveActiveFeedContext();}),{passive:true});updateCount();
let transcript=null;const findTranscript=()=>{transcript=$('#nxTranscript');return transcript;};
const currentCard=()=>{const items=[...cards.children];if(!items.length)return null;const top=cards.getBoundingClientRect().top;return items.reduce((best,node)=>Math.abs(node.getBoundingClientRect().top-top)<Math.abs(best.getBoundingClientRect().top-top)?node:best,items[0]);};
const saveActiveFeedContext=()=>{const card=currentCard(),entry=card&&data[+card.dataset.index];if(!entry)return null;const context={termId:entry.id,title:entry.title};try{localStorage.setItem('nextshot-active-feed-context-v1',JSON.stringify(context));}catch{}return context;};
const persistFeedContext=()=>{
  const id=localStorage.getItem('nextshot-active-conversation-v1');if(!id)return;
  let chats=[];try{chats=JSON.parse(localStorage.getItem('nextshot-conversations-v1')||'[]')}catch{}
  const item=chats.find(x=>x.id===id);if(!item)return;
  const context=saveActiveFeedContext();if(!context)return;
  item.feedContext=context;
  try{localStorage.setItem('nextshot-conversations-v1',JSON.stringify(chats));}catch{}
};
const restoreFeedContext=()=>{
  const id=localStorage.getItem('nextshot-active-conversation-v1');if(!id)return false;
  let chats=[];try{chats=JSON.parse(localStorage.getItem('nextshot-conversations-v1')||'[]')}catch{}
  const context=chats.find(x=>x.id===id)?.feedContext;if(!context)return false;
  const index=data.findIndex(x=>x.id===context.termId);if(index<0)return false;
  const target=cards.children[index];if(target&&target!==currentCard())target.scrollIntoView({block:'start',behavior:'auto'});
  return true;
};

const closeChat=()=>{if(!findTranscript())return;document.body.classList.remove('nx-chat-open');transcript.classList.remove('nx-feed-transcript');feed.append(transcript);$('#nxMinimizeChat').hidden=true;rotate();};
const openChat=()=>{saveActiveFeedContext();if(!findTranscript())return;feed.append(transcript);transcript.classList.add('nx-feed-transcript');document.body.classList.add('nx-chat-open');$('#nxMinimizeChat').hidden=false;};
$('#nxMinimizeChat').addEventListener('click',closeChat);
const prompt=$('#nxPrompt');prompt.addEventListener('focus',()=>{if(!document.body.classList.contains('nx-chat-open'))openChat()});
new MutationObserver(()=>{if(findTranscript()&&!transcript.classList.contains('nx-feed-transcript')&&document.body.classList.contains('nx-chat-open'))feed.append(transcript)}).observe(home,{childList:true,subtree:true});
// The chat shell creates #nxTranscript during its own initialization. Observe the stable
// home container rather than a possibly-not-yet-created transcript node; a null observer
// target would abort the rest of Cinema Feed initialization on slower devices.
let lastRestoredConversationId='';
const syncConversationFeedContext=()=>{const id=localStorage.getItem('nextshot-active-conversation-v1')||'';if(id&&id!==lastRestoredConversationId&&restoreFeedContext()){lastRestoredConversationId=id;return;}persistFeedContext();};
new MutationObserver(syncConversationFeedContext).observe(home,{childList:true,subtree:true});
window.addEventListener('nextshot:conversation-persisted',()=>{const id=localStorage.getItem('nextshot-active-conversation-v1')||'';if(id){lastRestoredConversationId=id;persistFeedContext();}});
composer.addEventListener('submit',()=>{setTimeout(syncConversationFeedContext,0);});
const sheet=(title,body)=>{const shade=document.createElement('div'),panel=document.createElement('section');shade.className='nx-feed-sheet-scrim';panel.className='nx-feed-sheet';panel.innerHTML='<button class="nx-sheet-close" aria-label="Mbyll">×</button><span class="nx-feed-topic">NEXTSHOT / MËSIM</span><h2>'+title+'</h2><div class="nx-sheet-body">'+body+'</div>';feed.append(shade,panel);const done=()=>{shade.remove();panel.remove()};shade.onclick=done;panel.querySelector('.nx-sheet-close').onclick=done;};
cards.addEventListener('keydown',e=>{const area=e.target.closest('.nx-scene-composition');if(area&&(e.key==='Enter'||e.key===' ')){e.preventDefault();area.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
cards.addEventListener('click',e=>{const card=e.target.closest('.nx-feed-card');if(!card)return;const x=data[+card.dataset.index];if(e.target.closest('.nx-scene-composition')){const src=card.dataset.sceneImage;if(src){window.dispatchEvent(new CustomEvent('nextshot:open-image',{detail:{src:new URL(src,document.baseURI).href,alt:card.dataset.sceneAlt||x.title||'NEXTSHOT film illustration',caption:card.dataset.sceneCaption||x.title||'',credit:card.dataset.sceneCredit||'',trigger:e.target.closest('.nx-scene-composition')}}));return;}}if(e.target.closest('[data-more]')){sheet(x.title,'<p>'+safe(x.text)+'</p>');return}const b=e.target.closest('[data-action]');if(!b)return;const a=b.dataset.action;if(a==='learn'){let ids=[];try{ids=JSON.parse(localStorage.getItem('nextshot-learned-feed-v1')||'[]')}catch{}const yes=ids.includes(x.id);ids=yes?ids.filter(v=>v!==x.id):[...ids,x.id];localStorage.setItem('nextshot-learned-feed-v1',JSON.stringify(ids));b.classList.toggle('is-learned',!yes);b.textContent=yes?'☆':'★';sheet(yes?'U hoq nga Të mësuara':'U ruajt te Të mësuara','<p>'+safe(x.title)+'</p>')}else if(a==='equipment')sheet('Pajisjet · '+safe(x.title),'<p>'+safe(x.text)+'</p><small>Vetëm informacioni i dokumentuar shfaqet si burim.</small><button class="nx-quiz-option" data-equipment-search>Kërko pajisjet e lidhura në bibliotekë</button>');else if(a==='analyse'){openChat();prompt.value='Analizo konceptin: '+x.title+' — ';prompt.focus()}else if(a==='quiz'){
 const cleanText=v=>String(v||'').replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim();
 const correct=cleanText(x.text).replace(/^.*?:\\s*/,'').slice(0,220);
 const candidates=data.filter(item=>item.id!==x.id&&cleanText(item.text).length>45&&(!x.section||item.section===x.section)).slice(0,40);
 const distractors=[];
 for(const item of candidates){const text=cleanText(item.text).replace(/^.*?:\\s*/,'').slice(0,220);if(text&&text!==correct&&!distractors.includes(text))distractors.push(text);if(distractors.length===3)break;}
 const options=[{text:correct,correct:true},...distractors.map(text=>({text,correct:false}))].sort(()=>Math.random()-.5);
 const optionMarkup=options.map(option=>'<button type="button" class="nx-quiz-option" data-quiz-correct="'+(option.correct?'1':'0')+'">'+safe(option.text)+'</button>').join('');
 const fallback=options.length===1?'Nuk ka përkufizime të tjera të mjaftueshme në këtë material për alternativa të besueshme.':'';
 sheet('Kuiz · '+safe(x.title),'<p>Cili përkufizim përputhet me konceptin në materialin burimor?</p>'+optionMarkup+'<p class="nx-quiz-feedback" aria-live="polite">'+fallback+'</p>');
 }});
feed.addEventListener('click',e=>{const equipment=e.target.closest('[data-equipment-search]');if(equipment){const panel=equipment.closest('.nx-feed-sheet');panel?.remove();feed.querySelector('.nx-feed-sheet-scrim')?.remove();const selectedCard=currentCard();const current=selectedCard&&data[+selectedCard.dataset.index];openChat();prompt.value='Gjej pajisjet që lidhen me: '+(current?.title||'konceptin filmik');prompt.focus();return;}const q=e.target.closest('[data-quiz-correct]');if(q){const panel=q.closest('.nx-feed-sheet');if(panel?.dataset.answered==='true')return;panel.dataset.answered='true';const correct=q.dataset.quizCorrect==='1';panel.querySelectorAll('[data-quiz-correct]').forEach(option=>{option.disabled=true;if(option.dataset.quizCorrect==='1')option.classList.add('is-correct');else if(option===q&&!correct)option.classList.add('is-incorrect');});const feedback=panel.querySelector('.nx-quiz-feedback');if(feedback)feedback.textContent=correct?'Saktë. Përgjigjja përputhet me materialin burimor.':'Jo kjo. Përgjigjja e saktë është shënuar më sipër; rilexo përkufizimin.';}});
rotate();window.addEventListener('nextshot:languagechange',rotate);
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,80),{once:true});else setTimeout(init,80);
})();