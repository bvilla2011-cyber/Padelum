// Sprachwerk · motor: datos del curso, progreso, voz y creación de ejercicios (sin pantalla)
const h=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const mez=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const saca=(a,n)=>mez(a).slice(0,n);
const ymd=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const masDias=(n,d=new Date())=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const sinPar=s=>s.replace(/\s*\([^)]*\)/g,'').trim();

/* ---------- curso ---------- */
const leeDlg=t=>t.split('\n').map(l=>{const [a,es]=l.split('='),i=a.indexOf(':');return{n:a.slice(0,i),de:a.slice(i+1),es}});
const leePre=t=>t.split('\n').map(l=>{const [p,o]=l.split('=');const x=o.split(o.includes(';')?';':',');return{p,a:x[0],o:x}});
// Diccionario de las listas de unidad; el orden real lo mandan los pasos (pasos.js)
const DIC={};CURSO.forEach(u=>u.w.split('\n').forEach(l=>{const [d,es]=l.split('='),[de,pl]=d.split('/');DIC[de]={pl,es}}));
const PLURAL=new Set(['die Eltern','die Geschwister','die Schmerzen','die Kinder','die Freunde','die Stühle','die Bücher']);
const pieza=(t,u,paso)=>{const [x,nota]=t.split('~').map(y=>y.trim()),k=x.indexOf('='),de=(k<0?x:x.slice(0,k)).trim(),d=DIC[de];if(k<0&&!d)throw Error('pieza sin traducción: '+de);
  const m=de.match(/^(der|die|das) ([A-ZÄÖÜ][^ ]*)$/);return{de,pl:k<0?d.pl:undefined,es:k<0?d.es:x.slice(k+1).trim(),nota,art:m&&m[1],nom:m&&m[2],u,paso,key:'p:'+de}};
/* Qué palabras sueltas quedan enseñadas con cada pieza. Los nombres propios no cuentan. */
const PROPIOS=new Set('anna lukas berlin wien weber braun karl mia diego sevilla pablo ruiz koch r u i z hamburg gartenstraße jonas laura ben tim nora max sofie clara münchen nürnberg eva omar köln ines paul lisa tom jan lea nico paula leipzig salzburg oh'.split(' '));
const trozos=t=>t.replace(/\([^)]*\)/g,' ').replace(/[’']/g,'').replace(/[.,;:!?¡¿"„“…\-–]/g,' ').toLowerCase().split(/\s+/).filter(x=>x&&!PROPIOS.has(x)&&!/^\d+$/.test(x));
// Desde la unidad 3 (ya se ha visto cómo se conjuga) un verbo regular enseña todas sus formas
const IRREG=/^(sein|haben|sprechen|essen|lesen|sehen|nehmen|helfen|treffen|vergessen|fahren|schlafen|tragen|können|müssen|wollen|dürfen|sollen|wissen|möchten|werden|gefallen|anfangen|einladen|fernsehen|abfahren|wehtun)$/,PREF=/^(auf|an|ein|ab|um|mit|fern)(?=(stehen|rufen|kaufen|kommen|steigen|bringen|ziehen|probieren|sehen|fangen|laden|fahren)$)/;
const ensena=p=>{const v=trozos(p.de);if(p.pl)v.push(...trozos(p.pl));if(p.u>=2&&/^[a-zäöü]+(en|ern|eln)$/.test(p.de)){const pr=p.de.match(PREF)?.[1]||'',b=p.de.slice(pr.length),r=b.replace(/e?n$/,''),e=/[td]$/.test(r)?'e':'';if(!/^(gern|sieben|gestern)$|^ge.*en$/.test(p.de)||/^(gehen|gefallen)$/.test(p.de)){v.push(r+'e',b,pr);if(!IRREG.test(p.de))v.push(r+e+(/[sßz]$/.test(r)?'t':'st'),r+e+'t')}}return v.filter(Boolean)};
CURSO.forEach((u,i)=>{u.i=i;u.P=PASOS[u.id].trim().split('\n').map((l,k)=>{const [w,...f]=l.split(' # ');return{w:w.split(';').map(t=>pieza(t.trim(),i,k)),s:f.map((x,j)=>{const c=x.indexOf('=');return{de:[x.slice(0,c).trim()],es:x.slice(c+1).trim(),key:`s:${u.id}:p${k}.${j}`,u:i,paso:k}}),d:[]}});
  u.W=u.P.flatMap(p=>p.w);
  u.S0=u.s.split('\n').map((l,j)=>{const [d,es]=l.split('=');return{de:d.split('|'),es,key:`s:${u.id}:${j}`,u:i}});
  u.D=u.d.split('\n').map((l,j)=>{const [f,o,es,...w]=l.split('=');const x=o.split(',');return{f,a:x[0],o:x,es,why:w.join('='),key:`d:${u.id}:${j}`,u:i}});
  u.L=leeDlg(u.l);u.Q=leePre(u.q)});
LECTURAS.forEach(l=>{l.L=leeDlg(l.l);l.Q=leePre(l.q);l.W=PASOLEC[l.id].split(';').map(t=>pieza(t.trim(),CURSO.length-1,99))});
// Coloca cada frase y cada hueco en el primer paso en que ya se conocen todas sus palabras
const TODO_=new Set(CURSO.flatMap(u=>u.W).flatMap(ensena)); // todo lo que el curso enseña en algún momento
const SOBRA=[],NOANTES={'d:ich:4':10};{const sab=new Set;CURSO.forEach(u=>{u.P.forEach(p=>p.s=p.s.filter(x=>!u.S0.some(y=>y.de[0]===x.de[0])));const pend=[...u.S0.map(x=>['s',x,x.de[0]]),...u.D.map(x=>['d',x,x.f.replace('___',x.a)])];
  u.P.forEach((p,k)=>{p.w.flatMap(ensena).forEach(x=>sab.add(x));p.s.forEach(x=>{const f=trozos(x.de[0]).filter(t=>!sab.has(t));if(f.length)SOBRA.push([u.id,k+1,x.de[0],f.join(' ')])});
    for(const q of [...pend])if(k>=(NOANTES[q[1].key]||0)&&trozos(q[2]).every(t=>sab.has(t))&&(q[0]==='s'||k===u.P.length-1||q[1].o.filter(x=>trozos(x).every(t=>sab.has(t)||!TODO_.has(t))).length>1)){q[1].paso=k;p[q[0]].push(q[1]);pend.splice(pend.indexOf(q),1)}});
  pend.forEach(q=>SOBRA.push([u.id,'-',q[2],trozos(q[2]).filter(t=>!sab.has(t)).join(' ')]));
  u.L.forEach(l=>{const f=trozos(l.de).filter(t=>!sab.has(t));if(f.length)SOBRA.push([u.id,'diálogo',l.de,f.join(' ')])});u.S=u.P.flatMap(p=>p.s)});
  LECTURAS.forEach(l=>{l.W.flatMap(ensena).forEach(x=>sab.add(x));l.L.forEach(x=>{const f=trozos(x.de).filter(t=>!sab.has(t));if(f.length)SOBRA.push([l.id,'lectura',x.de,f.join(' ')])})})}
const PAL=CURSO.flatMap(u=>u.W),FRA=CURSO.flatMap(u=>u.S),HUE=CURSO.flatMap(u=>u.D);
const POR=Object.fromEntries([...PAL,...FRA,...HUE].map(x=>[x.key,x]));

// Lecciones de cada unidad: primero los pasos, de uno en uno; después gramática, oído, diálogo y control
CURSO.forEach(u=>{u.N=[...u.P.map((p,k)=>['p'+k,p.w.map(w=>w.de).join(', '),'lesson']),['c','Gramática','grammar'],['e','Oído y voz','speak'],['f','Diálogo: '+u.lt,'dialog'],['g','Control de la unidad','review']]});
const FINAL=[...LECTURAS.map(l=>[l.id,'Lectura: '+l.t,'dialog']),['examen','Simulacro A1','review']];
const TIPOS={lesson:['Lección del curso','Sigue por donde ibas'],review:['Repaso','Lo que toca refrescar y tus fallos'],listen:['Oído','Escuchar y entender'],speak:['Hablar','Repetir en voz alta'],grammar:['Gramática','Huecos con explicación'],dialog:['Diálogo','Una escena con preguntas'],write:['Escribir','De español a alemán'],pairs:['Parejas','Vocabulario a toda velocidad'],chat:['Conversación','Charla con Ümo, con correcciones']};

/* ---------- progreso ---------- */
const nuevoS=(ep=1)=>({v:1,epoch:ep,updated:0,perfil:null,rutinas:[],hecho:{},rep:{},dias:{},ini:0,voz:'auto',son:true,vol:2,amb:false,mejor:0});
let S=nuevoS();
const LLAVE='sprachwerk1';
try{const x=JSON.parse(localStorage.getItem(LLAVE));if(x&&x.v===1)S={...nuevoS(),...x}}catch(e){}
function mezcla(a,b){
  if(!b||b.v!==1)return a;if(a.epoch!==b.epoch)return a.epoch>b.epoch?a:b;
  const [n,o]=a.updated>=b.updated?[a,b]:[b,a],r=JSON.parse(JSON.stringify(n));
  if(!r.perfil)r.perfil=o.perfil;if(!r.rutinas.length)r.rutinas=o.rutinas||[];
  for(const k in o.hecho||{})if(!r.hecho[k]||r.hecho[k].n<o.hecho[k].n)r.hecho[k]=o.hecho[k];
  for(const k in o.rep||{})if(!r.rep[k]||r.rep[k][2]<o.rep[k][2])r.rep[k]=o.rep[k];
  for(const k in o.dias||{}){const x=r.dias[k],y=o.dias[k];r.dias[k]=!x?y:{...(x.p>=y.p?x:y),t:{...y.t,...x.t}}}
  r.ini=Math.max(r.ini||0,o.ini||0);r.mejor=Math.max(r.mejor||0,o.mejor||0);return r}
let nubeU=0;let nube=null,nubeT=0,nubeOcupada=false,nubeEstado='buscando';
function guarda(){S.updated=Date.now();try{localStorage.setItem(LLAVE,JSON.stringify(S))}catch(e){}clearTimeout(nubeT);nubeT=setTimeout(sube,1500)}
async function sube(){if(!nube)return;if(nubeOcupada){clearTimeout(nubeT);nubeT=setTimeout(sube,1500);return}
  nubeOcupada=true;try{const z=await nube.get();if(z.exists&&!z.metadata?.fromCache){const d=JSON.parse(JSON.stringify(z.data()));if(d.updated!==nubeU)S={...nuevoS(),...mezcla(S,d)}}
    const c=JSON.parse(JSON.stringify(S));await nube.set(c);nubeU=c.updated;nubeEstado='si';try{localStorage.setItem(LLAVE,JSON.stringify(S))}catch(e){}}catch(e){nubeEstado='error'}nubeOcupada=false}
async function conecta(listo){
  if(!window.claude?.use){nubeEstado='no';return listo()}
  try{const [db,us]=await Promise.all([claude.use('db'),claude.use('user')]);
    if(!db||!us){nubeEstado='no';return listo()}
    const id=await us.id();if(!id){nubeEstado='no';return listo()}
    const doc=db.doc(`data/users/${id}/progreso`);let s=await doc.get();
    for(let i=0;i<4&&s.metadata?.fromCache;i++){await new Promise(r=>setTimeout(r,1200));s=await doc.get()}
    if(s.metadata?.fromCache&&!s.exists){nubeEstado='error';return listo()}
    if(s.exists)S={...nuevoS(),...mezcla(S,JSON.parse(JSON.stringify(s.data())))};migra();
    nube=doc;nubeEstado='si';try{localStorage.setItem(LLAVE,JSON.stringify(S))}catch(e){}
    if(S.updated)sube();listo();
    // Si usas otro dispositivo, al volver aquí se juntan los avances
    document.addEventListener('visibilitychange',async()=>{if(document.hidden)return;try{const z=await doc.get();if(z.exists&&!z.metadata?.fromCache){const d=JSON.parse(JSON.stringify(z.data()));if(d.updated!==nubeU){S={...nuevoS(),...mezcla(S,d)};window.repinta?.()}}}catch(e){}});
  }catch(e){nubeEstado='error';listo()}}

const dia=(k=ymd())=>S.dias[k]||(S.dias[k]={p:0,ses:0,seg:0,ok:0,tot:0,t:{}});
const puntos=()=>Object.values(S.dias).reduce((a,d)=>a+d.p,0);
const rutDe=d=>S.rutinas.filter(r=>r.dias.includes(d.getDay()));
function racha(){let n=0;for(let i=0;i<1500;i++){const d=masDias(-i),k=ymd(d);if(S.dias[k]?.ses)n++;else if(i&&rutDe(d).length)break;if(S.perfil&&k<S.perfil.desde)break}return n}
// Repaso espaciado: cada acierto aleja el siguiente repaso, cada fallo lo devuelve a hoy
const SALTO=[0,1,2,4,8,16,35];
function anota(key,ok){if(!key||!POR[key])return;let r=S.rep[key];const pal=key[0]==='p';
  if(!r){if(!pal&&ok)return;r=S.rep[key]=[0,ymd(),0,0]}
  r[2]++;if(!ok)r[3]++;
  if(ok){if(r[1]<=ymd()||r[0]===0)r[0]=Math.min(6,r[0]+1);r[1]=ymd(masDias(SALTO[r[0]]))}else{r[0]=Math.max(0,r[0]-2);r[1]=ymd()}
  if(!pal&&r[0]>=4)r[1]='9999-12-31'}
const pendientes=()=>Object.keys(S.rep).filter(k=>visto(POR[k])&&S.rep[k][1]<=ymd()).sort((a,b)=>S.rep[a][0]-S.rep[b][0]);
const hechoU=u=>u.i<S.ini?u.N.length:u.N.filter(n=>S.hecho[u.id+'-'+n[0]]).length;
const cerrada=u=>hechoU(u)===u.N.length;
function sigue(){for(const u of CURSO.slice(S.ini))for(const n of u.N)if(!S.hecho[u.id+'-'+n[0]])return{u,n,id:u.id+'-'+n[0]};
  for(const n of FINAL)if(!S.hecho['fin-'+n[0]])return{u:null,n,id:'fin-'+n[0]};return null}
const hasta=()=>{const s=sigue();return s?.u?s.u.i:CURSO.length-1};
/* ---------- solo lo enseñado ---------- */
let PASOX=null,LIBRE=false; // paso que se está dando ahora; LIBRE: pruebas de nivel, donde vale todo
const pasoHecho=(u,k)=>u<S.ini||!!S.hecho[CURSO[u].id+'-p'+k];
const visto=x=>!!x&&(LIBRE||pasoHecho(x.u,x.paso)||!!PASOX&&PASOX.u===x.u&&PASOX.k===x.paso);
const vistas=()=>PAL.filter(visto),frases=()=>FRA.filter(visto),huecos=()=>HUE.filter(visto);
const ultimo=u=>pasoHecho(u,CURSO[u].P.length-1);
const abierto=id=>{if(S.hecho[id])return true;const u=CURSO.find(u=>u.id===id.split('-')[0]);return !!u&&u.i<S.ini||sigue()?.id===id};
// Avances de la versión anterior: si completaste todas las palabras de una unidad, sus pasos cuentan
function migra(){CURSO.forEach(u=>{if(['a','b','d'].every(n=>S.hecho[u.id+'-'+n])&&!S.hecho[u.id+'-p0'])u.P.forEach((p,k)=>S.hecho[u.id+'-p'+k]={n:1,b:80})})}
migra();

/* ---------- voz ---------- */
// Dos motores: la voz de Claude (la buena) y las del móvil.
// En iPhone, Claude dibuja su propio interruptor de sonido y arranca apagado: INT dice cómo está.
let TTS=null,turno=0,INT={hay:false,on:true},PEND=null;
const SNA={t:'',l:false,e:''}; // qué suena: texto, si va despacio y estado ('', 'carga', 'suena')
const pon_=(e,mio)=>{if(mio!==undefined&&mio!==turno)return;SNA.e=e;HABLA=e==='suena';window.marca?.()};
// Las voces «Eloquence» del iPhone suenan a robot antiguo: nunca se eligen solas
const MALAS=/eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|eloquence|espeak/i;
const vocesDe=()=>{try{return speechSynthesis.getVoices().filter(v=>/^de([-_]|$)/i.test(v.lang)).map(v=>({v,n:(MALAS.test(v.name)?-100:0)+(/premium|prémium/i.test(v.name+v.voiceURI)?40:0)+(/enhanced|mejorad|natural|neural|siri/i.test(v.name+v.voiceURI)?30:0)+(/google/i.test(v.name)?20:0)+(/de[-_]DE/i.test(v.lang)?5:0)})).sort((a,b)=>b.n-a.n)}catch(e){return[]}};
const vozDisp=()=>{const l=vocesDe(),u=String(S.voz).startsWith('disp:')?S.voz.slice(5):'';return(l.find(x=>x.v.voiceURI===u)||l[0])?.v||null};
if('speechSynthesis'in window){vocesDe();speechSynthesis.addEventListener?.('voiceschanged',()=>window.vocesListas?.())}
if(window.claude?.use)claude.use('tts').then(async t=>{TTS=t;if(!t)return;
  t.onState?.(e=>{if(SNA.motor!=='claude'||!SNA.t)return;if(e.state==='starting')pon_('carga');if(e.state==='speaking'){SNA.oido=true;pon_('suena')}});
  t.onSound?.(e=>{const antes=INT.on;INT={hay:!!e.drawn,on:!e.drawn||!!e.on};window.interruptor?.(!antes&&INT.on)});
  try{const d=await t.soundButton?.(document.getElementById('son'),{tone:'dark'});if(d&&!INT.hay){INT={hay:true,on:false};window.interruptor?.(false)}}catch(e){}
  window.vocesListas?.()}).catch(()=>{});
const conClaude=()=>!!TTS&&!String(S.voz).startsWith('disp');
const hayVoz=()=>!!(TTS||'speechSynthesis'in window);
const callado=()=>conClaude()&&INT.hay&&!INT.on;
let LOCU=null; // se guarda para que Safari no la descarte a medias
function porDisp(txt,rate,mio){return new Promise(res=>{if(!('speechSynthesis'in window))return res('no');
  try{const u=LOCU=new SpeechSynthesisUtterance(txt),v=vozDisp();u.lang=v?.lang||'de-DE';if(v)u.voice=v;u.rate=rate;let vivo=false;
    const fin=x=>{clearTimeout(a);clearTimeout(z);res(x)},a=setTimeout(()=>{if(!vivo){try{speechSynthesis.cancel()}catch(e){}fin('no')}},2500),z=setTimeout(()=>fin('ok'),4000+txt.length*220/rate);
    u.onstart=()=>{vivo=true;pon_('suena',mio)};u.onend=()=>fin('ok');u.onerror=e=>fin(/cancel|interrupt/.test(e.error||'')?'ok':'no');
    const ya=()=>mio===turno?speechSynthesis.speak(u):fin('ok');if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();setTimeout(ya,70)}else ya()}catch(e){res('no')}})}
// op: lento, voz (Claude), toque (lo ha pedido el dedo), motor ('claude' o 'disp' para las pruebas)
async function di(txt,op={}){
  txt=txt.replace(/\([^)]*\)/g,'').replace(/\s+/g,' ').trim();if(!txt)return;
  const mio=++turno;try{if(SNA.motor==='disp')speechSynthesis.cancel()}catch(e){}
  Object.assign(SNA,{t:txt,l:!!op.lento,oido:false,motor:op.motor||(conClaude()?'claude':'disp')});
  if(SNA.motor==='claude'&&INT.hay&&!INT.on){pon_('');SNA.t='';if(op.toque){PEND=[txt,op];window.pideSonido?.()}return}
  pon_('carga',mio);
  try{await diYa(txt,op,mio)}finally{if(mio===turno){pon_('');SNA.t='';window.marca?.()}}}
async function diYa(txt,{lento=false,voz}={},mio){
  if(SNA.motor==='claude'){
    try{const r=TTS.speak(txt,{language:'de',rate:lento?.7:1,...(voz?{voice:voz}:{})});r.catch(()=>{});
      await Promise.race([r,new Promise((_,no)=>setTimeout(()=>{if(!SNA.oido&&mio===turno)no({code:'tarda'})},9000))]);return}
    catch(e){if(mio!==turno)return;const c=e?.code;
      // si la persona la ha parado o apagado, no se insiste con otra voz
      if(c==='stopped'||c==='no_gesture'||c==='busy')return;
      if(c==='not_granted')return void window.avisa?.('La voz está apagada en los permisos de esta página.');
      if(c==='tarda')try{TTS.stop()}catch(_){}
      if(c==='rate_limited')window.avisa?.('La voz de Claude ha llegado a su límite por ahora. Uso la del móvil.');
      SNA.motor='disp'}}
  if(mio!==turno)return;
  if(await porDisp(txt,lento?.55:.92,mio)==='no'&&mio===turno)window.avisa?.('No he podido reproducir la voz. Cámbiala en Perfil, Voz.')}
function calla(){turno++;const era=SNA.motor;SNA.t='';pon_('');try{if(era==='claude')TTS?.stop?.()?.catch?.(()=>{})}catch(e){}try{if('speechSynthesis'in window&&(speechSynthesis.speaking||speechSynthesis.pending))speechSynthesis.cancel()}catch(e){}}

/* ---------- comparar respuestas ---------- */
const norm=s=>s.replace(/[’']/g,'').replace(/[.,;:!?¡¿"„“…\-–]/g,' ').replace(/\s+/g,' ').trim();
const min=s=>norm(s).toLowerCase();
const plie=s=>min(s).replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function lev(a,b){const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!==b[j-1]));p=t}}return d[b.length]}
// Devuelve {ok, nota}. Perdona una errata suelta, pero no artículos ni terminaciones.
function compara(x,alts){
  for(const a of alts){if(norm(x)===norm(a))return{ok:true};if(min(x)===min(a))return{ok:true,nota:/[A-ZÄÖÜ]/.test(a.slice(1))?'Los sustantivos se escriben con mayúscula.':''}}
  for(const a of alts)if(plie(x)===plie(a))return{ok:true,nota:'Se escribe: '+a};
  for(const a of alts){const p=min(x).split(' '),q=min(a).split(' ');if(p.length!==q.length)continue;const m=p.map((w,i)=>i).filter(i=>p[i]!==q[i]);
    if(m.length===1){const w=p[m[0]],v=q[m[0]];if(v.length>=5&&lev(w,v)===1&&w.slice(-2)===v.slice(-2))return{ok:true,nota:'Casi: se escribe '+a};
      if(/^(der|die|das)$/.test(v)&&/^(der|die|das)$/.test(w))return{ok:false,nota:'Ojo al artículo.'}}}
  const f=alts.find(a=>/^(der|die|das) /.test(a)&&plie(a.slice(4))===plie(x));if(f)return{ok:false,nota:'Falta el artículo. Apréndelo siempre junto a la palabra.'};
  return{ok:false}}
const UN=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'],DE=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
const num=n=>n<20?UN[n]:n<100?(n%10?(n%10===1?'ein':UN[n%10])+'und':'')+DE[n/10|0]:n<1000?(n<200?'':UN[n/100|0])+'hundert'+(n%100?num(n%100):''):String(n);
function comparaVoz(oido,meta){const a=plie(oido.replace(/\d+/g,m=>num(+m))).split(' '),b=norm(meta).split(' ');
  const res=b.map(w=>{const i=a.findIndex(x=>x===plie(w)||w.length>4&&lev(x,plie(w))<=1);if(i>=0)a.splice(i,1);return[w,i>=0]});
  return{res,pct:res.filter(r=>r[1]).length/res.length}}

/* ---------- ejercicios ---------- */
const sinRep=(a,k)=>{const v=new Set;return a.filter(x=>{const y=x[k];if(v.has(y))return false;v.add(y);return true})};
// Las opciones falsas también salen solo de lo ya visto
function otras(w,n,k){const f=x=>x.de!==w.de&&x.es!==w.es,v=vistas().filter(f),cer=v.filter(x=>x.u===w.u&&!!x.art===!!w.art),lej=v.filter(x=>!!x.art===!!w.art);
  return sinRep([...mez(cer),...mez(lej),...mez(v)],k).slice(0,n)}
// En los huecos no se ofrecen palabras que se enseñan más adelante (las formas inventadas sí valen como trampa)
const opHueco=d=>{if(LIBRE)return d.o;const s=new Set(vistas().flatMap(ensena)),o=d.o.filter(x=>x===d.a||trozos(x).every(t=>s.has(t)||!TODO_.has(t)));return o.length>1?o:d.o};
const E={
  nuevas:ws=>({k:'new',ws:ws.map(w=>w.key)}),
  de:w=>({k:'pick',t:'¿Qué significa?',big:w.de,say:w.de,o:mez([w.es,...otras(w,3,'es').map(x=>x.es)]),a:w.es,key:w.key}),
  es:w=>({k:'pick',t:'¿Cómo se dice?',big:w.es,o:mez([w.de,...otras(w,3,'de').map(x=>x.de)]),a:w.de,alem:1,fin:w.de,key:w.key}),
  oir:w=>({k:'pick',t:'¿Qué has oído?',oye:w.de,o:mez([w.de,...otras(w,3,'de').map(x=>x.de)]),a:w.de,mudo:1,key:w.key,voz:1,tras:w.es}),
  oirS:w=>({k:'pick',t:'Escucha: ¿qué significa?',oye:w.de,o:mez([w.es,...otras(w,3,'es').map(x=>x.es)]),a:w.es,key:w.key,voz:1,tras:w.de}),
  art:w=>({k:'art',t:'¿Der, die o das?',nom:w.nom,es:w.es,a:w.art,fin:w.de,key:w.key}),
  escW:w=>({k:'type',t:'Escríbelo en alemán',q:sinPar(w.es)===w.es?w.es:w.es,a:[w.de],fin:w.de,key:w.key}),
  dictW:w=>({k:'type',t:'Escribe lo que oyes',oye:w.de,a:[w.de],voz:1,key:w.key,tras:w.es}),
  pares:ws=>({k:'pairs',t:'Une las parejas',ps:sinRep(sinRep(ws,'es'),'de').slice(0,5).map(w=>[w.de,w.es,w.key])}),
  hueco:d=>({k:'gap',t:'Completa la frase',f:d.f,es:d.es,o:mez(opHueco(d)),a:d.a,why:d.why,fin:/^\d+: /.test(d.f)?d.a:d.f.replace('___',d.a).replace(/ {2,}/g,' '),key:d.key}),
  tejeDe:s=>fichas(s.es,s.de,'de',s),
  tejeEs:s=>fichas(s.de[0],[sinPar(s.es)],'es',s),
  oirT:s=>({...fichas('',s.de.slice(0,1),'de',s),t:'Ordena lo que oyes',oye:s.de[0],voz:1,tras:s.es}),
  esc:s=>({k:'type',t:'Escríbelo en alemán',q:s.es,a:s.de,fin:s.de[0],key:s.key}),
  dict:s=>({k:'type',t:'Escribe lo que oyes',oye:s.de[0],a:s.de,voz:1,key:s.key,tras:s.es}),
  habla:s=>({k:'speak',t:'Dilo en voz alta',de:Array.isArray(s.de)?s.de[0]:s.de,es:s.es,key:s.key,habla:1}),
  oirF:s=>({k:'pick',t:'Escucha: ¿qué significa?',oye:s.de[0],o:mez([s.es,...sinRep(mez(frases().filter(x=>x.es!==s.es)),'es').slice(0,2).map(x=>x.es)]),a:s.es,key:s.key,voz:1,tras:s.de[0]}),
  dlg:(o)=>({k:'dlg',t:o.t,de:o.de||'',L:o.L}),
  preg:(q,L)=>({k:'pick',t:'Sobre el diálogo',big:q.p,peq:1,o:mez(q.o),a:q.a,L})
};
// Palabras que llevan mayúscula de verdad (aparecen así dentro de una frase, no solo al principio)
const MAYUS=(()=>{const f=(l)=>{const v=new Set;for(const t of l)t.split(/[.!?¿¡]\s*/).forEach(o=>o.split(' ').slice(1).map(norm).forEach(w=>/^[A-ZÄÖÜÁÉÍÓÚ]/.test(w)&&v.add(w)));return v};
  const de=f(CURSO.flatMap(u=>[...u.S.flatMap(x=>x.de),...u.L.map(x=>x.de)])),es=f(CURSO.flatMap(u=>[...u.S.map(x=>x.es),...u.L.map(x=>x.es)]));
  PAL.forEach(w=>w.nom&&de.add(w.nom));['Anna','Lukas','Karl'].forEach(n=>{de.add(n);es.add(n)});es.delete('Me');return{de,es}})();
const caja=(w,l)=>MAYUS[l].has(w)?w:w[0].toLowerCase()+w.slice(1);
function fichas(q,a,lang,s){const limpia=t=>t.split(' ').map(norm).filter(Boolean).map(w=>caja(w,lang)),partes=limpia(a[0]),ya=new Set(partes.map(x=>x.toLowerCase()));
  const choca=ya.has('soy')?['me','llamo']:ya.has('llamo')?['soy','es']:[];
  const fr=LIBRE?CURSO[s.u].S:frases(),pz_=LIBRE?CURSO[s.u].W:vistas();
  const pool=[...new Set([...fr.slice(-40).flatMap(x=>limpia(lang==='de'?x.de[0]:sinPar(x.es))),...pz_.slice(-30).filter(x=>lang==='de').flatMap(x=>limpia(x.de))])].filter(x=>!ya.has(x.toLowerCase())&&!choca.includes(x.toLowerCase()));
  const nd=s.u===0&&s.paso<5?1:s.u<2?2:3;
  return{k:'tiles',t:lang==='de'?'Tradúcelo al alemán':'Tradúcelo al español',q,say:lang==='es'?q:'',a:lang==='de'?s.de:a,fin:a[0],lang,f:mez([...partes,...saca(pool,Math.min(nd,8-Math.min(6,partes.length)))]),key:s.key}}
const tercio=(a,n)=>{const z=Math.ceil(a.length/3);return a.slice(n*z,n*z+z)};
const tam=()=>({5:6,10:8,15:10,20:13}[S.perfil?.min]||8);

// Una lección: se enseñan dos piezas, se practican, dos más, y solo entonces se juntan en frases.
// Primero entender (alemán a español), después construir, al final escuchar y decir.
function lecPaso(u,k){PASOX={u:u.i,k};const p=u.P[k],w=p.w,ss=[...p.s].sort((a,b)=>a.de[0].length-b.de[0].length),r=[];
  const vj=mez(vistas().filter(x=>x.u!==u.i||x.paso!==k)).sort((a,b)=>(S.rep[a.key]?.[0]||0)-(S.rep[b.key]?.[0]||0)).slice(0,12),viejo=saca(vj,3),fv=saca(frases().filter(x=>x.u!==u.i||x.paso!==k).slice(-25),1)[0];
  for(let i=0;i<w.length;i+=2){const g=w.slice(i,i+2);r.push(E.nuevas(g));mez(g).forEach((x,j)=>r.push(j%2?E.oirS(x):E.de(x)))}
  const jn=[...w,...viejo].slice(0,5);if(jn.length>=4)r.push(E.pares(jn));
  if(ss[0])r.push(E.tejeEs(ss[0]));const no=w.filter(x=>x.art&&!PLURAL.has(x.de)),x=mez(w);
  r.push(E.es(x[0]),E.oir(x[1]||x[0]));if(no.length)r.push(E.art(uno_(no)));
  if(ss[1])r.push(E.tejeEs(ss[1]));if(ss[0])r.push(E.tejeDe(ss[0]));p.d.slice(0,3).forEach(d=>r.push(E.hueco(d)));
  if(ss[2])r.push(E.oirT(ss[2]));if(ss[1])r.push(E.tejeDe(ss[1]));ss.slice(3,5).forEach(s=>r.push(E.tejeDe(s)));
  if(viejo[0])r.push((S.rep[viejo[0].key]?.[0]||0)>=2?E.escW(viejo[0]):E.es(viejo[0]));if(fv)r.push(E.tejeDe(fv));
  r.push(E.habla(ss[ss.length-1]||w[0]));return r}
const uno_=a=>a[Math.random()*a.length|0];
// Ejercicios sueltos con lo visto, para cuando aún hay poco material
function relleno(n,oido){const v=vistas(),r=[];for(let i=0;i<n&&v.length;i++){const w=uno_(v),b=S.rep[w.key]?.[0]||0;r.push(oido?(i%2?E.oir(w):E.oirS(w)):b>=2&&i%3===2?E.escW(w):w.art&&!PLURAL.has(w.de)&&i%4===3?E.art(w):i%2?E.es(w):E.oirS(w))}return r}
const ENT={}; // los entrenadores se apuntan aquí desde entrena.js
function arma(kind,arg){PASOX=null;LIBRE=kind==='nivel'||kind==='salto'||arg==='fin-examen';const r=arma_(kind,arg);LIBRE=false;return r}
function arma_(kind,arg){
  const n=tam();if(ENT[kind])return ENT[kind](n,arg);
  if(kind==='nodo'){const [uid,nid]=arg.split('-');
    if(uid==='fin'){const l=LECTURAS.find(x=>x.id===nid);if(l){const g=[];for(let i=0;i<l.W.length;i+=3)g.push({k:'new',fijas:l.W.slice(i,i+3)});return[...g,E.dlg(l),...l.Q.map(q=>E.preg(q,l.L))]}
      const r=[];saca(LECTURAS,1).forEach(l=>r.push(E.dlg(l),...l.Q.slice(0,3).map(q=>E.preg(q,l.L))));
      saca(HUE,8).forEach(d=>r.push(E.hueco(d)));saca(FRA,5).forEach(s=>r.push(E.oirF(s)));saca(FRA,3).forEach(s=>r.push(E.dict(s)));saca(FRA,4).forEach(s=>r.push(E.tejeDe(s)));saca(FRA,3).forEach(s=>r.push(E.habla(s)));return r}
    const u=CURSO.find(x=>x.id===uid);if(nid[0]==='p')return lecPaso(u,+nid.slice(1));
    if(nid==='c')return[{k:'guia',u:u.i,t:u.gt},...mez(u.D).map(E.hueco),...saca(u.S,3).map(E.tejeDe)];
    if(nid==='e'){const s=mez(u.S);return[E.oirF(s[0]),E.habla(s[1]),E.oirT(s[2]),E.habla(s[3]),E.oirF(s[4]),E.dict(s[5]),E.habla(s[6]),E.oirT(s[7]),E.habla(s[8]),E.dictW(saca(u.W,1)[0])]}
    if(nid==='f')return[E.dlg({t:u.lt,L:u.L}),...u.Q.map(q=>E.preg(q,u.L)),...saca(u.L.filter(l=>l.de.split(' ').length<=9),3).map(l=>E.habla(l))];
    const w=mez(u.W);return[E.pares(w),...w.slice(5,7).map(E.es),...w.filter(x=>!x.de.includes(' ')||x.art).slice(0,2).map(E.escW),...w.filter(x=>x.art&&!PLURAL.has(x.de)).slice(-2).map(E.art),...saca(u.D,3).map(E.hueco),...mez(u.S).slice(0,4).map((s,i)=>[E.tejeDe,E.oirT,E.esc,E.dict][i](s))]}
  // Prueba para saltar a una unidad: mezcla de todo lo que va antes
  if(kind==='salto'){const t=CURSO.find(u=>u.id===arg).i,us=CURSO.slice(S.ini,t).filter(u=>!cerrada(u));const l=[];for(let i=0;l.length<12;i++){const u=us[i%us.length];l.push(i%2?E.tejeDe(uno_(u.S)):E.hueco(uno_(u.D)))}return sinRep(l.map(e=>({...e,id_:e.key})),'id_')}
  if(kind==='nivel')return CURSO.slice(0,16).flatMap(u=>[E.hueco(saca(u.D,1)[0]),E.tejeDe(saca(u.S,1)[0])].map(e=>({...e,niv:u.i})));
  const W=vistas(),F=frases(),D=huecos(),llena=(r,o)=>r.length>=6?r:[...r,...relleno(6-r.length,o)];
  if(kind==='lesson'){const s=sigue();return s?arma_('nodo',s.id):arma_('review')}
  if(kind==='review'){const f=pendientes().slice(0,n+2).map(k=>POR[k]);if(f.length<n)f.push(...saca(W.filter(w=>!f.includes(w)),n-f.length));
    const r=f.map((x,i)=>x.f?E.hueco(x):Array.isArray(x.de)?[E.tejeDe,E.tejeEs][i%2](x):((S.rep[x.key]?.[0]||0)>=3?[E.escW,E.oir,E.es]:x.art&&!PLURAL.has(x.de)?[E.es,E.art,E.oirS]:[E.de,E.es,E.oirS])[i%3](x));
    const p=f.filter(x=>x.nom!==undefined&&!x.f);if(p.length>=4)r.unshift(E.pares(p));return llena(r)}
  if(kind==='listen'){const s=saca(F,n);return llena(s.map((x,i)=>i%4===0?E.oirF(x):i%4===1?E.oirT(x):i%4===2?E.oir(uno_(W)):F.length>25?E.dict(x):E.oirT(x)),true)}
  if(kind==='speak'){const s=saca(F,n-1),w=saca(W,Math.max(2,6-s.length)).map(w=>E.habla({de:w.de,es:w.es,key:w.key}));return[...w,...s.map(E.habla)]}
  if(kind==='grammar'){const d=arg!=null&&arg!==''?CURSO[+arg].D.filter(visto):D,r=saca(d,n).map(E.hueco);return r.length>=6?r:[...r,...saca(F,6-r.length).map(E.tejeDe)]}
  if(kind==='dialog'){const l=CURSO.filter(u=>ultimo(u.i)),u=arg!=null&&arg!==''?CURSO[+arg]:uno_(l);if(!u)return llena(saca(F,6).map((x,i)=>i%2?E.oirF(x):E.tejeEs(x)),true);return[E.dlg({t:u.lt,L:u.L}),...u.Q.map(q=>E.preg(q,u.L)),...saca(u.L.filter(l=>l.de.split(' ').length<=9),2).map(E.habla)]}
  if(kind==='write'){const s=saca(F,Math.ceil(n/2)),w=saca(W,n-s.length);return mez([...s.map(x=>F.length>25?E.esc(x):E.tejeDe(x)),...w.map(E.escW)])}
  if(kind==='pairs'){const w=mez(W),r=[];for(let i=0;i<4;i++){const g=w.slice(i*5,i*5+5);r.push(E.pares(g.length>=4?g:saca(w,5)))}return r}
  return[]}

/* ---------- rutinas ---------- */
const DIAN=['D','L','M','X','J','V','S'],DIAL=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],ORD=[1,2,3,4,5,6,0];
function creaRutinas(foco,dias){
  const ds={3:[1,3,5],5:[1,2,3,4,5],7:[1,2,3,4,5,6,0]}[dias]||[1,2,3,4,5];
  const f=[...foco];const extra={hablar:['speak','chat'],oido:['listen','dialog'],gramatica:['grammar','write'],vocabulario:['pairs','write']};
  const pon=(base,lista)=>[...new Set([...base,...lista])].slice(0,5);
  const pref=f.flatMap(x=>extra[x]||[]);
  const A={n:'Avanzar',t:pon(['lesson','review'],[...f.map(x=>(extra[x]||[])[0]).filter(Boolean),'speak','listen','grammar'])};
  const B1={n:'Oído y voz',t:pon(['lesson','listen','speak','dialog'],[...(pref.includes('chat')?['chat']:[]),'review'])};
  const C1={n:'Afianzar',t:pon(['review','grammar'],[...(pref.includes('write')?['write']:[]),'pairs','dialog','write'])};
  const r=[A,B1,C1];r.forEach((x,i)=>{x.id='r'+Date.now()+i;x.dias=ds.filter((d,j)=>j%3===i)});return r}
const MODELOS=[['Avanzar',['lesson','lesson','review','grammar','speak']],['Oído y voz',['listen','speak','dialog','speak','chat']],['Repaso tranquilo',['review','pairs','dialog','listen','review']],['Gramática a fondo',['lesson','grammar','grammar','write','review']],['Antes de un viaje',['dialog','speak','listen','numbers','clock']],['Memoria pura',['articles','plurals','verbs','past','review']]];
function hoyT(){return rutDe(new Date()).flatMap(r=>r.t.map((k,i)=>({k,id:r.id+':'+i,r:r.n,ya:!!S.dias[ymd()]?.t?.[r.id+':'+i]})))}

const LOGROS=[['Primer golpe','Termina tu primera sesión',()=>Object.values(S.dias).some(d=>d.ses)],['Jornada completa','Haz todas las tareas de un día',()=>Object.values(S.dias).some(d=>d.full)],['Tres seguidos','Racha de 3 días',()=>racha()>=3],['Semana redonda','Racha de 7 días',()=>racha()>=7],['Mes de taller','Racha de 30 días',()=>racha()>=30],['Cincuenta piezas','Aprende 50 palabras',()=>sabidas()>=50],['Doscientas piezas','Aprende 200 palabras',()=>sabidas()>=200],['Caja entera','Aprende 400 palabras',()=>sabidas()>=400],['Sin una errata','Termina una sesión sin fallos',()=>Object.values(S.dias).some(d=>d.perf)],['Unidad cerrada','Completa una unidad',()=>CURSO.some(u=>u.i>=S.ini&&cerrada(u))],['Mitad del camino','Completa 8 unidades',()=>CURSO.filter(cerrada).length>=8],['A1 listo','Aprueba el simulacro final',()=>!!S.hecho['fin-examen']]];
const sabidas=()=>Object.keys(S.rep).filter(k=>k[0]==='p'&&S.rep[k][0]>=1).length;
