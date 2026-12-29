// Sprachwerk · lo que está vivo: sonidos de taller, chispas y Ümo

/* ---------- sonido ---------- */
// taller.wav junta todas las muestras; aquí va dónde empieza y cuánto dura cada una
const MU={"toque0":[0.0,0.0829],"toque1":[0.1229,0.0833],"toque2":[0.2462,0.0848],"ficha0":[0.371,0.1366],"ficha1":[0.5476,0.1281],"ficha2":[0.7157,0.1356],"acierto0":[0.8912,1.5562],"acierto1":[2.4874,1.5562],"acierto2":[4.0837,1.5743],"fallo0":[5.698,0.731],"fallo1":[6.469,0.789],"carraca":[7.298,0.3402],"arranque":[7.6781,1.1132],"fin":[8.8313,2.0961],"prensa":[10.9674,0.8861],"servo":[11.8935,0.6791],"aire":[12.6126,0.4368]};
const SON={c:null,b:null,g:null,am:null,amb:null,crudo:null,
  trae(){try{this.crudo=fetch('taller.wav').then(r=>r.arrayBuffer()).catch(()=>null)}catch(e){}},
  abre(){if(!this.c){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;this.c=new AC();this.g=this.c.createGain();this.g.connect(this.c.destination);
      this.crudo?.then(x=>x&&this.c.decodeAudioData(x.slice(0),b=>{this.b=b;this.pend&&performance.now()-this.pt<500&&this.toca(this.pend);this.pend=null},()=>{}))}
    if(this.c.state!=='running')this.c.resume?.().catch(()=>{});this.ambiente()},
  toca(k,v=1){if(!S.son||!this.c)return;if(!this.b){this.pend=k;this.pt=performance.now();return}
    const op=Object.keys(MU).filter(x=>x.replace(/\d$/,'')===k),m=MU[op[Math.random()*op.length|0]];if(!m)return;
    const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.b;s.playbackRate.value=.97+Math.random()*.06;g.gain.value=v*(S.vol===1?.4:1);s.connect(g).connect(this.g);s.start(0,m[0],m[1])},
  // Ruido de nave de fondo: solo si se activa en Perfil
  async ambiente(){if(!S.amb||!S.son){if(this.am){try{this.am.stop()}catch(e){}this.am=null}return}if(this.am||!this.c)return;this.am={stop(){}};
    try{if(!this.amb)this.amb=await new Promise(async(a,b)=>this.c.decodeAudioData(await(await fetch('ambiente.wav')).arrayBuffer(),a,b));if(!S.amb){this.am=null;return}
      const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.amb;s.loop=true;g.gain.setValueAtTime(0,this.c.currentTime);g.gain.linearRampToValueAtTime(.35,this.c.currentTime+2);s.connect(g).connect(this.g);s.start();this.am=s}catch(e){this.am=null}}};
SON.trae();
const suena=(k,v)=>{try{SON.toca(k,v)}catch(e){}};
addEventListener('pointerdown',()=>{try{SON.abre()}catch(e){}},{capture:true});addEventListener('keydown',()=>{try{SON.abre()}catch(e){}},{capture:true});
document.addEventListener('visibilitychange',()=>{try{document.hidden?SON.c?.suspend():SON.c?.resume()}catch(e){}});

const QUIETO=matchMedia('(prefers-reduced-motion:reduce)');
/* ---------- chispas ---------- */
const CHI={cv:null,l:[],on:false,
  salta(x,y,n=34,col=['#fff3cf','#ffcb57','#ff8d3c']){if(QUIETO.matches)return;if(!this.cv){this.cv=document.createElement('canvas');this.cv.className='chispas';document.body.append(this.cv)}
    const d=Math.min(2,devicePixelRatio||1);this.cv.width=innerWidth*d;this.cv.height=innerHeight*d;this.d=d;
    for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*2.6,v=180+Math.random()*420;this.l.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,m:.35+Math.random()*.6,c:col[i%col.length],w:1+Math.random()*1.8})}
    if(!this.on){this.on=true;this.u=performance.now();requestAnimationFrame(t=>this.f(t))}},
  f(t){const dt=Math.min(.04,(t-this.u)/1000);this.u=t;const g=this.cv.getContext('2d');g.setTransform(this.d,0,0,this.d,0,0);g.clearRect(0,0,innerWidth,innerHeight);g.lineCap='round';
    this.l=this.l.filter(p=>(p.t+=dt)<p.m);for(const p of this.l){p.vy+=980*dt;p.vx*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=1-p.t/p.m;g.strokeStyle=p.c;g.lineWidth=p.w;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.026,p.y-p.vy*.026);g.stroke()}
    if(this.l.length)requestAnimationFrame(x=>this.f(x));else{g.clearRect(0,0,innerWidth,innerHeight);this.on=false}}};
const chispas=(el,n,c)=>{const r=el?.getBoundingClientRect?.();if(r)CHI.salta(r.left+r.width/2,r.top+r.height*.4,n,c)};

/* ---------- Ümo ---------- */
// Dibujo por piezas: cada una se mueve con muelles, así ningún gesto se repite igual.
const brazo=(l)=>{const x=l==='i'?138:262;return `<g data-p="b${l}" transform="translate(${x} 318)"><g data-p="b${l}1"><path d="M0 0V42" stroke="url(#gg)" stroke-width="16.010" stroke-linecap="round"/><path d="M0 0l.010 42" stroke="#737988" stroke-width="16" stroke-linecap="round"/><path d="M-4 2v36" stroke="#fff" stroke-width="2.500" opacity=".28" stroke-linecap="round"/><g transform="translate(0 44)" data-p="b${l}2"><path d="M0 0l.010 30" stroke="#666b7a" stroke-width="14" stroke-linecap="round"/><g transform="translate(0 46)"><path d="M${l==='i'?13:-13}-8q${l==='i'?13:-13}-1 ${l==='i'?11:-11} 13q${l==='i'?-3:3} 7 ${l==='i'?-11:11} 3z" fill="#d9d5cd"/><rect x="-18" y="-22" width="36" height="46" rx="17" fill="url(#gi)"/><rect x="-18" y="-13" width="36" height="7" fill="url(#gr)"/><path d="M-6 12v9M5 12v9" stroke="#a7a298" stroke-width="2" stroke-linecap="round"/></g></g><circle cy="43" r="8.500" fill="url(#rg)"/><circle cy="43" r="3" fill="#2b2e38"/></g><circle r="12" fill="url(#gb)"/><circle r="4" fill="#12267a"/></g>`};
const tornillo=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><circle r="4" fill="#12267a"/><circle r="3" fill="#8fabff"/><path d="M-2 0h4" stroke="#12267a" stroke-width="1.2"/></g>`;
const umo=(m='bien')=>`<svg class="umo" data-m="${m}" viewBox="30 14 340 476" aria-hidden="true"><ellipse data-p="sombra" cx="200" cy="475" rx="104" ry="13" fill="url(#ls)"/><g data-p="raiz">
<path data-p="pi" stroke="#666b7a" stroke-width="19" stroke-linecap="round" fill="none" d="M170 398L168 446"/><path data-p="pd" stroke="#666b7a" stroke-width="19" stroke-linecap="round" fill="none" d="M230 398L232 446"/>
${[136,202].map(x=>`<g data-p="${x<200?'zi':'zd'}"><path d="M${x} 474c0-22 ${x<200?'14-32 34-32s28 12 28 32':'8-32 28-32s34 10 34 32'}z" fill="url(#gb)"/><path d="M${x} 467h62v7h-62z" fill="#12267a"/><path d="M${x+12} 456q7-8 18-8" stroke="#b9ceff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/></g>`).join('')}
<g data-p="torso"><path d="M142 300q58-16 116 0l12 78q2 30-30 32h-80q-32-2-30-32z" fill="url(#gi)"/><path d="M258 300l12 78q2 30-30 32h-30q34-30 20-116z" fill="#8e897f" opacity=".28"/><path d="M151 309q22-7 44-7" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>
<path d="M131 378q69 14 138 0l1 10q-1 6-4 10-66 12-132 0-4-4-4-10z" fill="url(#gm)"/><rect x="187" y="382" width="26" height="19" rx="4" fill="url(#gy)"/><rect x="193" y="387" width="14" height="9" rx="2" fill="#7a4a14"/>
<g data-p="llave" transform="translate(246 388)"><path d="M-4-22a9 9 0 1 0 8 0v9h-8z" fill="url(#gg)"/><rect x="-3.500" y="-8" width="7" height="22" rx="2" fill="url(#gg)"/></g><rect x="236" y="386" width="20" height="24" rx="4" fill="url(#gm)"/><path d="M239 391h14" stroke="#ffe0b8" stroke-width="1.500" stroke-dasharray="3 2"/>
<rect x="159" y="322" width="82" height="50" rx="13" fill="#a7a298"/><rect x="162" y="324" width="76" height="45" rx="11" fill="url(#gn)"/>${[0,1,2,3,4,5].map(i=>`<rect data-p="e${i}" x="${173+i*9.8}" y="336" width="5" height="22" rx="2.500" fill="${['#ff6d4f','#ffcb57','#ffcb57','#6f97ff','#6f97ff','#2fd3b4'][i]}"/>`).join('')}${[[150,316],[251,316]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#9b968c"/>`).join('')}</g>
${brazo('i')}${brazo('d')}
<g data-p="cuello"><rect x="177" y="268" width="46" height="36" rx="8" fill="#737988"/><path d="M177 278h46M177 287h46M177 296h46" stroke="#23262e" stroke-width="2.500"/></g>
<g data-p="cabeza"><path d="M88 118q0-14 14-14h34q14 0 14 14v14h100v-14q0-14 14-14h34q14 0 14 14v54q0 106-112 106T88 172z" fill="url(#gb)"/><path d="M312 118v54q0 106-112 106-14 0-26-2 104-8 104-116v-56h20q14 0 14 14z" fill="#0d1f70" opacity=".45"/><path d="M98 128q0-13 10-14h18" fill="none" stroke="#c4d5ff" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M99 140v30" stroke="#c4d5ff" stroke-width="3" stroke-linecap="round" opacity=".35"/>${tornillo(103,196,30)}${tornillo(297,196,70)}<path d="M108 104v-6q0-3 3-3h16q3 0 3 3v6zM270 104v-6q0-3 3-3h16q3 0 3 3v6z" fill="#12267a"/>
<path d="M114 144q0-9 9-9h154q9 0 9 9v30q0 82-86 82t-86-82z" fill="#12267a"/><path d="M118 146q0-8 8-8h148q8 0 8 8v28q0 78-82 78t-82-78z" fill="url(#gn)"/>
<g data-p="cara">${[168,232].map((x,i)=>`<ellipse data-p="h${i}" cx="${x}" cy="184" rx="30" ry="36" fill="url(#lo)"/><g data-p="o${i}"><rect data-p="r${i}" x="${x-7.5}" y="167" width="15" height="34" rx="7.500" fill="#fff3cf"/></g><path data-p="f${i}" d="M${x-16} 192q16-25 32 0" fill="none" stroke="#fff3cf" stroke-width="8" stroke-linecap="round"/>`).join('')}<path data-p="boca" fill="#fff3cf" stroke="#fff3cf" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" d="M184 222q16 11 32 0"/></g><path d="M128 148h62l-44 74q-20-20-18-54z" fill="#fff" opacity=".06"/></g>
<g data-p="d0"><circle cx="119" cy="62" r="25" fill="url(#rr)"/></g><g data-p="d1"><circle cx="281" cy="62" r="25" fill="url(#ry)"/></g><g data-p="zz" opacity="0" fill="#fff3cf" font-family="DM Sans,Helvetica,Arial,sans-serif" font-weight="700"><text x="318" y="96" font-size="30">z</text><text x="342" y="66" font-size="22">z</text></g></g></svg>`;

const MIRA={x:0,y:0,t:-9e9,cx:0,cy:0};let ULT=performance.now(),HABLA=false,UMOS=[];
addEventListener('pointermove',e=>{MIRA.cx=e.clientX;MIRA.cy=e.clientY;MIRA.t=performance.now()},{passive:true});
addEventListener('pointerdown',e=>{MIRA.cx=e.clientX;MIRA.cy=e.clientY;MIRA.t=ULT=performance.now()},{passive:true});
// Postura de reposo. bi/bd: hombro y codo de cada brazo en grados
const BASE={y:0,ap:1,la:0,cr:0,cy:0,cx:0,ox:0,oy:0,oa:1,fe:0,so:.7,ab:0,i1:26,i2:-16,d1:-26,d2:16,p0:0,p1:0,ce:0};
const seno=(t,f,a=1,o=0)=>Math.sin(t*f+o)*a;
// Gestos: duración y qué cambian con el tiempo (u va de 0 a 1, s son segundos)
const GES={
 saluda:[2,(u,s)=>({d1:-98,d2:-66+seno(s,13,24),cr:6,so:1,ab:.35,fe:u>.2&&u<.8?1:0,la:-2})],
 mira:[2.6,u=>({ox:u<.45?-9:9,cx:u<.45?-6:6,cr:u<.45?-4:4,oy:-2})],
 rasca:[2.4,(u,s)=>({d1:-150,d2:-62+seno(s,22,9),cr:9,oy:-6,ox:6,so:.1})],
 estira:[2.2,u=>({i1:158,i2:10,d1:-158,d2:-10,y:-7,cy:-8,oa:u<.7?.12:1,ab:u<.6?.8:0,so:.3,ap:1.03})],
 ajusta:[2.6,(u,s)=>({i1:163,i2:18+seno(s,9,6),cr:-7,ox:-7,oy:-9,p0:u>.4&&u<.55?-26:0,so:.5})],
 baila:[3,(u,s)=>({la:seno(s,7,5),cr:seno(s,7,-7),y:-Math.abs(seno(s,7,7)),i1:60+seno(s,7,25),i2:-80,d1:-60+seno(s,7,25),d2:80,fe:1,so:1})],
 cinturon:[2.2,(u,s)=>({d1:-14,d2:46+seno(s,10,10),cr:8,cy:4,ox:6,oy:9,so:.3})],
 piensa:[2.6,(u,s)=>({d1:-40,d2:-118,cr:-8,ox:-5,oy:-8,so:-.1})],
 salto:[1.05,u=>({y:u<.16?14:u<.62?-52*Math.sin((u-.16)/.46*Math.PI):0,ap:u<.16?.93:u<.3?1.06:u>.62&&u<.75?.94:1,i1:u<.16?40:140,i2:20,d1:u<.16?-40:-140,d2:-20,fe:1,so:1,ab:.8,p0:u>.5?-14:0,p1:u>.5?-14:0})],
 cae:[1.3,u=>({y:6,la:-4,cr:-11,cy:9,oa:.65,so:-.75,p0:u<.7?50:20,p1:u<.5?34:14,i1:12,i2:-4,d1:-12,d2:4,oy:6})],
 cosquillas:[1.2,(u,s)=>({la:seno(s,26,4),cr:seno(s,26,-5),fe:1,so:1,ab:.7,i1:10,i2:-95,d1:-10,d2:95})]};
class Vivo{
 constructor(el){this.el=el;this.m=el.dataset.m;this.g={};el.querySelectorAll('[data-p]').forEach(n=>this.g[n.dataset.p]=n);this.p={...BASE,...this.pos()};this.v={};for(const k in BASE)this.v[k]=0;this.pest=1+Math.random()*2;this.prox=1.6+Math.random()*2;this.gt=null;this.t=Math.random()*9;this.d=[{x:0,y:0,vx:0,vy:0},{x:0,y:0,vx:0,vy:0}];this.pinta(0);if(performance.now()-(Vivo.ult?.[this.m]||-9e9)>1500||Vivo.nuevo){if(this.m==='feliz')this.haz('salto');if(this.m==='mal')this.haz('cae')}Vivo.nuevo=false;(Vivo.ult=Vivo.ult||{})[this.m]=performance.now()}
 pos(){return this.m==='feliz'?{fe:1,so:1,ab:.5,i1:120,i2:30,d1:-120,d2:-30}:this.m==='mal'?{so:-.55,cr:-6,cy:4,p0:16,p1:8,oy:4,oa:.8}:{}}
 haz(n){if(GES[n])this.gt={n,s:0}}
 paso(dt,ah){this.t+=dt;const t=this.t,o={...BASE,...this.pos()},q=ah-ULT;const duerme=q>50000&&this.m==='bien'&&!HABLA;
  // respiración y peso
  o.y+=seno(t,1.7,2);o.cy+=seno(t,1.7,1.6,.6);o.la+=seno(t,.55,.8);o.i1+=seno(t,1.7,2,1);o.d1-=seno(t,1.7,2,1.4);
  // mirada: sigue el dedo o el ratón un rato y luego vuelve a lo suyo
  if(ah-MIRA.t<2600&&!duerme){const r=this.el.getBoundingClientRect(),dx=(MIRA.cx-r.left-r.width/2)/innerWidth*2.4,dy=(MIRA.cy-r.top-r.height*.38)/innerHeight*2.2,c=(v)=>Math.max(-1,Math.min(1,v));o.ox=c(dx)*10;o.oy=c(dy)*8;o.cx+=c(dx)*5;o.cr+=c(dx)*4;o.cy+=c(dy)*3}
  if(!this.gt&&!duerme&&!HABLA&&(this.prox-=dt)<0){const l=this.m==='mal'?['mira','piensa']:this.m==='feliz'?['baila','mira']:['mira','mira','rasca','estira','ajusta','baila','cinturon','piensa','saluda'];this.haz(l[Math.random()*l.length|0]);this.prox=2.4+Math.random()*4}
  if(this.gt){const G0=GES[this.gt.n];this.gt.s+=dt;const u=this.gt.s/G0[0];if(u>=1)this.gt=null;else Object.assign(o,G0[1](u,this.gt.s))}
  if(HABLA&&this.gt?.n!=='salto'){const b=Math.max(0,.45+seno(t,17,.35)+seno(t,29,.3));o.ab=b;o.fe=0;o.so=Math.max(o.so,.5);o.cr+=seno(t,3.1,3);if(!this.gt){o.d1=-34+seno(t,3.6,9);o.d2=-58+seno(t,4.3,16);o.i1=30+seno(t,2.9,6)}}
  if(duerme){Object.assign(o,{oa:.06,cy:12+seno(t,1.1,3),cr:7,so:.1,ab:.1,p0:30,p1:26,i1:10,i2:-4,d1:-10,d2:4})}
  this.g.zz.setAttribute('opacity',duerme?(.35+.35*Math.sin(t*1.8)).toFixed(2):0);
  // parpadeo
  this.pest-=dt;if(this.pest<0){if(this.pest>-.13)o.oa=Math.min(o.oa,.04);else this.pest=Math.random()<.2?.16:1.6+Math.random()*3.6}
  const K={oa:900,ab:700,ap:420,y:260,fe:999};const n=Math.max(1,Math.ceil(dt/.012)),e=dt/n;
  for(let k=0;k<n;k++)for(const a in BASE){const r=K[a]||120,c=2*Math.sqrt(r)*(a==='oa'||a==='ab'||a==='fe'?1:.62);this.v[a]+=((o[a]-this.p[a])*r-this.v[a]*c)*e;this.p[a]+=this.v[a]*e}
  // los dos puntos flotan sueltos: siguen a la cabeza con retraso
  for(let i=0;i<2;i++){const D=this.d[i],a=this.p.cr*Math.PI/180,lado=i?1:-1,tx=this.p.cx+this.p.la*2.4+Math.sin(a)*120,ty=this.p.cy+this.p[i?'p1':'p0']+lado*Math.sin(a)*78+seno(t,2.3,5,i*1.9);for(let k=0;k<n;k++){D.vx+=((tx-D.x)*95-D.vx*8)*e;D.vy+=((ty-D.y)*95-D.vy*7)*e;D.x+=D.vx*e;D.y+=D.vy*e}}
  this.pinta(t)}
 pinta(t){const p=this.p,g=this.g,f=x=>x.toFixed(2),T=(n,s)=>g[n].setAttribute('transform',s),salto=Math.min(0,p.y),baja=Math.max(-3,p.y);
  T('raiz',`translate(0 ${f(salto<-6?salto+6:0)}) translate(200 474) scale(${f(2-p.ap)} ${f(p.ap)}) translate(-200 -474)`);const yy=salto<-6?-6:p.y,B=`translate(0 ${f(yy)}) rotate(${f(p.la)} 200 440)`;
  g.sombra.setAttribute('rx',f(Math.max(40,104+salto*.8)));g.sombra.setAttribute('opacity',f(Math.max(.25,1+salto/70)));
  const ld=p.la*.9;g.pi.setAttribute('d',`M${f(170+ld)} ${f(398+yy)}Q${f(163-Math.max(0,yy)*.6)} ${f(422+yy*.5)} 168 448`);g.pd.setAttribute('d',`M${f(230+ld)} ${f(398+yy)}Q${f(237+Math.max(0,yy)*.6)} ${f(422+yy*.5)} 232 448`);
  T('torso',B);const br=(l,a,b)=>{const x=l==='i'?138:262;T('b'+l,`${B} translate(${x} 318)`);T('b'+l+'1',`rotate(${f(a)})`);T('b'+l+'2',`translate(0 44) rotate(${f(b)})`)};br('i',p.i1,p.i2);br('d',p.d1,p.d2);
  T('cuello',B);T('cabeza',`${B} translate(${f(p.cx)} ${f(p.cy)}) rotate(${f(p.cr)} 200 270)`);T('cara',`translate(${f(p.ox*.75)} ${f(p.oy*.7)})`);
  const oa=Math.max(.04,p.oa),fe=p.fe>.5;[0,1].forEach(i=>{const x=i?232:168;g['f'+i].setAttribute('display',fe?'inline':'none');g['o'+i].setAttribute('display',fe?'none':'inline');T('o'+i,`translate(${f(p.ox*.4)} 0) rotate(${f(p.so<0?(i?-1:1)*p.so*-22:0)} ${x} 184)`);g['r'+i].setAttribute('y',f(184-17*oa));g['r'+i].setAttribute('height',f(Math.max(3,34*oa)));g['r'+i].setAttribute('rx',f(Math.min(7.5,17*oa)));g['h'+i].setAttribute('opacity',f(Math.min(1,.4+oa*.6)))});
  const a=Math.max(0,p.ab),w=16-a*3;g.boca.setAttribute('d',`M${f(200-w)} 220Q200 ${f(220+p.so*11-a*3)} ${f(200+w)} 220Q200 ${f(220+p.so*11+a*30)} ${f(200-w)} 220z`);
  T('d0',`${B} translate(${f(this.d[0].x)} ${f(this.d[0].y)})`);T('d1',`${B} translate(${f(this.d[1].x)} ${f(this.d[1].y)})`);T('llave',`translate(246 388) rotate(${f(-p.la*2+seno(t,1.3,4))})`);
  for(let i=0;i<6;i++){const al=HABLA?6+Math.abs(seno(t,11+i*2.3,24,i)):6+Math.abs(seno(t,1.4+i*.37,15,i*1.3));g['e'+i].setAttribute('height',f(al));g['e'+i].setAttribute('y',f(347-al/2))}}
}
let uT=0,uR=0;
function late(t){uR=0;const dt=Math.min(.05,(t-uT)/1000);uT=t;UMOS=UMOS.filter(u=>u.el.isConnected);for(const u of UMOS){const r=u.el.getBoundingClientRect();if(r.bottom>-20&&r.top<innerHeight+20)u.paso(dt,t)}if(UMOS.length&&!document.hidden)uR=requestAnimationFrame(late)}
// Se llama tras pintar cada pantalla: da vida a los Ümo nuevos
function anima(){document.querySelectorAll('.umo').forEach(el=>{if(!UMOS.some(u=>u.el===el))UMOS.push(new Vivo(el))});if(!QUIETO.matches&&UMOS.length&&!uR){uT=performance.now();uR=requestAnimationFrame(late)}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)anima()});
const gesto=n=>UMOS.filter(u=>u.el.isConnected).forEach(u=>u.haz(n));
