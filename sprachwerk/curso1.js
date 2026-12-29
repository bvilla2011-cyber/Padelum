// Sprachwerk · curso A1, unidades 1 a 9.
// w: palabras «alemán/plural=español» · s: frases «alemán|variante=español»
// d: huecos «frase con ___=correcta,otras=traducción=por qué» · g: guía (texto o tabla)
// l: diálogo «Quién:alemán=español» · q: preguntas «pregunta=correcta,otras»
const CURSO = [];
const U = u => CURSO.push(u);

U({id:'hallo',t:'Hola y adiós',de:'Hallo!',can:'Saludar, despedirte y decir quién eres',
w:`hallo=hola
guten Morgen=buenos días (por la mañana)
guten Tag=buenas (durante el día)
guten Abend=buenas noches (al llegar)
gute Nacht=buenas noches (al irse a dormir)
tschüss=adiós (informal)
auf Wiedersehen=adiós (formal)
bis morgen=hasta mañana
ja=sí
nein=no
bitte=por favor
danke=gracias
ich=yo
du=tú
Sie=usted
und=y
der Name/die Namen=el nombre
der Herr/die Herren=el señor
die Frau/die Frauen=la mujer, la señora
wie=cómo
wer=quién
gut=bien, bueno
schlecht=mal, malo
müde=cansado`,
s:`Hallo, ich bin Anna.=Hola, soy Anna.
Ich heiße Lukas.=Me llamo Lukas.
Wie heißt du?=¿Cómo te llamas?
Guten Morgen, Frau Weber!=¡Buenos días, señora Weber!
Wie geht es dir?|Wie geht's dir?=¿Cómo estás?
Mir geht es gut, danke.=Estoy bien, gracias.
Wer bist du?=¿Quién eres?
Wie heißen Sie?=¿Cómo se llama usted?
Ich bin müde.=Estoy cansado.
Sind Sie Herr Braun?=¿Es usted el señor Braun?
Auf Wiedersehen, Herr Braun!=¡Adiós, señor Braun!
Tschüss und bis morgen!=¡Adiós y hasta mañana!`,
gt:'Los pronombres, sein y heißen',
g:['En alemán el pronombre no se puede quitar. En español dices «soy Ana»; en alemán siempre *ich bin Ana*.',
[['','sein (ser, estar)','heißen (llamarse)'],['ich','bin','heiße'],['du','bist','heißt'],['er / sie / es','ist','heißt'],['wir','sind','heißen'],['ihr','seid','heißt'],['sie / Sie','sind','heißen']],
'*sein* sirve para «ser» y para «estar»: *Ich bin Anna* (soy Anna), *Ich bin müde* (estoy cansado).',
'*du* es «tú». *Sie*, con mayúscula, es «usted» y también «ustedes». Con desconocidos adultos, en tiendas y en oficinas, usa *Sie*.',
'Para preguntar cómo está alguien se dice *Wie geht es dir?* (tú) o *Wie geht es Ihnen?* (usted).'],
d:`Ich ___ Anna.=bin,bist,ist=Soy Anna.=Con ich, sein es bin.
Du ___ müde.=bist,bin,sind=Estás cansado.=Con du, sein es bist.
Wie ___ du?=heißt,heiße,heißen=¿Cómo te llamas?=Con du, heißen es heißt.
Ich ___ Lukas.=heiße,heißt,heißen=Me llamo Lukas.=Con ich, el verbo acaba en -e.
Wie heißen ___?=Sie,du,ich=¿Cómo se llama usted?=heißen va con Sie. Con du sería heißt.
Wir ___ hier.=sind,seid,bin=Estamos aquí.=Con wir, sein es sind.
Das ___ Frau Weber.=ist,bist,sind=Esta es la señora Weber.=Das va en tercera persona: ist.
Ihr ___ müde.=seid,sind,ist=Estáis cansados.=Con ihr, sein es seid.`,
lt:'Primer día',
l:`Anna:Guten Morgen!=¡Buenos días!
Lukas:Hallo! Ich heiße Lukas. Und du?=¡Hola! Me llamo Lukas. ¿Y tú?
Anna:Ich bin Anna. Wie geht es dir?=Soy Anna. ¿Cómo estás?
Lukas:Gut, danke. Und dir?=Bien, gracias. ¿Y tú?
Anna:Nicht so gut. Ich bin müde.=No muy bien. Estoy cansada.
Lukas:Oh! Wer ist das?=¡Vaya! ¿Quién es ese?
Anna:Das ist Herr Braun, der Lehrer.=Es el señor Braun, el profesor.`,
q:`¿Cómo está Anna?=Cansada,Muy bien,Contenta
¿Qué momento del día es?=La mañana,La tarde,La noche
¿Quién es el señor Braun?=El profesor,Un alumno,El padre de Anna`});

U({id:'ich',t:'De dónde eres',de:'Woher kommst du?',can:'Decir de dónde vienes, dónde vives y qué idiomas hablas',
w:`kommen=venir
wohnen=vivir (en un sitio)
sprechen=hablar
lernen=aprender
arbeiten=trabajar
machen=hacer
woher=de dónde
wo=dónde
was=qué
aus=de (procedencia)
in=en
hier=aquí
Deutschland=Alemania
Österreich=Austria
die Schweiz=Suiza
Spanien=España
Deutsch=alemán (idioma)
Spanisch=español (idioma)
Englisch=inglés (idioma)
die Sprache/die Sprachen=el idioma
das Land/die Länder=el país
die Stadt/die Städte=la ciudad
ein bisschen=un poco
auch=también`,
s:`Woher kommst du?=¿De dónde vienes?
Ich komme aus Spanien.=Vengo de España.
Wo wohnst du?=¿Dónde vives?
Ich wohne in Berlin.=Vivo en Berlín.
Ich lerne Deutsch.=Aprendo alemán.
Sprechen Sie Englisch?=¿Habla usted inglés?
Er spricht ein bisschen Spanisch.=Él habla un poco de español.
Was machst du hier?=¿Qué haces aquí?
Wir arbeiten in Wien.=Trabajamos en Viena.
Kommst du auch aus Österreich?=¿Tú también vienes de Austria?
Sie kommt aus der Schweiz.=Ella viene de Suiza.
Welche Sprachen sprichst du?=¿Qué idiomas hablas?`,
gt:'Conjugar verbos y preguntar',
g:['Quita *-en* al infinitivo y añade la terminación de la persona.',
[['','wohnen','arbeiten','sprechen'],['ich','wohne','arbeite','spreche'],['du','wohnst','arbeitest','sprichst'],['er / sie / es','wohnt','arbeitet','spricht'],['wir','wohnen','arbeiten','sprechen'],['ihr','wohnt','arbeitet','sprecht'],['sie / Sie','wohnen','arbeiten','sprechen']],
'Si la raíz acaba en -t o -d, se mete una -e- para poder pronunciarlo: *du arbeitest*. Algunos verbos cambian la vocal en du y er: *du sprichst, er spricht*.',
'El verbo conjugado va siempre en segunda posición: *Ich wohne in Berlin*. *In Berlin wohne ich*.',
'En las preguntas de sí o no, el verbo va primero: *Sprechen Sie Englisch?* Con partícula, va segundo: *Wo wohnst du?*'],
d:`Ich ___ aus Spanien.=komme,kommst,kommt=Vengo de España.=Con ich, terminación -e.
Er ___ in Berlin.=wohnt,wohne,wohnst=Él vive en Berlín.=Con er, terminación -t.
Du ___ gut Deutsch.=sprichst,sprecht,spreche=Hablas bien alemán.=sprechen cambia e por i en du y er.
___ kommst du?=Woher,Wo,Wer=¿De dónde vienes?=Woher pregunta por el origen; wo, por el lugar.
___ wohnt ihr?=Wo,Woher,Was=¿Dónde vivís?=Wo pregunta dónde está algo o alguien.
Wir ___ Deutsch.=lernen,lernt,lerne=Aprendemos alemán.=Con wir, el verbo va como el infinitivo.
Du ___ in Wien.=arbeitest,arbeitst,arbeitet=Trabajas en Viena.=Tras -t se añade -e-: arbeitest.
Ich komme ___ Österreich.=aus,in,wo=Vengo de Austria.=El origen se dice con aus.`,
lt:'En el curso de idiomas',
l:`Mia:Hallo! Woher kommst du?=¡Hola! ¿De dónde vienes?
Diego:Ich komme aus Spanien, aus Sevilla. Und du?=Vengo de España, de Sevilla. ¿Y tú?
Mia:Ich komme aus Österreich.=Vengo de Austria.
Diego:Wohnst du hier in Berlin?=¿Vives aquí, en Berlín?
Mia:Ja, ich arbeite hier. Was machst du?=Sí, trabajo aquí. ¿Qué haces tú?
Diego:Ich lerne Deutsch. Ich spreche nur ein bisschen.=Aprendo alemán. Solo hablo un poco.
Mia:Du sprichst sehr gut!=¡Hablas muy bien!`,
q:`¿De dónde es Mia?=De Austria,De Alemania,De Suiza
¿Qué hace Mia en Berlín?=Trabaja,Estudia,Está de vacaciones
¿Qué idioma aprende Diego?=Alemán,Inglés,Español`});

U({id:'zahlen',t:'Números y datos',de:'Eins, zwei, drei',can:'Contar hasta cien y dar tu edad, teléfono y dirección',
w:`eins=uno
zwei=dos
drei=tres
vier=cuatro
fünf=cinco
sechs=seis
sieben=siete
acht=ocho
neun=nueve
zehn=diez
elf=once
zwölf=doce
sechzehn=dieciséis
siebzehn=diecisiete
zwanzig=veinte
einundzwanzig=veintiuno
dreißig=treinta
vierzig=cuarenta
fünfzig=cincuenta
hundert=cien
die Nummer/die Nummern=el número
die Telefonnummer/die Telefonnummern=el número de teléfono
die Adresse/die Adressen=la dirección
die Straße/die Straßen=la calle
das Jahr/die Jahre=el año
das Alter=la edad
alt=viejo, de edad
der Vorname/die Vornamen=el nombre de pila
der Nachname/die Nachnamen=el apellido
buchstabieren=deletrear`,
s:`Wie alt bist du?=¿Cuántos años tienes?
Ich bin zwanzig Jahre alt.=Tengo veinte años.
Wie ist deine Telefonnummer?=¿Cuál es tu número de teléfono?
Meine Adresse ist Gartenstraße zwölf.=Mi dirección es Gartenstraße doce.
Er ist einundvierzig Jahre alt.=Él tiene cuarenta y un años.
Drei und vier ist sieben.=Tres y cuatro son siete.
Wie ist Ihr Nachname?=¿Cuál es su apellido?
Können Sie das buchstabieren?=¿Puede deletrearlo?
Meine Nummer ist fünf, acht, neun.=Mi número es cinco, ocho, nueve.
Anna ist dreißig Jahre alt.=Anna tiene treinta años.
Wir sind sechs.=Somos seis.
Wo ist die Straße?=¿Dónde está la calle?`,
gt:'Cómo se forman los números',
g:['Del 13 al 19: unidad + *zehn*. Ojo con *sechzehn* (pierde la s) y *siebzehn* (pierde -en).',
'Las decenas acaban en *-zig*, salvo *dreißig*: *zwanzig, dreißig, vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig*.',
'Del 21 al 99 se dice primero la unidad, todo junto: 21 es *einundzwanzig*, «uno y veinte»; 47 es *siebenundvierzig*.',
[['Número','Alemán','Literal'],['25','fünfundzwanzig','cinco y veinte'],['38','achtunddreißig','ocho y treinta'],['64','vierundsechzig','cuatro y sesenta'],['99','neunundneunzig','nueve y noventa']],
'La edad se dice con *sein*, no con «tener»: *Ich bin zwanzig Jahre alt*.'],
d:`21: ___=einundzwanzig,zwanzigeins,zwölf=veintiuno=Primero la unidad, luego und y la decena.
16: ___=sechzehn,sechszehn,sechzig=dieciséis=sechs pierde la s final delante de zehn.
70: ___=siebzig,siebzehn,siebenzig=setenta=sieben pierde -en delante de -zig.
35: ___=fünfunddreißig,dreiundfünfzig,dreißigfünf=treinta y cinco=Cinco y treinta: fünfunddreißig.
53: ___=dreiundfünfzig,fünfunddreißig,fünfzigdrei=cincuenta y tres=Tres y cincuenta: dreiundfünfzig.
Ich ___ zwanzig Jahre alt.=bin,habe,heiße=Tengo veinte años.=La edad va con sein.
Wie ___ ist sie?=alt,Alter,Jahr=¿Cuántos años tiene ella?=Se pregunta literalmente «cómo de vieja».
30: ___=dreißig,dreizig,dreizehn=treinta=Es la única decena con -ßig.`,
lt:'La inscripción',
l:`Frau Koch:Guten Tag! Wie ist Ihr Name?=¡Buenas! ¿Cuál es su nombre?
Pablo:Ich heiße Pablo Ruiz.=Me llamo Pablo Ruiz.
Frau Koch:Können Sie Ruiz buchstabieren?=¿Puede deletrear Ruiz?
Pablo:Ja: R, U, I, Z.=Sí: R, U, I, Z.
Frau Koch:Danke. Und wie alt sind Sie?=Gracias. ¿Y cuántos años tiene?
Pablo:Ich bin vierundzwanzig.=Tengo veinticuatro.
Frau Koch:Ihre Adresse, bitte?=¿Su dirección, por favor?
Pablo:Gartenstraße siebzehn.=Gartenstraße diecisiete.`,
q:`¿Cuántos años tiene Pablo?=24,42,34
¿En qué número vive?=17,70,16
¿Qué tiene que deletrear?=Su apellido,Su calle,Su nombre de pila`});

U({id:'familie',t:'Mi familia',de:'Meine Familie',can:'Hablar de tu familia y decir de quién es algo',
w:`die Familie/die Familien=la familia
die Mutter/die Mütter=la madre
der Vater/die Väter=el padre
die Eltern=los padres
der Bruder/die Brüder=el hermano
die Schwester/die Schwestern=la hermana
die Geschwister=los hermanos (en conjunto)
das Kind/die Kinder=el niño, el hijo
der Sohn/die Söhne=el hijo
die Tochter/die Töchter=la hija
die Großmutter/die Großmütter=la abuela
der Großvater/die Großväter=el abuelo
der Mann/die Männer=el hombre, el marido
der Freund/die Freunde=el amigo, el novio
die Freundin/die Freundinnen=la amiga, la novia
der Hund/die Hunde=el perro
die Katze/die Katzen=el gato
haben=tener
verheiratet=casado
ledig=soltero
mein=mi
dein=tu
klein=pequeño
groß=grande, alto`,
s:`Das ist meine Mutter.=Esta es mi madre.
Ich habe einen Bruder.=Tengo un hermano.
Hast du Geschwister?=¿Tienes hermanos?
Mein Vater heißt Karl.=Mi padre se llama Karl.
Wir haben zwei Kinder.=Tenemos dos hijos.
Meine Schwester ist verheiratet.=Mi hermana está casada.
Wo wohnen deine Eltern?=¿Dónde viven tus padres?
Sein Hund ist sehr groß.=Su perro es muy grande (de él).
Ihre Tochter ist klein.=Su hija es pequeña (de ella).
Meine Großmutter hat eine Katze.=Mi abuela tiene un gato.
Bist du ledig?=¿Estás soltero?
Das sind meine Freunde.=Estos son mis amigos.`,
gt:'haben y los posesivos',
g:[[['','haben (tener)'],['ich','habe'],['du','hast'],['er / sie / es','hat'],['wir','haben'],['ihr','habt'],['sie / Sie','haben']],
'Los posesivos añaden *-e* delante de palabras femeninas y plurales.',
[['','der / das','die y plural'],['mi','mein','meine'],['tu','dein','deine'],['su (de él)','sein','seine'],['su (de ella)','ihr','ihre'],['nuestro','unser','unsere'],['vuestro','euer','eure'],['su (de usted)','Ihr','Ihre']],
'El alemán distingue de quién es: *sein Hund* es el perro de él; *ihr Hund*, el perro de ella.'],
d:`Ich ___ eine Schwester.=habe,hast,hat=Tengo una hermana.=Con ich, haben es habe.
___ Mutter heißt Eva.=Meine,Mein,Meinen=Mi madre se llama Eva.=die Mutter es femenino: meine.
___ Vater ist groß.=Mein,Meine,Meiner=Mi padre es alto.=der Vater es masculino: mein.
Er ___ zwei Kinder.=hat,habt,habe=Él tiene dos hijos.=Con er, haben es hat.
Das ist Lukas und das ist ___ Hund.=sein,ihr,seine=Este es Lukas y este es su perro.=Lukas es él: sein.
Das ist Anna und das ist ___ Bruder.=ihr,sein,ihre=Esta es Anna y este es su hermano.=Anna es ella: ihr. Bruder es masculino, sin -e.
Wo sind ___ Eltern?=deine,dein,deinen=¿Dónde están tus padres?=Eltern es plural: deine.
___ ihr Kinder?=Habt,Haben,Hast=¿Tenéis hijos?=Con ihr, haben es habt.`,
lt:'La foto',
l:`Ben:Wer ist das?=¿Quién es ese?
Laura:Das ist mein Bruder Jonas.=Es mi hermano Jonas.
Ben:Und die Frau hier?=¿Y la mujer de aquí?
Laura:Das ist seine Frau. Sie haben eine Tochter.=Es su mujer. Tienen una hija.
Ben:Wie alt ist sie?=¿Cuántos años tiene?
Laura:Sie ist drei Jahre alt. Hast du Geschwister?=Tiene tres años. ¿Tienes hermanos?
Ben:Nein, aber ich habe einen Hund!=No, ¡pero tengo un perro!`,
q:`¿Quién es Jonas?=El hermano de Laura,El marido de Laura,El hijo de Laura
¿Cuántos años tiene la niña?=Tres,Dos,Ocho
¿Qué tiene Ben?=Un perro,Dos hermanos,Un gato`});

U({id:'sachen',t:'Cosas y artículos',de:'Der, die, das',can:'Nombrar objetos con su género y decir que algo no lo es',
w:`der Tisch/die Tische=la mesa
der Stuhl/die Stühle=la silla
die Tasche/die Taschen=el bolso
das Buch/die Bücher=el libro
das Heft/die Hefte=el cuaderno
der Stift/die Stifte=el boli
das Handy/die Handys=el móvil
der Computer/die Computer=el ordenador
der Schlüssel/die Schlüssel=la llave
die Uhr/die Uhren=el reloj
die Brille/die Brillen=las gafas
die Lampe/die Lampen=la lámpara
das Bild/die Bilder=el cuadro, la imagen
die Tür/die Türen=la puerta
das Fenster/die Fenster=la ventana
das Auto/die Autos=el coche
das Wort/die Wörter=la palabra
die Frage/die Fragen=la pregunta
neu=nuevo
kaputt=roto
schön=bonito
teuer=caro
billig=barato
kein=ningún, no (con sustantivos)`,
s:`Was ist das?=¿Qué es esto?
Das ist ein Buch.=Esto es un libro.
Das ist kein Stift.=Esto no es un boli.
Der Tisch ist neu.=La mesa es nueva.
Die Lampe ist kaputt.=La lámpara está rota.
Wo ist mein Schlüssel?=¿Dónde está mi llave?
Das Auto ist sehr teuer.=El coche es muy caro.
Die Stühle sind billig.=Las sillas son baratas.
Ist das deine Tasche?=¿Es ese tu bolso?
Nein, das ist nicht meine Tasche.=No, ese no es mi bolso.
Das Bild ist schön.=El cuadro es bonito.
Ich habe eine Frage.=Tengo una pregunta.`,
gt:'Tres géneros: der, die, das',
g:['El alemán tiene masculino (*der*), femenino (*die*) y neutro (*das*). El género casi nunca coincide con el español: la mesa es *der Tisch*. Aprende cada palabra con su artículo. En esta app, der es azul, die es rojo y das es amarillo.',
[['','masculino','femenino','neutro','plural'],['el / la','der','die','das','die'],['un / una','ein','eine','ein','sin artículo'],['ningún','kein','keine','kein','keine']],
'Pistas útiles: *-ung, -heit, -keit, -schaft, -ion* y casi todo lo que acaba en -e son femeninos (con excepciones como *der Name, der Käse, das Auge*). *-chen* y *-lein* son neutros.',
'Todos los sustantivos se escriben con mayúscula: *der Tisch, das Buch*.',
'Para negar un sustantivo con «un» o sin artículo usa *kein*: *Das ist kein Buch*. Para lo demás, *nicht*: *Das ist nicht mein Buch*.'],
d:`___ Tisch ist groß.=Der,Die,Das=La mesa es grande.=Tisch es masculino: der.
___ Lampe ist neu.=Die,Der,Das=La lámpara es nueva.=Lampe acaba en -e: femenino.
___ Buch ist gut.=Das,Der,Die=El libro es bueno.=Buch es neutro: das.
Das ist ___ Tasche.=eine,ein,einen=Esto es un bolso.=die Tasche: eine.
Das ist ___ Stift, das ist ein Handy.=kein,keine,nicht=Esto no es un boli, es un móvil.=Se niega un sustantivo con kein. der Stift: sin -e.
Das ist ___ mein Auto.=nicht,kein,keine=Ese no es mi coche.=Delante de un posesivo se niega con nicht.
Die ___ sind teuer.=Stühle,Stuhl,Stuhle=Las sillas son caras.=El plural de Stuhl es Stühle.
Wo sind die ___?=Bücher,Buch,Buchs=¿Dónde están los libros?=El plural de Buch es Bücher.`,
lt:'¿Dónde están mis llaves?',
l:`Tim:Wo ist mein Schlüssel?=¿Dónde está mi llave?
Nora:Ist das dein Schlüssel?=¿Es esa tu llave?
Tim:Nein, das ist nicht mein Schlüssel. Das ist dein Schlüssel.=No, esa no es mi llave. Esa es tu llave.
Nora:Und die Tasche hier?=¿Y este bolso de aquí?
Tim:Ja, das ist meine Tasche!=¡Sí, es mi bolso!
Nora:Da ist ein Buch, ein Handy und eine Brille.=Ahí hay un libro, un móvil y unas gafas.
Tim:Und der Schlüssel! Danke!=¡Y la llave! ¡Gracias!`,
q:`¿Qué busca Tim?=Su llave,Su móvil,Sus gafas
¿Dónde estaba?=En el bolso,En la mesa,En el coche
¿Qué más había dentro?=Un libro,Un cuaderno,Un reloj`});

U({id:'essen',t:'Comida y bebida',de:'Ich möchte ein Brot',can:'Decir qué comes, qué bebes y qué te gusta',
w:`essen=comer
trinken=beber
kaufen=comprar
möchten=querer, gustar (educado)
das Brot/die Brote=el pan
das Brötchen/die Brötchen=el panecillo
der Käse=el queso
die Butter=la mantequilla
das Ei/die Eier=el huevo
das Fleisch=la carne
der Fisch/die Fische=el pescado
der Reis=el arroz
das Gemüse=la verdura
das Obst=la fruta
der Apfel/die Äpfel=la manzana
die Kartoffel/die Kartoffeln=la patata
der Kuchen/die Kuchen=la tarta, el bizcocho
das Wasser=el agua
der Kaffee=el café
der Tee=el té
die Milch=la leche
der Saft/die Säfte=el zumo
das Frühstück=el desayuno
der Hunger=el hambre
der Durst=la sed
lecker=rico, sabroso
gern=con gusto`,
s:`Ich trinke Kaffee mit Milch.=Bebo café con leche.
Möchtest du einen Apfel?=¿Quieres una manzana?
Ich habe Hunger.=Tengo hambre.
Er isst kein Fleisch.=Él no come carne.
Wir kaufen Brot und Käse.=Compramos pan y queso.
Was isst du zum Frühstück?=¿Qué desayunas?
Der Kuchen ist lecker.=La tarta está rica.
Ich möchte ein Wasser, bitte.=Quiero un agua, por favor.
Trinkst du gern Tee?=¿Te gusta beber té?
Ich esse gern Fisch.=Me gusta comer pescado.
Sie kauft ein Brötchen und einen Saft.=Ella compra un panecillo y un zumo.
Haben Sie Durst?=¿Tiene usted sed?`,
gt:'El acusativo: der pasa a den',
g:['El objeto directo, lo que comes, compras o tienes, va en acusativo. La buena noticia: solo cambia el masculino.',
[['','masculino','femenino','neutro','plural'],['nominativo','der / ein','die / eine','das / ein','die'],['acusativo','den / einen','die / eine','das / ein','die']],
'*Der Apfel ist gut* (la manzana es el sujeto). *Ich esse den Apfel* (la manzana es lo que como). También cambian *meinen* y *keinen*.',
'*essen* cambia la vocal: *ich esse, du isst, er isst*. *möchten*: *ich möchte, du möchtest, er möchte*.',
'Para decir que te gusta hacer algo, pon *gern* tras el verbo: *Ich trinke gern Tee*.'],
d:`Ich esse ___ Apfel.=einen,ein,eine=Como una manzana.=der Apfel es objeto directo: einen.
Sie trinkt ___ Milch.=die,den,der=Ella se bebe la leche.=El femenino no cambia en acusativo.
Wir kaufen ___ Brot.=ein,einen,eine=Compramos un pan.=das Brot: el neutro no cambia.
Ich habe ___ Hunger.=keinen,kein,keine=No tengo hambre.=der Hunger en acusativo: keinen.
Du ___ viel Obst.=isst,esst,esse=Comes mucha fruta.=essen cambia a i en du y er.
Er ___ einen Tee.=möchte,möchtet,möchtest=Él quiere un té.=Con er, möchte sin -t.
Ich trinke ___ Kaffee.=gern,gut,viele=Me gusta beber café.=gern tras el verbo indica que te gusta.
Kaufst du ___ Kuchen?=den,der,das=¿Compras la tarta?=der Kuchen en acusativo: den.`,
lt:'El desayuno',
l:`Mama:Guten Morgen! Hast du Hunger?=¡Buenos días! ¿Tienes hambre?
Leo:Ja! Was essen wir?=¡Sí! ¿Qué comemos?
Mama:Wir haben Brötchen, Butter und Käse.=Tenemos panecillos, mantequilla y queso.
Leo:Ich möchte ein Ei, bitte.=Quiero un huevo, por favor.
Mama:Gut. Und was möchtest du trinken?=Vale. ¿Y qué quieres beber?
Leo:Einen Saft. Ich trinke keine Milch.=Un zumo. No bebo leche.
Mama:Ich weiß. Und ich trinke einen Kaffee!=Lo sé. ¡Y yo me tomo un café!`,
q:`¿Qué quiere comer Leo?=Un huevo,Queso,Fruta
¿Qué no bebe Leo?=Leche,Zumo,Agua
¿Qué toma la madre?=Un café,Un té,Un zumo`});

U({id:'restaurant',t:'Restaurante y compras',de:'Die Rechnung, bitte!',can:'Pedir, preguntar precios y pagar',
w:`das Restaurant/die Restaurants=el restaurante
der Kellner/die Kellner=el camarero
die Speisekarte/die Speisekarten=la carta
die Rechnung/die Rechnungen=la cuenta
die Suppe/die Suppen=la sopa
der Salat/die Salate=la ensalada
das Bier/die Biere=la cerveza
der Wein/die Weine=el vino
der Supermarkt/die Supermärkte=el supermercado
der Markt/die Märkte=el mercado
die Bäckerei/die Bäckereien=la panadería
das Geld=el dinero
der Euro/die Euro=el euro
der Preis/die Preise=el precio
das Kilo=el kilo
die Flasche/die Flaschen=la botella
das Stück/die Stücke=el trozo
bestellen=pedir (en un bar)
bezahlen=pagar
kosten=costar
nehmen=tomar, coger
brauchen=necesitar
zusammen=juntos
getrennt=por separado
frei=libre
wie viel=cuánto
nur=solo
noch=todavía, además`,
s:`Ich möchte bestellen, bitte.=Quiero pedir, por favor.
Was kostet das?=¿Cuánto cuesta esto?
Das macht zwölf Euro.=Son doce euros.
Die Rechnung, bitte!=¡La cuenta, por favor!
Ich nehme die Suppe.=Tomo la sopa.
Ist der Tisch noch frei?=¿La mesa está libre todavía?
Zusammen oder getrennt?=¿Junto o por separado?
Wir brauchen eine Flasche Wasser.=Necesitamos una botella de agua.
Was nehmen Sie?=¿Qué va a tomar usted?
Ein Kilo Kartoffeln, bitte.=Un kilo de patatas, por favor.
Wie viel kosten die Äpfel?=¿Cuánto cuestan las manzanas?
Kann ich mit Karte bezahlen?=¿Puedo pagar con tarjeta?`,
gt:'Pedir con educación y hablar de precios',
g:['*möchte* es la forma educada de pedir. *Ich will* suena brusco en un bar.',
[['Quieres decir','Alemán'],['Quiero...','Ich möchte... / Ich hätte gern...'],['Tomo...','Ich nehme...'],['Para mí...','Für mich..., bitte.'],['¿Cuánto cuesta?','Was kostet das?']],
'Los precios: 3,50 € se lee *drei Euro fünfzig*. La palabra Euro no cambia en plural.',
'Tras cantidades no se pone «de»: *ein Kilo Äpfel, eine Flasche Wasser, ein Stück Kuchen*.',
'*nehmen* es irregular: *ich nehme, du nimmst, er nimmt*. *kosten* usa *kostet* con una cosa y *kosten* con varias.'],
d:`Ich ___ gern einen Kaffee.=hätte,habe,bin=Querría un café.=Ich hätte gern es la fórmula educada para pedir.
Was ___ die Suppe?=kostet,kosten,kostest=¿Cuánto cuesta la sopa?=Una sola cosa: kostet.
Was ___ die Äpfel?=kosten,kostet,koste=¿Cuánto cuestan las manzanas?=Varias cosas: kosten.
Er ___ den Fisch.=nimmt,nehmt,nehmen=Él toma el pescado.=nehmen cambia a nimmt con er.
Ich nehme ___ Salat.=den,der,das=Tomo la ensalada.=der Salat en acusativo: den.
Eine Flasche ___, bitte.=Wasser,von Wasser,das Wasser=Una botella de agua, por favor.=Tras una cantidad no se pone «de».
Wir möchten ___.=bezahlen,bezahlt,bezahle=Queremos pagar.=Con möchten, el otro verbo va al final en infinitivo.
Du ___ die Suppe, oder?=nimmst,nehmst,nimmt=Tomas la sopa, ¿no?=nehmen cambia a nimmst con du.`,
lt:'Una mesa para dos',
l:`Gast:Guten Abend! Ist der Tisch frei?=¡Buenas noches! ¿Está libre la mesa?
Kellner:Ja, bitte! Hier ist die Speisekarte.=¡Sí, adelante! Aquí tiene la carta.
Gast:Ich nehme die Suppe und einen Salat.=Tomo la sopa y una ensalada.
Kellner:Und was möchten Sie trinken?=¿Y qué quiere beber?
Gast:Ein Wasser, bitte.=Un agua, por favor.
Kellner:Sehr gern!=¡Con mucho gusto!
Gast:Entschuldigung! Die Rechnung, bitte.=¡Perdone! La cuenta, por favor.
Kellner:Das macht vierzehn Euro fünfzig.=Son catorce euros con cincuenta.`,
q:`¿Qué come el cliente?=Sopa y ensalada,Pescado y sopa,Solo ensalada
¿Qué bebe?=Agua,Vino,Cerveza
¿Cuánto paga?=14,50 €;40,50 €;14,15 €`});

U({id:'zeit',t:'La hora y tu día',de:'Wie spät ist es?',can:'Decir la hora, los días y contar tu rutina',
w:`der Tag/die Tage=el día
die Woche/die Wochen=la semana
der Montag=el lunes
der Dienstag=el martes
der Mittwoch=el miércoles
der Donnerstag=el jueves
der Freitag=el viernes
der Samstag=el sábado
der Sonntag=el domingo
heute=hoy
morgen=mañana
jetzt=ahora
spät=tarde
früh=temprano
halb=media (hora)
das Viertel=el cuarto
aufstehen=levantarse
anfangen=empezar
einkaufen=hacer la compra
anrufen=llamar por teléfono
fernsehen=ver la tele
schlafen=dormir
gehen=ir (a pie)
immer=siempre
manchmal=a veces
nie=nunca
wann=cuándo
das Wochenende/die Wochenenden=el fin de semana`,
s:`Wie spät ist es?=¿Qué hora es?
Es ist halb acht.=Son las siete y media.
Ich stehe um sieben Uhr auf.=Me levanto a las siete.
Am Montag arbeite ich.|Ich arbeite am Montag.=El lunes trabajo.
Wann fängt der Film an?=¿Cuándo empieza la película?
Es ist Viertel nach drei.=Son las tres y cuarto.
Heute kaufe ich ein.|Ich kaufe heute ein.=Hoy hago la compra.
Sie ruft ihre Mutter an.=Ella llama a su madre.
Am Wochenende schlafe ich lange.|Ich schlafe am Wochenende lange.=El fin de semana duermo mucho.
Er sieht nie fern.=Él nunca ve la tele.
Ich arbeite von neun bis fünf Uhr.=Trabajo de nueve a cinco.
Gehst du morgen ins Kino?=¿Vas mañana al cine?`,
gt:'La hora y los verbos que se parten',
g:['Cuidado con *halb*: cuenta hacia la hora siguiente. *halb acht* son las siete y media, no las ocho y media.',
[['Hora','En la calle'],['3:00','drei Uhr'],['3:15','Viertel nach drei'],['3:30','halb vier'],['3:45','Viertel vor vier'],['3:50','zehn vor vier']],
'Preposiciones de tiempo: *um* con horas (*um acht Uhr*), *am* con días (*am Montag*), *im* con meses, *von... bis...* para «de... a...».',
'Los verbos separables se parten: el prefijo se va al final. *aufstehen*: *Ich stehe um sieben auf*. *einkaufen*: *Wir kaufen heute ein*.',
'Si empiezas por el tiempo, el verbo sigue segundo y el sujeto pasa detrás: *Heute kaufe ich ein*.'],
d:`Es ist 7:30: Es ist halb ___.=acht,sieben,sechs=Son las siete y media.=halb cuenta hacia la hora siguiente.
Ich stehe um sieben ___.=auf,an,ein=Me levanto a las siete.=aufstehen: el prefijo auf va al final.
___ Montag arbeite ich.=Am,Um,Im=El lunes trabajo.=Con los días se usa am.
Der Kurs beginnt ___ neun Uhr.=um,am,im=El curso empieza a las nueve.=Con las horas se usa um.
Heute ___ ich ein.=kaufe,ich kaufe,einkaufe=Hoy hago la compra.=El verbo va en segunda posición.
Ich rufe dich morgen ___.=an,auf,ein=Te llamo mañana.=anrufen: el prefijo an va al final.
Es ist 8:45: Es ist Viertel ___ neun.=vor,nach,um=Son las nueve menos cuarto.=vor es antes de; nach, después de.
Der Film ___ um acht an.=fängt,fangt,fange=La película empieza a las ocho.=anfangen cambia a ä con du y er.`,
lt:'¿Quedamos?',
l:`Sofie:Hallo Max! Was machst du am Samstag?=¡Hola, Max! ¿Qué haces el sábado?
Max:Am Morgen kaufe ich ein. Warum?=Por la mañana hago la compra. ¿Por qué?
Sofie:Gehen wir ins Kino?=¿Vamos al cine?
Max:Gern! Wann fängt der Film an?=¡Con mucho gusto! ¿Cuándo empieza la película?
Sofie:Um halb neun.=A las ocho y media.
Max:Super. Ich rufe dich am Freitag an.=Genial. Te llamo el viernes.
Sofie:Gut, bis Samstag!=Vale, ¡hasta el sábado!`,
q:`¿A qué hora empieza la película?=A las 8:30,A las 9:30,A las 9:00
¿Qué hace Max el sábado por la mañana?=La compra,Dormir,Trabajar
¿Cuándo llama Max?=El viernes,El sábado,El domingo`});

U({id:'haus',t:'La casa',de:'Meine Wohnung',can:'Describir tu casa, sus habitaciones y muebles',
w:`das Haus/die Häuser=la casa
die Wohnung/die Wohnungen=el piso
das Zimmer/die Zimmer=la habitación
die Küche/die Küchen=la cocina
das Bad/die Bäder=el baño
das Schlafzimmer/die Schlafzimmer=el dormitorio
das Wohnzimmer/die Wohnzimmer=el salón
der Balkon/die Balkone=el balcón
der Garten/die Gärten=el jardín
das Bett/die Betten=la cama
der Schrank/die Schränke=el armario
das Sofa/die Sofas=el sofá
der Kühlschrank/die Kühlschränke=la nevera
die Dusche/die Duschen=la ducha
die Miete/die Mieten=el alquiler
der Nachbar/die Nachbarn=el vecino
hell=luminoso, claro
dunkel=oscuro
ruhig=tranquilo
laut=ruidoso
gemütlich=acogedor
es gibt=hay
oben=arriba
unten=abajo
suchen=buscar
finden=encontrar, parecer`,
s:`Meine Wohnung ist klein, aber gemütlich.=Mi piso es pequeño, pero acogedor.
Es gibt zwei Zimmer und eine Küche.=Hay dos habitaciones y una cocina.
Das Schlafzimmer ist sehr ruhig.=El dormitorio es muy tranquilo.
Gibt es einen Balkon?=¿Hay balcón?
Die Miete ist zu teuer.=El alquiler es demasiado caro.
Ich suche eine Wohnung.=Busco un piso.
Das Bad ist oben.=El baño está arriba.
Wir haben keinen Garten.=No tenemos jardín.
Der Kühlschrank ist kaputt.=La nevera está rota.
Wie findest du das Sofa?=¿Qué te parece el sofá?
Ich finde es schön.=Me parece bonito.
Meine Nachbarn sind laut.=Mis vecinos son ruidosos.`,
gt:'es gibt y los pronombres er, sie, es',
g:['*es gibt* significa «hay» y no cambia en plural. Va con acusativo: *Es gibt einen Balkon*.',
'Las cosas también son él, ella o ello, según su artículo.',
[['Palabra','Pronombre','Ejemplo'],['der Schrank','er','Er ist neu.'],['die Küche','sie','Sie ist hell.'],['das Bett','es','Es ist groß.'],['die Zimmer','sie','Sie sind klein.']],
'En acusativo solo cambia el masculino: *Ich finde ihn schön* (der Schrank), *Ich finde sie schön* (die Küche), *Ich finde es schön* (das Bett).',
'*zu* delante de un adjetivo es «demasiado»: *zu klein, zu teuer*.'],
d:`Es gibt ___ Balkon.=einen,ein,eine=Hay un balcón.=es gibt va con acusativo; der Balkon: einen.
Der Schrank ist neu. ___ ist groß.=Er,Es,Sie=El armario es nuevo. Es grande.=der Schrank se sustituye por er.
Die Küche ist klein, aber ___ ist hell.=sie,er,es=La cocina es pequeña, pero es luminosa.=die Küche se sustituye por sie.
Das Bett? Ich finde ___ gemütlich.=es,ihn,sie=¿La cama? Me parece cómoda.=das Bett: es.
Der Tisch? Ich finde ___ schön.=ihn,er,es=¿La mesa? Me parece bonita.=der Tisch en acusativo: ihn.
Die Miete ist ___ teuer.=zu,viel,mehr=El alquiler es demasiado caro.=zu + adjetivo es «demasiado».
___ es eine Dusche?=Gibt,Ist,Hat=¿Hay ducha?=«Hay» se dice es gibt; en pregunta, gibt es.
Hier ___ drei Zimmer.=gibt es,geben es,es gibt=Aquí hay tres habitaciones.=El verbo va segundo y no cambia en plural.`,
lt:'Visita al piso',
l:`Frau Lang:Guten Tag! Hier ist das Wohnzimmer.=¡Buenas! Aquí está el salón.
Marta:Oh, es ist sehr hell! Gibt es einen Balkon?=¡Oh, es muy luminoso! ¿Hay balcón?
Frau Lang:Ja, er ist klein, aber schön.=Sí, es pequeño, pero bonito.
Marta:Und wo ist das Bad?=¿Y dónde está el baño?
Frau Lang:Das Bad ist hier, mit Dusche.=El baño está aquí, con ducha.
Marta:Wie hoch ist die Miete?=¿De cuánto es el alquiler?
Frau Lang:Sechshundert Euro im Monat.=Seiscientos euros al mes.
Marta:Das ist nicht billig, aber ich finde die Wohnung gemütlich.=No es barato, pero el piso me parece acogedor.`,
q:`¿Cómo es el salón?=Luminoso,Oscuro,Ruidoso
¿Cuánto es el alquiler?=600 €,700 €,160 €
¿Qué hay en el piso?=Un balcón pequeño,Un jardín,Dos baños`});
