// English A2.2 · Plans and advice. Compact authoring: see lib.mjs and BRIEF.md.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs, words } from './lib.mjs';

const EXAM_READ = `Leer un texto con consejos, normas o datos y contestar sobre lo que dice es una tarea habitual de una prueba de lectura, y lo que haces al leer un cartel, un folleto o un correo.`;
const EXAM_LISTEN = `Entender una conversación con planes, peticiones o consejos y captar el dato que se pide es una tarea típica de comprensión oral, y lo que necesitas en una tienda, un hotel o una llamada.`;

export const module = {
	level: 'A2.2',
	title: 'Plans and advice',
	subtitle: 'Planes, consejos y peticiones',
	canDo: [
		'Hacer predicciones, promesas y planes con will y going to',
		'Dar consejos y hablar de obligaciones con should, must y have to',
		'Pedir cosas y aceptar o rechazar invitaciones con cortesía',
		'Describir personas, hablar de la salud y comprar ropa',
		'Explicar quién, qué y dónde con who, which, that y where, y usar la pasiva',
		'Escribir un correo formal o informal y preguntar con educación'
	],
	themes: ['Planes, promesas y condiciones', 'Consejos, obligaciones y salud', 'Peticiones, invitaciones y compras', 'Personas, cosas y cómo se hacen', 'Correos, falsos amigos y verbos con partícula'],
	exam: ['Hacer planes, dar un consejo y pedir algo con educación, de palabra y por escrito, es lo que se pide en una prueba de nivel elemental alto.'],
	structures: [
		['en22.will', "Will y won't"],
		['en22.will-going-to', "Will o going to"],
		['en22.first-conditional', "Primer condicional: if + presente, will"],
		['en22.should', "Should y shouldn't"],
		['en22.must', 'Must, have to, mustn\'t, don\'t have to'],
		['en22.body-health', "El cuerpo y la salud"],
		['en22.polite-requests', "Peticiones corteses: could, can, would you mind, may"],
		['en22.would', 'Would: I\'d like, I\'d love to, I\'d rather'],
		['en22.clothes', "La ropa y las compras"],
		['en22.describing', "Describir personas: looks like, is like"],
		['en22.relative', "Oraciones de relativo: who, which, that, where"],
		['en22.connectors', "Conectores: although, however, because of, so that, while, as soon as"],
		['en22.indefinite', 'Somebody, anything, nowhere'],
		['en22.passive', "La pasiva: presente y pasado"],
		['en22.indirect-questions', "Preguntas indirectas"],
		['en22.email', "Correos: formales e informales"],
		['en22.verb-patterns', "Verbo + -ing o to"],
		['en22.phrasal-1', 'Phrasal verbs I'],
		['en22.too-enough', "Too y enough"],
		['en22.false-friends', "Falsos amigos"],
		['en22.vocabulary', "Las palabras del nivel"]
	]
};

export const quizzes = [
	fill('en_a2_2_will', "Will y won't", {
		covers: ['en22.will'],
		hook: `En español el futuro cambia la terminación del verbo (iré, lloverá). En inglés no: pones will delante y el verbo queda igual.`,
		intro: `Will sirve para tres cosas: una predicción («mañana lloverá»), una promesa («no lo diré a nadie») y una decisión que tomas en ese momento («espera, te ayudo»). La forma es siempre la misma: will + verbo base, para todas las personas, sin -s y sin to. Al hablar se contrae a 'll (I'll help), y la negativa es won't. Para un hispanohablante la trampa es buscar una terminación en el verbo: el inglés no la tiene, la lleva will.`,
		tips: [
			rule(`Will + verbo base`, `Will es igual para todas las personas: I will, she will, they will. El verbo que sigue va sin -s y sin to. En español el futuro es una sola palabra (iré, comerá); en inglés son dos: will go, will eat.`, [[`It will rain tomorrow.`, `Mañana lloverá.`, `will rain`], [`She will call you tonight.`, `Ella te llamará esta noche.`, `will call`]], [`Mañana te llamaré:`, `I will call you tomorrow.`, `I will to call you tomorrow. / I will calls you tomorrow.`, `Will + verbo base, sin to y sin -s.`], { trap: `No existe «I will to go» ni «she wills go»: después de will, el verbo va tal cual.`, visual: pairs(`español (una palabra)`, `inglés (will + verbo)`, [[`iré`, `I will go`], [`comerá`, `she will eat`], [`viviremos`, `we will live`], [`lloverá`, `it will rain`]], `En inglés el futuro lo marca will, no el final del verbo.`) }),
			rule(`Negativa y contracciones`, `La negativa es will not, y se contrae a won't (no «willn't»). La afirmativa se contrae a 'll: I'll, you'll, she'll, we'll, they'll. En una respuesta corta no se contrae: Yes, I will. No, I won't.`, [[`I'll help you. I won't be late.`, `Te ayudaré. No llegaré tarde.`, `I'll,won't`], [`Will you come? – Yes, I will.`, `¿Vendrás? – Sí.`, `Will you,I will`]], [`No llegaré tarde: I ____ be late.`, `won't`, `don't / willn't`, `La negativa de will es won't.`], { visual: pairs(`forma`, `ejemplo`, [[`afirmativa`, `I will go / I'll go`], [`negativa`, `I will not go / I won't go`], [`pregunta`, `Will you go?`], [`respuesta corta`, `Yes, I will. / No, I won't.`]], `Cuatro formas con una sola palabra clave.`) }),
			rule(`Tres usos de will`, `1) Predicción: It will be sunny. 2) Promesa: I won't tell anyone. 3) Decisión en el momento: «The phone is ringing.» – «I'll get it.» Con las predicciones suele haber I think o I'm sure.`, [[`I think it will be cold.`, `Creo que hará frío.`, `will be`], [`I'll carry your bag.`, `Yo te llevo la bolsa.`, `I'll carry`]], [`Alguien llama a la puerta. Decides en ese momento: «I ____ open it.»`, `'ll`, `'m / 'd`, `Una decisión al instante lleva will: I'll.`]),
			rule(`Preguntas con will`, `Will va delante del sujeto: Will you help me? Will it rain? Se usa para pedir una ayuda y para preguntar por el futuro. La respuesta corta repite will: Yes, he will. / No, he won't.`, [[`Will it rain tomorrow?`, `¿Lloverá mañana?`, `Will it`], [`Will she be at home? – No, she won't.`, `¿Estará en casa? – No.`, `Will she,she won't`]], [`¿Vendrás mañana? ____ you come tomorrow?`, `Will`, `Do / Are`, `La pregunta con will empieza con Will.`])
		],
		remember: [`will + verbo base para todas las personas: sin -s, sin to.`, `Negativa won't, afirmativa 'll; respuesta corta Yes, I will.`],
		vocab: `tomorrow = mañana
tonight = esta noche
next week = la semana próxima
a promise = promesa
to forget = olvidar
to be late = llegar tarde
to carry = llevar, cargar
to answer = contestar
a secret = secreto
sure = seguro`,
		table: { columns: [`afirmativa`, `negativa`, `pregunta`], rows: [[`I will / I'll`, `I won't`, `Will I?`], [`you will / you'll`, `you won't`, `Will you?`], [`he / she / it will`, `he / she / it won't`, `Will he / she / it?`], [`we / they will`, `we / they won't`, `Will we / they?`]] },
		context: [`It's cold, so I think it will snow tomorrow. Don't worry about the kids. I'll pick them up, and I won't forget.`, `Hace frío, así que creo que nevará mañana. No te preocupes por los niños. Yo los recojo y no se me olvidará.`],
		mistakes: [[`I will to call you.`, `I will call you.`, `Después de will el verbo va sin to.`], [`She wills come.`, `She will come.`, `Will nunca lleva -s.`]],
		s: `It's cloudy. I think it ____ rain tonight. | will / 'll | rains, to, is | Está nublado. Creo que lloverá esta noche. | Una predicción lleva will + verbo base.
Don't worry. The test ____ be easy. | will / 'll | wills, is, does | No te preocupes. El examen será fácil. | Una predicción: will + be.
Tom is very tired. He ____ sleep well tonight. | will / 'll | wills, to, does | Tom está muy cansado. Dormirá bien esta noche. | Predicción sobre Tom: will + verbo base.
I promise I ____ be late again. | won't / will not | don't, am not, isn't | Prometo que no volveré a llegar tarde. | Una promesa negativa lleva won't.
I ____ forget your birthday. I promise! | won't / will not | don't, not, amn't | No olvidaré tu cumpleaños. ¡Lo prometo! | Promesa en negativa: I won't forget.
Don't cry. I ____ stay with you. | will / 'll | am, wills, do | No llores. Me quedaré contigo. | Una promesa afirmativa: will + verbo base.
The phone is ringing. – OK, I ____ answer it. | will / 'll | am, wills, answer | Suena el teléfono. – Está bien, yo contesto. | Una decisión al instante: I'll.
We have no milk. – OK, I ____ go to the store. | will / 'll | go, going, am | No tenemos leche. – Está bien, voy yo a la tienda. | Decides en el momento: I'll go.
This box is heavy. – I ____ help you. | will / 'll | am, wills, do | Esta caja pesa. – Te ayudo. | Ofrecer ayuda en el momento: I'll help.
____ you help me with my bag, please? | Will | Are, Do, Does | ¿Me ayudas con mi bolsa, por favor? | Para pedir ayuda: Will you + verbo base.
____ it rain tomorrow? | Will | Is, Are, Did | ¿Lloverá mañana? | Una pregunta sobre el futuro: Will it + verbo.
Will Ana come to the party? – Yes, she ____. | will | 'll, does, is | ¿Vendrá Ana a la fiesta? – Sí. | La respuesta corta no se contrae: Yes, she will.
Will you be at home tonight? – No, I ____. I'll be at work. | won't / will not | don't, am not, isn't | ¿Estarás en casa esta noche? – No. Estaré en el trabajo. | Respuesta corta negativa: No, I won't.
The bus ____ wait for you. Hurry! | won't / will not | don't, not, isn't | El autobús no te esperará. ¡Date prisa! | Una predicción negativa: won't + verbo.
I'm sorry. I ____ do it again. | won't / will not | don't, am not, not | Lo siento. No lo volveré a hacer. | Una promesa negativa: I won't.
Wait here. I ____ be back in five minutes. | will / 'll | am, wills, do | Espera aquí. Vuelvo en cinco minutos. | Una promesa o aviso: I'll be back.
Look at the forecast. Tomorrow it ____ be sunny and warm. | will / 'll | is, does, going | Mira el pronóstico. Mañana hará sol y calor. | Predicción del tiempo: it will be.
It's cold in here. – I ____ close the window. | will / 'll | am, closing, do | Hace frío aquí. – Cierro la ventana. | Decisión al instante: I'll close.
The doctor says you ____ be fine in a week. | will / 'll | wills, are, to | El médico dice que estarás bien en una semana. | Predicción: you will be fine.
Maybe they ____ come to the party. I'm not sure. | will / 'll | are, to, does | Quizá vengan a la fiesta. No estoy seguro. | Con maybe, will + verbo base.`
	}),

	fill('en_a2_2_will_going_to', "Will o going to", {
		covers: ['en22.will-going-to'],
		hook: `«Voy a viajar» y «iré a ayudarte» no se dicen igual en inglés: un plan ya hecho y una decisión del momento llevan formas distintas.`,
		intro: `Going to se usa para un plan que ya tienes decidido antes de hablar («este verano voy a viajar a Chile») y para una predicción que ves venir («mira esas nubes: va a llover»). Will se usa para una decisión que tomas en ese momento («OK, lo llevo yo») y para predicciones sin pruebas. Cuidado con la trampa del español: «voy a comer» es I'm going to eat, con am, is o are delante; «I go to eat» y «I going to eat» están mal.`,
		tips: [
			rule(`Going to: el plan ya hecho`, `Be + going to + verbo base: I'm going to study, she's going to travel, they're going to move. Lo usas cuando la decisión ya estaba tomada antes de hablar: ya compraste el boleto, ya lo planeaste.`, [[`I'm going to visit my aunt in July.`, `Voy a visitar a mi tía en julio.`, `'m going to visit`], [`They're going to buy a house.`, `Van a comprar una casa.`, `going to buy`]], [`Ya tengo el boleto. Mañana ____ travel.`, `I'm going to`, `I'll / I going to`, `Plan ya hecho: be + going to.`], { trap: `«Voy a comer» es I'm going to eat. Nunca «I go to eat» ni «I going to eat»: falta am, is o are.`, visual: pairs(`español`, `inglés`, [[`voy a estudiar`, `I'm going to study`], [`va a viajar`, `she's going to travel`], [`vamos a mudarnos`, `we're going to move`], [`van a venir`, `they're going to come`]], `«Voy a + verbo» = be + going to + verbo.`) }),
			rule(`Will: la decisión del momento`, `Si decides ahora, mientras hablas, usa will. Suele ir con OK, oh, all right o I think: «We have no bread.» – «OK, I'll buy some.» Antes de ese momento no sabías que lo ibas a hacer.`, [[`Oh, no! OK, I'll call a taxi.`, `¡Ay! Está bien, llamo un taxi.`, `I'll call`], [`I think I'll have the soup.`, `Creo que tomaré la sopa.`, `I'll have`]], [`«There's no milk.» – «OK, I ____ buy some.»`, `'ll`, `'m going to / go to`, `Decides en ese momento: will.`], { visual: pairs(`situación`, `forma`, [[`ya lo había decidido`, `going to`], [`lo decido ahora`, `will`], [`veo las pruebas`, `going to`], [`pienso que pasará`, `will`]], `¿Cuándo decidiste? Esa es la pregunta.`) }),
			rule(`Predicciones: con pruebas o sin ellas`, `Si ves la prueba ahora (nubes negras, un niño sobre una silla), usa going to: It's going to rain. Si es una opinión o una creencia, will: I think it will be a good year.`, [[`Look! The baby is going to fall!`, `¡Mira! ¡El bebé se va a caer!`, `going to fall`], [`I think she will win.`, `Creo que ganará.`, `will win`]], [`Look at those clouds! It ____ rain.`, `is going to`, `will to / goes to`, `Con una prueba delante: is going to.`]),
			rule(`Preguntas y negativas`, `Going to: Are you going to come? I'm not going to come. Con will: Will you come? I won't come. En una pregunta sobre un plan es más natural going to: What are you going to do?`, [[`What are you going to do tonight?`, `¿Qué vas a hacer esta noche?`, `going to do`], [`I'm not going to cook.`, `No voy a cocinar.`, `'m not going to`]], [`«No voy a ir»:`, `I'm not going to go.`, `I don't going to go. / I no going to go.`, `La negación va en be: I'm not going to.`])
		],
		remember: [`Plan hecho o prueba delante: be + going to. Decisión ahora: will.`, `«Voy a + verbo» siempre lleva am, is o are.`],
		vocab: `a plan = plan
a ticket = boleto, pasaje
to visit = visitar
to move = mudarse
to buy = comprar
to travel = viajar
a taxi = taxi
the soup = la sopa
to fall = caerse
a cloud = nube`,
		table: { columns: [`cuándo`, `forma`, `ejemplo`], rows: [[`plan ya hecho`, `be going to`, `I'm going to study.`], [`decisión ahora`, `will`, `OK, I'll help.`], [`prueba delante`, `be going to`, `It's going to rain.`], [`opinión`, `will`, `I think it will be fun.`]] },
		context: [`I'm going to move to Denver in May. I already have an apartment. – Oh, you need a truck? OK, I'll ask my brother.`, `Voy a mudarme a Denver en mayo. Ya tengo apartamento. – ¿Necesitas un camión? Vale, se lo pregunto a mi hermano.`],
		mistakes: [[`I go to study tonight.`, `I'm going to study tonight.`, `El plan lleva be + going to; falta el verbo be.`], [`We going to move.`, `We're going to move.`, `Going to siempre lleva am, is o are delante.`]],
		s: `Last week I decided to learn the guitar. Now I ____ take lessons. | am going to / 'm going to | will, go to, am go to | La semana pasada decidí aprender guitarra. Ahora voy a tomar clases. | Decidiste antes de hablar: plan = be going to.
I have already booked the tickets. We ____ fly to Boston on Friday. | are going to / 're going to | will, go to, going to | Ya reservé los boletos. Vamos a volar a Boston el viernes. | Boletos ya reservados: plan, are going to.
Look at the sky! It ____ snow. | is going to / 's going to | will to, goes to, is go to | ¡Mira el cielo! Va a nevar. | Hay una prueba delante: is going to.
Careful! You ____ spill your coffee! | are going to / 're going to | will to, go to, going to | ¡Cuidado! ¡Vas a derramar el café! | Ves que va a pasar: are going to.
I ____ study tonight. I have an exam tomorrow. | am going to / 'm going to | go to, am go to, going to | Voy a estudiar esta noche. Mañana tengo un examen. | El plan se dice con be + going to, no con go to.
Sam bought a lot of paint yesterday. He ____ paint his room. | is going to / 's going to | will, go to, is go to | Sam compró mucha pintura ayer. Va a pintar su cuarto. | Compró la pintura ya: plan, is going to.
The phone is ringing. – OK, I ____ get it. | will / 'll | am going, go to, going to | Suena el teléfono. – Está bien, voy yo. | Decisión en el momento: I'll.
We have no bread. – Oh, ____ buy some on my way home. | I'll | I go to, I'm go to, I going to | No tenemos pan. – Ay, compro algo de camino a casa. | Lo decides ahora: I'll.
I think she ____ win the game. She's very good. | will / 'll | goes to, is go to, going to | Creo que ganará el partido. Es muy buena. | Una opinión sobre el futuro: will.
My sister is going to have a baby in June. – When ____ she going to tell the family? | is | does, will, are | Mi hermana va a tener un bebé en junio. – ¿Cuándo se lo va a decir a la familia? | La pregunta con going to lleva be: is she going to?
What ____ you going to do this weekend? | are | do, will, go | ¿Qué vas a hacer este fin de semana? | Con going to, se pregunta con are you going to?
I'm sorry, I'm not ____ to help you. I have no time. | going | go, will, am | Lo siento, no voy a ayudarte. No tengo tiempo. | La negativa lleva: be + not + going to.
Mom is in the kitchen. She ____ cook dinner. (the vegetables are on the counter) | is going to / 's going to | will to, go to, is go to | Mamá está en la cocina. Va a preparar la cena. | Hay pruebas delante: is going to.
It's cold in here. – Is it? I ____ close the window. | will / 'll | am going to, go to, going to | Hace frío aquí. – ¿Sí? Cierro la ventana. | Decides al instante: will.
Ana and Ben are in love. They ____ get married in June. (the date is fixed) | are going to / 're going to | will to, go to, are go to | Ana y Ben están enamorados. Se van a casar en junio. | Fecha ya fijada: plan, are going to.
Don't worry! I ____ help you. | will / 'll | am going, go to, going to | ¡No te preocupes! Yo te ayudo. | Ofreces ayuda en el momento: will.
They have the money. They ____ buy a new car next month. | are going to / 're going to | will to, go to, are go to | Tienen el dinero. Van a comprar un carro nuevo el mes que viene. | Un plan ya pensado: are going to.
I can't decide... OK, I think I ____ have the pasta. | will / 'll | am going, go to, going to | No me decido... Bueno, creo que tomaré la pasta. | Decides mientras hablas: I'll.
We ____ move to a new apartment in August. We signed the lease. | are going to / 're going to | will to, go to, going to | Nos mudaremos a un apartamento nuevo en agosto. Firmamos el contrato. | Contrato firmado = plan: are going to.`
	}),

	listen('en_a2_2_listen_move', 'Moving day', {
		covers: ['en22.will', 'en22.will-going-to'],
		hook: `Sam se muda el sábado y tiene cien cajas. Su amiga Lena promete ayudar, pero el sofá tiene un problema.`,
		intro: `Dos amigos organizan una mudanza y una fiesta. Oyes planes ya hechos (I'm going to pick up the truck), promesas (I'll bring coffee) y decisiones sobre la marcha. Escucha una vez para entender la historia: quién ayuda y qué problema hay. Escucha otra vez para cazar los datos: horas, quién lleva qué y qué día es cada cosa. No hace falta entender cada palabra; los números y los nombres de las cosas bastan.`,
		tips: [
			rule(`Plan o promesa: oye la forma`, `Cuando oyes I'm going to o we're going to, es un plan ya hecho. Cuando oyes I'll o he will, alguien promete o decide en ese momento. Apunta el verbo que sigue: pick up, bring, carry.`, [[`I'm going to pick up the truck.`, `Voy a recoger el camión.`, `going to pick up`], [`I'll bring coffee.`, `Yo traigo café.`, `I'll bring`]], [`«I'll bring coffee» es…`, `una promesa u oferta`, `un plan antiguo / una pregunta`, `I'll + verbo ofrece algo en el momento.`]),
			rule(`Horas y días`, `Las horas llegan con at: at nine, at eight-thirty, at ten. Los días, con on: on Saturday, on Monday, on Sunday. Apunta la hora y el día de cada cosa y no los confundas.`, [[`He's going to come at ten.`, `Vendrá a las diez.`, `at ten`], [`The company will come on Monday.`, `La compañía vendrá el lunes.`, `on Monday`]], [`«at nine» es…`, `una hora`, `un día / un lugar`, `At + número = hora.`], { visual: { kind: `moves`, caption: `El plan de Sam, en orden.`, moves: [{ label: `Saturday, 8:30`, de: [`Pick up the truck`] }, { label: `Saturday, 9:00`, de: [`Start the move`] }, { label: `Saturday, 10:00`, de: [`Dan comes`] }, { label: `Monday`, de: [`The cable company comes`] }] } }),
			rule(`Mini-respuestas`, `Will you come? – Of course I will. Will it fit? – No, it won't. Escucha la respuesta corta: repite will y dice sí o no. Of course I will = «claro que sí».`, [[`Will you come? – Of course I will!`, `¿Vendrás? – ¡Claro que sí!`, `I will`], [`It won't fit.`, `No cabrá.`, `won't fit`]], [`«Of course I will» significa…`, `claro que sí`, `claro que no / quizá`, `Of course = claro; I will = lo haré.`])
		],
		vocab: `a move = mudanza
a truck = camión
a box = caja
heavy = pesado
the stairs = escaleras
a window = ventana
to fit = caber
a housewarming party = fiesta de inauguración
a brother = hermano
strong = fuerte`,
		remember: [`I'm going to… = plan; I'll… = oferta o decisión.`, `at + hora; on + día.`],
		exam: EXAM_LISTEN,
		speakers: { Lena: 'female', Sam: 'male' },
		passageTitle: 'Moving day',
		text: `Lena: Hi, Sam! Are you ready for the big move?
Sam: Not really. I'm moving on Saturday and I still have a hundred boxes!
Lena: Don't worry. I'll help you. What time are you going to start?
Sam: At nine. I'm going to pick up the truck at eight-thirty. I already paid for it.
Lena: Great. I'll bring my car too, and I'll bring coffee for everybody.
Sam: Thanks! My brother Dan is going to come at ten. He's very strong, so he will carry the heavy boxes.
Lena: And the sofa? I think it won't go through the door of your old apartment.
Sam: Dan says it will go through the window.
Lena: The window? That's a bad idea. You live on the third floor!
Sam: You're right. OK, we're going to use the stairs and we'll push very hard.
Lena: Where are you going to put the TV?
Sam: In the living room, in front of the window. But there's no cable yet. The company will come on Monday.
Lena: So no movies on Saturday night.
Sam: No. But we're going to have a housewarming party next Sunday. Will you come?
Lena: Of course I will! I'll bring a cake.
Sam: Perfect. I'll make the pizza. I'm sure it will be a great party.
Lena: See you on Saturday at nine. I won't be late, I promise!`,
		tr: `Lena: ¡Hola, Sam! ¿Estás listo para la gran mudanza?
Sam: La verdad es que no. Me mudo el sábado y todavía tengo cien cajas.
Lena: No te preocupes. Yo te ayudo. ¿A qué hora vas a empezar?
Sam: A las nueve. Voy a recoger el camión a las ocho y media. Ya lo pagué.
Lena: Genial. Yo también llevo mi carro, y llevo café para todos.
Sam: ¡Gracias! Mi hermano Dan va a venir a las diez. Es muy fuerte, así que él cargará las cajas pesadas.
Lena: ¿Y el sofá? Creo que no pasará por la puerta de tu apartamento viejo.
Sam: Dan dice que pasará por la ventana.
Lena: ¿Por la ventana? Es una mala idea. ¡Vives en el tercer piso!
Sam: Tienes razón. Bueno, vamos a usar las escaleras y empujaremos muy fuerte.
Lena: ¿Dónde vas a poner el televisor?
Sam: En la sala, delante de la ventana. Pero todavía no hay cable. La compañía vendrá el lunes.
Lena: O sea que no habrá películas el sábado por la noche.
Sam: No. Pero vamos a hacer una fiesta de inauguración el próximo domingo. ¿Vendrás?
Lena: ¡Claro que sí! Llevaré un pastel.
Sam: Perfecto. Yo haré la pizza. Seguro que será una gran fiesta.
Lena: Nos vemos el sábado a las nueve. No llegaré tarde, ¡lo prometo!`,
		q: `When is Sam moving? | on Sunday | *on Saturday | on Monday || «I'm moving on Saturday.» || ¿Cuándo se muda Sam?
How many boxes does Sam still have? | *a hundred | ten | a thousand || «I still have a hundred boxes!» || ¿Cuántas cajas le quedan a Sam?
What time is Sam going to pick up the truck? | at nine | at ten | *at eight-thirty || «I'm going to pick up the truck at eight-thirty.» || ¿A qué hora va a recoger Sam el camión?
Who will bring coffee? | Sam | *Lena | Dan || Lena dice «I'll bring coffee for everybody». || ¿Quién llevará café?
Who is Dan? | *Sam's brother | Sam's neighbor | Lena's brother || «My brother Dan is going to come at ten.» || ¿Quién es Dan?
Why will Dan carry the heavy boxes? | He has a truck. | He is the oldest. | *He is very strong. || «He's very strong, so he will carry the heavy boxes.» || ¿Por qué cargará Dan las cajas pesadas?
What is the problem with the sofa? | It is too old. | *It won't go through the door. | It is dirty. || Lena dice «I think it won't go through the door». || ¿Cuál es el problema del sofá?
Dan's idea is to take the sofa… | *through the window | up the stairs | to the garage || «Dan says it will go through the window.» || La idea de Dan es llevar el sofá…
Why is that a bad idea? | The window is small. | It is raining. | *They live on the third floor. || «You live on the third floor!» || ¿Por qué es una mala idea?
Where is the TV going to go? | in the bedroom | *in the living room | in the kitchen || «In the living room, in front of the window.» || ¿Dónde irá el televisor?
When will the cable company come? | *on Monday | on Saturday | on Sunday || «The company will come on Monday.» || ¿Cuándo vendrá la compañía de cable?
What are they going to have next Sunday? | a movie night | a trip | *a housewarming party || «We're going to have a housewarming party.» || ¿Qué van a hacer el próximo domingo?
What will Lena bring to the party? | pizza | *a cake | music || «I'll bring a cake.» || ¿Qué llevará Lena a la fiesta?
What does Lena promise at the end? | *not to be late | to bring coffee | to make pizza || «I won't be late, I promise!» || ¿Qué promete Lena al final?`
	}),

	fill('en_a2_2_first_conditional', 'If it rains, we will stay home', {
		covers: ['en22.first-conditional'],
		hook: `Si llueve, nos quedamos en casa: en inglés el «si» lleva presente y la consecuencia lleva will. Nunca will después de if.`,
		intro: `El primer condicional habla de algo que puede pasar: «Si llueve, nos quedaremos en casa». Tiene dos partes. La parte del if va en presente simple (If it rains), y la consecuencia lleva will (we will stay). El error típico de los hispanohablantes es poner will también en la parte del if, porque en español el futuro parece pedir futuro, y en inglés suena mal. Las dos partes se pueden invertir: We will stay home if it rains. Con la coma delante solo cuando if va primero.`,
		tips: [
			rule(`If + presente, will + verbo`, `If va con presente simple: If it rains, if you study, if she comes. La otra parte lleva will + verbo base: we will stay, you will pass. Nunca will en la parte del if: «If it will rain» está mal.`, [[`If it rains, we will stay home.`, `Si llueve, nos quedaremos en casa.`, `rains,will stay`], [`If you study, you will pass.`, `Si estudias, aprobarás.`, `study,will pass`]], [`Si llueve, nos quedaremos en casa: If it ____, we will stay home.`, `rains`, `will rain / rain`, `Después de if va el presente simple: rains.`], { trap: `«If it will rain» es el error más común: en la parte del if va presente (If it rains).`, visual: { kind: `bracket`, columns: [`if + presente`, `will + verbo`], hot: [0], caption: `El presente va con if; will va en la consecuencia.`, rows: [{ cells: [`If it rains,`, `we will stay home.`], en: `Si llueve, nos quedaremos en casa.` }, { cells: [`If you hurry,`, `you will catch the bus.`], en: `Si te das prisa, alcanzarás el autobús.` }, { cells: [`If she calls,`, `I will tell you.`], en: `Si ella llama, te lo diré.` }] } }),
			rule(`Las dos partes se pueden invertir`, `Puedes empezar por la consecuencia: We will stay home if it rains. Si empiezas por if, pones una coma; si empiezas por la consecuencia, no hay coma. El sentido es el mismo.`, [[`If I have time, I'll call you.`, `Si tengo tiempo, te llamo.`, `If I have time`], [`I'll call you if I have time.`, `Te llamo si tengo tiempo.`, `if I have time`]], [`I'll call you ____ I have time.`, `if`, `when will / if will`, `If + presente, incluso al final de la frase.`]),
			rule(`Con otras formas: negativa y unless`, `En la parte del if puedes usar la negativa: If you don't hurry, you'll be late. Unless significa «a menos que» y ya es negativa: Unless you hurry, you'll be late. No pongas una segunda negación.`, [[`If you don't hurry, you'll miss the train.`, `Si no te das prisa, perderás el tren.`, `don't hurry`], [`Unless you hurry, you'll miss the train.`, `A menos que te des prisa, perderás el tren.`, `Unless`]], [`____ you hurry, you'll miss the train. (a menos que)`, `Unless`, `If not / Not if`, `Unless = if not: «a menos que».`]),
			rule(`If, when y las preguntas`, `If es «si» (quizá pase); when es «cuando» (seguro que pasa). Pregunta: What will you do if it rains? Respuesta corta: I'll stay home. Cuidado: tampoco después de when va will: When I arrive, I'll call.`, [[`What will you do if it snows?`, `¿Qué harás si nieva?`, `will you do,snows`], [`When I get home, I'll call you.`, `Cuando llegue a casa, te llamaré.`, `When I get home`]], [`When I ____ home, I'll call you.`, `get`, `will get / getting`, `Después de when va presente, como después de if.`], { visual: pairs(`palabra`, `significa`, [[`if`, `si: quizá pase`], [`when`, `cuando: pasará seguro`], [`unless`, `a menos que (= if not)`], [`as soon as`, `en cuanto`]], `Las cuatro llevan presente en su parte.`) })
		],
		remember: [`If + presente simple, will + verbo base: If it rains, we will stay home.`, `Nunca will después de if, when o unless.`],
		vocab: `to pass = aprobar
to miss = perder
to catch = alcanzar
to hurry = darse prisa
a test = examen
the weather = el tiempo
a umbrella = paraguas
to stay = quedarse
if = si
unless = a menos que`,
		table: { columns: [`parte if`, `consecuencia`], rows: [[`If it rains,`, `we will stay home.`], [`If you study,`, `you will pass.`], [`If I have time,`, `I will call you.`], [`If he doesn't hurry,`, `he will be late.`]] },
		context: [`If the weather is good tomorrow, we'll go to the beach. If it rains, we'll stay home and watch a movie.`, `Si el tiempo es bueno mañana, iremos a la playa. Si llueve, nos quedaremos en casa y veremos una película.`],
		mistakes: [[`If it will rain, we will stay.`, `If it rains, we will stay.`, `En la parte del if va el presente, no will.`], [`If you will study, you will pass.`, `If you study, you will pass.`, `Después de if: presente simple.`]],
		s: `If it ____ tomorrow, we will stay home. | rains | will rain, rained, is going | Si llueve mañana, nos quedaremos en casa. | La parte del if va en presente simple: rains.
If you ____ hard, you will pass the test. | study | will study, studied, are going | Si estudias mucho, aprobarás el examen. | Parte del if: presente, study.
If she ____ me, I will tell her. | calls | will call, called, calling | Si ella me llama, se lo diré. | She + presente: calls.
If we ____ now, we will catch the bus. | leave | will leave, left, leaving | Si salimos ahora, alcanzaremos el autobús. | Con if va el presente: leave.
If Tom ____ the bus, he will be late. | misses | will miss, missed, missing | Si Tom pierde el autobús, llegará tarde. | Tom = he, así que misses con -s.
I'll call you if I ____ time. | have | will have, had, am having | Te llamo si tengo tiempo. | If + presente, incluso al final de la frase.
We will stay home if it ____ cold. | is | will be, was, be | Nos quedaremos en casa si hace frío. | If it + presente: is.
If you ____ the door, the cat will go out. | open | will open, opened, opening | Si abres la puerta, el gato saldrá. | If + presente: open.
If he ____ his homework, he will not play. | doesn't do | won't do, didn't do, not does | Si no hace la tarea, no jugará. | La negativa en presente: doesn't do.
If it rains, I ____ my umbrella. | will take / 'll take | take, took, am take | Si llueve, llevaré mi paraguas. | La consecuencia lleva will + verbo.
If you hurry, you ____ the train. | will catch / 'll catch | catch, caught, are catching | Si te das prisa, alcanzarás el tren. | La consecuencia lleva will + verbo.
If I see Ana, I ____ her about the party. | will tell / 'll tell | tell, told, am telling | Si veo a Ana, le hablaré de la fiesta. | La consecuencia lleva will + verbo.
If you don't eat, you ____ hungry later. | will be / 'll be | are, were, be | Si no comes, tendrás hambre después. | La consecuencia lleva will + be.
If they win, they ____ very happy. | will be / 'll be | are, were, be | Si ganan, estarán muy contentos. | La consecuencia lleva will + be.
____ you hurry, you will miss the bus. (a menos que) | Unless | If not, Not, Whether | A menos que te des prisa, perderás el autobús. | Unless = a menos que, con presente.
What ____ you do if it snows? | will | do, did, are | ¿Qué harás si nieva? | La pregunta de la consecuencia lleva will.
When I ____ home, I will call you. | get | will get, got, getting | Cuando llegue a casa, te llamaré. | Después de when va el presente.
If you ____ me, I will help you. | ask | will ask, asked, asking | Si me lo pides, te ayudaré. | If + presente: ask.
We will not go if it ____. | rains | will rain, rained, rain | No iremos si llueve. | If it + presente: rains.
If we ____ early, we will get a good seat. | arrive | will arrive, arrived, arriving | Si llegamos temprano, conseguiremos un buen asiento. | If we + presente: arrive.`
	}),

	read('en_a2_2_read_geyser', 'The geyser that is almost always on time', {
		covers: ['en22.will', 'en22.will-going-to', 'en22.first-conditional'],
		hook: `Un géiser de Wyoming «promete» cuándo va a lanzar agua, y los guardas aciertan casi siempre. Pero hay normas: si te sales del camino, corres peligro.`,
		intro: `Old Faithful es un géiser del Parque Nacional de Yellowstone, en Estados Unidos, famoso porque casi nunca llega tarde. Los guardas predicen la hora de la próxima erupción y la escriben en un cartel. El texto usa predicciones con will y condicionales con if, justo lo que acabas de ver. Léelo una vez para entender de qué va y otra para responder. Si una palabra te falla, busca el sentido en el resto de la frase.`,
		tips: [
			rule(`Predicciones con will`, `El texto dice qué pasará: The next eruption will be at 3:15. Cuando veas will + verbo, es una predicción o una promesa; busca la hora o el hecho que sigue.`, [[`The next eruption will be at 3:15.`, `La próxima erupción será a las 3:15.`, `will be`], [`The water will go up very high.`, `El agua subirá muy alto.`, `will go up`]], [`«It will erupt soon» significa…`, `entrará en erupción pronto`, `ya entró en erupción / nunca erupciona`, `Will + verbo predice el futuro.`]),
			rule(`If en el texto`, `Las frases con if dicen una condición y su consecuencia: If you leave the path, you will be in danger. Busca la parte con if (presente) y la parte con will.`, [[`If you leave the path, you will be in danger.`, `Si te sales del camino, estarás en peligro.`, `If you leave,will be`], [`If the last eruption was long, the next wait will be longer.`, `Si la última erupción fue larga, la espera será más larga.`, `will be`]], [`«If you leave the path…» habla de…`, `lo que pasa si te sales del camino`, `lo que pasó ayer / un camino nuevo`, `If + presente señala una condición posible.`], { visual: { kind: `bracket`, columns: [`si…`, `entonces…`], hot: [0], caption: `Condición y consecuencia en el texto.`, rows: [{ cells: [`If you leave the path,`, `the ground will break.`], en: `Si dejas el camino, el suelo se romperá.` }, { cells: [`If a bison is close,`, `you will keep away.`], en: `Si hay un bisonte cerca, te alejarás.` }] } }),
			rule(`Medidas en Estados Unidos`, `En el texto las distancias van en yardas y las alturas en pies (feet), como en el uso diario de Estados Unidos. Una yarda son unos 0,9 metros; un pie, unos 0,3 metros. El texto da entre paréntesis los metros.`, [[`twenty-five yards (23 meters)`, `veinticinco yardas (23 metros)`, `yards`], [`one hundred feet (30 meters)`, `cien pies (30 metros)`, `feet`]], [`Un pie (foot) son aproximadamente…`, `30 centímetros`, `3 metros / 3 centímetros`, `Un pie son unos 30 cm.`])
		],
		vocab: `a geyser = géiser
an eruption = erupción
a ranger = guarda del parque
a boardwalk = pasarela de madera
steam = vapor
a sign = cartel
a bison = bisonte
dangerous = peligroso
to predict = predecir
to last = durar`,
		remember: [`will + verbo = predicción; if + presente = condición.`, `Distancias en yardas, alturas en pies.`],
		exam: EXAM_READ,
		passageTitle: 'The geyser that is almost always on time',
		text: `Old Faithful is a famous geyser in Yellowstone National Park, in Wyoming. A geyser is a hole in the ground that shoots hot water and steam into the air. Old Faithful is special because it is almost always on time. It erupts about every ninety minutes, and each eruption lasts a few minutes. The water goes up more than one hundred feet, or thirty meters.

The rangers at the visitor center predict the next eruption and write the time on a sign: "Next eruption: 3:15 p.m., plus or minus ten minutes." The prediction is usually right. If the last eruption was long, the next wait will be a little longer. If it was short, the next eruption will come sooner. So if you visit Yellowstone, you will probably see Old Faithful on the first day. You don't need a plan. You just need a bench and a little patience.

The park has some important rules. The ground around the geysers is thin, and the water under it is very hot. If you leave the boardwalk, you will be in danger. Visitors also have to stay far from the animals. If a bison or an elk is near the path, you have to keep twenty-five yards, or twenty-three meters, away. For bears and wolves, the distance is one hundred yards, or ninety-one meters.

I think you will agree: this is a place where nature has the schedule, and visitors only wait for the show.`,
		tr: `Old Faithful es un famoso géiser del Parque Nacional de Yellowstone, en Wyoming. Un géiser es un agujero en el suelo que lanza agua caliente y vapor al aire. Old Faithful es especial porque casi siempre llega a tiempo. Entra en erupción más o menos cada noventa minutos, y cada erupción dura unos minutos. El agua sube a más de cien pies, o treinta metros.

Los guardas del centro de visitantes predicen la próxima erupción y escriben la hora en un cartel: «Próxima erupción: 3:15 p. m., más o menos diez minutos». La predicción suele ser correcta. Si la última erupción fue larga, la espera será un poco más larga. Si fue corta, la próxima erupción llegará antes. Así que si visitas Yellowstone, probablemente verás a Old Faithful el primer día. No necesitas un plan. Solo necesitas un banco y un poco de paciencia.

El parque tiene algunas normas importantes. El suelo alrededor de los géiseres es fino, y el agua de debajo está muy caliente. Si te sales de la pasarela, estarás en peligro. Los visitantes también tienen que mantenerse lejos de los animales. Si un bisonte o un alce está cerca del camino, tienes que mantenerte a veinticinco yardas, o veintitrés metros. Para los osos y los lobos, la distancia es de cien yardas, o noventa y un metros.

Creo que estarás de acuerdo: es un lugar donde la naturaleza manda en el horario y los visitantes solo esperan el espectáculo.`,
		q: `Where is Old Faithful? | in Texas | in Alaska | *in Wyoming || «…in Yellowstone National Park, in Wyoming.» || ¿Dónde está Old Faithful?
What is a geyser? | a kind of bird | *a hole that shoots hot water | a high mountain || «A geyser is a hole in the ground that shoots hot water and steam.» || ¿Qué es un géiser?
Why is Old Faithful special? | *It is almost always on time. | It is very big. | It is very cold. || «Old Faithful is special because it is almost always on time.» || ¿Por qué es especial Old Faithful?
How often does it erupt? | every nine minutes | once a day | *about every ninety minutes || «It erupts about every ninety minutes.» || ¿Cada cuánto entra en erupción?
How high does the water go? | about ten feet | *more than one hundred feet | about a thousand feet || «The water goes up more than one hundred feet.» || ¿Hasta qué altura sube el agua?
Who predicts the next eruption? | *the rangers | the visitors | the animals || «The rangers at the visitor center predict the next eruption.» || ¿Quién predice la próxima erupción?
Where do the rangers write the time? | on a map | on the bench | *on a sign || «…write the time on a sign.» || ¿Dónde escriben la hora los guardas?
If the last eruption was long, the next wait will be… | much shorter | *a little longer | the same || «If the last eruption was long, the next wait will be a little longer.» || Si la última erupción fue larga, la próxima espera será…
What do visitors need to see Old Faithful? | *a bench and patience | a ticket | a guide || «You just need a bench and a little patience.» || ¿Qué necesitan los visitantes para ver Old Faithful?
Why is the ground near the geysers dangerous? | It is wet. | It is very high. | *It is thin and the water is hot. || «The ground around the geysers is thin, and the water under it is very hot.» || ¿Por qué es peligroso el suelo cerca de los géiseres?
What happens if you leave the boardwalk? | You will see more. | *You will be in danger. | You will get a prize. || «If you leave the boardwalk, you will be in danger.» || ¿Qué pasa si te sales de la pasarela?
How far from a bison do you have to stay? | *twenty-five yards | ten yards | one hundred yards || «…you have to keep twenty-five yards…away.» || ¿A qué distancia de un bisonte tienes que quedarte?
Which animals need a distance of one hundred yards? | elk and bison | birds and fish | *bears and wolves || «For bears and wolves, the distance is one hundred yards.» || ¿Qué animales necesitan una distancia de cien yardas?
In the text, «patience» means… | prisa | *paciencia | dinero || «You just need a bench and a little patience.» || En el texto, «patience» significa…`
	}),

	fill('en_a2_2_should', "Should y shouldn't: consejos", {
		covers: ['en22.should'],
		hook: `Para dar un consejo, «deberías» se dice should: un verbo que no cambia nunca y que no lleva to.`,
		intro: `Should significa «deberías» o «debería»: es un consejo, no una orden. Se usa igual con todas las personas (I should, she should) y va seguido del verbo base, sin to y sin -s. La negativa es shouldn't (should not). Para pedir un consejo: What should I do? Should I call him? Para darlo, I think you should… o You should… Un hispanohablante suele añadir to por analogía con «tener que», y eso es el error: you should to go está mal.`,
		tips: [
			rule(`Should + verbo base`, `Should no cambia: I should, she should, they should. Después va el verbo sin to y sin -s: You should rest, she should call. Es un consejo suave, no una obligación.`, [[`You should drink more water.`, `Deberías beber más agua.`, `should drink`], [`She should call her mother.`, `Ella debería llamar a su madre.`, `should call`]], [`Deberías descansar: You ____ rest.`, `should`, `should to / shoulds`, `Should va sin to y sin -s.`], { trap: `«You should to go» y «she shoulds go» están mal: should + verbo base, siempre.`, visual: pairs(`español`, `inglés`, [[`deberías descansar`, `you should rest`], [`debería llamar`, `she should call`], [`no deberías fumar`, `you shouldn't smoke`], [`¿qué debo hacer?`, `what should I do?`]], `Un solo should para todas las personas.`) }),
			rule(`Shouldn't y las preguntas`, `La negativa es shouldn't: You shouldn't eat so fast. La pregunta pone should delante: Should I wear a jacket? What should we do? La respuesta corta: Yes, you should. / No, you shouldn't.`, [[`You shouldn't eat so much sugar.`, `No deberías comer tanto azúcar.`, `shouldn't eat`], [`Should I call him? – Yes, you should.`, `¿Debería llamarlo? – Sí.`, `Should I,you should`]], [`¿Qué debo hacer? What ____ I do?`, `should`, `do / shall to`, `La pregunta empieza con what + should.`]),
			rule(`Dar el consejo`, `Las fórmulas más comunes: I think you should…, You should…, Why don't you…? (¿por qué no…?). Para ser suave, añade I think. Para ser fuerte, di You really should….`, [[`I think you should see a doctor.`, `Creo que deberías ver a un médico.`, `I think you should`], [`Why don't you take a break?`, `¿Por qué no descansas un rato?`, `Why don't you`]], [`Para suavizar un consejo: «I ____ you should rest.»`, `think`, `thinks / am think`, `I think you should… suaviza el consejo.`], { visual: pairs(`fuerza`, `frase`, [[`suave`, `I think you should…`], [`normal`, `You should…`], [`fuerte`, `You really should…`], [`sugerencia`, `Why don't you…?`]], `Cuatro formas de aconsejar.`) }),
			rule(`Should no es lo mismo que must`, `Should es una opinión: «sería bueno». Must y have to son una obligación (los verás en el próximo ejercicio). Con should tú decides si haces caso; con la ley, no. Compara: You should sleep more. / You must wear a seat belt.`, [[`You should sleep more.`, `Deberías dormir más.`, `should sleep`], [`We should leave early.`, `Deberíamos salir temprano.`, `should leave`]], [`Consejo, no obligación: You ____ sleep more.`, `should`, `must to / are`, `Should es el consejo.`])
		],
		remember: [`should + verbo base: sin to, sin -s, igual con todas las personas.`, `shouldn't = no deberías; What should I do? pide un consejo.`],
		vocab: `advice = consejo (nunca «an advice»)
to rest = descansar
a break = descanso, pausa
sugar = azúcar
to sleep = dormir
to wear = llevar puesto
a jacket = chaqueta
a cold = resfriado
a fever = fiebre
to exercise = hacer ejercicio`,
		table: { columns: [`afirmativa`, `negativa`, `pregunta`], rows: [[`I should rest`, `I shouldn't rest`, `Should I rest?`], [`she should go`, `she shouldn't go`, `Should she go?`], [`we should wait`, `we shouldn't wait`, `Should we wait?`], [`they should call`, `they shouldn't call`, `Should they call?`]] },
		context: [`You look tired. I think you should go to bed early tonight. And you shouldn't drink coffee after dinner.`, `Te ves cansado. Creo que deberías acostarte temprano esta noche. Y no deberías tomar café después de la cena.`],
		mistakes: [[`You should to rest.`, `You should rest.`, `Después de should va el verbo sin to.`], [`He shoulds see a doctor.`, `He should see a doctor.`, `Should no lleva -s en ninguna persona.`]],
		s: `You look tired. You ____ rest. | should | shoulds, should to, are | Te ves cansado. Deberías descansar. | Un consejo: should + verbo base.
You have a fever. You ____ go to work. | shouldn't / should not | should, don't, not | Tienes fiebre. No deberías ir al trabajo. | Con fiebre, el consejo es negativo: shouldn't.
Tom, you ____ drink more water. | should | shoulds, must to, are | Tom, deberías beber más agua. | Un consejo: should + verbo.
She ____ call her mother. She's worried. | should | shoulds, should to, is | Ella debería llamar a su madre. Está preocupada. | Un consejo: should sin -s ni to.
It's cold outside. You ____ wear a jacket. | should | shoulds, should to, are | Hace frío afuera. Deberías ponerte una chaqueta. | Consejo: should + verbo base.
That's a lot of sugar. You ____ eat so much. | shouldn't / should not | should, don't, aren't | Es mucho azúcar. No deberías comer tanto. | Un consejo en negativo: shouldn't + verbo.
We ____ leave now. The movie starts at eight. | should | shoulds, should to, are | Deberíamos salir ya. La película empieza a las ocho. | Consejo para nosotros: we should.
You ____ study more. The test is tomorrow. | should | shoulds, shall to, are | Deberías estudiar más. El examen es mañana. | Un consejo: should + verbo.
He ____ drive so fast. It's dangerous. | shouldn't / should not | should, doesn't, isn't | No debería conducir tan rápido. Es peligroso. | Un consejo en negativo: shouldn't + drive.
____ I call the doctor? | Should | Do, Am, Are | ¿Debería llamar al médico? | La pregunta de consejo: Should I + verbo.
What ____ I do? I lost my keys. | should | shall to, do, am | ¿Qué debo hacer? Perdí mis llaves. | Pedir un consejo: What should I do?
I think you ____ see a doctor. | should | shoulds, should to, are | Creo que deberías ver a un médico. | I think + you should + verbo.
Should I take an umbrella? – Yes, you ____. | should | shoulds, do, are | ¿Debería llevar un paraguas? – Sí. | Respuesta corta: Yes, you should.
Should we wait here? – No, we ____. It's dangerous. | shouldn't / should not | don't, aren't, won't | ¿Deberíamos esperar aquí? – No. Es peligroso. | Respuesta corta negativa: No, we shouldn't.
You ____ smoke. It's bad for your health. | shouldn't / should not | should, don't, aren't | No deberías fumar. Es malo para tu salud. | Un consejo en negativo: shouldn't smoke.
Why don't you ____ a break? You look tired. | take | to take, taking, takes | ¿Por qué no te tomas un descanso? Te ves cansada. | Why don't you + verbo base.
The kids ____ go to bed early on school nights. | should | shoulds, should to, are | Los niños deberían acostarse temprano entre semana. | Un consejo para los niños: should + verbo.
Ana ____ talk to her boss about it. | should | shoulds, should to, is | Ana debería hablar con su jefe del tema. | Un consejo: should + verbo base.
You ____ be nervous. It's an easy test. | shouldn't / should not | should, don't, aren't | No deberías estar nervioso. Es un examen fácil. | Un consejo en negativo: shouldn't + be.
I'm really thirsty. – You ____ drink some water. | should | shoulds, should to, are | Tengo mucha sed. – Deberías beber agua. | Un consejo: should + verbo.`
	}),

	fill('en_a2_2_must', 'Must, have to, mustn\'t, don\'t have to', {
		covers: ['en22.must'],
		hook: `«No debes» y «no tienes que» son cosas distintas en inglés: mustn't prohíbe y don't have to dice que no hace falta.`,
		intro: `Must y have to expresan una obligación. Must va con el verbo base y no cambia: you must stop. Have to cambia como un verbo normal: she has to go, you don't have to go. En afirmativa son casi iguales, y se aceptan los dos. En negativa ya no: mustn't es una prohibición («está prohibido»), y don't have to significa «no hace falta», es decir, es libre. Es una de las diferencias que más confunden: «You mustn't pay» no es «no tienes que pagar».`,
		tips: [
			rule(`Must y have to: obligación`, `Must va seguido de verbo base: You must stop. Have to cambia en la tercera persona: He has to work. En afirmativa son casi lo mismo. Must suele ser una norma, un cartel o una opinión fuerte; have to, algo que viene de fuera.`, [[`You must wear a seat belt.`, `Tienes que ponerte el cinturón.`, `must wear`], [`She has to work on Saturday.`, `Ella tiene que trabajar el sábado.`, `has to work`]], [`Ella tiene que irse: She ____ go now.`, `has to`, `have to / must to`, `Have to en tercera persona: has to.`], { trap: `Must no cambia: «he musts» y «must to go» están mal.`, visual: pairs(`afirmativa`, `ejemplo`, [[`must`, `you must stop (norma)`], [`have to`, `I have to work (obligación externa)`], [`has to`, `she has to go`]], `Dos formas para obligar.`) }),
			rule(`Mustn't: está prohibido`, `Mustn't (must not) prohíbe: You mustn't park here, es decir, «no lo hagas». Se usa en carteles y normas: You mustn't smoke here. No tiene -s y va con el verbo base.`, [[`You mustn't park here.`, `No debes estacionar aquí.`, `mustn't park`], [`Visitors mustn't touch the paintings.`, `Los visitantes no deben tocar los cuadros.`, `mustn't touch`]], [`En un cartel: «Prohibido fumar»: You ____ smoke.`, `mustn't`, `don't have to / aren't`, `Mustn't prohíbe.`]),
			rule(`Don't have to: no hace falta`, `Don't have to significa que no es obligatorio: puedes hacerlo, pero no hace falta. Con he / she / it: doesn't have to. You don't have to pay = «no tienes que pagar, es gratis».`, [[`You don't have to pay. It's free.`, `No tienes que pagar. Es gratis.`, `don't have to pay`], [`He doesn't have to work on Sunday.`, `Él no tiene que trabajar el domingo.`, `doesn't have to work`]], [`Es gratis: You ____ pay.`, `don't have to`, `mustn't / must`, `Si es gratis, no hace falta: don't have to.`], { visual: pairs(`frase`, `significa`, [[`You mustn't go.`, `Está prohibido ir.`], [`You don't have to go.`, `Puedes ir, pero no hace falta.`], [`You must go.`, `Tienes que ir.`], [`You have to go.`, `Tienes que ir.`]], `Mustn't no es lo mismo que don't have to.`) }),
			rule(`Preguntas con have to`, `Con have to la pregunta lleva do o does: Do I have to pay? Does she have to go? Must en pregunta suena muy formal: Must I go? Casi nunca se usa; usa do you have to.`, [[`Do you have to work today?`, `¿Tienes que trabajar hoy?`, `Do you have to`], [`Does he have to wear a uniform?`, `¿Tiene que llevar uniforme?`, `Does he have to`]], [`¿Tienes que pagar? ____ you have to pay?`, `Do`, `Must / Are`, `Have to usa do / does en la pregunta.`])
		],
		remember: [`must / have to = obligación; mustn't = prohibido; don't have to = no hace falta.`, `Have to cambia (has to, doesn't have to); must no cambia.`],
		vocab: `a rule = norma
a sign = cartel
a seat belt = cinturón de seguridad
to park = estacionar
to touch = tocar
free = gratis
a uniform = uniforme
dangerous = peligroso
to smoke = fumar
to wait = esperar`,
		table: { columns: [`obligación`, `prohibido`, `no hace falta`], rows: [[`must stop`, `mustn't park`, `don't have to pay`], [`have to work`, `mustn't touch`, `doesn't have to come`], [`has to go`, `mustn't run`, `don't have to wait`]] },
		context: [`In this museum, you mustn't touch the paintings. You don't have to buy a ticket on Sunday, because it's free, but you have to leave your bag at the door.`, `En este museo no se pueden tocar los cuadros. No tienes que comprar entrada el domingo, porque es gratis, pero tienes que dejar la bolsa en la puerta.`],
		mistakes: [[`You mustn't pay. It's free.`, `You don't have to pay. It's free.`, `Mustn't prohíbe; si es gratis, no hace falta: don't have to.`], [`She must to go.`, `She must go. / She has to go.`, `Must va con el verbo base, sin to.`]],
		s: `You ____ stop at a red light. It's the law. | must / have to | mustn't, don't have to, can | Tienes que parar en un semáforo en rojo. Es la ley. | Una obligación de la ley: must o have to.
Visitors ____ touch the paintings. It's forbidden. | mustn't / must not | don't have to, must, have to | Los visitantes no deben tocar los cuadros. Está prohibido. | Una prohibición: mustn't.
You ____ pay for the museum on Sundays. It's free. | don't have to | mustn't, must, have to | No tienes que pagar el museo los domingos. Es gratis. | Si es gratis, no hace falta: don't have to.
She ____ work on Saturdays. Her boss says so. | has to / must | have to, mustn't, doesn't have to | Ella tiene que trabajar los sábados. Lo dice su jefe. | Obligación externa: has to (o must).
We ____ park here. There is a sign: No Parking. | mustn't / must not | don't have to, must, have to | No debemos estacionar aquí. Hay un cartel: prohibido estacionar. | El cartel prohíbe: mustn't.
You ____ wear a tie. It's a casual party. | don't have to | mustn't, must, have to | No tienes que ponerte corbata. Es una fiesta informal. | Si es informal, no hace falta: don't have to.
Passengers ____ wear a seat belt. | must / have to | mustn't, don't have to, can | Los pasajeros tienen que ponerse el cinturón. | Una obligación de seguridad: must o have to.
He ____ get up early tomorrow. He has a flight at six. | has to / must | have to, mustn't, doesn't have to | Él tiene que levantarse temprano mañana. Tiene un vuelo a las seis. | Obligación de él: has to (o must).
You ____ run near the pool. It's dangerous. | mustn't / must not | don't have to, must, have to | No debes correr cerca de la piscina. Es peligroso. | Es peligroso: la prohibición es mustn't.
I ____ buy a ticket. My friend has one for me. | don't have to | mustn't, must, have to | No tengo que comprar boleto. Mi amigo tiene uno para mí. | Ya hay boleto: no hace falta, don't have to.
Does he ____ wear a uniform at work? | have to | must, has to, to | ¿Tiene que llevar uniforme en el trabajo? | La pregunta con does lleva have to (sin -s).
____ you have to work tomorrow? | Do | Must, Are, Have | ¿Tienes que trabajar mañana? | Have to forma la pregunta con do.
You ____ tell anyone. It's a secret! | mustn't / must not | don't have to, must, have to | No se lo debes decir a nadie. ¡Es un secreto! | Un secreto: se prohíbe contarlo, mustn't.
We have a lot of time. We ____ hurry. | don't have to | mustn't, must, have to | Tenemos mucho tiempo. No tenemos que darnos prisa. | Hay tiempo: no hace falta, don't have to.
Children under six ____ pay. It's free for them. | don't have to | mustn't, must, have to | Los menores de seis años no tienen que pagar. Para ellos es gratis. | Si es gratis, no hace falta: don't have to.
Doctors ____ wash their hands before an operation. | must / have to | mustn't, don't have to, can | Los médicos tienen que lavarse las manos antes de operar. | Una norma fuerte: must o have to.
You ____ leave your phone on in the theater. Turn it off! | mustn't / must not | don't have to, must, have to | No debes dejar el teléfono encendido en el teatro. ¡Apágalo! | Se prohíbe: mustn't.
My sister ____ cook tonight. We're going to a restaurant. | doesn't have to | mustn't, must, has to | Mi hermana no tiene que cocinar esta noche. Vamos a un restaurante. | Vamos a un restaurante: no hace falta, doesn't have to.
You ____ be 18 to vote. It's the law. | must / have to | mustn't, don't have to, can | Tienes que tener 18 años para votar. Es la ley. | Un requisito legal: must o have to.
The test is easy. You ____ study all night. | don't have to | mustn't, must, have to | El examen es fácil. No tienes que estudiar toda la noche. | Es fácil: no hace falta, don't have to.`
	}),

	fill('en_a2_2_body', "El cuerpo y la salud", {
		match: `head
throat
stomach
back
tooth
cough
fever
cold
prescription`,
		covers: ['en22.body-health'],
		hook: `«Me duele la cabeza» no se dice «I have pain in the head»: en inglés hay dos frases cortas que usan todos, y la farmacia se llama drugstore.`,
		intro: `Para decir que algo te duele hay dos formas: el verbo hurt (my head hurts, my feet hurt) o el nombre con ache: a headache, a stomachache, a toothache. Para otras molestias, I have a + nombre: a cold, a fever, a cough, a sore throat. Una trampa: I have a cold es «estoy resfriado», pero I am cold es «tengo frío». En el médico, el médico pregunta What's the matter? y tú describes los síntomas. En Estados Unidos la farmacia se llama drugstore o pharmacy.`,
		tips: [
			rule(`Dolor con hurt o con ache`, `Hurt lleva -s con una sola cosa y no con varias: my head hurts, my feet hurt. Con ache, el nombre se une: head + ache = headache; stomach + ache = stomachache; tooth + ache = toothache.`, [[`My head hurts.`, `Me duele la cabeza.`, `hurts`], [`I have a toothache.`, `Tengo dolor de muelas.`, `toothache`]], [`Me duelen los pies: My feet ____.`, `hurt`, `hurts / hurting`, `Feet es plural, así que hurt sin -s.`], { visual: pairs(`parte del cuerpo`, `dolor`, [[`head`, `headache`], [`stomach`, `stomachache`], [`tooth`, `toothache`], [`back`, `backache / my back hurts`]], `Con ache se une la parte del cuerpo.`) }),
			rule(`I have a cold y I am cold`, `Estar resfriado se dice I have a cold; tener frío se dice I am cold. Otras enfermedades también llevan have: a fever (fiebre), a cough (tos), the flu (la gripe), a sore throat (dolor de garganta). Se dice sick o ill para «enfermo».`, [[`I have a cold and a sore throat.`, `Estoy resfriado y me duele la garganta.`, `have a cold,sore throat`], [`I'm cold. Close the window.`, `Tengo frío. Cierra la ventana.`, `'m cold`]], [`Estoy resfriado: I ____ a cold.`, `have`, `am / do`, `El resfriado se tiene: have a cold.`], { trap: `«I am cold» no es «estoy resfriado»: es «tengo frío».` }),
			rule(`En la consulta`, `El médico pregunta: What's the matter? o What's wrong? Tú dices: I have a fever, My throat hurts. Para pedir cita: I'd like to make an appointment (no «a date»). El médico da una prescription (receta; no «recipe»). La medicina se compra en el drugstore o pharmacy.`, [[`What's the matter? – I have a headache.`, `¿Qué le pasa? – Me duele la cabeza.`, `What's the matter`], [`The doctor gave me a prescription.`, `El médico me dio una receta.`, `prescription`]], [`Una receta médica se dice…`, `prescription`, `recipe / receipt`, `Recipe es receta de cocina; la médica es prescription.`], { visual: pairs(`en español`, `en inglés`, [[`cita médica`, `appointment`], [`receta médica`, `prescription`], [`farmacia`, `drugstore / pharmacy`], [`medicina`, `medicine`], [`enfermo`, `sick / ill`]], `Palabras de la consulta; ojo con date y recipe.`) }),
			rule(`Las partes del cuerpo y su plural`, `Foot, tooth y man cambian el plural: foot → feet, tooth → teeth. Muchas partes van por pares y no llevan el: I wash my hands; my eyes hurt. Con posesivo: my head, my back, my throat.`, [[`My eyes hurt. My teeth are white.`, `Me duelen los ojos. Mis dientes son blancos.`, `eyes,teeth`], [`I washed my hands.`, `Me lavé las manos.`, `my hands`]], [`El plural de tooth es…`, `teeth`, `tooths / toothes`, `Tooth → teeth, plural irregular.`])
		],
		remember: [`my head hurts = I have a headache; I have a cold ≠ I am cold.`, `Cita = appointment; receta = prescription; farmacia = drugstore.`],
		vocab: `a head = cabeza
a throat = garganta
a stomach = estómago
a back = espalda
a tooth = diente, muela
a foot = pie
a cough = tos
a fever = fiebre
a cold = resfriado
medicine = medicina
an appointment = cita
a prescription = receta médica
a drugstore = farmacia (en inglés británico: chemist's)
sick = enfermo`,
		table: { columns: [`dolor`, `con ache`, `con hurt`], rows: [[`cabeza`, `a headache`, `my head hurts`], [`estómago`, `a stomachache`, `my stomach hurts`], [`muela`, `a toothache`, `my tooth hurts`], [`garganta`, `a sore throat`, `my throat hurts`]] },
		context: [`I'm sick. I have a cold, a sore throat and a headache. I'd like to make an appointment with the doctor.`, `Estoy enfermo. Tengo un resfriado, dolor de garganta y dolor de cabeza. Quisiera hacer una cita con el médico.`],
		mistakes: [[`I have pain in the head.`, `I have a headache. / My head hurts.`, `En inglés se dice headache o my head hurts.`], [`I have a date with the doctor.`, `I have an appointment with the doctor.`, `Date es una cita romántica o una fecha; la médica es appointment.`]],
		s: `My head ____. I want to lie down. | hurts | hurt, hurting, is hurt | Me duele la cabeza. Quiero acostarme. | Head es singular: hurts.
My feet ____ after the long walk. | hurt | hurts, hurting, are hurt | Me duelen los pies después de la caminata. | Feet es plural: hurt sin -s.
I have a bad ____. My head hurts a lot. | headache | head ache, pain head, headaches | Tengo un fuerte dolor de cabeza. | Head + ache = headache.
She has a ____ throat. She can't talk well. | sore | hurt, pain, ache | Ella tiene dolor de garganta. No puede hablar bien. | Dolor de garganta se dice sore throat.
He has a ____. His temperature is 102 degrees. | fever | cough, toothache, headache | Tiene fiebre. Su temperatura es de 102 grados. | La temperatura alta es fever.
I ____ a cold, so I sneeze a lot. | have | am, has, make | Estoy resfriado, así que estornudo mucho. | Un resfriado se tiene: have a cold.
I ____ cold. Please close the window. | am / 'm | have, has, do | Tengo frío. Cierra la ventana, por favor. | El frío se siente con be: I'm cold.
The doctor says: "Open your mouth and say ahh. Let me see your ____." | throat | through, thought, tough | El médico dice: «Abra la boca y diga aaah. Déjeme ver su garganta». | Garganta = throat; las otras palabras solo suenan parecido.
I have a ____. I need a dentist. | toothache | headache, stomachache, backache | Me duele una muela. Necesito un dentista. | Con dentista, el dolor es de muelas: toothache.
What's the ____? – I have a stomachache. | matter | wrong, sick, hurt | ¿Qué le pasa? – Me duele el estómago. | La pregunta del médico: What's the matter?
I need to see a doctor. I'll make an ____. | appointment | date, meeting, citation | Necesito ver a un médico. Pediré una cita. | Cita médica se dice appointment.
The doctor gave me a ____ for antibiotics. | prescription | recipe, receipt, formula | El médico me dio una receta de antibióticos. | Receta médica = prescription; recipe es de cocina.
I feel very ____ today. I'm staying in bed. | sick / ill | sickness, disease, pain | Me siento muy mal hoy. Me quedo en cama. | Para sentirte enfermo: feel sick o ill.
My back ____. I sat all day at work. | hurts | hurt, hurting, is hurt | Me duele la espalda. Estuve sentado todo el día. | Back es singular: hurts.
Take this ____ twice a day. | medicine / pill | medicament, medic, medical | Toma esta medicina dos veces al día. | Medicine o pill; medicament no existe.
Where can I buy aspirin? – At the ____. | drugstore / pharmacy | library, bakery, post office | ¿Dónde puedo comprar aspirina? – En la farmacia. | La farmacia: drugstore o pharmacy.
She ____ a fever, so she can't come to work. | has | have, is, does | Tiene fiebre, así que no puede ir a trabajar. | Con she, have se vuelve has.
I'm allergic ____ peanuts. | to | with, of, at | Soy alérgico a los cacahuates. | Alérgico se dice allergic to.
You ____ the flu. Take a pill and rest. | have | are, do, make | Tienes gripe. Toma una pastilla y descansa. | Una enfermedad se tiene: have the flu.
My ____ hurt. I need to see a dentist. (plural) | teeth | tooths, tooth, toothes | Me duelen los dientes. Necesito ver al dentista. | El plural de tooth es teeth.`
	}),

	listen('en_a2_2_listen_doctor', 'At the doctor\'s', {
		covers: ['en22.body-health', 'en22.should', 'en22.must'],
		hook: `Mark va al médico con tos y dolor de garganta. Tiene una reunión importante el viernes. ¿Podrá ir?`,
		intro: `Una consulta en Estados Unidos: el médico pregunta qué le pasa, cuánto tiempo lleva así y qué síntomas tiene, y luego da consejos y normas: lo que debe hacer, lo que no debe hacer y lo que le receta. Es una situación muy común y las frases se repiten. Escucha primero para saber qué tiene Mark y qué le dice el médico. Después busca los datos: los días, la temperatura, cuántas veces al día y qué consejo le da.`,
		tips: [
			rule(`Las preguntas del médico`, `Casi todas las consultas empiezan igual: What's the matter? How long have you had it? Do you have a fever? Escucha el síntoma y el tiempo: Since Sunday, for three days.`, [[`How long have you had this cough?`, `¿Cuánto tiempo lleva con esta tos?`, `How long have you had`], [`Since Sunday.`, `Desde el domingo.`, `Since Sunday`]], [`«How long have you had it?» pregunta…`, `desde cuándo`, `dónde / quién`, `How long = cuánto tiempo.`]),
			rule(`Consejos y normas`, `El médico mezcla consejos (should / shouldn't) y normas (must / mustn't). Escucha cuál usa: you must stay home es una norma fuerte; you should drink water es un consejo. Si oyes if + presente, la frase dice qué pasará.`, [[`You must stay home for two days.`, `Tienes que quedarte en casa dos días.`, `must stay`], [`You should drink a lot of water.`, `Deberías beber mucha agua.`, `should drink`]], [`«You mustn't go to work» significa…`, `no debes ir al trabajo`, `no hace falta ir / puedes ir`, `Mustn't prohíbe.`], { visual: pairs(`el médico dice`, `significa`, [[`You must…`, `es obligatorio`], [`You should…`, `es un buen consejo`], [`You mustn't…`, `está prohibido`], [`You don't have to…`, `no hace falta`]], `Cuatro frases del médico.`) }),
			rule(`Cuántas veces al día`, `La dosis: twice a day (dos veces), three times a day (tres veces), once a day (una vez). Después, la cantidad: two teaspoons (cucharaditas), one pill (pastilla).`, [[`Take two teaspoons, three times a day.`, `Toma dos cucharaditas, tres veces al día.`, `three times a day`], [`one pill, twice a day`, `una pastilla, dos veces al día`, `twice a day`]], [`«Twice a day» es…`, `dos veces al día`, `una vez al día / tres veces`, `Twice = dos veces.`])
		],
		vocab: `a sore throat = dolor de garganta
a cough = tos
a fever = fiebre
the flu = la gripe
a cold = resfriado
a prescription = receta médica
a chest = pecho
cough syrup = jarabe para la tos
a teaspoon = cucharadita
twice a day = dos veces al día`,
		remember: [`must = norma; should = consejo; mustn't = prohibido.`, `Twice a day, three times a day = cuántas veces al día.`],
		exam: EXAM_LISTEN,
		speakers: { 'Dr. Hall': 'female', Mark: 'male' },
		passageTitle: 'At the doctor\'s',
		text: `Dr. Hall: Good morning, Mark. Please sit down. What's the matter?
Mark: Good morning, doctor. I have a sore throat and a bad cough. And my head hurts.
Dr. Hall: How long have you had these symptoms?
Mark: Since Sunday. That's three days.
Dr. Hall: Do you have a fever?
Mark: I think so. This morning my temperature was one hundred and one degrees.
Dr. Hall: OK. Let me listen to your chest. Take a deep breath... Good. It's only a bad cold, not the flu. You don't need antibiotics.
Mark: That's good news.
Dr. Hall: But you must stay home for two days. You mustn't go to work with a fever.
Mark: I have to work on Friday. I have a big meeting.
Dr. Hall: If you rest today and tomorrow, you will feel better by Friday. You should drink a lot of water, and you shouldn't drink coffee.
Mark: What about medicine?
Dr. Hall: I'm going to give you a prescription for cough syrup. Take two teaspoons, three times a day. You can get it at any drugstore. You don't have to go to the hospital.
Mark: Will I need another appointment?
Dr. Hall: Only if you aren't better next week. Then call the office.
Mark: Thank you, doctor. I'll go home now and sleep.
Dr. Hall: Good idea. Get well soon, Mark!`,
		tr: `Dra. Hall: Buenos días, Mark. Siéntese, por favor. ¿Qué le pasa?
Mark: Buenos días, doctora. Tengo dolor de garganta y mucha tos. Y me duele la cabeza.
Dra. Hall: ¿Cuánto tiempo lleva con estos síntomas?
Mark: Desde el domingo. Son tres días.
Dra. Hall: ¿Tiene fiebre?
Mark: Creo que sí. Esta mañana mi temperatura era de ciento un grados.
Dra. Hall: Bien. Voy a escuchar su pecho. Respire hondo... Bien. Es solo un resfriado fuerte, no la gripe. No necesita antibióticos.
Mark: Son buenas noticias.
Dra. Hall: Pero tiene que quedarse en casa dos días. No debe ir a trabajar con fiebre.
Mark: Tengo que trabajar el viernes. Tengo una reunión importante.
Dra. Hall: Si descansa hoy y mañana, se sentirá mejor el viernes. Debería beber mucha agua y no debería tomar café.
Mark: ¿Y la medicina?
Dra. Hall: Le voy a dar una receta de jarabe para la tos. Tome dos cucharaditas, tres veces al día. Puede conseguirlo en cualquier farmacia. No tiene que ir al hospital.
Mark: ¿Necesitaré otra cita?
Dra. Hall: Solo si no está mejor la semana que viene. Entonces llame al consultorio.
Mark: Gracias, doctora. Me voy a casa y duermo.
Dra. Hall: Buena idea. ¡Que se mejore pronto, Mark!`,
		q: `What is the matter with Mark? | *a sore throat and a cough | a broken arm | a stomachache || «I have a sore throat and a bad cough.» || ¿Qué le pasa a Mark?
When did Mark's symptoms start? | yesterday | on Friday | *on Sunday || «Since Sunday. That's three days.» || ¿Cuándo empezaron los síntomas de Mark?
What was Mark's temperature? | ninety-nine degrees | *one hundred and one degrees | one hundred and twenty || «One hundred and one degrees.» || ¿Cuál era la temperatura de Mark?
What does the doctor think Mark has? | *a bad cold | the flu | a broken tooth || «It's only a bad cold, not the flu.» || ¿Qué cree la doctora que tiene Mark?
Does Mark need antibiotics? | Yes, he does. | Maybe. | *No, he doesn't. || «You don't need antibiotics.» || ¿Necesita Mark antibióticos?
What must Mark do? | go to work | *stay home for two days | go to the hospital || «You must stay home for two days.» || ¿Qué tiene que hacer Mark?
What mustn't he do? | *go to work with a fever | drink water | take a pill || «You mustn't go to work with a fever.» || ¿Qué no debe hacer?
Why does Mark want to feel better? | He has a trip. | He has a party. | *He has a big meeting on Friday. || «I have to work on Friday. I have a big meeting.» || ¿Por qué quiere Mark mejorar?
What will happen if Mark rests? | He will feel worse. | *He will feel better by Friday. | He will get a fever. || «If you rest… you will feel better by Friday.» || ¿Qué pasará si Mark descansa?
What should Mark drink a lot of? | *water | coffee | milk || «You should drink a lot of water.» || ¿Qué debería beber mucho Mark?
What shouldn't Mark drink? | water | tea | *coffee || «…you shouldn't drink coffee.» || ¿Qué no debería beber Mark?
How often does Mark take the cough syrup? | once a day | *three times a day | twice a day || «Take two teaspoons, three times a day.» || ¿Cuántas veces al día toma el jarabe?
Where can Mark get the medicine? | *at any drugstore | at the hospital only | at the doctor's office || «You can get it at any drugstore.» || ¿Dónde puede conseguir Mark la medicina?
When does Mark need another appointment? | tomorrow | never | *only if he isn't better next week || «Only if you aren't better next week.» || ¿Cuándo necesita Mark otra cita?`
	}),

	read('en_a2_2_read_bones', '206 bones', {
		covers: ['en22.should', 'en22.must', 'en22.body-health'],
		hook: `Más de la mitad de los huesos de tu cuerpo están en las manos y los pies. Y el hueso más pequeño está en el oído.`,
		intro: `Un texto sobre el cuerpo y cómo cuidarlo, con datos curiosos. Un adulto tiene 206 huesos, y muchos son más pequeños de lo que piensas. El texto da consejos con should y shouldn't, y una norma con have to. Léelo una vez para disfrutarlo y otra para contestar. En el texto los números van con letras: 206 se dice two hundred and six.`,
		tips: [
			rule(`Números grandes`, `206 se lee two hundred and six. 54 es fifty-four. 106 es one hundred and six. En el texto, los números aparecen escritos con letras o cifras; busca el dato con el nombre de la parte del cuerpo.`, [[`two hundred and six bones`, `doscientos seis huesos`, `two hundred and six`], [`fifty-four bones`, `cincuenta y cuatro huesos`, `fifty-four`]], [`206 se dice…`, `two hundred and six`, `two hundred sixty / twenty hundred six`, `Se dice hundred and + el resto.`]),
			rule(`Consejos en el texto`, `El texto aconseja: You should walk every day. You shouldn't sit all day. Si ves should, es un consejo; no es una obligación.`, [[`You should walk every day.`, `Deberías caminar todos los días.`, `should walk`], [`You shouldn't sit all day.`, `No deberías estar sentado todo el día.`, `shouldn't sit`]], [`«You should walk every day» es…`, `un consejo`, `una prohibición / una obligación legal`, `Should da un consejo.`], { visual: pairs(`hueso`, `dónde está`, [[`stapes`, `en el oído: el más pequeño`], [`femur`, `en el muslo: el más largo`], [`skull`, `en la cabeza`], [`ribs`, `en el pecho`]], `Algunos huesos del texto.`) }),
			rule(`Palabras del cuerpo`, `Bone = hueso; muscle = músculo; joint = articulación; skin = piel. Algunas se parecen al español (muscle, skeleton) y otras no (bone, skin, joint).`, [[`Bones and muscles work together.`, `Los huesos y los músculos trabajan juntos.`, `Bones,muscles`], [`The skin is the largest organ.`, `La piel es el órgano más grande.`, `skin`]], [`«Skin» significa…`, `piel`, `hueso / músculo`, `Skin = piel.`])
		],
		vocab: `a bone = hueso
the skeleton = esqueleto
a muscle = músculo
a joint = articulación
the skin = piel
calcium = calcio
a hand = mano
a foot = pie
an ear = oído, oreja
a thigh = muslo`,
		remember: [`206 = two hundred and six.`, `should / shouldn't = consejo.`],
		exam: EXAM_READ,
		passageTitle: '206 bones',
		text: `An adult has two hundred and six bones. A baby has more, but many of them join together as the child grows. Here is a surprise: more than half of the bones in your body are in your hands and feet. Each hand has twenty-seven bones, and each foot has twenty-six. That is why your hands and feet can do so many things, from playing the piano to dancing.

The longest bone in the body is in the thigh, and it is called the femur. The smallest bone is deep inside the ear, and it is only about three millimeters long. It helps you to hear.

How can you take care of your bones? Doctors say that you should eat food with calcium, like milk, cheese and green vegetables. You should also move every day. Walking, running and dancing make bones stronger. Doctors say adults should do at least one hundred and fifty minutes of exercise a week, or about thirty minutes on five days. You shouldn't sit all day, either. If you work at a desk, you should stand up and walk for a few minutes every hour.

Young people have to be extra careful. Their bones keep getting stronger until about the age of twenty-five, so they should drink milk, play outside and sleep well. Your skeleton is a quiet worker: you can't see it, but it never stops.`,
		tr: `Un adulto tiene doscientos seis huesos. Un bebé tiene más, pero muchos se unen entre sí a medida que el niño crece. Aquí hay una sorpresa: más de la mitad de los huesos de tu cuerpo están en las manos y los pies. Cada mano tiene veintisiete huesos, y cada pie tiene veintiséis. Por eso tus manos y tus pies pueden hacer tantas cosas, desde tocar el piano hasta bailar.

El hueso más largo del cuerpo está en el muslo, y se llama fémur. El hueso más pequeño está muy dentro del oído y mide solo unos tres milímetros. Te ayuda a oír.

¿Cómo puedes cuidar tus huesos? Los médicos dicen que deberías comer alimentos con calcio, como leche, queso y verduras verdes. También deberías moverte todos los días. Caminar, correr y bailar hacen los huesos más fuertes. Los médicos dicen que los adultos deberían hacer al menos ciento cincuenta minutos de ejercicio a la semana, o unos treinta minutos cinco días. Tampoco deberías estar sentado todo el día. Si trabajas en un escritorio, deberías levantarte y caminar unos minutos cada hora.

Los jóvenes tienen que tener un cuidado especial. Sus huesos siguen haciéndose más fuertes hasta los veinticinco años más o menos, así que deberían beber leche, jugar al aire libre y dormir bien. Tu esqueleto es un trabajador silencioso: no lo ves, pero nunca para.`,
		q: `How many bones does an adult have? | three hundred | *two hundred and six | one hundred and twelve || «An adult has two hundred and six bones.» || ¿Cuántos huesos tiene un adulto?
Where are more than half of your bones? | *in the hands and feet | in the head | in the legs || «More than half… are in your hands and feet.» || ¿Dónde están más de la mitad de tus huesos?
How many bones does each hand have? | twenty-six | fifty-four | *twenty-seven || «Each hand has twenty-seven bones.» || ¿Cuántos huesos tiene cada mano?
Which is the longest bone? | the one in the ear | *the femur | the one in the foot || «The longest bone… is in the thigh… the femur.» || ¿Cuál es el hueso más largo?
Where is the smallest bone? | *in the ear | in the hand | in the thigh || «The smallest bone is deep inside the ear.» || ¿Dónde está el hueso más pequeño?
What does the smallest bone help you do? | run | smell | *hear || «It helps you to hear.» || ¿Para qué te sirve el hueso más pequeño?
How long is the smallest bone? | one meter | *about three millimeters | thirty centimeters || «…only about three millimeters long.» || ¿Cuánto mide el hueso más pequeño?
Which food has calcium? | *cheese | rice | bread || «…food with calcium, like milk, cheese and green vegetables.» || ¿Qué alimento tiene calcio?
What makes bones stronger? | watching TV | sleeping all day | *walking, running and dancing || «Walking, running and dancing make bones stronger.» || ¿Qué hace los huesos más fuertes?
How much exercise should adults do a week? | ten minutes | *at least 150 minutes | five hours a day || «…at least one hundred and fifty minutes of exercise a week.» || ¿Cuánto ejercicio deberían hacer los adultos a la semana?
What should you do if you work at a desk? | *stand up and walk every hour | sit all day | go to bed early || «If you work at a desk, you should stand up and walk…» || ¿Qué deberías hacer si trabajas en un escritorio?
Until what age do young people's bones get stronger? | about ten | about fifty | *about twenty-five || «Their bones keep getting stronger until about the age of twenty-five.» || ¿Hasta qué edad se hacen más fuertes los huesos de los jóvenes?
What does «quiet worker» mean for the skeleton? | It makes a lot of noise. | *You can't see it, but it works all the time. | It stops at night. || «You can't see it, but it never stops.» || ¿Qué significa «trabajador silencioso» para el esqueleto?`
	}),

	fill('en_a2_2_requests', "Peticiones corteses", {
		covers: ['en22.polite-requests'],
		hook: `«Dame agua» suena seco en inglés. Con could you o would you mind, la misma petición suena amable.`,
		intro: `En inglés la cortesía depende de cómo formulas la petición. Could you…? y Can you…? piden que alguien haga algo; Can I…?, Could I… y May I…? piden permiso; Would you mind + -ing? es una forma muy educada. Could suena más cortés que can, y may es la más formal. Un detalle para hispanohablantes: a Would you mind opening the window? se responde No, not at all («no, para nada») cuando aceptas, no «yes», que significaría que sí te molesta.`,
		tips: [
			rule(`Could you / Can you + verbo base`, `Para pedir que alguien haga algo: Could you help me? Can you pass the salt? Después va el verbo base, sin to. Could es un poco más cortés que can. Añade please al final si quieres.`, [[`Could you help me, please?`, `¿Podrías ayudarme, por favor?`, `Could you help`], [`Can you pass the salt?`, `¿Me pasas la sal?`, `Can you pass`]], [`¿Me ayudas?: ____ you help me?`, `Could`, `Do / Are`, `Para pedir, could o can: Could you + verbo.`], { trap: `No digas «Could you to help me»: después de could va el verbo sin to.`, visual: pairs(`más directo`, `más cortés`, [[`Help me.`, `Could you help me, please?`], [`Give me water.`, `Could I have some water, please?`], [`Open the window.`, `Would you mind opening the window?`], [`Sit here.`, `Would you like to sit here?`]], `La misma petición, tres grados de cortesía.`) }),
			rule(`Can I / Could I / May I: pedir permiso`, `Para pedir permiso para hacer algo tú: Can I sit here? Could I borrow your pen? May I come in? May es la más formal y se usa con desconocidos o en el trabajo. En una tienda: Can I help you? es la frase del dependiente.`, [[`Can I use your phone?`, `¿Puedo usar tu teléfono?`, `Can I use`], [`May I come in?`, `¿Puedo pasar?`, `May I come`]], [`La más formal para pedir permiso:`, `May I…?`, `Can I…? / Do I…?`, `May es la más formal.`]),
			rule(`Would you mind + -ing`, `Would you mind + verbo en -ing es muy cortés: Would you mind closing the door? «¿Te importaría cerrar la puerta?» Si aceptas, dices No, not at all o Of course not (no te importa). Si dices Yes, I mind, es una negativa.`, [[`Would you mind waiting a moment?`, `¿Le importaría esperar un momento?`, `mind waiting`], [`Would you mind moving your bag? – Not at all.`, `¿Le importaría mover su bolso? – Para nada.`, `Not at all`]], [`«¿Te importaría esperar?»: Would you mind ____?`, `waiting`, `wait / to wait`, `Después de mind va el verbo en -ing.`], { trap: `«Would you mind? – Yes» significa «sí me importa». Para aceptar di Not at all.` }),
			rule(`Aceptar y rechazar con cortesía`, `Aceptar: Sure! Of course. No problem. Rechazar: I'm sorry, I can't. I'm afraid I can't. I'm afraid not. Añade una razón corta: I'm afraid I can't. I have a meeting.`, [[`Could you help me? – Of course.`, `¿Puedes ayudarme? – Claro.`, `Of course`], [`I'm afraid I can't. I'm busy.`, `Me temo que no puedo. Estoy ocupado.`, `I'm afraid I can't`]], [`Para rechazar con cortesía:`, `I'm afraid I can't.`, `I don't want. / No, never.`, `I'm afraid + frase suaviza el no.`], { visual: pairs(`quiero decir…`, `lo digo así`, [[`sí`, `Sure! / Of course.`], [`sí, con gusto`, `No problem. / Not at all.`], [`no`, `I'm sorry, I can't.`], [`no, con cortesía`, `I'm afraid I can't. I'm busy.`]], `Cuatro respuestas a una petición.`) })
		],
		remember: [`Could you + verbo base; Would you mind + -ing; May I es la más formal.`, `Aceptar: Sure, Not at all. Rechazar: I'm afraid I can't.`],
		vocab: `to borrow = pedir prestado
to pass = pasar (algo)
to repeat = repetir
a favor = favor
to wait = esperar
to move = mover
to mind = importar, molestar
of course = claro
not at all = para nada
I'm afraid = me temo`,
		table: { columns: [`para…`, `frase`, `más cortés`], rows: [[`pedir una acción`, `Can you help me?`, `Could you help me?`], [`pedir permiso`, `Can I sit here?`, `May I sit here?`], [`muy cortés`, `Do you mind…?`, `Would you mind…?`]] },
		context: [`Excuse me, could you tell me the time? – Sure, it's five o'clock. – Thanks. Would you mind speaking a little slower? – Not at all.`, `Disculpe, ¿podría decirme la hora? – Claro, son las cinco. – Gracias. ¿Le importaría hablar un poco más despacio? – Para nada.`],
		mistakes: [[`Could you to help me?`, `Could you help me?`, `Después de could va el verbo base, sin to.`], [`Would you mind to close the door?`, `Would you mind closing the door?`, `Después de mind va el verbo en -ing.`]],
		s: `Could you ____ me the salt, please? | pass | passing, to pass, passes | ¿Me pasas la sal, por favor? | Could you + verbo base.
Could you ____ me, please? I don't understand. | help | to help, helping, helps | ¿Podrías ayudarme, por favor? No entiendo. | Could you + verbo base, sin to.
Would you mind ____ the door? It's cold. | closing | close, to close, closed | ¿Te importaría cerrar la puerta? Hace frío. | Después de mind va el verbo en -ing.
Would you mind ____ a little slower? | speaking | speak, to speak, spoke | ¿Le importaría hablar un poco más despacio? | Después de mind: -ing.
Would you mind opening the window? – No, ____ at all. | not | yes, never, don't | ¿Le importaría abrir la ventana? – Para nada. | Para aceptar: No, not at all.
May I ____ in? | come | to come, coming, comes | ¿Puedo pasar? | Después de may va el verbo base.
Can I ____ your phone, please? | use | to use, using, uses | ¿Puedo usar tu teléfono, por favor? | Can I + verbo base.
Excuse me. ____ you tell me the time, please? | Could / Can | Do, Are, Does | Disculpe. ¿Podría decirme la hora, por favor? | Para pedir algo: could you o can you.
____ I have a glass of water, please? | Could / Can / May | Do, Am, Will | ¿Puedo tomar un vaso de agua, por favor? | Para pedir permiso: could, can o may.
Do you mind if I ____ the window? | open | to open, opening, opens | ¿Te molesta si abro la ventana? | Después de if I va el presente: open.
Could I ____ the check, please? | have | to have, having, has | ¿Me trae la cuenta, por favor? | Could I + verbo base.
Would you like to come? – I'm ____ I can't. I have a meeting. | afraid | scared, fear, sad | ¿Quieres venir? – Me temo que no puedo. Tengo una reunión. | La fórmula educada es I'm afraid I can't.
Can you ____ me a favor? | do | make, give, say | ¿Puedes hacerme un favor? | Un favor se dice do a favor.
Excuse me, ____ I sit here? Is this seat free? | can / may / could | do, will, am | Disculpe, ¿puedo sentarme aquí? ¿Está libre este asiento? | Pedir permiso: can, may o could.
Could you ____ that again, please? I didn't hear. | say / repeat | to say, said, says | ¿Podrías repetir eso, por favor? No oí. | Could you + verbo base.
Could you send me the file? – Of ____! | course | sure, yes, okay | ¿Puedes enviarme el archivo? – ¡Claro! | La frase fija es Of course.
____ I help you? (a clerk in a store) | Can / May | Do, Am, Will | ¿En qué puedo ayudarle? | El dependiente usa Can I help you? o May I.
Would you mind ____ me a hand with the bags? | giving | give, to give, gave | ¿Le importaría echarme una mano con las bolsas? | Después de mind va -ing.
Could you please ____ quiet? The baby is asleep. | be | to be, being, are | ¿Podría guardar silencio, por favor? El bebé duerme. | Could you + verbo base.
Can I ____ you something? | ask | to ask, asking, asks | ¿Puedo preguntarte algo? | Can I + verbo base.`
	}),

	fill('en_a2_2_would', 'Would: I\'d like, I\'d love to, I\'d rather', {
		covers: ['en22.would'],
		hook: `«Quiero un café» suena seco; I'd like a coffee suena amable. Y para aceptar una invitación con ganas, I'd love to.`,
		intro: `Would es la palabra de la cortesía: I'd like (quisiera), Would you like…? (¿quieres…? en tono amable), I'd love to (me encantaría), I'd rather (prefiero). Todas llevan 'd o would y el verbo base. Ya conoces I would like; aquí vas a ampliarlo con invitaciones, con aceptar y rechazar, y con preferencias. Un error muy común es decir «I'd like that you come»: en inglés se dice I'd like you to come. Y para ofrecer algo se dice Would you like…? y no Do you want…?, que suena más directo.`,
		tips: [
			rule(`I'd like y Would you like?`, `I'd like + nombre (I'd like a coffee) o I'd like + to + verbo (I'd like to go). Para ofrecer o invitar: Would you like a coffee? Would you like to come? La respuesta: Yes, please. Yes, I'd love to.`, [[`I'd like a table for two, please.`, `Quisiera una mesa para dos, por favor.`, `I'd like`], [`Would you like some tea?`, `¿Quiere un poco de té?`, `Would you like`]], [`Ofreces té: ____ you like some tea?`, `Would`, `Do / Will`, `Para ofrecer con cortesía: Would you like…?`], { visual: pairs(`directo`, `cortés`, [[`I want a coffee.`, `I'd like a coffee.`], [`Do you want tea?`, `Would you like tea?`], [`Do you want to come?`, `Would you like to come?`], [`I want to go.`, `I'd like to go.`]], `Would suaviza lo que quieres.`) }),
			rule(`I'd love to: aceptar con ganas`, `Para aceptar una invitación con entusiasmo: I'd love to! (me encantaría). Para rechazar con cortesía: I'd love to, but I can't. + razón: I'd love to, but I have to work. Nunca solo «No» seco.`, [[`Would you like to come? – I'd love to!`, `¿Quieres venir? – ¡Me encantaría!`, `I'd love to`], [`I'd love to, but I have to work.`, `Me encantaría, pero tengo que trabajar.`, `I'd love to,but`]], [`Aceptas con ganas: «I'd ____ to!»`, `love`, `like to / want`, `I'd love to es la forma entusiasta.`]),
			rule(`I'd rather: prefiero`, `I'd rather + verbo base: I'd rather stay home. Con una comparación se usa than: I'd rather walk than take the bus. En pregunta: Would you rather have tea or coffee? No lleva to después de rather.`, [[`I'd rather stay home tonight.`, `Prefiero quedarme en casa esta noche.`, `I'd rather stay`], [`Would you rather have tea or coffee?`, `¿Prefieres té o café?`, `Would you rather`]], [`Prefiero caminar: I'd ____ walk.`, `rather`, `better / prefer to`, `I'd rather + verbo base.`], { trap: `«I'd rather to stay» está mal: después de rather va el verbo sin to.` }),
			rule(`Respuestas cortas con would`, `Would you like to learn English? – Yes, I would. No, I wouldn't. Con would, la respuesta repite would; no se dice «Yes, I do». Would you? – I'd love to.`, [[`Would you like some cake? – Yes, I would.`, `¿Quieres pastel? – Sí.`, `I would`], [`Would they like to join us? – No, they wouldn't.`, `¿Querrían unirse? – No.`, `they wouldn't`]], [`Would you like tea? – Yes, I ____.`, `would`, `do / like`, `La respuesta corta repite would.`], { visual: pairs(`pregunta`, `respuesta corta`, [[`Would you like some tea?`, `Yes, I would. / No, I wouldn't.`], [`Would they like to come?`, `Yes, they would. / No, they wouldn't.`], [`Would you rather stay?`, `Yes, I would. / I'd rather go.`]], `La respuesta repite would.`) })
		],
		remember: [`I'd like (a / to) = quisiera; Would you like…? = ofrecer; I'd love to = aceptar.`, `I'd rather + verbo base (sin to).`],
		vocab: `an invitation = invitación
to accept = aceptar
to refuse = rechazar
to join = unirse
busy = ocupado
to prefer = preferir
a table for two = una mesa para dos
to order = pedir (comida)
tea = té
a movie = película`,
		table: { columns: [`para…`, `frase`, `ejemplo`], rows: [[`pedir`, `I'd like…`, `I'd like a coffee.`], [`ofrecer`, `Would you like…?`, `Would you like some tea?`], [`aceptar`, `I'd love to.`, `I'd love to come!`], [`preferir`, `I'd rather…`, `I'd rather stay home.`]] },
		context: [`Would you like to go to the movies on Friday? – I'd love to, but I have to work. I'd rather go on Saturday. Is that OK?`, `¿Quieres ir al cine el viernes? – Me encantaría, pero tengo que trabajar. Prefiero ir el sábado. ¿Te parece bien?`],
		mistakes: [[`I'd rather to stay home.`, `I'd rather stay home.`, `Después de rather va el verbo base, sin to.`], [`I'd like that you come.`, `I'd like you to come.`, `En inglés: I'd like + persona + to + verbo.`]],
		s: `____ you like some coffee? | Would | Do, Are, Will | ¿Quieres un café? | Para ofrecer con cortesía: Would you like…?
____ you like to come to my party? | Would | Will, Are, Is | ¿Te gustaría venir a mi fiesta? | Para invitar con cortesía: Would you like to…?
I ____ like a table for two, please. | would / 'd | do, will, am | Quisiera una mesa para dos, por favor. | Pedir con cortesía: I'd like.
I'd like ____ a taxi, please. | to order | order, ordering, ordered | Quisiera pedir un taxi, por favor. | I'd like + to + verbo.
Would you like to go to the movies? – I'd love ____! | to | go, going, for | ¿Quieres ir al cine? – ¡Me encantaría! | La respuesta es I'd love to.
Would you like to have dinner on Friday? – I'd love to, but I ____. I'm busy. | can't | don't, am not, didn't | ¿Quieres cenar el viernes? – Me encantaría, pero no puedo. Estoy ocupado. | Para rechazar con razón: I'd love to, but I can't.
I'd ____ stay home tonight than go out. | rather | better, prefer, like | Prefiero quedarme en casa esta noche que salir. | I'd rather + verbo + than + verbo.
Would you rather have tea ____ coffee? | or | than, to, and | ¿Prefieres té o café? | Una elección se pregunta con or.
I'd rather ____ at home. | stay | to stay, staying, stayed | Prefiero quedarme en casa. | Después de rather va el verbo base.
Would you like coffee or tea? – I'd ____ have tea, please. | rather | much, prefer, like | ¿Quiere café o té? – Prefiero té, por favor. | I'd rather + verbo base.
What would you ____ to drink? | like | liking, likes, to like | ¿Qué le gustaría beber? | What would you like?
____ you like to sit by the window? – Yes, please. | Would | Will, Are, Is | ¿Quiere sentarse junto a la ventana? – Sí, por favor. | Para ofrecer con cortesía: Would you like to…?
We'd like ____ a room for two nights. | to book | book, booking, booked | Quisiéramos reservar una habitación por dos noches. | We'd like + to + verbo.
Would you like to come? – I'd love to, ____ I have to work. | but | and, so, because | ¿Quieres venir? – Me encantaría, pero tengo que trabajar. | But introduce la excusa.
I ____ rather not talk about it. | would / 'd | do, will, am | Prefiero no hablar de ello. | I'd rather not + verbo.
Would you ____ some more rice? | like | likes, liking, to like | ¿Quiere más arroz? | Would you like + nombre.
Would you like to learn English? – Yes, I ____. | would | do, will, am | ¿Te gustaría aprender inglés? – Sí. | La respuesta repite would: Yes, I would.
Would they like to join us? – No, they ____. | wouldn't / would not | don't, won't, aren't | ¿Les gustaría unirse a nosotros? – No. | Respuesta corta: No, they wouldn't.
I'd ____ to see the Grand Canyon someday. | love / like | loving, loves, to love | Me encantaría ver el Gran Cañón algún día. | I'd love / I'd like + to + verbo.
`
	}),

	listen('en_a2_2_listen_hotel', 'A call to the front desk', {
		covers: ['en22.polite-requests', 'en22.would'],
		hook: `Un huésped llama a recepción con cuatro peticiones. Todas son muy educadas, pero una cosa no funciona en su habitación.`,
		intro: `Un viajero, desde su habitación de hotel, llama a recepción y pide varias cosas con could, would you mind y I'd. La recepcionista acepta con Of course y Not at all. Esta escena sirve para oír el tono: las peticiones educadas suben un poco al final. Escucha una vez para saber qué pide y otra para apuntar los datos: el número de la habitación, las horas y lo que se rompió.`,
		tips: [
			rule(`Reconoce la petición`, `Las peticiones llegan con Could you…? Could I have…? Would you mind…? Se pide lo que falta o lo que se necesita. La respuesta típica: Certainly, Of course, No problem, Not at all.`, [[`Could you send a technician, please?`, `¿Podría enviar un técnico, por favor?`, `Could you send`], [`Certainly. I'll send one.`, `Por supuesto. Enviaré uno.`, `Certainly`]], [`«Certainly» significa…`, `por supuesto`, `quizá / nunca`, `Certainly = por supuesto, una respuesta formal.`]),
			rule(`Horas en el hotel`, `En el hotel las horas van con a.m. o p.m.: at six a.m., at six-thirty. Una wake-up call es una llamada para despertarte. Escucha primero la hora y luego a.m. o p.m.`, [[`A wake-up call at six a.m.`, `Una llamada para despertar a las seis de la mañana.`, `six a.m.`], [`A taxi at six-thirty.`, `Un taxi a las seis y media.`, `six-thirty`]], [`«Six-thirty» es…`, `las seis y media`, `las seis y treinta minutos antes / las tres`, `Thirty = media en la hora: 6:30.`], { visual: { kind: `moves`, caption: `Mañana de Ben, en orden.`, moves: [{ label: `6:00 a.m.`, de: [`Wake-up call`] }, { label: `6:30 a.m.`, de: [`Taxi to the airport`] }, { label: `9:00 a.m.`, de: [`Flight`] }, { label: `Today`, de: [`Pay by credit card`] }] } }),
			rule(`No funciona`, `Para decir que algo no funciona: It doesn't work. The air conditioner doesn't work. The TV is broken. Escucha la cosa y después la acción.`, [[`The air conditioner doesn't work.`, `El aire acondicionado no funciona.`, `doesn't work`], [`The TV is broken.`, `El televisor está roto.`, `is broken`]], [`«It doesn't work» significa…`, `no funciona`, `no trabaja / no hay`, `Work también es «funcionar».`])
		],
		vocab: `the front desk = recepción
a room = habitación
the air conditioner = aire acondicionado
a technician = técnico
a towel = toalla
a wake-up call = llamada para despertar
a taxi = taxi
an airport = aeropuerto
a lobby = vestíbulo
a credit card = tarjeta de crédito`,
		remember: [`Could you…? / Would you mind…? = pedir con cortesía.`, `It doesn't work = no funciona; Certainly = por supuesto.`],
		exam: EXAM_LISTEN,
		speakers: { Maria: 'female', Ben: 'male' },
		passageTitle: 'A call to the front desk',
		text: `Maria: Front desk, this is Maria. How can I help you?
Ben: Hello, Maria. This is Ben Reed in room three-twelve. I have a few requests.
Maria: Of course, Mr. Reed. Go ahead.
Ben: First, the air conditioner in my room doesn't work. Could you send a technician, please?
Maria: I'm very sorry about that. A technician will come in ten minutes.
Ben: Thank you. Second, could I have two more towels?
Maria: Certainly. I'll send them with the technician.
Ben: Great. I'm leaving tomorrow morning. Could I have a wake-up call at six?
Maria: No problem. At six a.m. Would you like breakfast in your room?
Ben: I'd love that, but I don't have time. I'd rather have a coffee in the lobby.
Maria: The coffee bar in the lobby opens at five-thirty.
Ben: Perfect. And would you mind calling a taxi for six-thirty? My flight is at nine.
Maria: Not at all. Is it the airport? It takes about forty minutes if there isn't much traffic.
Ben: That's fine. One last thing. May I pay now by credit card? Then I won't have to wait tomorrow.
Maria: Of course. Please come to the desk any time today.
Ben: Thank you very much, Maria. You've been very helpful.
Maria: My pleasure, Mr. Reed. Have a good evening.`,
		tr: `Maria: Recepción, habla Maria. ¿En qué puedo ayudarle?
Ben: Hola, Maria. Soy Ben Reed, de la habitación trescientos doce. Tengo algunas peticiones.
Maria: Por supuesto, señor Reed. Dígame.
Ben: Primero, el aire acondicionado de mi habitación no funciona. ¿Podría enviar a un técnico, por favor?
Maria: Lo siento mucho. Un técnico llegará en diez minutos.
Ben: Gracias. Segundo, ¿podría darme dos toallas más?
Maria: Por supuesto. Se las enviaré con el técnico.
Ben: Perfecto. Me voy mañana por la mañana. ¿Podría tener una llamada despertador a las seis?
Maria: Sin problema. A las seis de la mañana. ¿Quiere desayunar en la habitación?
Ben: Me encantaría, pero no tengo tiempo. Prefiero tomar un café en el vestíbulo.
Maria: La cafetería del vestíbulo abre a las cinco y media.
Ben: Perfecto. Y ¿le importaría llamar a un taxi para las seis y media? Mi vuelo es a las nueve.
Maria: Para nada. ¿Es al aeropuerto? Tarda unos cuarenta minutos si no hay mucho tráfico.
Ben: Está bien. Una última cosa. ¿Puedo pagar ahora con tarjeta de crédito? Así no tendré que esperar mañana.
Maria: Claro. Venga al mostrador cuando quiera hoy.
Ben: Muchas gracias, Maria. Ha sido muy amable.
Maria: Un placer, señor Reed. Que tenga buena noche.`,
		q: `Which room is Ben in? | two-twelve | three-twenty | *three-twelve || «This is Ben Reed in room three-twelve.» || ¿En qué habitación está Ben?
What doesn't work in his room? | the TV | *the air conditioner | the shower || «The air conditioner in my room doesn't work.» || ¿Qué no funciona en su habitación?
Who will come in ten minutes? | *a technician | the manager | a taxi driver || «A technician will come in ten minutes.» || ¿Quién llegará en diez minutos?
What else does Ben ask for? | a pillow | a new key | *two more towels || «Could I have two more towels?» || ¿Qué más pide Ben?
Who will bring the towels? | Ben | *the technician | the taxi driver || «I'll send them with the technician.» || ¿Quién llevará las toallas?
When is Ben leaving? | *tomorrow morning | tonight | next week || «I'm leaving tomorrow morning.» || ¿Cuándo se va Ben?
What time is the wake-up call? | five-thirty | nine a.m. | *six a.m. || «At six a.m.» || ¿A qué hora es la llamada para despertar?
What does Ben prefer for breakfast? | breakfast in his room | *a coffee in the lobby | a big restaurant || «I'd rather have a coffee in the lobby.» || ¿Qué prefiere Ben para el desayuno?
When does the coffee bar in the lobby open? | *at five-thirty | at six | at nine || «…opens at five-thirty.» || ¿Cuándo abre la cafetería del vestíbulo?
What time does Ben want the taxi? | six | seven | *six-thirty || «…calling a taxi for six-thirty.» || ¿A qué hora quiere Ben el taxi?
What time is his flight? | six-thirty | *nine | forty minutes || «My flight is at nine.» || ¿A qué hora es su vuelo?
How long is the drive to the airport? | *about forty minutes | ten minutes | two hours || «It takes about forty minutes.» || ¿Cuánto dura el trayecto al aeropuerto?
How does Ben want to pay? | by cash | by check | *by credit card || «May I pay now by credit card?» || ¿Cómo quiere pagar Ben?
Why does Ben want to pay now? | The card is old. | *He doesn't want to wait tomorrow. | It is cheaper. || «Then I won't have to wait tomorrow.» || ¿Por qué quiere pagar ahora Ben?`
	}),

	fill('en_a2_2_clothes', "La ropa y las compras", {
		match: `shirt
sweater
jacket
pants
sneakers
skirt
socks
scarf
fitting room`,
		covers: ['en22.clothes'],
		hook: `Pants, sneakers, sweater: en Estados Unidos la ropa tiene otros nombres. Y «le queda bien» puede ser fit o suit, que no son lo mismo.`,
		intro: `Para comprar ropa necesitas dos grupos de palabras: las prendas y las frases de la tienda. Los pantalones, las gafas, las tijeras y los zapatos son plurales en inglés: a pair of pants, a pair of shoes. Y hay una diferencia importante: fit significa que la talla es la correcta; suit significa que te sienta bien, que te favorece. Una camisa puede fit pero no suit. En Estados Unidos se dice pants (en inglés británico: trousers), sneakers (trainers) y sweater (jumper).`,
		tips: [
			rule(`A pair of…`, `Las prendas con dos partes son plurales: pants, jeans, shorts, glasses, shoes. Para contar una: a pair of pants, two pairs of shoes. Se dice These pants are… (no «this pant is»).`, [[`I need a pair of jeans.`, `Necesito unos jeans.`, `a pair of jeans`], [`These pants are new.`, `Estos pantalones son nuevos.`, `These pants are`]], [`Unos zapatos: a ____ of shoes.`, `pair`, `couple / set`, `Se dice a pair of shoes.`], { trap: `«This pant» no existe: pants es siempre plural: these pants, my pants.`, visual: pairs(`español`, `English (EE. UU.)`, [[`pantalones`, `pants (británico: trousers)`], [`zapatillas deportivas`, `sneakers (británico: trainers)`], [`suéter`, `sweater (británico: jumper)`], [`un par de calcetines`, `a pair of socks`]], `Palabras de Estados Unidos y el par de prendas.`) }),
			rule(`Fit y suit`, `It fits me = la talla es la correcta. It suits you = te queda bien, te favorece. Un abrigo puede fit y no suit. Si dices The color suits you, hablas del color; si dices It fits, hablas de la talla. En pregunta: How does it fit?`, [[`It doesn't fit. It's the wrong size.`, `No me queda. Es otra talla.`, `doesn't fit`], [`Blue suits you!`, `¡El azul te sienta bien!`, `suits you`]], [`El color te favorece: Blue ____ you.`, `suits`, `fits / wears`, `Suit = favorecer; fit = talla correcta.`], { visual: pairs(`verbo`, `significa`, [[`it fits`, `la talla es correcta`], [`it suits you`, `te favorece`], [`it matches`, `combina con otra cosa`], [`it looks good on you`, `te queda bien (en general)`]], `Tres cosas distintas que en español se dicen «queda bien».`) }),
			rule(`Probar, talla y precio`, `Try on = probarse. The fitting room es el probador. What size are you? Do you have this in a medium? Precio: How much is it? / How much are they? Rebajas: It's on sale = está en oferta. Devolución: a refund, a receipt (el recibo).`, [[`Can I try this on?`, `¿Puedo probármelo?`, `try this on`], [`The jacket is on sale. How much is it?`, `La chaqueta está en oferta. ¿Cuánto cuesta?`, `on sale,How much`]], [`Quieres un reembolso: I'd like a ____.`, `refund`, `refuse / reform`, `Un reembolso se dice a refund.`]),
			rule(`Plurales y cuánto cuesta`, `Con precios: ten dollars (siempre plural), pero a ten-dollar shirt (singular, con guion). How much is it? para uno; How much are they? para varias prendas. Pagar: cash (efectivo), credit card.`, [[`These shoes are forty dollars.`, `Estos zapatos cuestan cuarenta dólares.`, `forty dollars`], [`It's a forty-dollar shirt.`, `Es una camisa de cuarenta dólares.`, `forty-dollar`]], [`Preguntas por unos zapatos: How much ____ they?`, `are`, `is / does`, `Shoes es plural: are.`])
		],
		remember: [`pants, jeans, shoes: plural; a pair of…`, `fit = talla; suit = te favorece; try on = probarse.`],
		vocab: `a shirt = camisa
a sweater = suéter
a jacket = chaqueta
pants = pantalones
sneakers = zapatillas deportivas
a skirt = falda
a dress = vestido
socks = calcetines
a scarf = bufanda
a fitting room = probador
a size = talla
a receipt = recibo
a refund = reembolso
on sale = en oferta`,
		table: { columns: [`EE. UU.`, `inglés británico`, `español`], rows: [[`pants`, `trousers`, `pantalones`], [`sneakers`, `trainers`, `zapatillas`], [`sweater`, `jumper`, `suéter`], [`fitting room`, `changing room`, `probador`]] },
		context: [`I'm looking for a pair of jeans. Can I try these on? – The fitting room is over there. – They fit well, and they're on sale. How much are they?`, `Busco unos jeans. ¿Puedo probármelos? – El probador está allí. – Me quedan bien y están en oferta. ¿Cuánto cuestan?`],
		mistakes: [[`This pant is new.`, `These pants are new.`, `Pants es plural: these pants are.`], [`The color fits me.`, `The color suits me.`, `Fit es la talla; suit, que te favorece.`]],
		s: `I'm looking for a ____ of jeans. | pair | pare, couple, set | Busco unos jeans. | Los jeans se cuentan con a pair of.
These pants ____ new. | are | is, am, be | Estos pantalones son nuevos. | Pants es plural: are.
Can I ____ these shoes on? | try | test, check, taste | ¿Puedo probarme estos zapatos? | Probarse es try on.
Where is the ____ room? | fitting / dressing | fixing, trying, wearing | ¿Dónde está el probador? | El probador es the fitting room.
What ____ are you? – I'm a medium. | size | number, measure, tall | ¿Qué talla eres? – Soy una mediana. | La talla es size.
It's the wrong size. It doesn't ____ me. | fit | suit, wear, match | Es otra talla. No me queda. | Si es la talla, se usa fit.
Blue ____ you! It's a great color on you. | suits | fits, wears, matches | ¡El azul te sienta bien! Es un gran color en ti. | Si te favorece, se usa suits.
Look! The sweater is ____ sale. | on | in, at, for | ¡Mira! El suéter está en oferta. | En oferta es on sale.
I want to return this shirt. Do you have the ____? | receipt | recipe, reception, receiver | Quiero devolver esta camisa. ¿Tiene el recibo? | Recibo = receipt; recipe es de cocina.
I'd like a ____. This jacket has a hole. | refund | refuse, reform, refill | Quiero un reembolso. Esta chaqueta tiene un agujero. | Reembolso = refund.
Wear a warm coat and a ____ around your neck. | scarf | belt, sock, shoe | Ponte un abrigo grueso y una bufanda en el cuello. | La bufanda es scarf.
I wear ____ on my feet before my shoes. | socks | gloves, belts, scarves | Me pongo calcetines antes de los zapatos. | Los calcetines se llaman socks.
These shoes are my size. How ____ are they? | much | many, long, old | Estos zapatos son de mi talla. ¿Cuánto cuestan? | Precio: how much.
Do you take credit cards? – Yes, or you can pay in ____. | cash | cashier, cache, chest | ¿Aceptan tarjetas? – Sí, o puede pagar en efectivo. | Efectivo = cash.
I run in my ____. | sneakers | sandals, boots, slippers | Corro con mis zapatillas deportivas. | Para correr: sneakers.
It's winter. I need a warm ____. | sweater | shorts, sandals, T-shirt | Es invierno. Necesito un suéter calentito. | En invierno un sweater abriga.
These pants are on sale. They cost only ten ____. | dollars | dollar, dollares, dollar's | Estos pantalones están en oferta. Cuestan solo diez dólares. | Después de ten: dollars en plural.
My size is medium. This shirt is small. Do you have a ____ one? | bigger / larger | more big, biggest, big | Mi talla es mediana. Esta camisa es pequeña. ¿Tiene una más grande? | Comparativo: bigger o larger.
I like those boots. How much ____ they? | are | is, do, does | Me gustan esas botas. ¿Cuánto cuestan? | Boots es plural: are.
`
	}),

	listen('en_a2_2_listen_clothes', 'In a clothing store', {
		covers: ['en22.clothes', 'en22.polite-requests'],
		hook: `Laura busca una chaqueta de invierno. La talla no es la correcta, pero el color le queda perfecto. ¿Y el precio?`,
		intro: `Una clienta y un dependiente en una tienda de ropa de Estados Unidos. Hay tallas, un probador, una oferta y una pregunta sobre devoluciones. Escucha primero para saber qué compra Laura y qué problema tiene la chaqueta. Después busca los datos: la talla, el precio antes y después de la oferta, y cuántos días tiene para devolver algo. Los precios se dicen con dollars; los centavos, con cents.`,
		tips: [
			rule(`Tallas y probador`, `El dependiente pregunta What size are you? o Would you like to try it on? Las tallas de ropa son small, medium, large. Para pedir otra: Do you have a large? Escucha la talla que se dice al final.`, [[`What size are you? – I'm a medium.`, `¿Qué talla eres? – Soy mediana.`, `What size,medium`], [`Do you have a large?`, `¿Tiene una grande?`, `a large`]], [`«Medium» es una talla…`, `mediana`, `pequeña / grande`, `Medium = mediana.`]),
			rule(`Descuentos: percent off`, `Una oferta se dice thirty percent off (el treinta por ciento de descuento). El precio normal es the regular price y el de oferta, the sale price. Apunta los dos precios y haz la cuenta.`, [[`It's on sale: thirty percent off.`, `Está en oferta: un treinta por ciento de descuento.`, `thirty percent off`], [`It was a hundred dollars, now it's seventy.`, `Costaba cien dólares, ahora cuesta setenta.`, `was,now`]], [`«Thirty percent off» significa…`, `un 30 % de descuento`, `un 30 % más caro / treinta dólares`, `Percent off = descuento.`], { visual: pairs(`precio`, `cuánto`, [[`regular price`, `$100`], [`30 % off`, `-$30`], [`sale price`, `$70`]], `Cien dólares con el 30 % de descuento.`) }),
			rule(`Devoluciones`, `La tienda dice cuántos días tienes para devolver: You have thirty days. Necesitas el receipt (recibo). Entonces te dan un refund. Escucha el número de días y qué hace falta.`, [[`Keep the receipt and you will get a refund.`, `Guarda el recibo y te devolverán el dinero.`, `receipt,refund`], [`You have thirty days.`, `Tienes treinta días.`, `thirty days`]], [`«A refund» es…`, `el dinero devuelto`, `un regalo / una talla`, `Refund = reembolso.`])
		],
		vocab: `a size = talla
a fitting room = probador
a jacket = chaqueta
a pair of jeans = unos jeans
sneakers = zapatillas deportivas
a shoulder = hombro
percent off = por ciento de descuento
a receipt = recibo
a refund = reembolso
a price = precio`,
		remember: [`small, medium, large = tallas; try on = probarse.`, `percent off = descuento; receipt + refund = devolución.`],
		exam: EXAM_LISTEN,
		speakers: { Laura: 'female', Tom: 'male' },
		passageTitle: 'In a clothing store',
		text: `Laura: Excuse me. Can you help me? I'm looking for a winter jacket.
Tom: Of course. What size are you?
Laura: I'm a medium.
Tom: Here's a nice one in dark blue. Would you like to try it on?
Laura: Yes, please. Where's the fitting room?
Tom: Over there, next to the shoes.
Laura: It's a little small in the shoulders. Do you have a large?
Tom: Yes, here you are. How does it fit?
Laura: It fits very well. What do you think? Does it suit me?
Tom: Blue suits you. And it's on sale this week: thirty percent off.
Laura: Great. How much is it?
Tom: It was one hundred dollars, so now it's seventy.
Laura: That's a good price. I'd also like a pair of sneakers, size eight.
Tom: The sneakers are over here. Would you like to try them on?
Laura: No, thank you. I'll take them. How much are they?
Tom: Forty dollars. Would you like to pay in cash or by card?
Laura: By card. And if the jacket doesn't fit at home, can I return it?
Tom: Yes. You have thirty days. Keep the receipt and you will get a refund.
Laura: Perfect. Thank you for your help!`,
		tr: `Laura: Disculpe. ¿Puede ayudarme? Busco una chaqueta de invierno.
Tom: Claro. ¿Qué talla es usted?
Laura: Soy mediana.
Tom: Esta es muy bonita, en azul oscuro. ¿Quiere probársela?
Laura: Sí, por favor. ¿Dónde está el probador?
Tom: Allí, junto a los zapatos.
Laura: Me queda un poco pequeña en los hombros. ¿Tiene una grande?
Tom: Sí, aquí tiene. ¿Cómo le queda?
Laura: Me queda muy bien. ¿Qué le parece? ¿Me favorece?
Tom: El azul le sienta bien. Y está en oferta esta semana: un treinta por ciento de descuento.
Laura: Estupendo. ¿Cuánto cuesta?
Tom: Costaba cien dólares, así que ahora cuesta setenta.
Laura: Es un buen precio. También quiero unas zapatillas deportivas, talla ocho.
Tom: Las zapatillas están aquí. ¿Quiere probárselas?
Laura: No, gracias. Me las llevo. ¿Cuánto cuestan?
Tom: Cuarenta dólares. ¿Quiere pagar en efectivo o con tarjeta?
Laura: Con tarjeta. Y si la chaqueta no me queda bien en casa, ¿puedo devolverla?
Tom: Sí. Tiene treinta días. Guarde el recibo y le devolverán el dinero.
Laura: Perfecto. ¡Gracias por su ayuda!`,
		q: `What does Laura want to buy first? | *a winter jacket | a pair of jeans | a scarf || «I'm looking for a winter jacket.» || ¿Qué quiere comprar Laura primero?
What size is Laura? | small | large | *medium || «I'm a medium.» || ¿Qué talla es Laura?
What color is the first jacket? | red | *dark blue | black || «Here's a nice one in dark blue.» || ¿De qué color es la primera chaqueta?
Where is the fitting room? | *next to the shoes | next to the door | upstairs || «Over there, next to the shoes.» || ¿Dónde está el probador?
What is the problem with the first jacket? | It is very long. | It is dirty. | *It is small in the shoulders. || «It's a little small in the shoulders.» || ¿Cuál es el problema de la primera chaqueta?
What size does Laura ask for next? | a small | *a large | an extra large || «Do you have a large?» || ¿Qué talla pide Laura después?
How does the new jacket fit? | *It fits very well. | It is big. | It is small. || «It fits very well.» || ¿Cómo le queda la nueva chaqueta?
What does Tom say about the color? | It is very dark. | It is old. | *Blue suits her. || «Blue suits you.» || ¿Qué dice Tom del color?
How much is the discount? | ten percent | *thirty percent | fifty percent || «Thirty percent off.» || ¿De cuánto es el descuento?
What is the sale price of the jacket? | *seventy dollars | one hundred dollars | thirty dollars || «It was one hundred dollars, so now it's seventy.» || ¿Cuál es el precio de oferta de la chaqueta?
What size sneakers does Laura want? | six | seven | *eight || «A pair of sneakers, size eight.» || ¿Qué número de zapatillas quiere Laura?
How much are the sneakers? | thirty dollars | *forty dollars | fifty dollars || «Forty dollars.» || ¿Cuánto cuestan las zapatillas?
How does Laura pay? | *by card | in cash | by check || «By card.» || ¿Cómo paga Laura?
How many days does Laura have to return the jacket? | ten | sixty | *thirty || «You have thirty days.» || ¿Cuántos días tiene Laura para devolver la chaqueta?`
	}),

	hunt('en_a2_2_hunt_kids_room', "El cuarto de los niños", 'quest_a2_2_suchbild_kinderzimmer', spots(`a rug = alfombra
a closet = armario @ wardrobe
a bed = cama
a play tent = tienda de campaña de juguete
a shelf = estante
a desk = escritorio
a chair = silla
a curtain = cortina
a window = ventana
a comforter = edredón @ duvet
a pillow = almohada
a kite = cometa
a toy airplane = avión de juguete @ toy aeroplane
a globe = globo terráqueo
a rocket = cohete
a doll = muñeca
a desk lamp = lámpara de escritorio
a pencil cup = vaso de lápices @ pencil pot
a backpack = mochila
a wastebasket = papelera @ wastepaper basket
a teddy bear = osito de peluche
a chalkboard = pizarra
a toy chest = baúl de juguetes
a scooter = patinete
a guitar = guitarra
a rocking horse = caballito mecedor
a toy train = tren de juguete
a picture book = libro ilustrado
a jigsaw puzzle = rompecabezas
a ball = pelota
a drum = tambor
a toy car = carrito de juguete`), {
		covers: ['en22.vocabulary'],
		hook: `Un cuarto de niños con más de treinta cosas: toca cada una, y después di dónde está.`,
		intro: `Un juego de buscar: el cuarto de dos niños, lleno de juguetes y de cosas del colegio. La tarjeta dice «Find a lamp.» y tú tocas la lámpara en el dibujo. Cada acierto deja una marca. En la siguiente ronda se esconde el artículo y tú eliges a, an o some. Después puedes decir dónde está cada cosa y de qué color es. Tocar la pared vacía no cuesta nada.`,
		tips: [
			rule(`a, an o some`, `Se elige por el sonido: an umbrella, a rug. Para cosas que van en plural o no se cuentan, some: some blocks. Cuenta con a o an los juguetes sueltos: a doll, a drum, an airplane.`, [[`a drum, a doll`, `un tambor, una muñeca`, `a drum,a doll`], [`an airplane`, `un avión`, `an airplane`]], [`____ airplane`, `an`, `a / some`, `Airplane empieza con sonido de vocal. Pero a toy airplane: toy empieza con consonante.`]),
			rule(`Dos nombres juntos`, `En inglés un nombre puede describir a otro: a toy car, a toy train, a teddy bear. El primero no lleva plural: two toy cars, no «two toys cars». Son palabras compuestas; apréndelas como una sola.`, [[`a toy car, a toy train`, `un carrito, un tren de juguete`, `toy car,toy train`], [`two toy cars`, `dos carritos de juguete`, `toy cars`]], [`Dos trenes de juguete: two toy ____.`, `trains`, `train / trainses`, `Solo el último nombre lleva plural.`]),
			rule(`Colores y posición`, `Después de tocar, puedes decir: The rug is on the floor. The lamp is on the desk. The ball is under the bed. Usa on, in, under, next to. Con el color antes del nombre: a red kite.`, [[`The teddy bear is on the bed.`, `El osito está sobre la cama.`, `on the bed`], [`There is a red kite near the window.`, `Hay una cometa roja cerca de la ventana.`, `a red kite`]], [`El balón está ____ de la cama. (debajo)`, `under`, `on / in`, `Under = debajo de.`])
		],
		remember: [`a + consonante, an + vocal; some para plurales.`, `Dos nombres juntos: solo el último lleva plural.`]
	}),

	hunt('en_a2_2_hunt_cafe', "El café", 'quest_a2_2_suchbild_cafe', spots(`a counter = mostrador
a refrigerator = refrigerador @ fridge
a bench = banco
a sofa = sofá
a table = mesa
a bar stool = taburete
a ceiling fan = ventilador de techo
a pendant lamp = lámpara colgante
a wall clock = reloj de pared
a radio = radio
a coffee machine = máquina de café
a toaster = tostadora
a sink = fregadero
a faucet = grifo @ tap
a cutting board = tabla de cortar @ chopping board
a pretzel = pretzel
a kettle = hervidor
a cake = pastel
a cash register = caja registradora
a telephone = teléfono
a potted plant = planta en maceta
an umbrella stand = paragüero
an umbrella = paraguas
a trash can = bote de basura @ bin
a tray = bandeja
a teapot = tetera
a cup = taza
a sugar bowl = azucarera
a vase = jarrón
a glass = vaso
a milk pitcher = jarrita de leche @ milk jug
a croissant = cruasán`), {
		covers: ['en22.vocabulary', 'en22.polite-requests'],
		hook: `Un café con más de treinta cosas: pide como en una cafetería de verdad, con could, can y would like.`,
		intro: `Un juego de buscar en un pequeño café: la barra, la máquina de café, los pasteles y las mesas. La tarjeta dice «Find a lamp.» y tú tocas la lámpara en el dibujo. Más adelante se esconde el artículo y eliges a, an o some. Mientras juegas, practica cómo se pide en un café: I'd like a coffee, please. Could I have a croissant? Can I pay by card? Es una buena ocasión para decir las palabras en voz alta.`,
		tips: [
			rule(`Pedir en un café`, `Con I'd like o Could I have…? pides con cortesía: I'd like a coffee, please. Could I have a croissant? Si quieres pagar: Can I pay by card? Para llevar: to go (para llevar, en EE. UU.).`, [[`I'd like a coffee, please.`, `Quisiera un café, por favor.`, `I'd like`], [`Could I have a croissant?`, `¿Me da un cruasán?`, `Could I have`]], [`Pides un café con cortesía: I'd ____ a coffee, please.`, `like`, `want / wants`, `I'd like es la forma cortés.`]),
			rule(`a o an en la cafetería`, `Vocal: an umbrella, an urn. Consonante: a cup, a cake, a pretzel. Con cosas que no se cuentan, sin artículo o con some: some coffee, some sugar.`, [[`a cup of coffee`, `una taza de café`, `a cup`], [`an umbrella stand`, `un paragüero`, `an umbrella`]], [`____ umbrella stand`, `an`, `a / some`, `Umbrella empieza con vocal.`]),
			rule(`Dónde está cada cosa`, `Describe lo que ves: The cake is on the counter. The fan is on the ceiling. The sugar bowl is next to the teapot. Usa on, in, next to, behind, in front of.`, [[`The cake is on the counter.`, `El pastel está en el mostrador.`, `on the counter`], [`The sugar is next to the teapot.`, `El azúcar está al lado de la tetera.`, `next to`]], [`La tetera está ____ el azúcar.`, `next to`, `on / at`, `Next to = al lado de.`])
		],
		remember: [`I'd like… / Could I have…? para pedir con cortesía.`, `a + consonante, an + vocal.`]
	}),

	fill('en_a2_2_describing', "Describir personas", {
		match: `thin
curly
straight
beard
shy
funny
lazy
generous
hard-working`,
		covers: ['en22.describing'],
		hook: `What does she look like? y What is she like? son dos preguntas distintas: una es el aspecto y otra es el carácter.`,
		intro: `Para describir a una persona hay tres preguntas parecidas que significan cosas distintas. What does she look like? pregunta por el aspecto (tall, curly hair). What is she like? pregunta por el carácter (friendly, shy). What does she like? pregunta por sus gustos (music, tennis). Para el pelo y los ojos se usa have (she has curly hair, he has blue eyes), no be. Las gafas se llevan: she wears glasses. Y los adjetivos no tienen plural: two tall girls.`,
		tips: [
			rule(`Tres preguntas, tres respuestas`, `What does she look like? → She's tall and thin. (aspecto) What is she like? → She's friendly and funny. (carácter) What does she like? → She likes music. (gustos) La primera lleva look like; la segunda, is like; la tercera, like como verbo.`, [[`What does he look like? – He's tall with dark hair.`, `¿Cómo es físicamente? – Es alto y de pelo oscuro.`, `look like`], [`What is he like? – He's very kind.`, `¿Cómo es de carácter? – Es muy amable.`, `is he like`]], [`¿Cómo es tu hermana de carácter? What ____ she like?`, `is`, `does / looks`, `What is she like? pide el carácter.`], { trap: `«What is she like?» no pregunta si le gusta algo: eso es What does she like?`, visual: pairs(`pregunta`, `qué responde`, [[`What does she look like?`, `su aspecto: tall, curly hair`], [`What is she like?`, `su carácter: friendly, shy`], [`What does she like?`, `sus gustos: music, tennis`]], `Tres preguntas, tres respuestas distintas.`) }),
			rule(`Pelo, ojos y gafas`, `El pelo y los ojos se tienen: She has long, curly hair. He has blue eyes. Las gafas y la ropa se llevan: She wears glasses. Altura y complexión se dicen con be: He is tall. She is thin. La barba se tiene: He has a beard.`, [[`She has long curly hair and wears glasses.`, `Tiene el pelo largo y rizado y lleva gafas.`, `has,wears`], [`He is tall and has a beard.`, `Es alto y tiene barba.`, `is tall,has a beard`]], [`Tiene los ojos azules: She ____ blue eyes.`, `has`, `is / wears`, `Los ojos se tienen: has blue eyes.`], { visual: pairs(`parte`, `verbo`, [[`hair, eyes, a beard`, `has`], [`glasses, a hat`, `wears`], [`tall, short, thin`, `is`], [`young, old`, `is`]], `Cada rasgo, su verbo.`) }),
			rule(`Look like y look + adjetivo`, `Look like + nombre compara: He looks like his father. Look + adjetivo describe lo que se ve: You look tired. She looks happy. Look like con un adjetivo no se usa: «You look like tired» está mal.`, [[`He looks like his father.`, `Se parece a su padre.`, `looks like`], [`You look tired.`, `Te ves cansado.`, `look tired`]], [`Se parece a su madre: She ____ her mother.`, `looks like`, `looks / is like`, `Se parece = looks like + nombre.`]),
			rule(`Adjetivos de carácter`, `friendly (amable, sociable), shy (tímido), funny (gracioso), kind (amable, bondadoso), lazy (perezoso), hard-working (trabajador), generous (generoso), honest (honesto). Los adjetivos no tienen plural: two shy boys. Ojo: kind no es «tipo».`, [[`She's shy but very kind.`, `Es tímida pero muy amable.`, `shy,kind`], [`They are hard-working people.`, `Son gente trabajadora.`, `hard-working`]], [`Alguien que nunca habla en clase es…`, `shy`, `funny / lazy`, `Shy = tímido.`])
		],
		remember: [`look like = aspecto; is like = carácter; like (verbo) = gustos.`, `Pelo y ojos: has. Gafas: wears. Altura: is.`],
		vocab: `tall = alto
short = bajo
thin = delgado
curly = rizado
straight = liso
a beard = barba
friendly = amable, sociable
shy = tímido
funny = gracioso
kind = amable, bondadoso
lazy = perezoso
generous = generoso
honest = honesto
hard-working = trabajador`,
		table: { columns: [`pregunta`, `respuesta`, `ejemplo`], rows: [[`What does she look like?`, `aspecto`, `She's tall with long hair.`], [`What is she like?`, `carácter`, `She's friendly.`], [`What does she like?`, `gustos`, `She likes music.`]] },
		context: [`My cousin Sam is tall and thin. He has short dark hair and wears glasses. He's very funny and kind, but a little shy. He likes music and plays the guitar.`, `Mi primo Sam es alto y delgado. Tiene el pelo corto y oscuro y lleva gafas. Es muy gracioso y amable, pero un poco tímido. Le gusta la música y toca la guitarra.`],
		mistakes: [[`What is she like? – She likes tennis.`, `What does she like? – She likes tennis.`, `What is she like? pregunta por el carácter, no por los gustos.`], [`She is blue eyes.`, `She has blue eyes.`, `Los ojos se tienen: has.`]],
		s: `What does your sister look ____? – She's tall with long hair. | like | as, alike, likes | ¿Cómo es físicamente tu hermana? – Es alta y de pelo largo. | Para el aspecto: What does she look like?
What is your sister ____? – She's very kind and funny. | like | likes, alike, looking | ¿Cómo es de carácter tu hermana? – Es muy amable y graciosa. | Para el carácter: What is she like?
What does your sister ____? – She likes tennis and music. | like | likes, be like, looks | ¿Qué le gusta a tu hermana? – Le gusta el tenis y la música. | Para los gustos: What does she like?
He ____ short brown hair. | has | is, wears, does | Tiene el pelo corto y castaño. | El pelo se tiene: has.
She ____ glasses. She can't see well. | wears / has | is, makes, puts | Lleva gafas. No ve bien. | Las gafas se llevan: wears.
My grandfather ____ a beard. | has | is, wears, does | Mi abuelo tiene barba. | La barba se tiene: has.
She never talks in class. She's ____. | shy | funny, lazy, generous | Nunca habla en clase. Es tímida. | Quien no habla es shy.
He gives money to everybody. He's very ____. | generous | selfish, lazy, shy | Da dinero a todos. Es muy generoso. | Dar dinero a todos es generous.
She always tells the truth. She's ____. | honest | lazy, shy, rude | Siempre dice la verdad. Es honesta. | Decir la verdad es honest.
My brother sleeps all day and never helps. He's ____. | lazy | hard-working, generous, friendly | Mi hermano duerme todo el día y nunca ayuda. Es perezoso. | No hacer nada es lazy.
My neighbor works ten hours a day. She's very ____. | hard-working | lazy, shy, selfish | Mi vecina trabaja diez horas al día. Es muy trabajadora. | Trabajar mucho es hard-working.
He looks ____ his father. They have the same eyes. | like | as, alike, likes | Se parece a su padre. Tienen los mismos ojos. | Se parece: looks like.
You look ____. Did you sleep well? | tired | like tired, tiredly, to tire | Te ves cansada. ¿Dormiste bien? | Look + adjetivo, sin like.
She has long, ____ hair. | curly | curls, curl, curlies | Tiene el pelo largo y rizado. | Un adjetivo antes del nombre: curly.
He can touch the ceiling without a chair. He's very ____. | tall | long, high, big | Toca el techo sin silla. Es muy alto. | Una persona alta es tall.
What does he look like? – He's ____ with dark hair. | tall | funny, kind, generous | ¿Cómo es físicamente? – Es alto y de pelo oscuro. | La pregunta de aspecto se responde con tall, no con el carácter.
She has blue ____. | eyes | eye, an eye, eyed | Tiene los ojos azules. | Eyes es plural: blue eyes.
They are two ____ girls. | tall | talls, tallers, a tall | Son dos chicas altas. | Los adjetivos no llevan plural.
Is he tall? – No, he's ____. | short | low, shorts, shorted | ¿Es alto? – No, es bajo. | Una persona baja es short.
She always tells jokes. She's ____. | funny | serious, shy, lazy | Siempre cuenta chistes. Es graciosa. | Contar chistes es funny.`
	}),

	fill('en_a2_2_relative', 'Who, which, that, where', {
		covers: ['en22.relative'],
		hook: `En español «que» sirve para todo: la persona que, la cosa que, el lugar donde. En inglés eliges: who, which, that o where.`,
		intro: `Una oración de relativo añade información sobre un nombre: the man who lives next door («el hombre que vive al lado»). Se usa who para personas, which para cosas, where para lugares y that para personas o cosas. No repitas el sujeto después: «the man who he lives» está mal, porque who ya es el sujeto. Y el verbo concuerda con el nombre al que se refiere: the girl who lives, the girls who live. Una trampa: what no es «que»: se dice the book that I read, no «the book what I read».`,
		tips: [
			rule(`Who y that para personas`, `Who se usa para personas: the woman who called, the people who live upstairs. En el habla también vale that. El verbo después de who va con el nombre anterior: the girl who lives (singular), the girls who live (plural).`, [[`The man who lives next door is a doctor.`, `El hombre que vive al lado es médico.`, `who lives`], [`I know a woman who speaks five languages.`, `Conozco a una mujer que habla cinco idiomas.`, `who speaks`]], [`La mujer que me llamó: The woman ____ called me.`, `who`, `which / where`, `Para personas, who.`], { trap: `No repitas el sujeto: «the man who he lives» está mal. Who ya hace de sujeto.`, visual: pairs(`para…`, `usa`, [[`personas`, `who / that`], [`cosas`, `which / that`], [`lugares`, `where`], [`posesión`, `(más adelante: whose)`]], `Una palabra de relativo para cada cosa.`) }),
			rule(`Which y that para cosas`, `Which se usa para cosas: the book which I read, a phone which takes photos. That también vale para cosas y es muy común. Nunca what: «the book what I read» está mal.`, [[`This is the book which I read last week.`, `Este es el libro que leí la semana pasada.`, `which I read`], [`A dictionary is a book that explains words.`, `Un diccionario es un libro que explica palabras.`, `that explains`]], [`El libro que leí: The book ____ I read.`, `that / which`, `what / who`, `Para cosas, that o which; what no es relativo.`]),
			rule(`Where para lugares`, `Where se usa para lugares: the restaurant where we met, a place where you buy bread. No va con which solo: «the restaurant which we met» está mal. Después de where va sujeto + verbo: where we met.`, [[`That's the hotel where we stayed.`, `Ese es el hotel donde nos alojamos.`, `where we stayed`], [`A bakery is a place where you buy bread.`, `Una panadería es un lugar donde se compra pan.`, `where you buy`]], [`El lugar donde vivo: The city ____ I live.`, `where`, `who / what`, `Para lugares, where.`]),
			rule(`Definir con una oración de relativo`, `Muchas definiciones usan relativo: A teacher is a person who teaches. A key is a thing that opens a door. A library is a place where you borrow books. Es una buena manera de explicar una palabra que no sabes.`, [[`A teacher is a person who teaches.`, `Un profesor es una persona que enseña.`, `a person who`], [`A key is a thing that opens a door.`, `Una llave es una cosa que abre una puerta.`, `a thing that`]], [`Una biblioteca es un lugar ____ prestan libros.`, `where`, `who / which`, `Un lugar: where.`], { visual: { kind: `bracket`, columns: [`nombre`, `relativo`, `información`], hot: [1], caption: `La oración de relativo se une al nombre.`, rows: [{ cells: [`a teacher`, `who`, `teaches students`], en: `un profesor que enseña a alumnos` }, { cells: [`a key`, `that`, `opens a door`], en: `una llave que abre una puerta` }, { cells: [`a library`, `where`, `you borrow books`], en: `una biblioteca donde se prestan libros` }] } })
		],
		remember: [`who = personas; which = cosas; that = ambos; where = lugares.`, `No repitas el sujeto ni uses what: the man who lives, the book that I read.`],
		vocab: `a neighbor = vecino
a dictionary = diccionario
a key = llave
a bakery = panadería
a library = biblioteca
to borrow = pedir prestado
to explain = explicar
a boss = jefe
noise = ruido
upstairs = arriba`,
		table: { columns: [`para…`, `relativo`, `ejemplo`], rows: [[`personas`, `who / that`, `the man who lives next door`], [`cosas`, `which / that`, `the book which I read`], [`lugares`, `where`, `the hotel where we stayed`]] },
		context: [`My neighbor is a man who works at night. He lives in the apartment which is above mine. It's the building where I grew up.`, `Mi vecino es un hombre que trabaja de noche. Vive en el apartamento que está encima del mío. Es el edificio donde crecí.`],
		mistakes: [[`The man who he lives next door is a doctor.`, `The man who lives next door is a doctor.`, `Who ya es el sujeto: no repitas he.`], [`The book what I read was good.`, `The book that I read was good.`, `What no es un relativo: usa that o which.`]],
		s: `The man ____ lives next door is a doctor. | who / that | which, where, what | El hombre que vive al lado es médico. | Para personas: who o that.
This is the book ____ I read last week. | that / which | who, where, what | Este es el libro que leí la semana pasada. | Para cosas: that o which.
The woman ____ called you is my boss. | who / that | which, where, what | La mujer que te llamó es mi jefa. | Para personas: who o that.
A teacher is a person ____ teaches students. | who / that | which, where, what | Un profesor es una persona que enseña a los alumnos. | Para personas: who o that.
A bakery is a place ____ you buy bread. | where | who, which, what | Una panadería es un lugar donde se compra pan. | Para un lugar: where.
A dictionary is a book ____ explains words. | that / which | who, where, what | Un diccionario es un libro que explica palabras. | Para cosas: that o which.
The restaurant ____ we met is closed now. | where | who, which, what | El restaurante donde nos conocimos está cerrado ahora. | Para un lugar: where.
The people ____ live upstairs make a lot of noise. | who / that | which, where, what | La gente que vive arriba hace mucho ruido. | Para personas: who o that.
The car ____ is outside is my brother's. | that / which | who, where, what | El carro que está afuera es de mi hermano. | Para una cosa: that o which.
Do you know the girl ____ is talking to Tom? | who / that | which, where, what | ¿Conoces a la chica que está hablando con Tom? | Para personas: who o that.
That's the hotel ____ we stayed last year. | where | who, which, what | Ese es el hotel donde nos alojamos el año pasado. | Para un lugar: where.
The phone ____ I bought is great. | that / which | who, where, what | El teléfono que compré es excelente. | Para cosas: that o which.
The girl who ____ next door is my friend. | lives | she lives, live, living | La chica que vive al lado es mi amiga. | Who ya es el sujeto: lives, sin repetir she.
I have a friend ____ speaks four languages. | who / that | which, where, what | Tengo un amigo que habla cuatro idiomas. | Para personas: who o that.
The city ____ I was born is very big. | where | who, which, what | La ciudad donde nací es muy grande. | Para un lugar: where.
She's the person ____ I told you about. | who / that | which, where, what | Es la persona de la que te hablé. | Para personas: who o that.
The movie ____ we saw last night was boring. | that / which | who, where, what | La película que vimos anoche fue aburrida. | Para cosas: that o which.
I don't like people ____ never say thank you. | who / that | which, where, what | No me gustan las personas que nunca dicen gracias. | Para personas: who o that.
This is the room ____ my children sleep. | where | who, which, what | Esta es la habitación donde duermen mis hijos. | Para un lugar: where.
The boy ____ broke the window ran away. | who / that | which, where, what | El niño que rompió la ventana salió corriendo. | Para personas: who o that.`
	}),

	read('en_a2_2_read_groundhog', 'The town with a weather-forecasting groundhog', {
		covers: ['en22.relative', 'en22.first-conditional', 'en22.describing'],
		hook: `Cada 2 de febrero, miles de personas viajan a un pueblo de Pensilvania para ver a un animal que, según la tradición, predice el tiempo.`,
		intro: `Punxsutawney es un pueblo pequeño de Pensilvania que cada febrero se llena de visitantes. Vienen a ver a Phil, una marmota que, según una tradición, anuncia cuánto durará el invierno. El texto usa muchas oraciones de relativo (a town where…, an animal which…, the men who…) y la estructura de if y will que ya conoces. Léelo una vez para entender la tradición y otra para responder. Busca who, which, that y where: te dicen de qué se habla.`,
		tips: [
			rule(`Busca el relativo`, `En el texto, cada who, which, that o where añade información sobre el nombre anterior: a town where about six thousand people live. Lee la frase completa antes de traducir.`, [[`The men who organize the event wear top hats.`, `Los hombres que organizan el evento llevan sombreros de copa.`, `who organize`], [`It is a town where about six thousand people live.`, `Es un pueblo donde viven unas seis mil personas.`, `where`]], [`«The men who organize…» habla de…`, `personas`, `cosas / lugares`, `Who se refiere a personas.`]),
			rule(`If y will en la tradición`, `La tradición se cuenta con if y will: If Phil sees his shadow, winter will last six more weeks. Si no la ve, la primavera llegará pronto. Recuerda: después de if va el presente.`, [[`If Phil sees his shadow, winter will last six more weeks.`, `Si Phil ve su sombra, el invierno durará seis semanas más.`, `sees,will last`], [`If he doesn't, spring will come early.`, `Si no la ve, la primavera llegará pronto.`, `doesn't,will come`]], [`«If he sees his shadow» significa…`, `si ve su sombra`, `cuando ve su sombra siempre / si vio su sombra`, `If + presente = condición posible.`], { visual: { kind: `bracket`, columns: [`If…`, `entonces…`], hot: [0], caption: `La predicción de Phil.`, rows: [{ cells: [`If Phil sees his shadow,`, `winter will last six more weeks.`], en: `Si Phil ve su sombra, el invierno durará seis semanas más.` }, { cells: [`If he doesn't see it,`, `spring will come early.`], en: `Si no la ve, la primavera llegará pronto.` }] } }),
			rule(`Palabras de la tradición`, `A groundhog es una marmota norteamericana. A shadow es una sombra. A top hat es un sombrero de copa. A forecast es un pronóstico. Una tradición es a tradition.`, [[`The groundhog sees its shadow.`, `La marmota ve su sombra.`, `groundhog,shadow`], [`a weather forecast`, `un pronóstico del tiempo`, `forecast`]], [`«A shadow» es…`, `una sombra`, `un sombrero / un pronóstico`, `Shadow = sombra.`])
		],
		vocab: `a groundhog = marmota
a shadow = sombra
a top hat = sombrero de copa
a tradition = tradición
a forecast = pronóstico
winter = invierno
spring = primavera
a hill = colina
a visitor = visitante
a club = club`,
		remember: [`who, which, that, where añaden información al nombre.`, `If + presente, will + verbo.`],
		exam: EXAM_READ,
		passageTitle: 'The town with a weather-forecasting groundhog',
		text: `Punxsutawney is a small town in Pennsylvania where about six thousand people live. On February 2 every year, thousands of visitors arrive there before sunrise. They come to see a groundhog, an animal which looks like a big squirrel. His name is Phil, and according to a tradition which started in 1887, he can predict the weather.

The ceremony takes place on a hill called Gobbler's Knob. The men who organize it belong to a club called the Inner Circle, and they wear black coats and tall top hats. When the sun comes up, they take Phil out of his home. If Phil sees his shadow, winter will last six more weeks. If he doesn't see it, spring will come early. The club says that Phil speaks a special language, and the club president, who is the only person that understands it, tells the crowd the news.

Scientists say that Phil is not a very good forecaster. But the people who live in Punxsutawney don't mind. For them, Groundhog Day is a party: there is music, food and a lot of friends and families. A famous movie about a man who lives the same day again and again made the day even more popular.

Phil lives all year in a house at the town library, a place where children can visit him. I think the town has found a very friendly way to say goodbye to winter.`,
		tr: `Punxsutawney es un pueblo pequeño de Pensilvania donde viven unas seis mil personas. El 2 de febrero de cada año, miles de visitantes llegan allí antes del amanecer. Vienen a ver a una marmota, un animal que parece una ardilla grande. Se llama Phil y, según una tradición que empezó en 1887, puede predecir el tiempo.

La ceremonia se hace en una colina llamada Gobbler's Knob. Los hombres que la organizan pertenecen a un club llamado Inner Circle, y llevan abrigos negros y sombreros de copa altos. Cuando sale el sol, sacan a Phil de su casa. Si Phil ve su sombra, el invierno durará seis semanas más. Si no la ve, la primavera llegará pronto. El club dice que Phil habla un lenguaje especial, y el presidente del club, que es la única persona que lo entiende, da la noticia a la multitud.

Los científicos dicen que Phil no es muy buen pronosticador. Pero a la gente que vive en Punxsutawney no le importa. Para ellos, el Día de la Marmota es una fiesta: hay música, comida y muchos amigos y familias. Una película famosa sobre un hombre que vive el mismo día una y otra vez hizo el día aún más popular.

Phil vive todo el año en una casa de la biblioteca del pueblo, un lugar donde los niños pueden visitarlo. Creo que el pueblo ha encontrado una manera muy amable de despedirse del invierno.`,
		q: `In which state is Punxsutawney? | Texas | *Pennsylvania | Wyoming || «…a small town in Pennsylvania.» || ¿En qué estado está Punxsutawney?
About how many people live there? | *six thousand | sixty | six hundred || «…where about six thousand people live.» || ¿Cuántas personas viven allí más o menos?
What is Phil? | a bear | a dog | *a groundhog || «…a groundhog, an animal which looks like a big squirrel.» || ¿Qué es Phil?
When is the ceremony? | on January 2 | *on February 2 | on March 2 || «On February 2 every year.» || ¿Cuándo es la ceremonia?
Where does the ceremony take place? | *on a hill | in the library | in a school || «…on a hill called Gobbler's Knob.» || ¿Dónde se hace la ceremonia?
Who organizes the ceremony? | the scientists | the library | *the Inner Circle club || «The men who organize it belong to a club called the Inner Circle.» || ¿Quién organiza la ceremonia?
What do the organizers wear? | sneakers | *black coats and top hats | white shirts || «…they wear black coats and tall top hats.» || ¿Qué llevan los organizadores?
What happens if Phil sees his shadow? | *Winter lasts six more weeks. | Spring comes early. | Nothing happens. || «If Phil sees his shadow, winter will last six more weeks.» || ¿Qué pasa si Phil ve su sombra?
What happens if he doesn't see it? | Winter lasts longer. | It snows. | *Spring comes early. || «If he doesn't see it, spring will come early.» || ¿Qué pasa si no la ve?
Who tells the crowd the news? | Phil | *the club president | a scientist || «…the club president… tells the crowd the news.» || ¿Quién da la noticia a la multitud?
What do scientists say about Phil? | *He is not a very good forecaster. | He is a great forecaster. | He is a very old groundhog. || «Phil is not a very good forecaster.» || ¿Qué dicen los científicos de Phil?
What is Groundhog Day for the people of the town? | a sad day | a school day | *a party || «For them, Groundhog Day is a party.» || ¿Qué es el Día de la Marmota para la gente del pueblo?
Where does Phil live all year? | on the hill | *at the town library | in a school || «Phil lives all year in a house at the town library.» || ¿Dónde vive Phil todo el año?`
	}),

	fill('en_a2_2_connectors', 'Although, however, because of, so that, while, as soon as', {
		covers: ['en22.connectors'],
		hook: `Seis palabras pequeñas que unen ideas: aunque, sin embargo, a causa de, para que, mientras y en cuanto. Cada una pide una estructura distinta.`,
		intro: `Los conectores unen dos ideas y dicen cómo se relacionan. Although (aunque) introduce una frase completa: Although it was raining, we went out. However (sin embargo) empieza una frase nueva: It was raining. However, we went out. Because of (a causa de) va con un nombre: because of the rain; because (porque) va con una frase completa. So that (para que) da el objetivo: I speak slowly so that you can understand. While (mientras) es dos cosas a la vez. As soon as (en cuanto) lleva presente aunque hable del futuro.`,
		tips: [
			rule(`Although y however: contraste`, `Although (aunque) va dentro de la frase y lleva sujeto y verbo: Although it was cold, we swam. However (sin embargo) abre una frase nueva y lleva coma: It was cold. However, we swam. No se usa although y but a la vez.`, [[`Although it was cold, we went swimming.`, `Aunque hacía frío, fuimos a nadar.`, `Although`], [`It was cold. However, we went swimming.`, `Hacía frío. Sin embargo, fuimos a nadar.`, `However`]], [`Aunque estaba cansado, trabajó: ____ he was tired, he worked.`, `Although`, `However / Because of`, `Although une dos frases con un contraste.`], { trap: `«Although... but» está mal: con although no se pone but: Although it was cold, we swam.`, visual: pairs(`conector`, `estructura`, [[`Although + frase,`, `Although it rained, we went out.`], [`Frase. However, + frase`, `It rained. However, we went out.`], [`because + frase`, `because it rained`], [`because of + nombre`, `because of the rain`]], `Cada conector, su lugar en la frase.`) }),
			rule(`Because y because of`, `Because + frase (sujeto + verbo): because it was raining. Because of + nombre: because of the rain, because of the traffic. Es la misma idea; la diferencia es lo que sigue.`, [[`We stayed home because it was raining.`, `Nos quedamos en casa porque llovía.`, `because it was`], [`We stayed home because of the rain.`, `Nos quedamos en casa a causa de la lluvia.`, `because of the rain`]], [`A causa del tráfico: ____ the traffic.`, `because of`, `because / although`, `Con un nombre (the traffic) se usa because of.`]),
			rule(`So that y while`, `So that + frase da el objetivo: I wear a coat so that I don't get cold. While + frase es «mientras»: I read while I wait. Con los dos va sujeto y verbo después.`, [[`I speak slowly so that you can understand.`, `Hablo despacio para que puedas entender.`, `so that you can`], [`She sings while she cooks.`, `Ella canta mientras cocina.`, `while she cooks`]], [`Para que todos oigan: Speak loudly ____ everybody can hear.`, `so that`, `while / however`, `So that introduce el objetivo.`]),
			rule(`As soon as: en cuanto`, `As soon as (en cuanto) lleva presente, aunque hable del futuro: As soon as I arrive, I'll call you. Nunca «as soon as I will arrive». La otra parte lleva will.`, [[`As soon as I get home, I'll call you.`, `En cuanto llegue a casa, te llamaré.`, `As soon as I get`], [`I'll text you as soon as I arrive.`, `Te escribiré en cuanto llegue.`, `as soon as I arrive`]], [`En cuanto llegue: As soon as I ____, I'll call.`, `arrive`, `will arrive / arrived`, `Después de as soon as va el presente.`], { visual: pairs(`palabra`, `significa`, [[`although`, `aunque`], [`however`, `sin embargo`], [`so that`, `para que`], [`while`, `mientras`], [`as soon as`, `en cuanto`]], `Cinco conectores y su significado.`) })
		],
		remember: [`although + frase; however = frase nueva con coma; because of + nombre.`, `so that = objetivo; while = a la vez; as soon as + presente.`],
		vocab: `traffic = tráfico
the rain = la lluvia
to understand = entender
to wait = esperar
to arrive = llegar
to get home = llegar a casa
cold = frío
tired = cansado
a flight = vuelo
to finish = terminar`,
		table: { columns: [`conector`, `significa`, `ejemplo`], rows: [[`although`, `aunque`, `Although it rained, we went out.`], [`however`, `sin embargo`, `It rained. However, we went out.`], [`because of`, `a causa de`, `because of the rain`], [`so that`, `para que`, `so that you can see`], [`while`, `mientras`, `while I wait`], [`as soon as`, `en cuanto`, `as soon as I arrive`]] },
		context: [`Although I was tired, I finished my work. I was happy because of the good news. I'll call you as soon as I get home.`, `Aunque estaba cansado, terminé mi trabajo. Estaba contento a causa de las buenas noticias. Te llamaré en cuanto llegue a casa.`],
		mistakes: [[`Although it was cold, but we swam.`, `Although it was cold, we swam.`, `Con although no se usa but.`], [`As soon as I will arrive, I'll call you.`, `As soon as I arrive, I'll call you.`, `Después de as soon as va el presente.`]],
		s: `____ it was raining, we went for a walk. | Although | However, Because of, As soon as | Aunque llovía, fuimos a caminar. | Although une dos frases con contraste.
It was raining. ____, we went for a walk. | However | Although, Because of, While | Llovía. Sin embargo, fuimos a caminar. | However abre una frase nueva, con coma.
We stayed home ____ the rain. | because of | because, although, however | Nos quedamos en casa a causa de la lluvia. | Con un nombre (the rain) se usa because of.
We stayed home ____ it was raining. | because | because of, however, so that | Nos quedamos en casa porque llovía. | Con una frase completa se usa because.
I'm studying English ____ I can get a better job. | so that | because of, however, although | Estudio inglés para poder conseguir un mejor trabajo. | So that introduce el objetivo.
Speak slowly ____ everybody can understand you. | so that | because of, however, while | Habla despacio para que todos te entiendan. | So that introduce el objetivo.
I read a book ____ I was waiting for the bus. | while | however, because of, so that | Leí un libro mientras esperaba el autobús. | While = mientras, dos acciones a la vez.
____ I arrive, I will call you. | As soon as | While, Although, However | En cuanto llegue, te llamaré. | As soon as = en cuanto, con presente.
She's very rich. ____, she never buys expensive things. | However | Although, Because of, As soon as | Es muy rica. Sin embargo, nunca compra cosas caras. | However abre una frase nueva.
____ she is very rich, she never buys expensive things. | Although | However, Because of, As soon as | Aunque es muy rica, nunca compra cosas caras. | Although une las dos ideas en una frase.
The flight was late ____ the snow. | because of | because, although, so that | El vuelo se retrasó a causa de la nieve. | Con un nombre (the snow): because of.
They didn't come ____ they were sick. | because | because of, however, so that | No vinieron porque estaban enfermos. | Con una frase: because.
____ I get home, I'm going to take a shower. | As soon as | While, However, Because of | En cuanto llegue a casa, voy a ducharme. | As soon as + presente.
My sister sings ____ she cooks. | while | however, because of, so that | Mi hermana canta mientras cocina. | While = a la vez.
I wore a coat ____ I didn't get cold. | so that | however, because of, while | Llevé un abrigo para no pasar frío. | So that da el objetivo.
He was tired. ____, he finished the work. | However | Although, Because of, So that | Estaba cansado. Sin embargo, terminó el trabajo. | However abre una frase nueva.
____ the traffic, I was late for work. | Because of | Because, Although, However | A causa del tráfico, llegué tarde al trabajo. | Con un nombre (the traffic): because of.
I'll text you as soon as I ____. | arrive | will arrive, arrived, am arriving | Te escribiré en cuanto llegue. | Después de as soon as va el presente.
She smiled ____ she was sad. | although | however, because of, so that | Sonrió aunque estaba triste. | Although une dos ideas contrarias.
Please call me ____ you know the result. | as soon as | while, however, because of | Llámame en cuanto sepas el resultado. | As soon as = en cuanto.`
	}),

	fill('en_a2_2_indefinite', 'Somebody, anything, nowhere', {
		match: `somebody
nobody
everybody
something
nothing
everything
somewhere
nowhere`,
		covers: ['en22.indefinite'],
		hook: `En español dices «no conozco a nadie»: dos negaciones. En inglés solo una: I don't know anybody, o I know nobody, pero nunca las dos.`,
		intro: `Las palabras como somebody, anything o nowhere se forman con cuatro bases (some-, any-, no-, every-) y cuatro finales (-body / -one para personas, -thing para cosas, -where para lugares). Some- se usa en afirmativas, any- en negativas y preguntas, no- ya es negativa y every- es «todo». La gran trampa del español: en inglés solo hay una negación por frase. No se puede decir «I don't know nobody»: se dice I don't know anybody o I know nobody. Y everybody lleva verbo en singular.`,
		tips: [
			rule(`Some-, any-, no-, every-`, `Some- (alguien, algo, en algún sitio): afirmativas. Any-: negativas y preguntas. No-: nadie, nada, ningún sitio. Every-: todo el mundo, todo, en todas partes. Los finales: -body o -one (personas), -thing (cosas), -where (lugares).`, [[`Somebody is at the door.`, `Alguien está en la puerta.`, `Somebody`], [`I don't want anything.`, `No quiero nada.`, `anything`]], [`No hay nadie aquí: There isn't ____ here.`, `anybody / anyone`, `nobody / somebody`, `Con una negación (isn't) se usa any-.`], { visual: pairs(`base`, `se usa en…`, [[`some-`, `afirmativas: I see somebody`], [`any-`, `negativas y preguntas`], [`no-`, `ya es negativa: I see nobody`], [`every-`, `todo, todos: everybody`]], `Cuatro bases con cuatro finales.`) }),
			rule(`Una sola negación`, `En español se acumulan: «no conozco a nadie». En inglés solo una negación por frase: I don't know anybody (negación en el verbo) o I know nobody (negación en la palabra). Nunca «I don't know nobody».`, [[`I don't know anybody here.`, `No conozco a nadie aquí.`, `don't know anybody`], [`I know nobody here.`, `No conozco a nadie aquí.`, `know nobody`]], [`No tengo nada: I don't have ____.`, `anything`, `nothing / something`, `Con don't, usa anything (una sola negación).`], { trap: `«I don't know nobody» está mal: «nadie» ya es negativo. Usa anybody con don't o nobody sin don't.` }),
			rule(`Everybody y nobody: singular`, `Everybody, everyone, nobody y no one llevan el verbo en singular: Everybody is here. Nobody knows. Aunque «todos» sea plural en español, en inglés es singular.`, [[`Everybody is happy.`, `Todos están contentos.`, `Everybody is`], [`Nobody knows the answer.`, `Nadie sabe la respuesta.`, `Nobody knows`]], [`Todos están aquí: Everybody ____ here.`, `is`, `are / am`, `Everybody lleva verbo en singular.`], { visual: pairs(`en español`, `en inglés`, [[`todos están aquí`, `everybody is here`], [`nadie sabe`, `nobody knows`], [`nadie viene`, `nobody comes (sin don't)`], [`no conozco a nadie`, `I don't know anybody`]], `El verbo va en singular y la negación es una sola.`) }),
			rule(`Preguntas y ofertas con some-`, `En preguntas se usa any-: Is there anybody here? Pero en una oferta o petición se usa some-: Would you like something to drink? Can I have something to eat? Es una excepción cortés.`, [[`Is there anything in the fridge?`, `¿Hay algo en el refrigerador?`, `anything`], [`Would you like something to drink?`, `¿Quieres algo de beber?`, `something`]], [`Ofreces algo de beber: Would you like ____ to drink?`, `something`, `anything / nothing`, `En una oferta se usa something.`])
		],
		remember: [`some- afirmativo, any- negativo y preguntas, no- = negativo ya, every- = todo.`, `Una sola negación: I don't know anybody = I know nobody.`],
		vocab: `somebody = alguien
anybody = alguien, nadie
nobody = nadie
everybody = todos
something = algo
anything = algo, nada
nothing = nada
everything = todo
somewhere = en algún sitio
nowhere = en ningún sitio`,
		table: { columns: [`some-`, `any-`, `no-`, `every-`], rows: [[`somebody`, `anybody`, `nobody`, `everybody`], [`something`, `anything`, `nothing`, `everything`], [`somewhere`, `anywhere`, `nowhere`, `everywhere`]] },
		context: [`There's somebody at the door, but I can't see anybody. Nobody knows who it is. I don't have anything to say.`, `Hay alguien en la puerta, pero no veo a nadie. Nadie sabe quién es. No tengo nada que decir.`],
		mistakes: [[`I don't know nobody.`, `I don't know anybody. / I know nobody.`, `En inglés solo una negación por frase.`], [`Everybody are here.`, `Everybody is here.`, `Everybody lleva verbo en singular.`]],
		s: `There is ____ at the door. I hear a knock. | somebody / someone | anybody, nobody, everybody | Hay alguien en la puerta. Oigo que llaman. | Una afirmación sobre una persona: somebody.
I don't know ____ in this city. | anybody / anyone | nobody, nothing, nowhere | No conozco a nadie en esta ciudad. | Con don't, usa anybody: una sola negación.
____ is at home. The house is empty. | Nobody / No one | Somebody, Anybody, Everybody | No hay nadie en casa. La casa está vacía. | Nobody ya es negativo.
Is there ____ in the fridge? I'm hungry. | anything | nothing, nobody, nowhere | ¿Hay algo en el refrigerador? Tengo hambre. | En preguntas se usa anything.
I have ____ to say. I have no idea. | nothing | anything, something, everything | No tengo nada que decir. No tengo idea. | Nothing = nada, sin don't.
I can't find my keys ____. | anywhere | nowhere, nothing, nobody | No encuentro mis llaves en ninguna parte. | Con can't se usa anywhere.
I left my bag ____ in this room, but I don't know where. | somewhere | anywhere, nowhere, nothing | Dejé mi bolsa en algún lugar de esta habitación, pero no sé dónde. | Una afirmación: somewhere.
____ likes ice cream. It's everybody's favorite. | Everybody / Everyone | Nobody, Nothing, Nowhere | A todos les gusta el helado. Es el favorito de todos. | Everybody = todos.
Everybody ____ happy at the party. | is | are, am, be | Todos estaban contentos en la fiesta. | Everybody lleva verbo en singular.
She didn't say ____ about the problem. | anything | nothing, nobody, nowhere | Ella no dijo nada del problema. | Con didn't, usa anything.
He said ____. He just smiled. | nothing | anything, something, nobody | No dijo nada. Solo sonrió. | Nothing = nada, sin negación en el verbo.
I'm bored. There's ____ to do here. | nothing | anything, anybody, everywhere | Estoy aburrido. No hay nada que hacer aquí. | There's nothing = no hay nada.
____ called while you were out. A man left a message. | Somebody / Someone | Nobody, Anybody, Everybody | Alguien llamó mientras no estabas. Un hombre dejó un mensaje. | Una afirmación: somebody.
I don't want ____ to eat. I'm not hungry. | anything | nothing, nobody, nowhere | No quiero nada de comer. No tengo hambre. | Con don't, usa anything.
Does ____ here speak Spanish? | anybody / anyone | nobody, nothing, nowhere | ¿Alguien aquí habla español? | En preguntas se usa anybody.
We went ____ interesting on Saturday. It was great. | somewhere | nowhere, anywhere, everything | Fuimos a algún lugar interesante el sábado. Fue genial. | Una afirmación: somewhere.
I looked ____ for my keys, but I didn't find them. | everywhere | nobody, nothing, everything | Busqué mis llaves por todas partes, pero no las encontré. | Everywhere = en todas partes.
There's ____ in the box. It's empty. | nothing | anything, something, everything | No hay nada en la caja. Está vacía. | Nothing = nada.
I don't know ____ about cars. | anything | nothing, nobody, nowhere | No sé nada de carros. | Con don't, usa anything.
____ knows the answer. Everybody is quiet. | Nobody / No one | Somebody, Anybody, Everybody | Nadie sabe la respuesta. Todos están callados. | Nobody = nadie.`
	}),

	fill('en_a2_2_passive', "La pasiva: is made, was built", {
		covers: ['en22.passive'],
		hook: `«Se habla inglés» y «fue construido en 1931»: el inglés usa to be + participio, con is / are en presente y was / were en pasado.`,
		intro: `La pasiva se usa cuando importa lo que pasa a algo y no quién lo hace: English is spoken here, The bridge was built in 1883. Se forma con to be + participio. En presente: is / are + participio (is made, are sold). En pasado: was / were + participio (was built, were invented). Si quieres decir quién lo hizo, añade by: painted by Leonardo. El español usa a menudo «se» para esto: se habla, se vende; en inglés no hay «se»: English is spoken.`,
		tips: [
			rule(`Presente: is / are + participio`, `Cosas que pasan siempre: Cheese is made from milk. Cars are made in factories. Sujeto singular: is; plural: are. El participio de los verbos regulares acaba en -ed (cleaned); los irregulares hay que aprenderlos: made, built, written, sold, spoken, grown.`, [[`Cheese is made from milk.`, `El queso se hace con leche.`, `is made`], [`These cars are made in Mexico.`, `Estos carros se fabrican en México.`, `are made`]], [`El inglés se habla aquí: English ____ here.`, `is spoken`, `speaks / is speaking`, `Pasiva presente: is + participio.`], { trap: `El español dice «se habla inglés»; en inglés no hay se: English is spoken.`, visual: pairs(`español`, `inglés (pasiva)`, [[`se habla inglés`, `English is spoken`], [`se venden carros`, `cars are sold`], [`se hace de leche`, `it is made from milk`], [`se vende aquí`, `it is sold here`]], `El «se» español se convierte en to be + participio.`) }),
			rule(`Pasado: was / were + participio`, `Para el pasado: The bridge was built in 1883. The letters were written by hand. Sujeto singular: was; plural: were. En negativa: wasn't built; en pregunta: Was it built in 1883?`, [[`The Empire State Building was built in 1931.`, `El Empire State Building se construyó en 1931.`, `was built`], [`The letters were written by hand.`, `Las cartas se escribieron a mano.`, `were written`]], [`Fue pintado en 1900: It ____ painted in 1900.`, `was`, `is / were`, `Pasado, singular: was + participio.`]),
			rule(`By: quién lo hizo`, `By + el agente solo si es importante: The Mona Lisa was painted by Leonardo da Vinci. Si no se sabe o no importa, no se dice: My bike was stolen. Con by, el agente va al final.`, [[`Romeo and Juliet was written by Shakespeare.`, `Romeo y Julieta fue escrito por Shakespeare.`, `was written by`], [`My phone was stolen.`, `Me robaron el teléfono.`, `was stolen`]], [`Escrito por Shakespeare: written ____ Shakespeare.`, `by`, `from / of`, `El autor se introduce con by.`]),
			rule(`Preguntas y negativas`, `Pregunta: Is English spoken here? Was it built in 1900? How is cheese made? Negativa: It isn't made here. It wasn't built in 1900. Respuesta corta: Yes, it was. No, it wasn't.`, [[`How is cheese made?`, `¿Cómo se hace el queso?`, `How is cheese made`], [`It wasn't built in 1900.`, `No se construyó en 1900.`, `wasn't built`]], [`¿Se habla español aquí? ____ Spanish spoken here?`, `Is`, `Does / Are`, `La pregunta pasiva empieza con is o are.`], { visual: pairs(`afirmativa`, `pregunta`, [[`English is spoken here.`, `Is English spoken here?`], [`The bridge was built in 1883.`, `Was the bridge built in 1883?`], [`Cars are made here.`, `Are cars made here?`], [`It is made from milk.`, `How is it made?`]], `En la pregunta, is, are, was o were pasa al principio.`) })
		],
		remember: [`presente: is / are + participio; pasado: was / were + participio.`, `by + quien lo hizo; sin «se» en inglés.`],
		vocab: `to build = construir
to invent = inventar
to discover = descubrir
to paint = pintar
to steal = robar
to grow = cultivar
to sell = vender
to make = hacer, fabricar
a factory = fábrica
a bridge = puente`,
		table: { columns: [`tiempo`, `forma`, `ejemplo`], rows: [[`presente singular`, `is + participio`, `English is spoken.`], [`presente plural`, `are + participio`, `Cars are made here.`], [`pasado singular`, `was + participio`, `It was built.`], [`pasado plural`, `were + participio`, `They were written.`]] },
		context: [`This church was built in 1850. It is visited by thousands of people every year. The paintings inside were made by a local artist.`, `Esta iglesia se construyó en 1850. La visitan miles de personas cada año. Las pinturas del interior las hizo un artista local.`],
		mistakes: [[`English speaks here.`, `English is spoken here.`, `La pasiva necesita to be + participio.`], [`The bridge built in 1883.`, `The bridge was built in 1883.`, `Falta was antes del participio.`]],
		s: `English ____ in many countries. | is spoken | speaks, is speaking, spoke | En muchos países se habla inglés. | Pasiva presente: is + participio.
Coffee ____ by farmers in Colombia. | is grown | grows, grew, is growing | El café lo cultivan agricultores en Colombia. | Pasiva presente: is + participio, con by.
The Mona Lisa ____ by Leonardo da Vinci. | was painted | painted, is painting, painting | La Mona Lisa fue pintada por Leonardo da Vinci. | Pasiva pasada: was + participio.
Romeo and Juliet ____ by Shakespeare. | was written | wrote, is writing, written | Romeo y Julieta fue escrita por Shakespeare. | Pasiva pasada: was + participio.
The Statue of Liberty ____ to the United States by France. | was given | gave, is given, give | La Estatua de la Libertad fue regalada a Estados Unidos por Francia. | Pasiva pasada: was + participio.
Chocolate ____ from cacao beans. | is made | makes, is making, made | El chocolate se hace con granos de cacao. | Pasiva presente: is + participio.
These cars ____ in Mexico every year. | are made | make, is made, were make | Estos carros se fabrican en México cada año. | Cars es plural: are + participio.
My phone ____ yesterday. Somebody took it. | was stolen | stole, is stolen, was steal | Me robaron el teléfono ayer. Alguien lo tomó. | Pasiva pasada: was + participio.
The windows ____ every week. | are cleaned | clean, is cleaned, cleaning | Las ventanas se limpian cada semana. | Windows es plural: are cleaned.
The room ____ yesterday morning. | was cleaned | cleaned, is cleaned, clean | La habitación se limpió ayer por la mañana. | Pasiva pasada: was + participio.
Penicillin ____ by Alexander Fleming in 1928. | was discovered | discovered, is discovered, was discover | La penicilina fue descubierta por Alexander Fleming en 1928. | Pasiva pasada: was + participio.
A lot of paper ____ every day in this office. | is used | uses, use, was used | Se usa mucho papel cada día en esta oficina. | Presente (every day): is used.
The Empire State Building ____ in 1931. | was built | built, is built, builds | El Empire State Building se construyó en 1931. | Pasiva pasada: was + participio.
Spanish ____ in Mexico and Spain. | is spoken | speaks, is speaking, spoke | En México y España se habla español. | Pasiva presente: is + participio.
The letters ____ by the mail carrier every morning. | are delivered | deliver, is delivered, delivered | El cartero entrega las cartas cada mañana. | Letters es plural: are delivered.
Were you told about the meeting? – No, I ____. | wasn't | didn't, weren't, don't | ¿Te avisaron de la reunión? – No. | Respuesta corta de la pasiva: No, I wasn't.
How ____ cheese made? | is | does, are, was | ¿Cómo se hace el queso? | Pregunta pasiva en presente: How is cheese made?
The thief ____ by the police last night. | was caught | caught, is caught, catches | Anoche la policía atrapó al ladrón. | Pasiva pasada: was + participio.
This church ____ in 1850. It's very old. | was built | built, is built, builds | Esta iglesia se construyó en 1850. Es muy antigua. | Pasiva pasada: was + participio.
These sweaters ____ of wool. | are made | make, is made, made | Estos suéteres están hechos de lana. | Sweaters es plural: are made.
`
	}),

	read('en_a2_2_read_jeans', 'Blue jeans: from work clothes to world clothes', {
		covers: ['en22.passive', 'en22.clothes', 'en22.relative'],
		hook: `Los jeans no se inventaron para la moda, sino para que los bolsillos de los trabajadores no se rompieran. Y llevan unos pequeños remaches de metal con una historia.`,
		intro: `Los jeans parecen una prenda sencilla, pero tienen una historia muy clara: se crearon para trabajar, y hoy se llevan en todo el mundo. El texto usa mucho la pasiva (were made, is dyed, are sold), porque habla de cómo se hace algo y no de quién lo hace. Lee una vez para entender la historia y otra para seguir el proceso paso a paso. Fíjate en las palabras que marcan el orden: first, then, finally.`,
		tips: [
			rule(`La pasiva en el texto`, `Cuando el texto explica un proceso, usa la pasiva: cotton is grown, the thread is dyed, the denim is cut. Lo importante es lo que le pasa al material, no quién lo hace.`, [[`The thread is dyed.`, `El hilo se tiñe.`, `is dyed`], [`Rivets are added.`, `Se añaden remaches.`, `are added`]], [`«The denim is cut» significa…`, `el tejido se corta`, `el tejido corta / el tejido es nuevo`, `Is cut = se corta (pasiva).`]),
			rule(`Marcadores del proceso`, `First (primero), then (después), next (luego), finally (por último). Estas palabras ordenan los pasos: First, cotton is grown. Then it is spun. Finally, the denim is cut and sewn.`, [[`First, cotton is grown.`, `Primero se cultiva el algodón.`, `First`], [`Finally, the denim is cut and sewn.`, `Por último, el tejido se corta y se cose.`, `Finally`]], [`«Finally» significa…`, `por último`, `al principio / nunca`, `Finally = por último.`], { visual: { kind: `moves`, caption: `De la planta al pantalón.`, moves: [{ label: `First`, de: [`Cotton is grown and picked.`] }, { label: `Then`, de: [`It is spun into thread and dyed.`] }, { label: `Next`, de: [`The thread is woven into denim.`] }, { label: `Finally`, de: [`The denim is cut, sewn, and rivets are added.`] }] } }),
			rule(`Palabras de la ropa y del tejido`, `A rivet es un remache; denim es el tejido de los jeans; indigo es el azul oscuro del tinte; a tailor es un sastre. El texto da el año (1873): en inglés se dice eighteen seventy-three.`, [[`in eighteen seventy-three`, `en 1873`, `eighteen seventy-three`], [`a tailor, a rivet`, `un sastre, un remache`, `tailor,rivet`]], [`1873 se lee…`, `eighteen seventy-three`, `one thousand eight hundred seventy-three / eighty seventy-three`, `Los años se leen de dos en dos cifras.`])
		],
		vocab: `a tailor = sastre
a rivet = remache
denim = tela vaquera
a pocket = bolsillo
a patent = patente
cotton = algodón
thread = hilo
a miner = minero
a corner = esquina
to fade = desteñirse`,
		remember: [`proceso = pasiva: is grown, is dyed, is cut.`, `first, then, next, finally ordenan los pasos.`],
		exam: EXAM_READ,
		passageTitle: 'Blue jeans: from work clothes to world clothes',
		text: `Blue jeans look simple, but they have a clear history. They were not invented for fashion. They were made for work.

Around 1870, a tailor named Jacob Davis, who lived in Reno, Nevada, had an idea. His customers, who were workers, complained that the pockets of their pants always tore. Davis put small metal rivets on the corners of the pockets, and the pants became much stronger. He needed money to patent the idea, so he wrote to Levi Strauss, a businessman who sold cloth in San Francisco. On May 20, 1873, the two men received a patent for the new pants. The first jeans were sold to miners and workers in the American West.

How are jeans made today? First, cotton is grown and picked. Then it is spun into thread, and the thread is dyed. The traditional color is indigo, which is a deep blue. Next, the thread is woven into a strong cloth, which is called denim. Finally, the denim is cut and sewn, and the rivets are added. The color is usually only on the surface of the thread, so it slowly fades. That is why many people like their jeans more when they are old.

Today jeans are worn all over the world: in offices, in schools and at weddings. They are made in many countries, and millions of pairs are sold every year.`,
		tr: `Los jeans parecen sencillos, pero tienen una historia muy clara. No se inventaron para la moda. Se hicieron para trabajar.

Hacia 1870, un sastre llamado Jacob Davis, que vivía en Reno, Nevada, tuvo una idea. Sus clientes, que eran trabajadores, se quejaban de que los bolsillos de sus pantalones siempre se rompían. Davis puso pequeños remaches de metal en las esquinas de los bolsillos, y los pantalones se hicieron mucho más fuertes. Necesitaba dinero para patentar la idea, así que le escribió a Levi Strauss, un empresario que vendía telas en San Francisco. El 20 de mayo de 1873, los dos hombres recibieron una patente para los nuevos pantalones. Los primeros jeans se vendieron a mineros y trabajadores del oeste de Estados Unidos.

¿Cómo se hacen hoy los jeans? Primero se cultiva y se recoge el algodón. Luego se hila, y el hilo se tiñe. El color tradicional es el índigo, que es un azul oscuro. Después el hilo se teje en una tela fuerte, que se llama denim. Por último, el denim se corta y se cose, y se añaden los remaches. El color suele estar solo en la superficie del hilo, así que se va desteñiendo poco a poco. Por eso a mucha gente le gustan más los jeans cuando están viejos.

Hoy los jeans se llevan en todo el mundo: en oficinas, en escuelas y en bodas. Se fabrican en muchos países, y se venden millones de pares cada año.`,
		q: `Why were jeans made? | for fashion | for children | *for work || «They were made for work.» || ¿Para qué se hicieron los jeans?
What was Jacob Davis? | a miner | *a tailor | a farmer || «…a tailor named Jacob Davis.» || ¿Qué era Jacob Davis?
Where did Davis live? | *in Reno, Nevada | in San Francisco | in New York || «…who lived in Reno, Nevada.» || ¿Dónde vivía Davis?
What did the workers complain about? | the color of the pants | the price | *the pockets that always tore || «…the pockets of their pants always tore.» || ¿De qué se quejaban los trabajadores?
What did Davis put on the pants? | buttons | *metal rivets | zippers || «Davis put small metal rivets on the corners of the pockets.» || ¿Qué puso Davis en los pantalones?
Who was Levi Strauss? | *a businessman who sold cloth | a tailor from Reno | a miner || «…a businessman who sold cloth in San Francisco.» || ¿Quién era Levi Strauss?
When did the two men get the patent? | in 1850 | in 1920 | *on May 20, 1873 || «On May 20, 1873, the two men received a patent.» || ¿Cuándo recibieron la patente los dos hombres?
Who bought the first jeans? | children | *miners and workers | actors || «The first jeans were sold to miners and workers.» || ¿Quiénes compraron los primeros jeans?
What is the first step to make jeans today? | *growing and picking cotton | cutting the cloth | sewing || «First, cotton is grown and picked.» || ¿Cuál es el primer paso para hacer jeans hoy?
What is the traditional color of jeans? | red | green | *indigo, a deep blue || «The traditional color is indigo.» || ¿Cuál es el color tradicional de los jeans?
What is denim? | a color | *a strong cloth | a machine || «…woven into a strong cloth, which is called denim.» || ¿Qué es el denim?
Why do jeans fade slowly? | *The color is usually on the surface. | They are washed too much. | The thread is old. || «The color is usually only on the surface of the thread, so it slowly fades.» || ¿Por qué se destiñen poco a poco los jeans?
Where are jeans worn today? | only in the West | only at work | *all over the world || «Jeans are worn all over the world.» || ¿Dónde se llevan los jeans hoy?`
	}),

	fill('en_a2_2_indirect', "Preguntas indirectas", {
		covers: ['en22.indirect-questions'],
		hook: `«¿Dónde está la estación?» es directo. «¿Puede decirme dónde está la estación?» es cortés, y en inglés el orden de las palabras cambia.`,
		intro: `Una pregunta indirecta es una pregunta metida dentro de otra frase, y suena más cortés: Could you tell me where the station is? La regla importante es el orden. En la pregunta directa va el verbo antes del sujeto (Where is the station? Where does he live?). En la indirecta va sujeto y verbo normal, sin do ni does: where the station is, where he lives. Si la pregunta es de sí o no, se añade if o whether (si): Do you know if the bank is open? Y ya no lleva signo de interrogación si empieza con I don't know…`,
		tips: [
			rule(`Sujeto antes del verbo`, `Pregunta directa: Where is the bank? / Where does he live? Pregunta indirecta: Do you know where the bank is? / Do you know where he lives? El verbo vuelve a su sitio normal y desaparecen do, does y did.`, [[`Where is the bank? → Can you tell me where the bank is?`, `¿Dónde está el banco? → ¿Puede decirme dónde está el banco?`, `where the bank is`], [`Where does he live? → Do you know where he lives?`, `¿Dónde vive? → ¿Sabes dónde vive?`, `where he lives`]], [`Sé dónde vive: I know where he ____.`, `lives`, `does live / is live`, `En la indirecta no hay does: where he lives.`], { trap: `«Do you know where is the bank?» está mal: debe ser where the bank is.`, visual: { kind: `bracket`, columns: [`inicio`, `palabra wh-`, `sujeto + verbo`], hot: [2], caption: `Directa e indirecta: cambia el orden.`, rows: [{ cells: [`Where`, `is`, `the bank?`], en: `directa: verbo antes del sujeto` }, { cells: [`Can you tell me where`, `the bank`, `is?`], en: `indirecta: sujeto, luego verbo` }, { cells: [`Do you know where`, `he`, `lives?`], en: `indirecta: sin does` }] } }),
			rule(`If o whether para sí o no`, `Si la pregunta directa no lleva palabra wh- (Is the bank open? Does she like it?), la indirecta usa if o whether: Do you know if the bank is open? I wonder whether she likes it. If y whether son lo mismo aquí.`, [[`Is the bank open? → Do you know if the bank is open?`, `¿Está abierto el banco? → ¿Sabes si el banco está abierto?`, `if the bank is open`], [`I wonder whether she is coming.`, `Me pregunto si ella viene.`, `whether she is coming`]], [`Sí o no: Can you tell me ____ the store is open?`, `if / whether`, `that / what`, `Una pregunta de sí o no usa if o whether.`]),
			rule(`Fórmulas de entrada`, `Could you tell me…? Do you know…? Can you tell me…? I'd like to know… I wonder… Excuse me, could you tell me where…? Estas frases suavizan la pregunta; añade please si quieres.`, [[`Excuse me, could you tell me where the restroom is?`, `Disculpe, ¿podría decirme dónde está el baño?`, `could you tell me where`], [`I'd like to know what time it opens.`, `Quisiera saber a qué hora abre.`, `I'd like to know`]], [`Para empezar con cortesía:`, `Could you tell me…?`, `Tell me where is… / Where is…`, `Could you tell me es la fórmula cortés.`]),
			rule(`Puntuación y otros ejemplos`, `Si la frase empieza con una afirmación (I don't know where he is), no lleva signo de interrogación. Si empieza con una pregunta (Do you know where he is?), sí lo lleva. Cuidado con la hora: Do you know what time it is?`, [[`I don't know where he is.`, `No sé dónde está.`, `where he is`], [`Do you know what time it is?`, `¿Sabes qué hora es?`, `what time it is`]], [`No sé cuánto cuesta: I don't know how much it ____.`, `costs`, `does cost / cost it`, `En la indirecta, sin does: how much it costs.`], { visual: pairs(`directa`, `indirecta`, [[`Where is the station?`, `Do you know where the station is?`], [`What time is it?`, `Could you tell me what time it is?`], [`Does he live here?`, `Do you know if he lives here?`], [`How much does it cost?`, `I don't know how much it costs.`]], `Cuatro preguntas, en versión cortés.`) })
		],
		remember: [`indirecta: palabra wh- + sujeto + verbo, sin do, does ni did.`, `sí o no: if / whether; Could you tell me…? suaviza.`],
		vocab: `the station = la estación
the restroom = el baño
a bank = banco
to open = abrir
to cost = costar
to wonder = preguntarse
to know = saber
whether = si
what time = a qué hora
to tell = decir`,
		table: { columns: [`directa`, `indirecta`], rows: [[`Where is the bank?`, `Can you tell me where the bank is?`], [`Where does he live?`, `Do you know where he lives?`], [`What time is it?`, `Could you tell me what time it is?`], [`Is it open?`, `Do you know if it is open?`]] },
		context: [`Excuse me, could you tell me where the post office is? And do you know if it's open on Saturday? – Yes, it's open until noon.`, `Disculpe, ¿podría decirme dónde está el correo? ¿Y sabe si está abierto el sábado? – Sí, está abierto hasta el mediodía.`],
		mistakes: [[`Can you tell me where is the station?`, `Can you tell me where the station is?`, `En la indirecta el sujeto va antes del verbo.`], [`Do you know where does he live?`, `Do you know where he lives?`, `En la indirecta no se usa does.`]],
		s: `Can you tell me where the station ____? | is | is it, does, are | ¿Puede decirme dónde está la estación? | En la indirecta el verbo va después del sujeto.
Do you know what time it ____? | is | is it, does, was | ¿Sabes qué hora es? | En la indirecta: what time it is.
Could you tell me where he ____? | lives | does he live, live, is live | ¿Podría decirme dónde vive? | En la indirecta no hay does: he lives.
I don't know how much it ____. | costs | does it cost, did cost, costing | No sé cuánto cuesta. | Sin does en la indirecta: it costs.
Do you know ____ the bank is open? | if / whether | that, what, which | ¿Sabes si el banco está abierto? | Una pregunta de sí o no lleva if o whether.
Can you tell me ____ the bus stops here? | if / whether | what, that, which | ¿Puedes decirme si el autobús para aquí? | Sí o no: if o whether.
Could you tell me what time the movie ____? | starts | does it start, start, is start | ¿Podría decirme a qué hora empieza la película? | The movie = it: starts, sin does.
Excuse me, do you know where I can ____ a taxi? | get / find | gets, to get, getting | Disculpe, ¿sabe dónde puedo conseguir un taxi? | Después de can va el verbo base.
I wonder ____ she is coming to the party. | if / whether | that, what, who | Me pregunto si ella viene a la fiesta. | Sí o no: if o whether.
I'd like to know why the store ____ closed. | is | does, is it, are | Quisiera saber por qué la tienda está cerrada. | Orden normal: why the store is closed.
Can you tell me how I ____ get to the museum? | can | do, am, does | ¿Puedes decirme cómo puedo llegar al museo? | Orden normal: how I can get.
Do you know when the train ____? | leaves | does it leave, leave, is leave | ¿Sabes cuándo sale el tren? | The train = it: leaves, sin does.
I don't know where ____. | he is | is he, does he, he does | No sé dónde está. | Sujeto antes del verbo: he is.
Could you tell me where ____? | the restroom is | is the restroom, does the restroom, the restroom does | ¿Podría decirme dónde está el baño? | Sujeto antes del verbo: the restroom is.
Do you know what ____? | she wants | does she want, wants she, she does want | ¿Sabes qué quiere? | Sin does: she wants.
I wonder how old ____. | he is | is he, does he, he does | Me pregunto cuántos años tiene. | Sujeto antes del verbo: he is.
Can you tell me ____ the museum opens? – At ten. | when | what, who, if | ¿Puedes decirme cuándo abre el museo? – A las diez. | Cuándo: when.
Do you know ____ my keys are? | where | what, who, if | ¿Sabes dónde están mis llaves? | Un lugar: where.
Excuse me, could you tell me if there ____ a bank near here? | is | does, are, be | Disculpe, ¿podría decirme si hay un banco cerca? | Orden normal: if there is.
I'd like to know ____ you are tired. | if / whether | where, how, who | Quisiera saber si estás cansado. | Sí o no: if o whether.

`
	}),

	listen('en_a2_2_listen_tourist', 'At the visitor center', {
		covers: ['en22.indirect-questions', 'en22.polite-requests'],
		hook: `Una turista llega a una ciudad con un solo día libre. ¿Sabrá el empleado dónde comer, cuánto cuesta el museo y cómo llegar al parque?`,
		intro: `Una turista pregunta en el centro de visitantes de una ciudad inventada. Todas sus preguntas son indirectas y educadas: Could you tell me where…? Do you know what time…? Escucha una vez para saber qué quiere hacer y otra para apuntar los datos: dónde está el museo, a qué hora abre, cuánto cuesta, dónde comer y qué autobús tomar. Fíjate en que, en la pregunta indirecta, el verbo va después del sujeto.`,
		tips: [
			rule(`Reconoce la pregunta cortés`, `La turista empieza con Could you tell me…? Do you know…? Can you tell me…? y después viene la pregunta real: where the museum is. Escucha lo que viene después de la fórmula: ese es el dato que pregunta.`, [[`Could you tell me where the museum is?`, `¿Podría decirme dónde está el museo?`, `Could you tell me where`], [`Do you know what time it opens?`, `¿Sabe a qué hora abre?`, `Do you know what time`]], [`«Do you know what time it opens?» pregunta por…`, `la hora de apertura`, `el precio / el lugar`, `What time pregunta por la hora.`]),
			rule(`Direcciones`, `Para indicar el camino: Walk two blocks. Turn left at the bank. Turn right at the corner. It's next to the café. Escucha cuántas calles (blocks) y si es left (izquierda) o right (derecha).`, [[`Walk two blocks, then turn left at the bank.`, `Camine dos cuadras y gire a la izquierda en el banco.`, `Walk two blocks,turn left`], [`It's next to the café.`, `Está al lado de la cafetería.`, `next to`]], [`«Turn left» significa…`, `gira a la izquierda`, `gira a la derecha / sigue recto`, `Left = izquierda.`], { visual: { kind: `moves`, caption: `Del centro de visitantes al museo.`, moves: [{ label: `1`, de: [`Walk two blocks.`] }, { label: `2`, de: [`Turn left at the bank.`] }, { label: `3`, de: [`The museum is on Park Avenue.`] }, { label: `4`, de: [`Lunch at the café next door.`] }] } }),
			rule(`Precios y horarios`, `Los precios con dollars: twelve dollars. Los horarios con at: opens at ten, closes at five. Para ofrecer descuentos: It's free on… Apunta el número y el momento.`, [[`It opens at ten and closes at five.`, `Abre a las diez y cierra a las cinco.`, `opens at ten,closes at five`], [`Twelve dollars for adults.`, `Doce dólares para adultos.`, `Twelve dollars`]], [`«It closes at five» significa…`, `cierra a las cinco`, `abre a las cinco / cuesta cinco`, `Closes = cierra.`])
		],
		vocab: `a visitor center = centro de visitantes
a map = mapa
a block = cuadra, manzana
a corner = esquina
an adult = adulto
a ticket = boleto, entrada
free = gratis
a bus = autobús
a stop = parada
a lake = lago`,
		remember: [`Could you tell me where / what time / if…?`, `Walk two blocks; turn left / right.`],
		exam: EXAM_LISTEN,
		speakers: { Anna: 'female', Ray: 'male' },
		passageTitle: 'At the visitor center',
		text: `Anna: Excuse me, could you tell me if this is the visitor center?
Ray: Yes, it is. How can I help you?
Anna: I'd like to know what there is to see in the city. I only have one day.
Ray: Do you like art or nature?
Anna: Both!
Ray: Then I recommend the City Museum and the lake park. Take this map.
Anna: Thank you. Could you tell me where the museum is?
Ray: It's on Park Avenue, about ten minutes on foot. Walk two blocks, then turn left at the bank.
Anna: And do you know what time it opens?
Ray: It opens at ten and closes at five.
Anna: Can you tell me how much the ticket costs?
Ray: Twelve dollars for adults, but it's free for children.
Anna: Great. Do you know where I can have lunch near the museum?
Ray: There's a café called The Blue Door, next to the museum. They make a great soup.
Anna: Could you tell me if it's expensive?
Ray: Not at all. A soup and a sandwich cost about nine dollars.
Anna: And how can I get to the lake park afterwards?
Ray: Take bus number twelve. It leaves every fifteen minutes. The driver will tell you the stop.
Anna: Thank you so much. You've been very helpful!
Ray: My pleasure. Enjoy your day!`,
		tr: `Anna: Disculpe, ¿podría decirme si este es el centro de visitantes?
Ray: Sí, lo es. ¿En qué puedo ayudarla?
Anna: Quisiera saber qué hay para ver en la ciudad. Solo tengo un día.
Ray: ¿Le gusta el arte o la naturaleza?
Anna: ¡Las dos cosas!
Ray: Entonces le recomiendo el Museo de la Ciudad y el parque del lago. Tome este mapa.
Anna: Gracias. ¿Podría decirme dónde está el museo?
Ray: Está en Park Avenue, a unos diez minutos a pie. Camine dos cuadras y luego gire a la izquierda en el banco.
Anna: ¿Y sabe a qué hora abre?
Ray: Abre a las diez y cierra a las cinco.
Anna: ¿Puede decirme cuánto cuesta la entrada?
Ray: Doce dólares para adultos, pero es gratis para niños.
Anna: Estupendo. ¿Sabe dónde puedo almorzar cerca del museo?
Ray: Hay una cafetería llamada The Blue Door, junto al museo. Hacen una sopa buenísima.
Anna: ¿Podría decirme si es cara?
Ray: Para nada. Una sopa y un sándwich cuestan unos nueve dólares.
Anna: ¿Y cómo puedo llegar al parque del lago después?
Ray: Tome el autobús número doce. Sale cada quince minutos. El conductor le dirá la parada.
Anna: Muchas gracias. ¡Ha sido muy amable!
Ray: Un placer. ¡Que disfrute su día!`,
		q: `Where is Anna? | *at a visitor center | in a hotel | in a museum || «Could you tell me if this is the visitor center?» || ¿Dónde está Anna?
How much time does Anna have in the city? | two days | one week | *one day || «I only have one day.» || ¿Cuánto tiempo tiene Anna en la ciudad?
What does Anna like? | only art | *art and nature | only nature || «Do you like art or nature?» – «Both!» || ¿Qué le gusta a Anna?
What does Ray recommend? | *the City Museum and the lake park | the airport and the bank | a restaurant only || «I recommend the City Museum and the lake park.» || ¿Qué le recomienda Ray?
Where is the museum? | on Lake Street | on Main Street | *on Park Avenue || «It's on Park Avenue.» || ¿Dónde está el museo?
How long does it take to walk there? | two minutes | *about ten minutes | an hour || «…about ten minutes on foot.» || ¿Cuánto se tarda en llegar a pie?
Where must Anna turn left? | *at the bank | at the museum | at the café || «Turn left at the bank.» || ¿Dónde gira Anna a la izquierda?
What time does the museum open? | at five | at nine | *at ten || «It opens at ten and closes at five.» || ¿A qué hora abre el museo?
How much is the ticket for adults? | nine dollars | *twelve dollars | fifteen dollars || «Twelve dollars for adults.» || ¿Cuánto cuesta la entrada para adultos?
Who doesn't pay? | *children | adults | students || «It's free for children.» || ¿Quién no paga?
Where can Anna have lunch? | at the bank | at the park | *at The Blue Door || «There's a café called The Blue Door, next to the museum.» || ¿Dónde puede almorzar Anna?
What do they make well at the café? | pizza | *soup | cake || «They make a great soup.» || ¿Qué hacen bien en la cafetería?
How much does a soup and a sandwich cost? | *about nine dollars | about thirty dollars | twelve dollars || «A soup and a sandwich cost about nine dollars.» || ¿Cuánto cuestan una sopa y un sándwich?
How can Anna get to the lake park? | on foot | by taxi | *by bus number twelve || «Take bus number twelve.» || ¿Cómo puede llegar Anna al parque del lago?`
	}),

	fill('en_a2_2_email', "Fórmulas de correo", {
		match: `Dear Mr. Brown, = Estimado Sr. Brown:
Hi Anna, = Hola, Anna:
I'm writing to … = Te escribo para …
Please find attached … = Te adjunto …
I look forward to hearing from you. = Quedo a la espera de tu respuesta.
Best regards, = Saludos cordiales,
Sincerely, = Atentamente,
Take care, = Cuídate,
See you soon, = Hasta pronto,`,
		covers: ['en22.email'],
		hook: `Un correo formal y uno a un amigo no empiezan ni terminan igual. Con cinco fórmulas escribes casi cualquier correo.`,
		intro: `Un correo tiene un saludo, un motivo, una petición y una despedida, y las palabras cambian según a quién escribes. En un correo formal (a una empresa, a un jefe) empiezas con Dear + Mr. / Ms. + apellido, dices I am writing to… y terminas con Sincerely o Best regards. Con un amigo basta Hi, Anna, y terminas con Take care o See you soon. Los correos formales evitan las contracciones y el lenguaje de chat. Y I look forward to va seguido de -ing: I look forward to hearing from you.`,
		tips: [
			rule(`Saludo y despedida`, `Formal: Dear Mr. Brown, / Dear Ms. Lee, / Dear Sir or Madam, … Best regards, / Sincerely, / Kind regards. Informal: Hi Anna, / Hello Tom, … Take care, / See you soon, / Thanks! En Estados Unidos, Ms. se usa para una mujer sin importar su estado civil.`, [[`Dear Ms. Lee, … Sincerely, Anna Smith`, `Estimada señora Lee, … Atentamente, Anna Smith`, `Dear Ms. Lee,Sincerely`], [`Hi Tom, … See you soon!`, `Hola Tom, … ¡Hasta pronto!`, `Hi Tom,See you soon`]], [`Saludo a una empresa que no conoces: ____ Sir or Madam,`, `Dear`, `Hi / Hey`, `Con un desconocido, Dear.`], { visual: pairs(`correo formal`, `correo informal`, [[`Dear Mr. Brown,`, `Hi Tom,`], [`I am writing to ask…`, `I'm writing to ask…`], [`Could you please send…?`, `Can you send…?`], [`I look forward to hearing from you.`, `Write soon!`], [`Sincerely, / Best regards,`, `Take care, / Thanks!`]], `Misma intención, distinto tono.`) }),
			rule(`I am writing to…`, `Para decir el motivo: I am writing to ask about…, I am writing to complain about…, I am writing to inform you that… Después de to va el verbo base. Para agradecer: Thank you for your email.`, [[`I am writing to ask about your English classes.`, `Le escribo para preguntar por sus clases de inglés.`, `I am writing to ask`], [`Thank you for your email.`, `Gracias por su correo.`, `Thank you for`]], [`Le escribo para quejarme: I am writing ____ complain.`, `to`, `for / about`, `I am writing to + verbo.`]),
			rule(`Pedir con please`, `Could you please send…? Please find the document attached. Please let me know if you have any questions. En un correo, could suena más amable que can. Para una queja: I would like a refund.`, [[`Could you please send me the price list?`, `¿Podría enviarme la lista de precios, por favor?`, `Could you please send`], [`Please let me know if you have any questions.`, `Avíseme si tiene alguna pregunta.`, `Please let me know`]], [`Para pedir con cortesía: ____ you please send me the file?`, `Could`, `Do / Are`, `Could you please es la forma cortés.`], { visual: pairs(`en vez de…`, `escribe…`, [[`Give me the file.`, `Could you please send me the file?`], [`I want a refund.`, `I would like a refund, please.`], [`Answer me.`, `I look forward to hearing from you.`], [`Bye!`, `Sincerely, / Best regards,`]], `Cuatro frases secas y su versión cortés.`) }),
			rule(`I look forward to + -ing`, `La frase I look forward to hearing from you («espero tener noticias suyas») lleva -ing: to aquí es una preposición. No se dice «I look forward to hear». Lo mismo con I look forward to seeing you.`, [[`I look forward to hearing from you.`, `Espero tener noticias suyas.`, `look forward to hearing`], [`We look forward to seeing you.`, `Tenemos ganas de verte.`, `look forward to seeing`]], [`Espero verte: I look forward to ____ you.`, `seeing`, `see / to see`, `Look forward to + -ing.`], { trap: `«I look forward to hear from you» es el error más común: después de look forward to va el -ing.` })
		],
		remember: [`Dear Mr. / Ms. + apellido; Sincerely / Best regards.`, `I am writing to + verbo; I look forward to + -ing.`],
		vocab: `a greeting = saludo
formal = formal
informal = informal
an email = correo electrónico
to attach = adjuntar
a reply = respuesta
a complaint = queja
a refund = reembolso
to inform = informar
to ask for = pedir`,
		table: { columns: [`parte`, `formal`, `informal`], rows: [[`saludo`, `Dear Ms. Lee,`, `Hi Anna,`], [`motivo`, `I am writing to…`, `I'm writing to…`], [`petición`, `Could you please…?`, `Can you…?`], [`despedida`, `Sincerely, / Best regards,`, `Take care, / See you soon,`]] },
		context: [`Dear Ms. Lee, I am writing to ask about your English classes. Could you please send me the schedule? I look forward to hearing from you. Sincerely, Carla Ruiz`, `Estimada señora Lee: le escribo para preguntar por sus clases de inglés. ¿Podría enviarme el horario, por favor? Espero tener noticias suyas. Atentamente, Carla Ruiz`],
		mistakes: [[`I look forward to hear from you.`, `I look forward to hearing from you.`, `Look forward to va con -ing.`], [`Hi Sir or Madam,`, `Dear Sir or Madam,`, `Con desconocidos se escribe Dear.`]],
		s: `To a company you don't know: ____ Sir or Madam, | Dear | Hi, Hey, Love | A una empresa que no conoces: Estimado señor o señora. | Con desconocidos se abre con Dear.
I am ____ to ask about your English classes. | writing | write, written, wrote | Le escribo para preguntar por sus clases de inglés. | I am writing to + verbo.
I am writing ____ complain about my order. | to | for, that, about | Le escribo para quejarme de mi pedido. | I am writing to + verbo.
Could you please ____ me the price list? | send | to send, sending, sends | ¿Podría enviarme la lista de precios, por favor? | Could you please + verbo base.
I ____ forward to hearing from you. | look | wait, see, watch | Espero tener noticias suyas. | La fórmula es I look forward to.
I look forward to ____ from you. | hearing | hear, to hear, heard | Espero tener noticias suyas. | Look forward to + -ing.
____ regards, Anna Smith. (formal ending) | Best / Kind | Love, Big, Dear | Atentamente, Anna Smith. | Un cierre formal: Best regards o Kind regards.
To a friend: Take ____! | care | cares, cared, caring | A un amigo: ¡Cuídate! | La fórmula es Take care.
Thank you ____ your email. | for | to, of, about | Gracias por su correo. | Se agradece con thank you for.
Please find the document ____. | attached | attach, attaching, to attach | Le envío el documento adjunto. | Please find the document attached.
I'm sorry ____ the delay. | for / about | of, to, by | Siento el retraso. | Se pide perdón con sorry for o sorry about.
____ you for your help. | Thank | Thanks, Thanked, Thankful | Gracias por su ayuda. | Thank you for.
I am writing to ____ you that the meeting is on Monday. | inform | informing, information, informs | Le escribo para informarle de que la reunión es el lunes. | I am writing to + verbo base.
Hi Anna, ____ you free on Friday? | are | is, do, does | Hola, Anna, ¿estás libre el viernes? | Con you se usa are.
Please let me know if you have any ____. | questions | question, asks, asking | Avíseme si tiene alguna pregunta. | Después de any, plural: questions.
Dear ____ Brown, (a man you don't know) | Mr. | Mrs., Mister, Miss | Estimado señor Brown. | Mr. es para un hombre, antes del apellido.
____, Carla Ruiz. (a formal ending in the US) | Sincerely | Sincere, Sincerity, Sincerly | Atentamente, Carla Ruiz. | Un cierre formal: Sincerely.
Thanks a lot! ____ you soon. (informal) | See | Look, Watch, Hear | ¡Muchas gracias! Nos vemos pronto. | La despedida informal: See you soon.
Hope to hear ____ you soon. | from | of, at, by | Espero tener noticias tuyas pronto. | Se dice hear from you.
I would like to ask ____ some information. | for | to, at, of | Quisiera pedir algo de información. | Pedir algo: ask for.
`
	}),

	read('en_a2_2_read_emails', 'A broken lamp: two emails', {
		covers: ['en22.email', 'en22.polite-requests', 'en22.connectors'],
		hook: `Carla compró una lámpara de regalo para su hermana. Llegó tarde y rota. Su queja es muy educada; la respuesta, también.`,
		intro: `Dos correos, uno detrás de otro: una queja de una clienta y la respuesta de la empresa. Los dos son formales y usan las fórmulas que acabas de ver: Dear…, I am writing to…, Could you please…?, I look forward to…, Sincerely. La historia es inventada, pero la situación es muy común. Lee primero el correo de Carla para saber qué problema tiene y qué pide. Después lee la respuesta: ¿qué soluciona la empresa, y qué más le da?`,
		tips: [
			rule(`Quién escribe y qué quiere`, `Antes de leer los detalles, busca el motivo: I am writing to complain… (queja). Después busca la petición: I would like… / Could you please…? Y la despedida: Sincerely.`, [[`I am writing to complain about my order.`, `Le escribo para quejarme de mi pedido.`, `I am writing to complain`], [`I would like a refund.`, `Quisiera un reembolso.`, `I would like`]], [`«I am writing to complain» indica…`, `una queja`, `una invitación / una oferta`, `Complain = quejarse.`]),
			rule(`El tono de la respuesta`, `La respuesta pide perdón y ofrece una solución: I am very sorry about the problem. We are going to send you a new lamp. You don't have to send the broken lamp back. Fíjate en el tono: es amable pero formal, casi sin contracciones.`, [[`I am very sorry about the problem.`, `Lamento mucho el problema.`, `I am very sorry`], [`You don't have to send it back.`, `No tiene que devolverlo.`, `don't have to`]], [`«You don't have to send it back» significa…`, `no hace falta devolverlo`, `está prohibido devolverlo / debe devolverlo`, `Don't have to = no hace falta.`], { visual: pairs(`el cliente pide`, `la empresa ofrece`, [[`a refund or a new lamp`, `a new lamp today`], [`a quick reply`, `an answer the same day`], [`—`, `a ten-dollar coupon`]], `Qué pide Carla y qué le da la empresa.`) }),
			rule(`Palabras del pedido`, `An order es un pedido; to arrive late, llegar tarde; damaged, dañado; broken, roto; a coupon, un cupón de descuento; to deliver, entregar; delivery, entrega.`, [[`The lamp arrived late and broken.`, `La lámpara llegó tarde y rota.`, `arrived late,broken`], [`a ten-dollar coupon`, `un cupón de diez dólares`, `coupon`]], [`«Delivery» significa…`, `entrega`, `devolución / regalo`, `Delivery = entrega.`])
		],
		vocab: `an order = pedido
a lamp = lámpara
a gift = regalo
a complaint = queja
damaged = dañado
broken = roto
a refund = reembolso
a coupon = cupón
delivery = entrega
a discount = descuento`,
		remember: [`I am writing to complain; I would like a refund.`, `Respuesta: I am very sorry + una solución + Kind regards.`],
		exam: EXAM_READ,
		passageTitle: 'A broken lamp: two emails',
		text: `Subject: Order 4471 – damaged lamp

Dear Sir or Madam,

I am writing to complain about the lamp I ordered from your website on March 3. The lamp arrived ten days late, and it was broken. I am very disappointed because I bought it as a gift for my sister's birthday, which was last Saturday. I have been a customer of your store for three years, and this is the first time I have had a problem.

I would like a refund, or a new lamp as soon as possible. I am attaching a photo of the box. Could you please reply this week? I look forward to hearing from you.

Sincerely,
Carla Ruiz

Subject: Re: Order 4471 – damaged lamp

Dear Ms. Ruiz,

Thank you for your email. I am very sorry about the problem. We always check our lamps before we send them, so the lamp was probably damaged during delivery. Although this does not happen often, we understand how disappointing it is.

We are going to send you a new lamp today, and you will receive it by Friday. You don't have to send the broken lamp back. We will also give you a ten-dollar coupon for your next order. Please let me know if you have any questions.

Kind regards,
Daniel Ford
Customer Service`,
		tr: `Asunto: Pedido 4471 – lámpara dañada

Estimados señores:

Les escribo para quejarme de la lámpara que pedí en su sitio web el 3 de marzo. La lámpara llegó con diez días de retraso y estaba rota. Estoy muy decepcionada porque la compré como regalo para el cumpleaños de mi hermana, que fue el sábado pasado. Soy clienta de su tienda desde hace tres años, y es la primera vez que tengo un problema.

Quisiera un reembolso, o una lámpara nueva lo antes posible. Adjunto una foto de la caja. ¿Podrían responder esta semana, por favor? Espero tener noticias suyas.

Atentamente,
Carla Ruiz

Asunto: Re: Pedido 4471 – lámpara dañada

Estimada señora Ruiz:

Gracias por su correo. Lamento mucho el problema. Siempre revisamos nuestras lámparas antes de enviarlas, así que la lámpara probablemente se dañó durante la entrega. Aunque esto no ocurre a menudo, entendemos lo decepcionante que es.

Le vamos a enviar una lámpara nueva hoy, y la recibirá el viernes. No tiene que devolver la lámpara rota. También le daremos un cupón de diez dólares para su próximo pedido. Avíseme si tiene alguna pregunta.

Atentamente,
Daniel Ford
Atención al cliente`,
		q: `What is the number of Carla's order? | 3447 | *4471 | 1744 || «Subject: Order 4471.» || ¿Cuál es el número del pedido de Carla?
When did Carla order the lamp? | *on March 3 | on March 13 | on May 3 || «…ordered from your website on March 3.» || ¿Cuándo pidió Carla la lámpara?
How late was the lamp? | two days | one month | *ten days || «The lamp arrived ten days late.» || ¿Con cuánto retraso llegó la lámpara?
What was wrong with the lamp? | It was the wrong color. | *It was broken. | It was very small. || «…and it was broken.» || ¿Qué le pasaba a la lámpara?
Who was the lamp for? | *her sister | Carla | her mother || «…a gift for my sister's birthday.» || ¿Para quién era la lámpara?
What does Carla want? | a discount | a different color | *a refund or a new lamp || «I would like a refund, or a new lamp.» || ¿Qué quiere Carla?
What does Carla attach? | a receipt | *a photo of the box | a map || «I am attaching a photo of the box.» || ¿Qué adjunta Carla?
How does Carla finish her email? | *Sincerely, Carla Ruiz | Love, Carla | Hi! Carla || «Sincerely, Carla Ruiz.» || ¿Cómo termina Carla su correo?
Who answers the email? | Carla's sister | a doctor | *Daniel Ford from Customer Service || «Daniel Ford, Customer Service.» || ¿Quién responde al correo?
Why was the lamp probably broken? | Carla dropped it. | *It was damaged during delivery. | The store was closed. || «…the lamp was probably damaged during delivery.» || ¿Por qué estaba rota la lámpara?
What are they going to do today? | *send a new lamp | give a refund | send the broken lamp back || «We are going to send you a new lamp today.» || ¿Qué van a hacer hoy?
When will Carla receive the new lamp? | on Monday | next month | *by Friday || «…you will receive it by Friday.» || ¿Cuándo recibirá Carla la lámpara nueva?
What doesn't Carla have to do? | pay again | *send the broken lamp back | write again || «You don't have to send the broken lamp back.» || ¿Qué no tiene que hacer Carla?
What else do they give her? | *a ten-dollar coupon | a free lamp | a gift card of one hundred dollars || «…a ten-dollar coupon for your next order.» || ¿Qué más le dan?`
	}),

	fill('en_a2_2_verb_patterns', "Verbo + -ing o to", {
		covers: ['en22.verb-patterns'],
		hook: `«Disfruto leer» y «quiero leer» llevan dos formas distintas en inglés: enjoy reading, want to read. Cada verbo elige su patrón.`,
		intro: `Cuando un verbo va seguido de otro, el segundo no está libre: depende del primero. Unos piden el verbo en -ing (enjoy reading, finish working, mind waiting); otros piden to + verbo (want to go, decide to stay, hope to see); y unos pocos aceptan los dos (like, love, hate, start). En español casi siempre decimos el infinitivo (disfruto de leer, quiero leer), así que hay que aprender el patrón de cada verbo, no traducir. Una ayuda: los verbos de planes o deseos (want, hope, plan, decide) llevan to.`,
		tips: [
			rule(`Verbos que piden -ing`, `Enjoy, finish, mind, keep, avoid, practice, stop, suggest: + verbo en -ing. I enjoy cooking. She finished working. Do you mind waiting? Stop making noise! Recuerda que mind ya lo viste con Would you mind…?`, [[`I enjoy listening to music.`, `Disfruto escuchando música.`, `enjoy listening`], [`He finished doing his homework.`, `Terminó de hacer la tarea.`, `finished doing`]], [`Terminé de leer: I finished ____.`, `reading`, `to read / read`, `Después de finish va -ing.`], { trap: `«I enjoy to read» está mal. Después de enjoy va -ing: I enjoy reading.`, visual: pairs(`+ -ing`, `ejemplo`, [[`enjoy`, `I enjoy swimming.`], [`finish`, `We finished eating.`], [`mind`, `Do you mind waiting?`], [`keep`, `He keeps talking.`], [`avoid`, `Avoid driving at night.`]], `Cinco verbos que piden -ing.`) }),
			rule(`Verbos que piden to`, `Want, need, hope, plan, decide, learn, promise, refuse, agree, afford + to + verbo base: I want to go. She decided to stay. We plan to travel. También would like to + verbo (ya lo conoces).`, [[`I want to learn English.`, `Quiero aprender inglés.`, `want to learn`], [`They decided to move.`, `Decidieron mudarse.`, `decided to move`]], [`Decidió quedarse: He decided ____ here.`, `to stay`, `staying / stay`, `Después de decide va to + verbo.`], { visual: pairs(`+ to + verbo`, `ejemplo`, [[`want`, `I want to go.`], [`need`, `You need to rest.`], [`hope`, `I hope to see you.`], [`plan`, `We plan to travel.`], [`promise`, `She promised to call.`]], `Verbos de deseo y de plan.`) }),
			rule(`Like, love, hate: los dos`, `Like, love y hate aceptan -ing o to sin mucha diferencia: I like cooking / I like to cook. I love swimming / I love to swim. Con would like solo to: I would like to swim.`, [[`I love running. I love to run.`, `Me encanta correr.`, `love running,love to run`], [`I'd like to go home.`, `Quisiera irme a casa.`, `I'd like to go`]], [`Quisiera descansar: I'd like ____.`, `to rest`, `resting / rest`, `Con would like va to + verbo.`]),
			rule(`Persona + to + verbo`, `Con want, need y would like se puede poner una persona: I want you to come. She asked him to help. En español se usa «que»: quiero que vengas. En inglés no hay «que»: I want you to come, nunca «I want that you come».`, [[`I want you to come to the party.`, `Quiero que vengas a la fiesta.`, `want you to come`], [`She asked him to help her.`, `Ella le pidió que la ayudara.`, `asked him to help`]], [`Quiero que vengas: I want you ____.`, `to come`, `come / that you come`, `Persona + to + verbo, sin que.`])
		],
		remember: [`enjoy, finish, mind, keep, avoid, practice + -ing; want, need, hope, plan, decide + to.`, `Persona + to + verbo: I want you to come.`],
		vocab: `to enjoy = disfrutar
to finish = terminar
to decide = decidir
to hope = esperar
to plan = planear
to promise = prometer
to refuse = negarse
to keep = seguir, mantener
to avoid = evitar
to practice = practicar`,
		table: { columns: [`+ -ing`, `+ to + verbo`, `los dos`], rows: [[`enjoy, finish, mind`, `want, need, hope`, `like, love, hate`], [`keep, avoid`, `plan, decide, promise`, `start, begin`], [`practice, stop`, `refuse, learn`, ``]] },
		context: [`I enjoy cooking, and I want to open a small restaurant. I plan to start next year. I've finished saving the money, so I need to find a place.`, `Disfruto cocinando y quiero abrir un restaurante pequeño. Planeo empezar el año que viene. He terminado de ahorrar el dinero, así que necesito encontrar un local.`],
		mistakes: [[`I enjoy to read.`, `I enjoy reading.`, `Después de enjoy va -ing.`], [`I want that you come.`, `I want you to come.`, `En inglés: persona + to + verbo, sin que.`]],
		s: `I enjoy ____ to music. | listening | listen, to listen, listened | Disfruto escuchando música. | Después de enjoy va -ing.
She wants ____ a new job. | to find | find, finding, found | Ella quiere encontrar un trabajo nuevo. | Después de want va to + verbo.
We decided ____ the house. | to sell | sell, selling, sold | Decidimos vender la casa. | Después de decide va to + verbo.
He finished ____ his homework at nine. | doing | do, to do, did | Terminó de hacer la tarea a las nueve. | Después de finish va -ing.
I hope ____ you soon. | to see | see, seeing, saw | Espero verte pronto. | Después de hope va to + verbo.
They plan ____ to Canada next year. | to travel | travel, traveling, traveled | Planean viajar a Canadá el año que viene. | Después de plan va to + verbo.
Do you mind ____ the window? | closing | close, to close, closed | ¿Te importaría cerrar la ventana? | Después de mind va -ing.
She promised ____ me. | to call | call, calling, called | Prometió llamarme. | Después de promise va to + verbo.
I need ____ more water. | to drink | drink, drinking, drank | Necesito beber más agua. | Después de need va to + verbo.
He keeps ____ the same joke. | telling | tell, to tell, told | Sigue contando el mismo chiste. | Después de keep va -ing.
I'd like ____ you tomorrow. | to see | see, seeing, saw | Quisiera verte mañana. | Después de would like va to + verbo.
We avoid ____ on the highway at rush hour. | driving | drive, to drive, drove | Evitamos conducir por la autopista en la hora punta. | Después de avoid va -ing.
She learned ____ the piano as a child. | to play | play, playing, played | Aprendió a tocar el piano de niña. | Después de learn va to + verbo.
I practice ____ English every day. | speaking | speak, to speak, spoke | Practico hablar inglés todos los días. | Después de practice va -ing.
He refused ____ the money. | to take | take, taking, took | Se negó a tomar el dinero. | Después de refuse va to + verbo.
I want you ____ to the party. | to come | come, coming, came | Quiero que vengas a la fiesta. | Persona + to + verbo, sin que.
I love ____ in the morning. | running / to run | run, ran, runs | Me encanta correr por la mañana. | Love admite -ing o to + verbo.
Stop ____ so much noise! | making | make, to make, made | ¡Dejen de hacer tanto ruido! | Después de stop va -ing.
She is learning ____ Spanish. | to speak | speak, speaking, spoke | Está aprendiendo a hablar español. | Después de learn va to + verbo.
We can't afford ____ a new car. | to buy | buy, buying, bought | No podemos permitirnos comprar un carro nuevo. | Después de afford va to + verbo.
`
	}),

	fill('en_a2_2_phrasal', 'Phrasal verbs I', {
		match: `to get up
to turn on
to turn off
to put on
to take off
to look for
to pick up
to give up
to find out`,
		covers: ['en22.phrasal-1'],
		hook: `Get up, turn off, look for: un verbo más una palabrita que cambia el significado. Y con it, la palabrita va al final: turn it off.`,
		intro: `Un phrasal verb es un verbo seguido de una partícula (up, on, off, out) y el significado es nuevo: get up es levantarse, look for es buscar. El inglés cotidiano está lleno de ellos. Algunos se pueden separar: turn on the light o turn the light on. Pero si el objeto es un pronombre (it, them, me), la partícula va siempre después: turn it on, nunca «turn on it». Otros no se separan nunca: look for (look for it, no «look it for»). Apréndelos con una frase completa, no sueltos.`,
		tips: [
			rule(`Verbo + partícula = significado nuevo`, `Get up (levantarse), turn on / off (encender / apagar), put on / take off (ponerse / quitarse ropa), look for (buscar), pick up (recoger), give up (rendirse), find out (descubrir, averiguar). La partícula cambia el significado: look at es mirar y look for es buscar.`, [[`I get up at seven.`, `Me levanto a las siete.`, `get up`], [`Turn off the TV, please.`, `Apaga el televisor, por favor.`, `Turn off`]], [`Me quito el abrigo: I ____ my coat.`, `take off`, `put off / get off`, `Take off es quitarse una prenda.`], { visual: pairs(`phrasal verb`, `significado`, [[`get up`, `levantarse`], [`turn on / off`, `encender / apagar`], [`put on / take off`, `ponerse / quitarse`], [`look for`, `buscar`], [`pick up`, `recoger`], [`give up`, `rendirse`], [`find out`, `averiguar`]], `Siete phrasal verbs de cada día.`) }),
			rule(`Se pueden separar: turn it off`, `Con un nombre puedes poner la partícula antes o después: turn off the light / turn the light off. Con un pronombre (it, them, me, him), siempre en medio: turn it off, pick them up, put it on. Nunca «turn off it».`, [[`Turn the light off. / Turn it off.`, `Apaga la luz. / Apágala.`, `Turn the light off,Turn it off`], [`Pick up the kids. / Pick them up.`, `Recoge a los niños. / Recógelos.`, `Pick them up`]], [`Apágalo: Turn ____.`, `it off`, `off it / off`, `Con pronombre, la partícula va después de it.`], { trap: `«Turn off it» y «pick up them» están mal: con pronombre, la partícula va al final: turn it off.` }),
			rule(`No se separan: look for, get up`, `Hay phrasal verbs que no se separan: look for (buscar), get up (levantarse), give up (rendirse). Con un pronombre: look for it (nunca «look it for»). Los que no llevan objeto, como get up y give up, no se separan por definición.`, [[`I'm looking for my keys. I'm looking for them.`, `Busco mis llaves. Las busco.`, `looking for,looking for them`], [`Don't give up!`, `¡No te rindas!`, `give up`]], [`Busco mis gafas: I'm ____ my glasses.`, `looking for`, `looking at / watching`, `Look for = buscar; look at = mirar.`], { visual: pairs(`phrasal verb`, `¿se separa?`, [[`turn on / off`, `sí: turn it off`], [`pick up`, `sí: pick it up`], [`put on / take off`, `sí: put it on`], [`look for`, `no: look for it`], [`get up, give up`, `sin objeto`]], `Con it, them o me, la partícula va al final.`) }),
			rule(`Más phrasal verbs de un vistazo`, `Find out = averiguar (I'll find out the time). Pick up también significa recoger a alguien: Can you pick me up at six? Take off también vale para el avión: The plane takes off. Aprende cada uno con una frase corta.`, [[`I'll find out the answer.`, `Voy a averiguar la respuesta.`, `find out`], [`The plane takes off at six.`, `El avión despega a las seis.`, `takes off`]], [`Averiguar: I'll ____ the time of the train.`, `find out`, `find up / look out`, `Find out = averiguar.`])
		],
		remember: [`Con pronombre, la partícula va después: turn it off, pick them up.`, `look for, get up, give up no se separan.`],
		vocab: `to get up = levantarse
to turn on = encender
to turn off = apagar
to put on = ponerse
to take off = quitarse, despegar
to look for = buscar
to pick up = recoger
to give up = rendirse
to find out = averiguar
a light = luz`,
		table: { columns: [`phrasal verb`, `con nombre`, `con pronombre`], rows: [[`turn off`, `turn off the TV / turn the TV off`, `turn it off`], [`pick up`, `pick up the kids / pick the kids up`, `pick them up`], [`put on`, `put on a coat / put a coat on`, `put it on`], [`look for`, `look for the keys`, `look for them`]] },
		context: [`I get up at seven, turn on the radio and put on my clothes. Then I look for my keys. I always find them in my bag. I turn off the radio and go.`, `Me levanto a las siete, enciendo la radio y me pongo la ropa. Luego busco las llaves. Siempre las encuentro en mi bolsa. Apago la radio y salgo.`],
		mistakes: [[`Turn off it.`, `Turn it off.`, `Con pronombre, la partícula va después.`], [`I'm looking at my keys. (los busco)`, `I'm looking for my keys.`, `Look at es mirar; look for es buscar.`]],
		s: `I ____ at seven every morning. | get up | get on, get in, get over | Me levanto a las siete cada mañana. | Levantarse es get up.
It's dark. Please turn ____ the light. | on | in, at, to | Está oscuro. Enciende la luz, por favor. | Encender es turn on.
Turn ____ the TV, please. We're going to bed. | off | in, at, up | Apaga el televisor, por favor. Nos vamos a la cama. | Apagar es turn off.
It's cold. ____ your jacket on. | Put | Take, Make, Do | Hace frío. Ponte la chaqueta. | Ponerse es put on.
It's hot. ____ your sweater off. | Take | Put, Make, Do | Hace calor. Quítate el suéter. | Quitarse es take off.
I'm ____ for my keys. Have you seen them? | looking | watching, seeing, finding | Busco mis llaves. ¿Las has visto? | Buscar es look for.
The phone is on the floor. Pick ____ up. | it | up, them, him | El teléfono está en el suelo. Recógelo. | Con un pronombre, it va en medio: pick it up.
I don't know the answer. I'll find ____. | out | in, up, off | No sé la respuesta. La averiguaré. | Averiguar es find out.
Don't give ____! You can do it. | up | on, in, off | ¡No te rindas! Puedes hacerlo. | Rendirse es give up.
My phone is lost. I'm looking ____ it everywhere. | for | at, to, in | Perdí mi teléfono. Lo busco por todas partes. | Buscar es look for.
This TV is loud. Please turn it ____. | off / down | on, up, in | Este televisor está muy alto. Apágalo, por favor. | Con pronombre: turn it off o turn it down.
The kids are asleep. ____ the light off. | Turn | Put, Make, Go | Los niños duermen. Apaga la luz. | Apagar la luz: turn the light off.
I need to pick ____ my daughter from school at three. | up | on, out, in | Tengo que recoger a mi hija del colegio a las tres. | Recoger es pick up.
Take ____ your shoes before you come in. | off | down, in, at | Quítate los zapatos antes de entrar. | Quitarse es take off.
The plane takes ____ at six. | off | out, in, down | El avión despega a las seis. | Despegar es take off.
It's snowing! Put ____ your coat. | on | in, at, to | ¡Está nevando! Ponte el abrigo. | Ponerse es put on.
Turn the radio ____. I want to listen to the news. | on | off, out, at | Enciende la radio. Quiero escuchar las noticias. | Encender es turn on.
He gave ____ smoking last year. | up | on, off, in | Dejó de fumar el año pasado. | Dejar de hacer algo es give up.
Can you pick ____ up at six? | me | up me, I, my | ¿Puedes pasar a recogerme a las seis? | Con un pronombre, va en medio: pick me up.
I'll find ____ the time of the train. | out | up, off, in | Voy a averiguar la hora del tren. | Averiguar es find out.
`
	}),

	fill('en_a2_2_too_enough', "Too y enough", {
		covers: ['en22.too-enough'],
		hook: `«Muy caro» y «demasiado caro» son cosas distintas: very expensive solo describe; too expensive dice que no puedes comprarlo.`,
		intro: `Too significa «demasiado»: más de lo que conviene, y siempre tiene un problema detrás (too expensive, too tired). No es lo mismo que very, que solo da intensidad. Enough significa «suficiente», y su lugar depende de la palabra: va después del adjetivo (big enough) y antes del nombre (enough money). Con nombres, too much (no contable) y too many (contable). Y con un verbo detrás: too tired to drive; old enough to drive. Para un hispanohablante, la trampa es poner enough antes del adjetivo, o usar too como «muy».`,
		tips: [
			rule(`Too + adjetivo: demasiado`, `Too va antes del adjetivo y dice que hay un problema: This coat is too expensive (no puedo comprarlo). It's too cold to swim. No es «muy»: para eso se usa very. I'm very tired es un dato; I'm too tired to go out es un problema.`, [[`This coat is too expensive.`, `Este abrigo es demasiado caro.`, `too expensive`], [`It's too cold to swim.`, `Hace demasiado frío para nadar.`, `too cold to swim`]], [`Hace demasiado calor: It's ____ hot.`, `too`, `very much / enough`, `Too = demasiado, con un problema.`], { trap: `«Too good» no es «muy bueno»: es «demasiado bueno». Para «muy» se usa very.`, visual: pairs(`very`, `too`, [[`very hot (dato)`, `too hot (problema)`], [`very expensive`, `too expensive to buy`], [`very tired`, `too tired to go out`], [`very big`, `too big for the room`]], `Very describe; too indica un problema.`) }),
			rule(`Enough: suficiente`, `Después del adjetivo: big enough, old enough, warm enough. Antes del nombre: enough money, enough time, enough chairs. Negativa: not big enough = demasiado pequeño. «Enough big» está mal.`, [[`The room isn't big enough for ten people.`, `La habitación no es lo bastante grande para diez personas.`, `big enough`], [`We have enough chairs.`, `Tenemos suficientes sillas.`, `enough chairs`]], [`Suficiente dinero: We have ____ money.`, `enough`, `too / very`, `Enough va antes del nombre.`], { visual: pairs(`estructura`, `ejemplo`, [[`too + adjetivo`, `too expensive`], [`adjetivo + enough`, `big enough`], [`enough + nombre`, `enough money`], [`too much + no contable`, `too much sugar`], [`too many + contable`, `too many cars`]], `Cinco formas de too y enough.`) }),
			rule(`Too much y too many`, `Too much + nombre no contable: too much sugar, too much noise. Too many + nombre contable en plural: too many people, too many cars. Not enough + nombre = muy poco: We don't have enough time.`, [[`There is too much sugar in my coffee.`, `Hay demasiado azúcar en mi café.`, `too much sugar`], [`There are too many cars.`, `Hay demasiados carros.`, `too many cars`]], [`Demasiada gente: too ____ people.`, `many`, `much / enough`, `People es contable: too many.`]),
			rule(`Con un verbo: to + verbo`, `Too + adjetivo + to + verbo: She is too young to drive. Adjetivo + enough + to + verbo: He is old enough to drive. Es muy útil para decir por qué no puedes hacer algo.`, [[`She is too young to drive.`, `Es demasiado joven para conducir.`, `too young to drive`], [`He is old enough to vote.`, `Tiene edad suficiente para votar.`, `old enough to vote`]], [`Edad suficiente para votar: He is old ____ to vote.`, `enough`, `too / much`, `Enough va después del adjetivo.`])
		],
		remember: [`too + adjetivo = demasiado (con problema); adjetivo + enough = suficiente.`, `enough + nombre; too much + no contable; too many + contable.`],
		vocab: `expensive = caro
cheap = barato
enough = suficiente
too much = demasiado
too many = demasiados
noise = ruido
sugar = azúcar
a chair = silla
time = tiempo
money = dinero`,
		table: { columns: [`estructura`, `ejemplo`], rows: [[`too + adjetivo`, `too expensive`], [`adjetivo + enough`, `big enough`], [`enough + nombre`, `enough money`], [`too much / too many`, `too much sugar / too many cars`]] },
		context: [`This apartment is too small for four people, and it's too far from work. But the rent is cheap. We don't have enough money for a bigger one.`, `Este apartamento es demasiado pequeño para cuatro personas, y está demasiado lejos del trabajo. Pero el alquiler es barato. No tenemos suficiente dinero para uno más grande.`],
		mistakes: [[`The room isn't enough big.`, `The room isn't big enough.`, `Enough va después del adjetivo.`], [`I have too many work.`, `I have too much work.`, `Work no es contable: too much.`]],
		s: `This coat is ____ expensive. I can't buy it. | too | enough, much, many | Este abrigo es demasiado caro. No puedo comprarlo. | Too + adjetivo = demasiado.
The room isn't ____ for ten people. It's small. | big enough | enough big, too big, enough | La habitación no es lo bastante grande para diez personas. Es pequeña. | Enough va después del adjetivo.
We don't have ____ chairs for everybody. | enough | too, very, so | No tenemos suficientes sillas para todos. | Enough va antes del nombre.
There are ____ people on the bus. I can't sit. | too many | too much, enough, very much | Hay demasiada gente en el autobús. No puedo sentarme. | People es contable: too many.
There is ____ sugar in my coffee. It's very sweet. | too much | too many, enough, very many | Hay demasiado azúcar en mi café. Está muy dulce. | Sugar no es contable: too much.
He is ____ young to drive. | too | enough, very, so | Es demasiado joven para conducir. | Too + adjetivo + to + verbo.
He isn't old ____ to drive. | enough | too, very, much | No tiene edad suficiente para conducir. | Enough va después del adjetivo.
I'm too tired ____ go out tonight. | to | for, that, of | Estoy demasiado cansado para salir esta noche. | Too + adjetivo + to + verbo.
This soup is ____ hot. I can't eat it. | too | enough, much, many | Esta sopa está demasiado caliente. No puedo comerla. | Too + adjetivo = demasiado.
She speaks English well ____ to work abroad. | enough | too, very, much | Habla inglés lo bastante bien para trabajar en el extranjero. | Enough va después del adverbio.
Do we have ____ money for the tickets? | enough | too, very, so | ¿Tenemos suficiente dinero para los boletos? | Enough va antes del nombre.
It's ____ cold to swim today. | too | enough, very, much | Hace demasiado frío para nadar hoy. | Too + adjetivo + to + verbo.
I don't have ____ time. I'm very busy. | enough | too, very, many | No tengo suficiente tiempo. Estoy muy ocupado. | Enough va antes del nombre.
There are ____ cars in the city. The traffic is terrible. | too many | too much, enough, much | Hay demasiados carros en la ciudad. El tráfico es terrible. | Cars es contable: too many.
I ate ____ food and now my stomach hurts. | too much | too many, enough, many | Comí demasiada comida y ahora me duele el estómago. | Food no es contable: too much.
This bag isn't ____ for my laptop. It's small. | big enough | enough big, too big, enough | Esta bolsa no es lo bastante grande para mi laptop. Es pequeña. | Enough va después del adjetivo.
The test was ____ difficult. I failed. | too | enough, much, many | El examen fue demasiado difícil. Reprobé. | Too + adjetivo = demasiado.
He walks ____ fast for me. I can't follow him. | too | enough, much, many | Camina demasiado rápido para mí. No puedo seguirlo. | Too + adverbio = demasiado.
Is the water warm ____ to swim in? | enough | too, much, very | ¿Está el agua lo bastante caliente para nadar? | Enough va después del adjetivo.
I can't buy this house. It's ____ expensive for us. | too | enough, much, many | No puedo comprar esta casa. Es demasiado cara para nosotros. | Too + adjetivo = demasiado.
`
	}),

	fill('en_a2_2_false_friends', "Falsos amigos", {
		match: `actually
currently
library
bookstore
embarrassed
pregnant
sensible
sensitive
carpet`,
		covers: ['en22.false-friends'],
		hook: `«Actually» no es «actualmente», «library» no es «librería» y «embarrassed» no es «embarazada». Diez palabras que parecen españolas y no lo son.`,
		intro: `Los falsos amigos son palabras inglesas que se parecen a una palabra española pero significan otra cosa. Son una de las mayores fuentes de errores para los hispanohablantes, porque parece que ya las sabes. Actually significa «en realidad», no «actualmente» (eso es currently). Library es biblioteca; la librería es bookstore. Embarrassed es «avergonzado»; embarazada es pregnant. Aprende cada pareja con una frase y no te fíes del parecido: cuando una palabra «suena española», pregúntate dos veces.`,
		tips: [
			rule(`Actually, library, embarrassed`, `Actually = en realidad (para corregir o matizar); actualmente = currently o nowadays. Library = biblioteca; librería = bookstore. Embarrassed = avergonzado; embarazada = pregnant.`, [[`Actually, I don't like coffee.`, `En realidad, no me gusta el café.`, `Actually`], [`I'm embarrassed. I forgot her name.`, `Me da vergüenza. Olvidé su nombre.`, `embarrassed`]], [`Estar embarazada se dice…`, `to be pregnant`, `to be embarrassed / to be embarazed`, `Embarazada es pregnant.`], { trap: `«I'm embarrassed» no significa «estoy embarazada»: significa «me da vergüenza».`, visual: pairs(`parece español…`, `en inglés es…`, [[`actually`, `en realidad (≠ actualmente = currently)`], [`library`, `biblioteca (≠ librería = bookstore)`], [`embarrassed`, `avergonzado (≠ embarazada = pregnant)`], [`carpet`, `alfombra (≠ carpeta = folder)`]], `Cuatro falsos amigos muy frecuentes.`) }),
			rule(`Sensible, attend, assist, carpet`, `Sensible = sensato; sensible = sensitive. Attend = asistir a (una reunión); atender a un cliente = to help, to serve. Assist = ayudar (formal). Carpet = alfombra; carpeta = folder.`, [[`It's a sensible idea to wear a coat.`, `Es una idea sensata ponerse un abrigo.`, `sensible`], [`I'm going to attend a meeting.`, `Voy a asistir a una reunión.`, `attend`]], [`Una persona sensible, que llora con facilidad: She is ____.`, `sensitive`, `sensible / sensual`, `Sensible (español) = sensitive.`], { visual: pairs(`español`, `inglés`, [[`sensato`, `sensible`], [`sensible (emocional)`, `sensitive`], [`asistir a`, `attend`], [`atender, ayudar`, `help / assist`], [`alfombra`, `carpet`], [`carpeta`, `folder`]], `Palabras que se parecen y no significan lo mismo.`) }),
			rule(`Realize, eventually, exit, parents`, `Realize = darse cuenta (realizar = to do, to carry out). Eventually = finalmente, con el tiempo (eventualmente = possibly). Exit = salida; éxito = success. Parents = padres; parientes = relatives.`, [[`I realized I was late.`, `Me di cuenta de que llegaba tarde.`, `realized`], [`Eventually, he got the job.`, `Finalmente consiguió el trabajo.`, `Eventually`]], [`Éxito se dice…`, `success`, `exit / exist`, `Exit es salida; éxito es success.`]),
			rule(`Cómo defenderte de los falsos amigos`, `1) Cuando una palabra «suena a español», comprueba el significado en el contexto. 2) Anota cada falso amigo con una frase corta. 3) Si dudas, usa una palabra simple que conozcas: help en lugar de assist. Lo más fácil es el error de siempre, y tú ya lo conoces.`, [[`Let's go to the library to borrow some books.`, `Vamos a la biblioteca a pedir prestados libros.`, `library`], [`Actually, I live in a small town.`, `En realidad vivo en un pueblo pequeño.`, `Actually`]], [`Una tienda donde se venden libros:`, `a bookstore`, `a library / a librery`, `Library es biblioteca; la tienda es bookstore.`])
		],
		remember: [`actually = en realidad; library = biblioteca; embarrassed = avergonzado.`, `sensible ≠ sensitive; attend = asistir; realize = darse cuenta; exit ≠ éxito.`],
		vocab: `actually = en realidad
currently = actualmente
a library = biblioteca
a bookstore = librería
embarrassed = avergonzado
pregnant = embarazada
sensible = sensato
sensitive = sensible
to attend = asistir
a carpet = alfombra
a folder = carpeta
to realize = darse cuenta
eventually = finalmente
success = éxito`,
		table: { columns: [`parece español`, `en inglés es…`, `en español sería…`], rows: [[`actually`, `en realidad`, `actualmente = currently`], [`library`, `biblioteca`, `librería = bookstore`], [`embarrassed`, `avergonzado`, `embarazada = pregnant`], [`carpet`, `alfombra`, `carpeta = folder`], [`exit`, `salida`, `éxito = success`]] },
		context: [`Actually, I currently work in a library, not in a bookstore. I attended a meeting yesterday and I was embarrassed because I was late.`, `En realidad, actualmente trabajo en una biblioteca, no en una librería. Ayer asistí a una reunión y me dio vergüenza porque llegué tarde.`],
		mistakes: [[`Actually I work in a bank. (actualmente)`, `Currently I work in a bank.`, `Actually significa «en realidad»; actualmente es currently.`], [`I'm embarrassed. (embarazada)`, `I'm pregnant.`, `Embarrassed significa avergonzado, no embarazada.`]],
		s: `I ____ work in a bank. (right now) | currently | actual, eventually, finally | Actualmente trabajo en un banco. | Actualmente = currently.
____, I don't like coffee. I prefer tea. | Actually | Current, Eventually, Recently | En realidad, no me gusta el café. Prefiero el té. | En realidad = actually.
I borrowed a book from the ____. | library | bookstore, librery, bookshelf | Pedí prestado un libro en la biblioteca. | Biblioteca = library.
I bought a book at the ____. | bookstore | library, librery, bookcase | Compré un libro en la librería. | Librería = bookstore.
I was so ____ when I fell in front of everybody. | embarrassed | pregnant, embarazed, excited | Me dio mucha vergüenza cuando me caí delante de todos. | Avergonzado = embarrassed.
She is going to have a baby. She's ____. | pregnant | embarrassed, sensitive, sensible | Va a tener un bebé. Está embarazada. | Embarazada = pregnant.
He cries at sad movies. He is very ____. | sensitive | sensible, sensor, sensation | Llora con las películas tristes. Es muy sensible. | Sensible (emocional) = sensitive.
It's a ____ idea to wear a coat today. It's cold. | sensible | sensitive, sensor, sensation | Es una idea sensata ponerse un abrigo hoy. Hace frío. | Sensato = sensible.
I'm going to ____ a meeting at ten. | attend | assist, atend, attent | Voy a asistir a una reunión a las diez. | Asistir a = attend.
Can I ____ you? (to help in a store) | assist | attend, asist, assit | ¿Puedo ayudarle? | Ayudar (formal) = assist.
The ____ on the floor is blue and very soft. | carpet | folder, carpenter, carton | La alfombra del suelo es azul y muy suave. | Alfombra = carpet.
Put the papers in a ____. | folder / file | carpet, carpenter, carton | Pon los papeles en una carpeta. | Carpeta = folder.
I didn't ____ that it was late until midnight. | realize | make, do, carry | No me di cuenta de que era tarde hasta la medianoche. | Darse cuenta = realize.
After many problems, he ____ got the job. | eventually | eventual, eventualy, possibly | Después de muchos problemas, finalmente consiguió el trabajo. | Finalmente = eventually.
The ____ is on the left. (way out) | exit | success, exist, excellent | La salida está a la izquierda. | Salida = exit.
He worked hard and had a lot of ____. | success | exit, succeed, succession | Trabajó mucho y tuvo mucho éxito. | Éxito = success.
I have many ____ in Texas: aunts, uncles and cousins. | relatives | parents, parientes, partners | Tengo muchos parientes en Texas: tíos y primos. | Parientes = relatives; parents son los padres.
I'm going to a ____ at the university. A teacher will talk for an hour. | lecture | lecturer, reading, lectura | Voy a una conferencia en la universidad. Un profesor hablará una hora. | Conferencia o clase = lecture; lectura es reading.
He is a very ____ man. He always says hello. | nice / friendly | sympathetic, sympathic, simpatic | Es un hombre muy simpático. Siempre saluda. | Simpático = nice o friendly; sympathetic es compasivo.
`
	}),

	read('en_a2_2_read_false_friends', 'Elena\'s first week', {
		covers: ['en22.false-friends', 'en22.polite-requests'],
		hook: `Elena empieza a trabajar en Denver. Entiende «attend» como «atender» y llega a la reunión con una bandeja de café. Es una historia inventada, pero suena muy familiar.`,
		intro: `Una historia inventada sobre una mujer española en su primera semana de trabajo en una oficina de Denver. Elena habla bien inglés, pero cae en tres falsos amigos seguidos: attend, library y embarrassed. Nadie se enoja y al final todos se ríen. Lee primero la historia entera para entender qué malentendido hay en cada escena. Después contesta a las preguntas: te piden quién entendió qué, y por qué.`,
		tips: [
			rule(`Dos significados para una palabra`, `En la historia, cada falso amigo tiene un significado que Elena entiende y otro que el jefe quiere decir. Busca las dos versiones: attend = asistir (lo que quiere el jefe) frente a atender (lo que entiende Elena).`, [[`Will you attend the meeting?`, `¿Vas a asistir a la reunión?`, `attend`], [`She thought: serve the guests.`, `Ella pensó: atender a los invitados.`, `serve`]], [`«Attend a meeting» significa…`, `asistir a una reunión`, `atender a la gente / preparar una reunión`, `Attend = asistir a.`]),
			rule(`Reacciones corteses`, `Cuando alguien comete un error, se responde con humor y cortesía: Don't worry! No problem. It happens to everybody. El texto termina con estas frases.`, [[`Don't worry. It happens to everybody.`, `No te preocupes. Le pasa a todo el mundo.`, `Don't worry`], [`Could you tell me the difference?`, `¿Podrías decirme la diferencia?`, `Could you tell me`]], [`«It happens to everybody» significa…`, `le pasa a todos`, `no le pasa a nadie / pasará mañana`, `Everybody = todo el mundo.`], { visual: pairs(`palabra inglesa`, `lo que entendió Elena`, [[`attend`, `atender (servir café)`], [`library`, `librería (comprar un libro)`], [`embarrassed`, `embarazada`]], `Tres falsos amigos de la historia.`) }),
			rule(`Pasado simple en la historia`, `La historia está en pasado simple: arrived, asked, laughed, was. Busca el verbo y la hora o el lugar. Los irregulares (went, thought, said) ya los conoces.`, [[`She went to the library.`, `Fue a la biblioteca.`, `went`], [`He said: don't worry.`, `Dijo: no te preocupes.`, `said`]], [`«She thought» es…`, `pasado de think`, `futuro de think / presente de think`, `Thought es el pasado irregular de think.`])
		],
		vocab: `a manager = jefe, gerente
a meeting = reunión
a library = biblioteca
a bookstore = librería
embarrassed = avergonzado
a tray = bandeja
a cookie = galleta
a colleague = colega
to laugh = reír
a mistake = error`,
		remember: [`attend = asistir; library = biblioteca; embarrassed = avergonzado.`, `Don't worry. It happens to everybody.`],
		exam: EXAM_READ,
		passageTitle: 'Elena\'s first week',
		text: `Elena is from Madrid. Last month she started a new job in an office in Denver. Her English is good, but in her first week she made three funny mistakes.

On Monday, her manager, Mr. Cole, said, "There is an important meeting at ten. Will you attend?" Elena thought he wanted her to serve the guests. At ten o'clock she arrived with a tray of coffee and cookies. Everybody looked at her, and then they all laughed. Mr. Cole said, "Thank you, Elena, but I only wanted you to come to the meeting!"

On Tuesday, her colleague Dan asked, "Where can I buy a book about Denver?" "In the library," she answered. Dan was surprised. "The library doesn't sell books. It lends them!" Elena laughed too. In Spanish a "librería" sells books. In English that is a "bookstore", and a "library" only lends them.

On Wednesday, Elena felt very bad about all her mistakes. She said to Dan, "I'm so embarrassed!" Dan, who studies Spanish, smiled. "Don't worry," he said. "Everybody makes mistakes. It happens to everybody. And please remember: in English, 'embarrassed' does not mean pregnant!" Elena laughed so much that she cried.

Now Elena has a notebook with all the false friends she knows. Eventually, she says, her notebook will be bigger than her dictionary.`,
		tr: `Elena es de Madrid. El mes pasado empezó un trabajo nuevo en una oficina de Denver. Su inglés es bueno, pero en su primera semana cometió tres errores graciosos.

El lunes, su jefe, el señor Cole, dijo: «Hay una reunión importante a las diez. ¿Vas a asistir?». Elena pensó que quería que atendiera a los invitados. A las diez llegó con una bandeja de café y galletas. Todos la miraron y después se rieron. El señor Cole dijo: «Gracias, Elena, ¡pero solo quería que vinieras a la reunión!».

El martes, su colega Dan preguntó: «¿Dónde puedo comprar un libro sobre Denver?». «En la biblioteca», respondió ella. Dan se sorprendió. «¡La biblioteca no vende libros! ¡Los presta!». Elena también se rio. En español una «librería» vende libros. En inglés eso es una «bookstore», y una «library» solo los presta.

El miércoles, Elena se sentía muy mal por todos sus errores. Le dijo a Dan: «¡Qué vergüenza!». Dan, que estudia español, sonrió. «No te preocupes», dijo. «Todo el mundo comete errores. Le pasa a todos. Y recuerda: ¡en inglés, “embarrassed” no significa embarazada!». Elena se rio tanto que lloró.

Ahora Elena tiene un cuaderno con todos los falsos amigos que conoce. Finalmente, dice, su cuaderno será más grande que su diccionario.`,
		q: `Where is Elena from? | Mexico | Denver | *Madrid || «Elena is from Madrid.» || ¿De dónde es Elena?
Where does she work now? | in a school | *in an office in Denver | in a hospital || «…a new job in an office in Denver.» || ¿Dónde trabaja ahora?
How many funny mistakes did she make? | *three | one | two || «…she made three funny mistakes.» || ¿Cuántos errores graciosos cometió?
What did Mr. Cole ask on Monday? | to bring coffee | to leave early | *to attend a meeting || «There is an important meeting at ten. Will you attend?» || ¿Qué le pidió el señor Cole el lunes?
What did Elena bring to the meeting? | a book | *a tray of coffee and cookies | a computer || «…she arrived with a tray of coffee and cookies.» || ¿Qué llevó Elena a la reunión?
Why did Elena think that? | *She thought «attend» meant «serve». | She was hungry. | She was a waiter before. || «Elena thought he wanted her to serve the guests.» || ¿Por qué pensó eso Elena?
What did Dan want to buy? | a map | a coffee | *a book about Denver || «Where can I buy a book about Denver?» || ¿Qué quería comprar Dan?
What was Elena's wrong answer? | at the bookstore | *in the library | at the bank || «In the library,» she answered. || ¿Cuál fue la respuesta equivocada de Elena?
What does a library do? | *It lends books. | It sells books. | It makes books. || «The library doesn't sell books. It lends them!» || ¿Qué hace una biblioteca?
What is the English word for «librería»? | library | bookcase | *bookstore || «In English that is a "bookstore".» || ¿Cuál es la palabra inglesa para «librería»?
What did Elena say on Wednesday? | I'm pregnant. | *I'm so embarrassed. | I'm tired. || «I'm so embarrassed!» || ¿Qué dijo Elena el miércoles?
What does Dan say about «embarrassed»? | *It does not mean pregnant. | It means pregnant. | It is a Spanish word. || «'Embarrassed' does not mean pregnant!» || ¿Qué dice Dan de «embarrassed»?
What does Elena have now? | a bigger job | a Spanish dictionary only | *a notebook of false friends || «Elena has a notebook with all the false friends she knows.» || ¿Qué tiene ahora Elena?`
	}),

	listen('en_a2_2_listen_landlord', 'Renting an apartment', {
		covers: ['en22.should', 'en22.must', 'en22.will', 'en22.polite-requests', 'en22.connectors'],
		hook: `Nora visita un apartamento que quiere alquilar. El propietario le explica el alquiler y las normas, y ella pide arreglar una ventana.`,
		intro: `Una futura inquilina y un propietario hablan en un apartamento. Salen el alquiler, el depósito, lo que se paga y lo que no, y las normas de la casa: lo que se debe hacer (must), lo que no hace falta (don't have to) y lo que está prohibido. Escucha una vez para saber si Nora lo alquila, y otra para apuntar cada cifra y cada norma. Fíjate en la diferencia entre mustn't y don't have to.`,
		tips: [
			rule(`Normas del apartamento`, `El propietario usa must, mustn't, have to y don't have to. You must pay the rent on the first = obligatorio. You mustn't smoke = prohibido. You don't have to pay for water = no hace falta.`, [[`You mustn't smoke inside.`, `No se puede fumar dentro.`, `mustn't smoke`], [`You don't have to pay for water.`, `No tiene que pagar el agua.`, `don't have to pay`]], [`«You don't have to pay for water» significa…`, `el agua está incluida`, `está prohibido pagar / hay que pagar el agua`, `Don't have to = no hace falta.`]),
			rule(`Cifras del alquiler`, `Rent = alquiler mensual; deposit = depósito, que se devuelve al salir; utilities = servicios (luz, agua). Apunta la cifra y si es por mes (a month).`, [[`The rent is nine hundred dollars a month.`, `El alquiler es de novecientos dólares al mes.`, `nine hundred dollars a month`], [`You will get the deposit back.`, `Le devolveremos el depósito.`, `deposit back`]], [`«A month» significa…`, `al mes`, `por semana / al año`, `A month = por mes.`], { visual: pairs(`concepto`, `dato`, [[`rent`, `$900 a month`], [`deposit`, `$900, you get it back`], [`water`, `included`], [`electricity, internet`, `you pay`]], `Lo que cuesta y lo que está incluido.`) }),
			rule(`Peticiones y planes`, `Nora pide con Could you…? Would you mind…? y el propietario promete con I'll… Escucha el plan: I'll call a worker tomorrow. As soon as… señala lo que pasa después.`, [[`Could you fix the window before I move in?`, `¿Podría arreglar la ventana antes de que me mude?`, `Could you fix`], [`I'll call a worker tomorrow.`, `Mañana llamaré a un operario.`, `I'll call`]], [`«I'll call a worker tomorrow» es…`, `una promesa`, `una pregunta / una queja`, `I'll + verbo = oferta o promesa.`])
		],
		vocab: `rent = alquiler
a deposit = depósito
a tenant = inquilino
a landlord = propietario
a contract = contrato
a key = llave
electricity = electricidad
a pet = mascota
to sign = firmar
to move in = mudarse a una casa`,
		remember: [`must = obligatorio; mustn't = prohibido; don't have to = no hace falta.`, `rent = alquiler; deposit = depósito.`],
		exam: EXAM_LISTEN,
		speakers: { Nora: 'female', 'Mr. Price': 'male' },
		passageTitle: 'Renting an apartment',
		text: `Mr. Price: Hello, Nora. Come in. This is the apartment I told you about.
Nora: It's very bright. How much is the rent?
Mr. Price: Nine hundred dollars a month. You also have to pay a deposit of nine hundred dollars. You will get it back when you leave.
Nora: Do I have to pay for water?
Mr. Price: No, you don't have to. Water is included. But you must pay for electricity and internet.
Nora: Can I have a cat?
Mr. Price: I'm afraid not. Pets aren't allowed. And you mustn't smoke inside.
Nora: That's fine. I don't smoke. Would you mind showing me the kitchen?
Mr. Price: Not at all. Here it is. The refrigerator and the stove are new.
Nora: There is one problem. The window in the bedroom doesn't close well. Could you fix it before I move in?
Mr. Price: I'll call a worker tomorrow. If he comes on Monday, you can move in on Wednesday.
Nora: I'd like to move in on the first of the month.
Mr. Price: That's fine. You should sign the contract today so that I can keep the apartment for you.
Nora: OK. I'll sign it now. As soon as I get the keys, I'll call my friends to help me move.
Mr. Price: Here are the keys. Welcome home, Nora!`,
		tr: `Sr. Price: Hola, Nora. Pase. Este es el apartamento del que le hablé.
Nora: Es muy luminoso. ¿Cuánto es el alquiler?
Sr. Price: Novecientos dólares al mes. También tiene que pagar un depósito de novecientos dólares. Se lo devolveremos cuando se vaya.
Nora: ¿Tengo que pagar el agua?
Sr. Price: No, no tiene que hacerlo. El agua está incluida. Pero debe pagar la electricidad y el internet.
Nora: ¿Puedo tener un gato?
Sr. Price: Me temo que no. No se permiten mascotas. Y no debe fumar dentro.
Nora: Está bien. Yo no fumo. ¿Le importaría enseñarme la cocina?
Sr. Price: Para nada. Aquí está. El refrigerador y la estufa son nuevos.
Nora: Hay un problema. La ventana del dormitorio no cierra bien. ¿Podría arreglarla antes de que me mude?
Sr. Price: Llamaré a un operario mañana. Si viene el lunes, podrá mudarse el miércoles.
Nora: Quisiera mudarme el primero del mes.
Sr. Price: Muy bien. Debería firmar el contrato hoy para que yo pueda guardarle el apartamento.
Nora: De acuerdo. Lo firmo ahora. En cuanto tenga las llaves, llamaré a mis amigos para que me ayuden con la mudanza.
Sr. Price: Aquí están las llaves. ¡Bienvenida a casa, Nora!`,
		q: `How much is the rent? | *nine hundred dollars a month | six hundred dollars | nine hundred dollars a week || «Nine hundred dollars a month.» || ¿Cuánto es el alquiler?
How much is the deposit? | five hundred dollars | nothing | *nine hundred dollars || «…a deposit of nine hundred dollars.» || ¿Cuánto es el depósito?
When does Nora get the deposit back? | never | *when she leaves | at the start || «You will get it back when you leave.» || ¿Cuándo recibe Nora el depósito de vuelta?
What is included in the rent? | *water | electricity | internet || «Water is included.» || ¿Qué está incluido en el alquiler?
What must Nora pay for? | the water | the furniture | *electricity and internet || «You must pay for electricity and internet.» || ¿Qué debe pagar Nora?
Can Nora have a cat? | Yes, she can. | *No, she can't. | Only a small one. || «Pets aren't allowed.» || ¿Puede Nora tener un gato?
What mustn't she do inside? | *smoke | cook | sleep || «You mustn't smoke inside.» || ¿Qué no debe hacer Nora dentro?
Does Nora smoke? | Yes, she does. | Sometimes. | *No, she doesn't. || «I don't smoke.» || ¿Fuma Nora?
What is new in the kitchen? | the table | *the refrigerator and the stove | the window || «The refrigerator and the stove are new.» || ¿Qué es nuevo en la cocina?
What is the problem in the bedroom? | *the window | the door | the light || «The window in the bedroom doesn't close well.» || ¿Cuál es el problema en el dormitorio?
When will Mr. Price call a worker? | today | on Wednesday | *tomorrow || «I'll call a worker tomorrow.» || ¿Cuándo llamará el señor Price a un operario?
When can Nora move in if the worker comes on Monday? | on Friday | *on Wednesday | on the first of the month || «If he comes on Monday, you can move in on Wednesday.» || ¿Cuándo puede mudarse Nora si el operario viene el lunes?
What should Nora do today? | *sign the contract | pay the rent | buy furniture || «You should sign the contract today.» || ¿Qué debería hacer Nora hoy?
What will Nora do as soon as she gets the keys? | go to work | sleep | *call her friends || «As soon as I get the keys, I'll call my friends.» || ¿Qué hará Nora en cuanto tenga las llaves?`
	}),

	cloze('en_a2_2_text_denver', 'A letter to Sara', {
		covers: ['en22.will', 'en22.will-going-to', 'en22.first-conditional', 'en22.should', 'en22.must', 'en22.relative', 'en22.connectors', 'en22.passive', 'en22.verb-patterns'],
		hook: `Dan escribe a su amiga Sara, que va a visitarlo. Dieciséis huecos con will, going to, if, should, la pasiva, los relativos y los conectores del nivel.`,
		intro: `Dan vive en Denver y le da consejos a su amiga Sara, que va a visitarlo el mes que viene. En el texto faltan dieciséis palabras: un plan con going to, una promesa con will, un condicional con if, un consejo con should, una pasiva, relativos y conectores. Cada hueco tiene una pista pequeña, así que no hay que adivinar. Lee la frase entera antes de escribir: lo que viene antes y después te dice qué forma necesitas. Es una carta, no un examen.`,
		tips: [
			rule(`Pregúntate qué quiere decir`, `Antes de escribir, decide la intención: ¿un plan ya hecho (going to), una promesa (will), un consejo (should), una condición (if + presente), algo que no hace falta (don't have to)? La intención te da la forma.`, [[`I'm going to visit you next month.`, `Voy a visitarte el mes que viene.`, `I'm going to`], [`You should bring a jacket.`, `Deberías traer una chaqueta.`, `should`]], [`Un consejo: You ____ bring a jacket.`, `should`, `will to / are`, `Un consejo lleva should + verbo base.`]),
			rule(`Después de if y as soon as: presente`, `Aunque hablen del futuro, if, when y as soon as llevan presente simple. La consecuencia lleva will: If it rains, we will stay home. As soon as you land, text me.`, [[`If it rains, we will visit the museum.`, `Si llueve, visitaremos el museo.`, `rains,will visit`], [`As soon as you land, text me.`, `En cuanto aterrices, escríbeme.`, `As soon as you land`]], [`Si llueve: If it ____, we'll stay home.`, `rains`, `will rain / rained`, `Después de if va el presente.`]),
			rule(`Relativos, pasiva y conectores`, `Persona: who. Lugar: where. Cosa: which o that. Pasiva: is / was + participio. Contraste: although. Objetivo: so that. Cada hueco de este tipo tiene una pista que dice qué idea une o qué nombre sigue.`, [[`the woman who lives next door`, `la mujer que vive al lado`, `who`], [`The bread is made downstairs.`, `El pan se hace abajo.`, `is made`]], [`Un lugar donde se esquía: a city ____ people ski.`, `where`, `who / which`, `Un lugar: where.`], { visual: pairs(`idea`, `palabra`, [[`plan ya hecho`, `going to`], [`promesa`, `will`], [`consejo`, `should`], [`condición`, `if + presente`], [`persona / lugar`, `who / where`], [`aunque / para que`, `although / so that`]], `Seis ideas del texto y su palabra.`) })
		],
		vocab: `advice = consejo
a jacket = chaqueta
sunny = soleado
a sunburn = quemadura de sol
a guide = guía
the old town = el casco antiguo
a bakery = panadería
to land = aterrizar
an airport = aeropuerto
a favorite = favorito`,
		remember: [`plan = going to; promesa = will; consejo = should; condición = if + presente.`, `who = personas; where = lugares; is / was + participio = pasiva.`],
		text: `Hi Sara!

I'm so happy that you [are going to|plan · you already booked the flight|will,go to,are go to|El vuelo ya está reservado: es un plan, be going to.] visit me in Denver next month. Here is some advice.

Denver [was founded|passive past · in 1858|founded,is founded,was found|Pasiva en pasado: was + participio (founded).] in 1858, and today it is a city [where|a city ___ people ski and hike|who,which,what|Un lugar: where.] you can ski in winter and hike in summer. The weather changes fast, so you [should|advice · I think you ___|shoulds,must to,are|Un consejo: should + verbo base, sin -s.] bring a warm jacket. [Although|aunque · it can be cold at night|However,Because of,So that|Although une dos ideas en la misma frase.] it can be cold at night, the days are often sunny. Bring a hat [so that|para que · you don't get sunburned|because of,however,while|So that expresa el objetivo.] you don't get a sunburn.

My neighbor, a woman [who|a woman ___ lives next door|which,where,what|Una persona: who.] lives next door, is a guide. She [will|promise · she promised|is,does,going|Una promesa: will + verbo base.] show you the old town. If it [rains|if it ___ on Saturday|will rain,rained,rain|Después de if va el presente: rains.], we [will|if... , we ___ visit the museum|are,do,going|La consecuencia lleva will + verbo.] visit the museum instead. You [don't have to|no hace falta · I will cook|mustn't,must,shouldn't|Si no hace falta: don't have to.] bring food. The bread [is made|passive present · in the bakery downstairs|makes,is making,made|El pan no se hace solo: is made.] in the bakery downstairs, and it is wonderful.

On Sunday we are going to watch a baseball game. You [have to|obligación · tickets are checked at the door|mustn't,don't have to,should to|Piden el boleto en la puerta: es una obligación, have to.] show your ticket on your phone, because nobody gets in without it. Don't worry: if you [forget|if you ___ your phone|will forget,forgot,forgetting|Después de if va el presente: forget.] it, I will lend you mine.

[As soon as|en cuanto · you land|While,Although,Because of|As soon as + presente.] you land, text me. I will pick you up at the airport. I'd like to show you my favorite places, and I look forward to [seeing|look forward to + ___|see,to see,saw|Después de look forward to va -ing.] you!

Your friend,
Dan

P.S. The air is very dry here, so drink a lot of water, and don't forget your camera.`,
		tr: `¡Hola, Sara!

Estoy muy contento de que vayas a visitarme a Denver el mes que viene. Aquí van algunos consejos.

Denver se fundó en 1858, y hoy es una ciudad donde puedes esquiar en invierno y hacer senderismo en verano. El tiempo cambia rápido, así que deberías traer una chaqueta de abrigo. Aunque por la noche puede hacer frío, los días suelen ser soleados. Trae un sombrero para que no te quemes con el sol.

Mi vecina, una mujer que vive al lado, es guía. Te enseñará el casco antiguo. Si llueve el sábado, visitaremos el museo en su lugar. No tienes que traer comida. El pan se hace en la panadería de abajo, y es maravilloso.

El domingo vamos a ver un partido de béisbol. Tienes que enseñar el boleto en el teléfono, porque nadie entra sin él. No te preocupes: si te olvidas del teléfono, te presto el mío.

En cuanto aterrices, escríbeme. Te recogeré en el aeropuerto. Me gustaría enseñarte mis lugares favoritos, y tengo muchas ganas de verte.

Tu amigo,
Dan

P. D. El aire aquí es muy seco, así que bebe mucha agua y no olvides tu cámara.`
	}),

	read('en_a2_2_read_alcatraz', 'Visiting Alcatraz: advice for a first visit', {
		covers: ['en22.should', 'en22.passive', 'en22.relative', 'en22.first-conditional', 'en22.connectors'],
		hook: `Una isla que fue una de las cárceles más famosas del mundo es hoy un parque nacional al que se llega en ferry. Un resumen con consejos para quien va por primera vez.`,
		intro: `Alcatraz es una pequeña isla en la bahía de San Francisco. Fue una cárcel federal y hoy es un parque nacional que visitan más de un millón de personas al año. El texto es una reseña con consejos: cuenta la historia, dice qué se ve y da recomendaciones con should. Mezcla todo lo que has aprendido: la pasiva, los relativos, los conectores y el condicional. Léelo con calma una vez y otra para contestar. Los datos son reales; los consejos, los de un buen guía.`,
		tips: [
			rule(`Un texto que informa y aconseja`, `Primero da hechos con la pasiva (was used as a prison, is visited by…) y luego consejos con should. Busca los dos tipos de frases: datos y recomendaciones.`, [[`It was used as a prison until 1963.`, `Se usó como cárcel hasta 1963.`, `was used`], [`You should book your tickets early.`, `Deberías reservar los boletos con tiempo.`, `should book`]], [`«You should book early» es…`, `un consejo`, `un dato histórico / una prohibición`, `Should da un consejo.`]),
			rule(`Fechas y años`, `1934 se lee nineteen thirty-four; 1963 se lee nineteen sixty-three; 1962, nineteen sixty-two. Until 1963 = hasta 1963. Apunta el año y qué pasó.`, [[`from nineteen thirty-four to nineteen sixty-three`, `de 1934 a 1963`, `nineteen thirty-four,nineteen sixty-three`], [`In nineteen sixty-two, three men escaped.`, `En 1962, tres hombres se escaparon.`, `nineteen sixty-two`]], [`1963 se dice…`, `nineteen sixty-three`, `one thousand nine hundred sixty-three / sixty-three nineteen`, `Los años se leen de dos en dos cifras.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.4, label: `1934`, de: `It becomes a federal prison.` }, { at: -1.0, label: `1962`, de: `Three prisoners escape.` }, { at: -0.6, label: `1963`, de: `The prison closes.` }] } }),
			rule(`Consejos prácticos`, `Los consejos del texto: book tickets in advance, wear layers (varias capas), wear comfortable shoes (zapatos cómodos). Con if + will: If you arrive late, you will lose your place.`, [[`You should wear comfortable shoes.`, `Deberías llevar zapatos cómodos.`, `should wear`], [`If you don't book, you won't get a ticket.`, `Si no reservas, no conseguirás boleto.`, `don't book,won't get`]], [`«Layers» en la ropa son…`, `varias capas`, `zapatos / botones`, `Layers = capas.`])
		],
		vocab: `an island = isla
a prison = cárcel
a ferry = ferry, transbordador
a prisoner = preso
a guard = guardia
a cell = celda
a tour = visita guiada
a ticket = boleto
layers = capas
windy = ventoso`,
		remember: [`datos con la pasiva; consejos con should.`, `1934 = nineteen thirty-four.`],
		exam: EXAM_READ,
		passageTitle: 'Visiting Alcatraz: advice for a first visit',
		text: `Alcatraz is a small island in San Francisco Bay, a short ferry ride from the city. From 1934 to 1963 it was used as a federal prison, and it was a place where some of the most famous criminals in the United States were kept. One of them was Al Capone. The prison was called "the Rock", because the island is a rock with steep sides. In 1962, three prisoners escaped, and nobody knows what happened to them. Their story is one of the most famous mysteries of the island.

Today Alcatraz is part of a national park, and it is visited by more than a million people every year. The best part of the visit is the audio tour. In it, former guards and prisoners describe life in the cells. You walk through the building while you listen, so you feel that you are inside the story.

If you are going to visit, you should follow some advice. First, you should book your tickets early, because they sell out quickly, especially in summer. Second, you should wear layers. Although San Francisco can be warm, the island is often cold and windy. Third, you should wear comfortable shoes, because the path to the prison is steep. If you do all this, your visit will be easier, and you will enjoy it much more.`,
		tr: `Alcatraz es una pequeña isla en la bahía de San Francisco, a poca distancia en ferry de la ciudad. De 1934 a 1963 se usó como cárcel federal, y fue un lugar donde estuvieron algunos de los criminales más famosos de Estados Unidos. Uno de ellos fue Al Capone. A la cárcel se la llamaba «la Roca», porque la isla es una roca de lados empinados. En 1962 se escaparon tres presos, y nadie sabe qué les pasó. Su historia es uno de los misterios más famosos de la isla.

Hoy Alcatraz forma parte de un parque nacional, y más de un millón de personas lo visitan cada año. La mejor parte de la visita es la audioguía. En ella, antiguos guardias y presos describen la vida en las celdas. Caminas por el edificio mientras escuchas, así que sientes que estás dentro de la historia.

Si vas a visitarla, deberías seguir algunos consejos. Primero, deberías reservar los boletos con tiempo, porque se agotan rápido, sobre todo en verano. Segundo, deberías llevar varias capas de ropa. Aunque San Francisco puede ser cálido, la isla suele ser fría y ventosa. Tercero, deberías llevar zapatos cómodos, porque el camino a la cárcel es empinado. Si haces todo esto, tu visita será más fácil y la disfrutarás mucho más.`,
		q: `Where is Alcatraz? | in a river | *in San Francisco Bay | in a lake || «…a small island in San Francisco Bay.» || ¿Dónde está Alcatraz?
How do visitors get to the island? | *by ferry | by plane | by bus || «…a short ferry ride from the city.» || ¿Cómo llegan los visitantes a la isla?
What was Alcatraz from 1934 to 1963? | a hotel | a school | *a federal prison || «From 1934 to 1963 it was used as a federal prison.» || ¿Qué fue Alcatraz de 1934 a 1963?
Which famous criminal was kept there? | Jesse James | *Al Capone | Billy the Kid || «One of them was Al Capone.» || ¿Qué famoso criminal estuvo allí?
Why was the prison called «the Rock»? | *The island is a rock with steep sides. | It was built of stone. | It had a rock garden. || «…because the island is a rock with steep sides.» || ¿Por qué se llamaba «la Roca»?
What happened in 1962? | The prison closed. | A fire started. | *Three prisoners escaped. || «In 1962, three prisoners escaped.» || ¿Qué pasó en 1962?
Do we know what happened to the three men? | Yes, they were caught. | *No, nobody knows. | Yes, they went home. || «…nobody knows what happened to them.» || ¿Sabemos qué les pasó a los tres hombres?
How many people visit Alcatraz every year? | *more than a million | a few hundred | about ten thousand || «…it is visited by more than a million people every year.» || ¿Cuántas personas visitan Alcatraz cada año?
What is the best part of the visit? | the shop | the ferry | *the audio tour || «The best part of the visit is the audio tour.» || ¿Cuál es la mejor parte de la visita?
Who describes life in the cells in the audio tour? | tourists | *former guards and prisoners | doctors || «…former guards and prisoners describe life in the cells.» || ¿Quién describe la vida en las celdas en la audioguía?
Why should you book tickets early? | *They sell out quickly. | They are very cheap. | The ferry is free. || «…they sell out quickly, especially in summer.» || ¿Por qué deberías reservar los boletos pronto?
Why should you wear layers? | The prison is hot. | The ferry is cold. | *The island is often cold and windy. || «…the island is often cold and windy.» || ¿Por qué deberías llevar capas de ropa?
Why should you wear comfortable shoes? | The ferry is long. | *The path to the prison is steep. | The tour is short. || «…the path to the prison is steep.» || ¿Por qué deberías llevar zapatos cómodos?
What will happen if you follow the advice? | *Your visit will be easier and you will enjoy it more. | You will have no problems. | You will see Al Capone. || «If you do all this, your visit will be easier…» || ¿Qué pasará si sigues los consejos?`
	}),

	listen('en_a2_2_listen_review', 'A new café', {
		covers: ['en22.passive', 'en22.relative', 'en22.should', 'en22.connectors', 'en22.first-conditional', 'en22.indefinite'],
		hook: `Lily cenó en un café nuevo y se lo cuenta a su amigo Chris. Hay una sopa especial, un mesero amable y un consejo para conseguir mesa.`,
		intro: `Dos amigos charlan sobre un café nuevo. Lily cuenta cómo fue la cena y Chris pregunta por el precio y por cómo conseguir una mesa. Oyes todo el nivel mezclado: la pasiva (is made, is baked), un relativo (the waiter who…), consejos con should, if con will y un plan. Escucha una vez para saber si a Lily le gustó y por qué. Escucha otra vez para apuntar el precio, el consejo de la mesa y el día de la música.`,
		tips: [
			rule(`Opinión y razones`, `Una reseña oral da una opinión (It's wonderful) y razones (the food is amazing, the waiter was friendly). Escucha primero el adjetivo y después el porqué.`, [[`It's wonderful. The food is amazing.`, `Es maravilloso. La comida es increíble.`, `wonderful,amazing`], [`The waiter was very friendly.`, `El mesero fue muy amable.`, `friendly`]], [`«Wonderful» y «amazing» son…`, `opiniones muy buenas`, `opiniones malas / datos`, `Wonderful = maravilloso, amazing = increíble.`]),
			rule(`Consejos y planes`, `Lily dice You should book a table (consejo). Chris dice I'm going to call tomorrow (plan). Después usa un condicional: If you go on Thursday, you will hear live music. Apunta el día y qué pasa.`, [[`You should book a table in advance.`, `Deberías reservar mesa con tiempo.`, `should book`], [`If you go on Thursday, you will hear live music.`, `Si vas el jueves, oirás música en vivo.`, `If you go,you will hear`]], [`«If you go on Thursday» es…`, `una condición`, `un hecho pasado / una orden`, `If + presente = condición.`], { visual: pairs(`dato`, `qué se dice`, [[`precio`, `thirty dollars for two`], [`consejo`, `book a table in advance`], [`día de música`, `Thursday`], [`plan de Chris`, `call tomorrow`]], `Cuatro datos que debes apuntar.`) }),
			rule(`Fórmulas de cortesía`, `Would you mind coming with me? se acepta con Of course not o Not at all. Lily responde I'd love to go again. As soon as you book, text me indica el orden: primero Chris reserva, después escribe.`, [[`Would you mind coming with me?`, `¿Te importaría venir conmigo?`, `Would you mind coming`], [`As soon as you book, text me.`, `En cuanto reserves, escríbeme.`, `As soon as you book`]], [`«Of course not» a «Would you mind…?» significa…`, `no me importa`, `sí me importa / no puedo`, `Of course not = no me importa, acepto.`])
		],
		vocab: `a café = cafetería
a cook = cocinero
fresh = fresco
a waiter = mesero
a portion = ración
a reservation = reserva
live music = música en vivo
a table by the window = mesa junto a la ventana
sweet potatoes = batatas
in advance = con antelación`,
		remember: [`should = consejo; if + presente, will = condición.`, `Of course not = no me importa.`],
		exam: EXAM_LISTEN,
		speakers: { Chris: 'male', Lily: 'female' },
		passageTitle: 'A new café',
		text: `Chris: Hi, Lily! You look happy. Where were you last night?
Lily: I went to the new café on Lake Street, where my sister works as a cook. Have you been there?
Chris: No, I haven't. What's it like?
Lily: It's wonderful. The place is small, but the food is amazing. Everything is made fresh every morning.
Chris: What did you eat?
Lily: I had a soup which was made with sweet potatoes. It was delicious. The waiter who served us was very friendly. He told us that the bread is baked next door.
Chris: Was it expensive?
Lily: Not at all. Dinner for two cost thirty dollars, although the portions were big.
Chris: I'd love to go. Is it hard to get a table?
Lily: A little. You should book a table in advance, because nobody can come without a reservation on Fridays.
Chris: OK. I'm going to call tomorrow. Should I ask for a table by the window?
Lily: Yes, I think you should. And if you go on Thursday, you will hear live music.
Chris: Perfect. Would you mind coming with me? I don't know anybody else who likes soup so much.
Lily: Of course not! I'd love to go again. As soon as you book, text me.
Chris: I will. Thanks, Lily! I can't wait.`,
		tr: `Chris: ¡Hola, Lily! Te ves contenta. ¿Dónde estabas anoche?
Lily: Fui al café nuevo de Lake Street, donde trabaja mi hermana de cocinera. ¿Has ido?
Chris: No, no he ido. ¿Cómo es?
Lily: Es maravilloso. El lugar es pequeño, pero la comida es increíble. Todo se hace fresco cada mañana.
Chris: ¿Qué comiste?
Lily: Tomé una sopa que estaba hecha con batatas. Estaba deliciosa. El mesero que nos atendió fue muy amable. Nos dijo que el pan se hornea en la puerta de al lado.
Chris: ¿Era caro?
Lily: Para nada. La cena para dos costó treinta dólares, aunque las raciones eran grandes.
Chris: Me encantaría ir. ¿Es difícil conseguir mesa?
Lily: Un poco. Deberías reservar mesa con tiempo, porque nadie puede entrar sin reserva los viernes.
Chris: Vale. Voy a llamar mañana. ¿Debería pedir una mesa junto a la ventana?
Lily: Sí, creo que sí. Y si vas el jueves, oirás música en vivo.
Chris: Perfecto. ¿Te importaría venir conmigo? No conozco a nadie más a quien le guste tanto la sopa.
Lily: ¡Claro que no! Me encantaría ir otra vez. En cuanto reserves, escríbeme.
Chris: Lo haré. ¡Gracias, Lily! No veo la hora.`,
		q: `Who works at the café? | Chris | Lily's mother | *Lily's sister || «…where my sister works as a cook.» || ¿Quién trabaja en el café?
Where is the café? | on Main Street | *on Lake Street | on Park Avenue || «The new café on Lake Street.» || ¿Dónde está el café?
Is the place big? | *No, it is small. | Yes, it is very big. | It is huge. || «The place is small, but the food is amazing.» || ¿Es grande el lugar?
When is the food made? | at night | once a week | *fresh every morning || «Everything is made fresh every morning.» || ¿Cuándo se hace la comida?
What soup did Lily have? | tomato soup | *a sweet potato soup | chicken soup || «A soup which was made with sweet potatoes.» || ¿Qué sopa tomó Lily?
Where is the bread baked? | *next door | at the café | at Lily's house || «…the bread is baked next door.» || ¿Dónde se hornea el pan?
What was the waiter like? | rude | shy | *friendly || «The waiter who served us was very friendly.» || ¿Cómo era el mesero?
How much did dinner for two cost? | twenty dollars | *thirty dollars | fifty dollars || «Dinner for two cost thirty dollars.» || ¿Cuánto costó la cena para dos?
What was big at the café? | *the portions | the tables | the menu || «…although the portions were big.» || ¿Qué era grande en el café?
What should Chris do? | go on Monday | bring food | *book a table in advance || «You should book a table in advance.» || ¿Qué debería hacer Chris?
Why should he book? | The café is closed. | *Nobody can come without a reservation on Fridays. | The food is cold. || «…nobody can come without a reservation on Fridays.» || ¿Por qué debería reservar?
When is he going to call? | *tomorrow | today | on Friday || «I'm going to call tomorrow.» || ¿Cuándo va a llamar?
What happens if you go on Thursday? | You get a free soup. | The café is closed. | *You will hear live music. || «If you go on Thursday, you will hear live music.» || ¿Qué pasa si vas el jueves?
What will Lily do as soon as Chris books? | go to bed | *text him | call the waiter || «As soon as you book, text me.» || ¿Qué hará Lily en cuanto Chris reserve?`
	}),

	dictation('en_a2_2_dictation', "Planes, consejos y peticiones", {
		covers: ['en22.will', 'en22.first-conditional', 'en22.should', 'en22.must', 'en22.polite-requests', 'en22.would', 'en22.relative', 'en22.passive', 'en22.indirect-questions', 'en22.verb-patterns', 'en22.too-enough'],
		hook: `Escucha, y escribe lo que oyes: las contracciones I'll, won't y I'd son lo más difícil del nivel, porque casi no se oyen.`,
		intro: `Veintidós frases con todo el nivel: promesas, consejos, peticiones corteses, condicionales, la pasiva y las preguntas indirectas. Escucha cada una cuantas veces quieras y escríbela entera. La dificultad de este dictado son las formas cortas: I'll suena casi como «ail», won't y want se parecen, I'd se oye como «aid», y shouldn't tiene una l que no suena. Si dudas, piensa qué quiere decir la frase: el sentido te dice si es will, would o was. Un apóstrofo mal puesto no te quita el acierto en el modo relajado, pero mira la corrección.`,
		tips: [
			rule(`I'll, I'd, I'm: tres sonidos parecidos`, `I'll (I will) suena «ail»; I'd (I would / I had) suena «aid»; I'm suena «aim». Escucha lo que sigue: I'll + verbo base (I'll help); I'd like / I'd love / I'd rather. El sentido decide.`, [[`I'll help you.`, `Yo te ayudo.`, `I'll`], [`I'd like a coffee.`, `Quisiera un café.`, `I'd`]], [`«I'd love to come» lleva…`, `I would`, `I will / I had`, `I'd love to = me encantaría.`], { visual: pairs(`se oye…`, `se escribe…`, [[`«ail»`, `I'll (I will)`], [`«aid»`, `I'd (I would)`], [`«aim»`, `I'm (I am)`], [`«wont»`, `won't (will not)`]], `Cuatro formas cortas muy parecidas.`) }),
			rule(`Won't, don't, shouldn't`, `Won't suena «uont»; don't, «dount»; shouldn't, «shudnt» (la l no suena). Shouldn't y wouldn't y couldn't terminan en -dn't. Escribe siempre el apóstrofo en la n't.`, [[`You shouldn't go. I won't tell anybody.`, `No deberías ir. No se lo diré a nadie.`, `shouldn't,won't`], [`She doesn't know where he lives.`, `No sabe dónde vive.`, `doesn't`]], [`«Should» se escribe con una l que…`, `no suena`, `suena mucho / suena doble`, `En should, would y could la l no se pronuncia.`]),
			rule(`Orden de las palabras en las preguntas indirectas`, `Después de Could you tell me… viene sujeto + verbo, no do: where the station is. Al dictar escucha: ¿oyes does? Si no, no lo escribas. Y la pregunta termina con signo ?; la afirmación I don't know where he is, con punto.`, [[`Could you tell me where the station is?`, `¿Podría decirme dónde está la estación?`, `where the station is`], [`I don't know where he lives.`, `No sé dónde vive.`, `where he lives`]], [`En «Do you know what time it is?» el verbo va…`, `después del sujeto`, `antes del sujeto / sin verbo`, `En la indirecta: sujeto + verbo.`])
		],
		remember: [`I'll = will; I'd = would; won't = will not; shouldn't = should not.`, `En la indirecta, sin do ni does: sujeto + verbo.`],
		exam: `Escribir con exactitud lo que se oye, con las formas cortas y los signos de puntuación, es una tarea habitual de las pruebas de escucha, y lo que haces al apuntar un mensaje.`,
		s: `I'll help you with your bags. | Te ayudo con las bolsas.
I won't be late again, I promise. | No volveré a llegar tarde, lo prometo.
If it rains tomorrow, we'll stay home. | Si llueve mañana, nos quedaremos en casa.
You should drink more water. | Deberías beber más agua.
You mustn't park here. | No debes estacionar aquí.
You don't have to pay. It's free. | No tienes que pagar. Es gratis.
My head hurts and I have a sore throat. | Me duele la cabeza y tengo dolor de garganta.
Could you help me, please? | ¿Podrías ayudarme, por favor?
Would you mind closing the window? | ¿Te importaría cerrar la ventana?
I'd love to come, but I have to work. | Me encantaría ir, pero tengo que trabajar.
I'd rather stay home tonight. | Prefiero quedarme en casa esta noche.
What does she look like? | ¿Cómo es físicamente?
The man who lives next door is a doctor. | El hombre que vive al lado es médico.
Although it was cold, we went swimming. | Aunque hacía frío, fuimos a nadar.
Nobody knows the answer. | Nadie sabe la respuesta.
The bridge was built in 1883. | El puente se construyó en 1883.
Could you tell me where the station is? | ¿Podría decirme dónde está la estación?
I look forward to hearing from you. | Espero tener noticias suyas.
She decided to learn Spanish. | Decidió aprender español.
Turn it off, please. | Apágalo, por favor.
The coat is too expensive for me. | El abrigo es demasiado caro para mí.
Actually, I'm not embarrassed at all. | En realidad, no me da vergüenza para nada.`
	}),
	dictation('en_a2_2_dictation_messages', "Mensajes y avisos", {
		covers: ['en22.will', 'en22.should', 'en22.passive', 'en22.polite-requests', 'en22.connectors'],
		hook: `Mensajes de voz y avisos: promesas, consejos y peticiones corteses que hay que anotar bien.`,
		intro: `Veinte frases de mensajes de voz, avisos y llamadas: alguien promete algo, da un consejo o pide un favor. Aquí las contracciones lo son todo: I'll suena casi como I, won't suena como want, y I'd puede ser I would o I had. También oirás la pasiva (is closed, was sent), donde el participio lleva una -ed que apenas suena. Escucha cada frase las veces que quieras y fíjate en lo que viene después de la contracción.`,
		tips: [
			rule(`I'll no es I`, `I'll lleva una l corta al final: I'll call you. Si después viene un verbo base y la frase habla del futuro, escribe I'll. Lo mismo con you'll, she'll y we'll.`, [[`I'll call you back in ten minutes.`, `Te llamo en diez minutos.`, `I'll`], [`We'll be there at six.`, `Estaremos allí a las seis.`, `We'll`]], [`Oyes «Ail send it tomorrow». Escribes:`, `I'll send it tomorrow.`, `I send it tomorrow. / I'l send it tomorrow.`, `Futuro con will: I'll, con dos eles y apóstrofo.`], { visual: pairs(`suena`, `se escribe`, [[`«ail»`, `I'll = I will`], [`«wount»`, `won't = will not`], [`«aid»`, `I'd = I would`], [`«shúdnt»`, `shouldn't`]], `Cuatro contracciones del nivel.`) }),
			rule(`Won't o want`, `Won't (no + futuro) tiene una o larga, «wount», y después va un verbo base: It won't rain. Want tiene una a y después va to: I want to go.`, [[`The store won't open until ten.`, `La tienda no abrirá hasta las diez.`, `won't`], [`I want to open an account.`, `Quiero abrir una cuenta.`, `want`]], [`She ____ be here tomorrow. (no estará)`, `won't`, `want / wants`, `Negativa de will + verbo base: won't.`]),
			rule(`La -ed de la pasiva`, `En is closed, was delivered, are required, la -ed final suena muy poco. Si antes hay is, are, was o were y después no hay otro verbo, escribe el participio con -ed.`, [[`The office is closed on Sundays.`, `La oficina está cerrada los domingos.`, `closed`], [`Your order was delivered this morning.`, `Su pedido fue entregado esta mañana.`, `delivered`]], [`Oyes «The package was sen yesterday». Escribes:`, `was sent`, `was send / was sended`, `Send → sent: participio irregular.`])
		],
		remember: [`I'll + verbo base; won't suena «wount».`, `Is, are, was, were + participio: no olvides la -ed.`],
		exam: `Anotar un mensaje de voz o un aviso con sus datos y su tono cortés es una tarea habitual de un nivel elemental alto.`,
		s: `Hi, this is Laura. I'll call you back later. | Hola, soy Laura. Te llamo más tarde.
The store won't open until ten tomorrow. | La tienda no abrirá hasta las diez mañana.
If you need help, I'll be at home. | Si necesitas ayuda, estaré en casa.
You should see a doctor about that cough. | Deberías ver a un médico por esa tos.
You shouldn't carry that heavy box. | No deberías cargar esa caja pesada.
Could you send me the address, please? | ¿Podrías enviarme la dirección, por favor?
Would you mind closing the window? | ¿Te importaría cerrar la ventana?
I'd like to make an appointment for Monday. | Quisiera pedir una cita para el lunes.
The office is closed on Sundays. | La oficina está cerrada los domingos.
Your order was sent this morning. | Su pedido fue enviado esta mañana.
You have to show your ticket at the door. | Tienes que mostrar tu boleto en la puerta.
You don't have to pay now. | No tienes que pagar ahora.
Although it was late, the pharmacy was open. | Aunque era tarde, la farmacia estaba abierta.
Call me as soon as you arrive. | Llámame en cuanto llegues.
The flight was canceled because of the snow. | El vuelo fue cancelado a causa de la nieve.
Do you know where the station is? | ¿Sabes dónde está la estación?
Somebody left a message for you. | Alguien te dejó un mensaje.
This jacket is too big for me. | Esta chaqueta me queda demasiado grande.
I'm looking forward to seeing you. | Tengo muchas ganas de verte.
Thank you for your help. I really appreciate it. | Gracias por tu ayuda. Te lo agradezco mucho.`
	}),

	repeat('en_a2_2_speak_contractions', "I'll, won't, I'd y sonidos corteses", {
		covers: ['en22.will', 'en22.should', 'en22.polite-requests', 'en22.would'],
		hook: `Una frase sin contracciones suena como un robot. Con I'll, won't y I'd, y con la entonación que sube al pedir algo, suenas natural y amable.`,
		intro: `Catorce frases para practicar lo que más cambia el sonido de un hispanohablante en este nivel. Primero, las formas cortas: I'll, won't, I'd, shouldn't. Segundo, la palabra to, que en medio de la frase casi no suena («want tə go»), y la l muda de should, would y could. Tercero, la entonación: una petición educada sube un poco al final (Could you help me?), y una pregunta con what o where baja. Escucha cada frase y repítela entera, a la velocidad de la voz.`,
		tips: [
			rule(`I'll, won't, I'd: formas cortas`, `I'll se dice casi «ail»; won't, «uont» (rima con don't); I'd, «aid». Pronuncia la forma corta en una sola sílaba. No separes «I will» al hablar rápido, salvo para enfatizar.`, [[`I'll call you tomorrow.`, `Te llamaré mañana.`, `I'll`], [`I won't forget.`, `No lo olvidaré.`, `won't`]], [`«I'll» se pronuncia…`, `casi como «ail»`, `«ai uil» en dos sílabas / «il»`, `I'll es una sola sílaba: «ail».`], { visual: pairs(`escrito`, `se dice…`, [[`I'll`, `«ail»`], [`won't`, `«uont»`], [`I'd`, `«aid»`], [`shouldn't`, `«shudnt»`]], `Formas cortas, una sola sílaba.`) }),
			rule(`La l muda y la t suave`, `En should, would y could la l no suena: «shud», «wud», «cud». Y la palabra to en medio de la frase se debilita a «tə»: I want to go suena «ai uan tə gou». Hasta want to suena a menudo «wanna». No pronuncies una o fuerte.`, [[`I should go to bed.`, `Debería irme a la cama.`, `should go to`], [`Would you like to come?`, `¿Te gustaría venir?`, `Would you like to`]], [`En «could» la l…`, `no suena`, `suena fuerte / suena doble`, `En could, would y should la l es muda.`]),
			rule(`Entonación al pedir`, `Para pedir con cortesía, la voz sube al final: Could you help me? ↗ Para una pregunta con what o where, la voz baja: Where is the station? ↘ En una lista, sube en cada elemento y baja al final: coffee, tea, or juice. Una petición plana suena brusca.`, [[`Could you help me, please?`, `¿Podría ayudarme, por favor?`, `Could you help me`], [`Where is the station?`, `¿Dónde está la estación?`, `Where is`]], [`Una petición educada…`, `sube al final`, `baja al final / es plana`, `Las peticiones de sí o no suben.`])
		],
		remember: [`I'll «ail», won't «uont», I'd «aid»; la l de should, would y could es muda.`, `Petición educada: la voz sube; wh-: baja.`],
		exam: `Pronunciar con claridad las formas cortas y usar la entonación adecuada para pedir algo con educación es lo que se valora en una prueba oral de nivel elemental.`,
		s: `I'll call you tomorrow. | Te llamaré mañana.
I won't forget your birthday. | No olvidaré tu cumpleaños.
I'd like a table for two, please. | Quisiera una mesa para dos, por favor.
You shouldn't eat so fast. | No deberías comer tan rápido.
Could you help me, please? | ¿Podría ayudarme, por favor?
Would you like to come with us? | ¿Te gustaría venir con nosotros?
I want to go home. | Quiero irme a casa.
I'd love to, but I can't. | Me encantaría, pero no puedo.
If it rains, we'll stay home. | Si llueve, nos quedaremos en casa.
What should I do? | ¿Qué debería hacer?
Where is the station? | ¿Dónde está la estación?
Could you tell me where the bank is? | ¿Podría decirme dónde está el banco?
Would you mind speaking more slowly? | ¿Le importaría hablar más despacio?
I'm afraid I can't. I have to work. | Me temo que no puedo. Tengo que trabajar.`
	}),

	converse('en_a2_2_speak_check', "Consejos y planes", {
		covers: ['en22.will', 'en22.will-going-to', 'en22.should', 'en22.first-conditional', 'en22.polite-requests'],
		hook: `Un amigo te cuenta que tiene un problema y unos planes. Dale un consejo, haz una promesa y cuenta tu plan para el fin de semana.`,
		intro: `Una comprobación corta de lo que acabas de aprender. Una IA que tú elijas hace de un amigo que te cuenta una situación: se siente cansado, o se muda, o tiene un viaje. Tú le das un consejo con should, le haces una oferta con I'll, le dices tu plan con going to y haces un condicional con if. Copias el mensaje, hablas en voz alta y vuelves con la puntuación. Las respuestas cortas valen. «Slower, please» y «Can you repeat that?» están siempre permitidos.`,
		tips: [
			rule(`Consejo, oferta y plan`, `Para un consejo: I think you should… Para ofrecer ayuda en el momento: I'll help you. Para un plan que ya tienes: I'm going to… Para una condición: If you…, you will… Usa una frase de cada tipo.`, [[`I think you should rest.`, `Creo que deberías descansar.`, `you should rest`], [`I'll help you move.`, `Te ayudaré con la mudanza.`, `I'll help`]], [`Para ofrecer ayuda en el momento:`, `I'll help you.`, `I'm going help you. / I help you.`, `Una oferta lleva will: I'll.`], { visual: { kind: `moves`, caption: `Cuatro frases para una buena respuesta.`, moves: [{ label: `Consejo`, de: [`I think you should…`] }, { label: `Oferta`, de: [`I'll help you.`] }, { label: `Plan`, de: [`I'm going to…`] }, { label: `Condición`, de: [`If you…, you will…`] }] } }),
			rule(`Mantén la conversación`, `Termina tus respuestas con una pregunta: What are you going to do? Would you like some help? Y si no entiendes: Slower, please. Can you repeat that?`, [[`What are you going to do this weekend?`, `¿Qué vas a hacer este fin de semana?`, `going to do`], [`Would you like some help?`, `¿Quieres algo de ayuda?`, `Would you like`]], [`Para pedir que repitan:`, `Can you repeat that?`, `Repeat you? / Again please you`, `Can you repeat that? es la fórmula.`]),
			rule(`Frases enteras y sin to después de should`, `Responde con frases enteras. Y recuerda: después de should va el verbo sin to; después de will también. «You should to go» y «I will to help» están mal.`, [[`You should go to bed early.`, `Deberías acostarte temprano.`, `should go`], [`I will call you tomorrow.`, `Te llamaré mañana.`, `will call`]], [`Cuál es correcta:`, `You should rest.`, `You should to rest. / You shoulds rest.`, `Should + verbo base, sin to.`])
		],
		vocab: `advice = consejo
a plan = plan
a problem = problema
to help = ayudar
to move = mudarse
tired = cansado
a weekend = fin de semana
a trip = viaje
to rest = descansar
busy = ocupado`,
		remember: [`should + consejo; I'll + oferta; going to + plan; if + presente, will.`, `Slower, please. Can you repeat that?`],
		exam: `Dar un consejo, hacer una oferta y contar tus planes con frases completas es la forma que tiene una prueba oral de nivel elemental alto.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 5, minExchanges: 5,
		topic: `Un amigo te cuenta que se siente cansado, o que se muda, o que tiene un viaje. Dale un consejo, ofrécele ayuda, cuéntale tus planes para el fin de semana y dile qué pasará si él hace algo.`,
		practisePoints: [`Dar un consejo: I think you should…`, `Ofrecer ayuda o prometer algo: I'll… / I won't…`, `Contar un plan y una condición: I'm going to… / If you…, you will…`],
		scoringCriteria: [`should va con el verbo base, sin to ni -s`, `will y going to se usan en el momento correcto`, `después de if va el presente`, `hace al menos una pregunta de vuelta`],
		targetVocabulary: [`I think you should`, `I'll help you`, `I'm going to`, `If you…, you will…`, `Would you like…?`, `Can you repeat that?`],
		priorityErrors: [`should to en vez de should`, `will después de if`, `voy a con go to en vez de be going to`]
	}),

	converse('en_a2_2_speak_conversation', "Una queja cortés", {
		covers: ['en22.polite-requests', 'en22.would', 'en22.connectors', 'en22.indirect-questions', 'en22.too-enough'],
		hook: `Tu habitación de hotel está demasiado ruidosa. Pide un cambio con educación, sin enojarte y con las frases correctas.`,
		intro: `Una conversación de verdad con una IA de tu elección, que hace de recepcionista de un hotel. Tienes un problema: la habitación es demasiado ruidosa, o el aire acondicionado no funciona, o falta algo. Tú lo explicas con educación, pides una solución con could you o would you mind, y aceptas o rechazas lo que te ofrece. Las respuestas cortas valen, y «Slower, please» está siempre permitido. La clave es el tono: firme pero cortés.`,
		tips: [
			rule(`Explica el problema con calma`, `Empieza con una disculpa o con una frase suave: I'm sorry to bother you, but… Después di el problema: the air conditioner doesn't work, the room is too noisy. Y después, la petición.`, [[`I'm sorry to bother you, but the room is too noisy.`, `Perdone la molestia, pero la habitación es demasiado ruidosa.`, `I'm sorry to bother you`], [`The air conditioner doesn't work.`, `El aire acondicionado no funciona.`, `doesn't work`]], [`Para empezar con suavidad:`, `I'm sorry to bother you, but…`, `You must fix it! / Give me another room!`, `Una disculpa suaviza la queja.`]),
			rule(`Pide la solución con cortesía`, `Could you change my room, please? Would you mind sending a technician? I'd like a different room. Para ser firme y cortés: I'm afraid it's too noisy, so I'd like to change rooms.`, [[`Could you change my room, please?`, `¿Podría cambiarme de habitación, por favor?`, `Could you change`], [`Would you mind sending a technician?`, `¿Le importaría enviar un técnico?`, `Would you mind sending`]], [`Cortés y firme: «Would you mind ____ my room?»`, `changing`, `change / to change`, `Would you mind + -ing.`], { visual: pairs(`seco`, `educado`, [[`Change my room.`, `Could you change my room, please?`], [`I want a new room.`, `I'd like a different room.`], [`Fix it now.`, `Would you mind fixing it?`], [`Tell me when.`, `Could you tell me when it will be ready?`]], `La misma petición, con cortesía.`) }),
			rule(`Aceptar o rechazar la oferta`, `Si te ofrecen algo, di Yes, please. That would be great. Thank you. Si no te sirve, di I'm afraid that doesn't work for me, but thank you. Con una pregunta indirecta: Could you tell me when the room will be ready?`, [[`That would be great. Thank you.`, `Estaría muy bien. Gracias.`, `That would be great`], [`Could you tell me when it will be ready?`, `¿Podría decirme cuándo estará lista?`, `Could you tell me when`]], [`Para aceptar con gusto:`, `That would be great.`, `That is not bad. / Yes, do it.`, `That would be great es cortés y natural.`])
		],
		vocab: `a front desk = recepción
a receptionist = recepcionista
a complaint = queja
noisy = ruidoso
to change = cambiar
a technician = técnico
a solution = solución
to bother = molestar
available = disponible
a refund = reembolso`,
		remember: [`Empieza con una disculpa; pide con could you / would you mind + -ing.`, `Acepta con That would be great; rechaza con I'm afraid…`],
		exam: `Presentar un problema con educación, pedir una solución y reaccionar a lo que te ofrecen es una tarea habitual de las pruebas orales de nivel elemental alto.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 5,
		topic: `Estás en un hotel y tienes un problema: la habitación es demasiado ruidosa, o el aire acondicionado no funciona. Habla con el recepcionista: explica el problema con educación, pide una solución y decide qué aceptas.`,
		practisePoints: [`Explicar el problema con calma: I'm sorry to bother you, but…`, `Pedir con cortesía: Could you…? Would you mind…-ing?`, `Aceptar o rechazar una oferta: That would be great / I'm afraid…`, `Hacer una pregunta indirecta: Could you tell me when…?`],
		scoringCriteria: [`usa could you o would you mind en las peticiones`, `would you mind va con -ing`, `el orden de la pregunta indirecta es correcto`, `usa too o not enough correctamente al describir el problema`],
		targetVocabulary: [`Could you…?`, `Would you mind…?`, `I'd like…`, `I'm afraid…`, `too noisy`, `Could you tell me when…?`],
		priorityErrors: [`would you mind con to o con el verbo base`, `orden de palabras en la pregunta indirecta`, `very en lugar de too para un problema`]
	}),

	write('en_a2_2_write_email', "Un correo cortés", {
		covers: ['en22.email', 'en22.polite-requests', 'en22.connectors', 'en22.will', 'en22.too-enough'],
		hook: `Escribe un correo formal: una petición o una queja. Con las fórmulas del nivel, queda claro, cortés y listo para enviar.`,
		intro: `Elige una situación: pides información a una escuela de idiomas, o te quejas de un pedido que llegó roto o tarde. Escribe el correo en la aplicación; después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. Usa las fórmulas del nivel: Dear…, I am writing to…, Could you please…?, I look forward to…, Sincerely. Cuida lo que ya conoces: el orden de las palabras en una pregunta indirecta, que después de would you mind va el -ing, y que después de if va el presente.`,
		tips: [
			rule(`La estructura de un correo formal`, `1) Dear Mr. / Ms. + apellido, 2) I am writing to + verbo (el motivo), 3) los detalles, 4) Could you please + verbo (la petición), 5) I look forward to hearing from you, 6) Sincerely, + nombre. Un párrafo para cada parte.`, [[`I am writing to ask about your classes.`, `Le escribo para preguntar por sus clases.`, `I am writing to ask`], [`Could you please send me the schedule?`, `¿Podría enviarme el horario, por favor?`, `Could you please send`]], [`El motivo de un correo se introduce con…`, `I am writing to…`, `I write for… / I am writing for…`, `I am writing to + verbo.`], { visual: { kind: `moves`, caption: `Un correo formal, en orden.`, moves: [{ label: `Saludo`, de: [`Dear Ms. Lee,`] }, { label: `Motivo`, de: [`I am writing to…`] }, { label: `Detalles y petición`, de: [`Could you please…?`] }, { label: `Cierre`, de: [`I look forward to hearing from you. Sincerely,`] }] } }),
			rule(`Tono: cortés y claro`, `Usa frases completas, sin contracciones demasiado informales ni signos de chat. Una queja cortés explica el problema y pide una solución: The lamp arrived broken. I would like a refund. Añade thank you al final.`, [[`The lamp was broken when it arrived.`, `La lámpara estaba rota cuando llegó.`, `was broken`], [`I would like a refund, please.`, `Quisiera un reembolso, por favor.`, `I would like`]], [`Un tono cortés:`, `I would like a refund, please.`, `Give me my money! / I want refund.`, `Una petición cortés lleva I would like y please.`]),
			rule(`Revisa antes de enviar`, `Comprueba tres cosas: (1) Dear + Mr. / Ms. y Sincerely al final, (2) después de look forward to va -ing, (3) en la pregunta indirecta el verbo va después del sujeto. Un correo corto y claro vale más que uno largo con errores.`, [[`I look forward to hearing from you.`, `Espero tener noticias suyas.`, `look forward to hearing`], [`Could you tell me when the class starts?`, `¿Podría decirme cuándo empieza la clase?`, `when the class starts`]], [`Cuál es correcta:`, `I look forward to hearing from you.`, `I look forward to hear from you. / I look forward hearing.`, `Look forward to + -ing.`], { kind: `warning` })
		],
		vocab: `a schedule = horario
a complaint = queja
a refund = reembolso
an order = pedido
to ask about = preguntar por
to send = enviar
a reply = respuesta
an attachment = archivo adjunto
sincerely = atentamente
a request = petición`,
		remember: [`Dear…, I am writing to…, Could you please…?, I look forward to…, Sincerely.`, `Pregunta indirecta: sujeto + verbo; look forward to + -ing.`],
		exam: `Escribir un correo formal breve, con un motivo claro, una petición cortés y un cierre adecuado, es la tarea habitual de una prueba de escritura de nivel elemental alto.`
	}, {
		topic: `Escribe un correo formal. Opción A: pides información a una escuela de idiomas sobre un curso (horario, precio, cuándo empieza). Opción B: te quejas de un pedido que llegó tarde o roto y pides una solución. Usa un saludo, el motivo, la petición cortés y un cierre.`,
		practisePoints: [`saludo y cierre formales (Dear…, Sincerely)`, `el motivo: I am writing to…`, `la petición cortés con Could you please…? o I would like…`, `una pregunta indirecta o look forward to + -ing`],
		scoringCriteria: [`tiene saludo, motivo, petición y cierre`, `la petición es cortés (could, would, please)`, `la pregunta indirecta tiene el orden correcto`, `look forward to va con -ing`],
		targetVocabulary: [`Dear`, `I am writing to`, `Could you please`, `I would like`, `I look forward to hearing from you`, `Sincerely`],
		priorityErrors: [`look forward to con verbo base`, `orden en la pregunta indirecta`, `falta el saludo o el cierre`],
		charMin: 200, charMax: 700
	}),
	write('en_a2_2_write_advice', "Consejos para un amigo", {
		covers: ['en22.should', 'en22.first-conditional', 'en22.must', 'en22.will', 'en22.relative'],
		hook: `Un amigo viene a vivir a tu ciudad: dale seis consejos con should, if y have to.`,
		intro: `Un amigo te escribe: «I'm moving to your city next month. Any advice?». Contesta con seis o siete frases en la aplicación; después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. Da consejos con should y shouldn't, di qué pasará en cada caso con if + presente y will, y explica qué es obligatorio (have to) y qué no hace falta (don't have to). Describe un lugar o una persona con who, which o where, y termina con una promesa: I'll help you.`,
		tips: [
			rule(`Should: el consejo`, `Should + verbo base, igual para todas las personas y sin to: You should visit the old market. La negativa es shouldn't. Es más suave que must: es una recomendación, no una orden.`, [[`You should look for an apartment near the subway.`, `Deberías buscar un apartamento cerca del metro.`, `should look`], [`You shouldn't drive downtown.`, `No deberías manejar por el centro.`, `shouldn't drive`]], [`«Deberías traer un abrigo»:`, `You should bring a coat.`, `You should to bring a coat. / You shoulds bring a coat.`, `Should + verbo base, sin to y sin -s.`], { visual: pairs(`quieres decir`, `usa`, [[`un consejo`, `should`], [`una obligación`, `have to`], [`no hace falta`, `don't have to`], [`un caso posible`, `if + presente, will`]], `Cuatro herramientas del mensaje.`) }),
			rule(`If + presente, will`, `Para decir qué pasará en un caso posible: if + presente simple, y will en la otra parte. Después de if nunca va will, aunque en español pienses en futuro.`, [[`If you come in May, the weather will be perfect.`, `Si vienes en mayo, el tiempo será perfecto.`, `come,will be`], [`If you take the bus, you will save money.`, `Si tomas el autobús, ahorrarás dinero.`, `take,will save`]], [`If it ____, we'll stay home.`, `rains`, `will rain / rained`, `Después de if va el presente.`], { kind: `warning` }),
			rule(`Have to o don't have to`, `Have to es una obligación: You have to register at city hall. Don't have to significa que no hace falta: You don't have to buy a car. No lo confundas con mustn't, que prohíbe.`, [[`You have to carry your ID.`, `Tienes que llevar tu identificación.`, `have to`], [`You don't have to speak the language perfectly.`, `No hace falta que hables el idioma perfectamente.`, `don't have to`]], [`«No hace falta que traigas comida»:`, `You don't have to bring food.`, `You mustn't bring food. / You haven't to bring food.`, `Si no es necesario: don't have to.`])
		],
		vocab: `advice = consejos
to move = mudarse
downtown = el centro
the subway = el metro
rent = alquiler
a neighborhood = barrio
safe = seguro
crowded = lleno de gente
to save money = ahorrar dinero
to get around = moverse por la ciudad
to register = inscribirse
to look for = buscar`,
		remember: [`Should + verbo base, sin to.`, `If + presente, will en la otra parte.`],
		exam: `Dar consejos por escrito a alguien que va a venir es una tarea frecuente en un nivel elemental alto: mezcla consejo, condición y obligación.`
	}, {
		topic: `Un amigo se muda a tu ciudad el mes que viene. Escríbele un mensaje con consejos: en qué barrio debería buscar casa, cómo moverse, qué tiene que hacer al llegar, qué no hace falta, qué pasará si viene en una época o en otra, y un lugar que tiene que conocer. Termina con una promesa de ayuda.`,
		practisePoints: [`should y shouldn't + verbo base`, `if + presente, will`, `have to y don't have to`, `una frase con who, which o where`, `una promesa con I'll`],
		scoringCriteria: [`hay al menos tres consejos con should o shouldn't`, `hay al menos una frase con if y will bien formada`, `distingue obligación (have to) de no hace falta (don't have to)`, `termina con una promesa u ofrecimiento`],
		targetVocabulary: [`You should`, `You shouldn't`, `If you …, you will`, `You have to`, `You don't have to`, `a place where`, `I'll help you`],
		priorityErrors: [`should to + verbo`, `will después de if`, `mustn't en vez de don't have to`],
		charMin: 200, charMax: 700
	}),
];

export const deck = {
	id: 'en_a2_2_vocabulary',
	extra: `a bandage = venda
an ambulance = ambulancia
a nurse = enfermero, enfermera
a dentist = dentista
a thermometer = termómetro
an allergy = alergia
to sneeze = estornudar
to cough = toser
a belt = cinturón
gloves = guantes
boots = botas
sandals = sandalias
a button = botón
a zipper = cremallera
a sleeve = manga
a customer = cliente
a cashier = cajero, cajera
a bargain = ganga
a suite = suite
luggage = equipaje
a single room = habitación individual
a double room = habitación doble
a boarding pass = tarjeta de embarque
a delay = retraso
a passenger = pasajero
a platform = andén
polite = educado
rude = grosero
patient = paciente
brave = valiente
careful = cuidadoso
selfish = egoísta
cheerful = alegre
curious = curioso
serious = serio`
};

export const scenes = {
	en_a2_2_listen_move: 'two friends carrying cardboard boxes down the stairs of an apartment building on a sunny morning, a rented moving truck with its back open at the curb, a big sofa on the sidewalk and a man pushing it',
	en_a2_2_read_geyser: 'a big geyser shooting a tall column of white steam and water into a blue sky, a crowd of visitors sitting on wooden benches far away, a wooden boardwalk crossing the pale rocky ground, a ranger in a hat talking to a family',
	en_a2_2_listen_doctor: 'a doctor with a stethoscope sitting at a desk talking to a man in a sweater who holds a tissue and coughs, a small examination room with a cough syrup bottle and a thermometer on the desk',
	en_a2_2_read_bones: 'a friendly white model of a human skeleton standing in a bright classroom next to a desk, a boy pointing at the hand bones, a glass of milk and a piece of cheese on the desk',
	en_a2_2_listen_hotel: 'a hotel guest in a bathrobe standing in a bright room speaking on a bedside telephone, a technician with a toolbox at the door, a pile of folded white towels on the bed, an open suitcase',
	en_a2_2_listen_clothes: 'a clothing store with racks of jackets and sweaters, a woman trying on a dark blue winter jacket in front of a mirror, a smiling salesman holding a pair of sneakers, a fitting room curtain behind them',
	en_a2_2_read_groundhog: 'a hilltop at sunrise with a crowd of people in winter coats, a group of men in black coats and tall top hats holding a small brown groundhog, a wooden stage with a small wooden stump',
	en_a2_2_read_jeans: 'a bright workshop table with a pair of blue jeans being sewn on an old sewing machine, small metal rivets in a dish, a roll of blue denim fabric and a spool of blue thread',
	en_a2_2_listen_tourist: 'a visitor center desk with a friendly clerk pointing at a paper city map, a woman tourist with a backpack leaning forward, a window behind them showing a small park and a lake',
	en_a2_2_read_emails: 'a woman sitting at a table in her living room with a laptop and a broken table lamp in its cardboard box beside her, her sister smiling at the door, a small notebook and a pen on the table',
	en_a2_2_read_false_friends: 'a young woman in an office carrying a tray of coffee cups and cookies into a meeting room where surprised people in suits sit around a table, a man at the end of the table laughing',
	en_a2_2_listen_landlord: 'a bright empty apartment with big windows, a landlord handing a set of keys to a smiling young woman, a ring of keys, a moving box on the floor and a half-open bedroom window',
	en_a2_2_read_alcatraz: 'a small rocky island with an old white prison building on top in the middle of a blue bay, a white ferry boat full of visitors arriving at the dock, the red arches of a big bridge far behind in the mist',
	en_a2_2_listen_review: 'two friends sitting at a small wooden table in a cozy cafe, a bowl of orange soup and a basket of fresh bread between them, a friendly waiter holding a coffee pot, a window with a street outside'
};
