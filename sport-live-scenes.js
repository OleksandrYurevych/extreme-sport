/* Silent, responsive sports carousel with the founder's opening scene. */
(()=>{'use strict';if(window.ESSportScenes)return;const hero=document.querySelector('.sport-cover-frame>.hero');if(!hero)return;
const FIRST_CYCLE=5000,FOUNDER_VIDEO_CYCLE=18800,CYCLE=54000,CROSSFADE=2500;
const founderWide=matchMedia('(min-width:1101px) and (min-height:520px) and (pointer:fine) and (hover:hover)');
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),portrait=matchMedia('(max-width:760px), (orientation:portrait) and (max-width:1100px)'),desktopFit=matchMedia('(min-width:761px) and (min-height:520px)');
const deck=document.createElement('div');deck.id='es-live-scenery';deck.setAttribute('aria-hidden','true');deck.setAttribute('inert','');document.body.insertBefore(deck,document.body.firstChild);
const brand=document.createElement('div');brand.className='es-live-brand';brand.setAttribute('aria-hidden','true');brand.innerHTML='<span class="es-live-brand__title">EXTREME SPORT</span><span class="es-live-brand__name"><span class="es-live-brand__sun">☀</span>LIGHT OF THE SUN</span><span class="es-live-brand__tag">One world. Many sports. One community.</span>';hero.append(brand);
let scenes=[],current=null,prepared=null,advanceTimer=0,preloadTimer=0,fadeTimer=0,request=0,rotationDisabled=false;
const firstSceneId='alek-rope-jump';let ownerEpoch=0,ownerStarting=false,ownerAttempts=0,ownerUnavailable=false,hiddenAt=0,ownerDuration=0,fallbackEpoch=0,staticAt=0;
const conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
const narrow=()=>portrait.matches;
const frugal=()=>!!(conn?.saveData||/^(slow-2g|2g)$/.test(conn?.effectiveType||''));
const canMove=()=>!reduce.matches&&!frugal();
const firstCycle=()=>founderWide.matches&&canMove()?FOUNDER_VIDEO_CYCLE:FIRST_CYCLE;
const absoluteAsset=p=>{if(typeof p!=='string'||!/^assets\/sport-scenes\/[\w.-]+\.(?:webp|jpe?g|png)$/i.test(p)||p.includes('..'))return '';const u=new URL(p,document.baseURI);return u.origin===location.origin?u.href:''};
const external=p=>{try{const u=new URL(p);return u.protocol==='https:'?u.href:''}catch{return ''}};
const positionValue=(s,m)=>{let p=s.position;if(p&&typeof p==='object')p=m?p.mobile||p.desktop:p.desktop||p.mobile;return typeof p==='string'&&/^[\w% .-]{1,32}$/.test(p)?p:'center center'};
function clean(raw){if(!raw||typeof raw.id!=='string'||!/^[a-z0-9-]{1,80}$/i.test(raw.id)||typeof raw.title!=='string')return null;const d=absoluteAsset(raw.desktop),m=absoluteAsset(raw.mobile);if(!d||/^phelps(?:-|$)/i.test(raw.id)||['cycling','boxing-match'].includes(raw.id))return null;return {id:raw.id,title:raw.title.slice(0,160),desktop:d,mobile:m,position:raw.position,author:String(raw.author||'').slice(0,200),license:String(raw.license||'').slice(0,100),source:external(raw.source),licenseUrl:external(raw.licenseUrl),kind:String(raw.kind||'').slice(0,50)}}
const selected=()=>new URLSearchParams(location.search).get('scene')||'';
const single=()=>reduce.matches||frugal()||!!scenes.some(s=>s.id===selected());
function ownerIndex(){return ownerUnavailable?-1:scenes.findIndex(s=>s.id===firstSceneId)}
function ownerElapsed(){return ownerEpoch?Math.max(0,performance.now()-ownerEpoch):0}
// A fresh shuffle bag per document. The founder is reserved for slot zero;
// every other eligible scene appears once before any scene can repeat.
let bags=[],bagSize=0;
function shuffle(indices){for(let i=indices.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[indices[i],indices[j]]=[indices[j],indices[i]]}return indices}
function resetBags(){bags=[];bagSize=0}
function eligibleIndices(){return scenes.map((_,i)=>i).filter(i=>!ownerUnavailable||scenes[i].id!==firstSceneId)}
function sequenceIndex(slot){
 const eligible=eligibleIndices();if(!eligible.length)return 0;
 const n=eligible.length;if(bagSize!==n){resetBags();bagSize=n}
 const cycle=Math.floor(Math.max(0,slot)/n),offset=Math.max(0,slot)%n;
 while(bags.length<=cycle){
  const owner=ownerIndex();let order=bags.length===0&&owner>=0?[owner,...shuffle(eligible.filter(i=>i!==owner))]:shuffle(eligible.slice());
  const previous=bags[bags.length-1];if(previous&&order.length>1&&order[0]===previous[previous.length-1]){
   const j=1+Math.floor(Math.random()*(order.length-1));[order[0],order[j]]=[order[j],order[0]];
  }
  bags.push(order);
 }
 return bags[cycle][offset];
}
const openingDuration=()=>ownerDuration||firstCycle();
function elapsedRotation(){const epoch=ownerIndex()>=0?ownerEpoch:fallbackEpoch;return epoch?Math.max(0,(staticAt||performance.now())-epoch):0}
function slotAt(){const elapsed=elapsedRotation();if(ownerIndex()>=0){const opening=openingDuration();return elapsed<opening?0:1+Math.floor((elapsed-opening)/CYCLE)}return Math.floor(elapsed/CYCLE)}
function indexAt(){const pin=scenes.findIndex(s=>s.id===selected());return pin>=0?pin:sequenceIndex(slotAt())}
function remainingTime(){const elapsed=elapsedRotation();if(ownerIndex()>=0){const opening=openingDuration();return elapsed<opening?opening-elapsed:CYCLE-(elapsed-opening)%CYCLE}return CYCLE-elapsed%CYCLE}
function descriptor(s){const mobile=narrow()&&!!s.mobile;return {id:s.id,src:mobile?s.mobile:s.desktop,position:positionValue(s,mobile),scene:s}}
function load(d,preload=false){const img=new Image();img.alt='';img.className='es-scene-img';img.setAttribute('aria-hidden','true');img.draggable=false;img.decoding='async';img.fetchPriority=preload?'low':'high';img.style.objectPosition=d.position;return new Promise((res,rej)=>{let done=false;const timer=setTimeout(()=>finish(false),18000);const finish=ok=>{if(done)return;done=true;clearTimeout(timer);img.onload=img.onerror=null;if(ok&&img.naturalWidth>0)res({...d,el:img});else rej(Error('Sports image unavailable'))};img.onload=()=>{if(typeof img.decode==='function')img.decode().then(()=>finish(true),()=>finish(img.naturalWidth>0));else finish(true)};img.onerror=()=>finish(false);img.src=d.src;if(img.complete&&img.naturalWidth>0)img.onload()})}
function preload(index){if(document.hidden||!scenes.length||single())return;const d=descriptor(scenes[index]);if(current?.src===d.src||prepared?.src===d.src)return;const promise=load(d,true);prepared={src:d.src,promise};promise.catch(()=>{if(prepared?.promise===promise)prepared=null})}
function clearTimers(){clearTimeout(advanceTimer);clearTimeout(preloadTimer);advanceTimer=preloadTimer=0}
let founderDesktop=null,founderVideo=null;
function syncFounderVideo(){
 const active=!!(founderDesktop&&current?.id===firstSceneId&&founderWide.matches&&canMove()&&!document.hidden);
 if(!active){if(founderVideo){founderVideo.pause();founderVideo.removeAttribute('src');founderVideo.load();founderVideo.remove();founderVideo=null}return}
 if(founderVideo)return;
 const v=document.createElement('video');founderVideo=v;v.className='es-founder-video';v.muted=true;v.defaultMuted=true;v.autoplay=true;v.playsInline=true;v.preload='metadata';v.setAttribute('aria-hidden','true');v.setAttribute('muted','');v.setAttribute('playsinline','');v.disablePictureInPicture=true;
 v.addEventListener('playing',()=>v.classList.add('es-founder-video-playing'));v.addEventListener('error',()=>v.classList.remove('es-founder-video-playing'));
 v.src=new URL('roupjampingALEX1.mp4',document.baseURI).href;founderDesktop.querySelector('.es-founder-desktop-stage').append(v);v.play().catch(()=>{});
}
function ensureFounderDesktop(item){
 if(founderDesktop||item.id!==firstSceneId||!item.src.endsWith('/alek-rope-jump.webp'))return;
 founderDesktop=document.createElement('div');founderDesktop.className='es-founder-desktop';founderDesktop.setAttribute('aria-hidden','true');
 founderDesktop.innerHTML='<div class="es-founder-desktop-stage"><div class="es-founder-photo es-founder-photo--first"></div><div class="es-founder-photo es-founder-photo--second"></div><div class="es-founder-caption"><strong>OLEKSANDR YUREVYCH</strong><span>ROPE JUMPING</span></div></div>';
 deck.append(founderDesktop);
}
function removeOld(except){for(const child of Array.from(deck.children))if(child!==except&&child!==founderDesktop)child.remove()}
async function show(index){if(!scenes.length||document.hidden)return;const d=descriptor(scenes[index]);if(current?.src===d.src){current.el.style.objectPosition=d.position;syncFounderVideo();return true}
const token=++request;let item;try{const p=prepared?.src===d.src?prepared.promise:null;if(p)prepared=null;item=await(p||load(d,false));}catch{return}
if(token!==request||document.hidden)return;
const old=current?.el,leavingOpening=current?.id===firstSceneId&&ownerEpoch&&ownerElapsed()>=openingDuration()&&ownerElapsed()<openingDuration()+CYCLE;clearTimeout(fadeTimer);if(old)removeOld(old);else removeOld(null);
current=item;ensureFounderDesktop(item);item.el.style.zIndex='2';if(old)old.style.zIndex='1';
if(!old||!canMove()||leavingOpening){item.el.classList.add('es-instant','es-visible');deck.append(item.el);document.body.classList.add('es-live-scenes');removeOld(item.el);requestAnimationFrame(()=>item.el.classList.remove('es-instant'))}
else{deck.append(item.el);requestAnimationFrame(()=>requestAnimationFrame(()=>{if(current?.el===item.el)item.el.classList.add('es-visible')}));fadeTimer=setTimeout(()=>{if(current?.el===item.el)removeOld(item.el)},CROSSFADE+120)}
deck.dataset.scene=item.id;deck.dataset.count=String(scenes.length);syncFounderVideo();return true;
}
function plan(){clearTimers();if(document.hidden||!scenes.length)return;
rotationDisabled=single();document.body.classList.toggle('es-scenes-static',!canMove());const owner=ownerIndex(),pinned=scenes.some(s=>s.id===selected());
if(!pinned&&owner<0&&!fallbackEpoch)fallbackEpoch=performance.now()||.001;
// Pause the carousel clock while a static view is requested, not just its timers.
if(!pinned&&rotationDisabled&&!staticAt)staticAt=performance.now()||.001;
if(!rotationDisabled&&staticAt){const paused=Math.max(0,performance.now()-staticAt);if(ownerEpoch)ownerEpoch+=paused;if(fallbackEpoch)fallbackEpoch+=paused;staticAt=0;}
const i=indexAt();
// Each fresh document starts with the founder's actual photo. Start the full
// opening cycle only once the image has decoded and become visible; the desktop video is muted;
// phones and reduced-motion/data-saving users keep the existing still.
// each subsequent scene keeps the established 54-second cadence.
if(!pinned&&owner>=0&&!ownerEpoch){
  if(ownerStarting)return;ownerStarting=true;
  void show(owner).then(ok=>{ownerStarting=false;if(document.hidden)return;if(ok&&current?.id===firstSceneId){ownerEpoch=performance.now()||.001;ownerDuration=firstCycle();if(staticAt)staticAt=ownerEpoch;ownerAttempts=0;plan();return}
  if(++ownerAttempts<2){advanceTimer=setTimeout(plan,2500);return}ownerUnavailable=true;resetBags();if(!eligibleIndices().length)return;plan()});
  return;
}
if(!rotationDisabled||!current)void show(i);
else if(current){const keep=scenes.findIndex(s=>s.id===current.id);if(keep>=0)void show(keep)}
if(rotationDisabled)return;const remaining=remainingTime(),next=sequenceIndex(slotAt()+1);preloadTimer=setTimeout(()=>preload(next),Math.max(0,remaining-10000));advanceTimer=setTimeout(plan,remaining+(ownerEpoch&&ownerElapsed()<openingDuration()?0:80))}
function refreshDevice(){prepared=null;clearTimers();if(current&&!scenes.length)return;plan()}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=performance.now();syncFounderVideo();clearTimers();request++;prepared=null;if(current){current.el.classList.add('es-instant','es-visible');removeOld(current.el)}}else{if(hiddenAt&&!staticAt){const hidden=Math.max(0,performance.now()-hiddenAt);if(ownerEpoch)ownerEpoch+=hidden;if(fallbackEpoch)fallbackEpoch+=hidden;}hiddenAt=0;plan()}});
founderWide.addEventListener?.('change',refreshDevice);portrait.addEventListener?.('change',refreshDevice);reduce.addEventListener?.('change',refreshDevice);conn?.addEventListener?.('change',refreshDevice);
const creditsLabels={en:'Photo credits',ru:'Авторы фотографий',uk:'Автори фотографій',pl:'Autorzy zdjęć',ro:'Credite foto',de:'Bildnachweise',fr:'Crédits photo',es:'Créditos fotográficos',it:'Crediti fotografici',pt:'Créditos das fotos',nl:'Fotocredits',sv:'Fotokrediter',no:'Fotokrediter',da:'Fotokrediter',fi:'Kuvatiedot',el:'Φωτογραφικές πιστώσεις',cs:'Autoři fotografií',sk:'Autori fotografií',hu:'Fotók forrásai',bg:'Автори на снимките',sr:'Аутори фотографија',hr:'Autori fotografija',tr:'Fotoğraf kaynakları',ar:'اعتمادات الصور',he:'קרדיטים לתמונות',fa:'اعتبار تصاویر',hy:'Լուսանկարների հեղինակներ',ka:'ფოტოების ავტორები',az:'Foto müəllifləri',zh:'照片来源',ja:'写真クレジット',ko:'사진 출처',hi:'फ़ोटो श्रेय',bn:'ছবির স্বীকৃতি',vi:'Nguồn ảnh',th:'เครดิตภาพ',id:'Kredit foto',ms:'Kredit foto',fil:'Mga kredito sa larawan',sw:'Chanzo cha picha'};
const closeLabels={en:'Close',ru:'Закрыть',uk:'Закрити',pl:'Zamknij',ro:'Închide',de:'Schließen',fr:'Fermer',es:'Cerrar',it:'Chiudi',pt:'Fechar',nl:'Sluiten',sv:'Stäng',no:'Lukk',da:'Luk',fi:'Sulje',el:'Κλείσιμο',cs:'Zavřít',sk:'Zavrieť',hu:'Bezárás',bg:'Затвори',sr:'Затвори',hr:'Zatvori',tr:'Kapat',ar:'إغلاق',he:'סגור',fa:'بستن',hy:'Փակել',ka:'დახურვა',az:'Bağla',zh:'关闭',ja:'閉じる',ko:'닫기',hi:'बंद करें',bn:'বন্ধ করুন',vi:'Đóng',th:'ปิด',id:'Tutup',ms:'Tutup',fil:'Isara',sw:'Funga'};
function credits(){if(!scenes.length)return;const footer=document.querySelector('main>footer');if(!footer)return;const button=document.createElement('button');button.className='es-scene-credits';button.type='button';button.setAttribute('aria-haspopup','dialog');button.textContent='©';const dialog=document.createElement('dialog');dialog.id='es-scene-credit-dialog';dialog.setAttribute('aria-labelledby','es-photo-credit-title');const heading=document.createElement('h2');heading.id='es-photo-credit-title';dialog.append(heading);const attributionNote=document.createElement('p');attributionNote.className='es-credit-note';dialog.append(attributionNote);const list=document.createElement('ol');for(const s of scenes){const li=document.createElement('li'),title=document.createElement('strong');title.textContent=s.title;li.append(title);if(s.kind&&s.kind!=='photo')li.append(document.createTextNode(' · '+({ru:'Иллюстрация',uk:'Ілюстрація'}[document.documentElement.lang]||'Illustration')));if(s.author)li.append(document.createTextNode(' — '+s.author));if(s.license){li.append(document.createTextNode(' · '));if(s.licenseUrl){const a=document.createElement('a');a.href=s.licenseUrl;a.target='_blank';a.rel='noopener noreferrer';a.textContent=s.license;li.append(a)}else li.append(document.createTextNode(s.license))}if(s.source){li.append(document.createTextNode(' · '));const a=document.createElement('a');a.href=s.source;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Source ↗';li.append(a)}list.append(li)}dialog.append(list);const close=document.createElement('button');close.type='button';close.addEventListener('click',()=>dialog.close());dialog.append(close);document.body.append(dialog);footer.append(button);
function labels(){const lang=(document.documentElement.lang||'en').split('-')[0];const title=creditsLabels[lang]||creditsLabels.en;button.title=title;button.setAttribute('aria-label',title);heading.textContent=title;attributionNote.textContent=({ru:'Изображения изменены по размеру и кадрированы для обоев. Указанные лицензии распространяются и на эти версии. Спортсмены и организации не являются спонсорами проекта.',uk:'Зображення змінено за розміром і кадровано для шпалер. Зазначені ліцензії поширюються й на ці версії. Спортсмени та організації не є спонсорами проєкту.'}[lang]||'Images have been resized or cropped for wallpaper. The indicated licenses apply to the modified versions. No athlete or organization endorsement is claimed.');close.textContent=closeLabels[lang]||closeLabels.en}
button.addEventListener('click',()=>dialog.showModal());dialog.addEventListener('close',()=>button.focus());labels();const mo=new MutationObserver(labels);mo.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}
let observedTicker=null,tickerResize=null;
function reserveTicker(){if(!desktopFit.matches)return;const t=document.getElementById('sl-project-knowledge-ticker');if(!t)return;const h=Math.ceil(t.getBoundingClientRect().height);if(h>0)document.documentElement.style.setProperty('--es-ticker-height',h+'px');if(t!==observedTicker&&typeof ResizeObserver!=='undefined'){tickerResize?.disconnect();tickerResize=new ResizeObserver(reserveTicker);tickerResize.observe(t);observedTicker=t}}
reserveTicker();if(typeof MutationObserver!=='undefined'){new MutationObserver(()=>{if(!observedTicker||!observedTicker.isConnected)reserveTicker()}).observe(document.body,{childList:true})}
desktopFit.addEventListener?.('change',reserveTicker);window.addEventListener('resize',reserveTicker,{passive:true});
window.ESSportScenes={version:4,getState:()=>({count:scenes.length,scene:current?.id||null,src:current?.src||null,rotationDisabled,cycleMs:CYCLE,firstCycleMs:openingDuration(),ownerFirst:ownerIndex()>=0,remainingMs:(ownerEpoch||fallbackEpoch)?Math.round(remainingTime()):null})};
(async()=>{try{const r=await fetch('./sport-scenes.json?v='+Date.now(),{cache:'no-store'});if(!r.ok)return;const data=await r.json();const seen=new Set();scenes=(Array.isArray(data.scenes)?data.scenes:[]).map(clean).filter(s=>{if(!s||seen.has(s.id))return false;seen.add(s.id);return true}).slice(0,100);if(!scenes.length)return;credits();plan()}catch{ /* Original banner stays available on network or offline failure. */ }})();
})();
