'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { createRequire } = require('node:module');
const appRequire = createRequire(path.resolve(__dirname, '../app/Gjuha-Filmike-Final/package.json'));
const { chromium } = appRequire('playwright');

const root = path.resolve(__dirname, '../app/Gjuha-Filmike-Final/www');
const workspaceShell = fs.readFileSync(path.join(root, 'workspace-shell.js'), 'utf8');
assert.ok(workspaceShell.includes('id="nxDrawerBrandName">NEXTSHOT</span>'), 'static drawer fallback uses the canonical NEXTSHOT name');
assert.ok(!workspaceShell.includes('id="nxDrawerBrandName">NEXT SHOT</span>'), 'obsolete spaced product name is not shipped');
const workspaceCss = fs.readFileSync(path.join(root, 'workspace-shell.css'), 'utf8');
const appCss = fs.readFileSync(path.join(root, 'app.css'), 'utf8');
const serviceWorker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
assert.ok(workspaceCss.includes('--nx-bg:#0f1115') && workspaceCss.includes('--nx-panel:#171a20') && workspaceCss.includes('--nx-panel-raised:#1e232b'), 'dark theme defines a layered charcoal palette');
assert.ok(!appCss.includes('fonts.googleapis.com'), 'offline app does not depend on remote Google Fonts');
assert.ok(serviceWorker.includes("const CACHE='nextshot-v7';"), 'dark UI and offline stylesheet changes invalidate the previous service-worker cache');

const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.mp4':'video/mp4'};
const server = http.createServer((req,res)=>{
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname); } catch { res.writeHead(400).end(); return; }
  if (pathname === '/') pathname = '/index.html';
  const file = path.resolve(root, '.' + pathname);
  if (!file.startsWith(root + path.sep) && file !== path.join(root,'index.html')) { res.writeHead(403).end(); return; }
  fs.stat(file,(err,stat)=>{
    if(err || !stat.isFile()){res.writeHead(404).end('Not found');return;}
    res.writeHead(200,{'Content-Type':mime[path.extname(file).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'});
    fs.createReadStream(file).pipe(res);
  });
});
const errors=[];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function seedBookRecoveryCase(page,mode){
  await page.evaluate(async mode=>{
    const storeKey='gjuha-filmike-v1',assetDbName='gjuha-filmike-assets-v1',assetId='nextshot-recovery-test-asset',stagingId='__import_staging__:'+assetId;
    const previous=JSON.parse(localStorage.getItem(storeKey)||'{}');
    previous.books=[{id:'recovery-previous-book',name:'PREVIOUS RECOVERY BOOK',status:'draft',chapters:[]}];
    const next=JSON.parse(JSON.stringify(previous));
    next.books=[{id:'recovery-next-book',name:'RECOVERED IMPORT BOOK',status:'draft',chapters:[]}];
    const previousSerialized=JSON.stringify(previous),serialized=JSON.stringify(next);
    localStorage.setItem(storeKey,previousSerialized);
    const stateDb=await new Promise((resolve,reject)=>{const req=indexedDB.open('GjuhaFilmikeDB',1);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
    await new Promise((resolve,reject)=>{const tx=stateDb.transaction('state','readwrite');tx.objectStore('state').put(previous,'app');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});
    stateDb.close();
    const assetDb=await new Promise((resolve,reject)=>{const req=indexedDB.open(assetDbName,1);req.onupgradeneeded=()=>req.result.createObjectStore('assets');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
    await new Promise((resolve,reject)=>{const tx=assetDb.transaction('assets','readwrite'),assets=tx.objectStore('assets');assets.delete(assetId);assets.delete(stagingId);if(mode==='final')assets.put({name:'recovery.bin',type:'application/octet-stream',size:1,blob:new Blob(['x'])},assetId);if(mode==='staged')assets.put({name:'recovery.bin',type:'application/octet-stream',size:1,blob:new Blob(['x'])},stagingId);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});
    assetDb.close();
    localStorage.setItem('nextshot-book-import-journal-v1',JSON.stringify({version:1,previousSerialized,serialized,stagingIds:[stagingId],assetIds:[assetId],previousAssetIds:[]}));
  },mode);
  await page.reload({waitUntil:'networkidle'});
  await page.waitForSelector('#nxLanguageToggle');
  await page.waitForFunction(()=>!localStorage.getItem('nextshot-book-import-journal-v1'),{timeout:10000});
  const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('gjuha-filmike-v1')||'{}'));
  assert.equal(state.books?.[0]?.id,mode==='rollback'?'recovery-previous-book':'recovery-next-book','book import recovery restores or completes the correct metadata for '+mode+' state');
  assert.equal(await page.evaluate(()=>localStorage.getItem('nextshot-book-import-journal-v1')),null,'book import recovery clears the journal after '+mode+' recovery');
  const assets=await page.evaluate(async()=>{
    const db=await new Promise((resolve,reject)=>{const req=indexedDB.open('gjuha-filmike-assets-v1',1);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
    const values=await new Promise((resolve,reject)=>{const tx=db.transaction('assets','readonly'),store=tx.objectStore('assets'),a=store.get('nextshot-recovery-test-asset'),s=store.get('__import_staging__:nextshot-recovery-test-asset');tx.oncomplete=()=>resolve({final:!!a.result,staging:!!s.result});tx.onerror=()=>reject(tx.error);});
    db.close();return values;
  });
  assert.equal(assets.final,mode!=='rollback','asset promotion outcome is correct for '+mode+' state');
  assert.equal(assets.staging,false,'staging assets are cleaned after '+mode+' recovery');
}
(async()=>{
  await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
  const browser=await chromium.launch({headless:true});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},acceptDownloads:true,locale:'sq-MK'});
    page.on('pageerror',e=>errors.push(e.stack||String(e)));
    await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
    await page.waitForSelector('#nxLanguageToggle');
    const darkPalette = await page.evaluate(() => ({
      background: getComputedStyle(document.body).backgroundColor,
      drawer: getComputedStyle(document.querySelector('.nx-drawer')).backgroundColor,
      composer: getComputedStyle(document.querySelector('.nx-composer')).backgroundColor,
      scheme: getComputedStyle(document.documentElement).colorScheme
    }));
    assert.deepEqual(darkPalette, {
      background: 'rgb(15, 17, 21)',
      drawer: 'rgb(23, 26, 32)',
      composer: 'rgb(25, 27, 31)',
      scheme: 'dark'
    }, 'the full app, drawer and composer use the same dark-first design system');

    const sourceIndex = await page.evaluate(async () => (await fetch('/content-index.json')).json());
    assert.equal(sourceIndex.appName, 'NEXTSHOT', 'content index metadata uses the platform name, not the Book I title');
    await page.waitForSelector('#nxCinemaFeed');
    assert.ok(await page.locator('#nxFeedCards .nx-feed-card').count()>0,'Cinema Feed renders local film concepts');
    await page.waitForFunction(()=>document.querySelectorAll('#nxFeedCards .nx-feed-card.has-source-media').length>0,{timeout:12000});
    assert.ok(await page.locator('#nxFeedCards .nx-feed-card.has-source-media').count()>0,'Cinema Feed reuses illustrations from the offline Albanian source book');
    const quizCard = page.locator('#nxFeedCards .nx-feed-card').first();
    const quizTitle = await quizCard.locator('.nx-feed-copy h2').innerText();
    await quizCard.locator('[data-action="quiz"]').click();
    await page.waitForSelector('.nx-feed-sheet [data-quiz-correct]');
    const quizOptions = await page.locator('.nx-feed-sheet [data-quiz-correct]').allInnerTexts();
    assert.ok(quizOptions.length>=1,'Cinema Feed quiz creates answer choices');
    assert.ok(!quizOptions.some(option=>option.trim().startsWith(quizTitle+':')),'quiz choices contain clean definitions rather than repeating the term prefix');
    await page.locator('.nx-feed-sheet .nx-sheet-close').click();

    // Simulate restart after each durable boundary of the book-import journal.
    await seedBookRecoveryCase(page,'final');
    await seedBookRecoveryCase(page,'staged');
    await seedBookRecoveryCase(page,'rollback');

    assert.equal(await page.locator('#nxMinimizeChat').isHidden(),true,'minimize control is hidden until a conversation opens');
    await page.locator('#nxPrompt').focus();
    assert.equal(await page.locator('#nxMinimizeChat').isVisible(),true,'conversation overlay exposes minimize');
    assert.match(await page.locator('#nxTranscript').getAttribute('class'),/nx-feed-transcript/,'conversation transcript overlays the feed');
    await page.locator('#nxPrompt').fill('kuader ajror');
    await page.locator('#nxComposer').evaluate(el=>el.requestSubmit());
    await page.waitForFunction(()=>document.querySelectorAll('#nxTranscript .nx-answer-result').length>0,{timeout:5000});
    assert.match(await page.locator('#nxTranscript').innerText(),/kuadër ajror/i,'local assistant search matches Albanian diacritics when the query omits them');
    await page.waitForFunction(()=>{const id=localStorage.getItem('nextshot-active-conversation-v1');return (JSON.parse(localStorage.getItem('nextshot-conversations-v1')||'[]').find(x=>x.id===id)?.feedContext?.termId||'').length>0;});
    assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem('nextshot-conversations-v1')||'[]').some(x=>x.feedContext?.termId)),'conversation stores the current feed concept for later restoration');
    await page.locator('#nxMinimizeChat').click();
    assert.equal(await page.locator('#nxMinimizeChat').isHidden(),true,'minimize closes the conversation without a floating indicator');
    assert.equal(await page.locator('#nxTranscript').evaluate(el=>el.parentElement.id),'nxCinemaFeed','minimized conversation is retained in feed DOM for history persistence');

    await sleep(250);
    assert.equal(await page.locator('html').getAttribute('lang'),'sq','initial Albanian language');
    assert.equal(await page.locator('#nxLanguageToggle').getAttribute('aria-label'),'Gjuha: Shqip','Albanian language control label');
    assert.match(await page.title(),/NEXTSHOT — Njohuri filmike për jetën/,'Albanian document title is localized');
    const composer=page.locator('#nxPrompt');
    const messagesBeforeEnter=await page.locator('#nxTranscript .nx-message').count();
    await composer.fill('Rreshti i parë');
    await composer.press('Enter');
    assert.equal(await composer.inputValue(),'Rreshti i parë\n','Enter inserts a newline instead of submitting');
    const expandedHeight=await composer.evaluate(el=>parseFloat(getComputedStyle(el).height));
    assert.ok(expandedHeight>42,'composer expands vertically while typing');
    assert.equal(await page.locator('#nxTranscript .nx-message').count(),messagesBeforeEnter,'Enter does not submit a conversation');
    await composer.fill('');
    // Focusing the composer intentionally opens the feed conversation overlay.
    // Close it before exercising the underlying Cinema Feed controls; otherwise
    // the test clicks through a real, visible modal layer rather than the feed.
    if (await page.locator('#nxMinimizeChat').isVisible()) await page.locator('#nxMinimizeChat').click();
    assert.equal(await page.locator('#nxTranscript').evaluate(el=>el.classList.contains('nx-feed-transcript')),false,'minimizing the conversation releases the Cinema Feed controls');
    assert.equal(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(15, 17, 21)','application remains dark regardless of system theme');
    assert.equal(await page.locator('.nx-drawer-brand span').innerText(),'NEXTSHOT','Albanian in-app drawer name');
    await page.locator('#nxMenu').click();
    assert.equal(await page.locator('#nxDrawerBrandName').innerText(),'NEXTSHOT','Albanian in-app drawer name');
    assert.equal(await page.locator('.nx-top-title').innerText(),'NEXTSHOT','fixed app name remains unchanged');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#nxViewTitle').count(),1,'active page title target exists');

    // Back navigation must dismiss transient UI before changing the page.
    await page.locator('#nxMenu').click();
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back consumes an open drawer');
    assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('nx-drawer-open')),false,'Back closes drawer without navigating away');
    await page.locator('#nxAdd').click();
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back consumes the student plus sheet');
    assert.doesNotMatch(await page.locator('.nx-plus-menu').getAttribute('class'),/open/,'Back closes plus sheet');
    await page.evaluate(()=>window.modal('Back test','<input id="dirtyBackTest" value="before">',''));
    await page.locator('#dirtyBackTest').fill('changed');
    page.once('dialog',dialog=>dialog.dismiss());
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back consumes modal dismissal request');
    assert.equal(await page.locator('#modalRoot').isVisible(),true,'Back preserves unsaved modal edits when discard is cancelled');
    page.once('dialog',dialog=>dialog.accept());
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back closes modal after discard is confirmed');
    assert.equal(await page.locator('#modalRoot').isHidden(),true,'confirmed Back closes modal without leaving the page');
    const firstLearnAction=page.locator('#nxFeedCards .nx-feed-card [data-action="learn"]').first();
    await firstLearnAction.evaluate(el=>el.click());
    assert.equal(await page.locator('.nx-feed-sheet').count(),1,'student action opens Cinema Feed sheet');
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back dismisses Cinema Feed sheet');
    assert.equal(await page.locator('.nx-feed-sheet').count(),0,'Cinema Feed sheet closes without navigating away');
    await page.evaluate(()=>window.dispatchEvent(new CustomEvent('nextshot:open-image',{detail:{src:'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22100%22%3E%3Crect width=%22200%22 height=%22100%22 fill=%22%23ddd%22/%3E%3C/svg%3E',alt:'Test diagram',caption:'Test caption'}})));
    assert.equal(await page.locator('.nx-image-viewer').isVisible(),true,'image event opens full-screen viewer');
    await page.waitForFunction(()=>document.querySelector('.nx-image-viewer img')?.naturalWidth>0);
    const gestures=await page.evaluate(()=>{
      const stage=document.querySelector('.nx-image-stage'),img=document.querySelector('.nx-image-viewer img');
      const touch=(id,x,y)=>new Touch({identifier:id,target:stage,clientX:x,clientY:y});
      const fire=(type,touches,changed)=>stage.dispatchEvent(new TouchEvent(type,{bubbles:true,cancelable:true,touches,targetTouches:touches,changedTouches:changed}));
      const tap=(id,x,y)=>{const t=touch(id,x,y);fire('touchstart',[t],[t]);fire('touchend',[],[t]);};
      tap(1,140,160);tap(2,140,160);const doubleTap=img.style.transform;
      const a=touch(3,120,160),b=touch(4,220,160);fire('touchstart',[a,b],[a,b]);
      const a2=touch(3,70,160),b2=touch(4,270,160);fire('touchmove',[a2,b2],[a2,b2]);fire('touchend',[],[a2,b2]);const pinch=img.style.transform;
      const p=touch(5,160,160);fire('touchstart',[p],[p]);const p2=touch(5,180,175);fire('touchmove',[p2],[p2]);fire('touchend',[],[p2]);const pan=img.style.transform;
      tap(6,160,160);tap(7,160,160);const reset=img.style.transform;
      return {doubleTap,pinch,pan,reset};
    });
    assert.match(gestures.doubleTap,/scale\(2\)/,'double-tap zooms to 2×');
    assert.match(gestures.pinch,/scale\(4\)/,'pinch zoom is clamped at 4×');
    assert.notEqual(gestures.pan,gestures.pinch,'one-finger drag pans the zoomed image');
    assert.match(gestures.reset,/scale\(1\)/,'double-tap returns zoomed image to fit');
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back closes image viewer before page navigation');
    assert.equal(await page.locator('.nx-image-viewer').isHidden(),true,'image viewer closes cleanly');
    await page.evaluate(()=>window.dispatchEvent(new CustomEvent('nextshot:open-image',{detail:{src:'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22100%22/%3E',alt:'Swipe test'}})));
    await page.waitForFunction(()=>document.querySelector('.nx-image-viewer img')?.naturalWidth>0);
    await page.locator('.nx-image-stage').evaluate(stage=>{
      const t=(id,x,y)=>new Touch({identifier:id,target:stage,clientX:x,clientY:y});
      const a=t(8,150,100),b=t(8,150,250);
      stage.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,cancelable:true,touches:[a],changedTouches:[a]}));
      stage.dispatchEvent(new TouchEvent('touchend',{bubbles:true,cancelable:true,touches:[],changedTouches:[b]}));
    });
    assert.equal(await page.locator('.nx-image-viewer').isHidden(),true,'swipe down dismisses the image viewer');
    await page.evaluate(()=>{history.replaceState({view:'home'},'','#home');showView('glossary');});
    assert.equal(await page.locator('#glossaryView').evaluate(el=>el.classList.contains('active')),true,'test page navigation enters glossary');
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back navigates from a nested page');
    await page.waitForFunction(()=>document.querySelector('#homeView')?.classList.contains('active'));
    // Native Android IME dismissal is verified on device; the web harness cannot emulate the system keyboard contract.
    await page.locator('#nxMore').click();
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back closes overflow menu');
    assert.doesNotMatch(await page.locator('.nx-more-menu').getAttribute('class'),/open/,'Back closes overflow menu without leaving the page');
    await page.locator('#nxFeedCards .nx-feed-card.has-source-media .nx-scene-composition').first().click();
    assert.equal(await page.locator('.nx-image-viewer').isVisible(),true,'tapping a real Cinema Feed image opens the viewer');
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back closes a tapped feed image');
    assert.equal(await page.evaluate(()=>document.activeElement?.classList.contains('nx-scene-composition')),true,'closing viewer restores focus to the originating feed image');
    await page.evaluate(()=>{window.__nextshotMinimized=false;window.Capacitor={Plugins:{App:{minimizeApp:()=>{window.__nextshotMinimized=true;return Promise.resolve();}}}};});
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back at Home delegates to Android minimize');
    assert.equal(await page.evaluate(()=>window.__nextshotMinimized),true,'Home Back backgrounds the app instead of force-exiting it');
    await page.locator('#nxMenu').click();
    await page.locator('.nx-drawer [data-view="programmes"]').click();
    assert.equal(await page.locator('#nxProgrammesView').evaluate(el=>el.classList.contains('active')),true,'programme list opens as a navigable destination');
    await page.locator('#nxProgrammesView .nx-programme-card').first().click();
    assert.equal(await page.locator('#nxProgrammeDetail').evaluate(el=>el.classList.contains('active')),true,'programme detail opens as a nested destination');
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back returns from programme detail to programme list');
    await page.waitForFunction(()=>document.querySelector('#nxProgrammesView')?.classList.contains('active'));
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back returns from programme list to previous page');
    await page.waitForFunction(()=>document.querySelector('#homeView')?.classList.contains('active'));
    await page.locator('#nxMenu').click();
    await page.locator('.nx-drawer [data-view="checks"]').click();
    assert.equal(await page.locator('#nxAnalysisView').evaluate(el=>el.classList.contains('active')),true,'analysis opens as a navigable destination');
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back returns from analysis to previous page');
    await page.waitForFunction(()=>document.querySelector('#homeView')?.classList.contains('active'));
    await page.locator('#nxMenu').click();
    await page.locator('#nxStudentDocuments').click();
    assert.equal(await page.locator('#nxStudentDocumentsView').evaluate(el=>el.classList.contains('active')),true,'student documents opens as a navigable destination');
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back returns from student documents to previous page');
    await page.waitForFunction(()=>document.querySelector('#homeView')?.classList.contains('active'));

    await page.locator('#nxLanguageToggle').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'en','language cycle to English');
    assert.equal(await page.locator('#nxLanguageToggle').getAttribute('aria-label'),'Language: English','English language control label');
    assert.match(await page.title(),/NEXTSHOT — Film Knowledge for Life/,'English document title is localized');
    assert.equal(await page.locator('.nx-drawer-brand span').innerText(),'NEXTSHOT','English in-app drawer name');
    assert.match(await page.locator('#homeView .nextshot-hero h1').innerText(),/Knowledge/);
    await page.locator('#nxLanguageToggle').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'mk','language cycle to Macedonian');
    assert.equal(await page.locator('#nxLanguageToggle').getAttribute('aria-label'),'Јазик: Македонски','Macedonian language control label');
    assert.match(await page.title(),/NEXTSHOT — Филмско знаење за животот/,'Macedonian document title is localized');
    assert.equal(await page.locator('.nx-drawer-brand span').innerText(),'NEXTSHOT','Macedonian in-app drawer name');
    await page.locator('#nxMenu').click();
    assert.equal(await page.locator('#nxDrawerBrandName').innerText(),'NEXTSHOT','Macedonian in-app drawer name');
    await page.keyboard.press('Escape');
    await page.locator('#nxLanguageToggle').click();
    await page.locator('#nxLanguageToggle').click();
    await page.locator('#nxMenu').click();
    assert.equal(await page.locator('#nxDrawerBrandName').innerText(),'NEXTSHOT','English in-app drawer name');
    await page.keyboard.press('Escape');
    await page.locator('#nxLanguageToggle').click();
    assert.match(await page.locator('#homeView .nextshot-hero h1').innerText(),/Знаење/);
    await page.locator('#nxLanguageToggle').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'sq','language cycle returns to Albanian');
    assert.match(await page.locator('#homeView .nextshot-hero h1').innerText(),/Njohuri/);

    // Explicit learner preference must survive a full app reload and override device locale.
    await page.locator('#nxLanguageToggle').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'en','change preference to English');
    await page.reload({waitUntil:'networkidle'});
    await page.waitForSelector('#nxLanguageToggle');
    assert.equal(await page.locator('html').getAttribute('lang'),'en','remember English after reload');
    await page.locator('#nxLanguageToggle').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'mk','change preference to Macedonian');
    await page.reload({waitUntil:'networkidle'});
    await page.waitForSelector('#nxLanguageToggle');
    assert.equal(await page.locator('html').getAttribute('lang'),'mk','remember Macedonian after reload');
    await page.locator('#nxLanguageToggle').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'sq','restore Albanian for remaining tests');

    page.on('dialog',dialog=>dialog.accept());
    const openDrawer=async()=>{await page.locator('#nxMenu').click();};
    const goDrawer=async(view)=>{await openDrawer();await page.locator('.nx-drawer [data-view="'+view+'"]').click();await sleep(100);};

    // Conversation archive: persist, filter, reopen and survive reload.
    await page.locator('#nxPrompt').fill('NEXTSHOT conversation archive alpha');
    await page.locator('#nxComposer').evaluate(el=>el.requestSubmit());
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('nextshot-conversations-v1')||'[]').some(x=>(x.title||'').includes('NEXTSHOT conversation archive alpha')||(x.items||[]).some(m=>(m.text||'').includes('NEXTSHOT conversation archive alpha'))));
    await goDrawer('home');
    await page.locator('#nxHistorySearch').fill('conversation archive alpha');
    assert.equal(await page.locator('#nxRecentChats [data-chat-id]').count(),1,'conversation search filters saved history');
    await page.locator('#nxRecentChats [data-chat-id]').evaluate(el=>el.click());
    assert.match(await page.locator('#nxTranscript').innerText(),/NEXTSHOT conversation archive alpha/,'saved conversation reopens with its transcript');
    await page.reload({waitUntil:'networkidle'});
    await page.waitForSelector('#nxRecentChats');
    await page.locator('#nxMenu').click();
    await page.locator('#nxHistorySearch').fill('conversation archive alpha');
    assert.equal(await page.locator('#nxRecentChats [data-chat-id]').count(),1,'conversation archive persists after reload');
    await page.locator('#nxRecentChats [data-chat-delete]').click();
    assert.equal(await page.locator('#nxRecentChats [data-chat-id]').count(),0,'individual conversation deletion removes it from archive');
    await page.locator('.nx-drawer [data-view="home"]').click();
    await page.locator('#nxPrompt').fill('NEXTSHOT conversation archive clear all');
    await page.locator('#nxComposer').evaluate(el=>el.requestSubmit());
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('nextshot-conversations-v1')||'[]').some(x=>(x.title||'').includes('NEXTSHOT conversation archive clear all')));
    await page.locator('#nxMenu').click();
    await page.locator('#nxClearHistory').click();
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('nextshot-conversations-v1')||'[]').length),0,'clear history removes saved conversations');
    assert.equal(await page.locator('#nxRecentChats [data-chat-id]').count(),0,'clear history empties the drawer');
    await page.keyboard.press('Escape');

    await goDrawer('glossary');
    assert.match(await page.locator('#glossaryView').getAttribute('class'),/active/,'glossary drawer navigation');
    await page.locator('#glossarySearch').fill('kuader ajror');
    await page.waitForFunction(()=>document.querySelector('#termList')?.innerText.toLocaleLowerCase().includes('kuadër ajror'),{timeout:5000});
    assert.match(await page.locator('#termList').innerText(),/kuadër ajror/i,'glossary search finds Albanian diacritics when omitted');
    await page.locator('#termList [data-open]').first().click();
    await page.waitForFunction(()=>{const frame=document.querySelector('#contentFrame');return !!frame?.contentDocument?.body&&getComputedStyle(frame.contentDocument.body).backgroundColor==='rgb(15, 17, 21)'},{timeout:7000});
    assert.equal(await page.frameLocator('#contentFrame').locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(15, 17, 21)','legacy source reader follows the app dark theme');
    await page.locator('#readerBack').click();
    await page.locator('#glossarySearch').fill('kamera');
    assert.notEqual(await page.locator('#glossaryResultCount').innerText(),'','glossary search renders');
    await page.locator('#glossaryView [data-go="categories"]').click();
    assert.match(await page.locator('#categoriesView').getAttribute('class'),/active/,'category navigation');
    assert.notEqual(await page.locator('#categoryTree').innerHTML(),'','category tree renders');
    await page.locator('#categorySearch').fill('kuader');
    await page.waitForFunction(()=>document.querySelector('#categoryTree')?.innerText.toLocaleLowerCase().includes('kuadër'),{timeout:5000});
    assert.match(await page.locator('#categoryTree').innerText(),/kuadër/i,'category search is accent-insensitive');

    await goDrawer('checks');
    assert.match(await page.locator('#nxAnalysisView').getAttribute('class'),/active/,'separate analysis view opens');
    await page.locator('#nxAnalysisView [data-analysis="theatre"]').click();
    assert.match(await page.locator('#nxAnalysisBody').innerText(),/Teksti dramatik|Dramatic text|Драмски текст/,'theatre analysis tab renders');
    await page.locator('#nxLanguageToggle').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'en','analysis responds to language change');

    await goDrawer('programmes');
    assert.match(await page.locator('#nxProgrammesView').getAttribute('class'),/active/,'programme catalogue opens');
    await page.locator('#nxProgrammesView [data-programme]').first().click();
    assert.match(await page.locator('#nxProgrammeDetail').getAttribute('class'),/active/,'programme detail opens');
    await page.locator('#nxLanguageToggle').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'mk','programme detail remains functional during language change');
    await page.locator('#nx2025CourseArea h2').waitFor({timeout:5000});
    assert.match(await page.locator('#nx2025CourseArea h2').innerText(),/Структура на предмети/,'course catalogue heading is Macedonian');
    await page.locator('#nx2025CourseArea summary').first().waitFor({timeout:5000});
    assert.match(await page.locator('#nx2025CourseArea summary').first().innerText(),/Семестар/,'semester labels are Macedonian');
    for (const programmeId of ['film-directing','theatre-directing','film-editing','screenwriting','acting','cinematography','production']) {
      await goDrawer('programmes');
      await page.locator('#nxProgrammesView [data-programme="'+programmeId+'"]').click();
      assert.equal(await page.locator('#nxProgrammeDetail [data-programme-resource]').count(),4,programmeId+' has complete resource navigation');
      assert.equal(await page.locator('#nxProgrammeDetail .nx-programme-section').count()>=12,true,programmeId+' has the shared academic section structure');
      await page.locator('#nxProgrammeBack').click();
    }
    await page.locator('#nxProgrammesView [data-programme="film-directing"]').click();
    assert.equal(await page.locator('#nxProgrammeDetail [data-programme-resource]').count(),4,'programme page exposes four cross-resource routes');
    await page.locator('#nxProgrammeDetail [data-programme-resource="reference"]').click();
    assert.match(await page.locator('#glossaryView').getAttribute('class'),/active/,'programme reference link opens glossary');
    await goDrawer('programmes');
    await page.locator('#nxProgrammesView [data-programme="film-directing"]').click();
    await page.locator('#nxProgrammeDetail [data-programme-resource="books"]').click();
    assert.match(await page.locator('#libraryView').getAttribute('class'),/active/,'programme book link opens library');
    await goDrawer('programmes');
    await page.locator('#nxProgrammesView [data-programme="theatre-directing"]').click();
    await page.locator('#nxProgrammeDetail [data-programme-resource="analysis"]').click();
    assert.match(await page.locator('#nxAnalysisView').getAttribute('class'),/active/,'programme analysis link opens analysis workspace');
    assert.match(await page.locator('#nxAnalysisView [data-analysis="theatre"]').getAttribute('class'),/active/,'theatre directing links to Theatre Analysis');
    await goDrawer('programmes');
    await page.locator('#nxProgrammesView [data-programme="film-directing"]').click();
    await page.locator('#nxProgrammeDetail [data-programme-resource="learning"]').click();
    assert.match(await page.locator('#learningView').getAttribute('class'),/active/,'programme learning link opens learning space');

    await page.locator('#nxAdd').click();
    assert.match(await page.locator('.nx-plus-menu').getAttribute('class'),/open/,'student plus menu opens');
    assert.equal(await page.locator('#nxAdd').getAttribute('aria-expanded'),'true','plus menu exposes expanded state');
    await page.keyboard.press('Escape');
    assert.doesNotMatch(await page.locator('.nx-plus-menu').getAttribute('class'),/open/,'Escape closes the plus menu');
    assert.equal(await page.locator('#nxAdd').getAttribute('aria-expanded'),'false','plus menu exposes collapsed state');
    await page.locator('#nxAdd').click();
    assert.equal(await page.locator('.nx-plus-menu [data-plus-action]').count(),4,'four student quick actions are present');
    assert.match(await page.locator('#nxAdd').getAttribute('aria-label'),/study tools|mjetet e studimit|алатки за учење/i,'student plus button has a role-specific accessible label');
    await page.locator('.nx-plus-menu [data-plus-action="note"]').click();
    assert.equal(await page.locator('#nxStudentNoteTitle').count(),1,'student personal note action opens its form');
    await page.locator('#nxStudentNoteTitle').fill('UI smoke note');
    await page.locator('#nxStudentNoteBody').fill('Saved by automated browser test.');
    await page.locator('#nxSaveStudentNote').click();
    assert.match(await page.locator('#toast').innerText(),/ruajt|saved|зачув/i,'student note saves');

    await page.locator('#nxAdd').click();
    await page.locator('.nx-plus-menu [data-plus-action="saved"]').click();
    assert.match(await page.locator('#libraryView').getAttribute('class'),/active/,'student saved-material quick action opens the library');
    await page.locator('#nxAdd').click();
    await page.locator('.nx-plus-menu [data-plus-action="learning"]').click();
    assert.match(await page.locator('#learningView').getAttribute('class'),/active/,'student learning quick action opens learning');
    await page.locator('#nxAdd').click();
    await page.locator('.nx-plus-menu [data-plus-action="question"]').click();
    assert.match(await page.locator('#glossaryView').getAttribute('class'),/active/,'student reference-question quick action opens glossary search');

    await goDrawer('learning');
    assert.match(await page.locator('#learningView').getAttribute('class'),/active/,'learning view opens');
    await page.locator('#nxLanguageToggle').click();
    assert.match(await page.locator('#learningContent [data-learning-nav="glossary"]').innerText(),/Film reference|Referenca filmike|Филмска референца/,'learning navigation refreshes in selected language');
    assert.notEqual(await page.locator('#learningContent').innerHTML(),'','learning prototype renders');
    assert.equal(await page.locator('#learningContent [data-learning-nav]').count(),4,'learning space exposes four cross-navigation links');
    await page.locator('#learningContent [data-learning-nav="glossary"]').click();
    assert.match(await page.locator('#glossaryView').getAttribute('class'),/active/,'learning reference shortcut opens glossary');
    await goDrawer('learning');
    await page.locator('#learningContent [data-learning-nav="analysis"]').click();
    assert.match(await page.locator('#nxAnalysisView').getAttribute('class'),/active/,'learning analysis shortcut opens shared analysis area');
    await goDrawer('learning');
    await goDrawer('studio');
    await page.locator('#addStudioProject').click();
    await page.locator('#studioTitle').fill('NEXTSHOT automated test project');
    await page.locator('#studioSave').click();
    assert.match(await page.locator('#studioProjectList').innerText(),/NEXTSHOT automated test project/,'studio project saves');
    await page.locator('#studioProjectSearch').fill('NEXTSHOT automated');
    assert.match(await page.locator('#studioProjectList').innerText(),/NEXTSHOT automated test project/,'studio project search finds matching project');
    await page.locator('#studioProjectSearch').fill('no-such-project-query');
    assert.match(await page.locator('#studioProjectList').innerText(),/Nuk ka projekte|No projects match|Нема проекти/,'studio search shows a clear no-match state');
    await page.locator('#studioProjectSearch').fill('');
    await page.locator('#studioProjectStage').selectOption('Ide');
    assert.match(await page.locator('#studioProjectList').innerText(),/NEXTSHOT automated test project/,'studio stage filter finds project in Ide stage');
    await page.locator('#studioProjectStage').selectOption('all');
    await page.locator('#studioProjectList [data-studio-edit]').first().click();
    await page.locator('#studioTitle').fill('NEXTSHOT automated test project — updated');
    await page.locator('#studioSave').click();
    assert.match(await page.locator('#studioProjectList').innerText(),/NEXTSHOT automated test project — updated/,'studio project edit persists changes');
    const studioExportPromise=page.waitForEvent('download');
    await page.locator('#exportStudioProjects').click();
    const studioExport=await studioExportPromise;
    const studioExportPath=await studioExport.path();
    assert.ok(studioExportPath,'studio project export downloads a file');
    const studioExportData=JSON.parse(fs.readFileSync(studioExportPath,'utf8'));
    assert.equal(studioExportData.format,'nextshot-studio-projects-v1','studio export uses the documented versioned format');
    assert.ok(studioExportData.projects.some(p=>p.title==='NEXTSHOT automated test project — updated'),'studio export contains the edited project');
    await page.locator('#studioProjectList [data-studio-delete]').first().click();
    assert.doesNotMatch(await page.locator('#studioProjectList').innerText(),/NEXTSHOT automated test project — updated/,'studio project delete removes the project');
    await page.locator('#studioProjectsImportFile').setInputFiles(studioExportPath);
    await page.waitForFunction(()=>document.querySelector('#studioProjectList')?.innerText.includes('NEXTSHOT automated test project — updated'),{timeout:5000});
    assert.match(await page.locator('#studioProjectList').innerText(),/NEXTSHOT automated test project — updated/,'Studio project JSON backup imports and restores a deleted project');

    await openDrawer();
    await page.locator('#nxStudentDocuments').click();
    await page.locator('#nxStudentFiles').setInputFiles({name:'nextshot-test.txt',mimeType:'text/plain',buffer:Buffer.from('NEXTSHOT document test')});
    await sleep(350);
    assert.match(await page.locator('#nxStudentDocList').innerText(),/nextshot-test.txt/,'student document uploads to local storage');
    const backupDownloadPromise=page.waitForEvent('download');
    await page.locator('#nxExportStudentDocs').click();
    const backupDownload=await backupDownloadPromise;
    const backupPath=await backupDownload.path();
    assert.ok(backupPath,'student document backup downloads a file');
    const deleteButton=page.locator('#nxStudentDocList [data-doc-delete]').first();
    await deleteButton.click();
    await sleep(200);
    assert.doesNotMatch(await page.locator('#nxStudentDocList').innerText(),/nextshot-test.txt/,'student document delete works');
    await page.locator('#nxStudentDocsBackupFile').setInputFiles(backupPath);
    await page.waitForFunction(()=>document.querySelector('#nxStudentDocList')?.innerText.includes('nextshot-test.txt'),{timeout:5000});
    assert.match(await page.locator('#nxStudentDocList').innerText(),/nextshot-test.txt/,'student document backup restores deleted file');

    // Professor/admin workflow: local PIN, Q&A authoring, book creation and publishing.
    await page.locator('#nxMore').click();
    await page.locator('.nx-more-menu [data-nx-action="admin"]').click();
    await page.locator('#pin1').fill('nextshot-test-pin-2026');
    await page.locator('#pin2').fill('nextshot-test-pin-2026');
    await page.locator('#createPin').click();
    await page.waitForFunction(()=>document.querySelector('#roleBadge')?.textContent==='PROFESOR · LOKAL');
    await page.waitForFunction(()=>/Open professor actions|Hap veprimet e profesorit|Отвори професорски дејства/i.test(document.querySelector('#nxAdd')?.getAttribute('aria-label')||''),{timeout:3000});
    assert.match(await page.locator('#nxAdd').getAttribute('aria-label'),/Open professor actions|Hap veprimet e profesorit|Отвори професорски дејства/i,'professor plus button has a role-specific accessible label');
    await page.locator('#nxAdd').click();
    await page.locator('#nxPlusActions [data-plus-action="idea"]').click();
    await page.waitForSelector('#studioTitle');
    await page.locator('#studioCancel').click();
    await page.locator('#nxAdd').click();
    await page.locator('#nxPlusActions [data-plus-action="exercise"]').click();
    await page.waitForSelector('#learningView.view.active');
    assert.match(await page.locator('.learning-authoring').innerText(),/Aktivitete|Activities|Активности/,'professor exercise quick action opens learning authoring');
    // The plus-menu handler intentionally opens the editor on a short deferred tick.
    // Wait for that outcome rather than racing the already-active learning view.
    await page.waitForSelector('#modalRoot .modal', {timeout:3000});
    assert.equal(await page.locator('#modalRoot .modal').count(),1,'exercise shortcut opens the activity editor');
    await page.locator('#modalRoot .modal-cancel').click();
    await page.locator('#nxAdd').click();
    assert.equal(await page.locator('#nxPlusActions [data-plus-action]').count(),5,'five professor quick actions are present');
    await page.locator('#nxPlusActions [data-plus-action="lesson"]').click();
    await page.waitForSelector('#modalRoot .modal');
    assert.match(await page.locator('#modalRoot .modal h2').innerText(),/koncept|concept|концепт/i,'professor lesson shortcut opens concept authoring');
    await page.locator('#modalRoot .modal-cancel').click();
    await page.locator('#nxAdd').click();
    await page.locator('#nxPlusActions [data-plus-action="qa"]').click();
    await page.locator('#nxQAQuestion').fill('What is NEXTSHOTQAUNIQUE?');
    await page.locator('#nxQAAnswer').fill('NEXTSHOTQAUNIQUE is the test-only explanation for a published Q&A item.');
    await page.locator('#nxQASource').fill('');
    await page.locator('#nxQAStatus').selectOption('published');
    await page.locator('#nxQASave').click();
    assert.match(await page.locator('#toast').innerText(),/source|burim|извор/i,'published Q&A requires a source');
    await page.locator('#nxQASource').fill('Faculty-approved film language reference');
    await page.locator('#nxQASave').click();
    assert.match(await page.locator('#nxQAAdmin').innerText(),/What is NEXTSHOTQAUNIQUE\?/,'professor Q&A is saved and listed');

    await page.locator('#nxAdd').click();
    await page.locator('#nxPlusActions [data-plus-action="book"]').click();
    await page.locator('#bookName').fill('NEXTSHOT E2E Test Book');
    await page.locator('#bookDesc').fill('Automated end-to-end publishing test.');
    await page.locator('#saveBook').click();
    await page.waitForSelector('#bookEditorView.view.active');
    await page.locator('#addChapterBtn').click();
    await page.locator('#chapterTitleInput').fill('Chapter One');
    await page.locator('#bookEditorView [data-addblock="text"]').click();
    await page.locator('#chapterBlocks textarea[data-blocktext]').fill('This is the first verified test chapter.');
    await page.locator('#bookStatusInput').selectOption('published');
    await page.locator('#saveBookBtn').click();
    assert.match(await page.locator('#bookVersionHistory').innerText(),/1|version/i,'publishing creates an immutable book version');

    // Create an unpublished book to prove it is not visible to student assistant search.
    await page.locator('#nxAdd').click();
    await page.locator('#nxPlusActions [data-plus-action="book"]').click();
    await page.locator('#bookName').fill('NEXTSHOTDRAFTONLY Hidden Draft Book');
    await page.locator('#bookDesc').fill('NEXTSHOTDRAFTONLY must never appear in student search.');
    await page.locator('#saveBook').click();
    await page.waitForSelector('#bookEditorView.view.active');
    await page.locator('#nxMore').click();
    await page.locator('.nx-more-menu [data-nx-action="admin"]').click();
    await page.waitForFunction(()=>document.querySelector('#roleBadge')?.textContent==='STUDENT');

    // Student can retrieve only the published Q&A and published book.
    await page.locator('#nxPrompt').fill('NEXTSHOTQAUNIQUE');
    await page.locator('#nxComposer').evaluate(el=>el.requestSubmit());
    await sleep(250);
    const qaState=await page.evaluate(()=>JSON.parse(localStorage.getItem('gjuha-filmike-v1')||'{}').qaEntries||[]);
    if(!await page.locator('#nxTranscript [data-open-qa]').count())console.log('Q&A debug state:',JSON.stringify(qaState),'transcript:',await page.locator('#nxTranscript').innerText());
    await page.waitForSelector('#nxTranscript [data-open-qa]');
    assert.match(await page.locator('#nxTranscript').innerText(),/NEXTSHOTQAUNIQUE is the test-only explanation/,'student assistant retrieves published Q&A');
    await page.locator('#nxTranscript [data-open-qa]').first().click();
    assert.match(await page.locator('.modal').innerText(),/NEXTSHOTQAUNIQUE is the test-only explanation/,'student opens the Q&A answer');
    await page.locator('.modal .modal-save').click();

    await goDrawer('library');
    await page.locator('#libraryView [data-libtab="books"]').click();
    await page.locator('#libraryContent [data-openbook]').filter({hasText:'NEXTSHOT E2E Test Book'}).click();
    await page.waitForSelector('#bookReaderView.view.active');
    assert.match(await page.locator('#bookReaderContent').innerText(),/This is the first verified test chapter/,'student reads published book content');

    await page.locator('#nxPrompt').fill('verified test chapter');
    await page.locator('#nxComposer').evaluate(el=>el.requestSubmit());
    await sleep(250);
    const bookBlockResult=page.locator('#nxTranscript [data-search-block]');
    await page.waitForSelector('#nxTranscript [data-search-block]');
    assert.match(await bookBlockResult.first().innerText(),/Përmbajtja e kapitullit|Chapter One/,'assistant indexes published book body blocks');
    assert.ok(await bookBlockResult.first().getAttribute('data-search-book'),'book-body result carries its parent book ID');
    assert.ok(await bookBlockResult.first().getAttribute('data-search-chapter'),'book-body result carries its chapter ID');

    await page.locator('#nxPrompt').fill('NEXTSHOTDRAFTONLY');
    await page.locator('#nxComposer').evaluate(el=>el.requestSubmit());
    await sleep(250);
    const latestAssistant=page.locator('#nxTranscript .nx-assistant-message').last();
    assert.equal(await latestAssistant.locator('[data-openbook], [data-search-chapter], [data-search-block]').count(),0,'unpublished book and its content are excluded from the latest student assistant search');
    assert.match(await latestAssistant.innerText(),/Nuk gjeta një burim|No direct source|Не е пронајден директен извор/i,'draft-only query returns no direct source');
    // Android Back archives the active thread; each archived thread can be reopened or deleted independently.
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'Back archives the active conversation on Home');
    await page.locator('#nxMenu').click();
    assert.ok(await page.locator('#nxArchivedChats [data-archived-chat-id]').count()>0,'archived conversation appears in the dedicated Archive section');
    await page.locator('#nxArchivedChats [data-archived-chat-id]').first().click();
    assert.match(await page.locator('#nxTranscript').innerText(),/NEXTSHOTDRAFTONLY/,'archived conversation can be reopened with its messages intact');
    assert.equal(await page.evaluate(()=>window.nextshotHandleBack()),true,'reopened conversation can be archived again');
    await page.locator('#nxMenu').click();
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('#nxArchivedChats [data-archive-delete]').first().click();
    assert.equal(await page.locator('#nxArchivedChats [data-archive-delete]').count(),0,'the individual archive × deletes only its selected conversation');

    // Fresh installations must follow the learner device locale before any manual choice.
    const mkDevicePage=await browser.newPage({viewport:{width:390,height:844},locale:'mk-MK'});
    await mkDevicePage.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
    await mkDevicePage.waitForSelector('#nxLanguageToggle');
    assert.equal(await mkDevicePage.locator('html').getAttribute('lang'),'mk','first launch detects Macedonian device locale');
    await mkDevicePage.locator('#nxLanguageToggle').click();
    assert.equal(await mkDevicePage.locator('html').getAttribute('lang'),'sq','Macedonian learner can choose Albanian');
    await mkDevicePage.reload({waitUntil:'networkidle'});
    assert.equal(await mkDevicePage.locator('html').getAttribute('lang'),'sq','manual choice overrides Macedonian device locale after reload');
    await mkDevicePage.close();

    const enDevicePage=await browser.newPage({viewport:{width:390,height:844},locale:'en-US'});
    await enDevicePage.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
    await enDevicePage.waitForSelector('#nxLanguageToggle');
    assert.equal(await enDevicePage.locator('html').getAttribute('lang'),'en','first launch detects English device locale');
    await enDevicePage.close();

    if(errors.length)console.error('Uncaught browser errors:\\n'+errors.join('\\n---\\n'));
    assert.deepEqual(errors,[],'no uncaught JavaScript errors during core UI flows');
    console.log('NEXTSHOT UI E2E PASS: language cycle, drawer routes, glossary/categories, film/theatre analysis, programme details, all student/professor quick actions, Q&A source gate and publication, book authoring/publishing/reader, studio, student notes and document upload/delete.');
  } finally {
    await browser.close();
    await new Promise(resolve=>server.close(resolve));
  }
})().catch(err=>{console.error(err);process.exitCode=1;});
