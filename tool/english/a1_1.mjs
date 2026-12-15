// English A1.1 · First steps. Compact authoring: see lib.mjs and BRIEF.md.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs, words } from './lib.mjs';

const EXAM_READ = `Leer un texto corto y responder a preguntas sobre cada detalle es lo que pide una primera prueba de lectura, y lo que haces con un cartel, un mensaje o un menú en la vida real.`;
const EXAM_LISTEN = `Entender nombres, números y lugares dichos despacio es la primera destreza de comprensión oral que se evalúa, y la primera que necesitas por teléfono.`;

export const module = {
	level: 'A1.1',
	title: 'First steps',
	subtitle: 'Primeros pasos',
	canDo: [
		'Saludar, presentarte y despedirte',
		'Decir quién eres, de dónde eres y qué idiomas hablas',
		'Hablar de tu familia y describir personas y cosas',
		'Contar, decir tu edad, un precio y un número de teléfono',
		'Decir qué hay en un lugar y dónde están las cosas',
		'Deletrear tu nombre y leer números grandes, precios y años'
	],
	themes: ['Saludos, alfabeto y primeros encuentros', 'Países, nacionalidades e idiomas', 'Familia y personas', 'Números, edades y precios', 'Casa y rutina diaria'],
	exam: ['Presentarte es lo primero que se pide en una prueba de nivel inicial, y lo primero que harás en cualquier país donde se hable inglés.'],
	structures: [
		['en11.greetings', "Saludos, presentaciones y cortesía"],
		['en11.alphabet', "El alfabeto y deletrear"],
		['en11.numbers', "Números 0–20"],
		['en11.pronouns', "Pronombres sujeto"],
		['en11.be', "To be: afirmativa, negativa, preguntas"],
		['en11.articles', 'a / an / the'],
		['en11.plural', "El plural"],
		['en11.demonstratives', 'this / that / these / those'],
		['en11.have', 'have / has'],
		['en11.possessives', "Adjetivos posesivos"],
		['en11.family', "La familia y el posesivo 's"],
		['en11.countries', "Países, nacionalidades e idiomas"],
		['en11.there-is', 'there is / there are'],
		['en11.prepositions', "Preposiciones de lugar"],
		['en11.present-affirmative', "Presente simple: afirmativa"],
		['en11.present-negative', "Presente simple: negativa"],
		['en11.present-questions', "Presente simple: preguntas y respuestas cortas"],
		['en11.question-words', "Palabras para preguntar"],
		['en11.adjectives', "Adjetivos y colores"],
		['en11.numbers-100', "Números 20–100 y precios"],
		['en11.big-numbers', "Números grandes y años"],
		['en11.vocabulary', "Las palabras del nivel"]
	]
};

export const quizzes = [
	fill('en_a1_1_hello', "¡Hola! Saludos y nombres", {
		covers: ['en11.greetings'],
		hook: `Hello y Hi sirven con todo el mundo y a cualquier hora: con cuatro frases ya puedes presentarte.`,
		intro: `Las primeras palabras que dirás en inglés. «Hello» sirve en todas partes y «Hi» es la versión corta entre amigos. Los saludos largos siguen la hora del día: good morning hasta el mediodía, good afternoon hasta que anochece y good evening por la tarde-noche. Para presentarte basta una frase: «My name is Ana». Aprendes estas frases como bloques; la gramática viene después, paso a paso, y todo lo que veas aquí lo vas a usar hoy mismo.`,
		tips: [
			rule(`Good + parte del día`, `En español «buenas noches» sirve para llegar y para irse. En inglés son dos: good evening es un saludo (al llegar por la noche) y good night solo se dice al despedirte o al irte a dormir. Nunca se dice «good night» al llegar.`, [[`Good morning, Ana.`, `Buenos días, Ana.`, `Good morning`], [`Good night, Mom.`, `Buenas noches, mamá (me voy a dormir).`, `Good night`]], [`Llegas a una fiesta a las 8 p. m.: Good ____, everybody.`, `evening`, `night / afternoon`, `Al llegar de noche se dice good evening; good night es solo para despedirse.`], { visual: pairs(`Hora`, `Saludo`, [[`hasta el mediodía`, `Good morning`], [`de mediodía a la tarde`, `Good afternoon`], [`tarde-noche (al llegar)`, `Good evening`], [`al irte a dormir`, `Good night`]], `Good evening saluda; good night despide.`) }),
			rule(`Hello, hi, bye`, `Hello vale para todos. Hi y Bye son informales, con amigos. Con una persona mayor o en el trabajo, usa Mr. (señor) o Ms. (señora) más el apellido: Mr. Lee. Nunca Mr. con el nombre de pila.`, [[`Hi, Tom! Bye, Ana!`, `¡Hola, Tom! ¡Adiós, Ana!`, `Hi,Bye`], [`Good morning, Mr. Lee.`, `Buenos días, señor Lee.`, `Mr. Lee`]], [`Con un amigo, lo normal es decir…`, `Hi!`, `Mr. Lee! / Good evening, sir!`, `Hi es el saludo corto entre amigos.`]),
			rule(`How are you? Respuestas cortas`, `«How are you?» es sobre todo un saludo, no una pregunta médica. Responde corto y devuelve la pregunta: I'm fine, thanks. And you? Otras respuestas: I'm good, I'm great, I'm OK.`, [[`How are you? – I'm fine, thanks. And you?`, `¿Cómo estás? – Bien, gracias. ¿Y tú?`, `I'm fine,And you`], [`I'm great!`, `¡Estoy genial!`, `great`]], [`How are you? – I'm ____, thanks.`, `fine`, `please / goodbye`, `Se responde con una palabra de estado: fine, good, great.`], { visual: { kind: `scale`, low: `mal`, high: `genial`, caption: `Cinco respuestas a «How are you?», de peor a mejor.`, points: [{ at: 95, de: `I'm great!`, en: `¡Genial!` }, { at: 75, de: `I'm good.`, en: `Bien.` }, { at: 55, de: `I'm OK.`, en: `Regular, normal.` }, { at: 15, de: `Not good.`, en: `Mal.` }] } }),
			rule(`My name is… y nice to meet you`, `Para decir tu nombre: My name is Ana, o la forma corta I'm Ana. No existe un «me llamo» literal. Para preguntar: What's your name? Al conocer a alguien: Nice to meet you, y la respuesta es Nice to meet you, too. Nunca cambia por género: no hay «encantado/encantada».`, [[`My name is Ana. What's your name?`, `Me llamo Ana. ¿Cómo te llamas?`, `My name is,What's your name`], [`Nice to meet you. – Nice to meet you, too.`, `Mucho gusto. – Igualmente.`, `Nice to meet you,too`]], [`Nice to meet you. – Nice to meet you, ____.`, `too`, `to / two`, `«Igualmente» es too, con dos o: el mismo sonido que to, pero otra palabra.`], { trap: `No digas «I call me Ana»: en inglés es My name is Ana.` })
		],
		remember: [`Good evening saluda; good night despide.`, `My name is… / I'm… y nice to meet you, too.`],
		vocab: `hello = hola
hi = hola (informal)
goodbye = adiós
bye = chao
good morning = buenos días
good afternoon = buenas tardes
good evening = buenas tardes, buenas noches (al llegar)
good night = buenas noches (al despedirte)
thank you = gracias
please = por favor
you're welcome = de nada
sorry = perdón, lo siento
excuse me = disculpa, perdone
name = nombre`,
		table: { caption: `Quién y cuándo`, columns: [`Momento`, `Saludo`], rows: [[`mañana`, `Good morning`], [`tarde`, `Good afternoon`], [`tarde-noche`, `Good evening`], [`al despedirte de noche`, `Good night`]] },
		context: [`Hi! My name is Carmen. What's your name? – I'm Diego. Nice to meet you.`, `¡Hola! Me llamo Carmen. ¿Cómo te llamas? – Soy Diego. Mucho gusto.`],
		mistakes: [[`Good night, everybody! (al llegar)`, `Good evening, everybody!`, `Good night solo se dice al irse.`], [`I'm Ana. And you name?`, `I'm Ana. And what's your name?`, `Se pregunta con What's your name?`]],
		s: `Good ____, Ms. Brown. (it's 9 a.m.) | morning | afternoon, evening, night | Buenos días, señora Brown. | A las 9 de la mañana: good morning.
Good ____, Tom. (it's 3 p.m.) | afternoon | morning, evening, night | Buenas tardes, Tom. | A las 3 de la tarde: good afternoon.
Good ____, everybody. (you arrive at a party at 8 p.m.) | evening | morning, afternoon, night | Buenas noches a todos. | Al llegar por la tarde-noche se dice good evening.
Good ____, Mom. See you tomorrow. (going to bed) | night | morning, afternoon, evening | Buenas noches, mamá. Hasta mañana. | Al irte a dormir: good night.
____, Ana! (you meet a friend) | Hi / Hello | Bye, Thanks, Sorry | ¡Hola, Ana! | Al encontrarte con alguien: hi o hello.
Hello! My ____ is Ana. | name | called, call, am | ¡Hola! Me llamo Ana. | «Me llamo» es my name is.
Hi, I'm Ben. What's your ____? | name | called, you, is | Hola, soy Ben. ¿Cómo te llamas? | Se pregunta con What's your name?
Hi, Ana. How are ____? | you | your, is, name | Hola, Ana. ¿Cómo estás? | How are you? es la pregunta fija.
I'm ____, thanks. And you? | fine / good / great / OK | please, hello, goodbye | Estoy bien, gracias. ¿Y tú? | Responde con una palabra de estado.
Nice to ____ you. | meet | meets, meeting, to meet | Mucho gusto. | Nice to meet you es la frase fija.
Nice to meet you. – Nice to meet you, ____. | too | to, two, very | Mucho gusto. – Igualmente. | «Igualmente» es too al final de la frase.
____ you, Mr. Lee. (you get your coffee) | Thank | Please, Sorry, Hello | Gracias, señor Lee. | Para dar las gracias: thank you.
Thank you. – You're ____. | welcome | please, thanks, sorry | Gracias. – De nada. | «De nada» es you're welcome.
____ me, where is the restroom? | Excuse | Sorry, Please, Thank | Disculpe, ¿dónde está el baño? | Para llamar la atención: excuse me.
____! I stepped on your foot. | Sorry | Please, Welcome, Hello | ¡Perdón! Te pisé el pie. | Al pedir perdón por algo, sorry.
A coffee, ____. | please | thank, sorry, hello | Un café, por favor. | Please es «por favor».
Bye, Tom! See you ____. (we meet again the next day) | tomorrow | yesterday, name, please | ¡Chao, Tom! Hasta mañana. | «Hasta mañana» es see you tomorrow.
Hi, I'm Ana. – Hi, Ana. ____ Tom. | I'm / I am | Am, Is, Me | Hola, soy Ana. – Hola, Ana. Yo soy Tom. | Para decir quién eres: I'm o I am.
Hello! ____ name is Luis. | My | I, Me, Mine | ¡Hola! Mi nombre es Luis. | Antes de name va my.`
	}),

	fill('en_a1_1_alphabet', "El alfabeto y deletrear", {
		covers: ['en11.alphabet'],
		hook: `En un hotel, en el banco o por teléfono te pedirán «How do you spell it?»: con las 26 letras, tu apellido sale a la primera.`,
		intro: `El inglés tiene 26 letras, y cada una tiene un nombre que no se parece al sonido que hace dentro de las palabras. Para un hispanohablante, las trampas son las vocales (A suena «ei», E suena «i», I suena «ai»), la G («yi») contra la J («yei»), la B («bi») contra la V («vi»), la H («eich»), la W («dabl-iu»), la Y («uai») y la Z. Ensáyalas en voz alta: cuando deletreas un nombre por teléfono, solo los nombres de las letras sirven.`,
		tips: [
			rule(`Las vocales: a, e, i, o, u`, `Las cinco vocales se llaman distinto que en español: A = «ei», E = «i», I = «ai», O = «ou», U = «iu». Es la causa de casi todos los errores al deletrear: la E suena como nuestra «i» y la I como «ai».`, [[`A, E, I, O, U`, `A, E, I, O, U`, `A`], [`My name is Eva: E-V-A.`, `Me llamo Eva: E-V-A.`, `E-V-A`]], [`La letra I se llama como la palabra…`, `eye`, `ee / ay`, `I = «ai», igual que eye (ojo). E se dice «ee».`], { visual: pairs(`letra`, `suena como`, [[`A`, `«ei» (ay)`], [`E`, `«i» (ee)`], [`I`, `«ai» (eye)`], [`O`, `«ou» (oh)`], [`U`, `«iu» (you)`]], `Cinco nombres que no se parecen al español.`) }),
			rule(`G y J, B y V`, `G se llama «yi» (gee) y J «yei» (jay): no las confundas. B es «bi» (bee) con los labios juntos; V es «vi» con los dientes sobre el labio inferior. Por teléfono se dice: «B as in boy, V as in victory».`, [[`G as in girl, J as in juice.`, `G de girl, J de juice.`, `G,J`], [`B-O-B, V-I-C.`, `B-O-B, V-I-C.`, `B-O-B`]], [`La letra J se llama…`, `jay`, `gee / hay`, `J = «yei» (jay); gee es la G.`]),
			rule(`H, W, Y, Z y R`, `H = «eich» (aitch): sale aire, no es muda en la palabra. W = «dabl-iu» (double-u, «doble u»). Y = «uai» (why). Z = «zi» (zee) en Estados Unidos; en el inglés británico es «zed». R = «ar»: la lengua no vibra.`, [[`Double-u, why, zee.`, `W, Y, Z.`, `Double-u,why,zee`], [`H as in hotel.`, `H de hotel.`, `H`]], [`En Estados Unidos, la Z se llama…`, `zee`, `zed / zero`, `Zee en EE. UU.; zed es británico.`], { visual: pairs(`letra`, `nombre en inglés`, [[`H`, `aitch`], [`W`, `double-u`], [`Y`, `why`], [`Z`, `zee (EE. UU.)`], [`R`, `ar`], [`Q`, `cue`]], `Seis letras que merece la pena repasar.`) }),
			rule(`Pedir y dar el deletreo`, `Para pedir un deletreo: How do you spell it? o Can you spell that, please? Para decir la repetición: double + letra (double L = LL). En un email, @ es «at» y el punto es «dot».`, [[`How do you spell your last name?`, `¿Cómo se escribe tu apellido?`, `How do you spell`], [`ana dot lee at example dot com`, `ana.lee@example.com`, `at,dot`]], [`@ en una dirección de email se dice…`, `at`, `dot / and`, `@ es «at»; el punto es «dot».`], { trap: `Un apellido como Miller se deletrea M-I-L-L-E-R: «double L» para la doble letra.` })
		],
		remember: [`E = «i», I = «ai», G = «yi», J = «yei».`, `@ = at, punto = dot; la doble letra = double.`],
		vocab: `letter = letra
alphabet = alfabeto
to spell = deletrear
first name = nombre de pila
last name = apellido
capital letter = mayúscula
small letter = minúscula
double = doble
email = correo electrónico
phone = teléfono`,
		table: { columns: [`Letras`, `Nombre (pronunciación)`], rows: [[`A B C D E`, `ei, bi, si, di, i`], [`F G H I J`, `ef, yi, eich, ai, yei`], [`K L M N O`, `quei, el, em, en, ou`], [`P Q R S T`, `pi, kiu, ar, es, ti`], [`U V W X Y Z`, `iu, vi, dabl-iu, eks, uai, zi`]] },
		context: [`How do you spell your last name? – G-O-M-E-Z. And my email is ana dot gomez at example dot com.`, `¿Cómo se escribe tu apellido? – G-O-M-E-Z. Y mi correo es ana.gomez@example.com.`],
		mistakes: [[`Miller: M-I-L-E-R`, `Miller: M-I-double L-E-R`, `La doble letra se dice con double.`], [`The letter J is «gee».`, `The letter J is «jay».`, `La J se dice «yei» (jay); gee es la G.`]],
		s: {
			'Los nombres de las letras': `The letter E is said “____”. | ee | ay, eye, oh | La letra E se dice «i». | E suena «i» (ee), no «e».
The letter I sounds like the word “____”. | eye | ee, ay, why | La letra I suena «ai». | I = «ai», como eye (ojo).
The letter A is said “____”. | ay | ee, eye, oh | La letra A se dice «ei». | A = «ei» (ay).
The letter G is said “____”. | gee | jay, hay, kay | La letra G se dice «yi». | G = gee; jay es la J.
The letter J is said “____”. | jay | gee, hay, kay | La letra J se dice «yei». | J = jay; gee es la G.
The letter H is said “____”. | aitch | age, ache, each | La letra H se dice «eich». | H = aitch (eich).
The letter W is said “double-____”. | u | v, w, o | La letra W se dice «doble u». | W = double-u: doble u.
The letter Y sounds like the word “____”. | why | you, yes, wine | La letra Y suena «uai». | Y = why.
In the US, the letter Z is said “____”. | zee | zed, zero, say | En EE. UU., la letra Z se dice «zi». | En EE. UU. es zee; zed es el inglés británico.`,
			'Deletrea la palabra': `The letters B-O-B spell ____. | Bob | Bab, Bib, Rob | Las letras B-O-B forman Bob. | B-O-B = Bob.
The letters S-M-I-T-H spell ____. | Smith | Smyth, Smit, Smithe | Las letras S-M-I-T-H forman Smith. | S-M-I-T-H = Smith.
The letters A-N-N-A spell ____. | Anna | Ana, Anne, Ann | Las letras A-N-N-A forman Anna. | A-N-N-A tiene dos N: Anna.
In “Miller”, we say “M-I-double ____-E-R”. | L | M, E, R | En «Miller» decimos M-I-doble L-E-R. | Miller tiene doble L.
In “Lee”, we say “L-double ____”. | E | L, I, O | En «Lee» decimos L-doble E. | Lee: L-E-E, es decir, double E.
In “Ann”, we say “A-double ____”. | N | A, E, L | En «Ann» decimos A-doble N. | Ann: A-N-N, es decir, double N.`,
			'Por teléfono': `How do you ____ your name? (letter by letter) | spell | speak, meet, sit | ¿Cómo se escribe tu nombre? | Para pedir las letras: spell.
Can you ____ your last name, please? | spell | speak, meet, sit | ¿Puedes deletrear tu apellido, por favor? | Spell = deletrear.
ana dot lee ____ example dot com. (@) | at | and, in, of | ana.lee@example.com | @ se dice at.
The dot in an email address is said “____”. | dot | comma, line, dash | El punto en un email se dice «dot». | El punto del email es dot.
A name starts with a ____ letter: Ana, not ana. | capital | small, long, short | Un nombre empieza con mayúscula: Ana, no ana. | Capital letter = mayúscula.`
		}
	}),

	fill('en_a1_1_numbers', "Números 0–20", {
		match: `zero
three
eight
eleven
twelve
thirteen
fifteen
eighteen
twenty`,
		covers: ['en11.numbers'],
		hook: `Veinte palabras y ya puedes dar un teléfono, una edad o un número de piso.`,
		intro: `Del cero al doce cada número es una palabra propia que hay que aprender. De trece a diecinueve se forma sumando -teen al número (fourteen, sixteen), con tres irregularidades: thirteen, fifteen y eighteen. Cuidado con las parejas parecidas: fourteen (14) y forty (40) se confunden por teléfono; la diferencia es la fuerza: fourTEEN lleva el acento al final, FORty en la primera sílaba. En un teléfono, el cero se dice «oh» o «zero».`,
		tips: [
			rule(`0 a 12: de memoria`, `Zero, one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. Se leen despacio y uno a uno. La w de two no suena (tu); one suena «wan».`, [[`One, two, three.`, `Uno, dos, tres.`, `One,two,three`], [`Eleven and twelve.`, `Once y doce.`, `Eleven,twelve`]], [`El número 11 es…`, `eleven`, `seven / twelve`, `Eleven = 11; seven = 7.`], { visual: pairs(`se escribe`, `suena como`, [[`one`, `«wan»`], [`two`, `«tu»`], [`four`, `«for»`], [`eight`, `«eit»`], [`zero`, `«síro»`]], `Cinco números que no suenan como se escriben.`) }),
			rule(`13 a 19: -teen`, `Se añade -teen: sixteen, seventeen, nineteen. Pero thirteen, fifteen y eighteen cambian la raíz (no «threeteen»). Con el acento en -teen: thirTEEN, fifTEEN.`, [[`I'm sixteen.`, `Tengo dieciséis.`, `sixteen`], [`Bus number eighteen.`, `El autobús dieciocho.`, `eighteen`]], [`El número 15 es…`, `fifteen`, `fifty / five`, `Fifteen = 15; fifty es 50.`], { visual: pairs(`-teen (13–19)`, `-ty (decenas)`, [[`thirTEEN`, `THIRty`], [`fourTEEN`, `FORty`], [`fifTEEN`, `FIFty`], [`sixTEEN`, `SIXty`]], `-teen lleva el acento al final; -ty, al principio.`) }),
			rule(`El cero: zero y oh`, `El cero es zero. En números de teléfono, códigos y habitaciones, casi siempre «oh» (como la letra O): 505 se dice five-oh-five. Se dicen los dígitos de uno en uno, o por grupos. En el marcador y en la temperatura, siempre zero.`, [[`My number is five-oh-five.`, `Mi número es cinco-cero-cinco.`, `five-oh-five`], [`It's zero degrees.`, `Hay cero grados.`, `zero`]], [`En un teléfono: 5-0-5 se dice five-____-five.`, `oh`, `no / ten`, `En teléfonos, el 0 se dice «oh»; zero también vale.`]),
			rule(`Parejas peligrosas`, `Las parejas que más se confunden: 13/30, 14/40, 15/50, 16/60, 17/70, 18/80, 19/90. La regla: -teen = diez y algo, -ty = decena. El acento cambia: thirTEEN, pero THIRty. Si no estás seguro, pide: «Thirteen or thirty?».`, [[`Thirteen or thirty?`, `¿Trece o treinta?`, `Thirteen,thirty`], [`Room nineteen, please.`, `Habitación diecinueve, por favor.`, `nineteen`]], [`El número 17 es…`, `seventeen`, `seven / seventy`, `Seventeen = 17; seventy es 70.`])
		],
		remember: [`13–19 = -teen: thirteen, fifteen, eighteen son irregulares.`, `Teléfonos: el 0 es «oh» o zero.`],
		vocab: `zero = cero
one = uno
two = dos
three = tres
four = cuatro
five = cinco
six = seis
seven = siete
eight = ocho
nine = nueve
ten = diez
eleven = once
twelve = doce
thirteen = trece
fourteen = catorce
fifteen = quince
sixteen = dieciséis
seventeen = diecisiete
eighteen = dieciocho
nineteen = diecinueve
twenty = veinte`,
		table: { columns: [`0–10`, `11–20`], rows: [[`zero, one, two`, `eleven, twelve, thirteen`], [`three, four, five`, `fourteen, fifteen`], [`six, seven`, `sixteen, seventeen`], [`eight, nine, ten`, `eighteen, nineteen, twenty`]] },
		context: [`My phone number is five-oh-five, one-two-three. I'm fifteen and my brother is seventeen.`, `Mi teléfono es cinco-cero-cinco, uno-dos-tres. Tengo quince años y mi hermano tiene diecisiete.`],
		mistakes: [[`threeteen`, `thirteen`, `Thirteen es irregular: no sigue la regla de -teen.`], [`fourty`, `forty`, `Forty (40) no lleva u, pero fourteen (14) sí.`]],
		s: `Two and two are ____. (4) | four | five, fourteen, six | Dos y dos son cuatro. | 4 es four.
Three and four are ____. (7) | seven | seventeen, six, eight | Tres y cuatro son siete. | 7 es seven.
Ten minus one is ____. (9) | nine | nineteen, eight, ten | Diez menos uno son nueve. | 9 es nine.
Five and six are ____. (11) | eleven | twelve, ten, one | Cinco y seis son once. | 11 es eleven.
Six and six are ____. (12) | twelve | twenty, eleven, six | Seis y seis son doce. | 12 es twelve.
Ten and three are ____. (13) | thirteen | three, twelve, fourteen | Diez y tres son trece. | 13 es thirteen.
Seven and seven are ____. (14) | fourteen | four, thirteen, fifteen | Siete y siete son catorce. | 14 es fourteen.
Ten and five are ____. (15) | fifteen | fifty, fourteen, five | Diez y cinco son quince. | 15 es fifteen, no fifty.
Eight and eight are ____. (16) | sixteen | six, eighteen, sixty | Ocho y ocho son dieciséis. | 16 es sixteen.
Nine and nine are ____. (18) | eighteen | eight, eighty, nineteen | Nueve y nueve son dieciocho. | 18 es eighteen.
Ten and ten are ____. (20) | twenty | ten, twelve, two | Diez y diez son veinte. | 20 es twenty.
Twelve minus eleven is ____. (1) | one | eleven, ten, two | Doce menos once es uno. | 1 es one.
Half of twenty is ____. (10) | ten | two, twelve, twenty | La mitad de veinte es diez. | 10 es ten.
My phone number is five-five-five, ____-one-two. (0) | oh / zero | no, ten, nine | Mi teléfono es cinco-cinco-cinco, cero-uno-dos. | En un teléfono, el 0 se dice oh o zero.
It's ____ degrees today. (0) | zero | oh, one, ten | Hoy hace cero grados. | En temperaturas se dice zero, no oh.
My apartment is number ____. (17) | seventeen | seven, seventy, eighteen | Mi apartamento es el número diecisiete. | 17 es seventeen.
The bus is number ____. (19) | nineteen | nine, ninety, eighteen | El autobús es el número diecinueve. | 19 es nineteen.
Flight ____ leaves at gate five. (15) | fifteen | fifty, fourteen, five | El vuelo quince sale por la puerta cinco. | 15 es fifteen.
Our zip code ends in nine, ____, two, one. (0) | oh / zero | no, ten, three | Nuestro código postal termina en nueve, cero, dos, uno. | En códigos postales, el 0 es oh o zero.`
	}),

	listen('en_a1_1_listen_hostel', 'Checking in at a hostel', {
		covers: ['en11.greetings', 'en11.alphabet', 'en11.numbers'],
		hook: `Un viajero llega de noche a un hostal. Tienes que cazar un apellido, una edad y un número de habitación.`,
		intro: `Una recepcionista da la bienvenida a un viajero mexicano en un hostal de Estados Unidos. Oyes las frases que ya conoces: saludos, un nombre deletreado, una edad, un número de habitación y un teléfono. La escena es inventada, pero se parece a la de cualquier mostrador de hostal. No intentes entender cada palabra: escucha una vez para saber quiénes son, y otra vez para atrapar un dato cada vez, el nombre, la letra o el número.`,
		tips: [
			rule(`Escucha el marco`, `Los datos llegan en frases que se repiten: My name is…, I'm from…, I'm … (la edad), room …, It's… (el teléfono). Espera el marco y atrapa la palabra que sigue.`, [[`My name is Carlos Mendez.`, `Me llamo Carlos Mendez.`, `My name is`], [`I'm from Mexico.`, `Soy de México.`, `I'm from`]], [`Después de «I'm from…» oirás…`, `un lugar`, `un número / un nombre`, `I'm from introduce el lugar de origen.`]),
			rule(`Teens y tens: escucha el final`, `Fourteen (14) y forty (40), thirteen y thirty: la diferencia está en el final y en el acento: fourTEEN termina fuerte, FORty empieza fuerte. Si dudas, pregunta: «Fourteen or forty?».`, [[`Room fourteen, one-four.`, `Habitación catorce, uno-cuatro.`, `fourteen`], [`Fourteen or forty?`, `¿Catorce o cuarenta?`, `Fourteen,forty`]], [`Oyes «-teen» al final. Es…`, `un número entre 13 y 19`, `una decena (30, 40) / el número 3`, `-teen marca los números del 13 al 19.`], { visual: pairs(`-teen (acento al final)`, `-ty (acento al principio)`, [[`fourTEEN 14`, `FORty 40`], [`thirTEEN 13`, `THIRty 30`], [`fifTEEN 15`, `FIFty 50`]], `Escucha si el acento cae al principio o al final.`) }),
			rule(`Deletreo y números por teléfono`, `Un apellido se da letra por letra (M-E-N-D-E-Z) y un teléfono dígito por dígito, con «oh» para el cero. Apunta cada letra al oírla; no esperes a la palabra entera.`, [[`M-E-N-D-E-Z.`, `M-E-N-D-E-Z.`, `M-E-N-D-E-Z`], [`Five-five-five, oh-one-one-nine.`, `Cinco-cinco-cinco, cero-uno-uno-nueve.`, `oh`]], [`En un teléfono, «oh» es…`, `el cero`, `la letra A / el uno`, `Oh = zero en números de teléfono.`])
		],
		vocab: `a hostel = hostal
a reservation = reserva
a room = habitación
the floor = el piso, la planta
a password = contraseña
welcome = bienvenido
a guest = huésped
to spell = deletrear
second = segundo
a phone number = número de teléfono`,
		remember: [`I'm from… + lugar; my name is… + nombre.`, `-teen termina fuerte; -ty empieza fuerte.`],
		exam: EXAM_LISTEN,
		speakers: { Dana: 'female', Carlos: 'male' },
		passageTitle: 'The Maple Street Hostel',
		text: `Dana: Good evening! Welcome to the Maple Street Hostel.
Carlos: Hello. I have a reservation.
Dana: What's your name, please?
Carlos: My name is Carlos Mendez.
Dana: Can you spell your last name?
Carlos: Yes. M-E-N-D-E-Z.
Dana: Thank you. And where are you from, Carlos?
Carlos: I'm from Mexico, from Guadalajara.
Dana: Nice to meet you. How old are you?
Carlos: I'm twenty-two.
Dana: Great. You are in room fourteen, on the second floor.
Carlos: Fourteen? Or forty?
Dana: Fourteen. One-four. Breakfast is at eight, in the kitchen.
Carlos: Thank you. Is the room big?
Dana: No, it isn't, but it's nice. What's your phone number?
Carlos: It's five-five-five, oh-one-one-nine.
Dana: Thanks. Have a good night, Carlos!
Carlos: Good night, and thank you!`,
		tr: `Dana: ¡Buenas noches! Bienvenido al hostal Maple Street.
Carlos: Hola. Tengo una reserva.
Dana: ¿Cómo te llamas, por favor?
Carlos: Me llamo Carlos Mendez.
Dana: ¿Puedes deletrear tu apellido?
Carlos: Sí. M-E-N-D-E-Z.
Dana: Gracias. ¿Y de dónde eres, Carlos?
Carlos: Soy de México, de Guadalajara.
Dana: Mucho gusto. ¿Cuántos años tienes?
Carlos: Tengo veintidós.
Dana: Muy bien. Estás en la habitación catorce, en el segundo piso.
Carlos: ¿Catorce? ¿O cuarenta?
Dana: Catorce. Uno-cuatro. El desayuno es a las ocho, en la cocina.
Carlos: Gracias. ¿La habitación es grande?
Dana: No, no lo es, pero es agradable. ¿Cuál es tu número de teléfono?
Carlos: Es cinco-cinco-cinco, cero-uno-uno-nueve.
Dana: Gracias. ¡Que pases buena noche, Carlos!
Carlos: ¡Buenas noches, y gracias!`,
		q: `What is the name of the hostel? | Main Street Hostel | *Maple Street Hostel | Maple Street Hotel || Dana dice «Welcome to the Maple Street Hostel». || ¿Cómo se llama el hostal?
When does Carlos arrive? | in the morning | in the afternoon | *in the evening || Dana empieza con «Good evening!», así que es por la tarde-noche. || ¿Cuándo llega Carlos?
What is Carlos's last name? | Martinez | *Mendez | Mendoza || «My name is Carlos Mendez.» || ¿Cuál es el apellido de Carlos?
How does Carlos spell his last name? | M-E-N-D-E-S | N-E-N-D-E-Z | *M-E-N-D-E-Z || Carlos dice «M-E-N-D-E-Z»: acaba en Z (zee). || ¿Cómo deletrea Carlos su apellido?
Where is Carlos from? | Spain | Peru | *Mexico || «I'm from Mexico, from Guadalajara.» || ¿De dónde es Carlos?
Which city is Carlos from? | Mexico City | *Guadalajara | Monterrey || «From Guadalajara.» || ¿De qué ciudad es Carlos?
How old is Carlos? | twelve | thirty-two | *twenty-two || «I'm twenty-two.» || ¿Cuántos años tiene Carlos?
What is Carlos's room number? | forty | *fourteen | four || «You are in room fourteen.» || ¿Cuál es el número de habitación de Carlos?
What does Carlos check? | his age | his name | *the room number || Pregunta «Fourteen? Or forty?» para estar seguro del número. || ¿Qué comprueba Carlos?
Which floor is the room on? | the first | *the second | the third || «On the second floor.» || ¿En qué piso está la habitación?
Is the room big? | Yes, it is. | *No, it isn't. | It is very big. || Dana responde «No, it isn't, but it's nice.» || ¿Es grande la habitación?
How does Carlos say the zero in his phone number? | ten | no | *oh || Dice «five-five-five, oh-one-one-nine». || ¿Cómo dice Carlos el cero de su teléfono?
What does Dana say at the end? | Good morning! | Welcome! | *Have a good night! || Termina con «Have a good night, Carlos!». || ¿Qué dice Dana al final?
“Welcome” means… | adiós | gracias | *bienvenido || Dana lo dice al principio, al recibir a Carlos. || «Welcome» significa…`
	}),

	fill('en_a1_1_pronouns', "Pronombres sujeto: I, you, he…", {
		match: `I = yo
you = tú / usted
he = él
she = ella
it = ello (una cosa)
we = nosotros
you = vosotros / ustedes
they = ellos / ellas`,
		covers: ['en11.pronouns'],
		hook: `En español el sujeto casi siempre se omite. En inglés nunca: sin I, he o they la frase no existe.`,
		intro: `Los pronombres sujeto son I, you, he, she, it, we, you y they. Tres cosas sorprenden a un hispanohablante. Primero, el sujeto no se puede omitir: «Soy Ana» es I am Ana; «Es tarde» es It is late. Segundo, you sirve para tú, usted, vosotros y ustedes: no hay forma de usted. Tercero, existe it, que se usa para cosas, animales y también para el tiempo y la hora. Y I se escribe siempre con mayúscula, incluso en medio de la frase.`,
		tips: [
			rule(`Ocho pronombres, siete palabras`, `I (yo), you (tú, usted), he (él), she (ella), it (ello, esto), we (nosotros), you (vosotros, ustedes), they (ellos, ellas). El inglés no distingue entre tú y usted: you vale para los dos, y también para el plural.`, [[`I am Ana and you are Tom.`, `Yo soy Ana y tú eres Tom.`, `I,you`], [`We are friends. They are doctors.`, `Nosotros somos amigos. Ellos son médicos.`, `We,They`]], [`Hablas con una sola persona, y con usted. En inglés dices…`, `you`, `he / it`, `You vale para tú y para usted.`], { visual: pairs(`español`, `English`, [[`yo`, `I`], [`tú / usted`, `you`], [`él`, `he`], [`ella`, `she`], [`nosotros`, `we`], [`vosotros / ustedes`, `you`], [`ellos / ellas`, `they`]], `Un solo you para cuatro formas del español.`) }),
			rule(`El sujeto nunca se omite`, `En español la terminación del verbo dice quién es: «soy», «vive». En inglés el verbo casi no cambia, así que el sujeto es obligatorio. Es la falta más común: «Is a doctor» o «Live in Chicago» son frases incompletas.`, [[`I am from Mexico.`, `(Yo) soy de México.`, `I am`], [`She lives in Chicago.`, `(Ella) vive en Chicago.`, `She`]], [`«Soy estudiante» se dice…`, `I am a student.`, `Am a student. / Is a student.`, `Sin I, la frase no tiene sujeto.`], { trap: `«Es tarde» no es «Is late»: se dice It is late.` }),
			rule(`He, she, it: personas y cosas`, `He es un hombre y she una mujer. It es para cosas, animales y también para la hora y el tiempo (It is cold. It is five o'clock). They sirve para varias personas o cosas. I siempre lleva mayúscula, aunque esté en medio de la frase.`, [[`Tom is tall. He is a teacher.`, `Tom es alto. Es profesor.`, `He`], [`The phone is new. It is red.`, `El teléfono es nuevo. Es rojo.`, `It`]], [`The book is old. ____ is on the table.`, `It`, `He / She`, `Un libro es una cosa: it.`], { visual: { kind: `tree`, root: { q: `¿Es una persona?`, yes: { q: `¿Es un hombre?`, yes: { answer: `he`, de: `Tom is a teacher.` }, no: { answer: `she`, de: `Ana is a doctor.` } }, no: { answer: `it`, de: `The phone is new.` } } } }),
			rule(`Dos o más: we, you, they`, `Yo y otra persona = we. Tú y otra persona (o varias personas) = you. Otras personas o cosas = they. They no distingue género: vale para ellos, ellas y para cosas.`, [[`Ana and I are friends. We are from Peru.`, `Ana y yo somos amigas. Somos de Perú.`, `We`], [`Pedro and María are doctors. They are from Cuba.`, `Pedro y María son médicos. Son de Cuba.`, `They`]], [`Ana and Tom are friends. ____ are from Texas.`, `They`, `We / You`, `Hablas de otras dos personas: they.`])
		],
		remember: [`Sujeto obligatorio: I, you, he, she, it, we, you, they.`, `You = tú, usted, vosotros y ustedes. It = cosas, tiempo y hora.`],
		vocab: `I = yo
you = tú, usted, vosotros, ustedes
he = él
she = ella
it = ello (cosas, animales, tiempo)
we = nosotros
they = ellos, ellas
a friend = amigo, amiga
a teacher = profesor, profesora
a doctor = médico, médica`,
		table: { columns: [``, `singular`, `plural`], rows: [[`1.ª persona`, `I`, `we`], [`2.ª persona`, `you`, `you`], [`3.ª persona`, `he / she / it`, `they`]] },
		context: [`Ana is my friend. She is from Peru. Tom and Eva are my cousins. They are from Texas. We are all at the party.`, `Ana es mi amiga. Es de Perú. Tom y Eva son mis primos. Son de Texas. Todos estamos en la fiesta.`],
		mistakes: [[`Is late.`, `It is late.`, `En inglés el sujeto es obligatorio, también it para la hora.`], [`Ana and Tom: she are friends.`, `Ana and Tom: they are friends.`, `Para dos o más personas se usa they.`]],
		s: `____ am Ana. | I | He, She, You | Yo soy Ana. | Am solo va con I.
____ are my friend, Tom. (you talk to Tom) | You | He, It, I | Tú eres mi amigo, Tom. | Hablas con Tom directamente: you.
Carlos is from Peru. ____ is a teacher. | He | She, It, They | Carlos es de Perú. Es profesor. | Carlos es un hombre: he.
Lucía is a doctor. ____ is from Bilbao. | She | He, It, We | Lucía es médica. Es de Bilbao. | Lucía es una mujer: she.
The phone is new. ____ is on the table. | It | He, She, They | El teléfono es nuevo. Está en la mesa. | Un objeto es it.
Ana and I are friends. ____ are from Seville. | We | You, They, I | Ana y yo somos amigas. Somos de Sevilla. | Ana y yo = we.
Pedro and María are from Cuba. ____ are doctors. | They | We, He, She | Pedro y María son de Cuba. Son médicos. | Otras dos personas: they.
My sister is twenty. ____ is a student. | She | He, It, They | Mi hermana tiene veinte años. Es estudiante. | Mi hermana es mujer: she.
Mr. Gil, ____ are the new teacher, right? (formal) | you | he, we, it | Señor Gil, usted es el nuevo profesor, ¿verdad? | Para dirigirte a una persona, también con usted, usa you.
Ladies and gentlemen, ____ are welcome. (to a group) | you | we, he, it | Señoras y señores, son bienvenidos. | Hablas a varias personas: you.
Tom and I are brothers. ____ are from Texas. | We | You, They, He | Tom y yo somos hermanos. Somos de Texas. | Tom y yo = we.
The children are happy. ____ are at the park. | They | We, He, It | Los niños están contentos. Están en el parque. | Varias personas: they.
What time is it? – ____ is five o'clock. | It | He, She, They | ¿Qué hora es? – Son las cinco. | Para la hora se usa it.
____ is cold today. (the weather) | It | He, She, They | Hoy hace frío. | Para el tiempo se usa it.
Hi! ____ am Sam. (a man says it) | I | He, You, It | ¡Hola! Soy Sam. | Quien habla: I.
Ana and Tom, ____ are my best friends. (you talk to them) | you | we, they, he | Ana y Tom, ustedes son mis mejores amigos. | Hablas a ellos: you.
Eva is my cousin. ____ is very nice. | She | He, It, They | Eva es mi prima. Es muy simpática. | Eva es una mujer: she.
The car is red. ____ is fast. | It | He, She, They | El carro es rojo. Es rápido. | Una cosa: it.
Tom and Ana are cousins. ____ are twenty. | They | We, You, He | Tom y Ana son primos. Tienen veinte años. | Otras dos personas: they.
My name is Ben. ____ am from Texas. | I | He, It, They | Me llamo Ben. Soy de Texas. | Ben habla de sí mismo: I.`
	}),

	fill('en_a1_1_be_affirmative', 'To be: I am, you are, he is', {
		covers: ['en11.be'],
		hook: `Un solo verbo para ser, estar y tener edad: eso es to be, el verbo más usado del inglés.`,
		intro: `To be significa ser y estar a la vez: I am a teacher, I am at home. Tiene tres formas en presente: am (solo con I), is (he, she, it) y are (you, we, they). En la conversación casi siempre se contrae: I'm, you're, he's. Y trae dos sorpresas para ti: la edad se dice con to be (I am twenty, no «I have twenty»), y también el hambre, la sed, el frío y el calor (I am hungry, I am cold). Es el verbo que más vas a usar en este nivel.`,
		tips: [
			rule(`am, is, are`, `Tres formas: I am, he / she / it is, you / we / they are. Con nombres: Ana is…, Ana and Tom are… Las contracciones son normales al hablar: I'm, you're, he's, she's, it's, we're, they're.`, [[`I am Ana. You are Tom.`, `Yo soy Ana. Tú eres Tom.`, `am,are`], [`She's from Peru. They're doctors.`, `Ella es de Perú. Ellos son médicos.`, `She's,They're`]], [`We ____ from Spain.`, `are`, `is / am`, `We va con are.`], { visual: people({ 'to be': `am are is are are are`, contraction: `'m 're 's 're 're 're` }) }),
			rule(`Ser y estar: un solo verbo`, `Ser (profesión, origen, descripción) y estar (lugar, estado) son to be en inglés. I am a doctor y I am in Madrid usan el mismo am. El contexto te dice si es ser o estar.`, [[`I am a teacher. I am at home.`, `Soy profesor. Estoy en casa.`, `am a teacher,am at home`], [`The coffee is hot.`, `El café está caliente.`, `is hot`]], [`Mi padre ____ en casa.`, `is`, `are / am`, `Mi padre = he: is, también para «estar».`]),
			rule(`Edad, hambre, frío: to be`, `En español tienes edad, hambre, sed, frío y calor. En inglés eres (to be): I am twenty, I am hungry, I am thirsty, I am cold, I am hot. Nunca «I have twenty years».`, [[`I'm twenty years old.`, `Tengo veinte años.`, `I'm twenty`], [`She's hungry and he's thirsty.`, `Ella tiene hambre y él tiene sed.`, `She's hungry,he's thirsty`]], [`Tengo veinte años:`, `I am twenty.`, `I have twenty years. / I have twenty.`, `La edad se dice con to be.`], { trap: `«Tengo hambre» no es «I have hunger»: es I am hungry.`, visual: pairs(`español: tener`, `English: to be`, [[`tengo veinte años`, `I am twenty`], [`tengo hambre`, `I am hungry`], [`tengo sed`, `I am thirsty`], [`tengo frío`, `I am cold`], [`tengo calor`, `I am hot`]], `Estas cinco expresiones llevan to be, no have.`) }),
			rule(`Contracciones: cuándo sí y cuándo no`, `Se contrae con pronombres y nombres (I'm, she's, Ana's). Pero no al final de una respuesta corta: Yes, I am, nunca «Yes, I'm». Con nombres plurales no se contrae: Ana and Tom are.`, [[`He's a student. Ana's a student too.`, `Él es estudiante. Ana también.`, `He's,Ana's`], [`Are you a doctor? – Yes, I am.`, `¿Eres médico? – Sí.`, `I am`]], [`Are you tired? – Yes, I ____.`, `am`, `'m / is`, `Al final de la respuesta no se contrae: Yes, I am.`])
		],
		remember: [`I am, he / she / it is, you / we / they are.`, `Edad, hambre, sed, frío y calor van con to be, no con have.`],
		vocab: `tired = cansado
hungry = con hambre
thirsty = con sed
cold = frío
hot = caliente, con calor
a student = estudiante
a teacher = profesor, profesora
old = viejo, de edad
happy = contento
at home = en casa`,
		table: { columns: [`persona`, `to be`, `contraída`], rows: [[`I`, `am`, `I'm`], [`you`, `are`, `you're`], [`he / she / it`, `is`, `he's / she's / it's`], [`we`, `are`, `we're`], [`they`, `are`, `they're`]] },
		context: [`I'm Ana. I'm twenty years old and I'm a student. My brother is hungry and my parents are at home.`, `Soy Ana. Tengo veinte años y soy estudiante. Mi hermano tiene hambre y mis padres están en casa.`],
		mistakes: [[`I have twenty years.`, `I am twenty.`, `La edad se dice con to be, no con have.`], [`Yes, I'm.`, `Yes, I am.`, `Al final de una respuesta no se contrae el verbo.`]],
		s: `I ____ from Mexico. | am / 'm | is, are, be | Soy de México. | Con I se usa am.
You ____ my friend. | are / 're | is, am, be | Eres mi amigo. | Con you se usa are.
He ____ a teacher. | is / 's | am, are, be | Él es profesor. | He va con is.
She ____ from Spain. | is / 's | am, are, be | Ella es de España. | She va con is.
It ____ a big city. | is / 's | am, are, be | Es una ciudad grande. | It va con is.
We ____ students. | are / 're | is, am, be | Somos estudiantes. | We va con are.
They ____ doctors. | are / 're | is, am, be | Ellos son médicos. | They va con are.
Ana and Tom ____ friends. | are | is, am, be | Ana y Tom son amigos. | Dos personas: are.
My brother ____ twenty years old. | is / 's | has, are, am | Mi hermano tiene veinte años. | La edad se dice con to be: he is.
I ____ thirty years old. | am / 'm | have, is, are | Tengo treinta años. | La edad se dice con to be: I am.
She ____ hungry. | is / 's | has, am, are | Ella tiene hambre. | El hambre se dice con to be.
We ____ thirsty. | are / 're | have, is, am | Tenemos sed. | La sed se dice con to be.
The coffee ____ hot. | is / 's | are, am, be | El café está caliente. | The coffee = it: is.
The children ____ at school. | are | is, am, be | Los niños están en la escuela. | Varios niños: are.
You and I ____ neighbors. | are | is, am, be | Tú y yo somos vecinos. | You and I = we: are.
I ____ cold. I need a jacket. | am / 'm | have, is, are | Tengo frío. Necesito una chaqueta. | El frío se dice con to be: I am cold.
My parents ____ in Texas. | are | is, am, be | Mis padres están en Texas. | Mis padres = they: are.
Ana ____ twenty-five. | is / 's | has, are, am | Ana tiene veinticinco años. | La edad lleva to be: Ana is.
It ____ five o'clock. | is / 's | are, am, has | Son las cinco. | La hora lleva it is.
Tom and I ____ hungry. | are | is, am, have | Tom y yo tenemos hambre. | Tom and I = we: are.`
	}),

	fill('en_a1_1_be_negative_questions', "To be: negativas y preguntas", {
		covers: ['en11.be'],
		hook: `Para negar basta not. Para preguntar, cambia el sitio de sujeto y verbo: You are → Are you…?`,
		intro: `Con to be no hace falta ningún verbo auxiliar. Para negar, añade not: I am not, he is not, they are not; al hablar: isn't, aren't (con I solo existe I'm not). Para preguntar, el verbo pasa delante del sujeto: Are you a student? Is she your sister? Am I late? Y las respuestas cortas repiten el verbo: Yes, I am. No, she isn't. Nunca se responde solo «Yes, I» ni «No, I not».`,
		tips: [
			rule(`Negativo: be + not`, `I am not (I'm not), you are not (aren't), he / she / it is not (isn't), we / they are not (aren't). No existe «amn't». Hay dos formas cortas: you aren't o you're not, he isn't o he's not: las dos valen.`, [[`I'm not tired. She isn't a doctor.`, `No estoy cansado. Ella no es médica.`, `I'm not,isn't`], [`They aren't at home.`, `No están en casa.`, `aren't`]], [`Tom ____ my brother.`, `isn't`, `aren't / amn't`, `Tom = he: is not, isn't.`], { visual: people({ affirmative: `am are is are are are`, negative: `am_not aren't isn't aren't aren't aren't` }) }),
			rule(`Preguntas: el verbo va primero`, `Para preguntar, cambia el orden: You are a student → Are you a student? He is tall → Is he tall? En español es el tono el que pregunta; en inglés es el orden de las palabras.`, [[`Are you hungry? Is she at home?`, `¿Tienes hambre? ¿Está ella en casa?`, `Are you,Is she`], [`Am I late?`, `¿Llego tarde?`, `Am I`]], [`____ they from Texas?`, `Are`, `Is / Do`, `They va con are, y el verbo sube delante.`], { visual: { kind: `bracket`, columns: [`verbo`, `sujeto`, `resto`], hot: [0], caption: `El verbo to be sube delante del sujeto.`, rows: [{ cells: [`Are`, `you`, `a student?`], en: `¿Eres estudiante?` }, { cells: [`Is`, `she`, `your sister?`], en: `¿Es ella tu hermana?` }, { cells: [`Am`, `I`, `late?`], en: `¿Llego tarde?` }] } }),
			rule(`Respuestas cortas`, `Se responde con yes o no, el pronombre y el verbo: Yes, I am. No, he isn't. Al final de la respuesta afirmativa no se contrae: Yes, I am, nunca «Yes, I'm». En la negativa valen isn't o 's not: No, he isn't. No, he's not.`, [[`Are you Ana? – Yes, I am.`, `¿Eres Ana? – Sí.`, `Yes, I am`], [`Is she a nurse? – No, she isn't.`, `¿Es enfermera? – No.`, `No, she isn't`]], [`Are you Spanish? – No, I ____. I'm Mexican.`, `'m not`, `aren't / isn't`, `Con I, la forma corta negativa es I'm not.`]),
			rule(`No y not`, `No es una respuesta (No, I'm not). Not niega el verbo: He is not a doctor. No se puede decir «He is no a doctor». Con adjetivos, igual: The coffee is not hot.`, [[`No, I'm not. I'm not tired.`, `No, no lo soy. No estoy cansado.`, `No,not`], [`She is not a doctor.`, `Ella no es médica.`, `is not`]], [`He is ____ a doctor.`, `not`, `no / don't`, `Para negar el verbo se usa not.`], { trap: `«No soy médico» es I'm not a doctor. «No» solo es la respuesta.` })
		],
		remember: [`Negativo: be + not; pregunta: el verbo antes del sujeto.`, `Yes, I am. / No, I'm not. Sin contracción al final de un yes.`],
		vocab: `a nurse = enfermero, enfermera
late = tarde, con retraso
tired = cansado
Spanish = español
Mexican = mexicano
at work = en el trabajo
sick = enfermo
single = soltero
married = casado
big = grande`,
		table: { columns: [`afirmativa`, `negativa`, `pregunta`], rows: [[`I am`, `I'm not`, `Am I?`], [`you are`, `you aren't`, `Are you?`], [`he is`, `he isn't`, `Is he?`], [`we / they are`, `we / they aren't`, `Are we / they?`]] },
		context: [`Are you Ana? – No, I'm not. I'm Eva. Ana isn't here. She's at work.`, `¿Eres Ana? – No. Soy Eva. Ana no está aquí. Está en el trabajo.`],
		mistakes: [[`Yes, I'm.`, `Yes, I am.`, `En una respuesta afirmativa corta no se contrae el verbo.`], [`You are a student?`, `Are you a student?`, `En inglés el verbo sube delante del sujeto.`]],
		s: `I ____ tired. (no) | am not / 'm not | amn't, isn't, aren't | No estoy cansado. | Con I, la forma negativa es I'm not.
You ____ late. (no) | aren't / are not / 're not | isn't, am not, don't | No llegas tarde. | You va con are: aren't.
He ____ a doctor. He's a nurse. | isn't / is not / 's not | aren't, am not, don't | Él no es médico. Es enfermero. | He va con is: isn't.
It ____ expensive. (no) | isn't / is not / 's not | aren't, am not, don't | No es caro. | It va con is: isn't.
We ____ from Canada. We're from Brazil. | aren't / are not / 're not | isn't, am not, don't | No somos de Canadá. Somos de Brasil. | We va con are: aren't.
They ____ at home. (no) | aren't / are not / 're not | isn't, am not, don't | No están en casa. | They va con are: aren't.
____ you a student? | Are | Is, Am, Do | ¿Eres estudiante? | Con you se pregunta con are.
____ she your sister? | Is | Are, Am, Does | ¿Es ella tu hermana? | Con she se pregunta con is.
____ I late? | Am | Is, Are, Do | ¿Llego tarde? | Con I se pregunta con am.
____ they from Texas? | Are | Is, Am, Do | ¿Son de Texas? | Con they se pregunta con are.
____ it cold today? | Is | Are, Am, Does | ¿Hace frío hoy? | Con it se pregunta con is.
Are you Ana? – Yes, I ____. | am | 'm, are, is | ¿Eres Ana? – Sí. | Al final de la respuesta no se contrae: Yes, I am.
Is Tom your brother? – Yes, he ____. | is | 's, are, am | ¿Es Tom tu hermano? – Sí. | Respuesta corta: Yes, he is.
Are they hungry? – No, they ____. | aren't / are not / 're not | isn't, don't, am not | ¿Tienen hambre? – No. | They va con are: No, they aren't.
Is she a teacher? – No, she ____. | isn't / is not / 's not | aren't, am not, doesn't | ¿Es profesora? – No. | She va con is: No, she isn't.
Are you Spanish? – No, I ____. I'm Mexican. | 'm not / am not | aren't, isn't, don't | ¿Eres español? – No. Soy mexicano. | Con I: No, I'm not.
Is it a big city? – Yes, ____ is. | it | he, she, there | ¿Es una ciudad grande? – Sí. | La pregunta usa it, la respuesta también.
Are we late? – Yes, we ____. | are | 're, is, do | ¿Llegamos tarde? – Sí. | Respuesta corta sin contraer: Yes, we are.
____ your name Eva? | Is | Are, Am, Do | ¿Te llamas Eva? | Your name = it: is.
My sister ____ married. She's single. | isn't / is not / 's not | aren't, am not, doesn't | Mi hermana no está casada. Es soltera. | My sister = she: isn't.`
	}),

	read('en_a1_1_read_boring', 'A town called Boring', {
		covers: ['en11.be', 'en11.pronouns'],
		hook: `Un pueblo de Oregón se llama «Aburrido», y tiene dos amigos con nombres igual de raros.`,
		intro: `Existe un pueblo en Estados Unidos que se llama Boring, «aburrido». Y no está solo: tiene un pueblo hermano en Escocia y otro en Australia, con nombres igual de curiosos. El texto es corto y usa casi solo el verbo to be: es, está, son, no es. Si lees despacio, entenderás casi todo sin diccionario. Léelo una vez para la historia y otra vez para responder a las preguntas, sin traducir palabra por palabra.`,
		tips: [
			rule(`Busca el verbo to be`, `El texto tiene muchos is y are. Marcan quién o qué es algo: Boring is a town, the streets are quiet. Si encuentras is not o isn't, la frase niega algo.`, [[`Boring is a small town.`, `Boring es un pueblo pequeño.`, `is`], [`The houses are not big.`, `Las casas no son grandes.`, `are not`]], [`«The streets are quiet» habla de…`, `varias calles`, `una calle / un pueblo`, `Streets es plural: are.`]),
			rule(`Palabras que ya conoces`, `Muchas palabras se parecen al español: city, family, famous, tourist, photo. Confía en ellas y deja que te lleven a las que no conoces. Cuidado con los falsos amigos: «quiet» es tranquilo, no «quieto».`, [[`Boring is near the city.`, `Boring está cerca de la ciudad.`, `city`], [`Many visitors are in the town.`, `Hay muchos visitantes en el pueblo.`, `visitors`]], [`«Famous» significa…`, `famoso`, `fantástico / falso`, `Se parece al español: famoso.`], { kind: `mnemonic` }),
			rule(`Dónde mirar una respuesta`, `Cada pregunta se responde en una o dos frases. Busca en el texto el nombre propio o la palabra clave de la pregunta, y lee esa frase y la siguiente.`, [[`Dull is a small village in Scotland.`, `Dull es una aldea pequeña de Escocia.`, `Dull`], [`Bland is a place in Australia.`, `Bland es una comarca de Australia.`, `Bland`]], [`Para «Where is Dull?», buscas…`, `la palabra Dull`, `la palabra Boring / la palabra Portland`, `La respuesta está donde aparece el nombre.`], { visual: { kind: `moves`, caption: `Cómo responder una pregunta de lectura.`, moves: [{ label: `Lee la pregunta`, de: [`Where is Dull?`] }, { label: `Busca la palabra clave`, de: [`Dull`] }, { label: `Lee la frase`, de: [`Dull is a small village in Scotland.`] }, { label: `Elige`, de: [`in Scotland`] }] } })
		],
		vocab: `a town = pueblo, ciudad pequeña
a village = aldea
near = cerca de
quiet = tranquilo
busy = concurrido
a street = calle
a man = hombre
a family name = apellido
funny = gracioso
famous = famoso
a sign = letrero
friendly = amable`,
		remember: [`is / are marcan quién o qué es algo.`, `Busca la palabra clave de la pregunta en el texto.`],
		exam: EXAM_READ,
		passageTitle: 'Boring, Dull and Bland',
		text: `Boring is a small town in Oregon, in the United States. It is near Portland, a big city. The town is quiet. The streets are not busy and the houses are not big.

But is Boring a boring place? No, it isn't! The name is not about the town. It is the family name of a man, William Boring.

Boring has two funny friends. Dull is a small village in Scotland. Bland is a place in Australia. The three places are partners. In English, boring, dull and bland are words for things that are not interesting. That is the joke!

The people of the three places are friendly. Many visitors are in Boring for a photo with the town sign. They are happy, and they are not bored. Are you in Oregon? Then say hello to Boring.`,
		tr: `Boring es un pueblo pequeño de Oregón, en Estados Unidos. Está cerca de Portland, una ciudad grande. El pueblo es tranquilo. Las calles no están concurridas y las casas no son grandes.

Pero, ¿es Boring un lugar aburrido? ¡No, no lo es! El nombre no habla del pueblo. Es el apellido de un hombre, William Boring.

Boring tiene dos amigos graciosos. Dull es una aldea pequeña de Escocia. Bland es una comarca de Australia. Los tres lugares son socios. En inglés, boring, dull y bland son palabras para cosas que no son interesantes. ¡Ese es el chiste!

La gente de los tres lugares es amable. Muchos visitantes están en Boring para sacarse una foto con el letrero del pueblo. Están contentos y no están aburridos. ¿Estás en Oregón? Entonces saluda a Boring.`,
		q: `Where is Boring? | in Texas | *in Oregon | in Scotland || «Boring is a small town in Oregon.» || ¿Dónde está Boring?
Which big city is near Boring? | Chicago | Seattle | *Portland || «It is near Portland, a big city.» || ¿Qué ciudad grande está cerca de Boring?
Is Boring a big town? | Yes, it is. | *No, it isn't. | It is a city. || «Boring is a small town.» || ¿Es Boring un pueblo grande?
What are the streets like? | busy | big | *not busy || «The streets are not busy.» || ¿Cómo son las calles?
Is Boring a boring place? | Yes, it is. | *No, it isn't. | Maybe. || «But is Boring a boring place? No, it isn't!» || ¿Es Boring un lugar aburrido?
What is Boring? | an animal | *a family name | a city in Scotland || «It is the family name of a man, William Boring.» || ¿Qué es Boring?
What is the man's name? | Portland Boring | William Dull | *William Boring || «William Boring.» || ¿Cómo se llama el hombre?
Where is Dull? | in Australia | *in Scotland | in Oregon || «Dull is a small village in Scotland.» || ¿Dónde está Dull?
Where is Bland? | in Scotland | *in Australia | in Texas || «Bland is a place in Australia.» || ¿Dónde está Bland?
How many places are partners? | two | *three | four || Boring, Dull y Bland: «The three places are partners.» || ¿Cuántos lugares son socios?
What is the joke? | The towns are very big. | *The names mean “not interesting”. | The towns are very old. || «Boring, dull and bland are words for things that are not interesting.» || ¿Cuál es el chiste?
Who is in Boring for a photo? | the partners | the teachers | *the visitors || «Many visitors are in Boring for a photo with the town sign.» || ¿Quién está en Boring para sacarse una foto?
In the text, “quiet” means… | grande | *tranquilo | nuevo || «The town is quiet. The streets are not busy.» || En el texto, «quiet» significa…`
	}),

	fill('en_a1_1_articles', 'A, an, the', {
		covers: ['en11.articles'],
		hook: `El inglés no tiene género, pero sí artículos: a, an y the. Lo que manda no es la letra, sino el sonido.`,
		intro: `En inglés no hay el, la, los ni las: hay a, an y the, y nunca cambian con el género. A (o an) significa «uno cualquiera» y se usa con una cosa o persona que aparece por primera vez; the es «uno concreto», que ya conocemos o que es único. Lo difícil es elegir entre a y an: manda el sonido de la primera letra, no la letra (a university, an hour). Y hay dos diferencias con el español: la profesión lleva a (I am a teacher), y los plurales en general no llevan artículo.`,
		tips: [
			rule(`a o an: manda el sonido`, `An va delante de un sonido de vocal: an apple, an egg, an hour (la h no suena). A va delante de un sonido de consonante: a book, a house, a university (suena «yu»), a European. Lo que importa es cómo suena, no cómo se escribe.`, [[`a book, an apple`, `un libro, una manzana`, `a book,an apple`], [`an hour, a university`, `una hora, una universidad`, `an hour,a university`]], [`____ umbrella`, `an`, `a / the`, `Umbrella empieza con sonido de vocal: an umbrella.`], { visual: pairs(`a (sonido de consonante)`, `an (sonido de vocal)`, [[`a book`, `an apple`], [`a house`, `an hour`], [`a university`, `an umbrella`], [`a European car`, `an old car`]], `Escucha el primer sonido: h muda y u como «yu» cambian las reglas.`) }),
			rule(`La profesión lleva a`, `En español decimos «Soy profesor», sin artículo. En inglés la profesión lleva a o an: I am a teacher, she is an engineer. Es una de las faltas más comunes de los hispanohablantes.`, [[`I'm a teacher. She's an engineer.`, `Soy profesor. Ella es ingeniera.`, `a teacher,an engineer`], [`My father is a doctor.`, `Mi padre es médico.`, `a doctor`]], [`«Mi madre es enfermera»:`, `My mother is a nurse.`, `My mother is nurse. / My mother is the nurse.`, `La profesión lleva a o an.`], { trap: `«Soy estudiante» no es «I am student»: es I am a student.` }),
			rule(`a, o the?`, `A / an: algo cualquiera o nuevo en la conversación. The: algo que ya conocemos, o que es único (the sun, the United States). Primera vez: a; segunda vez: the.`, [[`I live in a big city. The city is New York.`, `Vivo en una ciudad grande. La ciudad es Nueva York.`, `a big city,The city`], [`The sun is hot.`, `El sol está caliente.`, `The sun`]], [`Tom has a dog. ____ dog is old.`, `The`, `A / An`, `Ya sabemos de qué perro hablamos: the.`], { visual: pairs(`primera vez: a / an`, `ya conocido: the`, [[`I see a dog.`, `The dog is big.`], [`She has an idea.`, `The idea is good.`], [`It is a city.`, `The city is old.`]], `A presenta, the señala.`) }),
			rule(`Plurales y cosas en general: sin artículo`, `El español dice «Los perros son animales» y «El café es bueno». El inglés no pone artículo cuando habla en general: Dogs are animals. Coffee is good. English is easy. The solo aparece si hablas de algo concreto: The coffee in this cup is cold.`, [[`Cats are small. Coffee is good.`, `Los gatos son pequeños. El café es bueno.`, `Cats,Coffee`], [`English is easy for me.`, `El inglés me resulta fácil.`, `English`]], [`____ are animals. (all dogs)`, `Dogs`, `The dogs / A dogs`, `En general, el plural va sin artículo.`])
		],
		remember: [`a / an según el sonido: an hour, a university.`, `Profesión: I am a teacher. En general, sin artículo: Dogs are animals.`],
		vocab: `a book = libro
an apple = manzana
an hour = hora
a university = universidad
an umbrella = paraguas
an engineer = ingeniero, ingeniera
a nurse = enfermero, enfermera
the sun = el sol
an egg = huevo
a man = hombre
an idea = idea`,
		table: { columns: [`artículo`, `se usa con`, `ejemplo`], rows: [[`a`, `sonido de consonante`, `a book, a university`], [`an`, `sonido de vocal`, `an apple, an hour`], [`the`, `algo conocido o único`, `the sun, the city`], [`(nada)`, `plurales en general`, `Dogs are animals.`]] },
		context: [`I'm a student at a university in Texas. My sister is an engineer. English is easy for us. The university is big.`, `Soy estudiante de una universidad de Texas. Mi hermana es ingeniera. El inglés nos resulta fácil. La universidad es grande.`],
		mistakes: [[`She is doctor.`, `She is a doctor.`, `La profesión lleva a o an en inglés.`], [`a hour`, `an hour`, `La h de hour no suena: empieza con sonido de vocal.`]],
		s: `She is ____ doctor. (her job) | a | an, the, two | Ella es médica. | La profesión lleva a; doctor empieza con sonido de consonante.
He is ____ engineer. (his job) | an | a, the, two | Él es ingeniero. | Engineer empieza con sonido de vocal: an.
My father is ____ teacher. (his job) | a | an, the, two | Mi padre es profesor. | La profesión lleva a delante de consonante.
It is ____ umbrella. (any umbrella) | an | a, the, two | Es un paraguas. | Umbrella empieza con sonido de vocal: an.
It is ____ hour from here. (60 minutes) | an | a, the, two | Está a una hora de aquí. | La h de hour no suena: an hour.
She is ____ university student. | a | an, the, two | Ella es estudiante universitaria. | University empieza con sonido «yu», de consonante: a.
He is ____ honest man. | an | a, the, two | Es un hombre honesto. | La h de honest no suena: an honest.
I am in a big city. ____ city is New York. | The | A, An, Two | Estoy en una ciudad grande. La ciudad es Nueva York. | La ciudad ya se mencionó: the.
____ sun is hot today. (there is only one) | The | A, An, Two | El sol está caliente hoy. | Solo hay un sol: the.
Ana is ____ best student in the class. | the | a, an, two | Ana es la mejor estudiante de la clase. | Con best se usa the.
____ are animals. (all cats) | Cats | The cats, A cat, An cat | Los gatos son animales. | En general, el plural no lleva artículo.
____ is my favorite language. (the language in general) | English | The English, An English, A English | El inglés es mi idioma favorito. | Los idiomas no llevan artículo.
I am ____ student. | a | an, the, two | Soy estudiante. | Student empieza con consonante: a student.
This is ____ orange. (any orange) | an | a, the, two | Esto es una naranja. | Orange empieza con sonido de vocal: an.
She is from ____ United States. | the | a, an, two | Ella es de Estados Unidos. | Con United States se usa the.
Mr. Lee is ____ old man. | an | a, the, two | El señor Lee es un hombre mayor. | Old empieza con sonido de vocal: an.
Excuse me, where is ____ restroom? (in this building) | the | a, an, two | Disculpe, ¿dónde está el baño? | El baño de este edificio es uno concreto: the.
My brother is ____ nurse. | a | an, the, two | Mi hermano es enfermero. | Nurse empieza con consonante: a nurse.
It is ____ European car. | a | an, the, two | Es un carro europeo. | European suena «yu»: a European.
Tom is ____ actor. | an | a, the, two | Tom es actor. | Actor empieza con sonido de vocal: an actor.`
	}),

	fill('en_a1_1_plurals', "Plurales: books, boxes, cities, men", {
		covers: ['en11.plural'],
		hook: `En español el plural cambia el artículo y el sustantivo. En inglés solo cambia el sustantivo: -s casi siempre.`,
		intro: `El plural regular se forma con -s: book → books. Hay tres variantes de ortografía: -es después de s, x, ch, sh y z (box → boxes), y delante de y consonante cambia a -ies (city → cities), pero boy → boys. Algunas palabras en -f hacen -ves (knife → knives). Y hay un grupo de plurales irregulares muy frecuentes que se aprenden de memoria: man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth. Sheep y fish no cambian.`,
		tips: [
			rule(`Regular: -s y -es`, `La mayoría de las palabras añade -s: book → books. Si acaban en s, x, ch, sh o z, se añade -es: bus → buses, box → boxes, watch → watches, dish → dishes. Se pronuncia una sílaba más: «bóksis».`, [[`one book, two books`, `un libro, dos libros`, `books`], [`one box, three boxes`, `una caja, tres cajas`, `boxes`]], [`one watch → two ____`, `watches`, `watchs / watchies`, `Después de ch se añade -es.`], { visual: pairs(`singular`, `plural`, [[`book`, `books`], [`bus`, `buses`], [`box`, `boxes`], [`watch`, `watches`], [`dish`, `dishes`]], `-s para casi todo; -es después de s, x, ch, sh.`) }),
			rule(`y → ies, f → ves`, `Consonante + y: la y cambia a -ies (city → cities, baby → babies). Vocal + y: solo -s (boy → boys, day → days). Algunas palabras en -f o -fe hacen -ves: knife → knives, leaf → leaves.`, [[`one city, two cities`, `una ciudad, dos ciudades`, `cities`], [`one boy, two boys`, `un niño, dos niños`, `boys`]], [`one baby → two ____`, `babies`, `babys / babyes`, `Consonante + y: cambia a -ies.`], { trap: `«Citys» y «knifes» son errores muy comunes: cities, knives.` }),
			rule(`Irregulares que debes saber`, `Son pocos pero muy frecuentes: man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth. Sheep y fish no cambian: one sheep, two sheep.`, [[`two men and three women`, `dos hombres y tres mujeres`, `men,women`], [`four children, ten people`, `cuatro niños, diez personas`, `children,people`]], [`one tooth → two ____`, `teeth`, `tooths / teeths`, `Tooth es irregular: teeth.`], { visual: pairs(`singular`, `plural`, [[`man`, `men`], [`woman`, `women`], [`child`, `children`], [`person`, `people`], [`foot`, `feet`], [`tooth`, `teeth`]], `Seis plurales para aprender de memoria.`) }),
			rule(`Sin plural: people, news, money`, `People ya es plural (people are, nunca «peoples» ni «a people»). Money, water, news y information no tienen plural: The news is good. How much money?. Y sheep y fish no cambian.`, [[`The people are friendly.`, `La gente es amable.`, `people`], [`The news is good.`, `La noticia es buena.`, `news is`]], [`The people ____ friendly.`, `are`, `is / am`, `People es plural: are.`])
		],
		remember: [`-s; -es tras s, x, ch, sh; consonante + y → -ies.`, `man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth.`],
		vocab: `a box = caja
a bus = autobús
a watch = reloj de pulsera
a dish = plato
a city = ciudad
a boy = niño
a baby = bebé
a knife = cuchillo
a sheep = oveja
a fish = pez
a tomato = tomate`,
		table: { columns: [`regla`, `singular`, `plural`], rows: [[`-s`, `book`, `books`], [`-es`, `box`, `boxes`], [`-ies`, `city`, `cities`], [`-ves`, `knife`, `knives`], [`irregular`, `child`, `children`]] },
		context: [`Three boxes are on the table and two men are at the door. Five children and ten people are in the park. The babies are happy.`, `Hay tres cajas sobre la mesa y dos hombres en la puerta. Cinco niños y diez personas están en el parque. Los bebés están contentos.`],
		mistakes: [[`two citys`, `two cities`, `Consonante + y cambia a -ies.`], [`three childs`, `three children`, `Child es irregular: children.`]],
		s: `Two ____ are on the table. (book) | books | bookes, bookies, book | Dos libros están sobre la mesa. | La mayoría añade solo -s.
Three ____ are on the table. (box) | boxes | boxs, boxies, box | Tres cajas están sobre la mesa. | Después de x se añade -es.
Five ____ are in the street. (bus) | buses | buss, busies, bus | Cinco autobuses están en la calle. | Después de s se añade -es.
Two ____ are in the kitchen. (dish) | dishes | dishs, dishies, dish | Dos platos están en la cocina. | Después de sh se añade -es.
Three ____ are very big. (city) | cities | citys, cityes, city | Tres ciudades son muy grandes. | Consonante + y cambia a -ies.
Two ____ are in the park. (boy) | boys | boies, boyes, boy | Dos niños están en el parque. | Vocal + y solo añade -s.
Six ____ are in the class. (woman) | women | womans, womens, womanes | Seis mujeres están en la clase. | Woman es irregular: women.
Two ____ are at the door. (man) | men | mans, mens, manes | Dos hombres están en la puerta. | Man es irregular: men.
Four ____ are at school. (child) | children | childs, childrens, childes | Cuatro niños están en la escuela. | Child es irregular: children.
Ten ____ are at the party. (person) | people | peoples, persones, person | Diez personas están en la fiesta. | El plural de person es people.
My ____ are cold. (foot) | feet | foots, feets, feeties | Tengo los pies fríos. | Foot es irregular: feet.
Her ____ are white. (tooth) | teeth | tooths, teeths, toothes | Sus dientes son blancos. | Tooth es irregular: teeth.
Two ____ are in the field. (sheep) | sheep | sheeps, sheepes, sheepies | Dos ovejas están en el campo. | Sheep no cambia en plural.
Three ____ are in the water. (fish) | fish | fishs, fishies, fishen | Tres peces están en el agua. | Fish no cambia en plural.
Three ____ are red. (tomato) | tomatoes | tomatos, tomatoies, tomato | Tres tomates son rojos. | Tomato hace tomatoes.
Four ____ are in the box. (watch) | watches | watchs, watchies, watch | Cuatro relojes están en la caja. | Después de ch se añade -es.
Two ____ are on the shelf. (knife) | knives | knifes, knifies, knifs | Dos cuchillos están en el estante. | Knife hace knives.
Five ____ are in the room. (baby) | babies | babys, babyes, baby | Cinco bebés están en la habitación. | Consonante + y cambia a -ies.
Three ____ are in the kitchen. (glass) | glasses | glasss, glassies, glass | Tres vasos están en la cocina. | Después de ss se añade -es.
Only two ____ are left. (day) | days | daies, dayes, day | Solo quedan dos días. | Vocal + y solo añade -s.`
	}),

	fill('en_a1_1_this_that', 'This, that, these, those', {
		covers: ['en11.demonstratives'],
		hook: `Este, ese, aquel: el español tiene tres distancias. El inglés solo dos: cerca (this) y lejos (that).`,
		intro: `This y that señalan una sola cosa; these y those señalan varias. This / these son para lo que está cerca de ti (en tu mano, en tu mesa); that / those para lo que está lejos. El español tiene tres grados (este, ese, aquel), pero el inglés solo dos: ese y aquel se dicen that. Y recuerda que el plural cambia el sustantivo: this book, these books. En conversación, that is suele contraerse a that's, pero this is no se contrae.`,
		tips: [
			rule(`Cerca y lejos`, `This (uno, cerca), these (varios, cerca), that (uno, lejos), those (varios, lejos). Si lo tienes en la mano o a tu lado: this / these. Si lo señalas desde lejos: that / those.`, [[`This is my phone. That is your car.`, `Este es mi teléfono. Aquel es tu carro.`, `This,That`], [`These are my keys. Those are your shoes.`, `Estas son mis llaves. Aquellos son tus zapatos.`, `These,Those`]], [`____ is my phone. (it's in my hand)`, `This`, `That / Those`, `Lo tienes en la mano: this.`], { visual: pairs(`cerca`, `lejos`, [[`this book`, `that book`], [`these books`, `those books`]], `Una sola cosa o varias, cerca o lejos.`) }),
			rule(`Dos grados, no tres`, `El español distingue este / ese / aquel. El inglés une ese y aquel en that. Si no sabes cuál usar, piensa solo: ¿cerca de mí o lejos de mí?`, [[`This coffee is hot. That coffee is cold.`, `Este café está caliente. Ese café está frío.`, `This,That`], [`What's that?`, `¿Qué es eso?`, `What's that`]], [`«Aquellos niños» (lejos):`, `Those children`, `These children / That children`, `Plural y lejos: those.`]),
			rule(`This y these con plural`, `This y that van con singular; these y those con plural: this book, these books. Un error frecuente es «these book». La pronunciación también cambia: this «dis», these «diiz».`, [[`This book, these books.`, `Este libro, estos libros.`, `This book,these books`], [`That man, those men.`, `Ese hombre, esos hombres.`, `That man,those men`]], [`____ shoes are new.`, `These`, `This / That`, `Shoes es plural: these o those.`], { trap: `«These book» es un error: these + plural, this + singular.` }),
			rule(`That's, what's: contracciones`, `That is se contrae a that's: That's my car. This is no se contrae. En preguntas: What's this? What's that? Who's that? Y en respuestas: It's a phone. Para los plurales: What are these? They're keys.`, [[`What's that? – It's a lamp.`, `¿Qué es eso? – Es una lámpara.`, `What's that`], [`What are these? – They're keys.`, `¿Qué son estos? – Son llaves.`, `What are these`]], [`What ____ those? – They're books.`, `are`, `is / am`, `Those es plural: are.`])
		],
		remember: [`this / these = cerca; that / those = lejos.`, `Singular: this, that. Plural: these, those.`],
		vocab: `this = este, esta, esto
that = ese, esa, aquel, eso
these = estos, estas
those = esos, esas, aquellos
a key = llave
a shoe = zapato
a phone = teléfono
a bag = bolsa
a coat = abrigo
over there = allá`,
		table: { columns: [``, `cerca`, `lejos`], rows: [[`singular`, `this`, `that`], [`plural`, `these`, `those`]] },
		context: [`This is my bag. That is your coat over there. These are my keys and those are your shoes.`, `Esta es mi bolsa. Aquel es tu abrigo, allá. Estas son mis llaves y aquellos son tus zapatos.`],
		mistakes: [[`These book is new.`, `This book is new.`, `Singular: this; plural: these.`], [`This's my bag.`, `This is my bag.`, `This is no se contrae; that is sí: that's.`]],
		s: `____ is my phone. (it's in your hand) | This | That, These, Those | Este es mi teléfono. | Lo tienes en la mano: this.
____ is your car over there. | That | This, These, Those | Aquel es tu carro, allá. | Está lejos y es uno: that.
____ are my keys. (they're in your hand) | These | Those, This, That | Estas son mis llaves. | Varias cosas cerca: these.
____ are your shoes by the door. (over there) | Those | These, This, That | Aquellos son tus zapatos, junto a la puerta. | Varias cosas lejos: those.
What's ____? (you hold a strange object) | this | these, those, are | ¿Qué es esto? | Lo tienes en la mano: this.
Look at ____ mountains over there! | those | these, this, that | ¡Mira esas montañas de allá! | Varias y lejos: those.
____ coffee is hot. (the cup in your hand) | This | That, These, Those | Este café está caliente. | Es uno y está en tu mano: this.
____ shirts are cheap. (the ones in your hands) | These | This, That, Those | Estas camisas son baratas. | Varias, cerca: these.
____ is my brother over there. | That | This, These, Those | Aquel es mi hermano, allá. | Uno y lejos: that.
Is ____ your bag? (it's across the room) | that | this, these, those | ¿Es esa tu bolsa? | Está lejos: that.
____ apples here are good. | These | This, That, Those | Estas manzanas de aquí están buenas. | Plural y aquí: these.
Who are ____ people over there? | those | these, this, that | ¿Quiénes son esas personas de allá? | Plural y lejos: those.
____ is Ana. (she is next to you) | This | These, Those, That | Ella es Ana. | Está a tu lado: this.
How much are ____ shoes? (the ones you hold) | these | this, that, those | ¿Cuánto cuestan estos zapatos? | Plural, en tu mano: these.
How much is ____ bag? (it's on a shelf across the store) | that | these, those, this | ¿Cuánto cuesta esa bolsa? | Una sola y lejos: that.
____ are my parents. (you hold their photo) | These | This, That, Those | Ellos son mis padres. | Plural y cerca: these.
____ isn't my umbrella. (it's across the room) | That | These, Those, This | Ese no es mi paraguas. | Uno y lejos: that.
____ children are my cousins. (over there) | Those | These, This, That | Aquellos niños son mis primos. | Plural y lejos: those.
Is ____ your coat? (the one you hold) | this | those, these, that | ¿Es este tu abrigo? | Lo tienes en la mano: this.
____ are expensive. (the shoes across the store) | Those | These, This, That | Aquellos son caros. | Plural y lejos: those.`
	}),

	listen('en_a1_1_listen_yardsale', 'At a yard sale', {
		covers: ['en11.demonstratives', 'en11.articles', 'en11.plural'],
		hook: `Un sábado, delante de una casa: una cámara vieja, unos libros y una guitarra roja.`,
		intro: `En Estados Unidos mucha gente vende sus cosas usadas delante de su casa un fin de semana: es el yard sale (en inglés británico: car boot sale). Aquí una chica busca una ganga y un vecino vende de todo. Oyes this y that, a y an, plurales y precios en dólares. Escucha primero para saber qué compra, y después para cazar cada precio. Las cantidades no pasan de veinte: ya las conoces.`,
		tips: [
			rule(`This es cerca, that es lejos`, `El vendedor usa this para lo que tiene en la mano y that o those para lo que está más lejos. Cuando oigas «What's this?», alguien tiene el objeto en la mano.`, [[`What's this? – It's an old camera.`, `¿Qué es esto? – Es una cámara vieja.`, `What's this`], [`That's a guitar.`, `Aquello es una guitarra.`, `That's`]], [`«What's that?» pregunta por algo…`, `lejos`, `en la mano / pequeño`, `That = lejos de quien habla.`]),
			rule(`Precios con dólares`, `Un precio se dice con el número y dollars: ten dollars. Each significa «cada uno»: two dollars each. Para uno solo, dollar (one dollar). Entre amigos, a veces también «bucks».`, [[`It's ten dollars.`, `Cuesta diez dólares.`, `ten dollars`], [`They're two dollars each.`, `Cuestan dos dólares cada uno.`, `two dollars each`]], [`«Two dollars each» significa…`, `dos dólares cada uno`, `dos dólares en total / dos libros`, `Each = cada uno.`], { visual: pairs(`se dice`, `significa`, [[`ten dollars`, `$10`], [`two dollars each`, `$2 cada uno`], [`fifteen dollars`, `$15`], [`free`, `gratis`]], `Precio y unidad: each.`) }),
			rule(`It's, they're: respuestas a «What's…?»`, `Para una cosa respondes It's…; para varias, They're…. Y para la pregunta de sí o no: Is it good? – Yes, it is. Are they cheap? – Yes, they are.`, [[`What are those? – They're books.`, `¿Qué son esos? – Son libros.`, `They're`], [`Is it good? – Yes, it is.`, `¿Es bueno? – Sí, lo es.`, `Is it good`]], [`«Those are books» → They ____ books.`, `are`, `is / am`, `They va con are.`])
		],
		vocab: `a yard sale = venta de garaje
a camera = cámara
a guitar = guitarra
a dollar = dólar
each = cada uno
cheap = barato
free = gratis
old = viejo
a case = estuche
over there = allá
thing = cosa`,
		remember: [`this = cerca, that = lejos; each = cada uno.`, `It's… para uno, they're… para varios.`],
		exam: EXAM_LISTEN,
		speakers: { Lily: 'female', Ben: 'male' },
		passageTitle: 'Everything is cheap',
		text: `Lily: Hi! Good morning. Is this a yard sale?
Ben: Yes, it is. Welcome! Everything is cheap.
Lily: What's this? Is it a radio?
Ben: No, it isn't. It's an old camera. It's ten dollars.
Lily: Ten dollars? OK. And what are those?
Ben: Those are books. They're two dollars each.
Lily: Two dollars each. That's cheap! And that? The red thing over there?
Ben: That's a guitar. It's fifteen dollars.
Lily: A guitar! Is it good?
Ben: It's old, but it's good. It's my brother's guitar.
Lily: I'm a music student. I'm interested!
Ben: Great. Is that all?
Lily: Yes. The guitar and this book, please.
Ben: Fifteen and two. That's seventeen dollars.
Lily: Here you are.
Ben: Thank you. And the guitar case is free!
Lily: Free? Thank you! Have a nice day!`,
		tr: `Lily: ¡Hola! Buenos días. ¿Esto es una venta de garaje?
Ben: Sí, lo es. ¡Bienvenida! Todo es barato.
Lily: ¿Qué es esto? ¿Es una radio?
Ben: No, no lo es. Es una cámara vieja. Cuesta diez dólares.
Lily: ¿Diez dólares? Bueno. ¿Y qué son aquellos?
Ben: Aquellos son libros. Cuestan dos dólares cada uno.
Lily: Dos dólares cada uno. ¡Es barato! ¿Y aquello? ¿La cosa roja de allá?
Ben: Eso es una guitarra. Cuesta quince dólares.
Lily: ¡Una guitarra! ¿Es buena?
Ben: Es vieja, pero es buena. Es la guitarra de mi hermano.
Lily: Soy estudiante de música. ¡Me interesa!
Ben: Genial. ¿Es todo?
Lily: Sí. La guitarra y este libro, por favor.
Ben: Quince y dos. Son diecisiete dólares.
Lily: Aquí tiene.
Ben: Gracias. ¡Y el estuche de la guitarra es gratis!
Lily: ¿Gratis? ¡Gracias! ¡Que tengas un buen día!`,
		q: `What kind of sale is it? | a book sale | a car sale | *a yard sale || Lily pregunta «Is this a yard sale?» y Ben responde «Yes, it is». || ¿Qué tipo de venta es?
What is the first thing Lily asks about? | a radio | *an old camera | a book || Pregunta «What's this?» y Ben responde «It's an old camera». || ¿Por qué cosa pregunta Lily primero?
How much is the camera? | five dollars | *ten dollars | fifteen dollars || «It's ten dollars.» || ¿Cuánto cuesta la cámara?
What are “those”? | cameras | guitars | *books || «Those are books.» || ¿Qué son «those»?
How much is each book? | *two dollars | ten dollars | one dollar || «They're two dollars each.» || ¿Cuánto cuesta cada libro?
What color is the guitar? | blue | *red | black || Lily dice «The red thing over there?». || ¿De qué color es la guitarra?
How much is the guitar? | twelve dollars | *fifteen dollars | twenty dollars || «It's fifteen dollars.» || ¿Cuánto cuesta la guitarra?
Whose guitar is it? | Lily's | his father's | *his brother's || «It's my brother's guitar.» || ¿De quién es la guitarra?
What is Lily? | a doctor | *a music student | a teacher || «I'm a music student.» || ¿Qué es Lily?
What does Lily buy? | the camera | two books | *the guitar and a book || «The guitar and this book, please.» || ¿Qué compra Lily?
How much is the total? | fifteen dollars | *seventeen dollars | twenty dollars || «Fifteen and two. That's seventeen dollars.» || ¿Cuál es el total?
What is free? | the book | the camera | *the guitar case || «And the guitar case is free!» || ¿Qué es gratis?
“Cheap” means… | caro | viejo | *barato || Lily dice «That's cheap!» cuando oye el precio. || «Cheap» significa…`
	}),

	fill('en_a1_1_have', "Have y has", {
		covers: ['en11.have'],
		hook: `Tener se dice have, pero con he, she e it cambia a has. Y la edad nunca se dice con have.`,
		intro: `Have es el verbo de la posesión: I have a sister, we have a car. Es irregular en una sola persona: con he, she e it se dice has (no «haves»). Cuidado con los dos grandes contrastes con el español: la edad, el hambre, la sed y el frío no llevan have, sino to be (I am twenty, I am hungry), y have nunca significa «hay» (eso se dice there is, que verás más adelante). También sirve para comidas y enfermedades: have a coffee, have a cold.`,
		tips: [
			rule(`have, has`, `Have con I, you, we y they. Has con he, she e it, y con cualquier nombre singular: Ana has, my father has. Para varias personas, have: Tom and Eva have.`, [[`I have a sister. She has a brother.`, `Tengo una hermana. Ella tiene un hermano.`, `have,has`], [`We have a car. They have a house.`, `Tenemos un carro. Ellos tienen una casa.`, `We have,They have`]], [`My father ____ a small shop.`, `has`, `have / is`, `My father = he: has.`], { visual: people({ have: `have have has have have have` }) }),
			rule(`Tener ≠ have: edad, hambre, frío`, `En español tienes edad, hambre, sed, frío y calor. En inglés lo dices con to be: I am twenty, I am hungry, I am cold. Have solo traduce «tener» cuando es posesión, familia o rasgos físicos.`, [[`I have a car. I am twenty.`, `Tengo un carro. Tengo veinte años.`, `have a car,am twenty`], [`She has brown eyes. She is hungry.`, `Tiene ojos marrones. Tiene hambre.`, `has brown eyes,is hungry`]], [`«Tiene treinta años»:`, `He is thirty.`, `He has thirty. / He has thirty years.`, `La edad se dice con to be.`], { trap: `«Tengo hambre» no es «I have hunger» ni «I have hungry»: es I am hungry.`, visual: pairs(`have = tener (posesión)`, `to be = tener (estado)`, [[`I have a brother`, `I am twenty`], [`She has a car`, `She is hungry`], [`We have two cats`, `We are cold`], [`He has blue eyes`, `He is thirsty`]], `Posesión con have; edad y estados con to be.`) }),
			rule(`Have con comida y enfermedad`, `Have no es solo «tener». Para comidas decimos have breakfast, have a coffee, have lunch, have dinner. Para enfermedades: have a cold, have a headache, have a fever. Y have a good time = pasarlo bien.`, [[`I have breakfast at eight.`, `Desayuno a las ocho.`, `have breakfast`], [`She has a cold.`, `Ella tiene un resfriado.`, `has a cold`]], [`Ella tiene dolor de cabeza: She ____ a headache.`, `has`, `is / have`, `She va con has.`]),
			rule(`Una sola vez: has, nunca «haves»`, `El inglés solo cambia el verbo con he, she e it, y lo hace de forma irregular: have → has. Es un error frecuente decir «he have» o «she haves». Con nombres propios y con my + familiar, también has.`, [[`Ana has two brothers.`, `Ana tiene dos hermanos.`, `has`], [`My parents have a house.`, `Mis padres tienen una casa.`, `have`]], [`My parents ____ a house in Texas.`, `have`, `has / is`, `My parents = they: have.`], { trap: `«He have» es un error común: he has.` })
		],
		remember: [`I / you / we / they have; he / she / it has.`, `Edad, hambre y frío: to be, no have.`],
		vocab: `a sister = hermana
a brother = hermano
a car = coche, carro
a cat = gato
a dog = perro
a house = casa
a shop = tienda
a headache = dolor de cabeza
a cold = resfriado
brown eyes = ojos marrones
breakfast = desayuno`,
		table: { columns: [`persona`, `have`], rows: [[`I`, `have`], [`you`, `have`], [`he / she / it`, `has`], [`we`, `have`], [`they`, `have`]] },
		context: [`I have a sister and she has a brother. We have a cat. I am twenty and my sister is seventeen.`, `Tengo una hermana y ella tiene un hermano. Tenemos un gato. Yo tengo veinte años y mi hermana tiene diecisiete.`],
		mistakes: [[`He have a car.`, `He has a car.`, `Con he, she e it se dice has.`], [`I have twenty years.`, `I am twenty.`, `La edad se dice con to be.`]],
		s: `I ____ a sister. | have | has, am, is | Tengo una hermana. | Con I se usa have.
She ____ a brother. | has | have, is, are | Ella tiene un hermano. | She va con has.
You ____ a nice car. | have | has, are, am | Tienes un carro bonito. | Con you se usa have.
We ____ two cats. | have | has, are, is | Tenemos dos gatos. | Con we se usa have.
They ____ a big house. | have | has, are, is | Ellos tienen una casa grande. | Con they se usa have.
My father ____ a small shop. | has | have, is, are | Mi padre tiene una tienda pequeña. | My father = he: has.
Ana ____ long hair. | has | have, is, are | Ana tiene el pelo largo. | Ana = she: has.
The house ____ four rooms. | has | have, is, are | La casa tiene cuatro habitaciones. | The house = it: has.
Tom and Eva ____ two children. | have | has, are, is | Tom y Eva tienen dos hijos. | Dos personas = they: have.
I ____ twenty-five. (my age) | am / 'm | have, has, is | Tengo veinticinco años. | La edad se dice con to be.
He ____ thirty years old. | is / 's | has, have, are | Él tiene treinta años. | La edad se dice con to be.
She ____ a cold. | has | is, have, are | Ella tiene un resfriado. | Las enfermedades llevan have: she has.
My parents ____ a house in Texas. | have | has, are, is | Mis padres tienen una casa en Texas. | My parents = they: have.
It ____ a big garden. | has | have, is, are | Tiene un jardín grande. | It va con has.
You ____ brown eyes. | have | has, are, is | Tienes ojos marrones. | You va con have.
We ____ hungry. | are / 're | have, has, is | Tenemos hambre. | El hambre se dice con to be.
My sister ____ a new phone. | has | have, is, are | Mi hermana tiene un teléfono nuevo. | My sister = she: has.
I ____ an idea! | have | has, am, is | ¡Tengo una idea! | Con I se usa have.
She ____ a cat and two dogs. | has | have, is, are | Ella tiene un gato y dos perros. | She va con has.
My brother ____ a headache. | has | have, is, are | Mi hermano tiene dolor de cabeza. | La enfermedad lleva have: he has.`
	}),

	fill('en_a1_1_possessives', 'My, your, his, her', {
		match: `my = mi
your = tu / su (de usted)
his = su (de él)
her = su (de ella)
its = su (de una cosa)
our = nuestro
their = su (de ellos)`,
		covers: ['en11.possessives'],
		hook: `Su casa puede ser his, her, its, your o their. En inglés el dueño decide, no la cosa.`,
		intro: `Los posesivos son my, your, his, her, its, our y their. Van antes del sustantivo y nunca cambian con él: my friend, my friends. Lo decisivo es el dueño, no lo que posee: el español dice «su» para todos, el inglés elige según quién es el dueño: si es Tom, his; si es Ana, her; si son ellos, their. Y no se usa el artículo: no se dice «the my book». Con partes del cuerpo y la ropa, el inglés también usa el posesivo: I wash my hands.`,
		tips: [
			rule(`Siete posesivos`, `my (mi), your (tu, su de usted, vuestro, su de ustedes), his (su de él), her (su de ella), its (su de una cosa o animal), our (nuestro), their (su de ellos). Se escriben siempre antes del sustantivo.`, [[`My name is Ana. Your name is Tom.`, `Mi nombre es Ana. Tu nombre es Tom.`, `My,Your`], [`Our house is big. Their house is small.`, `Nuestra casa es grande. La casa de ellos es pequeña.`, `Our,Their`]], [`Ana y yo tenemos un perro. ____ dog is old.`, `Our`, `My / Her`, `Ana y yo: our.`], { visual: pairs(`sujeto`, `posesivo`, [[`I`, `my`], [`you`, `your`], [`he`, `his`], [`she`, `her`], [`it`, `its`], [`we`, `our`], [`they`, `their`]], `El posesivo viene del dueño.`) }),
			rule(`«Su» según el dueño`, `El español dice «su casa» para él, ella, usted, ellos y ustedes. En inglés pregunta primero: ¿quién es el dueño? Un hombre: his. Una mujer: her. Varios: their. Tú: your. No importa si lo poseído es masculino, femenino o plural.`, [[`Tom has a car. His car is red.`, `Tom tiene un carro. Su carro es rojo.`, `His`], [`Ana has a car. Her car is blue.`, `Ana tiene un carro. Su carro es azul.`, `Her`]], [`Ana has a brother. ____ name is Tom.`, `Her`, `His / Their`, `El dueño es Ana (mujer): her.`], { trap: `«Su hermana» de Tom es his sister; de Ana, her sister; de ellos, their sister.`, visual: { kind: `bracket`, columns: [`dueño`, `posesivo`, `cosa`], hot: [1], caption: `El posesivo cambia con el dueño, no con la cosa.`, rows: [{ cells: [`Tom`, `his`, `sister`], en: `la hermana de Tom` }, { cells: [`Ana`, `her`, `sister`], en: `la hermana de Ana` }, { cells: [`Tom and Ana`, `their`, `sister`], en: `la hermana de ellos` }] } }),
			rule(`Sin artículo, sin plural`, `Los posesivos no cambian con el sustantivo: my friend, my friends. No se les añade artículo: «the my book» no existe. Y con partes del cuerpo y ropa se usa siempre el posesivo (en español, el artículo): I wash my hands, she has her coat.`, [[`my brother, my brothers`, `mi hermano, mis hermanos`, `my brother,my brothers`], [`I wash my hands.`, `Me lavo las manos.`, `my hands`]], [`Me lavo las manos:`, `I wash my hands.`, `I wash the hands. / I wash me hands.`, `Con el cuerpo se usa el posesivo.`]),
			rule(`its y it's, their y they're`, `Its (sin apóstrofo) es posesivo: The dog has its bowl. It's es «it is»: It's a dog. Con their y they're pasa lo mismo: their house (de ellos), they're (they are).`, [[`The city is big. Its streets are busy.`, `La ciudad es grande. Sus calles están concurridas.`, `Its`], [`It's a big city.`, `Es una ciudad grande.`, `It's`]], [`The city is big. ____ streets are busy.`, `Its`, `It's / Their`, `Posesivo de una cosa: its, sin apóstrofo.`])
		],
		remember: [`my, your, his, her, its, our, their: el dueño manda.`, `Sin artículo y sin plural: my friends; I wash my hands.`],
		vocab: `a name = nombre
a husband = esposo
a wife = esposa
a car = carro
a bag = bolsa
hands = manos
a desk = escritorio
a room = habitación
parents = padres
kids = niños, hijos`,
		table: { columns: [`sujeto`, `posesivo`], rows: [[`I`, `my`], [`you`, `your`], [`he`, `his`], [`she`, `her`], [`it`, `its`], [`we`, `our`], [`they`, `their`]] },
		context: [`Tom has a sister. His sister is Ana and her husband is Ben. Their kids are Max and Lily. Our house is near their house.`, `Tom tiene una hermana. Su hermana es Ana y el esposo de ella es Ben. Sus hijos son Max y Lily. Nuestra casa está cerca de la de ellos.`],
		mistakes: [[`Ana has a sister. His name is Eva.`, `Ana has a sister. Her name is Eva.`, `El dueño es Ana, una mujer: her.`], [`The my book is new.`, `My book is new.`, `Los posesivos no llevan artículo.`]],
		s: `____ name is Ana. (I speak) | My | Me, I, Mine | Mi nombre es Ana. | Quien habla es el dueño: my.
Tom, ____ car is red. (you talk to Tom) | your | you, yours, you're | Tom, tu carro es rojo. | Hablas con Tom: your.
Tom has a sister. ____ name is Eva. | His | Her, Its, Their | Tom tiene una hermana. Su nombre es Eva. | El dueño es Tom, un hombre: his.
Ana has a brother. ____ name is Tom. | Her | His, Its, Their | Ana tiene un hermano. Su nombre es Tom. | El dueño es Ana, una mujer: her.
The city is big. ____ streets are busy. | Its | His, Her, Their | La ciudad es grande. Sus calles están concurridas. | El dueño es una cosa: its.
Ben and I are friends. ____ house is near. (Ben's and mine) | Our | My, Their, Your | Ben y yo somos amigos. Nuestra casa está cerca. | Ben y yo: our.
Pedro and María are doctors. ____ clinic is in Miami. | Their | Her, His, Our | Pedro y María son médicos. Su clínica está en Miami. | Dueños: dos personas: their.
Ana is my sister. ____ husband is Tom. | Her | His, Their, Its | Ana es mi hermana. Su esposo es Tom. | El dueño es Ana: her.
Tom is my brother. ____ wife is Ana. | His | Her, Their, Its | Tom es mi hermano. Su esposa es Ana. | El dueño es Tom: his.
Eva and Ana, ____ coffee is ready. (to two people) | your | you, yours, our | Eva y Ana, su café está listo. | Hablas con ellas: your.
I wash ____ hands. | my | the, me, mine | Me lavo las manos. | Con el cuerpo se usa el posesivo: my.
Tom and Eva have two kids. ____ names are Max and Lily. | Their | Her, His, Our | Tom y Eva tienen dos hijos. Sus nombres son Max y Lily. | Dos dueños: their.
Ana and I have a dog. ____ dog is old. | Our | My, Their, Her | Ana y yo tenemos un perro. Nuestro perro es viejo. | Ana y yo: our.
This is Mr. Lee. ____ daughter is a doctor. | His | Her, Their, Its | Este es el señor Lee. Su hija es médica. | El dueño es Mr. Lee: his.
Hi! ____ name is Sam. (I speak) | My | Me, I, Mine | ¡Hola! Me llamo Sam. | Quien habla es el dueño: my.
He is at ____ desk. | his | her, its, their | Él está en su escritorio. | El dueño es un hombre: his.
My brother and ____ wife live in Texas. (his wife) | his | her, their, your | Mi hermano y su esposa viven en Texas. | El dueño es mi hermano: his wife.
The children are in ____ room. | their | his, her, its | Los niños están en su habitación. | Varios dueños: their.
María is at home with ____ parents. | her | his, their, its | María está en casa con sus padres. | El dueño es María: her.
Are these ____ keys, Ana? | your | you, yours, you're | ¿Son tus llaves, Ana? | Hablas con Ana: your.`
	}),

	fill('en_a1_1_family', "La familia y 's", {
		match: `mother
father
son
daughter
grandmother
grandfather
aunt
uncle
cousin`,
		covers: ['en11.family'],
		hook: `«El carro de mi hermana» en inglés es my sister's car: primero el dueño, luego la cosa, y sin of.`,
		intro: `El español pone la cosa primero y el dueño después: «el carro de mi hermana». El inglés da la vuelta: añade 's al dueño y lo pone antes: my sister's car. Con un plural que acaba en -s solo se añade el apóstrofo: my parents' house; con un plural irregular se añade 's: the children's toys. Aprende también las palabras de la familia: mother, father, parents, brother, sister, son, daughter, grandmother, grandfather, aunt, uncle, cousin, husband y wife. Y cuidado: 's también puede ser «is».`,
		tips: [
			rule(`El dueño + 's + la cosa`, `Se dice el dueño, 's y la cosa: Ana's car, my sister's husband, my father's job. Nunca «the car of Ana» para personas: suena como un manual. «Of» se usa para cosas: the door of the room.`, [[`This is Ana's car.`, `Este es el carro de Ana.`, `Ana's car`], [`My sister's husband is a chef.`, `El esposo de mi hermana es chef.`, `sister's husband`]], [`«El teléfono de Ben»:`, `Ben's phone`, `the phone of Ben / Bens phone`, `El dueño con 's va delante.`], { visual: { kind: `blocks`, caption: `Dueño + 's + cosa.`, rows: [{ parts: [{ text: `my sister`, role: `stem` }, { text: `'s`, role: `suffix` }, { text: ` car` }], result: `my sister's car`, en: `el carro de mi hermana` }, { parts: [{ text: `Ana`, role: `stem` }, { text: `'s`, role: `suffix` }, { text: ` phone` }], result: `Ana's phone`, en: `el teléfono de Ana` }] } }),
			rule(`Plurales: parents' y children's`, `Si el dueño es plural y acaba en -s, solo se añade el apóstrofo: my parents' house, my grandparents' garden. Si el plural es irregular (children, men, women), se añade 's: the children's toys.`, [[`My parents' house is big.`, `La casa de mis padres es grande.`, `parents'`], [`The children's toys are here.`, `Los juguetes de los niños están aquí.`, `children's`]], [`«La casa de mis abuelos»:`, `my grandparents' house`, `my grandparent's house / my grandparents's house`, `Plural acabado en -s: solo el apóstrofo.`]),
			rule(`La familia`, `Mother (madre), father (padre), parents (padres), brother (hermano), sister (hermana), son (hijo), daughter (hija), grandmother (abuela), grandfather (abuelo), grandparents (abuelos), aunt (tía), uncle (tío), cousin (primo, prima), husband (esposo), wife (esposa). Son informales: mom, dad, grandma, grandpa.`, [[`My mom is a nurse. My dad is a teacher.`, `Mi mamá es enfermera. Mi papá es profesor.`, `mom,dad`], [`My aunt's son is my cousin.`, `El hijo de mi tía es mi primo.`, `aunt's son,cousin`]], [`El hijo de mi tío es mi…`, `cousin`, `brother / uncle`, `Cousin es primo o prima.`], { visual: pairs(`hombre`, `mujer`, [[`father (dad)`, `mother (mom)`], [`brother`, `sister`], [`son`, `daughter`], [`grandfather (grandpa)`, `grandmother (grandma)`], [`uncle`, `aunt`], [`husband`, `wife`]], `En inglés cousin es para los dos.`) }),
			rule(`'s: dueño o is`, `La misma 's puede ser dueño (Ana's car) o is (Ana's a doctor). Se distingue por lo que sigue: un sustantivo después = dueño; un adjetivo o un nombre de profesión = is. Y nunca se pone 's al final de una frase para «is».`, [[`Ana's car is red. Ana's a doctor.`, `El carro de Ana es rojo. Ana es médica.`, `Ana's car,Ana's a doctor`], [`Tom's my brother.`, `Tom es mi hermano.`, `Tom's`]], [`In «Ben's tall», 's es…`, `is`, `de Ben / has`, `Después viene un adjetivo: Ben is tall.`])
		],
		remember: [`El dueño va delante: my sister's car, Ana's phone.`, `Plural en -s: parents' house; irregular: children's toys.`],
		vocab: `a mother = madre
a father = padre
parents = padres
a son = hijo
a daughter = hija
a grandmother = abuela
a grandfather = abuelo
an aunt = tía
an uncle = tío
a cousin = primo, prima
a husband = esposo
a wife = esposa
a niece = sobrina
a toy = juguete`,
		table: { columns: [`dueño`, `forma`, `ejemplo`], rows: [[`singular`, `+ 's`, `my sister's car`], [`plural en -s`, `+ '`, `my parents' house`], [`plural irregular`, `+ 's`, `the children's toys`]] },
		context: [`This is my sister's car. It's my parents' car too. My brother's wife is Ana. She's a doctor, and her son is my nephew.`, `Este es el carro de mi hermana. También es el carro de mis padres. La esposa de mi hermano es Ana. Es médica y su hijo es mi sobrino.`],
		mistakes: [[`the car of my sister`, `my sister's car`, `Con personas, el dueño va delante con 's.`], [`my parent's house (de los dos)`, `my parents' house`, `Dos padres: parents' con el apóstrofo después de la s.`]],
		s: `This is ____ car. (my sister has it) | my sister's | my sisters, the car of my sister, my sister is | Este es el carro de mi hermana. | El dueño va delante con 's.
Ana is ____ wife. (she is married to Tom) | Tom's | Toms, Tom is, of Tom | Ana es la esposa de Tom. | El dueño con 's: Tom's wife.
____ house is big. (the house of my parents) | My parents' | My parents's, My parent's, Parents' my | La casa de mis padres es grande. | Plural en -s: solo el apóstrofo.
Tom is Ana's ____. (they are married; he is a man) | husband | wife, sister, mother | Tom es el esposo de Ana. | Un hombre casado con Ana: husband.
My mother's sister is my ____. | aunt | uncle, cousin, grandmother | La hermana de mi madre es mi tía. | Hermana de mi madre: aunt.
My father's father is my ____. | grandfather | grandmother, uncle, son | El padre de mi padre es mi abuelo. | Padre de mi padre: grandfather.
My uncle's son is my ____. | cousin | brother, uncle, grandfather | El hijo de mi tío es mi primo. | Hijo de mi tío: cousin.
My brother's daughter is my ____. | niece | cousin, aunt, sister | La hija de mi hermano es mi sobrina. | Hija de mi hermano: niece.
My parents have two children: a son and a ____. | daughter | mother, wife, aunt | Mis padres tienen dos hijos: un hijo y una hija. | Un hijo y una hija: daughter.
My mother and my father are my ____. | parents | cousins, children, sons | Mi madre y mi padre son mis padres. | Madre y padre juntos: parents.
____ hair is long. (the hair of Ana) | Ana's | Anas, Ana is, Of Ana | El pelo de Ana es largo. | El dueño con 's: Ana's hair.
The ____ toys are on the floor. (the toys of the children) | children's | childrens', childrens, childs' | Los juguetes de los niños están en el suelo. | Plural irregular: children's.
What's ____ name? (the name of your brother) | your brother's | your brothers, you brother, your brother is | ¿Cómo se llama tu hermano? | El dueño con 's: your brother's name.
It's ____ birthday today. (the birthday of Eva) | Eva's | Evas, Eva is, Of Eva | Hoy es el cumpleaños de Eva. | El dueño con 's: Eva's.
Eva is Tom's ____. (they are brother and sister; she is a woman) | sister | brother, uncle, father | Eva es la hermana de Tom. | Mujer de la misma familia: sister.
____ phone is new. (the phone of Ben) | Ben's | Bens, Ben is, Of Ben | El teléfono de Ben es nuevo. | El dueño con 's: Ben's phone.
This is my ____ house. (the house of my grandparents) | grandparents' | grandparents, grandparent, grandparents's | Esta es la casa de mis abuelos. | Plural en -s: solo el apóstrofo.
My father's brother is my ____. | uncle | aunt, cousin, grandfather | El hermano de mi padre es mi tío. | Hermano de mi padre: uncle.
Ana is my mother. I am her ____. (I am a girl) | daughter | son, sister, wife | Ana es mi madre. Yo soy su hija. | Una chica, hija de Ana: daughter.`
	}),

	read('en_a1_1_read_thanksgiving', 'Thanksgiving at Grandma\'s', {
		covers: ['en11.family', 'en11.have', 'en11.possessives', 'en11.be'],
		hook: `Una cena familiar de Acción de Gracias, un pavo enorme y un horno demasiado pequeño.`,
		intro: `Thanksgiving, el día de Acción de Gracias, es una de las fiestas familiares más importantes de Estados Unidos: se celebra el cuarto jueves de noviembre y toda la familia se reúne para comer pavo. La historia es inventada, pero el problema le pasa a mucha gente. Una chica de quince años presenta a su familia y cuenta un problema de cocina que tiene una solución inesperada. Lee primero para saber quién es quién; después, responde a las preguntas.`,
		tips: [
			rule(`Quién es quién`, `En un texto de familia, anota los nombres y las relaciones: Maya (la que cuenta), Joe y Rose (abuelos), Sam (tío). Cuando veas 's, mira el dueño: Grandma's oven = el horno de la abuela.`, [[`Grandma's oven is small.`, `El horno de la abuela es pequeño.`, `Grandma's oven`], [`My grandparents' house.`, `La casa de mis abuelos.`, `grandparents'`]], [`«Mrs. Hill's oven» es…`, `el horno de la señora Hill`, `la señora Hill es un horno / el horno de Hill's`, `El dueño con 's va delante.`]),
			rule(`Los posesivos te guían`, `His, her, their y our te dicen de quién se habla sin repetir nombres: «His wife is Lin» es la esposa de Sam; «Their sons» son los hijos de los dos.`, [[`Uncle Sam is a chef. His wife is Lin.`, `El tío Sam es chef. Su esposa es Lin.`, `His wife`], [`Their sons are five.`, `Sus hijos tienen cinco años.`, `Their sons`]], [`«His wife is Lin»: «his» es de…`, `Sam`, `Lin / Maya`, `His es de un hombre: Sam.`], { visual: { kind: `tree`, root: { q: `¿Quién es el dueño?`, yes: { q: `¿Un hombre?`, yes: { answer: `his`, de: `Uncle Sam: his wife` }, no: { answer: `her`, de: `Aunt Kate: her husband` } }, no: { answer: `their`, de: `Sam and Lin: their sons` } } } }),
			rule(`El problema y la solución`, `Muchas historias tienen tres partes: situación, problema y giro. Aquí: una familia grande, un horno pequeño, y una idea final. Busca la palabra but (pero): marca el problema.`, [[`The turkey is big, but the oven is small.`, `El pavo es grande, pero el horno es pequeño.`, `but`], [`Grandpa has an idea.`, `El abuelo tiene una idea.`, `has an idea`]], [`La palabra but marca…`, `un contraste o problema`, `una persona / un lugar`, `But significa «pero».`], { kind: `mnemonic` })
		],
		vocab: `Thanksgiving = Día de Acción de Gracias
a turkey = pavo
an oven = horno
a chef = cocinero, chef
a neighbor = vecino
next door = en la casa de al lado
twins = gemelos
grandparents = abuelos
a problem = problema
an idea = idea
big = grande
small = pequeño`,
		remember: [`Dueño + 's + cosa: Grandma's oven.`, `his / her / their dicen de quién se habla.`],
		exam: EXAM_READ,
		passageTitle: 'The big turkey',
		text: `My name is Maya and I'm fifteen. My family is big, and at Thanksgiving it is even bigger! Thanksgiving is on the fourth Thursday in November. This year, we are at my grandparents' house in Ohio.

My grandfather is Joe and my grandmother is Rose. They have three children: my mother, my uncle Sam and my aunt Kate. Uncle Sam is a chef. His wife is Lin, and their sons, my cousins Leo and Ben, are five years old.

Uncle Sam has a very big turkey. But Grandma's oven is small! Grandma isn't happy: "Sam, your turkey is big, but our oven is small!" Everybody is quiet.

Then Grandpa has an idea. "Mrs. Hill's oven is big, and her kitchen is next door!"

In the evening, the turkey is in Mrs. Hill's oven, and Mrs. Hill is at our table. The dinner is great, and our neighbor is a very happy woman.`,
		tr: `Me llamo Maya y tengo quince años. Mi familia es grande, ¡y en Acción de Gracias es todavía más grande! Thanksgiving es el cuarto jueves de noviembre. Este año estamos en la casa de mis abuelos, en Ohio.

Mi abuelo es Joe y mi abuela es Rose. Tienen tres hijos: mi madre, mi tío Sam y mi tía Kate. El tío Sam es chef. Su esposa es Lin, y sus hijos, mis primos Leo y Ben, tienen cinco años.

El tío Sam tiene un pavo muy grande. ¡Pero el horno de la abuela es pequeño! La abuela no está contenta: «Sam, tu pavo es grande, ¡pero nuestro horno es pequeño!». Todos se quedan callados.

Entonces el abuelo tiene una idea. «¡El horno de la señora Hill es grande, y su cocina está al lado!».

Por la noche, el pavo está en el horno de la señora Hill, y la señora Hill está en nuestra mesa. La cena es estupenda, y nuestra vecina es una mujer muy feliz.`,
		q: `How old is Maya? | thirteen | *fifteen | fifty || «I'm fifteen.» || ¿Cuántos años tiene Maya?
When is Thanksgiving? | in the summer | on Christmas | *on the fourth Thursday in November || «Thanksgiving is on the fourth Thursday in November.» || ¿Cuándo es Thanksgiving?
Where is the family this year? | at Maya's house | in Texas | *at Maya's grandparents' house || «We are at my grandparents' house in Ohio.» || ¿Dónde está la familia este año?
Who are Joe and Rose? | Maya's parents | *Maya's grandparents | Maya's neighbors || «My grandfather is Joe and my grandmother is Rose.» || ¿Quiénes son Joe y Rose?
How many children do Joe and Rose have? | two | *three | five || «They have three children.» || ¿Cuántos hijos tienen Joe y Rose?
What is Uncle Sam's job? | a nurse | a teacher | *a chef || «Uncle Sam is a chef.» || ¿Qué trabajo tiene el tío Sam?
Who is Lin? | Maya's mother | *Uncle Sam's wife | Aunt Kate || «His wife is Lin.» || ¿Quién es Lin?
How old are Leo and Ben? | fifteen | *five | fifty || «Their sons, my cousins Leo and Ben, are five years old.» || ¿Cuántos años tienen Leo y Ben?
What does Uncle Sam have? | a big oven | *a very big turkey | a small turkey || «Uncle Sam has a very big turkey.» || ¿Qué tiene el tío Sam?
What is the problem? | The turkey is small. | *Grandma's oven is small. | Mrs. Hill isn't at home. || «But Grandma's oven is small!» || ¿Cuál es el problema?
Who has an idea? | Maya | Grandma | *Grandpa || «Then Grandpa has an idea.» || ¿Quién tiene una idea?
Whose oven is big? | Grandma's | Aunt Kate's | *Mrs. Hill's || «Mrs. Hill's oven is big.» || ¿De quién es el horno grande?
Where is Mrs. Hill in the evening? | at home | *at the family's table | in the oven || «Mrs. Hill is at our table.» || ¿Dónde está la señora Hill por la noche?`
	}),

	fill('en_a1_1_countries', "Países, nacionalidades, idiomas", {
		match: `Spain
the United States
Germany
France
Japan
Spanish
English
French
Portuguese`,
		covers: ['en11.countries'],
		hook: `Spanish, Mexican, English: en inglés se escriben con mayúscula, y de dónde eres se dice I'm from…`,
		intro: `En español los países van con mayúscula, pero las nacionalidades y los idiomas con minúscula: mexicano, español, inglés. En inglés todo va con mayúscula: Mexican, Spanish, English. Para el origen hay dos formas: I'm from Mexico o I'm Mexican. El idioma se dice con speak, que aquí verás solo como bloque: I speak English; con he, she o it lleva -s (she speaks). Y no hay artículo delante del idioma: «English is easy», no «the English». Tampoco se dice «I am of Spain».`,
		tips: [
			rule(`Siempre con mayúscula`, `Países (Spain), nacionalidades (Spanish) e idiomas (Spanish) llevan mayúscula inicial. El español pone minúscula en nacionalidades e idiomas (español, mexicano): en inglés es un error escribir «spanish» o «mexican».`, [[`I am Mexican. I speak Spanish.`, `Soy mexicano. Hablo español.`, `Mexican,Spanish`], [`She is from Brazil.`, `Ella es de Brasil.`, `Brazil`]], [`Cómo se escribe «inglés»:`, `English`, `english / ENGLISH`, `Idiomas y nacionalidades llevan mayúscula inicial.`], { visual: pairs(`país`, `nacionalidad / idioma`, [[`Spain`, `Spanish`], [`France`, `French`], [`Germany`, `German`], [`Japan`, `Japanese`], [`the United States`, `American / English`], [`Brazil`, `Brazilian / Portuguese`]], `Algunos idiomas no son la nacionalidad: Brazilian ≠ idioma.`) }),
			rule(`De dónde eres: from`, `Pregunta: Where are you from? Respuesta: I'm from Peru o I'm Peruvian. Con from, nunca of: «I am of Peru» es un error frecuente. Al final de la pregunta va from, no al principio.`, [[`Where are you from? – I'm from Peru.`, `¿De dónde eres? – Soy de Perú.`, `Where are you from,I'm from`], [`She's from Spain. She's Spanish.`, `Ella es de España. Es española.`, `from Spain,Spanish`]], [`Soy de Chile:`, `I'm from Chile.`, `I'm of Chile. / I'm Chile.`, `El origen se dice con from.`]),
			rule(`speak: hablar un idioma`, `Para decir qué idiomas hablas: I speak English and Spanish. Con he, she o it, -s: she speaks. No lleva artículo: «I speak English», no «I speak the English». Por ahora, aprende estas frases como bloques.`, [[`I speak English and a little French.`, `Hablo inglés y un poco de francés.`, `I speak`], [`She speaks Portuguese.`, `Ella habla portugués.`, `speaks`]], [`He ____ Spanish.`, `speaks`, `speak / speaking`, `He lleva -s: he speaks.`], { trap: `«Hablo el inglés» no es «I speak the English»: los idiomas no llevan artículo.` }),
			rule(`The: unos pocos países`, `Casi todos los países van sin the: Spain, Mexico, Peru. Pero los nombres con palabras como United, Republic o plurales sí: the United States, the United Kingdom (the UK), the Netherlands, the Philippines.`, [[`I'm from the United States.`, `Soy de Estados Unidos.`, `the United States`], [`He lives in Spain.`, `Vive en España.`, `Spain`]], [`She is from ____ United States.`, `the`, `a / an`, `United States lleva the.`])
		],
		remember: [`Países, nacionalidades e idiomas: mayúscula siempre.`, `I'm from Peru / I'm Peruvian. I speak Spanish. the United States.`],
		vocab: `Mexico = México
Spain = España
the United States = Estados Unidos
Canada = Canadá
France = Francia
Germany = Alemania
Italy = Italia
Japan = Japón
China = China
Brazil = Brasil
Spanish = español
English = inglés
French = francés
Portuguese = portugués
Chinese = chino`,
		table: { columns: [`país`, `nacionalidad`, `idioma`], rows: [[`Mexico`, `Mexican`, `Spanish`], [`France`, `French`, `French`], [`Brazil`, `Brazilian`, `Portuguese`], [`Japan`, `Japanese`, `Japanese`], [`the United States`, `American`, `English`]] },
		context: [`I'm Ana. I'm from Peru. I'm Peruvian. I speak Spanish and English. My husband is from Canada. He's Canadian and speaks French.`, `Soy Ana. Soy de Perú. Soy peruana. Hablo español e inglés. Mi esposo es de Canadá. Es canadiense y habla francés.`],
		mistakes: [[`I am spanish.`, `I am Spanish.`, `Las nacionalidades llevan mayúscula en inglés.`], [`I am of Mexico.`, `I am from Mexico.`, `El origen se dice con from.`]],
		s: `I am ____ Mexico. | from | of, in, at | Soy de México. | El origen se dice con from.
She is from Spain. She is ____. | Spanish | Spain, spanish, Spanishs | Ella es de España. Es española. | Nacionalidad con mayúscula: Spanish.
Tom is from the United States. He is ____. | American | America, american, Americans | Tom es de Estados Unidos. Es estadounidense. | La nacionalidad es American, con mayúscula.
They are from France. They speak ____. | French | France, french, Frenches | Son de Francia. Hablan francés. | El idioma es French, con mayúscula.
Ana is from Brazil. She speaks ____. | Portuguese | Brazilian, Brazil, portuguese | Ana es de Brasil. Habla portugués. | En Brasil se habla portugués, no «brasileño».
Carlos is from Mexico. He ____ Spanish. | speaks | speak, speaking, say | Carlos es de México. Habla español. | Con he se añade -s: speaks.
I ____ English and Spanish. | speak | speaks, am speak, say | Hablo inglés y español. | Con I se usa speak, sin -s.
We are from Canada. We are ____. | Canadian | Canada, canadian, Canadians | Somos de Canadá. Somos canadienses. | La nacionalidad es Canadian, con mayúscula.
Mr. Tanaka is from Japan. He is ____. | Japanese | Japan, Japaneses, japanese | El señor Tanaka es de Japón. Es japonés. | La nacionalidad es Japanese, con mayúscula.
Where are you ____? | from | of, in, at | ¿De dónde eres? | La pregunta de origen termina en from.
I'm from Germany. I'm ____. | German | Germany, Germans, german | Soy de Alemania. Soy alemán. | La nacionalidad es German, con mayúscula.
They are from Italy. They are ____. | Italian | Italy, italian, Italia | Son de Italia. Son italianos. | La nacionalidad es Italian, con mayúscula.
Eva is from China. She speaks ____. | Chinese | China, Chineses, chinese | Eva es de China. Habla chino. | El idioma es Chinese, con mayúscula.
My teacher is from England. She speaks ____. | English | England, english, Englishs | Mi profesora es de Inglaterra. Habla inglés. | El idioma es English, con mayúscula.
He is from Peru. He is ____. | Peruvian | Peru, peruvian, Peruvians | Él es de Perú. Es peruano. | La nacionalidad es Peruvian, con mayúscula.
I speak ____ and Spanish. (the language of the US) | English | England, english, Englishs | Hablo inglés y español. | El idioma es English; England es el país.
Ana is from Colombia. She is ____. | Colombian | Colombia, colombian, Colombians | Ana es de Colombia. Es colombiana. | La nacionalidad es Colombian, con mayúscula.
In Mexico, people speak ____. | Spanish | Mexican, Mexico, spanish | En México se habla español. | El idioma es Spanish; Mexican es la nacionalidad.
She is from ____ United States. | the | a, an, two | Ella es de Estados Unidos. | United States lleva the.
Is she from Ireland? – Yes, she is ____. | Irish | Ireland, irish, Irishes | ¿Es de Irlanda? – Sí, es irlandesa. | La nacionalidad es Irish, con mayúscula.
Paris is in France. People there speak ____. | French | France, french, Frenchs | París está en Francia. Allí se habla francés. | El idioma es French, con mayúscula.`
	}),

	fill('en_a1_1_there_is', 'There is, there are', {
		covers: ['en11.there-is'],
		hook: `«Hay» no tiene un solo verbo en inglés: There is para uno, there are para varios. Y nunca have.`,
		intro: `En español «hay» sirve para uno y para varios: hay un libro, hay dos libros. En inglés se dice There is (+ una cosa, o algo incontable como agua o leche) y There are (+ varias cosas). Se contrae: there's. Para preguntar, invierte: Is there a bank? Are there any shops? Para negar: There isn't a bank. There aren't any shops. «Some» y «any» significan «algunos / ninguno» y los vas a ver aquí en lo básico. Y nunca se dice «it is» ni «have» para «hay».`,
		tips: [
			rule(`There is / there are`, `There is + una cosa o algo incontable (There is a park. There is milk). There are + varias cosas (There are two parks). En la conversación: there's. «There're» no se suele escribir. El verbo concuerda con lo que viene después, no con there.`, [[`There is a book. There are two books.`, `Hay un libro. Hay dos libros.`, `There is,There are`], [`There's milk in the fridge.`, `Hay leche en el refrigerador.`, `There's`]], [`____ three rooms in the apartment.`, `There are`, `There is / It is`, `Three rooms es plural: there are.`], { visual: pairs(`español: hay`, `English`, [[`hay un parque`, `there is a park`], [`hay dos parques`, `there are two parks`], [`hay leche`, `there is milk`], [`hay mucha gente`, `there are a lot of people`]], `Un solo «hay», dos formas.`) }),
			rule(`Negativo y pregunta`, `Negativo: there isn't (there is not) y there aren't (there are not). Pregunta: Is there…? Are there…? Respuesta corta: Yes, there is. No, there isn't. Yes, there are. No, there aren't. Al final de la respuesta no se contrae el verbo afirmativo.`, [[`Is there a bank? – Yes, there is.`, `¿Hay un banco? – Sí.`, `Is there,there is`], [`There aren't any chairs.`, `No hay sillas.`, `aren't`]], [`____ there a restroom here?`, `Is`, `Are / Do`, `A restroom es singular: Is there.`], { visual: { kind: `bracket`, columns: [`verbo`, `there`, `resto`], hot: [0], caption: `La pregunta invierte el orden.`, rows: [{ cells: [`Is`, `there`, `a bank?`], en: `¿Hay un banco?` }, { cells: [`Are`, `there`, `two beds?`], en: `¿Hay dos camas?` }] } }),
			rule(`some y any`, `Some va en frases afirmativas: There are some books. Any va en negativas y preguntas: There aren't any books. Are there any books? Con cosas incontables igual: some milk, any water. Un hispanohablante a veces los deja fuera: en inglés se dicen.`, [[`There are some apples.`, `Hay unas manzanas.`, `some`], [`There aren't any chairs.`, `No hay sillas.`, `any`]], [`There aren't ____ chairs here.`, `any`, `some / a`, `En negativa se usa any.`]),
			rule(`«Hay» no es have ni it is`, `El error más común: «Have a book on the table» o «It is a book on the table». En inglés: There is a book on the table. Have es «tener» (I have a book); there is, «existir» (hay).`, [[`There is a cat in the garden.`, `Hay un gato en el jardín.`, `There is`], [`I have a cat.`, `Tengo un gato.`, `have`]], [`Hay un banco en mi calle:`, `There is a bank on my street.`, `Have a bank on my street. / It is a bank on my street.`, `Para «hay» se usa there is.`], { trap: `«Hay» ≠ have. There is = hay; I have = tengo.` })
		],
		remember: [`There is + uno o incontable; there are + varios.`, `Pregunta: Is there…? / Are there…? Negativo: isn't / aren't; some y any.`],
		vocab: `a bank = banco
a park = parque
a shop = tienda
a restroom = baño (EE. UU.)
a bed = cama
a chair = silla
a fridge = refrigerador
milk = leche
water = agua
some = algunos, algo de
any = ningún (negativo), algún (pregunta)`,
		table: { columns: [`afirmativa`, `negativa`, `pregunta`], rows: [[`There is a bank.`, `There isn't a bank.`, `Is there a bank?`], [`There are two banks.`, `There aren't any banks.`, `Are there any banks?`]] },
		context: [`There is a park near my house. There are two shops and a bank. There aren't any restaurants. Is there a restaurant near your house?`, `Hay un parque cerca de mi casa. Hay dos tiendas y un banco. No hay restaurantes. ¿Hay un restaurante cerca de tu casa?`],
		mistakes: [[`Have a bank on my street.`, `There is a bank on my street.`, `«Hay» se dice there is, no have.`], [`There is two books.`, `There are two books.`, `Books es plural: there are.`]],
		s: `____ a book on the table. | There is / There's | There are, It is, Is there | Hay un libro sobre la mesa. | Un libro es singular: there is.
____ two books on the table. | There are | There is, They are, It is | Hay dos libros sobre la mesa. | Dos libros es plural: there are.
____ a cat in the garden. | There is / There's | There are, They are, Is there | Hay un gato en el jardín. | Un gato es singular: there is.
____ four people in my family. | There are | There is, It is, Is there | Hay cuatro personas en mi familia. | Four people es plural: there are.
There ____ a big park near here. | is / 's | are, am, have | Hay un parque grande cerca de aquí. | Un parque es singular: is.
There ____ three rooms in the apartment. | are | is, am, have | Hay tres habitaciones en el apartamento. | Three rooms es plural: are.
There ____ some milk in the fridge. | is / 's | are, am, have | Hay un poco de leche en el refrigerador. | Milk es incontable: there is.
There ____ any books on the shelf. (no books) | aren't / are not | isn't, don't, haven't | No hay libros en el estante. | Plural negativo: there aren't.
There ____ a restroom on this floor. (no) | isn't / is not | aren't, don't, hasn't | No hay un baño en este piso. | Singular negativo: there isn't.
____ there a bank near here? | Is | Are, Do, Has | ¿Hay un banco cerca de aquí? | Singular: Is there.
____ there any tomatoes? | Are | Is, Do, Have | ¿Hay tomates? | Plural: Are there.
Is there a pool in the hotel? – Yes, there ____. | is | are, it is, has | ¿Hay una piscina en el hotel? – Sí. | Respuesta corta sin contraer: Yes, there is.
Are there two beds in the room? – No, there ____. | aren't / are not | isn't, don't, haven't | ¿Hay dos camas en la habitación? – No. | Plural negativo: No, there aren't.
There are ____ apples on the table. | some | a, an, one | Hay unas manzanas en la mesa. | En afirmativa y plural: some.
There aren't ____ chairs in the kitchen. | any | some, a, an | No hay sillas en la cocina. | En negativa se usa any.
In my city, there ____ a river. | is / 's | are, am, have | En mi ciudad hay un río. | Un río es singular: there is.
In my class, there ____ twelve students. | are | is, am, have | En mi clase hay doce estudiantes. | Doce estudiantes es plural: there are.
____ is a hotel on Main Street. | There | It, They, Their | Hay un hotel en Main Street. | Para «hay» se usa there is.
There ____ three eggs in the box. | are | is, have, am | Hay tres huevos en la caja. | Three eggs es plural: are.
Is there ____ water in the bottle? | any | a, an, one | ¿Hay agua en la botella? | En preguntas se usa any.`
	}),

	fill('en_a1_1_prepositions', "¿Dónde está? In, on, under, next to", {
		covers: ['en11.prepositions'],
		hook: `El español usa «en» para casi todo. El inglés elige entre in, on y at, y eso cambia cada frase.`,
		intro: `Las palabras de lugar responden a «Where is it?»: in (dentro), on (encima, sobre una superficie), under (debajo), next to (al lado de), between (entre), behind (detrás de) e in front of (delante de). El gran problema es el «en» del español: se dice in para algo dentro (in the box, in Chicago), on para una superficie (on the table, on the wall, on Main Street, on the second floor) y at para un punto (at home, at work, at the door). Aprende estas combinaciones como frases enteras.`,
		tips: [
			rule(`Siete palabras de lugar`, `in (dentro), on (sobre, en una superficie), under (debajo), next to (al lado de; también beside), between (entre dos cosas), behind (detrás de), in front of (delante de). Se usan con to be: The cat is under the chair.`, [[`The book is on the table. The cat is under the table.`, `El libro está sobre la mesa. El gato está debajo de la mesa.`, `on,under`], [`The park is next to the school.`, `El parque está al lado de la escuela.`, `next to`]], [`El gato está debajo de la silla:`, `The cat is under the chair.`, `The cat is on the chair. / The cat is between the chair.`, `Under = debajo.`], { visual: pairs(`inglés`, `español`, [[`in`, `dentro de`], [`on`, `sobre, encima`], [`under`, `debajo de`], [`next to`, `al lado de`], [`between`, `entre`], [`behind`, `detrás de`], [`in front of`, `delante de`]], `Siete palabras para casi toda posición.`) }),
			rule(`Español «en»: in, on, at`, `In = dentro de un espacio (in the box, in my bag) o en una ciudad o país (in Chicago, in Spain). On = sobre una superficie (on the table, on the wall), en una calle o en un piso (on Main Street, on the second floor). At = un punto o lugar de actividad (at home, at work, at the door).`, [[`I live in Chicago, on Main Street.`, `Vivo en Chicago, en Main Street.`, `in,on`], [`She is at home. He is at work.`, `Ella está en casa. Él está en el trabajo.`, `at home,at work`]], [`Vivo en una ciudad: I live ____ Madrid.`, `in`, `on / at`, `Ciudades y países llevan in.`], { visual: pairs(`in`, `on / at`, [[`in a box`, `on a table`], [`in Chicago`, `on Main Street`], [`in my bag`, `on the wall`], [`in the kitchen`, `at the door`]], `Dentro, sobre, punto: in, on, at.`) }),
			rule(`Tres errores típicos`, `«At home» no «in home». «On the second floor» no «in». «On Main Street» en Estados Unidos (in Main Street es británico). Y siempre «at work» y «at school» para el lugar.`, [[`I'm at home.`, `Estoy en casa.`, `at home`], [`The apartment is on the second floor.`, `El apartamento está en el segundo piso.`, `on the second floor`]], [`Estoy en casa:`, `I'm at home.`, `I'm in home. / I'm on home.`, `At home es una frase fija.`], { trap: `Nunca «in home»: at home, at work, at school.` }),
			rule(`Where is…? y it, they`, `Para preguntar la posición: Where is the book? Where are the keys? La respuesta usa it (una cosa) o they (varias): It's on the table. They're in my bag. In front of y next to llevan siempre la preposición final: in front of, next to.`, [[`Where are my keys? – They're in my bag.`, `¿Dónde están mis llaves? – Están en mi bolsa.`, `Where are,in my bag`], [`The car is in front of the house.`, `El carro está delante de la casa.`, `in front of`]], [`Where are my keys? – ____ on the table.`, `They're`, `It's / I'm`, `Keys es plural: they're.`])
		],
		remember: [`in = dentro; on = sobre / calle / piso; at = punto: at home, at work.`, `in front of, next to, between, behind, under: se aprenden como bloques.`],
		vocab: `in = dentro de
on = sobre, en
under = debajo de
next to = al lado de
between = entre
behind = detrás de
in front of = delante de
at = en (un punto)
a table = mesa
a box = caja
a wall = pared
a door = puerta`,
		table: { columns: [`palabra`, `dónde`, `ejemplo`], rows: [[`in`, `dentro`, `in the box`], [`on`, `encima, superficie`, `on the table`], [`under`, `debajo`, `under the bed`], [`next to`, `al lado`, `next to the bank`], [`behind`, `detrás`, `behind the door`]] },
		context: [`Where is the cat? It's on the sofa. Where are my keys? They're in my bag, next to my phone. The bank is between the post office and the school.`, `¿Dónde está el gato? Está en el sofá. ¿Dónde están mis llaves? Están en mi bolsa, al lado de mi teléfono. El banco está entre el correo y la escuela.`],
		mistakes: [[`I'm in home.`, `I'm at home.`, `At home es una frase fija.`], [`She lives in Main Street.`, `She lives on Main Street.`, `En EE. UU., on Main Street.`]],
		s: `The book is ____ the table. (on top of it) | on | in, under, behind | El libro está sobre la mesa. | Sobre una superficie: on.
The cat is ____ the box. (inside it) | in | on, under, between | El gato está dentro de la caja. | Dentro: in.
The ball is ____ the chair. (below it) | under | on, in, between | La pelota está debajo de la silla. | Debajo: under.
The lamp is ____ the sofa. (at its side) | next to / beside | between, under, behind | La lámpara está al lado del sofá. | Al lado: next to.
The dog is ____ the door. (at its back) | behind | in front of, on, under | El perro está detrás de la puerta. | Detrás: behind.
The car is ____ the house. (before it, on the street) | in front of | behind, under, in | El carro está delante de la casa. | Delante de: in front of.
The bank is ____ the post office and the school. (in the middle) | between | behind, under, in | El banco está entre el correo y la escuela. | Entre dos cosas: between.
I live ____ Chicago. | in | on, at, under | Vivo en Chicago. | Las ciudades llevan in.
She is ____ home. | at | in, on, under | Ella está en casa. | At home es una frase fija.
He lives ____ Main Street. | on | in, at, under | Él vive en Main Street. | En EE. UU., una calle lleva on.
My apartment is ____ the second floor. | on | in, at, under | Mi apartamento está en el segundo piso. | El piso lleva on.
The picture is ____ the wall. | on | in, under, between | El cuadro está en la pared. | Sobre una superficie vertical: on.
He is ____ work. | at | in, on, under | Él está en el trabajo. | At work es una frase fija.
Ana is ____ the door. (waiting there) | at | in, between, under | Ana está en la puerta. | En un punto: at the door.
The keys are ____ my bag. (inside it) | in | on, at, under | Las llaves están en mi bolsa. | Dentro de la bolsa: in.
The phone is ____ the bed. (on the floor, below it) | under | on, in, at | El teléfono está debajo de la cama. | Debajo: under.
The park is ____ the school. (at its side) | next to / beside | between, under, in | El parque está al lado de la escuela. | Al lado: next to.
The garden is ____ the house. (at the back) | behind | in front of, between, under | El jardín está detrás de la casa. | Detrás: behind.
The children are ____ the TV. (they watch it from the sofa) | in front of | behind, under, between | Los niños están delante de la tele. | Delante de: in front of.
The mouse is ____ the chair and the wall. | between | on, in, under | El ratón (el animal) está entre la silla y la pared. | Entre dos cosas: between.`
	}),

	hunt('en_a1_1_hunt_living_room', "La sala", 'quest_a1_1_suchbild_wohnzimmer', spots(`a window = ventana
a curtain = cortina
an armchair = sillón
a lamp = lámpara
a guitar = guitarra
a clock = reloj
a picture = cuadro
a TV = televisor @ television
a cabinet = armario @ cupboard
a shelf = estante
a vase = jarrón
a radio = radio
a phone = teléfono @ telephone
a sofa = sofá
a pillow = cojín @ cushion
a cat = gato
a newspaper = periódico
some glasses = gafas
a rug = alfombra
a table = mesa
a book = libro
a candle = vela
a glass = vaso
a cup = taza
a toy car = carrito de juguete
a dog = perro
a ball = pelota
a door = puerta
a hat = sombrero
an umbrella = paraguas
a plant = planta
a basket = cesta`), {
		covers: ['en11.vocabulary', 'en11.articles', 'en11.prepositions'],
		hook: `Una sala acogedora con más de treinta objetos: tócalos, y después di dónde están.`,
		intro: `Un juego de buscar: una sala acogedora y un poco desordenada, con más de treinta objetos de todos los días. La tarjeta dice «Find a lamp.» y tú tocas la lámpara en el dibujo. Cada acierto deja una marca. Al pasar una ronda, el juego se complica: se esconde el artículo y tú eliges a, an o some. Tocar la pared vacía no cuesta nada; tocar otro objeto te dice qué has tocado. Usa las palabras de lugar de la lección anterior para describir lo que ves.`,
		tips: [
			rule(`a o an: el sonido manda`, `An armchair, an umbrella, a lamp, a sofa. Se elige por el sonido: armchair y umbrella empiezan con sonido de vocal. Di primero la palabra, después decide.`, [[`an armchair, an umbrella`, `un sillón, un paraguas`, `an armchair,an umbrella`], [`a lamp, a sofa`, `una lámpara, un sofá`, `a lamp,a sofa`]], [`____ umbrella`, `an`, `a / the`, `Umbrella empieza con sonido de vocal.`]),
			rule(`some para plurales`, `Las gafas (some glasses) y las tijeras (some scissors) son siempre plurales en inglés. Delante lleva some, no a: «a glasses» no existe. Para un vaso para beber se dice a glass.`, [[`some glasses`, `unas gafas`, `some glasses`], [`a glass of water`, `un vaso de agua`, `a glass`]], [`____ glasses (para ver)`, `some`, `a / an`, `Glasses = gafas: plural, some.`], { kind: `warning` }),
			rule(`Dónde está cada cosa`, `Después de encontrarlo, descríbelo: The cat is on the sofa. The lamp is next to the armchair. The ball is under the table. Usa it para uno y they para varios.`, [[`The cat is on the sofa.`, `El gato está en el sofá.`, `on the sofa`], [`The books are on the shelf.`, `Los libros están en el estante.`, `on the shelf`]], [`The rug is ____ the table.`, `under`, `on / between`, `La alfombra está debajo de la mesa.`])
		],
		remember: [`a + consonante, an + vocal: an armchair, an umbrella.`, `some glasses; The cat is on the sofa.`]
	}),

	read('en_a1_1_read_winchester', 'The Winchester Mystery House', {
		covers: ['en11.there-is', 'en11.prepositions', 'en11.be'],
		hook: `Una casa de California con puertas que dan al vacío y escaleras que no llevan a ninguna parte.`,
		intro: `La Winchester Mystery House existe de verdad, en San Jose, California: una mansión enorme y extrañísima, con puertas que no llevan a ninguna parte y escaleras que terminan en el techo. Hoy es un museo y recibe visitantes cada día. El texto describe la casa con there is y there are y con las palabras de lugar que acabas de aprender. Léelo una vez para imaginarte la casa y otra para responder a las preguntas.`,
		tips: [
			rule(`There is, there are: busca qué hay`, `Cada «There is» o «There are» te dice qué hay en un lugar. Mira lo que viene después: una cosa (is) o varias (are).`, [[`There is a door on the second floor.`, `Hay una puerta en el segundo piso.`, `There is`], [`There are a lot of rooms.`, `Hay muchas habitaciones.`, `There are`]], [`«There are stairs» habla de…`, `varias escaleras`, `una escalera / una puerta`, `Stairs es plural: there are.`]),
			rule(`Dónde: on, behind, above`, `Las palabras de lugar te dicen dónde: on the second floor, behind it, above them. Above significa «por encima de»; below, «por debajo de». Son parecidas a on y under, pero sin tocar.`, [[`Above the stairs there is only the ceiling.`, `Encima de las escaleras solo hay el techo.`, `Above`], [`Behind the door there is only air.`, `Detrás de la puerta solo hay aire.`, `Behind`]], [`«Above» significa…`, `por encima de`, `por debajo de / al lado de`, `Above es por encima de: en español «sobre».`], { visual: pairs(`encima`, `debajo`, [[`above (por encima)`, `below (por debajo)`], [`on (tocando)`, `under (debajo)`]], `Above y below no tocan; on y under sí.`) }),
			rule(`Lo raro está en los detalles`, `Las frases con but (pero) marcan lo sorprendente: «There are stairs, but …». Cuando leas but, para y busca qué es lo raro. Es la forma más rápida de captar la idea del texto.`, [[`There is a door, but behind it there is only air.`, `Hay una puerta, pero detrás solo hay aire.`, `but`], [`The house is big, but strange.`, `La casa es grande, pero rara.`, `but`]], [`La palabra but introduce…`, `un contraste`, `una persona / un lugar`, `But significa «pero».`], { kind: `mnemonic` })
		],
		vocab: `a house = casa
a room = habitación
a ceiling = techo
a floor = piso, planta
stairs = escaleras
a museum = museo
a visitor = visitante
a guide = guía
a ghost = fantasma
strange = extraño
famous = famoso
air = aire`,
		remember: [`There is + uno, there are + varios.`, `but marca lo sorprendente.`],
		exam: EXAM_READ,
		passageTitle: 'A house with strange doors',
		text: `The Winchester Mystery House is a famous house in San Jose, California. It is the old home of Sarah Winchester, and it is very big and very strange.

There are a lot of rooms in the house: bedrooms, kitchens and living rooms. There are also a lot of windows and a lot of doors. But some doors are strange. There is a door on the second floor, but behind it there is only air, and the garden is far below! In another room, there are stairs, but they are not for walking: above them there is only the ceiling.

Today the house is a museum. There are guides at the door, and there are visitors in every room. Are there ghosts in the house? Nobody knows. But there are always a lot of questions.`,
		tr: `La Winchester Mystery House es una casa famosa de San José, California. Es la antigua casa de Sarah Winchester, y es muy grande y muy extraña.

Hay muchas habitaciones en la casa: dormitorios, cocinas y salas. También hay muchas ventanas y muchas puertas. Pero algunas puertas son extrañas. Hay una puerta en el segundo piso, pero detrás solo hay aire, ¡y el jardín está muy abajo! En otra habitación hay escaleras, pero no son para caminar: encima solo hay el techo.

Hoy la casa es un museo. Hay guías en la puerta y hay visitantes en cada habitación. ¿Hay fantasmas en la casa? Nadie lo sabe. Pero siempre hay muchas preguntas.`,
		q: `Where is the Winchester Mystery House? | in Ohio | *in San Jose, California | in Oregon || «A famous house in San Jose, California.» || ¿Dónde está la Winchester Mystery House?
Whose old home is it? | Maya's | a guide's | *Sarah Winchester's || «It is the old home of Sarah Winchester.» || ¿De quién es la antigua casa?
Is the house small? | Yes, it is. | *No, it isn't. | It is a boring house. || «It is very big and very strange.» || ¿Es pequeña la casa?
What rooms are there in the house? | only bedrooms | only kitchens | *bedrooms, kitchens and living rooms || «Bedrooms, kitchens and living rooms.» || ¿Qué habitaciones hay en la casa?
What is strange about the door on the second floor? | It is very small. | *Behind it there is only air. | It is red. || «Behind it there is only air.» || ¿Qué tiene de extraño la puerta del segundo piso?
Where is the garden? | next to the door | *far below | on the ceiling || «The garden is far below!» || ¿Dónde está el jardín?
What is above the stairs? | a door | a window | *the ceiling || «Above them there is only the ceiling.» || ¿Qué hay encima de las escaleras?
Are the stairs for walking? | Yes, they are. | *No, they aren't. | They are for cats. || «They are not for walking.» || ¿Son las escaleras para caminar?
What is the house today? | a hotel | a school | *a museum || «Today the house is a museum.» || ¿Qué es la casa hoy?
Who is at the door? | the owner | the ghosts | *the guides || «There are guides at the door.» || ¿Quiénes están en la puerta?
Who is in every room? | the guides | *the visitors | Sarah Winchester || «There are visitors in every room.» || ¿Quiénes están en cada habitación?
Are there ghosts in the house? | Yes, there are. | No, there aren't. | *Nobody knows. || «Are there ghosts in the house? Nobody knows.» || ¿Hay fantasmas en la casa?
“Ceiling” means… | suelo | pared | *techo || «Above them there is only the ceiling.» || «Ceiling» significa…`
	}),

	fill('en_a1_1_present_affirmative', "Presente simple: I work, she works", {
		covers: ['en11.present-affirmative'],
		hook: `En español cambias la terminación en cinco de las seis personas. En inglés, solo en una: he, she, it + -s.`,
		intro: `El presente simple sirve para hábitos, rutinas y hechos: I work in a hotel, she studies English every day. Es el tiempo más fácil de formar: el verbo es igual con I, you, we y they, y solo con he, she e it se añade -s. Por eso el error más común es olvidar esa -s (she work). Hay pequeñas reglas de ortografía: -es después de s, sh, ch, x y o (watches, goes, does), y -ies cuando el verbo acaba en consonante + y (study → studies). Have es irregular: has.`,
		tips: [
			rule(`Solo he, she, it llevan -s`, `I work, you work, we work, they work; he works, she works, it works. Sin -s en cuatro personas; con -s en tres. No hay terminación para tú, nosotros, etc.: el sujeto es obligatorio.`, [[`I work in a bank. She works in a hotel.`, `Trabajo en un banco. Ella trabaja en un hotel.`, `work,works`], [`They live in Texas. He lives in Ohio.`, `Ellos viven en Texas. Él vive en Ohio.`, `live,lives`]], [`My brother ____ in a bank.`, `works`, `work / working`, `My brother = he: works.`], { visual: people({ work: `work work works work work works`, have: `have have has have have has` }) }),
			rule(`Ortografía de la -s: -es y -ies`, `Después de s, sh, ch, x y o: -es (watch → watches, wash → washes, go → goes, do → does). Consonante + y: -ies (study → studies). Vocal + y: solo -s (play → plays). Y have → has.`, [[`She watches TV. He goes to work.`, `Ella ve la tele. Él va al trabajo.`, `watches,goes`], [`He studies English. She plays soccer.`, `Él estudia inglés. Ella juega al fútbol.`, `studies,plays`]], [`She ____ English every day. (study)`, `studies`, `studys / studyes`, `Consonante + y cambia a -ies.`], { visual: pairs(`I / you / we / they`, `he / she / it`, [[`work`, `works`], [`watch`, `watches`], [`go`, `goes`], [`study`, `studies`], [`play`, `plays`], [`have`, `has`]], `Seis verbos, tres reglas de ortografía.`) }),
			rule(`El error del -s olvidado`, `En español «ella trabaja» tiene su propia terminación; en inglés es la -s lo que te dice «tercera persona». No olvides: she work es incorrecto, she works es correcto. En cambio, con I, you, we, they: nunca -s.`, [[`She works. They work.`, `Ella trabaja. Ellos trabajan.`, `works,work`], [`My mother makes breakfast.`, `Mi madre hace el desayuno.`, `makes`]], [`Mi madre trabaja en un hospital:`, `My mother works in a hospital.`, `My mother work in a hospital. / My mother working in a hospital.`, `My mother = she: works.`], { trap: `«He work» y «she live» son los errores más comunes: añade -s con he, she e it.` }),
			rule(`Hábitos y palabras de tiempo`, `El presente simple va con every day, in the morning, at seven, on Monday y con always, usually, never. Los adverbios (always, usually, never) van antes del verbo: I always drink coffee. Pero después de to be: She is always tired.`, [[`I always drink coffee in the morning.`, `Siempre tomo café por la mañana.`, `always drink`], [`She works on Mondays.`, `Ella trabaja los lunes.`, `on Mondays`]], [`«Siempre trabajo los sábados»:`, `I always work on Saturdays.`, `I work always on Saturdays. / Always I work on Saturdays.`, `Always va antes del verbo.`])
		],
		remember: [`Solo he, she, it + -s: works, watches, goes, studies, has.`, `always, usually, never van antes del verbo.`],
		vocab: `to work = trabajar
to live = vivir
to study = estudiar
to watch = mirar, ver
to go = ir
to drink = beber, tomar
to wash = lavar
to teach = enseñar
to make = hacer
to do = hacer
every day = todos los días
always = siempre`,
		table: { columns: [`persona`, `to work`, `to study`], rows: [[`I / you / we / they`, `work`, `study`], [`he / she / it`, `works`, `studies`]] },
		context: [`I work in a hotel. My sister studies English every day. She goes to class at eight and my brother watches TV all day. They live with us.`, `Trabajo en un hotel. Mi hermana estudia inglés todos los días. Va a clase a las ocho y mi hermano ve la tele todo el día. Viven con nosotros.`],
		mistakes: [[`She work in a hotel.`, `She works in a hotel.`, `Con he, she e it se añade -s.`], [`He studys English.`, `He studies English.`, `Consonante + y cambia a -ies.`]],
		s: `I ____ in a hotel. (work) | work | works, working, am work | Trabajo en un hotel. | Con I no hay -s.
She ____ in a bank. (work) | works | work, working, is work | Ella trabaja en un banco. | Con she se añade -s.
We ____ English every day. (study) | study | studies, studying, are study | Estudiamos inglés todos los días. | Con we no hay -s.
He ____ English every day. (study) | studies | study, studys, studying | Él estudia inglés todos los días. | Consonante + y cambia a -ies.
My mother ____ breakfast at seven. (make) | makes | make, making, is make | Mi madre hace el desayuno a las siete. | My mother = she: makes.
They ____ in Texas. (live) | live | lives, living, are live | Ellos viven en Texas. | Con they no hay -s.
Ana ____ to work by bus. (go) | goes | go, gos, going | Ana va al trabajo en autobús. | Go hace goes con she.
The kids ____ TV after school. (watch) | watch | watches, watching, are watch | Los niños ven la tele después de la escuela. | The kids = they: watch.
My brother ____ TV at night. (watch) | watches | watch, watchs, watching | Mi hermano ve la tele por la noche. | Después de ch se añade -es.
I ____ coffee every morning. (drink) | drink | drinks, drinking, am drink | Tomo café todas las mañanas. | Con I no hay -s.
My father ____ the dishes. (wash) | washes | wash, washs, washing | Mi padre lava los platos. | Después de sh se añade -es.
You ____ English very well. (speak) | speak | speaks, speaking, are speak | Hablas inglés muy bien. | Con you no hay -s.
She ____ two cats. (have) | has | have, haves, having | Ella tiene dos gatos. | Have hace has con she.
Tom ____ his homework. (do) | does | do, dos, doing | Tom hace su tarea. | Do hace does con he.
My teacher ____ English. (teach) | teaches | teach, teachs, teaching | Mi profesora enseña inglés. | Después de ch se añade -es.
We ____ lunch at noon. (have) | have | has, haves, having | Almorzamos al mediodía. | Con we no hay -s.
It ____ a lot in Seattle. (rain) | rains | rain, raining, is rain | Llueve mucho en Seattle. | Con it se añade -s.
Maria ____ Spanish to her children. (speak) | speaks | speak, speaking, speakes | María habla español con sus hijos. | Con she se añade -s.
The bus ____ at eight. (arrive) | arrives | arrive, arrivs, arriving | El autobús llega a las ocho. | The bus = it: arrives.
Tom and Eva ____ in a restaurant. (work) | work | works, working, are work | Tom y Eva trabajan en un restaurante. | Dos personas = they: work.`
	}),

	fill('en_a1_1_present_negative', "Presente simple: don't y doesn't", {
		covers: ['en11.present-negative'],
		hook: `Para negar en español basta no. En inglés necesitas don't o doesn't, y el verbo vuelve a su forma simple.`,
		intro: `Para negar un verbo en presente simple (que no sea to be) se pone don't antes del verbo con I, you, we y they, y doesn't con he, she e it. Lo importante: después de don't y doesn't el verbo va siempre en su forma base, sin -s: she doesn't work, no «she doesn't works». La -s ya la lleva doesn't. Piensa: do/does tiene la terminación, el verbo no la lleva. Las formas largas son do not y does not, pero casi siempre se oye don't y doesn't.`,
		tips: [
			rule(`don't y doesn't`, `I / you / we / they: don't (do not). He / she / it: doesn't (does not). Después, el verbo base. En español basta «no»; en inglés necesitas el auxiliar.`, [[`I don't work on Sundays.`, `No trabajo los domingos.`, `don't work`], [`She doesn't work on Sundays.`, `Ella no trabaja los domingos.`, `doesn't work`]], [`Ana ____ speak French.`, `doesn't`, `don't / isn't`, `Ana = she: doesn't.`], { visual: people({ negative: `do_not do_not does_not do_not do_not do_not`, short: `don't don't doesn't don't don't don't` }) }),
			rule(`Doesn't + verbo sin -s`, `La -s de la tercera persona pasa al auxiliar: does. Por eso el verbo no la lleva: she doesn't work, he doesn't live here. Es un error muy común: «she doesn't works».`, [[`He doesn't like coffee.`, `A él no le gusta el café.`, `doesn't like`], [`It doesn't rain here.`, `Aquí no llueve.`, `doesn't rain`]], [`She doesn't ____ coffee. (drink)`, `drink`, `drinks / drinking`, `Después de doesn't, el verbo va sin -s.`], { trap: `«He doesn't works» es incorrecto: he doesn't work.` }),
			rule(`No con to be`, `Con to be no se usa don't: I'm not tired, she isn't a doctor, they aren't at home. «I don't am» o «she doesn't be» no existen. Don't y doesn't son para los demás verbos.`, [[`I'm not a student. I don't study.`, `No soy estudiante. No estudio.`, `I'm not,don't study`], [`She isn't tired. She doesn't work.`, `Ella no está cansada. No trabaja.`, `isn't,doesn't work`]], [`Ellos no están en casa:`, `They aren't at home.`, `They don't at home. / They don't are at home.`, `Con to be: aren't, no don't.`]),
			rule(`Español «no» → inglés don't`, `En español se niega con «no» antes del verbo: No hablo francés. En inglés, I don't speak French. Y con dos negaciones no se permite repetir: «No tengo nada» es I don't have anything.`, [[`I don't speak French.`, `No hablo francés.`, `don't speak`], [`We don't have a car.`, `No tenemos carro.`, `don't have`]], [`«No tengo carro»:`, `I don't have a car.`, `I no have a car. / I not have a car.`, `Se niega con don't, no con no o not.`], { visual: pairs(`español`, `English`, [[`No trabajo.`, `I don't work.`], [`No trabaja.`, `She doesn't work.`], [`No tenemos carro.`, `We don't have a car.`], [`No les gusta.`, `They don't like it.`]], `«No» se convierte en don't o doesn't.`) })
		],
		remember: [`I / you / we / they don't; he / she / it doesn't + verbo base.`, `Con to be: isn't, aren't, I'm not.`],
		vocab: `to like = gustar, querer
to want = querer
to eat = comer
meat = carne
vegetables = verduras
rice = arroz
tea = té
Sunday = domingo
at night = por la noche
to rain = llover
homework = tarea`,
		table: { columns: [`persona`, `negativa`], rows: [[`I`, `don't work`], [`you`, `don't work`], [`he / she / it`, `doesn't work`], [`we`, `don't work`], [`they`, `don't work`]] },
		context: [`I don't work on Sundays. My brother doesn't like meat. We don't have a car, and my parents don't speak English. It doesn't rain a lot here.`, `No trabajo los domingos. A mi hermano no le gusta la carne. No tenemos carro, y mis padres no hablan inglés. Aquí no llueve mucho.`],
		mistakes: [[`She doesn't works.`, `She doesn't work.`, `Después de doesn't, el verbo va sin -s.`], [`I no speak French.`, `I don't speak French.`, `En inglés, don't no se omite.`]],
		s: `I ____ work on Sundays. | don't / do not | doesn't, am not, not | No trabajo los domingos. | Con I se usa don't.
She ____ work on Sundays. | doesn't / does not | don't, isn't, not | Ella no trabaja los domingos. | Con she se usa doesn't.
We ____ speak French. | don't / do not | doesn't, aren't, not | No hablamos francés. | Con we se usa don't.
He ____ like coffee. | doesn't / does not | don't, isn't, not | A él no le gusta el café. | Con he se usa doesn't.
They ____ live in Miami. | don't / do not | doesn't, aren't, not | Ellos no viven en Miami. | Con they se usa don't.
She doesn't ____ coffee. (drink) | drink | drinks, drinking, am drink | Ella no toma café. | Después de doesn't, el verbo va sin -s.
Tom doesn't ____ in a bank. (work) | work | works, working, is work | Tom no trabaja en un banco. | Después de doesn't, el verbo va sin -s.
I don't ____ TV at night. (watch) | watch | watches, watching, am watch | No veo la tele por la noche. | Después de don't, el verbo base.
It ____ rain a lot here. | doesn't / does not | don't, isn't, not | Aquí no llueve mucho. | Con it se usa doesn't.
You ____ speak Italian. | don't / do not | doesn't, aren't, not | No hablas italiano. | Con you se usa don't.
Ana and Tom ____ have a car. | don't / do not | doesn't, aren't, not | Ana y Tom no tienen carro. | Dos personas = they: don't.
My father doesn't ____ breakfast. (have) | have | has, having, haves | Mi padre no desayuna. | Después de doesn't: have, no has.
I ____ have a car. I take the bus. | don't / do not | doesn't, am not, not | No tengo carro. Voy en autobús. | Con I se usa don't.
He ____ eat meat. He's vegetarian. | doesn't / does not | don't, isn't, not | Él no come carne. Es vegetariano. | Con he se usa doesn't.
My parents ____ speak English. | don't / do not | doesn't, aren't, not | Mis padres no hablan inglés. | My parents = they: don't.
She doesn't ____ to work by car. (go) | go | goes, going, gos | Ella no va al trabajo en carro. | Después de doesn't: go, no goes.
We ____ study on Sundays. | don't / do not | doesn't, aren't, not | No estudiamos los domingos. | Con we se usa don't.
Maria ____ like tea. | doesn't / does not | don't, isn't, not | A María no le gusta el té. | Con she se usa doesn't.
I'm tired. I ____ want to go out. | don't / do not | doesn't, am not, not | Estoy cansado. No quiero salir. | Con I se usa don't.
The kids ____ like vegetables. | don't / do not | doesn't, aren't, not | A los niños no les gustan las verduras. | The kids = they: don't.`
	}),

	fill('en_a1_1_present_questions', "Presente simple: preguntas", {
		covers: ['en11.present-questions'],
		hook: `Para preguntar en español basta el tono: ¿Trabajas aquí? En inglés necesitas Do o Does al principio.`,
		intro: `La pregunta en presente simple se forma con Do o Does al principio, después el sujeto y el verbo base: Do you work here? Does she work here? Does se usa con he, she e it; do con I, you, we y they. Como en las negativas, la -s la lleva el auxiliar: Does she work? (nunca «Does she works?»). Las respuestas cortas repiten el auxiliar: Yes, I do. No, she doesn't. No se repite el verbo principal. Con to be no se usa do: Are you a student?`,
		tips: [
			rule(`Do + sujeto + verbo`, `Do I / you / we / they + verbo base. Does he / she / it + verbo base. En español basta la entonación; en inglés es obligatorio el auxiliar.`, [[`Do you work here?`, `¿Trabajas aquí?`, `Do you work`], [`Does she work here?`, `¿Trabaja ella aquí?`, `Does she work`]], [`____ your brother speak French?`, `Does`, `Do / Is`, `Your brother = he: Does.`], { visual: { kind: `bracket`, columns: [`auxiliar`, `sujeto`, `verbo`, `resto`], hot: [0], caption: `Do o does, sujeto y verbo base.`, rows: [{ cells: [`Do`, `you`, `work`, `here?`], en: `¿Trabajas aquí?` }, { cells: [`Does`, `she`, `work`, `here?`], en: `¿Trabaja ella aquí?` }, { cells: [`Do`, `they`, `live`, `in Texas?`], en: `¿Viven en Texas?` }] } }),
			rule(`Does lleva la -s`, `En la pregunta, does ya tiene la terminación de la tercera persona, así que el verbo no la lleva: Does she work? No «Does she works?». Es el mismo error que en el negativo.`, [[`Does he like coffee?`, `¿Le gusta el café?`, `Does he like`], [`Does it rain a lot?`, `¿Llueve mucho?`, `Does it rain`]], [`Does your mother ____ English? (speak)`, `speak`, `speaks / speaking`, `Después de does, el verbo base sin -s.`], { trap: `«Does she works?» es incorrecto: Does she work?` }),
			rule(`Respuestas cortas`, `Yes, I do. No, I don't. Yes, she does. No, she doesn't. No se repite el verbo principal: «Yes, I like» no es una respuesta corta. Para to be es diferente: Are you…? – Yes, I am.`, [[`Do you speak English? – Yes, I do.`, `¿Hablas inglés? – Sí.`, `Yes, I do`], [`Does she live here? – No, she doesn't.`, `¿Vive ella aquí? – No.`, `No, she doesn't`]], [`Do you like pizza? – Yes, I ____.`, `do`, `like / am`, `La respuesta corta repite do.`]),
			rule(`Do o to be: dos preguntas distintas`, `Con verbos de acción: Do you work? Con to be: Are you a nurse? Is she tired? Nunca «Do you are a nurse?» ni «Are you work?». Pregúntate: ¿hay un verbo de acción o hay ser / estar?`, [[`Do you work? Are you a nurse?`, `¿Trabajas? ¿Eres enfermero?`, `Do you work,Are you a nurse`], [`Does she live here? Is she at home?`, `¿Vive aquí? ¿Está en casa?`, `Does she live,Is she`]], [`____ she a doctor?`, `Is`, `Does / Do`, `Con to be no se usa do: Is she a doctor?`], { visual: pairs(`verbo de acción: do / does`, `to be: am / is / are`, [[`Do you work?`, `Are you tired?`], [`Does she live here?`, `Is she at home?`], [`Do they speak English?`, `Are they students?`]], `Dos formas de preguntar.`) })
		],
		remember: [`Do + I / you / we / they; Does + he / she / it; verbo base.`, `Yes, I do. / No, she doesn't. Con to be: Are you…?`],
		vocab: `to like = gustar
to live = vivir
to speak = hablar
to work = trabajar
to rain = llover
to arrive = llegar
pizza = pizza
class = clase
today = hoy
here = aquí
a lot = mucho`,
		table: { columns: [`pregunta`, `respuesta corta`], rows: [[`Do you work here?`, `Yes, I do. / No, I don't.`], [`Does she work here?`, `Yes, she does. / No, she doesn't.`], [`Do they work here?`, `Yes, they do. / No, they don't.`]] },
		context: [`Do you live in Texas? – No, I don't. I live in Ohio. Does your sister live there too? – Yes, she does. Do you like it? – Yes, we do.`, `¿Vives en Texas? – No. Vivo en Ohio. ¿Tu hermana también vive allí? – Sí. ¿Les gusta? – Sí, nos gusta.`],
		mistakes: [[`Does she works here?`, `Does she work here?`, `Después de does, el verbo va sin -s.`], [`You work here?`, `Do you work here?`, `En inglés la pregunta necesita do o does.`]],
		s: `____ you work here? | Do | Does, Are, Is | ¿Trabajas aquí? | Con you se usa do.
____ she work here? | Does | Do, Is, Are | ¿Trabaja ella aquí? | Con she se usa does.
____ they live in Texas? | Do | Does, Are, Is | ¿Viven en Texas? | Con they se usa do.
____ your brother speak French? | Does | Do, Is, Are | ¿Tu hermano habla francés? | Your brother = he: does.
Do you like pizza? – Yes, I ____. | do | like, am, does | ¿Te gusta la pizza? – Sí. | La respuesta corta repite do.
Does Tom live here? – No, he ____. | doesn't / does not | don't, isn't, not | ¿Tom vive aquí? – No. | Con he se usa doesn't.
Do they work on Sundays? – No, they ____. | don't / do not | doesn't, aren't, not | ¿Trabajan los domingos? – No. | Con they se usa don't.
Does she have a car? – Yes, she ____. | does | has, is, do | ¿Ella tiene carro? – Sí. | La respuesta corta repite does.
Do you speak English? – Yes, I ____. | do | speak, am, does | ¿Hablas inglés? – Sí. | La respuesta corta repite do.
Does it rain a lot here? – Yes, it ____. | does | rains, is, do | ¿Llueve mucho aquí? – Sí. | La respuesta corta repite does.
____ we have class today? | Do | Does, Are, Is | ¿Tenemos clase hoy? | Con we se usa do.
Does he ____ in a bank? (work) | work | works, working, is work | ¿Él trabaja en un banco? | Después de does, verbo base.
Do you ____ coffee? (drink) | drink | drinks, drinking, drank | ¿Tomas café? | Después de do, verbo base.
____ Ana and Tom speak Spanish? | Do | Does, Are, Is | ¿Ana y Tom hablan español? | Dos personas = they: do.
Does your mother ____ English? (speak) | speak | speaks, speaking, is speak | ¿Tu madre habla inglés? | Después de does, verbo base.
Do you like it? – No, I ____. | don't / do not | doesn't, am not, not | ¿Te gusta? – No. | Con I se usa don't.
Does the bus ____ at eight? (arrive) | arrive | arrives, arriving, is arrive | ¿El autobús llega a las ocho? | Después de does, verbo base.
____ your parents live here? | Do | Does, Are, Is | ¿Tus padres viven aquí? | Your parents = they: do.
____ you a student? | Are | Do, Does, Is | ¿Eres estudiante? | Con to be no se usa do.
____ she a doctor? | Is | Does, Do, Are | ¿Es médica? | Con to be no se usa does.`
	}),

	listen('en_a1_1_listen_routines', 'At the bus stop', {
		covers: ['en11.present-affirmative', 'en11.present-negative', 'en11.present-questions'],
		hook: `A las seis de la mañana, en una parada de autobús, dos vecinos hablan de su trabajo y de sus casas.`,
		intro: `Dos vecinos se encuentran por la mañana temprano en la parada del autobús. Nina trabaja en una panadería y su marido en un hospital. Oyes el presente simple en todas sus formas: afirmaciones, negativas, preguntas y respuestas cortas. La escena es inventada, pero la rutina es muy real: mucha gente empieza el trabajo antes de que salga el sol. Escucha primero para saber quién hace qué, y después para atrapar horas y detalles.`,
		tips: [
			rule(`Oye la -s y el auxiliar`, `He works, she makes, he finishes: la -s te dice que se habla de una tercera persona. Y don't / doesn't / does / do te dicen si es una pregunta o una negación. Escucha esas palabras pequeñas.`, [[`He works at a hospital.`, `Él trabaja en un hospital.`, `works`], [`My husband doesn't like bread.`, `A mi marido no le gusta el pan.`, `doesn't like`]], [`En «Does he work?» oyes…`, `una pregunta`, `una negación / una afirmación`, `Does al principio indica pregunta.`]),
			rule(`Horas: at + número`, `Para decir la hora de una rutina: at seven, at eight, at six o'clock. También: in the morning, in the evening, at night. Oye el número después de «at».`, [[`I start at seven.`, `Empiezo a las siete.`, `at seven`], [`He finishes at seven in the morning.`, `Termina a las siete de la mañana.`, `in the morning`]], [`«At eight» significa…`, `a las ocho`, `en las ocho / a ocho`, `At + número = a las + hora.`], { visual: pairs(`inglés`, `español`, [[`at seven`, `a las siete`], [`in the morning`, `por la mañana`], [`in the evening`, `por la tarde-noche`], [`at night`, `por la noche`]], `Cuatro formas de ubicar una rutina en el día.`) }),
			rule(`Respuestas cortas: Yes, I do`, `Cuando alguien pregunta con Do o Does, la respuesta repite el auxiliar: Yes, I do. Yes, they do. No, he doesn't. Si lo oyes, ya tienes la respuesta sin esperar el verbo.`, [[`Do you eat bread? – Yes, I do.`, `¿Comes pan? – Sí.`, `Yes, I do`], [`Do they go to school? – Yes, they do.`, `¿Van a la escuela? – Sí.`, `Yes, they do`]], [`Does she work? – Yes, she ____.`, `does`, `do / is`, `La respuesta repite does.`])
		],
		vocab: `a bus stop = parada de autobús
a bakery = panadería
a nurse = enfermero, enfermera
a teacher = profesor, profesora
the gym = el gimnasio
to start = empezar
to finish = terminar
to get up = levantarse
early = temprano
together = juntos
a croissant = cruasán
bread = pan`,
		remember: [`He works, she makes: la -s marca la tercera persona.`, `Do / Does al principio = pregunta; Yes, I do.`],
		exam: EXAM_LISTEN,
		speakers: { Nina: 'female', Omar: 'male' },
		passageTitle: 'Good morning, Nina',
		text: `Omar: Good morning, Nina! It's six o'clock. Why are you at the bus stop?
Nina: Good morning, Omar. I work at a bakery on Fifth Street. I start at seven, and the bakery is far from my house.
Omar: A baker! Do you eat bread every day?
Nina: Yes, I do. But my husband doesn't like bread. He likes rice!
Omar: Ha! What does he do?
Nina: He's a night nurse. He works at a hospital and he finishes at seven in the morning. So we don't have breakfast together. We have dinner together.
Omar: And your children? Do they go to school?
Nina: Yes, they do. They start school at eight. My mother lives with us, and she makes their breakfast.
Omar: A big family!
Nina: Yes! And you, Omar? What do you do?
Omar: I'm a teacher. I start at eight, but I go to the gym first.
Nina: Here is my bus. Wait, Omar. Do you like bread?
Omar: Yes, I do!
Nina: Then here is a croissant. I always have bread in my bag!
Omar: Thank you! You're the best neighbor.`,
		tr: `Omar: ¡Buenos días, Nina! Son las seis. ¿Por qué estás en la parada del autobús?
Nina: Buenos días, Omar. Trabajo en una panadería de la calle Quinta. Empiezo a las siete, y la panadería está lejos de mi casa.
Omar: ¡Panadera! ¿Comes pan todos los días?
Nina: Sí. Pero a mi marido no le gusta el pan. ¡Le gusta el arroz!
Omar: ¡Ja! ¿Y qué hace él?
Nina: Es enfermero de noche. Trabaja en un hospital y termina a las siete de la mañana. Así que no desayunamos juntos. Cenamos juntos.
Omar: ¿Y tus hijos? ¿Van a la escuela?
Nina: Sí. Empiezan la escuela a las ocho. Mi madre vive con nosotros y les prepara el desayuno.
Omar: ¡Una familia grande!
Nina: ¡Sí! ¿Y tú, Omar? ¿A qué te dedicas?
Omar: Soy profesor. Empiezo a las ocho, pero antes voy al gimnasio.
Nina: Aquí está mi autobús. Espera, Omar. ¿Te gusta el pan?
Omar: ¡Sí!
Nina: Entonces aquí tienes un cruasán. ¡Siempre llevo pan en mi bolso!
Omar: ¡Gracias! Eres la mejor vecina.`,
		q: `What time is it? | five o'clock | *six o'clock | seven o'clock || Omar dice «It's six o'clock». || ¿Qué hora es?
Where does Nina work? | at a hospital | at a school | *at a bakery || «I work at a bakery on Fifth Street.» || ¿Dónde trabaja Nina?
What street is the bakery on? | Main Street | *Fifth Street | First Street || «On Fifth Street.» || ¿En qué calle está la panadería?
When does Nina start work? | at six | at eight | *at seven || «I start at seven.» || ¿Cuándo empieza a trabajar Nina?
Does Nina's husband like bread? | Yes, he does. | *No, he doesn't. | Yes, he is. || «My husband doesn't like bread. He likes rice!» || ¿A su marido le gusta el pan?
What is her husband's job? | a teacher | a baker | *a night nurse || «He's a night nurse.» || ¿Cuál es el trabajo de su marido?
When does he finish work? | at eight in the evening | at six in the morning | *at seven in the morning || «He finishes at seven in the morning.» || ¿Cuándo termina de trabajar él?
Do Nina and her husband have breakfast together? | Yes, they do. | *No, they don't. | Yes, they are. || «We don't have breakfast together.» || ¿Desayunan juntos Nina y su marido?
When do the children start school? | at seven | *at eight | at nine || «They start school at eight.» || ¿Cuándo empiezan los niños la escuela?
Who makes the children's breakfast? | Nina | Omar | *Nina's mother || «My mother lives with us, and she makes their breakfast.» || ¿Quién prepara el desayuno de los niños?
What is Omar's job? | a baker | a nurse | *a teacher || «I'm a teacher.» || ¿Cuál es el trabajo de Omar?
What does Omar do before work? | He eats bread. | *He goes to the gym. | He watches TV. || «I go to the gym first.» || ¿Qué hace Omar antes del trabajo?
What does Nina give Omar? | rice | a coffee | *a croissant || «Then here is a croissant.» || ¿Qué le da Nina a Omar?`
	}),

	fill('en_a1_1_question_words', 'What, where, who, when, how, why', {
		match: `what
where
who
when
how
how old
why
because`,
		covers: ['en11.question-words'],
		hook: `Siete palabras para preguntar casi cualquier cosa. Y una sola, how, hace de «cómo» y de «cuánto» en la edad.`,
		intro: `Las palabras para preguntar son what (qué, cuál), where (dónde), who (quién), when (cuándo), how (cómo), how old (cuántos años) y why (por qué). La respuesta a why empieza con because (porque). En español «cómo» sirve para muchas cosas; en inglés se reparte: «¿Cómo te llamas?» es What's your name?, «¿Cómo estás?» es How are you? Después de la palabra de pregunta viene el orden de la pregunta normal: Where do you live? Where is she?`,
		tips: [
			rule(`Siete palabras`, `What (qué, cuál): What's your name? Where (dónde): Where are you from? Who (quién): Who is that? When (cuándo): When is your birthday? How (cómo): How are you? How old (cuántos años): How old are you? Why (por qué): Why are you late? Because (porque).`, [[`What's your name? Where are you from?`, `¿Cómo te llamas? ¿De dónde eres?`, `What's,Where`], [`How old are you? Who is that?`, `¿Cuántos años tienes? ¿Quién es ese?`, `How old,Who`]], [`____ is your birthday? (in May)`, `When`, `Where / Who`, `La respuesta es una fecha: when.`], { visual: pairs(`inglés`, `español`, [[`what`, `qué, cuál`], [`where`, `dónde`], [`who`, `quién`], [`when`, `cuándo`], [`how`, `cómo`], [`how old`, `cuántos años`], [`why / because`, `por qué / porque`]], `Siete palabras para casi todas las preguntas.`) }),
			rule(`«Cómo» no es siempre how`, `El español «¿cómo te llamas?» es What's your name?, porque se pregunta por la cosa («qué es tu nombre»). Solo «¿cómo estás?» y «¿de qué manera?» son how: How are you? How do you go to work? – By bus.`, [[`What's your name? How are you?`, `¿Cómo te llamas? ¿Cómo estás?`, `What's,How are`], [`How do you go to work? – By bus.`, `¿Cómo vas al trabajo? – En autobús.`, `How do you go`]], [`«¿Cómo te llamas?»:`, `What's your name?`, `How is your name? / How are you name?`, `Para el nombre se usa what.`]),
			rule(`Orden: palabra + do/does + sujeto`, `Con to be: Where is she? What are these? Con otros verbos: Where do you live? When does he work? What do they like? La palabra de pregunta va primero, y después el orden normal de una pregunta.`, [[`Where do you live? When does she work?`, `¿Dónde vives? ¿Cuándo trabaja ella?`, `Where do you live,When does she work`], [`Where is the bank?`, `¿Dónde está el banco?`, `Where is`]], [`Where ____ she work?`, `does`, `do / is`, `She va con does, y el verbo sin -s.`], { visual: { kind: `bracket`, columns: [`pregunta`, `auxiliar`, `sujeto`, `verbo`], hot: [0], caption: `Pregunta + auxiliar + sujeto + verbo.`, rows: [{ cells: [`Where`, `do`, `you`, `live?`], en: `¿Dónde vives?` }, { cells: [`When`, `does`, `she`, `work?`], en: `¿Cuándo trabaja?` }, { cells: [`What`, `do`, `they`, `like?`], en: `¿Qué les gusta?` }] } }),
			rule(`Why y because`, `Why es la pregunta; because, la respuesta. En español son dos palabras («por qué») y una («porque»). En inglés, why y because son dos palabras separadas: Why are you late? – Because the bus is late.`, [[`Why do you study English? – Because I need it.`, `¿Por qué estudias inglés? – Porque lo necesito.`, `Why,Because`], [`Why is she tired?`, `¿Por qué está cansada?`, `Why`]], [`I study English ____ I need it for work.`, `because`, `why / when`, `Para dar la razón se usa because.`])
		],
		remember: [`what, where, who, when, how, how old, why / because.`, `Pregunta + do / does + sujeto + verbo base: Where do you live?`],
		vocab: `what = qué, cuál
where = dónde
who = quién
when = cuándo
how = cómo
how old = cuántos años
why = por qué
because = porque
a birthday = cumpleaños
a restroom = baño
a phone number = número de teléfono
by bus = en autobús`,
		table: { columns: [`palabra`, `pregunta`, `respuesta`], rows: [[`what`, `What's your name?`, `Ana.`], [`where`, `Where do you live?`, `In Texas.`], [`when`, `When is your birthday?`, `In May.`], [`how old`, `How old are you?`, `Twenty.`], [`why`, `Why are you late?`, `Because the bus is late.`]] },
		context: [`What's your name? Where are you from? How old are you? Why do you study English? – Because I need it for my job.`, `¿Cómo te llamas? ¿De dónde eres? ¿Cuántos años tienes? ¿Por qué estudias inglés? – Porque lo necesito para mi trabajo.`],
		mistakes: [[`How is your name?`, `What's your name?`, `Para el nombre se usa what, no how.`], [`Where she works?`, `Where does she work?`, `La pregunta necesita does y el verbo sin -s.`]],
		s: `____ is your name? | What | Where, Who, How | ¿Cómo te llamas? | Para el nombre se usa what.
____ are you from? | Where | What, Who, When | ¿De dónde eres? | El origen se pregunta con where.
____ is that man? (His name is Tom.) | Who | What, Where, How | ¿Quién es ese hombre? (Se llama Tom.) | Se pregunta por una persona: who.
____ is your birthday? (In May.) | When | Where, Who, How | ¿Cuándo es tu cumpleaños? (En mayo.) | La respuesta es un tiempo: when.
____ are you? (Fine, thanks.) | How | What, Who, When | ¿Cómo estás? (Bien, gracias.) | El estado se pregunta con how.
____ old are you? (Twenty.) | How | What, Who, When | ¿Cuántos años tienes? (Veinte.) | La edad es how old.
____ do you study English? (Because I need it for work.) | Why | When, Who, How | ¿Por qué estudias inglés? | La razón se pregunta con why.
I study English ____ I need it for work. | because | why, when, how | Estudio inglés porque lo necesito para el trabajo. | Para dar la razón se usa because.
____ is the restroom? (Over there.) | Where | What, Who, When | ¿Dónde está el baño? (Allá.) | El lugar se pregunta con where.
____ do you do? (I'm a nurse.) | What | Where, Who, How | ¿A qué te dedicas? (Soy enfermero.) | El trabajo se pregunta con what.
____ is the bus? (At eight.) | When | Where, Who, How | ¿Cuándo es el autobús? (A las ocho.) | La hora se pregunta con when.
____ is your teacher? (Ms. Brown.) | Who | What, Where, When | ¿Quién es tu profesora? (La señora Brown.) | Una persona se pregunta con who.
____ do you live? (In Texas.) | Where | What, Who, When | ¿Dónde vives? (En Texas.) | El lugar se pregunta con where.
____ does she work? (At a hospital.) | Where | What, Who, Why | ¿Dónde trabaja ella? (En un hospital.) | El lugar se pregunta con where.
____ do you get up? (At six.) | When | Where, Who, How | ¿Cuándo te levantas? (A las seis.) | La hora se pregunta con when.
____ is she tired? (Because she works at night.) | Why | When, Where, How | ¿Por qué está cansada? | La razón se pregunta con why.
____ is your phone number? | What | Where, Who, How | ¿Cuál es tu número de teléfono? | El número se pregunta con what.
____ old is your sister? | How | What, Who, When | ¿Cuántos años tiene tu hermana? | La edad es how old.
____ do you go to work? (By bus.) | How | Where, What, Who | ¿Cómo vas al trabajo? (En autobús.) | La manera se pregunta con how.
____ does he do in the evening? (He watches TV.) | What | Where, Who, When | ¿Qué hace él por la tarde? | Una actividad se pregunta con what.`
	}),

	fill('en_a1_1_adjectives', "Adjetivos y colores", {
		match: `red
blue
green
yellow
black
white
brown
purple
gray`,
		covers: ['en11.adjectives'],
		hook: `Un carro rojo, dos carros rojos: en español el adjetivo va detrás y cambia. En inglés va delante y nunca cambia.`,
		intro: `En inglés el adjetivo se coloca antes del sustantivo: a red car, no «a car red». Y nunca cambia: no tiene género ni plural. Dos carros rojos son two red cars, con red igual que en singular. Después de to be, el adjetivo va solo: The car is red. Los colores son adjetivos y se aprenden de una vez: red, blue, green, yellow, black, white, orange, brown, pink, purple, gray. Y cuidado: a o an dependen de la primera palabra de la frase (an old car, a new car).`,
		tips: [
			rule(`Delante del sustantivo`, `El español pone el adjetivo detrás: «una casa grande». El inglés, delante: a big house. Es el cambio de orden más importante del nivel. Si hay dos adjetivos, ambos delante: a big red car.`, [[`a red car, a big house`, `un carro rojo, una casa grande`, `a red car,a big house`], [`an old man, a young teacher`, `un hombre mayor, una profesora joven`, `an old man,a young teacher`]], [`«Una casa grande»:`, `a big house`, `a house big / a bigs house`, `El adjetivo va antes del sustantivo.`], { visual: pairs(`español: sustantivo + adjetivo`, `English: adjetivo + sustantivo`, [[`un carro rojo`, `a red car`], [`una casa grande`, `a big house`], [`un hombre alto`, `a tall man`], [`unos zapatos negros`, `black shoes`]], `Aquí el orden se invierte.`) }),
			rule(`Sin género, sin plural`, `El español dice «carros rojos» (plural) y «casas rojas» (femenino). En inglés el adjetivo es siempre igual: a red car, two red cars, a red house. Nunca «reds». Solo el sustantivo lleva -s.`, [[`one red car, two red cars`, `un carro rojo, dos carros rojos`, `red car,red cars`], [`a small dog, two small dogs`, `un perro pequeño, dos perros pequeños`, `small dog,small dogs`]], [`«Tres gatos blancos»:`, `three white cats`, `three whites cats / three cats white`, `El adjetivo no lleva -s y va delante.`], { trap: `«Two reds cars» es un error: solo el sustantivo lleva plural.` }),
			rule(`Después de to be`, `Cuando el adjetivo va después de to be, está solo: The car is red. My shoes are black. They are happy. No se pone un nombre después ni artículo.`, [[`The car is red. The shoes are black.`, `El carro es rojo. Los zapatos son negros.`, `is red,are black`], [`Ana is tall. She is happy.`, `Ana es alta. Está contenta.`, `is tall,is happy`]], [`My shoes are ____.`, `black`, `blacks / a black`, `Después de to be, el adjetivo va solo y sin -s.`]),
			rule(`a o an delante del adjetivo`, `El artículo depende de la primera palabra después de él: a car, pero an old car; a house, pero an old house. Un adjetivo con sonido de vocal pide an.`, [[`a new car, an old car`, `un carro nuevo, un carro viejo`, `a new car,an old car`], [`an interesting book`, `un libro interesante`, `an interesting book`]], [`This is ____ interesting book.`, `an`, `a / the`, `Interesting empieza con sonido de vocal.`])
		],
		remember: [`Adjetivo + sustantivo: a red car. Sin -s: two red cars.`, `Después de to be, el adjetivo va solo: The car is red.`],
		vocab: `red = rojo
blue = azul
green = verde
yellow = amarillo
black = negro
white = blanco
orange = naranja
brown = marrón
pink = rosa
purple = morado
gray = gris
big = grande
small = pequeño
tall = alto
short = bajo, corto
new = nuevo
old = viejo
young = joven
good = bueno
happy = contento`,
		table: { columns: [`colores`, `tamaños y edades`], rows: [[`red, blue, green`, `big, small`], [`yellow, black, white`, `tall, short`], [`orange, brown, pink`, `new, old, young`], [`purple, gray`, `good, happy`]] },
		context: [`I have a small red car. My sister has two big black dogs. They are very good. My brother is tall and my father is short.`, `Tengo un carro rojo pequeño. Mi hermana tiene dos perros negros grandes. Son muy buenos. Mi hermano es alto y mi padre es bajo.`],
		mistakes: [[`a car red`, `a red car`, `El adjetivo va antes del sustantivo.`], [`two reds cars`, `two red cars`, `El adjetivo no lleva plural.`]],
		s: `I have ____. (one car, it is red) | a red car | a car red, a reds car, an red car | Tengo un carro rojo. | Adjetivo + sustantivo.
She has ____. (two cars, they are blue) | two blue cars | two blues cars, two cars blue, two blue car | Ella tiene dos carros azules. | El adjetivo no cambia; solo el sustantivo lleva -s.
He is ____. (a man, he is tall) | a tall man | a man tall, an tall man, a talls man | Él es un hombre alto. | Adjetivo + sustantivo.
They are ____. (two dogs, they are small) | two small dogs | two smalls dogs, two dogs small, two small dog | Son dos perros pequeños. | El adjetivo no cambia en plural.
We have ____. (a house, it is big) | a big house | a house big, an big house, a bigs house | Tenemos una casa grande. | Adjetivo + sustantivo; big empieza con consonante: a.
Look at ____! (a building over there, it is old) | that old building | that building old, those old building, that olds building | ¡Mira ese edificio viejo! | Demostrativo + adjetivo + sustantivo.
It is ____. (a book, it is interesting) | an interesting book | a interesting book, an book interesting, an interestings book | Es un libro interesante. | Interesting empieza con vocal: an.
The car is ____. | red | reds, a red, the red | El carro es rojo. | Después de to be, el adjetivo va solo.
My shoes are ____. | black | blacks, a black, the black | Mis zapatos son negros. | El adjetivo no lleva plural.
She has ____. (hair that is long and brown) | long brown hair | hair long brown, longs browns hair, long brown hairs | Ella tiene el pelo largo y castaño. | Los adjetivos van delante del sustantivo.
He has ____. (two phones, they are new) | two new phones | two news phones, two phones new, two new phone | Él tiene dos teléfonos nuevos. | El adjetivo no cambia; solo el sustantivo lleva -s.
I live in ____. (a city, it is small) | a small city | a city small, an small city, a smalls city | Vivo en una ciudad pequeña. | Adjetivo + sustantivo.
This is ____. (a house, it is old) | an old house | a old house, an house old, an olds house | Esta es una casa vieja. | Old empieza con vocal: an.
Ana is ____. (a student, she is good) | a good student | a student good, an good student, a goods student | Ana es una buena estudiante. | Adjetivo + sustantivo.
They are ____. | happy | happies, a happy, happys | Están contentos. | Después de to be, el adjetivo va solo.
The apples are ____. | green | greens, a green, the greens | Las manzanas son verdes. | El adjetivo no lleva plural.
I like ____. (flowers, they are yellow) | yellow flowers | yellows flowers, flowers yellow, yellow flower | Me gustan las flores amarillas. | El adjetivo va delante y no cambia.
It is ____ day. (the day is beautiful) | a beautiful | an beautiful, a beautifuls, beautiful a | Es un día hermoso. | Beautiful empieza con consonante: a.
She is ____. (a teacher, she is young) | a young teacher | a teacher young, an young teacher, a youngs teacher | Ella es una profesora joven. | Adjetivo + sustantivo; young empieza con consonante.
They have ____. (three cats, they are white) | three white cats | three whites cats, three cats white, three white cat | Tienen tres gatos blancos. | El adjetivo no cambia en plural.`
	}),

	hunt('en_a1_1_hunt_classroom', "El salón de clases", 'quest_a1_1_suchbild_klassenzimmer', spots(`a chair = silla
a desk = escritorio del profesor @ teacher's desk
a chalkboard = pizarra @ blackboard
a piano = piano
a map = mapa
a student desk = pupitre @ school desk
a fish tank = pecera
a sink = lavabo @ washbasin
a towel = toalla
a trash can = papelera @ waste paper bin
a stool = taburete
a computer = computadora, ordenador
a keyboard = teclado
a mouse = ratón @ mouse (computer)
an apple = manzana
a globe = globo terráqueo
a printer = impresora
some chalk = tiza
a sponge = esponja
a jacket = chaqueta
a winter hat = gorro @ woolly hat
some paper = papel
some scissors = tijeras
a lunch box = fiambrera
a bottle = botella
a ruler = regla
a banana = plátano
a notebook = cuaderno @ exercise book
a pencil = lápiz
a pencil case = estuche
a calculator = calculadora
an eraser = goma de borrar`), {
		covers: ['en11.vocabulary', 'en11.articles', 'en11.prepositions'],
		hook: `Un aula vacía antes de la primera clase, con treinta y dos cosas que los alumnos dejaron.`,
		intro: `La segunda búsqueda del nivel: un aula vacía antes de la primera clase, con pupitres, un mapa, un piano y una pecera. Son las palabras que necesitas en cualquier curso, desde chalkboard hasta eraser. Encuentra cada objeto y después elige su artículo: a, an o some. Hay palabras que cambian entre países: en inglés americano se dice eraser (en inglés británico: rubber), sink y trash can. Además, chalk, paper y scissors no llevan a: some chalk, some paper, some scissors.`,
		tips: [
			rule(`some con lo que no se cuenta`, `Chalk (tiza) y paper (papel) no se cuentan de uno en uno: some chalk, some paper. Scissors (tijeras) es siempre plural: some scissors, a pair of scissors. Nunca «a chalk» ni «a scissors».`, [[`some chalk, some paper`, `tiza, papel`, `some chalk,some paper`], [`some scissors`, `unas tijeras`, `some scissors`]], [`____ scissors`, `some`, `a / an`, `Scissors es plural: some.`]),
			rule(`Inglés americano`, `En Estados Unidos se dice eraser (goma de borrar; en inglés británico: rubber), trash can (papelera; en inglés británico: bin), sink (lavabo), notebook (cuaderno) y chalkboard (pizarra). El americano también dice cell phone y apartment.`, [[`an eraser, a trash can`, `una goma, una papelera`, `an eraser,a trash can`], [`a notebook, a sink`, `un cuaderno, un lavabo`, `a notebook,a sink`]], [`«Goma de borrar» en inglés americano:`, `eraser`, `rubber / gum`, `En EE. UU. es eraser.`], { kind: `mnemonic` }),
			rule(`Para describir lo que ves`, `Una vez encontrado, descríbelo con el color o el tamaño: a red pencil, a big map, a small ruler. Acuérdate: adjetivo delante, sin -s.`, [[`a red pencil, a big map`, `un lápiz rojo, un mapa grande`, `red pencil,big map`], [`two small rulers`, `dos reglas pequeñas`, `small rulers`]], [`«Dos reglas pequeñas»:`, `two small rulers`, `two rulers small / two smalls rulers`, `Adjetivo delante y sin plural.`])
		],
		remember: [`some chalk, some paper, some scissors.`, `Inglés americano: eraser, trash can, sink.`]
	}),

	fill('en_a1_1_numbers_100', "Números 20–100 y precios", {
		match: `twenty
thirty
forty
fifty
sixty
seventy
eighty
ninety
one hundred`,
		covers: ['en11.numbers-100'],
		hook: `Thirteen o thirty: por teléfono te cuesta mil dólares equivocarte. El truco está en el acento.`,
		intro: `Las decenas son twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety y one hundred. Cuatro cambian la raíz: thirty (no threety), forty (sin u), fifty y eighty. Para los números intermedios se une la decena con la unidad por un guion: twenty-one, thirty-five, ninety-nine, sin «and» ni «y». En inglés americano los precios se dicen con dollars y cents: $3.50 es three dollars and fifty cents, o simplemente three fifty. Y se pregunta: How much is it? How much are they?`,
		tips: [
			rule(`Las decenas`, `Twenty (20), thirty (30), forty (40), fifty (50), sixty (60), seventy (70), eighty (80), ninety (90), one hundred (100). Cuidado con forty: sin u, a diferencia de four y fourteen. Y con la diferencia entre -teen y -ty: thirTEEN (13) y THIRty (30).`, [[`Twenty, thirty, forty, fifty.`, `Veinte, treinta, cuarenta, cincuenta.`, `Twenty,thirty,forty,fifty`], [`Sixty, seventy, eighty, ninety.`, `Sesenta, setenta, ochenta, noventa.`, `Sixty,seventy,eighty,ninety`]], [`El número 40 es…`, `forty`, `fourty / fourteen`, `Forty se escribe sin u.`], { visual: pairs(`-teen (acento al final)`, `-ty (acento al principio)`, [[`thirTEEN 13`, `THIRty 30`], [`fourTEEN 14`, `FORty 40`], [`fifTEEN 15`, `FIFty 50`], [`eighTEEN 18`, `EIGHty 80`], [`nineTEEN 19`, `NINEty 90`]], `Fíjate dónde cae el acento.`) }),
			rule(`Veintiuno: decena + guion + unidad`, `Se dice la decena y después la unidad, con guion: twenty-one, thirty-five, ninety-nine. No se dice «and». Y cien es one hundred (o a hundred): no «hundreds» ni «a hundred of».`, [[`twenty-one, thirty-five`, `veintiuno, treinta y cinco`, `twenty-one,thirty-five`], [`ninety-nine, one hundred`, `noventa y nueve, cien`, `ninety-nine,one hundred`]], [`El número 31 es…`, `thirty-one`, `thirty and one / thirty-first`, `Decena + guion + unidad.`], { visual: pairs(`número`, `se dice`, [[`21`, `twenty-one`], [`34`, `thirty-four`], [`58`, `fifty-eight`], [`99`, `ninety-nine`], [`100`, `one hundred`]], `Sin «and»: solo el guion.`) }),
			rule(`Dólares y centavos`, `$1 es one dollar (singular); $2, two dollars (plural). Los centavos son cents: $0.50 es fifty cents. $3.50 es three dollars and fifty cents o three fifty. El símbolo $ va delante del número. Las monedas tienen nombre: penny (1¢), nickel (5¢), dime (10¢), quarter (25¢).`, [[`It's three dollars and fifty cents.`, `Cuesta tres dólares con cincuenta.`, `three dollars,fifty cents`], [`A dollar is a hundred cents.`, `Un dólar son cien centavos.`, `a hundred cents`]], [`One dollar is a hundred ____.`, `cents`, `dollars / cent`, `Cent es el centavo; cents, varios.`], { visual: pairs(`moneda`, `valor`, [[`penny`, `1 cent`], [`nickel`, `5 cents`], [`dime`, `10 cents`], [`quarter`, `25 cents`]], `Cuatro monedas con nombre propio.`) }),
			rule(`How much is it? How much are they?`, `Para preguntar un precio: How much is it? (uno), How much are they? (varios). La respuesta: It's four dollars. They're twelve dollars. Así de simple. Antes de pagar puedes decir: I'll take it. (Me lo llevo.)`, [[`How much is the coffee? – It's two dollars.`, `¿Cuánto cuesta el café? – Dos dólares.`, `How much is`], [`How much are the shoes? – They're forty dollars.`, `¿Cuánto cuestan los zapatos? – Cuarenta dólares.`, `How much are`]], [`How much ____ the shoes?`, `are`, `is / do`, `Shoes es plural: are.`])
		],
		remember: [`-teen acento al final; -ty acento al principio; forty sin u.`, `Decena + guion + unidad: twenty-one. $3.50 = three fifty.`],
		vocab: `twenty = veinte
thirty = treinta
forty = cuarenta
fifty = cincuenta
sixty = sesenta
seventy = setenta
eighty = ochenta
ninety = noventa
one hundred = cien
a dollar = dólar
a cent = centavo
a price = precio
How much? = ¿Cuánto cuesta?
cheap = barato
expensive = caro`,
		table: { columns: [`20–50`, `60–100`], rows: [[`twenty`, `sixty`], [`thirty`, `seventy`], [`forty`, `eighty`], [`fifty`, `ninety, one hundred`]] },
		context: [`How much is the coffee? – It's two dollars and fifty cents. And the sandwich? – It's eight dollars. That's ten fifty, please.`, `¿Cuánto cuesta el café? – Dos dólares con cincuenta. ¿Y el sándwich? – Ocho dólares. Son diez con cincuenta, por favor.`],
		mistakes: [[`fourty`, `forty`, `Forty se escribe sin u.`], [`thirty and one`, `thirty-one`, `Decena + guion + unidad, sin and.`]],
		s: `Twenty and ten are ____. (30) | thirty | thirteen, twenty, forty | Veinte y diez son treinta. | 30 es thirty.
Fifty minus ten is ____. (40) | forty | fourteen, four, fifty | Cincuenta menos diez son cuarenta. | 40 es forty, sin u.
Thirty and thirty are ____. (60) | sixty | sixteen, six, seventy | Treinta y treinta son sesenta. | 60 es sixty.
Eighty minus ten is ____. (70) | seventy | seventeen, seven, eighty | Ochenta menos diez son setenta. | 70 es seventy.
Ninety and ten are ____. (100) | one hundred / a hundred | ninety, nineteen, one | Noventa y diez son cien. | 100 es one hundred.
Twenty and one are ____. (21) | twenty-one / twenty one | twenty-two, twelve, twenty-ten | Veinte y uno son veintiuno. | Decena + unidad: twenty-one.
Forty and five are ____. (45) | forty-five / forty five | forty-four, fifty-four, fourteen-five | Cuarenta y cinco son cuarenta y cinco. | Decena + unidad: forty-five.
Sixty minus one is ____. (59) | fifty-nine / fifty nine | nineteen, fifty-eight, sixty-nine | Sesenta menos uno son cincuenta y nueve. | 59 es fifty-nine.
My grandmother is ____ years old. (80) | eighty | eighteen, eight, ninety | Mi abuela tiene ochenta años. | 80 es eighty.
The class has ____ students. (15) | fifteen | fifty, five, fourteen | La clase tiene quince estudiantes. | 15 es fifteen, con acento al final.
How ____ is the coffee? | much | many, long, old | ¿Cuánto cuesta el café? | Para preguntar el precio: how much.
How much are the shoes? – They're ____ dollars. (40) | forty | fourteen, four, fifty | ¿Cuánto cuestan los zapatos? – Cuarenta dólares. | 40 es forty.
The sandwich is ____ dollars and fifty cents. (6) | six | sixteen, sixty, sixth | El sándwich cuesta seis dólares con cincuenta. | 6 es six.
$1.00 is one ____. | dollar | dollars, cents, cent | Un dólar es un dólar. | Un solo dólar: dollar.
$2.00 is two ____. | dollars | dollar, cent, cents | Dos dólares son dos dólares. | Varios dólares: dollars.
One dollar is a hundred ____. | cents | dollars, cent, dimes | Un dólar son cien centavos. | Un dólar son cien cents.
The hat is nine dollars and ninety-nine ____. ($9.99) | cents | dollars, cent, centes | El sombrero cuesta nueve dólares con noventa y nueve. | Los centavos son cents.
$5.50 is five dollars and fifty cents, or five ____. | fifty | fifteen, five, sixty | 5,50 dólares son cinco dólares con cincuenta. | Five fifty: cinco con cincuenta.
The ticket is ____ dollars. (90) | ninety | nineteen, nine, eighty | El boleto cuesta noventa dólares. | 90 es ninety.
A quarter is twenty-five ____. | cents | dollars, dimes, nickels | Un cuarto de dólar son veinticinco centavos. | Un quarter vale veinticinco cents.`
	}),

	read('en_a1_1_read_money', 'The faces on the money', {
		covers: ['en11.numbers-100', 'en11.have', 'en11.be'],
		hook: `Los billetes y las monedas de Estados Unidos tienen caras y nombres: la más pequeña vale más que otras más grandes.`,
		intro: `El dinero de Estados Unidos se puede aprender en un minuto, pero esconde varias sorpresas. Cada billete tiene un rostro, y no todos son presidentes. Cada moneda tiene un nombre, y la moneda más pequeña no es la que menos vale. El texto usa los números hasta cien, los precios y los verbos to be y have. Léelo una vez para conocer los nombres, y otra vez para las preguntas, mirando los números.`,
		tips: [
			rule(`Billetes y monedas`, `Un billete es a bill: a one-dollar bill, a five-dollar bill. Con el número delante, dollar va en singular y con guion: a twenty-dollar bill, no «twenty dollars bill». Las monedas se llaman coins.`, [[`a ten-dollar bill`, `un billete de diez dólares`, `ten-dollar bill`], [`a quarter is a coin`, `un quarter es una moneda`, `coin`]], [`«Un billete de cinco dólares»:`, `a five-dollar bill`, `a five dollars bill / a bill five dollar`, `Número + guion + dollar, en singular.`]),
			rule(`Cuatro monedas con nombre`, `One cent es a penny, five cents es a nickel, ten cents es a dime y twenty-five cents es a quarter. No se dice «a one-cent coin» entre amigos: se usan los nombres.`, [[`A dime is ten cents.`, `Un dime son diez centavos.`, `dime`], [`A quarter is twenty-five cents.`, `Un quarter son veinticinco centavos.`, `quarter`]], [`Twenty-five cents es…`, `a quarter`, `a dime / a nickel`, `Quarter = 25 centavos.`], { visual: pairs(`moneda`, `valor`, [[`penny`, `1 cent`], [`nickel`, `5 cents`], [`dime`, `10 cents`], [`quarter`, `25 cents`]], `Un truco: el dime es pequeño, pero vale más que el nickel.`) }),
			rule(`«Has» y «is» en un texto de datos`, `Muchas frases del texto son de datos: The one-dollar bill has George Washington (tiene su cara), Hamilton is not a president. Reconoce has (tiene) e is (es) y tendrás los datos principales.`, [[`The twenty has Andrew Jackson.`, `El de veinte tiene a Andrew Jackson.`, `has`], [`Franklin is not a president.`, `Franklin no es presidente.`, `is not`]], [`«The five has Lincoln» significa…`, `el de cinco tiene a Lincoln`, `Lincoln tiene cinco / Lincoln es cinco`, `Has = tiene: el billete tiene su cara.`])
		],
		vocab: `a bill = billete
a coin = moneda
a penny = moneda de un centavo
a nickel = moneda de cinco centavos
a dime = moneda de diez centavos
a quarter = moneda de veinticinco centavos
a face = cara, rostro
a president = presidente
small = pequeño
big = grande
worth = que vale
only = solo`,
		remember: [`Un billete de cinco dólares: a five-dollar bill.`, `penny 1, nickel 5, dime 10, quarter 25.`],
		exam: EXAM_READ,
		passageTitle: 'Money with faces',
		text: `Money in the United States has a lot of faces. A one-dollar bill has George Washington. A five-dollar bill has Abraham Lincoln. The ten has Alexander Hamilton, the twenty has Andrew Jackson and the fifty has Ulysses Grant. The one-hundred-dollar bill has Benjamin Franklin.

Are all of these men presidents? No! Alexander Hamilton and Benjamin Franklin are not presidents.

The coins have names too. One cent is a penny. Five cents is a nickel. Ten cents is a dime, and twenty-five cents is a quarter.

Here is a surprise. The dime is the smallest coin, but it is worth ten cents. The nickel is bigger, but it is worth only five cents! Tourists often look at their coins and ask: "Is this a dime or a nickel?"`,
		tr: `El dinero de Estados Unidos tiene muchas caras. El billete de un dólar tiene a George Washington. El de cinco dólares tiene a Abraham Lincoln. El de diez tiene a Alexander Hamilton, el de veinte tiene a Andrew Jackson y el de cincuenta tiene a Ulysses Grant. El billete de cien dólares tiene a Benjamin Franklin.

¿Son presidentes todos estos hombres? ¡No! Alexander Hamilton y Benjamin Franklin no son presidentes.

Las monedas también tienen nombres. Un centavo es un penny. Cinco centavos son un nickel. Diez centavos son un dime, y veinticinco centavos son un quarter.

Aquí hay una sorpresa. El dime es la moneda más pequeña, ¡pero vale diez centavos! El nickel es más grande, ¡pero vale solo cinco centavos! Los turistas miran a menudo sus monedas y preguntan: «¿Esto es un dime o un nickel?».`,
		q: `Which man is on the one-dollar bill? | Abraham Lincoln | *George Washington | Benjamin Franklin || «A one-dollar bill has George Washington.» || ¿Qué hombre está en el billete de un dólar?
Who is on the five-dollar bill? | George Washington | *Abraham Lincoln | Ulysses Grant || «A five-dollar bill has Abraham Lincoln.» || ¿Quién está en el billete de cinco dólares?
Who is on the ten-dollar bill? | Andrew Jackson | Benjamin Franklin | *Alexander Hamilton || «The ten has Alexander Hamilton.» || ¿Quién está en el billete de diez dólares?
Who is on the twenty? | Ulysses Grant | *Andrew Jackson | Alexander Hamilton || «The twenty has Andrew Jackson.» || ¿Quién está en el de veinte?
Who is on the fifty? | Benjamin Franklin | Andrew Jackson | *Ulysses Grant || «The fifty has Ulysses Grant.» || ¿Quién está en el de cincuenta?
Who is on the one-hundred-dollar bill? | George Washington | *Benjamin Franklin | Abraham Lincoln || «The one-hundred-dollar bill has Benjamin Franklin.» || ¿Quién está en el billete de cien dólares?
Which two men are not presidents? | Washington and Lincoln | *Hamilton and Franklin | Jackson and Grant || «Alexander Hamilton and Benjamin Franklin are not presidents.» || ¿Qué dos hombres no son presidentes?
What is one cent? | a nickel | a dime | *a penny || «One cent is a penny.» || ¿Qué es un centavo?
What is five cents? | a penny | *a nickel | a quarter || «Five cents is a nickel.» || ¿Qué son cinco centavos?
What is twenty-five cents? | a dime | a penny | *a quarter || «Twenty-five cents is a quarter.» || ¿Qué son veinticinco centavos?
Which coin is the smallest? | the nickel | *the dime | the quarter || «The dime is the smallest coin.» || ¿Qué moneda es la más pequeña?
How much is the dime worth? | five cents | *ten cents | twenty-five cents || «It is worth ten cents.» || ¿Cuánto vale el dime?
How much is the nickel worth? | ten cents | one cent | *five cents || «It is worth only five cents!» || ¿Cuánto vale el nickel?`
	}),

	listen('en_a1_1_listen_diner', 'At the diner', {
		covers: ['en11.numbers-100', 'en11.greetings', 'en11.demonstratives'],
		hook: `Un café, unos panqueques y una cuenta: con tres números y unas pocas palabras, pides, pagas y dejas propina.`,
		intro: `Un hombre llega a un diner, el restaurante clásico de carretera de Estados Unidos, y pide un desayuno. Oyes un pedido, precios en dólares y centavos, un total y el cambio. Hay un número que se confunde, y alguien que pregunta para estar seguro. Es el tipo de conversación que vivirás en tu primer viaje. Escucha una vez para entender qué pide, y otra para anotar cada precio. Las palabras please y thank you aparecen más de una vez.`,
		tips: [
			rule(`Precios: dólares y centavos`, `Dos dólares con cincuenta: two dollars and fifty cents, o two fifty. Escucha el número antes de «dollars» y el número antes de «cents». Los precios redondos se dicen solo con dollars: eight dollars.`, [[`It's two dollars and fifty cents.`, `Son dos dólares con cincuenta.`, `two dollars and fifty cents`], [`They're eight dollars.`, `Cuestan ocho dólares.`, `eight dollars`]], [`«Two fifty» significa…`, `$2.50`, `$250 / $52`, `Two fifty = dos dólares con cincuenta.`]),
			rule(`Thirteen o thirty`, `Si dudas de un número, pregunta como Sam: «Thirteen or thirty?». La respuesta repite el número con énfasis: «Thirteen fifty.» Esta pregunta te sacará de apuros por teléfono o en un mostrador.`, [[`Thirteen or thirty?`, `¿Trece o treinta?`, `Thirteen,thirty`], [`Thirteen fifty.`, `Trece con cincuenta.`, `Thirteen fifty`]], [`Para asegurarte de un número, preguntas…`, `Thirteen or thirty?`, `How much? / What's your name?`, `Una pregunta con or te ayuda a confirmar.`], { visual: pairs(`-teen (acento al final)`, `-ty (acento al principio)`, [[`thirTEEN`, `THIRty`], [`fifTEEN`, `FIFty`]], `Escucha el acento antes del precio.`) }),
			rule(`Please, thank you, here you are`, `Al pedir se dice please; al recibir, thank you. Al dar algo: Here you are. El mesero responde: You're welcome. Y el cambio es the change. Es normal dejar propina (a tip).`, [[`A coffee, please.`, `Un café, por favor.`, `please`], [`Here you are. – Thank you.`, `Aquí tiene. – Gracias.`, `Here you are`]], [`Cuando das el dinero, dices…`, `Here you are.`, `You're welcome. / Nice to meet you.`, `Here you are es «aquí tiene».`])
		],
		vocab: `a diner = restaurante de carretera
a menu = carta, menú
pancakes = panqueques
eggs = huevos
a refill = rellenado gratuito
free = gratis
the total = el total
the change = el cambio
a tip = propina
Here you are. = Aquí tiene.
a table for one = una mesa para uno`,
		remember: [`two fifty = $2.50; thirTEEN ≠ THIRty.`, `please al pedir, thank you al recibir, Here you are al pagar.`],
		exam: EXAM_LISTEN,
		speakers: { Kim: 'female', Sam: 'male' },
		passageTitle: 'Breakfast at Joe\'s Diner',
		text: `Kim: Good morning! Welcome to Joe's Diner. A table for one?
Sam: Yes, please.
Kim: Here is the menu. What do you want to drink?
Sam: A coffee, please. How much is it?
Kim: It's two dollars and fifty cents. Refills are free!
Sam: Great. And pancakes. How much are they?
Kim: They're eight dollars. With eggs, they're eleven dollars.
Sam: Pancakes with eggs, please.
Kim: OK. A coffee and pancakes with eggs. That's thirteen fifty.
Sam: Thirteen or thirty?
Kim: Thirteen fifty. Not thirty!
Sam: OK, thank you.
Kim: Do you want the check?
Sam: Yes, please. Here you are. Twenty dollars.
Kim: Thank you. Your change is six fifty.
Sam: Thank you. And these two dollars are for you.
Kim: Thanks a lot! Have a great day!`,
		tr: `Kim: ¡Buenos días! Bienvenido a Joe's Diner. ¿Una mesa para uno?
Sam: Sí, por favor.
Kim: Aquí tiene la carta. ¿Qué quiere beber?
Sam: Un café, por favor. ¿Cuánto cuesta?
Kim: Dos dólares con cincuenta. ¡Los refills son gratis!
Sam: Genial. Y panqueques. ¿Cuánto cuestan?
Kim: Ocho dólares. Con huevos, once dólares.
Sam: Panqueques con huevos, por favor.
Kim: Muy bien. Un café y panqueques con huevos. Son trece con cincuenta.
Sam: ¿Trece o treinta?
Kim: Trece con cincuenta. ¡No treinta!
Sam: Bien, gracias.
Kim: ¿Quiere la cuenta?
Sam: Sí, por favor. Aquí tiene. Veinte dólares.
Kim: Gracias. Su cambio son seis con cincuenta.
Sam: Gracias. Y estos dos dólares son para usted.
Kim: ¡Muchas gracias! ¡Que tenga un gran día!`,
		q: `Where are they? | in a hotel | in a bank | *at a diner || Kim dice «Welcome to Joe's Diner». || ¿Dónde están?
How many people are at the table? | two | three | *one || Kim pregunta «A table for one?» y Sam responde «Yes». || ¿Cuántas personas hay en la mesa?
What does Sam drink? | tea | water | *coffee || «A coffee, please.» || ¿Qué bebe Sam?
How much is the coffee? | two dollars | *two dollars and fifty cents | twelve dollars || «It's two dollars and fifty cents.» || ¿Cuánto cuesta el café?
What is free? | the pancakes | the eggs | *the refills || «Refills are free!» || ¿Qué es gratis?
What does Sam want to eat? | eggs only | *pancakes with eggs | pancakes only || «Pancakes with eggs, please.» || ¿Qué quiere comer Sam?
How much are the pancakes? | five dollars | *eight dollars | eleven dollars || «They're eight dollars.» || ¿Cuánto cuestan los panqueques?
How much are the pancakes with eggs? | eight dollars | *eleven dollars | thirteen dollars || «With eggs, they're eleven dollars.» || ¿Cuánto cuestan los panqueques con huevos?
What is the total? | *thirteen fifty | thirty | eleven fifty || «That's thirteen fifty.» || ¿Cuál es el total?
What does Sam ask? | How much is it? | *Thirteen or thirty? | Where is the menu? || «Thirteen or thirty?» || ¿Qué pregunta Sam?
How much money does Sam give Kim? | ten dollars | fifteen dollars | *twenty dollars || «Here you are. Twenty dollars.» || ¿Cuánto dinero le da Sam a Kim?
How much is the change? | *six fifty | five fifty | seven fifty || «Your change is six fifty.» || ¿Cuánto es el cambio?
What does Sam leave for Kim? | a coffee | *two dollars | six dollars || «These two dollars are for you.» || ¿Qué deja Sam para Kim?
“Refills” are… | cuentas | *rellenos gratuitos | postres || Kim dice que son gratis: en un diner el café se rellena sin pagar. || «Refills» son…`
	}),

	fill('en_a1_1_big_numbers', "Números grandes y años", {
		covers: ['en11.big-numbers'],
		hook: `1.000 en español es 1,000 en inglés, y 3,5 es 3.5: la coma y el punto se intercambian.`,
		intro: `Los números grandes se forman con hundred (100), thousand (1,000) y million (1,000,000). Estas palabras nunca llevan -s cuando hay un número delante: three hundred, two thousand. Lo que de verdad cambia respecto al español es la puntuación: en inglés la coma separa los miles (1,000) y el punto separa los decimales (3.5), al revés que en español. Y los años se dicen en dos bloques: 1999 es nineteen ninety-nine, 2026 es twenty twenty-six, y 2005 es two thousand five.`,
		tips: [
			rule(`Hundred, thousand, million`, `100 es one hundred (o a hundred); 200, two hundred; 1,000, one thousand; 2,000, two thousand; 1,000,000, one million. Después de un número no llevan -s: «three hundreds» es un error. Sin número, hundreds of significa «cientos de».`, [[`two hundred, three thousand`, `doscientos, tres mil`, `two hundred,three thousand`], [`a million people`, `un millón de personas`, `million`]], [`El número 3,000 es three…`, `thousand`, `thousands / hundred`, `Thousand no lleva -s detrás de un número.`], { visual: pairs(`cifra`, `se dice`, [[`200`, `two hundred`], [`1,000`, `one thousand`], [`4,500`, `four thousand five hundred`], [`1,000,000`, `one million`]], `Sin -s después del número.`) }),
			rule(`Coma y punto: al revés que en español`, `En español: 1.000 (punto para miles) y 3,5 (coma para decimales). En inglés: 1,000 y 3.5. En precios: $2,500.75. Si ves 1.000 en un texto inglés, es uno (un decimal), no mil.`, [[`1,000 people, 3.5 miles`, `1.000 personas, 3,5 millas`, `1,000,3.5`], [`$2,500.75`, `2.500,75 dólares`, `$2,500.75`]], [`En inglés, mil se escribe…`, `1,000`, `1.000 / 1;000`, `En inglés la coma separa los miles.`], { visual: pairs(`español`, `English`, [[`1.000`, `1,000`], [`3,5`, `3.5`], [`2.500,75`, `2,500.75`], [`1.000.000`, `1,000,000`]], `La coma y el punto cambian de oficio.`) }),
			rule(`Años: dos bloques`, `1999 es nineteen ninety-nine; 1776, seventeen seventy-six; 1900, nineteen hundred. Desde 2000: 2000 es two thousand, 2005 es two thousand five, 2026 es twenty twenty-six. No se dice «en el año…»: in 1999, sin artículo.`, [[`in nineteen ninety-nine`, `en mil novecientos noventa y nueve`, `nineteen ninety-nine`], [`in twenty twenty-six`, `en dos mil veintiséis`, `twenty twenty-six`]], [`El año 1776 se dice…`, `seventeen seventy-six`, `one thousand seven hundred seventy-six / seventeen seventy-sixty`, `Se dicen dos bloques: 17 y 76.`], { trap: `El español dice «mil novecientos…». El inglés parte el año en dos: nineteen ninety-nine.` }),
			rule(`Hundred and: inglés americano`, `En inglés americano no se suele decir «and» dentro del número: 350 es three hundred fifty; 1,200, one thousand two hundred. En inglés británico: three hundred and fifty. Los dos se entienden.`, [[`three hundred fifty`, `trescientos cincuenta`, `three hundred fifty`], [`one thousand two hundred`, `mil doscientos`, `one thousand two hundred`]], [`350 en inglés americano:`, `three hundred fifty`, `three hundreds fifty / three hundred of fifty`, `Hundred no lleva -s y no lleva of.`])
		],
		remember: [`hundred, thousand, million: sin -s después de un número.`, `1,000 y 3.5 en inglés; 1999 = nineteen ninety-nine.`],
		vocab: `one hundred = cien
one thousand = mil
one million = un millón
a year = año
a comma = coma
a point = punto decimal
thousands of = miles de
hundreds of = cientos de
about = alrededor de
more than = más de
population = población`,
		table: { columns: [`cifra`, `se dice`], rows: [[`100`, `one hundred`], [`1,000`, `one thousand`], [`1,000,000`, `one million`], [`1999`, `nineteen ninety-nine`], [`2026`, `twenty twenty-six`]] },
		context: [`About 8,000,000 people live in New York. The city is more than 400 years old. In 2026 the United States is 250 years old: it is from 1776.`, `Unos 8.000.000 de personas viven en Nueva York. La ciudad tiene más de 400 años. En 2026 Estados Unidos tiene 250 años: es de 1776.`],
		mistakes: [[`three hundreds people`, `three hundred people`, `Hundred no lleva -s detrás de un número.`], [`1.000 people (mil)`, `1,000 people`, `En inglés, la coma separa los miles.`]],
		s: `200 = two ____. | hundred | hundreds, hundredth, thousand | 200 son doscientos. | Hundred no lleva -s después de un número.
3,000 = three ____. | thousand | thousands, hundred, million | 3.000 son tres mil. | Thousand no lleva -s después de un número.
1,000,000 = one ____. | million | thousand, billion, millions | 1.000.000 es un millón. | Un millón es one million.
350 = three hundred ____. | fifty | fifteen, fifth, forty | 350 son trescientos cincuenta. | 50 es fifty.
1,200 = one thousand, two ____. | hundred | hundreds, thousand, twenty | 1.200 son mil doscientos. | Hundred no lleva -s.
1999 = nineteen ninety-____. | nine | nineteen, ninety, nines | 1999 se dice nineteen ninety-nine. | El año se parte en dos: 19 y 99.
The year is twenty twenty-____. (2026) | six | sixty, sixteen, seven | El año es 2026. | 26 es twenty-six.
2000 = two ____. | thousand | hundred, thousands, million | 2000 son dos mil. | Thousand no lleva -s después de un número.
1492 = fourteen ninety-____. | two | twelve, twenty, ninety-two | 1492 se dice fourteen ninety-two. | El año se parte en dos: 14 y 92.
1776 = seventeen seventy-____. | six | sixteen, sixty, seven | 1776 se dice seventeen seventy-six. | El año se parte en dos: 17 y 76.
In English, we write 1,000 with a ____ and 3.5 with a point. | comma | colon, bar, hyphen | En inglés se escribe 1,000 con coma. | La coma separa los miles.
In English, 3.5 is said three ____ five. | point | comma, plus, and | En inglés 3.5 se dice three point five. | El decimal se dice point.
4,500 people = four thousand five ____ people. | hundred | hundreds, fifty, fifteen | 4.500 personas son cuatro mil quinientas. | 500 es five hundred.
The town has 12,000 people: twelve ____. | thousand | thousands, hundred, million | La ciudad tiene 12.000 habitantes. | 12.000 es twelve thousand.
The city has 8,000,000 people: eight ____. | million | thousand, billion, hundred | La ciudad tiene 8.000.000 de habitantes. | 8.000.000 es eight million.
$2,500 = two thousand five hundred ____. | dollars | dollar, cents, thousand | 2.500 dólares. | Varios dólares: dollars.
2005 = two thousand ____. | five | fifty, fifteen, twenty-five | 2005 se dice two thousand five. | 5 es five.
1900 = nineteen ____. | hundred | hundreds, hundredth, ninety | 1900 se dice nineteen hundred. | Hundred sin -s.
More than a ____ people are here. (1,000,000) | million | thousand, hundred, billion | Hay más de un millón de personas aquí. | Un millón es million.
My little sister is ____ years old. (10) | ten | tent, tenth, teen | Mi hermana pequeña tiene diez años. | 10 es ten.`
	}),

	read('en_a1_1_read_canyon', 'The Grand Canyon in numbers', {
		covers: ['en11.big-numbers', 'en11.be', 'en11.present-affirmative'],
		hook: `Un hueco gigante en Arizona con un río en el fondo: las cifras te dan escalofríos.`,
		intro: `El Gran Cañón es uno de los lugares más famosos de Estados Unidos, y no se entiende sin números: kilómetros de largo, casi dos mil metros de profundidad, millones de visitantes. El texto es real, con cifras con coma y con la palabra million. Léelo primero para saber qué es el lugar. Después busca cada número cuando contestes las preguntas, y recuerda que en inglés la coma separa los miles: 6,000 no es seis, es seis mil.`,
		tips: [
			rule(`Cifras con coma`, `En inglés 6,000 es six thousand y 4,000,000 es four million. La coma separa los miles. Si un número lleva punto, es un decimal: 1.5 es one point five.`, [[`6,000 feet`, `6.000 pies`, `6,000`], [`more than 4,000,000 people`, `más de 4.000.000 de personas`, `4,000,000`]], [`Cómo se lee 6,000:`, `six thousand`, `six / six hundred`, `La coma separa los miles.`]),
			rule(`Medidas: miles y feet`, `En Estados Unidos las distancias se dan en miles (miles) y las alturas en pies (feet). Una mile es 1,6 km; un foot (singular) o feet (plural) es 30 cm. No son kilómetros ni metros: no hace falta convertir para entender que es enorme.`, [[`277 miles long`, `277 millas de largo`, `miles`], [`6,000 feet deep`, `6.000 pies de profundidad`, `feet`]], [`«Feet» es el plural de…`, `foot`, `fit / feed`, `Foot es irregular: feet.`], { visual: pairs(`medida`, `equivale a`, [[`1 mile`, `1,6 kilómetros`], [`1 foot`, `30 centímetros`], [`6,000 feet`, `unos 1,8 kilómetros`]], `Las cifras de EE. UU. no usan el sistema métrico.`) }),
			rule(`How long, how wide, how deep`, `Las medidas se preguntan con how + adjetivo: How long is it? How wide is it? How deep is it? Y se dicen con is + medida + adjetivo: It is 277 miles long. Es la misma estructura de How old are you? – I'm twenty.`, [[`It is 277 miles long.`, `Tiene 277 millas de largo.`, `277 miles long`], [`It is 6,000 feet deep.`, `Tiene 6.000 pies de profundidad.`, `6,000 feet deep`]], [`How ____ is the canyon? – 277 miles.`, `long`, `old / high`, `Se pregunta por el largo con how long.`])
		],
		vocab: `a canyon = cañón
a river = río
a hole = hueco, agujero
a mile = milla (1,6 km)
a foot = pie (30 cm)
long = largo
wide = ancho
deep = profundo
the edge = el borde
a path = camino, sendero
a visitor = visitante
a ranger = guardabosques`,
		remember: [`6,000 = six thousand; 4,000,000 = four million.`, `How long / wide / deep is it? It is 277 miles long.`],
		exam: EXAM_READ,
		passageTitle: 'A very big hole',
		text: `The Grand Canyon is in Arizona, in the United States. It is a very big hole in the ground. It is 277 miles long and up to 18 miles wide. At the deepest point it is about 6,000 feet deep: that is more than a mile!

At the bottom there is a river, the Colorado River. The river makes the canyon, slowly. Scientists say it needs millions of years.

More than 4,000,000 people visit the park every year. Many of them stand at the edge and take a photo. Some people walk down a path to the river, but it is hot at the bottom and the walk back up is long and hard.

Is the Grand Canyon the biggest hole in the world? No, but it is one of the most famous.`,
		tr: `El Gran Cañón está en Arizona, en Estados Unidos. Es un hueco muy grande en la tierra. Tiene 277 millas de largo y hasta 18 millas de ancho. En el punto más profundo tiene unos 6.000 pies de profundidad: ¡más de una milla!

En el fondo hay un río, el río Colorado. El río hace el cañón, poco a poco. Los científicos dicen que necesita millones de años.

Más de 4.000.000 de personas visitan el parque cada año. Muchas se quedan en el borde y se sacan una foto. Algunas bajan por un sendero hasta el río, pero abajo hace calor y la subida es larga y dura.

¿Es el Gran Cañón el hueco más grande del mundo? No, pero es uno de los más famosos.`,
		q: `Where is the Grand Canyon? | in Oregon | in Texas | *in Arizona || «The Grand Canyon is in Arizona.» || ¿Dónde está el Gran Cañón?
How long is the canyon? | 18 miles | 6,000 miles | *277 miles || «It is 277 miles long.» || ¿Cuánto mide de largo el cañón?
How wide is it at the widest point? | *18 miles | 277 miles | 6,000 miles || «Up to 18 miles wide.» || ¿Cuánto mide de ancho como máximo?
How deep is it at the deepest point? | 277 feet | 18 feet | *about 6,000 feet || «About 6,000 feet deep.» || ¿Qué profundidad tiene en el punto más hondo?
Is 6,000 feet more than a mile? | No, it isn't. | *Yes, it is. | It is only a half mile. || «That is more than a mile!» || ¿Son 6.000 pies más de una milla?
What is at the bottom of the canyon? | a lake | a road | *a river || «At the bottom there is a river.» || ¿Qué hay en el fondo del cañón?
What is the name of the river? | the Grand River | *the Colorado River | the Arizona River || «The Colorado River.» || ¿Cómo se llama el río?
What makes the canyon? | the wind | *the river | the visitors || «The river makes the canyon, slowly.» || ¿Quién hace el cañón?
How long does the river need? | a day | a hundred years | *millions of years || «It needs millions of years.» || ¿Cuánto tiempo necesita el río?
How many people visit the park every year? | 400 | *more than 4,000,000 | 18 || «More than 4,000,000 people visit the park every year.» || ¿Cuántas personas visitan el parque cada año?
What do many visitors do at the edge? | They swim. | They sleep. | *They take a photo. || «Many of them stand at the edge and take a photo.» || ¿Qué hacen muchos visitantes en el borde?
Why is the walk to the river hard? | It is cold. | *It is hot and the walk up is long. | There is no path. || «It is hot at the bottom and the walk back up is long and hard.» || ¿Por qué es difícil caminar hasta el río?
“Deep” means… | largo | ancho | *profundo || «It is about 6,000 feet deep.» || «Deep» significa…`
	}),

	cloze('en_a1_1_text_sofia', 'Sofia\'s new city', {
		covers: ['en11.be', 'en11.have', 'en11.present-affirmative', 'en11.present-negative', 'en11.present-questions', 'en11.there-is', 'en11.articles', 'en11.possessives'],
		hook: `Una mujer argentina se presenta en Chicago: catorce huecos con todo lo del nivel.`,
		intro: `Sofia es una profesora argentina que vive en Chicago, y se presenta a un vecino nuevo. Faltan catorce palabras: to be, have, presente simple, there are, un artículo, un posesivo y hasta una pregunta con do. Cada hueco tiene una pista pequeña, así que no es una prueba de memoria, sino de montar frases. Lee el texto entero antes de escribir nada: la frase te dice quién es el sujeto. Es el texto que pronto escribirás sobre ti.`,
		tips: [
			rule(`Primero el sujeto`, `Antes de escribir un verbo, pregúntate quién lo hace. I: sin -s. My sister: -s. We, they: sin -s. Si hay doesn't o does, el verbo va sin -s.`, [[`My sister works in a hospital.`, `Mi hermana trabaja en un hospital.`, `works`], [`I work in a school.`, `Trabajo en una escuela.`, `work`]], [`My brother ____ (work) in a bank.`, `works`, `work / working`, `My brother = he: works.`]),
			rule(`Edad, profesión, posesión`, `La edad y la profesión llevan to be (I am twenty, I am a teacher). La posesión lleva have (I have a car). Y las preguntas con otros verbos llevan do o does.`, [[`I am twenty-three. I have a car.`, `Tengo veintitrés años. Tengo un carro.`, `am,have`], [`Do you live here?`, `¿Vives aquí?`, `Do you live`]], [`Mi hermano tiene veinte años: My brother ____ twenty.`, `is`, `has / does`, `La edad se dice con to be.`]),
			rule(`There is / are, a / an, her / his`, `Hay: there is o there are. Un / una: a o an, según el sonido. Su: según el dueño: her si es una mujer, his si es un hombre.`, [[`There are ten apartments.`, `Hay diez apartamentos.`, `There are`], [`Her apartment is in Texas.`, `Su apartamento está en Texas.`, `Her`]], [`Ana has a sister. ____ name is Eva.`, `Her`, `His / Their`, `El dueño es Ana, una mujer: her.`], { visual: pairs(`quién`, `qué usar`, [[`age, job`, `be: I am`], [`possession`, `have: I have`], [`hay`, `there is / there are`], [`dueño mujer`, `her`]], `Cuatro decisiones del texto.`) })
		],
		vocab: `a neighbor = vecino
an apartment = apartamento
a bedroom = dormitorio
a building = edificio
a school = escuela
a hospital = hospital
a lake = lago
a kitchen = cocina
a family = familia
young = joven`,
		remember: [`Edad y profesión: to be. Posesión: have.`, `Pregúntate quién hace la acción antes de elegir la forma.`],
		text: `Hi! My name [is|to be · my name|am,are,be|My name = it: is.] Sofia. I [am|to be · I|is,are,have|La edad se dice con to be; con I es am.] twenty-three years old, and I [live|live · I|lives,living,am live|Con I el verbo no lleva -s.] in Chicago. I [have|have · I|has,am,do|Posesión con I: have.] a small apartment near the lake. In my building [there are|there is / there are · ten apartments|there is,it is,they are|Ten apartments es plural: there are.] ten apartments, and my apartment [has|have · my apartment|have,is,does|My apartment = it: has.] one bedroom.

I [am|to be · I|is,are,have|La profesión se dice con to be: I am a teacher.] a teacher. I [work|work · I|works,working,am work|Con I no hay -s.] at [a|a / an · big school|an,the,two|Big empieza con sonido de consonante: a big school.] big school, and my students [are|to be · my students|is,am,be|My students = they: are.] very young. My sister [works|work · my sister|work,working,is work|My sister = she, con -s: works.] in a hospital. She [doesn't|do / does · negativa|don't,isn't,not|Con she se usa doesn't.] live with me. [Her|her / his / their · my sister's|His,Their,Its|My sister es una mujer: her.] apartment is in Texas.

[Do|do / does · you|Does,Are,Is|Con you la pregunta lleva do.] you live with your family?`,
		tr: `¡Hola! Me llamo Sofia. Tengo veintitrés años y vivo en Chicago. Tengo un apartamento pequeño cerca del lago. En mi edificio hay diez apartamentos, y mi apartamento tiene un dormitorio.

Soy profesora. Trabajo en una escuela grande y mis alumnos son muy jóvenes. Mi hermana trabaja en un hospital. No vive conmigo. Su apartamento está en Texas.

¿Vives tú con tu familia?`
	}),

	listen('en_a1_1_listen_roommates', 'The new roommate', {
		covers: ['en11.be', 'en11.have', 'en11.there-is', 'en11.prepositions', 'en11.demonstratives', 'en11.present-affirmative', 'en11.present-negative', 'en11.present-questions', 'en11.big-numbers'],
		hook: `Una chica llega a su nuevo apartamento compartido: un escritorio, una bicicleta roja y un vaso de leche muy sospechoso.`,
		intro: `Lucía llega de México a Chicago y su nueva compañera de piso le enseña el apartamento. Es una conversación larga que reúne todo el nivel: this y that, there is y there are, dónde está cada cosa, quién tiene qué, a qué se dedica cada uno y cuánto cuesta el alquiler. Hay tres voces y una sorpresa al final. Escucha una vez entera para seguir la historia; después, con las preguntas, vuelve sobre cada dato. Las cifras del alquiler están en el rango que ya conoces.`,
		tips: [
			rule(`Quién es quién`, `Tres voces: Maya (vive allí), Lucía (llega) y Ben (el otro compañero, que aparece al final). Las dos mujeres hablan antes de que entre Ben; identifica sus nombres cuando alguien se presenta o es nombrado.`, [[`His name is Ben. He's from Texas.`, `Se llama Ben. Es de Texas.`, `His name,He's`], [`Hi! I'm Ben.`, `¡Hola! Soy Ben.`, `I'm Ben`]], [`«His name is Ben» habla de…`, `un hombre`, `una mujer / una cosa`, `His es de un hombre.`]),
			rule(`Dónde y cuántos: there is, there are`, `Atento a las frases con there: There are three bedrooms (cuántos), There's a desk (qué hay) y a las palabras de lugar: under the window, next to the door, in the hall. Te dicen dónde está cada cosa.`, [[`There are three bedrooms.`, `Hay tres dormitorios.`, `There are`], [`The desk is under the window.`, `El escritorio está debajo de la ventana.`, `under the window`]], [`«Next to the door» significa…`, `al lado de la puerta`, `detrás de la puerta / en la puerta`, `Next to es «al lado de».`], { visual: pairs(`inglés`, `español`, [[`under the window`, `debajo de la ventana`], [`next to the door`, `al lado de la puerta`], [`in the hall`, `en el pasillo`], [`on the shelf`, `en el estante`]], `Cuatro lugares de la casa que oirás.`) }),
			rule(`Detalles y bromas`, `Una broma casi siempre llega al final de un diálogo. Si un personaje dice una cosa y otro responde con sorpresa, atiende al tono y a la palabra clave (joke = broma, sorry = perdón).`, [[`I'm sorry!`, `¡Perdón!`, `I'm sorry`], [`I'm joking.`, `Estoy bromeando.`, `joking`]], [`«I'm joking» significa…`, `estoy bromeando`, `estoy llorando / estoy bailando`, `Joke es broma.`])
		],
		vocab: `a roommate = compañero de piso
a bedroom = dormitorio
a desk = escritorio
a closet = clóset, armario
the hall = el pasillo
the rent = el alquiler
a month = mes
a bike = bicicleta
a shelf = estante
a refrigerator = refrigerador
milk = leche
a joke = broma`,
		remember: [`There are + varios; there's + uno; next to, under, in the hall.`, `Las bromas llegan al final.`],
		exam: EXAM_LISTEN,
		speakers: { Maya: 'female', Lucia: 'female', Ben: 'male' },
		passageTitle: 'Welcome home',
		text: `Maya: Hi! You're Lucía, right? Welcome!
Lucia: Yes, I'm Lucía. Nice to meet you.
Maya: Nice to meet you, too. This is the apartment. There are three bedrooms. That is my room, and this is your room.
Lucia: It's nice! Is there a desk?
Maya: Yes, there is. It's under the window. And there's a closet next to the door.
Lucia: Great. And who is the other roommate?
Maya: His name is Ben. He's from Texas. He works at a restaurant, so he doesn't come home until midnight.
Lucia: Does he have a car?
Maya: No, he doesn't. He has a bike. A big red bike. It's in the hall.
Lucia: And the rent? How much is it?
Maya: It's eight hundred fifty dollars a month. Wi-Fi is free.
Lucia: OK, that's good for me. What about the refrigerator?
Maya: There are three shelves. The top shelf is mine, the middle shelf is yours, and the bottom shelf is Ben's. And that milk is Ben's. He drinks a lot of milk!
Ben: Hi! Are you Lucía? Welcome! Hey, is that my milk in your hand?
Lucia: Oh! No, no, I'm sorry!
Ben: Ha! I'm joking. It's our milk.`,
		tr: `Maya: ¡Hola! Eres Lucía, ¿verdad? ¡Bienvenida!
Lucia: Sí, soy Lucía. Mucho gusto.
Maya: Igualmente. Este es el apartamento. Hay tres dormitorios. Aquel es mi cuarto, y este es el tuyo.
Lucia: ¡Qué bonito! ¿Hay un escritorio?
Maya: Sí. Está debajo de la ventana. Y hay un clóset al lado de la puerta.
Lucia: Genial. ¿Y quién es el otro compañero?
Maya: Se llama Ben. Es de Texas. Trabaja en un restaurante, así que no llega a casa hasta medianoche.
Lucia: ¿Tiene carro?
Maya: No. Tiene una bicicleta. Una bicicleta grande y roja. Está en el pasillo.
Lucia: ¿Y el alquiler? ¿Cuánto es?
Maya: Son ochocientos cincuenta dólares al mes. El wifi es gratis.
Lucia: Bien, me conviene. ¿Y el refrigerador?
Maya: Hay tres estantes. El de arriba es mío, el de en medio es tuyo y el de abajo es de Ben. Y esa leche es de Ben. ¡Toma mucha leche!
Ben: ¡Hola! ¿Eres Lucía? ¡Bienvenida! Oye, ¿esa es mi leche, la que tienes en la mano?
Lucia: ¡Ay! No, no, ¡perdón!
Ben: ¡Ja! Estoy bromeando. Es nuestra leche.`,
		q: `Who is new in the apartment? | Maya | Ben | *Lucía || «You're Lucía, right? Welcome!» || ¿Quién es nueva en el apartamento?
How many bedrooms are there? | two | four | *three || «There are three bedrooms.» || ¿Cuántos dormitorios hay?
Where is the desk? | next to the door | *under the window | in the hall || «It's under the window.» || ¿Dónde está el escritorio?
Where is the closet? | under the window | in the hall | *next to the door || «There's a closet next to the door.» || ¿Dónde está el clóset?
Where is Ben from? | Mexico | Ohio | *Texas || «He's from Texas.» || ¿De dónde es Ben?
What does Ben do? | He's a teacher. | *He works at a restaurant. | He works at a bank. || «He works at a restaurant.» || ¿A qué se dedica Ben?
When does Ben come home? | at six | at eight | *at midnight || «He doesn't come home until midnight.» || ¿Cuándo llega Ben a casa?
Does Ben have a car? | Yes, he does. | *No, he doesn't. | Yes, he is. || «No, he doesn't. He has a bike.» || ¿Ben tiene carro?
What color is the bike? | blue | *red | black || «A big red bike.» || ¿De qué color es la bicicleta?
Where is the bike? | in Ben's room | on the shelf | *in the hall || «It's in the hall.» || ¿Dónde está la bicicleta?
How much is the rent? | eight hundred dollars | *eight hundred fifty dollars | nine hundred dollars || «It's eight hundred fifty dollars a month.» || ¿Cuánto es el alquiler?
Is the Wi-Fi free? | No, it isn't. | *Yes, it is. | It's fifty dollars. || «Wi-Fi is free.» || ¿Es gratis el wifi?
Which shelf is Lucía's? | the top shelf | the bottom shelf | *the middle shelf || «The middle shelf is yours.» || ¿Cuál es el estante de Lucía?
Whose milk is it? | Maya's | Lucía's | *everybody's || Ben dice «It's our milk»: es leche de todos. || ¿De quién es la leche?`
	}),

	read('en_a1_1_read_pike', 'A market with a pig', {
		covers: ['en11.there-is', 'en11.be', 'en11.have', 'en11.present-affirmative', 'en11.big-numbers'],
		hook: `Un mercado de Seattle con una cerdita de bronce que guarda monedas, pescadores que lanzan pescados y una pared de chicle.`,
		intro: `El Pike Place Market de Seattle es uno de los mercados más antiguos de Estados Unidos y uno de los más visitados. Es real, y tiene tres rarezas: una cerdita de bronce en la entrada, trabajadores que lanzan pescados por encima del mostrador, y una pared cubierta de chicle. El texto repasa todo el nivel: to be, have, there is y there are, el presente simple y los números. Léelo despacio una vez, como una pequeña guía de viaje, y después responde.`,
		tips: [
			rule(`Una guía de viaje`, `Los textos de viaje describen un lugar con las mismas frases: X is in…, There is…, There are…, People do…. Reconócelas y sabrás dónde buscar cada dato.`, [[`Pike Place Market is in Seattle.`, `El Pike Place Market está en Seattle.`, `is in`], [`There are a lot of visitors.`, `Hay muchos visitantes.`, `There are`]], [`«There is a bronze pig» dice…`, `qué hay`, `quién es / qué hace`, `There is describe lo que hay en un lugar.`]),
			rule(`Presente simple: lo que la gente hace`, `Cuando el texto dice The workers throw fish o People put coins in her, usa el presente simple para describir costumbres. Busca el verbo: es lo que la gente hace de forma habitual.`, [[`The workers throw big fish.`, `Los trabajadores lanzan pescados grandes.`, `throw`], [`People put coins in her.`, `La gente le echa monedas.`, `put`]], [`«People put coins in her» describe…`, `una costumbre`, `una persona / una cosa`, `Presente simple: lo que la gente hace.`], { visual: pairs(`sujeto plural`, `verbo`, [[`The workers`, `throw`], [`People`, `put`], [`Customers`, `say`], [`Visitors`, `take`]], `Con sujeto plural, el verbo no lleva -s.`) }),
			rule(`Palabras que ya conoces`, `Market, visitor, tourist, bronze, flower: parecen español. Para las que no conoces, busca el contexto: «a piggy bank» se explica en la frase siguiente («people put coins in her»).`, [[`She is a piggy bank.`, `Es una hucha.`, `piggy bank`], [`Her name is Rachel.`, `Se llama Rachel.`, `Rachel`]], [`«Piggy bank» es…`, `una hucha`, `una cerdita viva / un banco grande`, `Se explica con «people put coins in her».`], { kind: `mnemonic` })
		],
		vocab: `a market = mercado
a pig = cerdo
a piggy bank = hucha
a coin = moneda
a farmer = agricultor
a fish stand = puesto de pescado
a worker = trabajador
to throw = lanzar
the entrance = la entrada
a wall = pared
chewing gum = chicle
a piece = pieza`,
		remember: [`There is + una cosa; there are + varias.`, `Presente simple = costumbres: People put coins in her.`],
		exam: EXAM_READ,
		passageTitle: 'Pike Place Market',
		text: `Pike Place Market is in Seattle, in Washington state. It is one of the oldest markets in the United States: it is from 1907. Every day there are thousands of visitors, and there are a lot of things to see.

At the entrance there is a bronze pig. Her name is Rachel, and she is a piggy bank. People put coins in her, and the money goes to people with problems. Rachel is very popular.

Inside the market there are farmers with flowers, fruit and vegetables. At the fish stand the workers have a funny job: they throw big fish across the counter! A customer says "One salmon!" and the workers shout it.

Near the market there is a wall, but it is not a normal wall. It is the Gum Wall. There is chewing gum everywhere: thousands of pieces, red, pink, green, yellow. Some people love it. Other people don't. Is Pike Place only for tourists? No! A lot of people from Seattle shop here every week.`,
		tr: `El Pike Place Market está en Seattle, en el estado de Washington. Es uno de los mercados más antiguos de Estados Unidos: es de 1907. Cada día hay miles de visitantes, y hay muchas cosas para ver.

En la entrada hay un cerdo de bronce. Se llama Rachel y es una hucha. La gente le echa monedas, y el dinero va a personas con problemas. Rachel es muy popular.

Dentro del mercado hay agricultores con flores, fruta y verduras. En el puesto de pescado los trabajadores tienen un trabajo divertido: ¡lanzan pescados grandes por encima del mostrador! Un cliente dice «¡Un salmón!» y los trabajadores lo gritan.

Cerca del mercado hay una pared, pero no es una pared normal. Es la Gum Wall. Hay chicle por todas partes: miles de piezas, rojas, rosas, verdes, amarillas. A algunas personas les encanta. A otras no. ¿Es Pike Place solo para turistas? ¡No! Mucha gente de Seattle hace sus compras aquí cada semana.`,
		q: `Where is Pike Place Market? | in Oregon | in Ohio | *in Seattle || «Pike Place Market is in Seattle.» || ¿Dónde está Pike Place Market?
What year is the market from? | 1970 | *1907 | 2007 || «It is from 1907.» || ¿De qué año es el mercado?
What is at the entrance? | a fish | a wall | *a bronze pig || «At the entrance there is a bronze pig.» || ¿Qué hay en la entrada?
What is the pig's name? | Pike | Seattle | *Rachel || «Her name is Rachel.» || ¿Cómo se llama la cerdita?
What do people put in Rachel? | fish | gum | *coins || «People put coins in her.» || ¿Qué le echa la gente a Rachel?
What is Rachel? | a farmer | a visitor | *a piggy bank || «She is a piggy bank.» || ¿Qué es Rachel?
What do the farmers have? | fish | coins | *flowers, fruit and vegetables || «Farmers with flowers, fruit and vegetables.» || ¿Qué tienen los agricultores?
What is the workers' funny job? | They sing. | *They throw big fish. | They paint coins. || «They throw big fish across the counter!» || ¿Cuál es el trabajo divertido de los trabajadores?
What does the customer say? | One coin! | One pig! | *One salmon! || «A customer says "One salmon!"» || ¿Qué dice el cliente?
What is the Gum Wall? | a wall of fish | a wall of coins | *a wall of chewing gum || «There is chewing gum everywhere.» || ¿Qué es la Gum Wall?
Is the Gum Wall a normal wall? | Yes, it is. | *No, it isn't. | It is a pig. || «It is not a normal wall.» || ¿Es la Gum Wall una pared normal?
Is Pike Place only for tourists? | Yes, it is. | *No, it isn't. | It is a school. || «No! A lot of people from Seattle shop here every week.» || ¿Es Pike Place solo para turistas?
“Entrance” means… | salida | mostrador | *entrada || «At the entrance there is a bronze pig.» || «Entrance» significa…`
	}),

	dictation('en_a1_1_dictation', "Yo y mi familia", {
		covers: ['en11.be', 'en11.have', 'en11.present-affirmative', 'en11.there-is', 'en11.possessives'],
		hook: `Escucha, y escribe lo que oyes: el inglés se pronuncia como no se escribe, y ahí está el reto.`,
		intro: `Veintidós frases cortas sobre una persona, su familia, su casa y su ciudad: escucha cada una tantas veces como quieras y escríbela. Hay tres dificultades típicas del inglés: sonidos que suenan igual pero se escriben distinto (to / two / too, there / their), letras que no suenan (hour, know, listen) y contracciones que se oyen muy rápidas (I'm, she's, doesn't). En modo relajado un error de mayúscula o de apóstrofo no te quita el acierto, pero mira la corrección y llévatela contigo.`,
		tips: [
			rule(`Misma voz, distinta palabra`, `Hay palabras que suenan igual: to, two y too; there y their; here y hear. Se distinguen por el contexto: «two cats» es un número; «too» significa «también»; «to» es la preposición.`, [[`There are two cats.`, `Hay dos gatos.`, `There,two`], [`Their house is big, too.`, `Su casa también es grande.`, `Their,too`]], [`«Dos» se escribe…`, `two`, `to / too`, `El número 2 es two.`], { visual: pairs(`suena igual`, `significa`, [[`to`, `a, para (preposición)`], [`two`, `2`], [`too`, `también, demasiado`], [`there`, `allí, hay`], [`their`, `de ellos`], [`they're`, `they are`]], `Tres parejas para el dictado.`) }),
			rule(`Letras mudas y contracciones`, `Letras que no suenan: hour (la h), know (la k), listen (la t), write (la w). Contracciones: I'm, she's, doesn't, there's: se oyen rápidas, pero siempre se escriben con apóstrofo.`, [[`I'm a student. She doesn't know.`, `Soy estudiante. Ella no sabe.`, `I'm,doesn't,know`], [`It's an hour from here.`, `Está a una hora de aquí.`, `hour`]], [`«Una hora» se escribe…`, `an hour`, `a hour / an our`, `La h de hour no suena, pero se escribe.`]),
			rule(`Números y precios`, `Los números se pueden escribir con letras o cifras; en el dictado, escríbelos como los oyes (twenty-two) y con guion. Los precios llevan el símbolo $ si lo prefieres, pero también se puede escribir «two dollars».`, [[`twenty-two years old`, `veintidós años`, `twenty-two`], [`two dollars and fifty cents`, `dos dólares con cincuenta`, `two dollars`]], [`22 se escribe…`, `twenty-two`, `twenty two two / twentytwo`, `Decena + guion + unidad.`])
		],
		remember: [`to / two / too; there / their: escucha el sentido.`, `Contracciones con apóstrofo: I'm, doesn't, there's.`],
		exam: `Escribir al oír un nombre, un número o un mensaje corto es una tarea habitual de una primera prueba, y lo que haces cada vez que atiendes una llamada.`,
		s: `Hello! My name is Ana. | ¡Hola! Me llamo Ana.
I am from Mexico and I speak Spanish. | Soy de México y hablo español.
How do you spell your last name? | ¿Cómo se escribe tu apellido?
Nice to meet you. – Nice to meet you, too. | Mucho gusto. – Igualmente.
She is a doctor and he is an engineer. | Ella es médica y él es ingeniero.
My brother is twenty years old. | Mi hermano tiene veinte años.
We have two cats and a small dog. | Tenemos dos gatos y un perro pequeño.
There are three bedrooms in the apartment. | Hay tres dormitorios en el apartamento.
This is my sister's car. | Este es el carro de mi hermana.
Those shoes are very expensive. | Esos zapatos son muy caros.
Where is the restroom? – It is next to the door. | ¿Dónde está el baño? – Está al lado de la puerta.
Are they from Canada? – No, they aren't. | ¿Son de Canadá? – No.
I work in a hospital on Main Street. | Trabajo en un hospital de Main Street.
He doesn't like coffee. | A él no le gusta el café.
Does she live in Chicago? | ¿Vive ella en Chicago?
How much is the coffee? – It's two dollars and fifty cents. | ¿Cuánto cuesta el café? – Dos dólares con cincuenta.
My phone number is five-five-five, oh-one-one-nine. | Mi número de teléfono es cinco-cinco-cinco, cero-uno-uno-nueve.
It rains a lot in Seattle. | Llueve mucho en Seattle.
The bus arrives at eight o'clock. | El autobús llega a las ocho.
My grandfather is eighty-five years old. | Mi abuelo tiene ochenta y cinco años.
They live in a big house with a red door. | Viven en una casa grande con una puerta roja.
More than four million people visit the park every year. | Más de cuatro millones de personas visitan el parque cada año.
Can you repeat that, please? | ¿Puedes repetirlo, por favor?`
	}),
	dictation('en_a1_1_dictation_town', "En la ciudad", {
		covers: ['en11.numbers-100', 'en11.there-is', 'en11.prepositions', 'en11.present-questions', 'en11.articles'],
		hook: `Precios, direcciones y preguntas cortas: lo que oyes en la calle el primer día.`,
		intro: `Veinte frases de la calle: una tienda, un café, una parada de autobús. Escucha cada una tantas veces como quieras y escríbela. Aquí el reto son los números (thirteen y thirty suenan casi igual), las palabras pequeñas que casi no se oyen (a, an, the, is, are) y las preguntas con do y does. Si una frase es larga, escríbela por partes: primero lo que entiendes, y vuelve a escuchar para el resto.`,
		tips: [
			rule(`Thirteen o thirty`, `Los números en -teen llevan la fuerza al final: thirTEEN, fifTEEN. Las decenas la llevan al principio: THIRty, FIFty. Si dudas, escucha dónde cae el golpe de voz.`, [[`The bus is number fifteen.`, `El autobús es el número quince.`, `fifteen`], [`It's fifty cents.`, `Son cincuenta centavos.`, `fifty`]], [`Oyes «SIXty». Escribes…`, `sixty`, `sixteen / six`, `La fuerza al principio: una decena.`], { visual: pairs(`fuerza al final`, `fuerza al principio`, [[`thirteen (13)`, `thirty (30)`], [`fourteen (14)`, `forty (40)`], [`fifteen (15)`, `fifty (50)`], [`sixteen (16)`, `sixty (60)`]], `El golpe de voz decide el número.`) }),
			rule(`Las palabras pequeñas`, `A, an, the, is y are se dicen muy rápido y casi no se oyen, pero siempre se escriben. Después de escribir la frase, léela: si le falta el artículo o el verbo, vuelve a escuchar.`, [[`There is a bank next to the park.`, `Hay un banco al lado del parque.`, `is a,the`], [`The stores are open.`, `Las tiendas están abiertas.`, `The,are`]], [`Oyes «There's a café». Con la forma completa:`, `There is a café.`, `There a café. / Theres a café.`, `There's = there is, con apóstrofo o con las dos palabras.`]),
			rule(`Do y does al principio`, `Una pregunta con un verbo normal empieza con Do o Does, que suena corto y rápido. Después de does, el verbo no lleva -s: Does the bus stop here?`, [[`Do you have a map?`, `¿Tienes un mapa?`, `Do`], [`Does this bus go downtown?`, `¿Este autobús va al centro?`, `Does,go`]], [`____ the store open at nine?`, `Does`, `Do / Is`, `The store = it: does.`])
		],
		remember: [`-teen: fuerza al final. -ty: fuerza al principio.`, `A, an, the, is, are: casi no se oyen, pero se escriben.`],
		exam: `Entender y anotar un precio, una dirección o un número es de lo primero que se pide en una prueba inicial, y lo que necesitas en cualquier ventanilla.`,
		s: `Excuse me, where is the bus stop? | Disculpe, ¿dónde está la parada de autobús?
It's next to the bank. | Está al lado del banco.
There is a small café on this street. | Hay un café pequeño en esta calle.
There are two parks in my town. | Hay dos parques en mi ciudad.
The store is between the school and the park. | La tienda está entre la escuela y el parque.
How much is this bag? | ¿Cuánto cuesta este bolso?
It's thirty dollars. | Cuesta treinta dólares.
The bus is number thirteen. | El autobús es el número trece.
A coffee and an orange juice, please. | Un café y un jugo de naranja, por favor.
That's four dollars and fifty cents. | Son cuatro dólares con cincuenta.
Do you have a map of the city? | ¿Tiene un mapa de la ciudad?
Does this bus go to the airport? | ¿Este autobús va al aeropuerto?
The library is open on Mondays. | La biblioteca abre los lunes.
My address is forty Main Street. | Mi dirección es Main Street cuarenta.
The keys are on the table. | Las llaves están sobre la mesa.
Is there a restroom here? | ¿Hay un baño aquí?
The hotel has sixty rooms. | El hotel tiene sesenta habitaciones.
I don't have any change. | No tengo cambio.
What time does the store open? | ¿A qué hora abre la tienda?
Thank you. Have a nice day! | Gracias. ¡Que tenga un buen día!`
	}),

	repeat('en_a1_1_speak_sounds', "Sonidos que el español no tiene", {
		covers: ['en11.greetings', 'en11.be'],
		hook: `Spain, no «Espain»; thank you, no «tank you»: cuatro sonidos que el español no tiene y que más se notan.`,
		intro: `Catorce frases para practicar los sonidos que más delatan a un hispanohablante. Escucha cada una y repítela entera, de una vez. Tres cosas para vigilar: el sonido th (con la lengua entre los dientes), la v (con los dientes sobre el labio) y la e inicial que el español añade delante de sp, st y sk («Espain», «estudent»). Y no dejes caer las consonantes finales: friend y word acaban con d. La entonación importa tanto como el sonido: las preguntas suben al final.`,
		tips: [
			rule(`th: la lengua entre los dientes`, `El inglés tiene dos sonidos th, y el español no tiene ninguno. Pon la punta de la lengua entre los dientes y sopla: thank, three, Thursday (sorda); this, the, brother (sonora, con la voz). No lo cambies por t, d ni s: «tank you» y «sank you» son otras palabras.`, [[`Thank you very much.`, `Muchas gracias.`, `Thank`], [`This is my brother.`, `Este es mi hermano.`, `This,brother`]], [`En «thank», la lengua está…`, `entre los dientes`, `detrás de los dientes / en el paladar`, `Para th, la punta de la lengua sale entre los dientes.`], { visual: pairs(`el error habitual`, `lo que se debe decir`, [[`«tank you»`, `thank you`], [`«dis»`, `this`], [`«free»`, `three`], [`«broder»`, `brother`]], `Lengua entre los dientes, sin t, d ni s.`) }),
			rule(`Sin e delante de sp, st, sk`, `El español no empieza palabras con s + consonante: añade una e («España», «estudiante»). El inglés sí: Spain, student, school, speak, Spanish. Di una s larga y después la consonante, sin vocal intermedia.`, [[`Spain is in Europe.`, `España está en Europa.`, `Spain`], [`I am a student at the school.`, `Soy estudiante en la escuela.`, `student,school`]], [`«Student» empieza con…`, `s + t, sin e`, `es + t / se + t`, `En inglés no hay e delante de st.`]),
			rule(`h, v, b, sh, ch y consonantes finales`, `H se pronuncia: un soplo suave (hello, how). V es con los dientes superiores sobre el labio inferior (very); b es con los dos labios (berry). Sh suena «sh» (shop); ch suena «ch» (cheap). Y las consonantes finales se dicen: friend, word, phone.`, [[`Hello, how are you?`, `Hola, ¿cómo estás?`, `Hello,how`], [`I have a very big house.`, `Tengo una casa muy grande.`, `have,very`]], [`En «very», la v se hace con…`, `los dientes sobre el labio`, `los dos labios / la garganta`, `V: dientes superiores sobre el labio inferior.`], { visual: pairs(`b (dos labios)`, `v (dientes y labio)`, [[`best`, `vest`], [`boat`, `vote`], [`berry`, `very`], [`ban`, `van`]], `Si los labios se tocan, es una b.`) })
		],
		remember: [`th: lengua entre los dientes; sin e delante de sp / st / sk.`, `v con los dientes; h con un soplo; di las consonantes finales.`],
		exam: `Pronunciar con claridad, sin bloquearse en los sonidos nuevos, es lo que una primera prueba de expresión oral evalúa, y lo que te hace entender en la vida real.`,
		s: `Thank you very much. | Muchas gracias.
This is my brother. | Este es mi hermano.
My birthday is on Thursday. | Mi cumpleaños es el jueves.
Spain is in Europe. | España está en Europa.
I am a student at the school. | Soy estudiante en la escuela.
My friend is from Spain and speaks Spanish. | Mi amigo es de España y habla español.
Hello, how are you? | Hola, ¿cómo estás?
I have a very big house. | Tengo una casa muy grande.
She works in a shop on Chestnut Street. | Ella trabaja en una tienda de Chestnut Street.
Where is the restroom? | ¿Dónde está el baño?
What's your phone number? | ¿Cuál es tu número de teléfono?
Please speak slowly. | Por favor, habla despacio.
Can you repeat that? | ¿Puedes repetirlo?
Nice to meet you, too. | Igualmente.`
	}),

	converse('en_a1_1_speak_check', "Una presentación rápida", {
		covers: ['en11.greetings', 'en11.be', 'en11.have', 'en11.alphabet', 'en11.numbers'],
		hook: `Una ronda rápida: di quién eres, de dónde eres, cuántos años tienes, un número y deletrea tu nombre.`,
		intro: `Una comprobación corta de todo lo que ya sabes decir en voz alta. Una IA que tú elijas hace de recepcionista amable en una escuela de idiomas: copias el mensaje, hablas en voz alta y vuelves con la puntuación. Te pregunta tu nombre y su deletreo, de dónde eres, tu edad, tu número de teléfono y un precio, y tú también puedes preguntar. Las respuestas cortas valen. «Slower, please» y «Can you repeat that?» están siempre permitidos.`,
		tips: [
			rule(`Responde con una frase entera`, `No digas solo una palabra: di My name is Luis, I'm from Lima, I'm twenty-eight. Una frase completa muestra el verbo y es fácil de puntuar. Y recuerda: edad con to be.`, [[`My name is Luis and I'm from Lima.`, `Me llamo Luis y soy de Lima.`, `My name is,I'm from`], [`I'm twenty-eight.`, `Tengo veintiocho años.`, `I'm twenty-eight`]], [`«How old are you?» se responde…`, `I'm twenty.`, `I have twenty. / I am twenty years have.`, `La edad se dice con to be.`], { visual: { kind: `moves`, caption: `Una primera ronda, en orden.`, moves: [{ label: `Nombre y deletreo`, de: [`My name is … It's spelled …`] }, { label: `Origen`, de: [`I'm from …`] }, { label: `Edad`, de: [`I'm … years old.`] }, { label: `Números`, de: [`My phone number is …`, `It's … dollars.`] }] } }),
			rule(`Deletrea y di los números en bloques`, `Si te piden el deletreo, di las letras una a una: R-A-M-O-S. Para el teléfono, dígito a dígito, con «oh» para el cero: five-five-five, oh-one-one-nine. Y haz una pequeña pausa entre los bloques.`, [[`It's spelled R-A-M-O-S.`, `Se escribe R-A-M-O-S.`, `spelled`], [`My number is five-five-five, oh-one.`, `Mi número es cinco-cinco-cinco, cero-uno.`, `My number is`]], [`«¿Cómo se escribe?»:`, `How do you spell it?`, `How do you say it? / How do you write it?`, `Spell es deletrear.`]),
			rule(`Pide ayuda y devuelve la pregunta`, `Si no entiendes, di: Slower, please, o Can you repeat that? Para devolver la pregunta: And you? Es mejor pedir ayuda que quedarse callado.`, [[`Can you repeat that, please?`, `¿Puedes repetirlo, por favor?`, `Can you repeat that`], [`I'm from Peru. And you?`, `Soy de Perú. ¿Y tú?`, `And you`]], [`Para pedir que hablen más despacio:`, `Slower, please.`, `Faster, please. / Louder, please.`, `Slower significa «más despacio».`])
		],
		vocab: `a name = nombre
a last name = apellido
an age = edad
a phone number = número de teléfono
a price = precio
to spell = deletrear
slower = más despacio
to repeat = repetir
a school = escuela
a receptionist = recepcionista`,
		remember: [`Frases enteras: My name is… I'm from… I'm … years old.`, `Slower, please. Can you repeat that? And you?`],
		exam: `Unas preguntas sobre tu nombre, tu edad, tu número de teléfono y un precio, con un deletreo corto, son la forma de una primera prueba oral.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 5, minExchanges: 5,
		topic: `Una ronda rápida en el mostrador de una escuela de idiomas: mi nombre y cómo se escribe, de dónde soy, mi edad, mi número de teléfono y un precio.`,
		practisePoints: [`Nombre y deletreo: My name is… It's spelled…`, `Edad y origen: I'm … years old, I'm from…`, `Números: mi teléfono y un precio en dólares`],
		scoringCriteria: [`el número se dice correctamente`, `to be para la edad y el origen (I'm twenty, no I have twenty)`, `la respuesta corresponde a la pregunta`, `hace al menos una pregunta de vuelta`],
		targetVocabulary: [`My name is`, `It's spelled`, `I'm from`, `I'm … years old`, `My phone number is`, `Can you repeat that?`],
		priorityErrors: [`have en vez de to be para la edad`, `número equivocado`, `respuestas de una sola palabra`]
	}),

	converse('en_a1_1_speak_conversation', "Conocer a alguien", {
		covers: ['en11.greetings', 'en11.question-words', 'en11.present-questions', 'en11.have', 'en11.countries'],
		hook: `Conoce a alguien en una fiesta de vecinos: di quién eres y averigua tres cosas de la otra persona.`,
		intro: `Una conversación de verdad, con una IA de tu elección como interlocutora: copias un mensaje ya preparado, hablas en voz alta y vuelves con la puntuación. La situación es la fiesta de un vecino, donde no conoces a nadie. Te presentas y respondes a preguntas sencillas sobre tu familia, tu ciudad, tu trabajo y tus idiomas, y también preguntas tú. Las respuestas cortas valen, y «Slower, please» está siempre permitido.`,
		tips: [
			rule(`Devuelve la pregunta`, `Termina tu respuesta con And you? o con una pregunta propia y la conversación avanza sola: I'm from Peru. Where are you from? / I have a brother. Do you have a brother?`, [[`I'm from Peru. And you?`, `Soy de Perú. ¿Y tú?`, `And you`], [`I live in Chicago. Where do you live?`, `Vivo en Chicago. ¿Dónde vives?`, `Where do you live`]], [`La forma más corta de devolver la pregunta:`, `And you?`, `And me? / And what?`, `And you? es «¿y tú?».`]),
			rule(`Cuando te pierdes`, `Sorry, I don't understand. Slower, please. How do you say … in English? Pedir ayuda es parte de hablar: la otra persona repite, y tú ganas tiempo.`, [[`Slower, please.`, `Más despacio, por favor.`, `Slower`], [`I don't understand.`, `No entiendo.`, `don't understand`]], [`«No entiendo» se dice…`, `I don't understand.`, `I no understand. / I don't understanding.`, `Don't + verbo base.`]),
			rule(`El orden de una primera charla`, `Casi todas las primeras conversaciones siguen el mismo orden: saludo, nombre, origen, dónde vives y a qué te dedicas, familia, y luego la otra persona. Conoce el camino y nunca te quedarás sin nada que decir.`, [[`Hi, I'm Ana. Nice to meet you.`, `Hola, soy Ana. Mucho gusto.`, `I'm Ana,Nice to meet you`], [`I live in Lima and I work in a hotel.`, `Vivo en Lima y trabajo en un hotel.`, `I live,I work`]], [`Después de «I'm Ana», una pregunta natural es…`, `Where are you from?`, `How much is it? / Where is the restroom?`, `En una primera charla se pregunta de dónde es la persona.`], { visual: { kind: `moves`, caption: `El orden habitual de una primera conversación.`, moves: [{ label: `Saludo`, de: [`Hi. Nice to meet you.`] }, { label: `Nombre`, de: [`I'm … And you?`] }, { label: `Origen`, de: [`I'm from … Where are you from?`] }, { label: `Casa y trabajo`, de: [`I live in … I work in …`] }, { label: `Familia`, de: [`I have a brother.`] }] } })
		],
		vocab: `a neighbor = vecino
a party = fiesta
a family = familia
a brother = hermano
a language = idioma
a city = ciudad
to live = vivir
to work = trabajar
to speak = hablar
to study = estudiar
Nice to meet you. = Mucho gusto.
Slower, please. = Más despacio, por favor.`,
		remember: [`And you? mantiene la conversación.`, `Slower, please: úsalo sin miedo.`],
		exam: `Unas preguntas sobre ti y un breve intercambio con el examinador son la forma de una primera prueba oral.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 5,
		topic: `Conocer a alguien en la fiesta de un vecino: nombre, de dónde soy y dónde vivo, idiomas, familia, edad y a qué me dedico.`,
		practisePoints: [`Presentarme: My name is, I'm from, I live in`, `to be y have: I'm a student, I'm thirty, I have a brother`, `Hablar de mi familia con my / his / her`, `Preguntar de vuelta: And you? Where are you from? What languages do you speak?`],
		scoringCriteria: [`la forma del verbo para cada persona (I live, she lives)`, `to be y have en su sitio (la edad con to be)`, `la respuesta corresponde a la pregunta`, `hace al menos dos preguntas`],
		targetVocabulary: [`My name is`, `I'm from`, `I live in`, `I'm … years old`, `my family`, `And you?`],
		priorityErrors: [`have en vez de to be para la edad`, `falta la -s con he / she`, `sujeto omitido (Is a student)`]
	}),

	write('en_a1_1_write_profile', "Mi perfil", {
		covers: ['en11.be', 'en11.have', 'en11.present-affirmative', 'en11.countries', 'en11.adjectives'],
		hook: `Seis frases sobre ti: el perfil que escribirás para un curso, un apartamento compartido o un compañero de idiomas.`,
		intro: `Buscas un compañero de idiomas, un intercambio: una hora de inglés por una hora de español. La página te pide un perfil corto. Escribe seis o siete frases en la aplicación; después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. No traduzcas palabra por palabra del español: usa las frases que has practicado y cambia las palabras. Hay trampas que ya conoces: la edad con to be, el sujeto siempre presente, la -s de he y she.`,
		tips: [
			rule(`Seis frases, seis moldes`, `My name is … . I'm from … . I'm … years old. I live in … . I speak … . I'm looking for … (busco…). Un molde por frase y tu texto está hecho.`, [[`I'm looking for a language partner.`, `Busco un compañero de idiomas.`, `I'm looking for`], [`I speak Spanish and a little English.`, `Hablo español y un poco de inglés.`, `a little English`]], [`«un poco de inglés»:`, `a little English`, `a few English / little an English`, `A little + idioma.`]),
			rule(`Revisa tres cosas`, `Antes de enviar: (1) la edad con to be, (2) el sujeto siempre presente, (3) mayúsculas en países, nacionalidades e idiomas. Un texto breve y claro vale más que uno largo y con errores.`, [[`I'm Mexican and I speak Spanish.`, `Soy mexicana y hablo español.`, `Mexican,Spanish`], [`I'm twenty-eight.`, `Tengo veintiocho años.`, `I'm twenty-eight`]], [`Cuál es correcta:`, `I speak English.`, `I speak english. / I speaks English.`, `Los idiomas llevan mayúscula; con I no hay -s.`], { kind: `warning` }),
			rule(`Seis frases en orden`, `Un perfil sigue un camino fijo: nombre, edad, origen, casa, idiomas, qué buscas. Una frase corta para cada uno y el texto está hecho; si añades algo, que sea una frase con have o con un adjetivo: I have a brother. I'm friendly.`, [[`My name is Tom and I'm twenty-eight.`, `Me llamo Tom y tengo veintiocho años.`, `My name is,I'm twenty-eight`], [`I'm looking for a language exchange.`, `Busco un intercambio de idiomas.`, `I'm looking for`]], [`La frase que da la edad es…`, `I'm thirty.`, `I'm from Cuba. / I live in Lima.`, `La edad lleva to be: I'm … .`], { visual: { kind: `moves`, caption: `El camino del perfil.`, moves: [{ label: `Nombre`, de: [`My name is …`] }, { label: `Edad`, de: [`I'm … years old.`] }, { label: `Origen y casa`, de: [`I'm from … I live in …`] }, { label: `Idiomas`, de: [`I speak …`] }, { label: `Qué busco`, de: [`I'm looking for …`] }] } })
		],
		vocab: `a profile = perfil
a language exchange = intercambio de idiomas
a partner = compañero, pareja
to look for = buscar
a little = un poco de
a city = ciudad
a friend = amigo
to live = vivir
to speak = hablar
friendly = amable
a name = nombre`,
		remember: [`Usa una frase que conoces y cambia una palabra.`, `Idiomas y nacionalidades: mayúscula.`],
		exam: `Rellenar un formulario y escribir un texto corto sobre ti son las dos tareas habituales de una primera prueba de escritura.`
	}, {
		topic: `Escribe tu perfil para una página de intercambio de idiomas: tu nombre, edad, de dónde eres y dónde vives, qué haces, tus idiomas, tu familia y cómo eres. Di que buscas un compañero que hable inglés.`,
		practisePoints: [`nombre con My name is o I'm`, `edad con to be`, `origen con I'm from y casa con I live in`, `idiomas con I speak`, `al menos dos adjetivos`],
		scoringCriteria: [`aparecen al menos seis de los datos`, `cada dato es una frase completa`, `el verbo concuerda con el sujeto (I live, she lives)`, `los adjetivos van delante del sustantivo y no llevan plural`],
		targetVocabulary: [`My name is`, `I'm … years old`, `I'm from`, `I live in`, `I speak`, `a little`, `I'm looking for`],
		priorityErrors: [`have en vez de to be para la edad`, `sujeto omitido`, `mayúsculas en idiomas y países`],
		charMin: 120, charMax: 450
	}),
	write('en_a1_1_write_family', "Mi familia", {
		covers: ['en11.have', 'en11.possessives', 'en11.family', 'en11.adjectives', 'en11.be'],
		hook: `Cinco o seis frases sobre tu familia: quiénes son, cuántos años tienen y cómo son.`,
		intro: `Un compañero de clase te pregunta: «Tell me about your family». Escribe cinco o seis frases en la aplicación; después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. Usa have y has para decir a quién tienes, to be para la edad y la profesión, y my, his, her para decir de quién es cada cosa. Cuidado con dos trampas del español: «su» puede ser his o her, y la edad nunca lleva have.`,
		tips: [
			rule(`Have para la familia, to be para la edad`, `Tienes hermanos con have: I have two brothers. Pero tienen años con to be: They are twenty and twenty-five. Con he y she, has: My sister has a son.`, [[`I have a sister. She is thirty.`, `Tengo una hermana. Tiene treinta años.`, `have,is`], [`My brother has two children.`, `Mi hermano tiene dos hijos.`, `has`]], [`«Mi madre tiene sesenta años»:`, `My mother is sixty.`, `My mother has sixty. / My mother have sixty years.`, `La edad se dice con to be.`], { visual: pairs(`español`, `inglés`, [[`tengo una hermana`, `I have a sister`], [`tiene treinta años`, `she is thirty`], [`tiene dos hijos`, `she has two children`]], `Tener: have o to be.`) }),
			rule(`His o her: mira al dueño`, `En español «su» sirve para todos. En inglés depende del dueño: his si es un hombre, her si es una mujer, their si son varios. No importa lo que se posee.`, [[`My father and his car.`, `Mi padre y su carro.`, `his`], [`My sister and her husband.`, `Mi hermana y su esposo.`, `her`]], [`Ana has a son. ____ name is Leo.`, `His`, `Her / Their`, `El nombre es del hijo, un hombre: his.`], { kind: `warning` }),
			rule(`El adjetivo va delante`, `Para decir cómo es alguien: to be + adjetivo (She is funny) o adjetivo + sustantivo (a funny sister). El adjetivo nunca lleva plural: two tall brothers.`, [[`My mother is very kind.`, `Mi madre es muy amable.`, `kind`], [`I have two tall brothers.`, `Tengo dos hermanos altos.`, `tall brothers`]], [`«dos hermanas simpáticas»:`, `two nice sisters`, `two nices sisters / two sisters nice`, `Adjetivo delante y sin plural.`])
		],
		vocab: `a family = familia
parents = padres
a husband = esposo
a wife = esposa
a son = hijo
a daughter = hija
a grandmother = abuela
a grandfather = abuelo
kind = amable
funny = gracioso
tall = alto
young = joven`,
		remember: [`Familia con have, edad con to be.`, `His si el dueño es un hombre, her si es una mujer.`],
		exam: `Hablar de tu familia es una de las primeras tareas de escritura de un nivel inicial, y una de las primeras conversaciones con cualquier persona nueva.`
	}, {
		topic: `Escribe sobre tu familia: cuántos son, quiénes son, cómo se llaman, cuántos años tienen, qué hacen y cómo son. Termina con la persona de tu familia que más se parece a ti.`,
		practisePoints: [`have y has para la familia`, `to be para la edad y la profesión`, `my, his, her, their`, `'s para decir de quién es`, `al menos dos adjetivos`],
		scoringCriteria: [`aparecen al menos tres personas de la familia`, `cada dato es una frase completa con sujeto`, `la edad va con to be`, `his y her concuerdan con el dueño`],
		targetVocabulary: [`I have`, `She is … years old`, `His name is`, `Her name is`, `My sister's`, `They are`],
		priorityErrors: [`have en vez de to be para la edad`, `his y her confundidos`, `adjetivo en plural o detrás del sustantivo`],
		charMin: 120, charMax: 450
	}),
];

export const deck = {
	id: 'en_a1_1_vocabulary',
	extra: `a job = trabajo, empleo
a store = tienda
a library = biblioteca
a church = iglesia
a bridge = puente
a beach = playa
a mountain = montaña
a forest = bosque
a farm = granja
a train = tren
a plane = avión
a taxi = taxi
a ticket = boleto
a passport = pasaporte
a suitcase = maleta
to read = leer
to write = escribir
to listen = escuchar
to cook = cocinar
to buy = comprar
to sell = vender
to open = abrir
to close = cerrar
to love = amar, encantar
to need = necesitar
to help = ayudar
to ask = preguntar, pedir
usually = normalmente
sometimes = a veces
never = nunca
Monday = lunes
Tuesday = martes
Wednesday = miércoles
Thursday = jueves
Friday = viernes
Saturday = sábado`
};

export const scenes = {
	en_a1_1_listen_hostel: 'a hostel reception desk in the evening with a friendly receptionist holding a telephone, a small brass bell, a rack of room keys on the wall, a young traveler with a backpack leaning on the counter',
	en_a1_1_read_boring: 'a quiet small town street in Oregon with low wooden houses, tall green evergreen trees, a blank green road sign at the edge of town and a visitor taking a photo of it, mountains hazy in the distance',
	en_a1_1_listen_yardsale: 'a sunny front lawn yard sale with folding tables of old books, an old camera and a lamp, a red guitar leaning on a chair, a young woman holding a book and a smiling man behind the table',
	en_a1_1_read_thanksgiving: 'a crowded kitchen with a very big roasted turkey on a table, a grandmother with her hands on her hips looking at a tiny old oven, a grandfather raising a finger with an idea, a teenage girl and two small twin boys watching',
	en_a1_1_read_winchester: 'a large old Victorian mansion with towers and many windows, a small door high on the upper floor with nothing behind it, a tour guide and two visitors on the green lawn, sunny day',
	en_a1_1_listen_routines: 'a city bus stop at dawn with a woman in a baker apron holding a bag of bread and a man with a gym bag over his shoulder talking, the first light in the sky and a bakery window glowing behind them',
	en_a1_1_read_money: 'a wooden table with a spread of US paper bills and coins, a penny, a nickel, a dime and a quarter in a row, a hand pointing at the smallest coin, a coffee cup beside them',
	en_a1_1_listen_diner: 'a classic American roadside diner counter with red vinyl stools, a waitress holding a coffee pot and a notepad, a man sitting with a plate of pancakes and a cup of coffee, a menu and a few dollar bills on the counter',
	en_a1_1_read_canyon: 'a wide red-rock canyon seen from the rim at sunset, layers of orange and red cliffs, a small river far below, two visitors with backpacks taking a photo at the edge',
	en_a1_1_listen_roommates: 'a bright living room of a shared apartment, a young woman with a suitcase at the door, a roommate pointing at a desk under a window, a big red bike in the hallway, a glass of milk on a table',
	en_a1_1_read_pike: 'a busy covered market with a bronze pig statue at the entrance, fishmongers in aprons throwing a big fish across a counter, stalls of flowers and fruit, visitors with shopping bags'
};
