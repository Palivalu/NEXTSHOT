(()=>{'use strict';
const $=s=>document.querySelector(s),safe=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const prompts=['Çfarë të mësojmë sot?','Çfarë të intereson sot?','Për çfarë ke qejf të mësosh?','Çfarë po kërkon të mësosh?','Çfarë të pëlqen të dish?','Cili koncept të ngjall kureshtje?','Zbulo më shumë për filmin...','Pyet për këtë skenë ose mëso...','Shkruaj një pyetje ose një term...','Pse është realizuar kështu kjo skenë?','Si funksionon kjo teknikë?','Ma shpjego këtë kuadër.'];
const rotate=()=>{const k=localStorage.getItem('nextshot-interface-language')||'sq',list=k==='en'?['What shall we learn today?','What interests you today?','Ask about this shot or learn...','Write a question or a film term...']:k==='mk'?['Што ќе учиме денес?','Што те интересира денес?','Прашај за оваа сцена...']:prompts;const p=$('#nxPrompt');if(p)p.placeholder=list[Math.floor(Math.random()*list.length)];};
const init=async()=>{const home=$('#homeView'),composer=$('#nxComposer');if(!home||!composer)return;const feed=document.createElement('section');feed.className='nx-cinema-feed';feed.id='nxCinemaFeed';feed.innerHTML='<div class="nx-feed-topline"><span>FILM KNOWLEDGE · FOR LIFE</span><span id="nxFeedCounter"></span></div><div class="nx-feed-cards" id="nxFeedCards"></div><button type="button" class="nx-minimize-chat" id="nxMinimizeChat" hidden aria-label="Minimizo" title="Minimizo">−</button>';home.prepend(feed);document.body.classList.add('nx-cinema-home');const syncHomeState=()=>document.body.classList.toggle('nx-cinema-home',home.classList.contains('active'));syncHomeState();new MutationObserver(syncHomeState).observe(home,{attributes:true,attributeFilter:['class']});
let data=[];try{const source=await fetch('content-index.json').then(r=>r.json());data=(source.terms||[]).filter(x=>x.title&&x.text);const custom=JSON.parse(localStorage.getItem('gjuha-filmike-v1')||'{}').customEntries||[];data=data.concat(custom.filter(x=>x.title&&x.text));}catch(e){console.warn('Feed source unavailable',e);}
const preferred=['kuadër','plan','dritë','montazh','kamerë','kompozim','fokus','lëvizje','tingull','ngjyrë','objektiv','thellësi'];const ordered=[];preferred.forEach(w=>{const x=data.find(t=>(t.title||'').toLowerCase().includes(w));if(x&&!ordered.some(y=>y.id===x.id))ordered.push(x)});data.forEach(x=>{if(ordered.length<30&&!ordered.some(y=>y.id===x.id))ordered.push(x)});data=ordered;
const cards=$('#nxFeedCards');cards.innerHTML=data.map((x,i)=>'<article class="nx-feed-card nx-scene-'+(['one','two','three','four','five'][i%5])+'" data-index="'+i+'"><div class="nx-scene-grain"></div><div class="nx-scene-composition"><span class="nx-scene-number">'+String(i+1).padStart(2,'0')+' / '+data.length+'</span><span class="nx-scene-visual-mark">'+['FRAME','LIGHT','MOVEMENT','FOCUS','EDIT'][i%5]+'</span></div><div class="nx-feed-actions"><button data-action="equipment" aria-label="Pajisjet">⌕</button><button data-action="learn" aria-label="Mësova">☆</button><button data-action="analyse" aria-label="Analizo">◎</button><button data-action="quiz" aria-label="Kuiz">?</button></div><div class="nx-feed-copy"><span class="nx-feed-topic">'+safe(x.section||'GJUHA FILMIKE')+'</span><h2>'+safe(x.title)+'</h2><p>'+safe(String(x.text).replace(/^.*?:\\s*/, '').slice(0,145))+'… <button data-more>Më shumë</button></p></div></article>').join('');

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
      const source=media.find(src=>/^Images\//i.test(src)&&/\.(png|jpe?g|webp)$/i.test(src));
      if(!source)return;
      const asset='legacy/Lex/'+source.split('/').map(encodeURIComponent).join('/');
      card.style.setProperty('--nx-scene-image','url("'+asset.replace(/["\\]/g,'')+'")');
      card.classList.add('has-source-media');
    }catch(error){console.debug('Source illustration unavailable for',entry.id,error);}
  }));
};
loadSourceMedia();
const updateCount=()=>{const top=cards.getBoundingClientRect().top,items=[...cards.children];let n=0,d=Infinity;items.forEach((c,i)=>{const v=Math.abs(c.getBoundingClientRect().top-top);if(v<d){d=v;n=i}});$('#nxFeedCounter').textContent=items.length?(n+1)+' / '+items.length:''};cards.addEventListener('scroll',()=>requestAnimationFrame(updateCount),{passive:true});updateCount();
let transcript=null;const findTranscript=()=>{transcript=$('#nxTranscript');return transcript;};
const closeChat=()=>{if(!findTranscript())return;document.body.classList.remove('nx-chat-open');transcript.classList.remove('nx-feed-transcript');feed.append(transcript);$('#nxMinimizeChat').hidden=true;rotate();};
const openChat=()=>{if(!findTranscript())return;feed.append(transcript);transcript.classList.add('nx-feed-transcript');document.body.classList.add('nx-chat-open');$('#nxMinimizeChat').hidden=false;};
$('#nxMinimizeChat').addEventListener('click',closeChat);
const prompt=$('#nxPrompt');prompt.addEventListener('focus',()=>{if(!document.body.classList.contains('nx-chat-open'))openChat()});
new MutationObserver(()=>{if(findTranscript()&&!transcript.classList.contains('nx-feed-transcript')&&document.body.classList.contains('nx-chat-open'))feed.append(transcript)}).observe(home,{childList:true,subtree:true});
const sheet=(title,body)=>{const shade=document.createElement('div'),panel=document.createElement('section');shade.className='nx-feed-sheet-scrim';panel.className='nx-feed-sheet';panel.innerHTML='<button class="nx-sheet-close" aria-label="Mbyll">×</button><span class="nx-feed-topic">NEXTSHOT / MËSIM</span><h2>'+title+'</h2><div class="nx-sheet-body">'+body+'</div>';feed.append(shade,panel);const done=()=>{shade.remove();panel.remove()};shade.onclick=done;panel.querySelector('.nx-sheet-close').onclick=done;};
cards.addEventListener('click',e=>{const card=e.target.closest('.nx-feed-card');if(!card)return;const x=data[+card.dataset.index];if(e.target.closest('[data-more]')){sheet(x.title,'<p>'+safe(x.text)+'</p>');return}const b=e.target.closest('[data-action]');if(!b)return;const a=b.dataset.action;if(a==='learn'){let ids=[];try{ids=JSON.parse(localStorage.getItem('nextshot-learned-feed-v1')||'[]')}catch{}const yes=ids.includes(x.id);ids=yes?ids.filter(v=>v!==x.id):[...ids,x.id];localStorage.setItem('nextshot-learned-feed-v1',JSON.stringify(ids));b.classList.toggle('is-learned',!yes);b.textContent=yes?'☆':'★';sheet(yes?'U hoq nga Të mësuara':'U ruajt te Të mësuara','<p>'+safe(x.title)+'</p>')}else if(a==='equipment')sheet('Pajisjet · '+safe(x.title),'<p>'+safe(x.text)+'</p><small>Vetëm informacioni i dokumentuar shfaqet si burim.</small>');else if(a==='analyse'){openChat();prompt.value='Analizo konceptin: '+x.title+' — ';prompt.focus()}else if(a==='quiz')sheet('Kuiz · '+safe(x.title),'<p>Çfarë duhet të vëzhgosh fillimisht?</p><button class="nx-quiz-option" data-answer="yes">Funksionin dhe efektin në skenë</button><button class="nx-quiz-option" data-answer="no">Vetëm pajisjen e përdorur</button><p class="nx-quiz-feedback"></p>')});
feed.addEventListener('click',e=>{const q=e.target.closest('[data-answer]');if(q)q.parentElement.querySelector('.nx-quiz-feedback').textContent=q.dataset.answer==='yes'?'Saktë. Lidhe konceptin me efektin në skenë.':'Provo përsëri duke nisur nga ajo që sheh.'});
rotate();window.addEventListener('nextshot:languagechange',rotate);
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,80),{once:true});else setTimeout(init,80);
})();