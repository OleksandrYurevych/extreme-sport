(function(){'use strict';
const words=window.ESBoxingWords;
const photos={
shadow:['Photos taken at Zebra Boxing Club on 20th September 2025 15.jpg','Gadlee','by-sa/4.0'],
footwork:['Footwork.jpg','Joshua G. Moshier / U.S. Air Force','pd'],
bag:['Punching bag.jpg','re-ality','by/2.0'],
rope:['Skipping of Ropes.jpg','James Moore200','by-sa/4.0'],
push:['Personal training push-ups preparation.jpg','PTPioneer','by/2.0','https://www.ptpioneer.com/'],
squat:['Squatting.jpg','Tokorozawa Namiki, Kozo Nakamura','by/4.0'],
plank:['Fitness enthusiast performs plank exercise at home on yoga mat.jpg','Shixart1985','by/2.0'],
pads:['Fighter Rosalia Calla training with Manny Sobral.jpg','MartialArtsNomad.com','by/2.0']
};
const templates={
home:[['shadow',['footwork','shadow','shadow','push','plank']],['footwork',['footwork','shadow','footwork','squat']],['push',['shadow','push','squat','plank']],['full',['footwork','shadow','push','squat','plank']]],
rope:[['rope',['rope','footwork','rope','shadow','plank']],['shadow',['rope','shadow','footwork','shadow']],['push',['rope','push','squat','plank']],['full',['rope','shadow','footwork','push','squat','plank']]],
bag:[['bag',['shadow','bag','bag','plank']],['shadow',['footwork','shadow','bag','shadow']],['footwork',['footwork','shadow','bag','footwork']],['full',['shadow','bag','footwork','push','squat','plank']]],
coach:[['pads',['footwork','shadow','pads','pads','plank']],['bag',['shadow','bag','pads','bag']],['footwork',['footwork','shadow','pads','footwork']],['full',['shadow','pads','bag','push','squat','plank']]]
};
const unit=(n,u,l)=>{try{return new Intl.NumberFormat(l,{style:'unit',unit:u,unitDisplay:'short'}).format(n)}catch{return n+(u==='minute'?' min':' s')}};
function mount(root,lang,onGenerate){
 const $=id=>root.querySelector('[data-workout-id="'+id+'"]'),mode=$('es-w-mode'),scheme=$('es-w-scheme'),level=$('es-w-level'),result=$('es-w-result'),go=$('es-w-go'),again=$('es-w-again'),explain=$('es-w-explain');
 const l=()=>words[lang.value]?lang.value:'en',w=()=>words[l()];
 const node=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n};
 function opts(el,items,old){el.replaceChildren(...items.map(([v,t])=>{const n=node('option',t);n.value=v;return n}));if(items.some(x=>x[0]===old))el.value=old}
 function reset(){result.hidden=true;again.hidden=true}
 function schemes(){const a=w(),old=scheme.value;opts(scheme,[['random',a.random],...templates[mode.value].map(([id])=>[id,a[id]])],old);opts(level,(mode.value==='bag'?['mid','advanced']:['begin','mid','advanced']).map(id=>[id,a[id]]),level.value);reset()}
 function render(){const a=w();root.querySelector('.controls h2').textContent='🥊 '+a.boxing;for(const [id,key] of [['title','boxing'],['gym','boxing'],['mode-label','equipment'],['scheme-label','scheme'],['level-label','level'],['go','go'],['again','again']])$('es-w-'+id).textContent=a[key];
 opts(mode,[['home',a.home],['rope',a.rope],['bag',a.bag],['coach',a.coach+' · '+a.pads+' + '+a.bag]],mode.value);explain.textContent=a.safety;schemes()}
 function photo(id,a){const [file,author,lic,site]=photos[id],slug=encodeURIComponent(file.replace(/ /g,'_')),fig=node('figure',undefined,'cal-diagram'),img=node('img');img.alt=a[id];img.className='cal-photo';img.loading='lazy';img.decoding='async';img.style.cssText='width:100%;height:auto;max-height:240px;object-fit:contain;border:1px solid #947745;border-radius:10px;background:#101e23';
 const cap=node('figcaption'),source=node('a',author);source.href='https://commons.wikimedia.org/wiki/File:'+slug;source.target='_blank';source.rel='noopener noreferrer';const license=node('a',lic==='pd'?'PD (US)':'CC '+lic.replace('/',' ').toUpperCase());license.href=lic==='pd'?'https://commons.wikimedia.org/wiki/Template:PD-USGov-Military-Air_Force':'https://creativecommons.org/licenses/'+lic+'/';license.target='_blank';license.rel='noopener noreferrer';cap.append(source,' · ',license);if(site){const s=node('a','PTPioneer');s.href=site;s.target='_blank';s.rel='noopener noreferrer';cap.append(' · ',s)}img.addEventListener('error',()=>img.remove(),{once:true});fig.append(img,cap);img.src='https://commons.wikimedia.org/wiki/Special:Redirect/file/'+slug+'?width=640';return fig}
 let last='';
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 function generate(){
 const a=w(),loc=l(),lv=level.value,idx=['begin','mid','advanced'].indexOf(lv);if(idx<0||!templates[mode.value])return;
 let chosen,rows,key;
 for(let attempt=0;attempt<10;attempt++){chosen=scheme.value==='random'?pick(templates[mode.value]):templates[mode.value].find(p=>p[0]===scheme.value);if(!chosen)return;
 rows=chosen[1].map(id=>{const strength=['push','squat','plank'].includes(id),sets=strength?[2,3,3][idx]:[1,2,2][idx];let amount,rest;if(id==='plank')amount=unit([15,25,35][idx],'second',loc);else if(strength)amount=String([6,8,10][idx]+Math.floor(Math.random()*3));else amount=unit(id==='rope'?[30,60,90][idx]:[60,90,120][idx],'second',loc);
 rest=unit(strength?[60,75,90][idx]:60,'second',loc);return{id,sets,amount,rest}});
 key=JSON.stringify([chosen[0],rows]);if(key!==last)break}last=key;
 result.replaceChildren();result.append(node('h2','🥊 '+a.boxing+' · '+a[chosen[0]]),node('p',a[lv]+' · '+(mode.value==='coach'?a.coach:a[mode.value])),node('p',a.safety,'es-equipment-advice'),node('h3',a.warm+' · '+unit(8,'minute',loc)));
 const wrap=node('div',undefined,'es-workout-table'),table=node('table'),head=table.createTHead().insertRow();for(const t of [a.scheme,a.sets,a.amount,a.rest]){const th=node('th',t);th.scope='col';head.append(th)}const body=table.createTBody();
 for(const row of rows){const tr=body.insertRow(),cell=tr.insertCell();cell.className='es-exercise-cell';cell.append(node('strong',a[row.id],'es-exercise-name'),photo(row.id,a));for(const v of [row.sets,row.amount,row.rest])tr.insertCell().textContent=v}
 wrap.append(table);result.append(wrap,node('h3',a.cool+' · '+unit(5,'minute',loc)));
 const sources=node('p',undefined,'es-nutrition-source'),source=node('a','England Boxing');source.href='https://www.englandboxing.org/members/stay-active/';source.target='_blank';source.rel='noopener noreferrer';sources.append(source);result.append(sources);result.hidden=false;again.hidden=false;if(onGenerate)onGenerate(result)
 }
 mode.onchange=schemes;scheme.onchange=reset;level.onchange=reset;go.onclick=generate;again.onclick=generate;lang.addEventListener('change',render);render();return{generate,render}
}
window.ESBoxingMount=mount;
})();