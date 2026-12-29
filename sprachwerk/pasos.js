// Sprachwerk · el orden en que se enseña todo.
// Cada línea es un paso: piezas nuevas separadas por «;» y, tras «#», frases cortas que solo usan lo ya enseñado.
// Una pieza sola («hallo») toma su traducción de curso1/curso2; con «=» se define aquí; tras «~» va una nota breve.
// Las frases y huecos del curso se colocan solos en el primer paso en que ya se conocen todas sus palabras.
const PASOS={
hallo:`hallo; tschüss; ja; nein # Hallo, Anna!=¡Hola, Anna! # Tschüss, Lukas!=¡Adiós, Lukas!
danke; bitte; ich; und # Ja, bitte.=Sí, por favor. # Nein, danke.=No, gracias. # Anna und ich=Anna y yo
ich bin=yo soy, yo estoy~Sirve para «soy» y para «estoy». El ich no se quita nunca.; müde; du; du bist=tú eres, tú estás # Ich bin Anna.=Soy Anna. # Ich bin müde.=Estoy cansado. # Du bist Lukas.=Tú eres Lukas.
guten Morgen; guten Tag; guten Abend; gute Nacht # Guten Morgen, Anna!=¡Buenos días, Anna! # Guten Tag, ich bin Lukas.=Buenas, soy Lukas. # Ich bin müde. Gute Nacht!=Estoy cansado. ¡Buenas noches!
ich heiße=yo me llamo; du heißt=tú te llamas; wie; der Name~Todos los sustantivos se escriben con mayúscula. # Und wie heißt du?=¿Y tú cómo te llamas? # Guten Tag, ich heiße Anna.=Buenas, me llamo Anna.
wer; das ist=este es, esto es; gut; schlecht # Wer ist das?=¿Quién es ese? # Das ist Anna.=Esta es Anna. # Das ist gut.=Esto es bueno.
der Herr; die Frau; Sie~Con mayúscula es «usted». Úsalo con adultos que no conoces.; Sie sind=usted es, usted está # Sie sind Frau Weber.=Usted es la señora Weber. # Wer ist Herr Braun?=¿Quién es el señor Braun?
bis morgen; auf Wiedersehen; Sie heißen=usted se llama # Danke und auf Wiedersehen!=¡Gracias y adiós!
wie geht es dir=cómo estás~Literalmente: «¿cómo te va?».; mir geht es gut=yo estoy bien; nicht=no (niega el verbo)~nein responde a una pregunta. nicht niega una frase.; nicht so gut=no muy bien # Ich bin nicht müde.=No estoy cansado. # Gut, danke. Und dir?=Bien, gracias. ¿Y tú?
wir sind=nosotros somos, estamos; ihr seid=vosotros sois, estáis # Wir sind Anna und Lukas.=Somos Anna y Lukas. # Ihr seid nicht müde.=No estáis cansados.`,
ich:`ich komme=yo vengo~Con ich, el verbo acaba en -e.; aus; Spanien; Deutschland # Ich komme aus Deutschland.=Vengo de Alemania.
woher; du kommst=tú vienes~Con du, el verbo acaba en -st.; Österreich; auch # Du kommst aus Österreich.=Tú vienes de Austria. # Ich komme auch aus Spanien.=Yo también vengo de España.
ich wohne=yo vivo; in; hier; wo # Ich wohne hier.=Vivo aquí. # Wo bist du?=¿Dónde estás?
du wohnst=tú vives; die Stadt; das Land; was # Wohnst du hier?=¿Vives aquí? # Du wohnst auch in Berlin.=Tú también vives en Berlín.
ich lerne=yo aprendo; ich spreche=yo hablo; Deutsch; Spanisch # Ich spreche Spanisch.=Hablo español. # Ich spreche auch Deutsch.=También hablo alemán.
du sprichst=tú hablas~La e cambia a i con du y con er.; Englisch; ein bisschen; sehr gut=muy bien # Sprichst du Englisch?=¿Hablas inglés? # Ich spreche ein bisschen Deutsch.=Hablo un poco de alemán. # Du sprichst sehr gut Deutsch.=Hablas muy bien alemán.
kommen~La forma con -en es el infinitivo. También se usa con wir, sie y Sie.; wohnen; sprechen; lernen # Woher kommen Sie?=¿De dónde viene usted? # Wir wohnen in Wien.=Vivimos en Viena.
er=él; er kommt=él viene~Con er, el verbo acaba en -t.; er wohnt=él vive; er spricht=él habla # Er kommt aus Deutschland.=Él viene de Alemania. # Er ist nicht hier.=Él no está aquí.
sie=ella~Con minúscula es «ella» y con mayúscula, «usted».; sie kommt=ella viene; die Schweiz; aus der Schweiz=de Suiza # Sie kommt aus Österreich.=Ella viene de Austria. # Sie wohnt hier.=Ella vive aquí.
machen; du machst=tú haces; arbeiten; ich arbeite=yo trabajo # Ich arbeite hier.=Trabajo aquí. # Was machst du?=¿Qué haces?
du arbeitest=tú trabajas~Se mete una -e- para poder pronunciarlo.; er arbeitet=él trabaja; ihr wohnt=vosotros vivís # Arbeitest du in Wien?=¿Trabajas en Viena? # Er arbeitet in Berlin.=Él trabaja en Berlín. # Wohnt ihr hier?=¿Vivís aquí?
die Sprache; welche Sprachen=qué idiomas # Er spricht auch Deutsch.=Él también habla alemán.`,
zahlen:`eins; zwei; drei; vier # Eins, zwei, drei!=¡Uno, dos, tres!
fünf; sechs; sieben; acht # Zwei und drei ist fünf.=Dos y tres son cinco. # Vier und vier ist acht.=Cuatro y cuatro son ocho.
neun; zehn; die Nummer; meine Nummer=mi número # Fünf und vier ist neun.=Cinco y cuatro son nueve. # Das ist meine Nummer.=Este es mi número.
die Telefonnummer; deine Nummer=tu número; wie ist=cuál es, cómo es # Wie ist deine Nummer?=¿Cuál es tu número?
elf; zwölf; sechzehn; siebzehn # Zehn und zwei ist zwölf.=Diez y dos son doce. # Zehn und sechs ist sechzehn.=Diez y seis son dieciséis.
zwanzig; das Jahr; alt; Jahre alt=años de edad~La edad se dice con sein: «soy veinte años viejo». # Ich bin zwölf Jahre alt.=Tengo doce años. # Er ist alt.=Él es viejo.
dreißig; vierzig; fünfzig; hundert # Er ist vierzig Jahre alt.=Él tiene cuarenta años. # Sie ist fünfzig.=Ella tiene cincuenta.
einundzwanzig~Primero la unidad: «uno y veinte».; einundvierzig=cuarenta y uno; vierundzwanzig=veinticuatro; siebzig=setenta # Ich bin einundzwanzig.=Tengo veintiuno.
die Straße; die Adresse; das Alter # Das ist meine Adresse.=Esta es mi dirección.
der Vorname; der Nachname; Ihr Name=su nombre (de usted); Ihre Adresse=su dirección (de usted) # Wie ist Ihr Name?=¿Cuál es su nombre? # Wie ist Ihre Adresse?=¿Cuál es su dirección?
buchstabieren; können Sie=puede usted; fünfunddreißig=treinta y cinco; dreiundfünfzig=cincuenta y tres # Können Sie das buchstabieren, bitte?=¿Puede deletrearlo, por favor?`,
familie:`die Mutter; der Vater; mein; meine=mi (con palabras die) # Das ist mein Vater.=Este es mi padre. # Meine Mutter heißt Anna.=Mi madre se llama Anna.
der Bruder; die Schwester; dein; deine=tu (con palabras die) # Ist das dein Bruder?=¿Es ese tu hermano? # Das ist meine Schwester.=Esta es mi hermana.
klein; groß; sehr=muy; der Hund # Mein Hund ist klein.=Mi perro es pequeño. # Dein Bruder ist sehr groß.=Tu hermano es muy alto.
ich habe=yo tengo; einen=un (lo que tienes, con palabras der)~der Bruder, pero ich habe einen Bruder.; eine=una; die Katze # Ich habe eine Katze.=Tengo un gato. # Ich habe einen Hund.=Tengo un perro.
du hast=tú tienes; er hat=él tiene; die Geschwister # Er hat einen Hund.=Él tiene un perro. # Hast du eine Katze?=¿Tienes un gato?
haben; das Kind; die Kinder=los hijos, los niños # Haben Sie Kinder?=¿Tiene usted hijos? # Das Kind ist klein.=El niño es pequeño.
ihr habt=vosotros tenéis; der Sohn; die Tochter # Wir haben einen Sohn.=Tenemos un hijo. # Meine Tochter ist drei Jahre alt.=Mi hija tiene tres años.
die Großmutter; der Großvater; die Eltern # Mein Großvater ist sehr alt.=Mi abuelo es muy viejo. # Meine Eltern wohnen in Spanien.=Mis padres viven en España.
sein Hund=su perro (de él); ihr Hund=su perro (de ella); seine Tochter=su hija (de él); ihre Tochter=su hija (de ella) # Das ist sein Hund.=Ese es su perro (de él). # Das ist ihre Tochter.=Esa es su hija (de ella).
der Mann; verheiratet; ledig; die Familie # Das ist meine Familie.=Esta es mi familia. # Mein Bruder ist ledig.=Mi hermano está soltero.
der Freund; die Freundin; die Freunde=los amigos; das sind=estos son; aber # Das ist mein Freund.=Este es mi amigo. # Ich bin müde, aber es geht mir gut.=Estoy cansado, pero estoy bien.`,
sachen:`der Tisch; die Lampe; das Buch; neu # Mein Buch ist neu.=Mi libro es nuevo.
ein=un, una (con der y das); der Stift; das Handy; die Tasche # Das ist ein Handy.=Esto es un móvil. # Hast du ein Buch?=¿Tienes un libro?
kaputt; schön; das Bild; die Uhr # Meine Uhr ist kaputt.=Mi reloj está roto. # Das ist schön!=¡Qué bonito!
kein~Niega un sustantivo. nicht niega todo lo demás.; keine=ninguna, no (con palabras die); das Heft; die Brille # Das ist keine Uhr.=Esto no es un reloj. # Ich habe kein Handy.=No tengo móvil.
der Schlüssel; der Computer; die Tür # Der Computer ist neu.=El ordenador es nuevo. # Das ist nicht mein Schlüssel.=Esa no es mi llave.
das Auto; teuer; billig # Das Handy ist billig.=El móvil es barato. # Mein Auto ist nicht neu.=Mi coche no es nuevo.
der Stuhl; die Stühle=las sillas~Cada palabra tiene su plural: apréndelo con ella.; die Bücher=los libros # Die Bücher sind neu.=Los libros son nuevos.
das Fenster; das Wort; die Frage; da=ahí # Da ist das Fenster.=Ahí está la ventana. # Hast du eine Frage?=¿Tienes una pregunta?`,
essen:`trinken; das Wasser; der Kaffee; die Milch # Ich trinke Wasser.=Bebo agua. # Er trinkt Kaffee.=Él bebe café.
essen; das Brot; der Käse; du isst=tú comes # Ich esse Brot.=Como pan. # Du isst Käse.=Comes queso.
der Apfel; er isst=él come; das Obst; lecker # Sie isst einen Apfel.=Ella come una manzana. # Das Obst ist lecker.=La fruta está rica.
ich möchte=yo quiero (educado); du möchtest=tú quieres; der Tee; das Ei # Ich möchte einen Tee.=Quiero un té. # Möchtest du ein Ei?=¿Quieres un huevo?
kaufen; der Saft; das Brötchen; die Butter # Ich kaufe Butter.=Compro mantequilla. # Wir kaufen einen Saft.=Compramos un zumo.
gern~Detrás del verbo: te gusta hacerlo.; der Fisch; das Fleisch; mit=con # Ich trinke gern Milch.=Me gusta beber leche. # Ich esse Brot mit Käse.=Como pan con queso.
der Hunger; der Durst; keinen=ningún, no (con palabras der) # Hast du Hunger?=¿Tienes hambre? # Ich habe Durst.=Tengo sed.
der Kuchen; den=el (lo que comes o compras)~Solo cambia el masculino: der pasa a den.; das Gemüse; viel=mucho # Ich esse den Kuchen.=Me como la tarta. # Er isst viel Gemüse.=Él come mucha verdura.
das Frühstück; zum Frühstück=para desayunar; der Reis; die Kartoffel # Er isst Reis mit Gemüse.=Él come arroz con verdura. # Zum Frühstück trinke ich Tee.=Para desayunar bebo té.
möchten; ich weiß=yo sé # Möchten Sie Reis?=¿Quiere usted arroz? # Ja, ich weiß.=Sí, lo sé.`,
restaurant:`die Suppe; der Salat; nehmen; das Restaurant # Wir nehmen den Fisch.=Tomamos el pescado. # Das Restaurant ist gut.=El restaurante es bueno.
kosten; der Euro; wie viel; nur # Das kostet nur zwei Euro.=Esto cuesta solo dos euros. # Wie viel kostet das Brot?=¿Cuánto cuesta el pan?
die Rechnung; bezahlen; bestellen; der Kellner # Wir bezahlen die Rechnung.=Pagamos la cuenta. # Möchten Sie bestellen?=¿Quiere usted pedir?
die Speisekarte; frei; noch; der Wein # Die Speisekarte, bitte!=¡La carta, por favor! # Ist das noch frei?=¿Está libre todavía?
du nimmst=tú tomas~nehmen es irregular con du y er.; er nimmt=él toma; das Bier; oder # Nimmst du Wein oder Bier?=¿Tomas vino o cerveza? # Er nimmt die Suppe.=Él toma la sopa.
zusammen; getrennt; das macht=son (al pagar); vierzehn=catorce # Das macht vierzehn Euro.=Son catorce euros. # Wir bezahlen zusammen.=Pagamos juntos.
brauchen; die Flasche; das Kilo; das Stück # Ein Stück Kuchen, bitte.=Un trozo de tarta, por favor. # Ich brauche ein Kilo Äpfel.=Necesito un kilo de manzanas.
das Geld; kann ich=puedo; mit Karte=con tarjeta; ich hätte gern=querría # Ich habe kein Geld.=No tengo dinero. # Ich hätte gern einen Kaffee.=Querría un café.
der Supermarkt; der Markt; die Bäckerei; der Preis # Wo ist die Bäckerei?=¿Dónde está la panadería? # Der Preis ist gut.=El precio es bueno.`,
zeit:`heute; morgen; jetzt; der Tag # Ich arbeite heute nicht.=Hoy no trabajo. # Er kommt morgen.=Él viene mañana.
wie spät ist es=qué hora es; es ist acht Uhr=son las ocho; spät; früh # Es ist neun Uhr.=Son las nueve. # Es ist spät.=Es tarde.
um acht Uhr=a las ocho; wann; schlafen; gehen # Wann kommst du?=¿Cuándo vienes? # Wir gehen um neun Uhr.=Nos vamos a las nueve.
halb; Viertel nach=y cuarto; Viertel vor=menos cuarto; halb acht=las siete y media~halb cuenta hacia la hora siguiente. # Es ist halb zehn.=Son las nueve y media. # Es ist Viertel vor zwei.=Son las dos menos cuarto.
der Montag; der Freitag; am Montag=el lunes (cuándo); die Woche # Am Freitag lerne ich Deutsch.=El viernes aprendo alemán. # Kommst du am Montag?=¿Vienes el lunes?
der Samstag; der Sonntag; das Wochenende; lange=mucho rato # Am Sonntag schlafe ich lange.=El domingo duermo mucho rato. # Was machst du am Samstag?=¿Qué haces el sábado?
der Dienstag; der Mittwoch; der Donnerstag; von neun bis fünf=de nueve a cinco # Am Mittwoch arbeite ich nicht.=El miércoles no trabajo.
aufstehen~Es un verbo que se parte: auf se va al final.; ich stehe auf=yo me levanto; immer; das Viertel # Ich stehe immer früh auf.=Siempre me levanto temprano.
einkaufen; ich kaufe ein=yo hago la compra; manchmal # Manchmal kaufe ich am Samstag ein.=A veces hago la compra el sábado.
anrufen; er ruft an=él llama por teléfono; dich=te, a ti # Ich rufe dich heute an.=Te llamo hoy.
fernsehen; er sieht fern=él ve la tele; nie # Ich sehe manchmal fern.=A veces veo la tele.
anfangen; es fängt an=empieza; der Film; der Kurs beginnt=el curso empieza # Der Film fängt jetzt an.=La película empieza ahora.
du gehst=tú vas; ins Kino=al cine; warum=por qué; super=genial # Wir gehen heute ins Kino.=Hoy vamos al cine. # Das ist super!=¡Es genial!`,
haus:`das Haus; die Wohnung; das Zimmer; hell # Das Zimmer ist hell.=La habitación es luminosa. # Das ist mein Haus.=Esta es mi casa.
es gibt; die Küche; das Bad; der Balkon # Es gibt eine Küche.=Hay una cocina. # Das Bad ist klein.=El baño es pequeño.
suchen; gemütlich; dunkel; der Garten # Das Zimmer ist dunkel.=La habitación es oscura. # Ich suche mein Handy.=Busco mi móvil.
das Schlafzimmer; das Wohnzimmer; ruhig; laut # Das Wohnzimmer ist laut.=El salón es ruidoso.
oben; unten; die Dusche; der Nachbar # Die Küche ist unten.=La cocina está abajo. # Mein Nachbar ist sehr laut.=Mi vecino es muy ruidoso.
das Bett; der Schrank; das Sofa; finden # Ich finde das Bett gemütlich.=La cama me parece cómoda.
ihn=lo, a él; der Kühlschrank; die Miete; zu teuer=demasiado caro # Das Auto ist zu teuer.=El coche es demasiado caro. # Das Zimmer ist zu klein.=La habitación es demasiado pequeña.
wie hoch ist=de cuánto es; sechshundert=seiscientos; im Monat=al mes # Die Miete ist sechshundert Euro.=El alquiler son seiscientos euros.`,
stadt:`Entschuldigung; der Bahnhof; die Apotheke; die Post # Ich suche die Post.=Busco correos.
links; rechts; geradeaus; gehen Sie=vaya usted # Gehen Sie links!=¡Vaya a la izquierda! # Die Post ist rechts.=Correos está a la derecha.
dann; die Ampel; an der Ampel=en el semáforo; der Weg # An der Ampel links.=En el semáforo, a la izquierda.
das Museum; das Krankenhaus; weit; in der Nähe # Ist das weit?=¿Está lejos? # Gibt es ein Museum in der Nähe?=¿Hay un museo cerca?
der Park; im Park=en el parque; die Schule; in der Schule=en la escuela~Cuando algo está en un sitio: die pasa a der, y der o das pasan a dem. # Die Kinder sind in der Schule.=Los niños están en la escuela.
neben; die Bank; neben der Post=al lado de correos; die Kirche # Die Kirche ist neben der Schule.=La iglesia está al lado de la escuela.
vor; hinter; dem=el (dónde está, con der y das); die Haltestelle # Das Auto ist vor dem Haus.=El coche está delante de la casa. # Der Garten ist hinter dem Haus.=El jardín está detrás de la casa.
auf; unter; es steht=está (de pie); es liegt=está (tumbado) # Das Handy liegt auf dem Tisch.=El móvil está encima de la mesa. # Der Hund ist unter dem Tisch.=El perro está debajo de la mesa.
zwischen; der Platz; die Brücke; am Bahnhof=en la estación; einem=un (dónde está) # Wir sind am Bahnhof.=Estamos en la estación. # Die Brücke ist alt.=El puente es viejo.
fünf Minuten=cinco minutos; vielen Dank=muchas gracias # Nur fünf Minuten!=¡Solo cinco minutos! # Vielen Dank, Frau Weber!=¡Muchas gracias, señora Weber!`,
reise:`der Zug; der Bus; fahren~En vehículo. A pie es gehen.; nach Berlin=a Berlín # Der Zug ist neu.=El tren es nuevo. # Ich fahre nach Wien.=Voy a Viena.
mit dem Zug=en tren; die U-Bahn; mit der U-Bahn=en metro; er fährt=él va (en vehículo) # Er fährt mit dem Zug.=Él va en tren.
die Fahrkarte; einfach; hin und zurück; das Gleis # Ich brauche eine Fahrkarte.=Necesito un billete.
abfahren; er fährt ab=sale; ankommen; er kommt an=llega # Der Bus fährt um acht Uhr ab.=El autobús sale a las ocho.
die Verspätung; pünktlich; warten # Der Bus ist pünktlich.=El autobús es puntual. # Wir warten hier.=Esperamos aquí.
zu Fuß; das Hotel; zum Hotel=al hotel # Ich gehe zu Fuß.=Voy a pie. # Das Hotel ist nicht weit.=El hotel no está lejos.
das Fahrrad; mit dem Fahrrad=en bici; zur Arbeit=al trabajo # Er fährt mit dem Fahrrad.=Él va en bici.
nach Hause=a casa; schnell; langsam; das Flugzeug # Das Flugzeug ist schnell.=El avión es rápido. # Ich gehe jetzt nach Hause.=Ahora me voy a casa.
fliegen; der Flughafen; der Koffer # Wo ist mein Koffer?=¿Dónde está mi maleta? # Wir fliegen nach Spanien.=Volamos a España.
umsteigen; einsteigen; muss ich=tengo que # Muss ich lange warten?=¿Tengo que esperar mucho rato?
der Urlaub; die Reise; der Ausweis; neunundfünfzig=cincuenta y nueve # Ihr Ausweis, bitte!=¡Su documento, por favor! # Ich brauche Urlaub.=Necesito vacaciones.`,
arbeit:`der Lehrer~Las profesiones van sin artículo: ich bin Lehrer.; die Lehrerin; der Arzt; die Ärztin # Meine Schwester ist Lehrerin.=Mi hermana es profesora.
der Beruf; von Beruf=de profesión; die Arbeit; die Firma # Die Firma ist sehr groß.=La empresa es muy grande.
der Koch; der Verkäufer; als Koch=de cocinero; als Verkäuferin=de vendedora # Mein Bruder ist Koch.=Mi hermano es cocinero.
der Chef; nett=majo, amable; der Kollege; das Büro # Mein Kollege ist nett.=Mi compañero es majo. # Das Büro ist oben.=La oficina está arriba.
müssen; ich muss=yo tengo que~El otro verbo se va al final, en infinitivo.; du musst=tú tienes que; er muss=él tiene que # Ich muss arbeiten.=Tengo que trabajar. # Er muss heute einkaufen.=Él tiene que hacer la compra hoy.
können; ich kann=yo puedo, yo sé; du kannst=tú puedes; er kann=él puede # Ich kann Deutsch sprechen.=Sé hablar alemán. # Kannst du kommen?=¿Puedes venir?
helfen; mir=me, a mí; ihr könnt=vosotros podéis # Wir helfen gern.=Ayudamos con gusto.
wollen; ich will=yo quiero; du willst=tú quieres; werden=llegar a ser # Ich will schlafen.=Quiero dormir. # Willst du Lehrer werden?=¿Quieres ser profesor?
schreiben; der Brief; lesen; der Termin # Ich schreibe einen Brief.=Escribo una carta. # Ich lese gern.=Me gusta leer.
die Pause; die Stunde; am Tag=al día; der Student # Wir machen eine Pause.=Hacemos una pausa.
der Schüler; verdienen; fertig; arbeitslos # Ich bin fertig.=He terminado. # Mein Freund ist arbeitslos.=Mi amigo está en paro.
die Studentin=la estudiante; mit uns=con nosotros # Kommst du mit uns?=¿Vienes con nosotros?`,
gesundheit:`der Kopf; der Bauch; es tut weh=duele; der Hals # Mein Hals tut weh.=Me duele la garganta.
das Auge; das Bein; der Fuß; sie tun weh=duelen # Meine Beine tun weh.=Me duelen las piernas.
krank; gesund; das Fieber; der Husten # Ich bin nicht krank.=No estoy enfermo. # Er hat Husten.=Él tiene tos.
die Schmerzen; Kopfschmerzen=dolor de cabeza; Halsschmerzen=dolor de garganta; seit wann=desde cuándo # Ich habe Kopfschmerzen.=Tengo dolor de cabeza.
der Arm; die Hand; der Rücken; das Ohr # Mein Rücken tut weh.=Me duele la espalda.
bleiben; trink=bebe (orden)~Para mandar a un amigo: la raíz sola.; bleib=quédate; im Bett=en la cama # Bleib hier!=¡Quédate aquí! # Trink Wasser!=¡Bebe agua!
die Tablette; das Medikament; nehmen Sie=tome usted; nimm=toma (orden) # Nimm einen Apfel!=¡Toma una manzana!
sollen; ich soll=yo debo (me lo han dicho); der Arzt sagt=el médico dice; rauchen # Ich soll viel schlafen.=Debo dormir mucho.
beim Arzt=en el médico; das Rezept; gute Besserung # Ich bin beim Arzt.=Estoy en el médico. # Hier ist das Rezept.=Aquí está la receta.
die Nase; der Mund; der Zahn; wehtun; geht nach Hause=id a casa # Mein Zahn tut weh.=Me duele un diente.
was fehlt Ihnen=qué le pasa a usted; seit drei Tagen=desde hace tres días # Ich bin seit drei Tagen krank.=Llevo tres días enfermo.`,
kleidung:`die Jacke; die Hose; rot; blau # Die Jacke ist rot.=La chaqueta es roja. # Meine Hose ist blau.=Mi pantalón es azul.
der Pullover; das Hemd; schwarz; weiß # Das Hemd ist weiß.=La camisa es blanca. # Der Pullover ist schwarz.=El jersey es negro.
der Rock; das Kleid; grün; gelb # Das Kleid ist grün.=El vestido es verde.
gefallen; es gefällt mir=me gusta~La cosa es el sujeto, igual que en español.; sie gefallen mir=me gustan; der Schuh # Das Kleid gefällt mir.=Me gusta el vestido.
die Farbe; die Größe; welcher; welches=qué, cuál (con palabras das) # Welcher Pullover ist neu?=¿Qué jersey es nuevo?
passen; es passt mir=me queda bien; ihm=le, a él; der Mantel # Die Hose passt mir.=El pantalón me queda bien.
anprobieren; das Geschäft; das T-Shirt; das rote T-Shirt=la camiseta roja # Ich möchte die Jacke anprobieren.=Quiero probarme la chaqueta.
anziehen; er zieht an=él se pone; tragen; eine schwarze Hose=un pantalón negro # Ich ziehe die Jacke an.=Me pongo la chaqueta.
der Hut; es steht dir gut=te sienta bien; lang; kurz # Die Hose ist zu lang.=El pantalón es demasiado largo. # Der Rock ist kurz.=La falda es corta.
braun; grau; die blaue Jacke=la chaqueta azul; natürlich; zweiundfünfzig=cincuenta y dos # Meine Schuhe sind braun.=Mis zapatos son marrones.`,
freizeit:`spielen; der Fußball; die Musik; hören; oft # Ich höre gern Musik.=Me gusta escuchar música. # Er spielt oft Fußball.=Él juega a menudo al fútbol.
schwimmen; tanzen; kochen; lieber~gern, lieber: me gusta, prefiero. # Ich koche gern.=Me gusta cocinar. # Ich tanze lieber.=Prefiero bailar.
am liebsten=lo que más; das Hobby; der Sport; Tennis=tenis # Mein Hobby ist Tennis.=Mi afición es el tenis. # Am liebsten schwimme ich.=Lo que más me gusta es nadar.
das Wetter; es regnet=llueve~El tiempo siempre se dice con es.; kalt; warm # Es ist kalt.=Hace frío. # Heute ist es warm.=Hoy hace calor.
die Sonne; die Sonne scheint=hace sol; der Regen; der Wind # Heute scheint die Sonne.=Hoy hace sol.
der Sommer; der Winter; im Sommer=en verano; wandern # Im Winter regnet es oft.=En invierno llueve a menudo.
der Schnee; es schneit=nieva; windig=ventoso; der Herbst # Heute schneit es.=Hoy nieva. # Im Herbst ist es windig.=En otoño hace viento.
treffen; du triffst=tú quedas con; der Frühling; in der Freizeit=en el tiempo libre # Ich treffe heute meine Freundin.=Hoy quedo con mi amiga.
er liest=él lee; der Monat; im Mai=en mayo # Er liest gern.=A él le gusta leer. # Im Mai ist es warm.=En mayo hace calor.
draußen; das Spiel; schade=qué pena # Die Kinder spielen draußen.=Los niños juegan fuera. # Das Spiel fängt jetzt an.=El partido empieza ahora.`,
gestern:`gestern; gemacht~Pasado: haben en segundo lugar y el participio al final.; gekauft; gelernt # Ich habe ein Buch gekauft.=He comprado un libro. # Gestern habe ich Deutsch gelernt.=Ayer aprendí alemán.
gearbeitet; gespielt; letzte Woche # Wir haben Tennis gespielt.=Hemos jugado al tenis. # Letzte Woche habe ich viel gearbeitet.=La semana pasada trabajé mucho.
gegessen; getrunken; schon; Pizza=pizza # Er hat einen Kaffee getrunken.=Él se ha bebido un café.
gesehen; gelesen; geschrieben; gesprochen # Ich habe das Buch gelesen.=He leído el libro. # Wir haben Deutsch gesprochen.=Hemos hablado alemán.
gefahren~Los verbos de ir a otro sitio van con sein.; gegangen; gekommen # Ich bin nach Hause gegangen.=Me he ido a casa. # Er ist mit dem Bus gekommen.=Él ha venido en autobús.
geblieben; zu Hause=en casa; aufgestanden; geschlafen # Ich habe gut geschlafen.=He dormido bien. # Ich bin zu Hause.=Estoy en casa.
ich war; du warst=tú eras, tú estabas; toll; das Konzert # Der Film war toll.=La película fue genial. # Gestern war ich müde.=Ayer estaba cansado.
ich hatte; wir hatten=nosotros teníamos; die Zeit; die Party # Hast du Zeit?=¿Tienes tiempo? # Ich hatte Hunger.=Tenía hambre.
getroffen; unsere=nuestros, nuestra; gekocht=cocinado; zuerst # Unsere Wohnung ist klein.=Nuestro piso es pequeño. # Er hat gut gekocht.=Él ha cocinado bien.
bezahlt=pagado~Con be- y ver- no se pone ge-.; langweilig; nichts=nada; wir waren=nosotros éramos, estábamos # Der Film war langweilig.=La película fue aburrida. # Ich habe nichts gegessen.=No he comido nada.`,
einladung:`der Geburtstag; alles Gute; zum Geburtstag=por el cumpleaños; feiern # Wir feiern heute.=Lo celebramos hoy. # Mein Geburtstag ist im Mai.=Mi cumpleaños es en mayo.
das Geschenk; für~Detrás va siempre el acusativo: für dich.; schenken; der Gast # Ich habe ein Geschenk.=Tengo un regalo. # Wir schenken ihm ein Buch.=Le regalamos un libro.
einladen; ich lade ein=yo invito; die Einladung; euch=os, a vosotros # Ich lade euch ein.=Os invito.
der erste; der dritte; am ersten Mai=el uno de mayo; am dritten Mai=el tres de mayo # Heute ist der erste Mai.=Hoy es uno de mayo.
das Datum; am zwanzigsten Juni=el veinte de junio; Weihnachten; der Glückwunsch # Am zwanzigsten Juni feiern wir.=El veinte de junio lo celebramos.
leider; denn~Da la razón y no cambia el orden.; vielleicht # Ich komme vielleicht.=Quizá vaya. # Leider habe ich keine Zeit.=Por desgracia no tengo tiempo.
mitbringen; etwas=algo; ohne; meinen=mi (con palabras der) # Möchtest du etwas trinken?=¿Quieres beber algo? # Ich komme ohne meinen Hund.=Voy sin mi perro.
dürfen; man darf=se puede; darf ich=puedo (permiso); parken=aparcar # Darf ich fernsehen?=¿Puedo ver la tele?
gegen; wissen; vergessen; ihren=su (de ella, con palabras der) # Sie sucht ihren Schlüssel.=Ella busca su llave.
liebe Grüße; bei mir=en mi casa; wir grillen=hacemos barbacoa # Wir grillen im Garten.=Hacemos barbacoa en el jardín.`};
// Palabras de las lecturas finales que no salen antes
const PASOLEC={
lec1:`liebe Oma=querida abuela; der Nachmittag=la tarde; in einem Café=en una cafetería; mich=me, a mí; besuchen=visitar`,
lec2:`keine Haustiere=mascotas no; ab dem ersten März=desde el uno de marzo; unser Restaurant=nuestro restaurante; rufen Sie uns an=llámenos; dreihundertfünfzig=trescientos cincuenta`,
lec3:`die Altstadt=el casco antiguo; es hat geregnet=ha llovido; wieder=otra vez; am Nachmittag=por la tarde; im Museum=en el museo`};
