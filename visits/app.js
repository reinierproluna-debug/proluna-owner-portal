'use strict';
// Proluna visits: everything stays on this phone until the user shares a report.
const T={
pt:{houses:'Casas',search:'Procurar casa',none:'Ainda não há casas. Abra o link de configuração que recebeu, ou adicione uma casa.',add:'Adicionar casa',team:'Passar casas a um colega',copied:'Link copiado. Envie só a colegas: contém nomes de proprietários.',never:'Sem visita',due:'Visita até',late:'Atrasada',you:'O seu nome',youh:'Aparece no relatório',back:'Voltar',checks:'O que verificou?',allok:'Está tudo bem',ok:'OK',att:'Atenção',what:'O que se passa?',photos:'Fotos',take:'Tirar',choose:'Escolher',note:'Notas',noteh:'Fale ou escreva em {l}: o proprietário lê as suas palavras tal como estão.',talk:'Falar',stop:'Parar',make:'Fazer relatório',ready:'Relatório pronto',wa:'Enviar por WhatsApp',mail:'Enviar por email',shareh:'O telemóvel abre a lista de apps. Escolha WhatsApp ou Gmail e depois o proprietário.',sep:'Enviar fotos soltas com o texto',dl:'Guardar PDF',done:'Visita concluída',edit:'Alterar',need:'Marque pelo menos um ponto, por exemplo "Está tudo bem".',needName:'Preencha primeiro o seu nome.',nophoto:'Faltam fotos de: ',cant:'Este browser não consegue partilhar ficheiros. O PDF foi guardado e o texto copiado: anexe-o no WhatsApp ou email.',saved:'Visita registada',nomic:'O microfone não funciona aqui. Use o microfone do teclado.',hist:'Visitas anteriores',again:'Enviar de novo',owner:'Proprietário',place:'Nome da casa',greet:'Primeiro nome (saudação)',rl:'Língua do relatório',save:'Guardar',del:'Remover casa',sure:'Toque outra vez para remover',imported:'Casas carregadas',draft:'Visita por terminar',disc:'Apagar rascunho',max:'Máximo 20 fotos.',badimg:'Não foi possível abrir uma foto.',local:'As datas contam só as visitas feitas neste telemóvel.'},
en:{houses:'Homes',search:'Search home',none:'No homes yet. Open the setup link you received, or add a home.',add:'Add home',team:'Pass homes to a colleague',copied:'Link copied. Send it only to colleagues: it holds owner names.',never:'No visit yet',due:'Visit by',late:'Late',you:'Your name',youh:'Shown on the report',back:'Back',checks:'What did you check?',allok:'Everything is fine',ok:'OK',att:'Attention',what:'What is wrong?',photos:'Photos',take:'Take',choose:'Choose',note:'Notes',noteh:'Speak or type in {l}: the owner reads your words exactly as they are.',talk:'Speak',stop:'Stop',make:'Make report',ready:'Report ready',wa:'Send by WhatsApp',mail:'Send by email',shareh:'Your phone opens its list of apps. Choose WhatsApp or Gmail, then the owner.',sep:'Send loose photos with the text',dl:'Save PDF',done:'Visit finished',edit:'Change',need:'Mark at least one point, for example "Everything is fine".',needName:'Fill in your name first.',nophoto:'No photos yet of: ',cant:'This browser cannot share files. The PDF was saved and the text copied: attach it in WhatsApp or email.',saved:'Visit recorded',nomic:'The microphone does not work here. Use the one on your keyboard.',hist:'Earlier visits',again:'Send again',owner:'Owner',place:'Name of the home',greet:'First name (greeting)',rl:'Report language',save:'Save',del:'Remove home',sure:'Tap again to remove',imported:'Homes loaded',draft:'Unfinished visit',disc:'Delete draft',max:'20 photos at most.',badimg:'One photo could not be opened.',local:'Dates only count visits made on this phone.'}};
const LN={pt:{en:'inglês',nl:'neerlandês',pt:'português'},en:{en:'English',nl:'Dutch',pt:'Portuguese'}};
const ITEMS={inside:{en:'Inside the house',nl:'Binnen in huis',pt:'Interior da casa'},doors:{en:'Doors, windows and locks',nl:'Deuren, ramen en sloten',pt:'Portas, janelas e fechaduras'},water:{en:'Water and leaks',nl:'Water en lekkages',pt:'Água e fugas'},power:{en:'Electricity',nl:'Elektriciteit',pt:'Eletricidade'},roof:{en:'Roof and outside walls',nl:'Dak en buitenmuren',pt:'Telhado e paredes exteriores'},garden:{en:'Patio and garden',nl:'Patio en tuin',pt:'Pátio e jardim'},land:{en:'Surrounding land',nl:'Omliggende grond',pt:'Terreno à volta'},pool:{en:'Pool',nl:'Zwembad',pt:'Piscina'}};
const GROUPS={house:{en:'House',nl:'Huis',pt:'Casa'},patio:{en:'Patio',nl:'Patio',pt:'Pátio'},land:{en:'Surrounding land',nl:'Omliggende grond',pt:'Terreno'},pool:{en:'Pool',nl:'Zwembad',pt:'Piscina'},issue:{en:'Points of attention',nl:'Aandachtspunten',pt:'Pontos de atenção'}};
const R={
en:{title:'Property visit report',by:'Visited by',ok:'OK',att:'Needs attention',notes:'Notes',photos:'Pictures',hi:n=>n?`Hello ${n},`:'Hello,',v:(p,d)=>`We visited ${p} on ${d}.`,fine:'Everything we checked is in order.',iss1:'This point needs attention:',iss:'These points need attention:',end:'The report with pictures is attached.',endp:'The pictures are attached.',endn:'The report is attached.',bye:'Kind regards,',loc:'en-GB'},
nl:{title:'Rapport woningbezoek',by:'Bezocht door',ok:'OK',att:'Aandacht nodig',notes:'Opmerkingen',photos:"Foto's",hi:n=>n?`Hallo ${n},`:'Hallo,',v:(p,d)=>`We hebben ${p} bezocht op ${d}.`,fine:'Alles wat we hebben nagekeken is in orde.',iss1:'Dit punt heeft aandacht nodig:',iss:'Deze punten hebben aandacht nodig:',end:"Het rapport met foto's zit in de bijlage.",endp:"De foto's zitten erbij.",endn:'Het rapport zit in de bijlage.',bye:'Met vriendelijke groet,',loc:'nl-NL'},
pt:{title:'Relatório de visita',by:'Visitado por',ok:'OK',att:'Requer atenção',notes:'Notas',photos:'Fotografias',hi:n=>n?`Olá ${n},`:'Olá,',v:(p,d)=>`Visitámos ${p} em ${d}.`,fine:'Tudo o que verificámos está em ordem.',iss1:'Este ponto requer atenção:',iss:'Estes pontos requerem atenção:',end:'O relatório com fotografias segue em anexo.',endp:'As fotografias seguem em anexo.',endn:'O relatório segue em anexo.',bye:'Com os melhores cumprimentos,',loc:'pt-PT'}};
const EVERY=10; // working days between visits

const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('pv.'+k))??d}catch{return d}};
const put=(k,v)=>{try{localStorage.setItem('pv.'+k,JSON.stringify(v))}catch{}};
let ui=get('ui','pt'),me=get('me',''),houses=get('houses',[]),visits=[],draft=null,rep=null,view='list',cur=null,q='',rec=null,tt;
const t=k=>T[ui][k];
const toast=m=>{$('#toast').textContent=m;clearTimeout(tt);tt=setTimeout(()=>$('#toast').textContent='',5000)};

// phone storage: draft and past reports survive when Android closes the browser for the camera
const dbp=new Promise((ok,no)=>{const r=indexedDB.open('proluna-visits',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const kv=async(m,...a)=>{try{const s=(await dbp).transaction('kv',m==='get'?'readonly':'readwrite').objectStore('kv')[m](...a);return await new Promise((ok,no)=>{s.onsuccess=()=>ok(s.result);s.onerror=()=>no(s.error)})}catch(e){console.warn(e)}};
const saveDraft=()=>kv('put',draft,'draft');

// working days, with Portuguese national holidays
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const day=s=>new Date(...s.split('-').map((n,i)=>i==1?n-1:+n));
const hol=y=>{const a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114,E=new Date(y,(n/31|0)-1,n%31+1),o=x=>iso(new Date(E.getFullYear(),E.getMonth(),E.getDate()+x));return new Set(['01-01','04-25','05-01','06-10','08-15','10-05','11-01','12-01','12-08','12-25'].map(x=>y+'-'+x).concat(o(-2),o(60)))};
const addWork=(s,n)=>{const d=day(s);while(n){d.setDate(d.getDate()+1);if(d.getDay()%6&&!hol(d.getFullYear()).has(iso(d)))n--}return iso(d)};
const short=s=>day(s).toLocaleDateString(ui=='pt'?'pt-PT':'en-GB',{day:'numeric',month:'short'});
const last=h=>visits.filter(v=>v.house===h.id).sort((a,b)=>b.at-a.at)[0];
const H=id=>houses.find(h=>h.id===id);

function list(){
 const today=iso(new Date());
 const L=houses.map(h=>{const v=last(h);return{h,d:v?addWork(v.date,EVERY):''}}).sort((a,b)=>a.d.localeCompare(b.d)||a.h.place.localeCompare(b.h.place));
 app.innerHTML=`<h1>${t('houses')}</h1>
 ${draft&&H(draft.house)?`<section><h2>${t('draft')}</h2><p>${esc(H(draft.house).place)}</p><div class="row"><button class="big g" data-a="resume">${t('edit')}</button><button data-a="discard">${t('disc')}</button></div></section>`:''}
 <label>${t('you')}<input id="me" value="${esc(me)}" autocomplete="name"></label>
 ${houses.length>5?`<input id="q" type="search" placeholder="${t('search')}" aria-label="${t('search')}" value="${esc(q)}">`:''}
 <div id="hl" style="display:grid;gap:8px">${L.map(({h,d})=>`<button class="house" data-a="open" data-id="${esc(h.id)}" data-s="${esc((h.place+' '+h.owner).toLowerCase())}"><span><b>${esc(h.place)}</b><span class="m">${esc(h.owner)}</span></span><span class="due ${!d?'':d<today?'late':'good'}">${!d?t('never'):d<today?t('late'):t('due')+' '+short(d)}</span></button>`).join('')||`<p class="m">${t('none')}</p>`}</div>
 ${houses.length?`<p class="m">${t('local')}</p>`:''}<button data-a="new">${t('add')}</button>${houses.length?`<button data-a="team">${t('team')}</button>`:''}`;filter()}
const filter=()=>document.querySelectorAll('#hl .house').forEach(b=>b.style.display=b.dataset.s.includes(q.toLowerCase())?'':'none');

function home(){
 const h=H(cur),V=visits.filter(v=>v.house===cur).sort((a,b)=>b.at-a.at);
 app.innerHTML=`<button data-a="list">${t('back')}</button><h1>${esc(h.place)}</h1><p class="m">${esc(h.owner)} · ${LN[ui][h.lang]}</p>
 <button class="big" data-a="start">${t('checks')}</button>
 ${V.length?`<section><h2>${t('hist')}</h2>${V.map(v=>`<div class="row"><span class="g">${short(v.date)}<br><span class="m">${esc(v.by)}</span></span><button data-a="again" data-id="${v.at}">${t('again')}</button></div>`).join('')}</section>`:''}
 <button data-a="edith">${t('edit')}</button>`}

function form(){
 const h=H(cur)||{place:'',owner:'',greet:'',lang:'en'};
 app.innerHTML=`<button data-a="${cur?'open':'list'}" data-id="${esc(cur||'')}">${t('back')}</button><h1>${cur?t('edit'):t('add')}</h1><section>
 <label>${t('place')}<input id="f-place" value="${esc(h.place)}"></label><label>${t('owner')}<input id="f-owner" value="${esc(h.owner)}"></label><label>${t('greet')}<input id="f-greet" value="${esc(h.greet)}"></label>
 <label>${t('rl')}<select id="f-lang">${['en','nl','pt'].map(l=>`<option value="${l}" ${l==h.lang?'selected':''}>${LN[ui][l]}</option>`).join('')}</select></label>
 <button class="big" data-a="saveh">${t('save')}</button>${cur?`<button data-a="delh">${t('del')}</button>`:''}</section>`}

function visit(){
 const h=H(draft.house);
 app.innerHTML=`<button data-a="list">${t('back')}</button><h1>${esc(h.place)}</h1>
 <section><h2>${t('checks')}</h2><button class="soft" data-a="allok">${t('allok')}</button>
 ${Object.entries(ITEMS).map(([k,l])=>{const s=draft.items[k];return`<div class="it"><div class="row"><span class="g">${l[ui]}</span><button class="y" data-a="st" data-k="${k}" data-v="ok" aria-pressed="${s==='ok'}">${t('ok')}</button><button class="n" data-a="st" data-k="${k}" data-v="att" aria-pressed="${s==='att'}">${t('att')}</button></div>${s==='att'?`<div class="row"><input class="g" id="i-${k}" data-w="${k}" placeholder="${t('what')}" aria-label="${t('what')}" value="${esc(draft.why[k])}"><button class="mic" data-a="mic" data-for="i-${k}" aria-pressed="false">${t('talk')}</button></div>`:''}</div>`}).join('')}</section>
 <section><h2>${t('photos')}</h2>${Object.entries(GROUPS).map(([g,l])=>`<div class="it"><div class="row"><span class="g">${l[ui]}</span><label class="pick">${t('take')}<input type="file" accept="image/*" capture="environment" data-g="${g}"></label><label class="pick">${t('choose')}<input type="file" accept="image/*" multiple data-g="${g}"></label></div><div class="ph">${draft.photos.filter(p=>p.g===g).map(p=>`<div><img src="${p.src}" alt="${l[ui]}"><button data-a="delp" data-id="${p.id}" aria-label="${t('disc')}">×</button></div>`).join('')}</div></div>`).join('')}</section>
 <section><h2>${t('note')}</h2><p class="m">${t('noteh').replace('{l}',LN[ui][h.lang])}</p><textarea id="note" aria-label="${t('note')}">${esc(draft.note)}</textarea><button class="mic" data-a="mic" data-for="note" aria-pressed="false">${t('talk')}</button></section>
 <button class="big" data-a="make">${t('make')}</button>`}

function result(){
 const miss=['house','patio','land'].filter(g=>!rep.groups.includes(g));
 app.innerHTML=`<button data-a="${rep.old?'open':'resume'}" data-id="${esc(rep.house)}">${rep.old?t('back'):t('edit')}</button><h1>${t('ready')}</h1>
 ${!rep.old&&miss.length?`<p class="warn">${t('nophoto')}${miss.map(g=>GROUPS[g][ui]).join(', ')}</p>`:''}
 <p class="msg">${esc(rep.text)}</p>
 <button class="big wa" data-a="share">${t('wa')}</button><button class="big" data-a="share">${t('mail')}</button><p class="m">${t('shareh')}</p>
 ${rep.photos?.length?`<button data-a="loose">${t('sep')}</button>`:''}<button data-a="dl">${t('dl')}</button>
 ${rep.old?'':`<button class="soft" data-a="done">${t('done')}</button>`}`}

const go=(v,id)=>{stopMic();view=v;if(id!==undefined)cur=id;draw();scrollTo(0,0)};
const draw=()=>{$('#lang').textContent=ui=='pt'?'English':'Português';document.documentElement.lang=ui;({list,home,form,visit,result})[view]()};

async function addPhotos(files,g){
 for(const f of files){
  if(draft.photos.length>=20){toast(t('max'));break}
  try{const u=URL.createObjectURL(f),i=new Image();i.src=u;await i.decode();const s=Math.min(1,1400/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*s);c.height=Math.round(i.naturalHeight*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);
   draft.photos.push({id:Date.now()+'-'+Math.random().toString(36).slice(2,7),g,w:c.width,h:c.height,src:c.toDataURL('image/jpeg',.78)})}catch{toast(t('badimg'))}}
 await saveDraft();const y=scrollY;draw();scrollTo(0,y)}

const longDate=(s,l)=>day(s).toLocaleDateString(R[l].loc,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
function text(d,h,loose){const r=R[h.lang],bad=Object.keys(ITEMS).filter(k=>d.items[k]==='att');
 return[r.hi(h.greet),'',r.v(h.place,longDate(d.date,h.lang))+' '+(bad.length>1?r.iss:bad.length?r.iss1:r.fine),...bad.map(k=>'- '+ITEMS[k][h.lang]+(d.why[k]?.trim()?': '+d.why[k].trim():'')),...(d.note.trim()?['',d.note.trim()]:[]),'',loose?r.endp:d.photos.length?r.end:r.endn,'',r.bye,me,'Proluna Properties'].join('\n')}

function pdf(d,h){
 const r=R[h.lang],D=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true}),W=210,M=18,X=W-M;let y=0;
 const s=x=>String(x).replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/…/g,'...').replace(/[^\n\x20-\x7e\xa0-\xff]/g,'');
 const room=n=>{if(y+n>280){D.addPage();y=20}};
 const put=(x,size,o={})=>{D.setFont('helvetica',o.b?'bold':'normal');D.setFontSize(size);D.setTextColor(...(o.c||[29,29,31]));for(const l of D.splitTextToSize(s(x),o.w||X-M)){room(size*.45);D.text(l,o.x||M,y);y+=size*.45}};
 D.setFillColor(31,78,95);D.rect(0,0,W,34,'F');D.setTextColor(255);D.setFont('helvetica','bold');D.setFontSize(20);D.text('Proluna',M,16);D.setFont('helvetica','normal');D.setFontSize(12);D.text(s(r.title),M,25);
 y=48;put(h.place,20,{b:1});y+=1;put(longDate(d.date,h.lang),12);put(`${r.by} ${me}`,12,{c:[95,95,102]});y+=6;
 for(const k in ITEMS){const v=d.items[k];if(!v)continue;const c=v==='ok'?[37,107,77]:[165,56,47];room(18);D.setDrawColor(222);D.line(M,y-5,X,y-5);D.setFont('helvetica','bold');D.setFontSize(11);D.setTextColor(...c);D.text(s(v==='ok'?r.ok:r.att),X,y+.5,{align:'right'});put(ITEMS[k][h.lang],12,{w:115});if(v==='att'&&d.why[k]?.trim())put(d.why[k].trim(),11,{w:150,c:[95,95,102]});y+=4}
 if(d.note.trim()){y+=5;room(16);put(r.notes,14,{b:1});y+=2;put(d.note.trim(),12)}
 if(d.photos.length){const w=(X-M-6)/2,box=62;for(const g in GROUPS){const P=d.photos.filter(p=>p.g===g);if(!P.length)continue;y+=8;room(box+14);put(GROUPS[g][h.lang],14,{b:1});y-=1;
  P.forEach((p,i)=>{if(i%2===0){if(i)y+=box+5;room(box)}const f=Math.min(w/p.w,box/p.h),a=p.w*f,b=p.h*f;D.addImage(p.src,'JPEG',M+(i%2)*(w+6),y,a,b,p.id,'FAST')});y+=box+3}}
 const n=D.getNumberOfPages();for(let i=1;i<=n;i++){D.setPage(i);D.setFont('helvetica','normal');D.setFontSize(9);D.setTextColor(95);D.text('Proluna Properties Lda  |  Rua Primeiro de Maio 32, 8800-360 Tavira',M,290);D.text(`${i}/${n}`,X,290,{align:'right'})}
 return D.output('blob')}

const fname=(h,d)=>`Proluna ${h.place} ${d}`.normalize('NFD').replace(/[^\w .-]/g,'').replace(/\s+/g,' ')+'.pdf';
const file=()=>new File([rep.blob],rep.name,{type:'application/pdf'});
const save=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(rep.blob);a.download=rep.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)};
async function share(files,txt){
 const data={files,text:txt,title:rep.name.replace('.pdf','')};
 if(navigator.canShare?.(data)){try{await navigator.share(data)}catch(e){if(e.name!=='AbortError')fallback(txt)}}else fallback(txt)}
const fallback=x=>{navigator.clipboard?.writeText(x).catch(()=>{});save();toast(t('cant'))};
const toFile=(p,i)=>{const b=atob(p.src.split(',')[1]),u=new Uint8Array(b.length);for(let j=0;j<b.length;j++)u[j]=b.charCodeAt(j);return new File([u],`photo-${i+1}.jpg`,{type:'image/jpeg'})};

function stopMic(){if(rec){const r=rec;rec=null;r.stop()}}
function mic(btn){
 if(rec){stopMic();return}
 const S=window.SpeechRecognition||window.webkitSpeechRecognition;if(!S){toast(t('nomic'));return}
 const el=document.getElementById(btn.dataset.for),base=el.value.trim(),r=new S();r.lang={en:'en-GB',nl:'nl-NL',pt:'pt-PT'}[H(draft.house).lang];r.interimResults=true;
 r.onresult=e=>{el.value=[base,[...e.results].map(x=>x[0].transcript).join('')].filter(Boolean).join(' ');el.dispatchEvent(new Event('input',{bubbles:true}))};
 r.onerror=e=>{if(!['no-speech','aborted'].includes(e.error))toast(t('nomic'))};
 r.onend=()=>{if(rec===r)rec=null;btn.textContent=t('talk');btn.setAttribute('aria-pressed','false')};
 rec=r;btn.textContent=t('stop');btn.setAttribute('aria-pressed','true');try{r.start()}catch{rec=null}}

const setupLink=()=>location.origin+location.pathname+'#s='+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(houses.map(h=>[h.id,h.place,h.owner,h.greet,h.lang,h.pool===false?0:1]))))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const A={
 team:async()=>{const url=setupLink();try{if(navigator.share)await navigator.share({title:'Proluna visits',url});else{await navigator.clipboard.writeText(url);toast(t('copied'))}}catch{}},
 list:()=>go('list'),new:()=>go('form',null),open:b=>go('home',b.dataset.id),edith:()=>go('form'),
 resume:()=>go('visit',draft.house),
 discard:()=>{draft=null;kv('delete','draft');draw()},
 start:()=>{if(!draft||draft.house!==cur){draft={house:cur,date:iso(new Date()),items:{},why:{},note:'',photos:[]};saveDraft()}go('visit')},
 saveh:()=>{const v=i=>$('#f-'+i).value.trim();if(!v('place')){$('#f-place').focus();return}const h={...H(cur),id:cur||'h'+Date.now(),place:v('place'),owner:v('owner'),greet:v('greet'),lang:v('lang')};houses=houses.filter(x=>x.id!==h.id).concat(h);put('houses',houses);go('home',h.id)},
 delh:b=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent=t('sure');return}houses=houses.filter(h=>h.id!==cur);put('houses',houses);if(draft?.house===cur)A.discard();go('list')},
 allok:()=>{for(const k in ITEMS)if(draft.items[k]!=='att'&&!(k==='pool'&&H(draft.house).pool===false))draft.items[k]='ok';saveDraft();draw()},
 st:b=>{const{k,v}=b.dataset;if(draft.items[k]===v)delete draft.items[k];else draft.items[k]=v;stopMic();saveDraft();draw();if(draft.items[k]==='att')$('#i-'+k).focus({preventScroll:true})},
 mic,delp:b=>{draft.photos=draft.photos.filter(p=>p.id!==b.dataset.id);saveDraft();const y=scrollY;draw();scrollTo(0,y)},
 make:()=>{if(!Object.keys(draft.items).length){toast(t('need'));return}if(!me){toast(t('needName'));go('list');$('#me').focus();return}
  const h=H(draft.house);rep={house:h.id,blob:pdf(draft,h),name:fname(h,draft.date),text:text(draft,h),loose:text(draft,h,true),photos:draft.photos.map(toFile),groups:[...new Set(draft.photos.map(p=>p.g))]};go('result')},
 share:()=>share([file()],rep.text),loose:()=>share(rep.photos.slice(0,10),rep.loose),dl:save,
 done:async()=>{visits.push({at:Date.now(),house:rep.house,date:draft.date,by:me,blob:rep.blob,name:rep.name,text:rep.text});visits=visits.slice(-150);await kv('put',visits,'visits');draft=null;await kv('delete','draft');toast(t('saved'));go('list')},
 again:b=>{const v=visits.find(x=>x.at==b.dataset.id);rep={...v,old:true,groups:[]};go('result')}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b)});
$('#lang').onclick=()=>{stopMic();ui=ui=='pt'?'en':'pt';put('ui',ui);draw()};
document.addEventListener('input',e=>{const x=e.target;if(x.id==='me'){me=x.value.trim();put('me',me)}else if(x.id==='q'){q=x.value;filter()}else if(x.id==='note'){draft.note=x.value;saveDraft()}else if(x.dataset.w){draft.why[x.dataset.w]=x.value;saveDraft()}});
document.addEventListener('change',e=>{if(e.target.dataset.g){stopMic();addPhotos([...e.target.files],e.target.dataset.g)}});

// setup link: the part after # never leaves the phone
function setup(){const m=location.hash.match(/^#s=([\w-]+)$/);if(!m)return;
 try{const a=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
  const add=a.map(([id,place,owner,greet,lang,pool])=>({pool:!!pool,id:String(id),place:String(place),owner:String(owner),greet:String(greet),lang:R[lang]?lang:'en'}));
  houses=houses.filter(h=>!add.some(x=>x.id===h.id)).concat(add);put('houses',houses);toast(t('imported')+': '+add.length)}catch{}
 history.replaceState(null,'',location.pathname)}
addEventListener('hashchange',()=>{setup();go('list')});
(async()=>{setup();draw();visits=await kv('get','visits')||[];draft=await kv('get','draft')||null;if(draft&&!H(draft.house))draft=null;navigator.storage?.persist?.();if(view==='list')draw()})();
