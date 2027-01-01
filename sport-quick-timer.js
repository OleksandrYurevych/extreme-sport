/* One-minute quick countdown for the Extreme Sport home page.
   Uses the existing project's two-pulse Web Audio hourly notification. */
(()=>{'use strict';
if(document.getElementById('es-quick-timer'))return;
const hero=document.querySelector('.sport-cover-frame>.hero');if(!hero)return;
const words={
en:['Start 60-second timer','Cancel timer','Timer finished','Seconds remaining'],
uk:['Запустити таймер на 60 секунд','Скасувати таймер','Час вийшов','Залишилося секунд'],
ru:['Запустить таймер на 60 секунд','Отменить таймер','Время вышло','Осталось секунд'],
pl:['Uruchom minutnik na 60 sekund','Anuluj minutnik','Czas minął','Pozostałe sekundy'],
ro:['Pornește temporizatorul de 60 de secunde','Anulează temporizatorul','Timpul a expirat','Secunde rămase'],
de:['60-Sekunden-Timer starten','Timer abbrechen','Zeit abgelaufen','Verbleibende Sekunden'],
fr:['Démarrer le minuteur de 60 secondes','Annuler le minuteur','Temps écoulé','Secondes restantes'],
es:['Iniciar temporizador de 60 segundos','Cancelar temporizador','Tiempo agotado','Segundos restantes'],
it:['Avvia timer da 60 secondi','Annulla timer','Tempo scaduto','Secondi rimanenti'],
pt:['Iniciar temporizador de 60 segundos','Cancelar temporizador','Tempo esgotado','Segundos restantes'],
nl:['Start timer van 60 seconden','Timer annuleren','Tijd voorbij','Resterende seconden'],
sv:['Starta 60-sekunderstimer','Avbryt timer','Tiden är ute','Sekunder kvar'],
no:['Start 60-sekunderstidtaker','Avbryt tidtakeren','Tiden er ute','Sekunder igjen'],
da:['Start 60-sekunders timer','Annuller timer','Tiden er gået','Sekunder tilbage'],
fi:['Käynnistä 60 sekunnin ajastin','Peruuta ajastin','Aika loppui','Sekunteja jäljellä'],
el:['Έναρξη χρονομέτρου 60 δευτερολέπτων','Ακύρωση χρονομέτρου','Ο χρόνος έληξε','Δευτερόλεπτα που απομένουν'],
cs:['Spustit časovač na 60 sekund','Zrušit časovač','Čas vypršel','Zbývající sekundy'],
sk:['Spustiť časovač na 60 sekúnd','Zrušiť časovač','Čas vypršal','Zostávajúce sekundy'],
hu:['60 másodperces időzítő indítása','Időzítő leállítása','Lejárt az idő','Hátralévő másodpercek'],
bg:['Стартиране на таймер за 60 секунди','Отмяна на таймера','Времето изтече','Оставащи секунди'],
sr:['Покрени тајмер од 60 секунди','Откажи тајмер','Време је истекло','Преостале секунде'],
hr:['Pokreni mjerač od 60 sekundi','Otkaži mjerač vremena','Vrijeme je isteklo','Preostale sekunde'],
tr:['60 saniyelik zamanlayıcıyı başlat','Zamanlayıcıyı iptal et','Süre doldu','Kalan saniye'],
ar:['بدء مؤقت لمدة 60 ثانية','إلغاء المؤقت','انتهى الوقت','الثواني المتبقية'],
he:['הפעל טיימר ל־60 שניות','בטל טיימר','הזמן נגמר','שניות שנותרו'],
fa:['شروع زمان‌سنج ۶۰ ثانیه‌ای','لغو زمان‌سنج','زمان تمام شد','ثانیه‌های باقی‌مانده'],
hy:['Միացնել 60 վայրկյանանոց ժամանակաչափը','Չեղարկել ժամանակաչափը','Ժամանակը լրացավ','Մնացած վայրկյաններ'],
ka:['60-წამიანი ტაიმერის დაწყება','ტაიმერის გაუქმება','დრო ამოიწურა','დარჩენილი წამები'],
az:['60 saniyəlik taymeri başlat','Taymeri ləğv et','Vaxt bitdi','Qalan saniyələr'],
zh:['启动60秒倒计时','取消计时器','时间到','剩余秒数'],
ja:['60秒タイマーを開始','タイマーをキャンセル','時間終了','残り秒数'],
ko:['60초 타이머 시작','타이머 취소','시간 종료','남은 초'],
hi:['60 सेकंड का टाइमर शुरू करें','टाइमर रद्द करें','समय पूरा हुआ','शेष सेकंड'],
bn:['৬০ সেকেন্ডের টাইমার চালু করুন','টাইমার বাতিল করুন','সময় শেষ','অবশিষ্ট সেকেন্ড'],
vi:['Bắt đầu hẹn giờ 60 giây','Hủy hẹn giờ','Hết giờ','Số giây còn lại'],
th:['เริ่มตัวจับเวลา 60 วินาที','ยกเลิกตัวจับเวลา','หมดเวลา','วินาทีที่เหลือ'],
id:['Mulai penghitung 60 detik','Batalkan penghitung waktu','Waktu habis','Detik tersisa'],
ms:['Mulakan pemasa 60 saat','Batalkan pemasa','Masa tamat','Baki saat'],
fil:['Simulan ang 60 segundong timer','Kanselahin ang timer','Tapos na ang oras','Natitirang segundo'],
sw:['Anzisha kipima muda cha sekunde 60','Ghairi kipima muda','Muda umeisha','Sekunde zilizosalia']
};
const labels=()=>words[(document.documentElement.lang||'en').toLowerCase().split('-')[0]]||words.en;
const css=`
#es-quick-timer{position:fixed;right:calc(clamp(90px,12.8vw,218px) + 76px);bottom:calc(var(--es-ticker-height,34px) + 77px);z-index:14;direction:ltr;display:block;width:49px;height:49px;pointer-events:none}
#es-quick-timer-button{box-sizing:border-box!important;display:grid!important;place-items:center;width:49px;height:49px;padding:0!important;border:1.5px solid #e4bb64!important;border-radius:50%!important;background:radial-gradient(circle at 38% 27%,#4b381f,#172431 54%,#0a1420)!important;color:#ffe4a0!important;box-shadow:inset 0 0 0 3px #e6b75b25,0 4px 14px #0007,0 0 11px #d5a64b38;cursor:pointer;pointer-events:auto}
#es-quick-timer-button svg{width:28px;height:28px;display:block;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
#es-quick-timer-button:hover,#es-quick-timer-button:focus-visible{color:#fff5cc!important;border-color:#fff0af!important;box-shadow:0 0 0 3px #e9bc5c45,0 4px 14px #0009}
#es-quick-timer-button:focus-visible{outline:2px solid #fff0af;outline-offset:3px}
#es-quick-timer-button[aria-pressed=true]{border-color:#fff1ab!important;background:radial-gradient(circle at 40% 25%,#765322,#26384a 56%,#091725)!important}
#es-quick-timer-count{position:absolute;right:calc(100% + 7px);top:50%;transform:translateY(-50%);min-width:56px;padding:5px 7px;box-sizing:border-box;border:1px solid #dabb69;border-radius:999px;background:#101c2cee;color:#ffe6a7;text-shadow:0 2px 4px #000;font:750 22px/1.2 system-ui,sans-serif;font-variant-numeric:tabular-nums;text-align:center;pointer-events:none}
#es-quick-timer-count[hidden]{display:none!important}
#es-quick-timer-live{position:absolute;width:1px;height:1px;padding:0;margin:-1px;clip-path:inset(50%);white-space:nowrap;overflow:hidden}
@media(max-width:760px),(max-height:519px){
 #es-quick-timer{position:absolute;left:auto!important;top:auto!important;right:calc(3% + clamp(56px,17vw,105px) + 12px)!important;bottom:calc(8% + 26px)!important;width:44px;height:44px}
 #es-quick-timer-button{width:44px;height:44px}
 #es-quick-timer-button svg{width:25px;height:25px}
 #es-quick-timer-count{min-width:47px;font-size:19px}
}
`;
const style=document.createElement('style');style.id='es-quick-timer-style';style.textContent=css;document.head.append(style);
const wrap=document.createElement('div');wrap.id='es-quick-timer';
const button=document.createElement('button');button.id='es-quick-timer-button';button.type='button';button.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M11 2.5h6M14 3v3m7.2 1.8 1.9-1.9"/><circle cx="14" cy="16" r="9.4"/><path d="M14 9.5v6.5l4 2m-4 4.5v.3m-6.5-6.8h.3m12.4 0h.3"/></svg>';
const count=document.createElement('span');count.id='es-quick-timer-count';count.hidden=true;count.setAttribute('aria-live','off');
const live=document.createElement('span');live.id='es-quick-timer-live';live.setAttribute('role','status');live.setAttribute('aria-live','polite');live.setAttribute('aria-atomic','true');
wrap.append(button,count,live);hero.append(wrap);
let deadline=0,timer=0;
function updateLabels(){const w=labels();button.title=deadline?w[1]:w[0];button.setAttribute('aria-label',button.title);button.setAttribute('aria-pressed',String(!!deadline));count.setAttribute('aria-label',w[3]);}
function stop(completed){
 clearTimeout(timer);timer=0;if(!deadline)return;
 deadline=0;count.hidden=true;count.textContent='';updateLabels();
 if(completed){live.textContent=labels()[2];try{const play=window.sunlightTestHourlyChime;if(typeof play==='function')Promise.resolve(play()).catch(()=>{});}catch{}}
}
function tick(){
 clearTimeout(timer);timer=0;if(!deadline)return;
 const ms=deadline-Date.now();if(ms<=0){stop(true);return}
 const secs=Math.ceil(ms/1000);count.hidden=false;count.textContent=String(secs);
 // Wake on the next integer boundary, correcting dropped ticks against real time.
 timer=setTimeout(tick,Math.max(1,ms-(secs-1)*1000));
}
button.addEventListener('click',()=>{if(deadline){stop(false);return}live.textContent='';deadline=Date.now()+60000;updateLabels();tick();});
document.addEventListener('visibilitychange',tick);window.addEventListener('pageshow',tick);
window.addEventListener('focus',tick);
updateLabels();
new MutationObserver(updateLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
const desktop=matchMedia('(min-width:761px) and (min-height:520px)');
let frame=0;function schedulePlace(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;place()})}
const rect=e=>{if(!e||!e.getClientRects().length)return null;const r=e.getBoundingClientRect();return r.width&&r.height?r:null;};
function place(){
 if(!desktop.matches){wrap.style.removeProperty('left');wrap.style.removeProperty('top');wrap.style.removeProperty('right');wrap.style.removeProperty('bottom');return}
 const b=rect(document.getElementById('sl-site-assistant-launcher')),c=rect(document.getElementById('es-interactive-compass')),t=rect(document.getElementById('sl-project-knowledge-ticker'));
 if(!c&&!b)return;
 const size=49,band=t&&t.bottom>=innerHeight-4?t.top:innerHeight;const clamp=(v,a,z)=>Math.max(a,Math.min(z,v));
 const x=Math.min(b?b.left-30:Infinity,c?c.left-size-14:Infinity),y=b?b.top-size-13:c.top+24;
 const avoid=[b,c,t,...Array.from(document.querySelectorAll('.hero-hotspot,.account-bar,.sport-bottom-controls')).map(rect)].filter(Boolean);
 const candidates=[[x,y],[x-8,y-55],[x-65,y],[x,y-110],[x-65,y-55],[x+28,y-62],[x-120,y-60]];
 const overlaps=(a,r)=>a.left<r.right+5&&a.right>r.left-5&&a.top<r.bottom+5&&a.bottom>r.top-5;
 let found=null,best=Infinity;
 for(const [cx,cy] of candidates){
  const left=clamp(cx,74,innerWidth-size-7),top=clamp(cy,6,band-size-7);
  const area={left:left-66,top,right:left+size,bottom:top+size};
  const score=avoid.filter(r=>overlaps(area,r)).length;
  if(score<best){best=score;found=[left,top]}if(!score)break;
 }
 if(found){wrap.style.left=Math.round(found[0])+'px';wrap.style.top=Math.round(found[1])+'px';wrap.style.right='auto';wrap.style.bottom='auto';}
}
desktop.addEventListener?.('change',schedulePlace);window.addEventListener('resize',schedulePlace,{passive:true});window.addEventListener('scroll',schedulePlace,{passive:true});
const observer=new MutationObserver(schedulePlace);observer.observe(document.body,{childList:true});
if(typeof ResizeObserver!=='undefined'){const ro=new ResizeObserver(schedulePlace);ro.observe(hero);const c=document.getElementById('es-interactive-compass');if(c)ro.observe(c);}
schedulePlace();
})();
