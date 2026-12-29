// Sprachwerk · entrenadores: ejercicios que se generan solos y nunca se acaban
/* ---------- verbos ---------- */
// infinitivo | español | cambios: du,er,ihr o las seis formas | auxiliar + participio
const VERBOS=`sein|ser, estar|bin,bist,ist,sind,seid,sind|ist gewesen
haben|tener|habe,hast,hat,haben,habt,haben|hat gehabt
wohnen|vivir||hat gewohnt
lernen|aprender||hat gelernt
machen|hacer||hat gemacht
spielen|jugar||hat gespielt
kaufen|comprar||hat gekauft
kochen|cocinar||hat gekocht
hören|oír||hat gehört
suchen|buscar||hat gesucht
brauchen|necesitar||hat gebraucht
bezahlen|pagar||hat bezahlt
arbeiten|trabajar||hat gearbeitet
warten|esperar||hat gewartet
finden|encontrar||hat gefunden
heißen|llamarse|heißt,heißt,heißt|hat geheißen
tanzen|bailar|tanzt,tanzt,tanzt|hat getanzt
gehen|ir a pie||ist gegangen
kommen|venir||ist gekommen
bleiben|quedarse||ist geblieben
trinken|beber||hat getrunken
schreiben|escribir||hat geschrieben
schwimmen|nadar||ist geschwommen
sprechen|hablar|sprichst,spricht,sprecht|hat gesprochen
essen|comer|isst,isst,esst|hat gegessen
lesen|leer|liest,liest,lest|hat gelesen
sehen|ver|siehst,sieht,seht|hat gesehen
nehmen|tomar|nimmst,nimmt,nehmt|hat genommen
helfen|ayudar|hilfst,hilft,helft|hat geholfen
treffen|quedar con|triffst,trifft,trefft|hat getroffen
vergessen|olvidar|vergisst,vergisst,vergesst|hat vergessen
fahren|ir en vehículo|fährst,fährt,fahrt|ist gefahren
schlafen|dormir|schläfst,schläft,schlaft|hat geschlafen
tragen|llevar puesto|trägst,trägt,tragt|hat getragen
können|poder|kann,kannst,kann,können,könnt,können|
müssen|tener que|muss,musst,muss,müssen,müsst,müssen|
wollen|querer|will,willst,will,wollen,wollt,wollen|
dürfen|tener permiso|darf,darfst,darf,dürfen,dürft,dürfen|
sollen|deber|soll,sollst,soll,sollen,sollt,sollen|
wissen|saber|weiß,weißt,weiß,wissen,wisst,wissen|hat gewusst
aufstehen|levantarse|stehe auf,stehst auf,steht auf,stehen auf,steht auf,stehen auf|ist aufgestanden
anrufen|llamar por teléfono|rufe an,rufst an,ruft an,rufen an,ruft an,rufen an|hat angerufen
einkaufen|hacer la compra|kaufe ein,kaufst ein,kauft ein,kaufen ein,kauft ein,kaufen ein|hat eingekauft
fernsehen|ver la tele|sehe fern,siehst fern,sieht fern,sehen fern,seht fern,sehen fern|hat ferngesehen
einladen|invitar|lade ein,lädst ein,lädt ein,laden ein,ladet ein,laden ein|hat eingeladen`.split('\n').map(l=>{const [inf,es,f,p]=l.split('|'),r=inf.slice(0,-2),e=/[td]$/.test(r)?'e':'',c=f?f.split(','):[];
  const fo=c.length===6?c:[r+'e',c[0]||r+e+'st',c[1]||r+e+'t',inf,c[2]||r+e+'t',inf];return{inf,es,f:fo,p,irr:c.length>0}});
const PRON=[['ich'],['du'],['er','sie (ella)','es'],['wir'],['ihr'],['sie (ellos)','Sie (usted)']],AYU=['ich: normalmente -e','du: normalmente -st','er, sie, es: normalmente -t','wir: igual que el infinitivo','ihr: normalmente -t','sie, Sie: igual que el infinitivo'];
const uno=a=>a[Math.random()*a.length|0];
const pq=(v,i)=>{const n=v.inf,vocal=v.f[2].replace(/s?t$/,'')!==n.slice(0,-2)&&v.f.length&&v.irr;
  if(n==='sein')return'sein es irregular en todas las personas.';if(n==='haben')return i===1||i===2?'haben pierde la b: du hast, er hat.':AYU[i]+'.';
  if(v.f[0].includes(' '))return`${n} se parte: el prefijo va al final.`;
  if(v.f[0]===v.f[2])return`${n} es irregular: ich y er tienen la misma forma, ${v.f[0]}.`;
  if(i===1&&/(ß|z|s|x)$/.test(n.slice(0,-2))&&v.f[1]===v.f[2])return`${vocal&&!['heißen','tanzen'].includes(n)?'Cambia la vocal y, como la raíz':'Como la raíz'} ya acaba en sonido de s, con du solo se añade -t: ${v.f[1]}.`;
  if((i===1||i===2)&&vocal&&!['heißen','tanzen'].includes(n))return`${n} cambia la vocal con du y er: ${v.f[1]}, ${v.f[2]}.`;
  if(/[td]$/.test(n.slice(0,-2))&&!v.irr&&[1,2,4].includes(i))return`La raíz acaba en -${n.slice(-3,-2)}, así que se mete una -e- para poder pronunciarlo.`;return AYU[i]+'.'};
const verbo=(v,i,esc)=>{const p=uno(PRON[i]),a=v.f[i],b={fin:p+' '+a,why:pq(v,i)};const o=[...new Set(v.f)].filter(x=>x!==a);
  return esc||o.length<2?{k:'type',t:'Conjuga el verbo',q:`${p} … (${v.inf})`,sub:v.es,a:[a,p.replace(/ \(.*/,'')+' '+a],...b}:{k:'gap',t:'Elige la forma correcta',f:`${p} ___`,es:`${v.inf}: ${v.es}`,o:mez([a,...saca(o,3)]),a,...b}};
const pasado=(v,esc)=>{const [au,pa]=v.p.split(' '),i=uno([0,1,2,3]),H={hat:['habe','hast','hat','haben'],ist:['bin','bist','ist','sind']},p=PRON[i][0],a=`${H[au][i]} ${pa}`,mal=au==='hat'?'ist':'hat';
  const reg=v.inf.slice(0,-2),raro=/^(be|ver)/.test(v.inf)?'ge'+pa:pa.endsWith('en')?(pa.startsWith('ge')?'ge':'')+reg+'t':pa.replace(/t$/,'en');
  const why=au==='ist'?`${v.inf} va con sein: ${v.inf==='bleiben'||v.inf==='sein'?'es una de las excepciones':'indica movimiento o cambio de estado'}.`:/^(be|ver)/.test(v.inf)?'Los verbos con be- o ver- no llevan ge-.':`${v.inf} va con haben. Participio: ${pa}.`;
  return esc?{k:'type',t:'Ponlo en pasado (Perfekt)',q:`${p} … (${v.inf})`,sub:v.es,a:[a,p+' '+a],fin:p+' '+a,why}:{k:'gap',t:'Ponlo en pasado (Perfekt)',f:`${p} ___`,es:`${v.inf}: ${v.es}`,o:mez([...new Set([a,`${H[mal][i]} ${pa}`,`${H[au][i]} ${raro}`,`${H[au][i]} ${v.inf}`])]),a,fin:p+' '+a,why}};

/* ---------- números y hora ---------- */
const azar=(a,b)=>a+(Math.random()*(b-a+1)|0);
function cifra(n){const t=n<4?azar(0,20):n<8?azar(21,99):azar(100,999);return t}
const vuelta=x=>x>20&&x<100?+String(x).split('').reverse().join(''):x+uno([1,-1,10]);
const numero=(i)=>{const x=cifra(i),w=num(x),d=[...new Set([vuelta(x),x+10,x-1,x+1,x+3])].filter(y=>y>=0&&y!==x&&num(y)!==w).slice(0,3),why=x>20&&x<100&&x%10?`Se dice primero la unidad: ${x%10} y ${x-x%10}.`:'';
  return[{k:'pick',t:'¿Qué número oyes?',oye:w,o:mez([x,...d].map(String)),a:String(x),voz:1,tras:w,why},{k:'type',t:'Escribe el número que oyes, en cifras',oye:w,a:[String(x)],num:1,voz:1,tras:w,why},{k:'pick',t:'¿Cómo se dice?',big:String(x),o:mez([w,...d.map(num)]),a:w,fin:w,why},{k:'type',t:'Escríbelo con letras',q:String(x),a:[w],fin:w,why}][i%4]};
const precio=()=>{const e=azar(1,49),c=uno([10,20,50,90,99,5*azar(3,18)]),f=(a,b)=>`${a},${String(b).padStart(2,'0')} €`,w=`${e===1?'ein':num(e)} Euro ${num(c)}`;const v=e>20?vuelta(e):e+10;
  return{k:'pick',t:'¿Qué precio oyes?',oye:w,o:mez([...new Set([f(e,c),f(v===e?e+1:v,c),f(e,c===50?15:50),f(e+1,c)])].slice(0,4)),a:f(e,c),voz:1,tras:w}};
function hora(H,m){const x=n=>num((n+11)%12+1),h1=x(H),s=x(H+1);return m===0?(h1==='eins'?'ein':h1)+' Uhr':m===15?'Viertel nach '+h1:m===30?'halb '+s:m===45?'Viertel vor '+s:m<=20?num(m)+' nach '+h1:m===25?'fünf vor halb '+s:m===35?'fünf nach halb '+s:num(60-m)+' vor '+s}
const reloj=(H,m)=>`<svg class="reloj" viewBox="-60 -60 120 120" role="img" aria-label="${H}:${String(m).padStart(2,'0')}"><circle r="56" fill="#f5f4f0"/>${Array.from({length:12},(_,i)=>`<path d="M0-50v${i%3?5:10}" stroke="#17181d" stroke-width="${i%3?2:3.5}" stroke-linecap="round" transform="rotate(${i*30})"/>`).join('')}<path d="M0 6V-27" stroke="#17181d" stroke-width="6" stroke-linecap="round" transform="rotate(${(H%12)*30+m/2})"/><path d="M0 8V-41" stroke="#17181d" stroke-width="4" stroke-linecap="round" transform="rotate(${m*6})"/><circle r="4.5" fill="#ff6f61"/></svg>`;
const laHora=i=>{const H=azar(1,12),m=(i<3?[0,30,15,45]:[0,5,10,15,20,25,30,35,40,45,50,55])[Math.random()*(i<3?4:12)|0],w='Es ist '+hora(H,m),t=(a,b)=>`${(a+11)%12+1}:${String(b).padStart(2,'0')}`;
  const ot=[[H+1,m],[H-1+12,m],[H,m===0?30:60-m===m?0:(60-m)%60],[H+2,m]].map(([a,b])=>[t(a,b),'Es ist '+hora(a,b)]).filter(z=>z[1]!==w&&z[0]!==t(H,m)),d=sinRep(ot.map(z=>({a:z[0],b:z[1]})),'b').slice(0,3);
  const why=m===30?'halb cuenta hacia la hora siguiente.':m===25||m===35?'Cerca de la media se cuenta desde halb.':m>30?'vor: lo que falta para la hora siguiente.':m?'nach: lo que ha pasado de la hora.':'';
  return i%2?{k:'pick',t:'¿Qué hora oyes?',oye:w,o:mez([t(H,m),...d.map(z=>z.a)]),a:t(H,m),voz:1,tras:w,why}:{k:'pick',t:'¿Qué hora es?',rel:[H,m],o:mez([w,...d.map(z=>z.b)]),a:w,fin:w,why}};

/* ---------- artículos y plurales ---------- */
const NOMS=PAL.filter(w=>w.art&&!PLURAL.has(w.de)&&!/tag$|^der (erste|dritte)/.test(w.de));
const PISTA=[[/(ung|heit|keit|schaft|ion)$/,'die','Las palabras en -ung, -heit, -keit, -schaft y -ion son siempre femeninas.'],[/(chen|lein)$/,'das','Las palabras en -chen y -lein son siempre neutras.'],[/in$/,'die','Las profesiones y personas en -in son femeninas.'],[/ei$/,'die','Las palabras en -ei suelen ser femeninas.'],[/e$/,'die','Casi todo lo que acaba en -e es femenino.'],[/er$/,'der','Muchas palabras en -er son masculinas, sobre todo personas y aparatos.']];
const pista=w=>{const p=PISTA.find(x=>x[0].test(w.nom));return!p?`Apréndela de una pieza: ${w.de}.`:p[1]===w.art?p[2]:`Ojo, es una excepción: ${w.de}.`};
const CONPL=NOMS.filter(w=>w.pl);
const UML=s=>{const i=Math.max(s.lastIndexOf('a'),s.lastIndexOf('o'),s.lastIndexOf('u'));if(i<0||s[i-1]==='e')return s;const au=s.slice(i-1,i+1)==='au';const k=au?i-1:i;return s.slice(0,k)+({a:'ä',o:'ö',u:'ü'})[s[k]]+s.slice(k+1)};
const plural=(w,esc)=>{const a=w.pl,n=w.nom,b={fin:a,key:w.key,why:a==='die '+n?'No cambia: solo cambia el artículo.':/[äöü]/.test(a)&&!/[äöü]/.test(n)?'La vocal lleva diéresis en plural.':''};
  const o=[...new Set([n+'e',n+'en',n+'er',n+'s',UML(n)+'e',n,n.endsWith('e')?n+'n':UML(n)+'er'])].map(x=>'die '+x).filter(x=>x!==a&&!/ee(n|r)?$/.test(x));
  return esc?{k:'type',t:'Escribe el plural',q:w.de,sub:w.es,a:[a,a.slice(4)],...b}:{k:'pick',t:'¿Cuál es el plural?',big:w.de,o:mez([a,...saca(o,3)]),a,...b}};

/* ---------- sesiones ---------- */
Object.assign(TIPOS,{verbs:['Verbos','Conjugar en presente'],past:['Pasado','haben o sein, y el participio'],numbers:['Números','Oírlos y escribirlos'],clock:['La hora','Del reloj al alemán'],articles:['Artículos','der, die, das, con pistas'],plurals:['Plurales','Cada palabra con el suyo']});
// Un verbo entra cuando ya has visto alguna de sus formas en una lección
const verbVistos=()=>{const s=new Set(vistas().flatMap(ensena));return VERBOS.filter(v=>v.inf==='sein'?s.has('bin'):v.inf==='haben'?s.has('habe'):s.has(v.inf.toLowerCase()))};
// Cuándo se abre cada entrenador
const ABRE={verbs:[()=>ultimo(1),'hacia el final de la unidad 2'],past:[()=>ultimo(15),'hacia el final de la unidad 16'],numbers:[()=>ultimo(2),'hacia el final de la unidad 3'],clock:[()=>ultimo(7),'hacia el final de la unidad 8'],articles:[()=>NOMS.filter(visto).length>=6,'cuando conozcas 6 sustantivos'],plurals:[()=>ultimo(4)&&CONPL.filter(visto).length>=6,'hacia el final de la unidad 5']};
const cerradoE=k=>ABRE[k]&&!ABRE[k][0]();
const ENTRENA=['verbs','past','numbers','clock','articles','plurals'];
const Er=(w,x)=>({...E.art(w),why:pista(w),...x});
Object.assign(ENT,{
 verbs:n=>{const l=mez(verbVistos()),bas=mez(l.filter(v=>['sein','haben'].includes(v.inf)));return Array.from({length:n+2},(_,i)=>{const v=i<1&&bas[0]||l[i%l.length];return verbo(v,azar(0,5),i%3===2)})},
 past:n=>{const l=mez(verbVistos().filter(v=>v.p&&!['sein','haben','heißen','wissen'].includes(v.inf)));return Array.from({length:n+2},(_,i)=>pasado(l[i%l.length],i%4===3))},
 numbers:n=>{const g=mez([0,1,2,3]);return Array.from({length:n+2},(_,i)=>i%5===4?precio():numero(i<4?g[i]:i))},
 clock:n=>Array.from({length:n+2},(_,i)=>laHora(i)),
 articles:n=>saca(NOMS.filter(visto),n+4).map(w=>Er(w)),
 plurals:n=>saca(CONPL.filter(visto),n+2).map((w,i)=>plural(w,i%4===3)),
 palabra:(n,k)=>{const w=POR[k],s=frases().filter(f=>contiene(f.de[0],w)).slice(0,2);return[E.oirS(w),E.es(w),...(w.art&&!PLURAL.has(w.de)?[Er(w)]:[]),...(w.pl&&ultimo(4)?[plural(w)]:[]),E.escW(w),E.dictW(w),...s.map(E.tejeDe),E.habla({de:w.de,es:w.es,key:w.key})]},
 fallos:n=>misFallos().slice(0,n+2).map((k,i)=>{const x=POR[k];return x.f?E.hueco(x):Array.isArray(x.de)?[E.tejeDe,E.dict][i%2](x):[E.es,E.escW,E.oirS][i%3](x)})
});
// ¿aparece la palabra en la frase? Mira la raíz del nombre, su plural o el verbo conjugado
function contiene(f,w){const t=norm(f).split(' ').map(x=>x.toLowerCase()),v=VERBOS.find(x=>x.inf===w.de),c=v?v.f.map(x=>x.split(' ')[0]):[w.nom||w.de,w.pl?.slice(4)].filter(Boolean);return c.some(x=>x.includes(' ')?min(f).includes(min(x)):t.includes(x.toLowerCase()))}
const misFallos=()=>Object.keys(S.rep).filter(k=>visto(POR[k])&&S.rep[k][3]>0&&S.rep[k][0]<4).sort((a,b)=>S.rep[b][3]-S.rep[a][3]||S.rep[a][0]-S.rep[b][0]);
