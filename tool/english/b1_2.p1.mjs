// English B1.2 · Opinions and the news, first half. See BRIEF.md and BRIEF_B1.md.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs } from './lib.mjs';

const EXAM_READ = `Leer una noticia o un relato con hechos y contestar sobre lo que dice, también entre líneas, es una tarea habitual de una prueba de lectura de nivel intermedio, y lo que haces al leer un periódico.`;
const EXAM_LISTEN = `Seguir una conversación, captar los datos y entender lo que la gente quiere decir sin decirlo es una tarea típica de comprensión oral de nivel intermedio.`;

export const quizzes = [
	fill('en_b1_2_reported_questions', 'Reported questions', {
		covers: ['enb12.reported-questions'],
		hook: `«Me preguntó dónde vivía» y «me preguntó si tenía carro»: en inglés la pregunta contada pierde el do y el orden de pregunta, y el sí / no se convierte en if o whether.`,
		intro: `Ya sabes contar lo que alguien dijo (reported speech). Ahora cuentas lo que alguien preguntó. En español dices «me preguntó dónde vivía»: el orden es el de una frase normal. El inglés hace igual, y ahí está la trampa: en la pregunta directa hay do / did y el verbo pasa delante (Where do you live?), pero en la contada se vuelve a una frase afirmativa: She asked me where I lived. Sin do, sin inversión y sin signo de interrogación. Las preguntas de sí / no llevan if o whether, y el verbo da un paso atrás, como en B1.1.`,
		tips: [
			rule(`Sin do y sin inversión`, `La pregunta contada es una frase afirmativa: sujeto + verbo. Directa: «Where do you live?» Contada: He asked me where I lived. Desaparece el do / did / does, el verbo va después del sujeto y no hay signo de interrogación. «He asked me where did I live» es el error típico.`, [[`"Where do you work?" → She asked me where I worked.`, `«¿Dónde trabajas?» → Me preguntó dónde trabajaba.`, `where I worked`], [`"What is her name?" → He asked what her name was.`, `«¿Cómo se llama?» → Preguntó cómo se llamaba.`, `what her name was`]], [`«Me preguntó dónde vivía»: He asked me where I ____.`, `lived`, `did I live / do I live`, `Orden de frase normal, sin do, y un paso atrás: lived.`], { trap: `«She asked me where did I live» está mal: en la pregunta contada no hay did ni inversión. Di she asked me where I lived.`, visual: pairs(`pregunta directa`, `pregunta contada`, [[`Where do you live?`, `He asked where I lived.`], [`What is your name?`, `He asked what my name was.`], [`Why are you late?`, `He asked why I was late.`], [`When does it start?`, `He asked when it started.`]], `Sin do, sin inversión, un paso atrás.`) }),
			rule(`Sí / no: if o whether`, `Si la pregunta directa se contesta con sí o no, la contada lleva if o whether (= si): "Do you like jazz?" → She asked if I liked jazz. Whether suena algo más formal y es obligatorio con or not: whether or not I had signed. No se usa that ni what.`, [[`"Are you ready?" → He asked whether I was ready.`, `«¿Estás listo?» → Preguntó si yo estaba listo.`, `whether I was ready`], [`"Have you eaten?" → She asked if I had eaten.`, `«¿Has comido?» → Preguntó si yo había comido.`, `if I had eaten`]], [`«Preguntó si tenía hambre»: She asked ____ I was hungry.`, `if`, `that / what`, `Pregunta de sí / no: if o whether.`]),
			rule(`El paso atrás, otra vez`, `Lo que ya sabes de B1.1 vale aquí: am / is → was; do → did; will → would; can → could; have done → had done. Y las palabras de tiempo: tomorrow → the next day; yesterday → the day before; now → then; here → there.`, [[`"Will you come tomorrow?" → She asked if I would come the next day.`, `«¿Vendrás mañana?» → Preguntó si vendría al día siguiente.`, `would come the next day`], [`"Have you seen it?" → He asked if I had seen it.`, `«¿Lo has visto?» → Preguntó si lo había visto.`, `had seen it`]], [`«¿Puedes nadar?»: She asked if I ____ swim.`, `could`, `can / do`, `Can da un paso atrás: could.`]),
			rule(`Ask, wonder y want to know`, `Se cuenta una pregunta con asked (me), wanted to know, wondered. Ask puede llevar persona: He asked me. No uses said ni told para una pregunta: «He told me where I lived» cambia el significado (me lo informó).`, [[`She wanted to know where I was from.`, `Quería saber de dónde era yo.`, `wanted to know`], [`I wondered if he would call.`, `Me preguntaba si llamaría.`, `wondered if`]], [`Para contar una pregunta se usa…`, `asked`, `said / told`, `Said y told cuentan afirmaciones; ask, preguntas.`])
		],
		recall: [`She said she was tired. He told me he would come. (B1.1: afirmaciones)`, `She asked if I was tired. He asked when I would come. (hoy: preguntas)`],
		remember: [`Sin do ni inversión: He asked where I lived. Sin signo de interrogación.`, `Sí / no: if o whether, y el verbo da un paso atrás.`],
		vocab: `an interview = entrevista
a manager = gerente
to ask = preguntar
to wonder = preguntarse
to want to know = querer saber
whether = si (duda)
a question = pregunta
a form = formulario
to sign = firmar
a stranger = desconocido
a receipt = recibo`,
		table: { columns: [`pregunta directa`, `pregunta contada`], rows: [[`Where do you live?`, `She asked where I lived.`], [`Are you hungry?`, `She asked if I was hungry.`], [`What are you doing?`, `She asked what I was doing.`], [`Will you come?`, `She asked if I would come.`]] },
		context: [`At my interview, the manager asked me where I had worked before and why I had left. She also asked whether I could start on Monday. I said yes, and then I asked her when the office opened.`, `En mi entrevista, la gerente me preguntó dónde había trabajado antes y por qué me había ido. También preguntó si podía empezar el lunes. Dije que sí, y luego le pregunté cuándo abría la oficina.`],
		mistakes: [[`She asked me where did I live.`, `She asked me where I lived.`, `En la pregunta contada no hay did ni inversión.`], [`He asked me do I have a car.`, `He asked me if I had a car.`, `Una pregunta de sí / no lleva if o whether, sin do.`]],
		s: `The interviewer asked me ____. | where I lived | - | El entrevistador me preguntó dónde vivía. | Orden de frase normal, sin did, y un paso atrás: where I lived. | tiles: where, I, lived, did, live
She asked me ____ I had ever been to Alaska. | if / whether | that, what, did | Me preguntó si había estado alguna vez en Alaska. | Pregunta de sí / no contada: if o whether.
At the station, a tourist asked me ____. | what time the train left | - | En la estación, un turista me preguntó a qué hora salía el tren. | Sin did ni inversión: sujeto + verbo en pasado. | tiles: what, time, the, train, left, did
The waiter asked us ____ we wanted dessert. | if / whether | what, that, did | El mesero nos preguntó si queríamos postre. | Pregunta de sí / no: if o whether.
"What are you doing?" → She asked me what I ____ doing. | was | am, did, were | «¿Qué estás haciendo?» → Me preguntó qué estaba haciendo. | Am da un paso atrás y con I va was.
"Have you finished?" → He asked if I ____ finished. | had | have, did, was | «¿Has terminado?» → Preguntó si había terminado. | Have done da un paso atrás: had done.
"Can you swim?" → The coach asked me ____. | if I could swim | - | «¿Sabes nadar?» → El entrenador me preguntó si sabía nadar. | Can da un paso atrás: could, y sin do. | tiles: if, I, could, swim, can, do
"Will you be home late?" → She asked if I ____ be home late. | would | will, did, do | «¿Llegarás tarde a casa?» → Preguntó si llegaría tarde a casa. | Will da un paso atrás: would.
My neighbor asked me ____. | where the nearest pharmacy was | - | Mi vecino me preguntó dónde estaba la farmacia más cercana. | Sin inversión: el sujeto va antes del verbo, y was al final. | tiles: where, the, nearest, pharmacy, was, is
She asked me ____ or not I had signed the form. | whether | if, that, what | Me preguntó si había firmado el formulario o no. | Con or not pegado se usa whether, no if.
"Why are you laughing?" → He asked me why I ____ laughing. | was | am, did, were | «¿Por qué te ríes?» → Me preguntó por qué me reía. | Are da un paso atrás: con I, was.
"Did you call me yesterday?" → She asked if I had called her the ____. | day before / previous day | next day, yesterday, tomorrow | «¿Me llamaste ayer?» → Preguntó si la había llamado el día anterior. | Yesterday pasa a the day before.
"Are you coming tomorrow?" → He asked if I was coming the ____ day. | next / following | last, before, tomorrow | «¿Vienes mañana?» → Preguntó si venía al día siguiente. | Tomorrow pasa a the next day.
He ____ me where I was from, and I told him I was from Ohio. | asked | said, spoke, wondered | Me preguntó de dónde era y le dije que era de Ohio. | Para contar una pregunta con me se usa asked.
He didn't know the new nurse, so he asked ____. | what her name was | - | No conocía a la enfermera nueva y preguntó cómo se llamaba. | Orden afirmativo y un paso atrás: what her name was, no what was her name. | tiles: what, her, name, was, did
Mia wanted to know ____ I had a car. | if / whether | that, what, did | Mia quería saber si yo tenía carro. | Pregunta de sí / no: if o whether.
"Who ate the last cookie?" → He asked who ____ the last cookie. | had eaten / ate | eats, eaten, would eat | «¿Quién se comió la última galleta?» → Preguntó quién se había comido la última galleta. | Con who como sujeto no hay do: had eaten o ate.
The clerk asked me ____. | how I wanted to pay | - | La cajera me preguntó cómo quería pagar. | Sin inversión y en pasado: how I wanted to pay. | tiles: how, I, wanted, to, pay, did
"Where do you work?" → They asked me where I ____. | worked | did I work, do I work, did work | «¿Dónde trabajas?» → Me preguntaron dónde trabajaba. | Sin do y un paso atrás: worked.
He asked me if I had ____ questions. | any | a, much, none | Me preguntó si tenía alguna pregunta. | En preguntas de sí / no se usa any.
I wondered ____ the store would still be open on Sunday. | if / whether | that, what, did | Me preguntaba si la tienda seguiría abierta el domingo. | Wondered + if o whether, como asked.`
	}),
	fill('en_b1_2_reporting_verbs', 'Reporting verbs: tell, ask, suggest, offer', {
		covers: ['enb12.reporting-verbs'],
		hook: `«Me dijo que no tocara nada» y «me sugirió ir en taxi»: el español usa que + subjuntivo; el inglés usa to + verbo o -ing, sin que.`,
		intro: `Cuando cuentas una orden, una petición o una oferta, el español dice «me pidió que cerrara la ventana», con que y subjuntivo. El inglés es más corto: un verbo de comunicación + persona + to + verbo base (She asked me to close the window). La negativa es not to (He told me not to touch it). Otros verbos llevan solo to (offer, refuse, promise, agree: He refused to pay) o -ing (suggest: She suggested going). Cada verbo tiene su propio patrón: hay que aprenderlos con su forma.`,
		tips: [
			rule(`Tell / ask + persona + to`, `Tell y ask llevan persona y después to + verbo base: He told me to wait. She asked us to leave. La negativa pone not delante de to: He told me not to touch it. No hay que ni subjuntivo: «She told me that I wait» está mal.`, [[`The guard told us to leave.`, `El guardia nos dijo que nos fuéramos.`, `told us to leave`], [`My boss told me not to be late.`, `Mi jefe me dijo que no llegara tarde.`, `not to be late`]], [`«Me pidió que esperara»: She asked me ____.`, `to wait`, `wait / that I wait`, `Ask + persona + to + verbo base.`], { trap: `«He told me don't touch it» y «He told me that I not touch it» están mal: la orden contada es not to + verbo.`, visual: pairs(`lo que dijo`, `lo que cuentas`, [[`"Wait here."`, `He told me to wait here.`], [`"Don't touch it."`, `He told me not to touch it.`], [`"Could you help me?"`, `She asked me to help her.`], [`"Please don't smoke."`, `She asked me not to smoke.`]], `Orden o petición: persona + to + verbo base.`) }),
			rule(`Suggest + -ing`, `Suggest lleva -ing: She suggested taking a taxi. He suggested going to the beach. Suggest no lleva persona + to: «He suggested me to go» está mal, aunque en español digas «me sugirió ir». Con persona nueva, se usa that: He suggested that we go.`, [[`She suggested trying a different restaurant.`, `Sugirió probar otro restaurante.`, `suggested trying`], [`He suggested going home early.`, `Sugirió volver pronto a casa.`, `suggested going`]], [`«Sugirió ir en tren»: He suggested ____ the train.`, `taking`, `to take / take`, `Suggest + -ing.`]),
			rule(`Offer, refuse, promise, agree + to`, `Estos verbos llevan to + verbo base y ninguna persona entre medias: He offered to help. She refused to pay. I promised to call. They agreed to wait. La negativa: He promised not to tell anyone.`, [[`He offered to drive us to the airport.`, `Se ofreció a llevarnos al aeropuerto.`, `offered to drive`], [`She refused to sign the contract.`, `Se negó a firmar el contrato.`, `refused to sign`]], [`«Prometió llamar»: She promised ____.`, `to call`, `calling / call`, `Promise + to + verbo base.`], { visual: pairs(`verbo`, `patrón`, [[`told, asked, reminded`, `+ persona + to + verbo`], [`suggested`, `+ -ing`], [`offered, refused, promised, agreed`, `+ to + verbo`], [`told … not`, `+ persona + not to + verbo`]], `Cuatro patrones para contar lo que se dijo.`) }),
			rule(`Cuándo no hay patrón corto`, `Si lo que se dijo no es una orden ni una oferta, se vuelve a said that / told me that con paso atrás: She said that she would come. Y said no lleva persona directa (She said me está mal) mientras que told siempre la lleva.`, [[`She told me to come early.`, `Me dijo que viniera pronto.`, `told me to come`], [`She said that she would come early.`, `Dijo que vendría pronto.`, `said that she would`]], [`Una orden contada con persona usa…`, `told + persona + to`, `said + to / suggested + to`, `Told + persona + to + verbo base.`])
		],
		recall: [`She said she was tired. (B1.1: said that + paso atrás)`, `She told me to rest. He suggested going home. (hoy: órdenes y ofertas)`],
		remember: [`tell / ask + persona + to (negativa: not to); suggest + -ing.`, `Offer, refuse, promise, agree + to + verbo, sin persona.`],
		vocab: `a guard = guardia
a mechanic = mecánico
a deposit = depósito
a contract = contrato
a favor = favor
a taxi = taxi
a passport = pasaporte
to turn off = apagar
to lend = prestar
the check = la cuenta
to refuse = negarse
to promise = prometer`,
		table: { columns: [`verbo`, `patrón`, `ejemplo`], rows: [[`tell / ask`, `+ persona + to + verbo`, `She told me to wait.`], [`tell / ask (negativa)`, `+ persona + not to + verbo`, `He asked me not to tell.`], [`suggest`, `+ -ing`, `He suggested leaving.`], [`offer / refuse / promise / agree`, `+ to + verbo`, `They agreed to help.`]] },
		context: [`When I called the mechanic, he offered to look at my car on Saturday. He told me to bring it early and asked me not to leave my keys in the car. I thanked him, and he promised to call me when it was ready.`, `Cuando llamé al mecánico, se ofreció a revisar mi carro el sábado. Me dijo que lo llevara temprano y me pidió que no dejara las llaves en el carro. Se lo agradecí y prometió llamarme cuando estuviera listo.`],
		mistakes: [[`He suggested me to take a taxi.`, `He suggested taking a taxi.`, `Suggest lleva -ing; no se usa suggest + persona + to.`], [`She told me that I close the window.`, `She told me to close the window.`, `Una orden contada: tell + persona + to + verbo base.`]],
		s: `"Don't touch the wall," said the guard. → The guard told us ____. | not to touch the wall | - | «No toquen la pared», dijo el guardia. → El guardia nos dijo que no tocáramos la pared. | Orden negativa contada: told + persona + not to + verbo. | tiles: not to, touch, the, wall, don't
"Please close the window," she said. → She asked me ____ the window. | to close | close, closing, I close | «Cierra la ventana, por favor», dijo. → Me pidió que cerrara la ventana. | Ask + persona + to + verbo base.
The doctor told me ____ more water. | to drink | drink, drinking, I drink | El médico me dijo que bebiera más agua. | Tell + persona + to + verbo base.
My coach told me ____. | not to skip practice | - | Mi entrenador me dijo que no faltara a los entrenamientos. | La negativa se forma con not to + verbo, y practice va al final. | tiles: not to, skip, practice, don't, to
Our guide suggested ____ early because of the heat. | leaving | to leave, leave, leaves | Nuestro guía sugirió salir temprano por el calor. | Suggest va seguido de -ing.
"Let's order pizza," said Sam. → Sam suggested ____ pizza. | ordering | to order, order, orders | «Pidamos pizza», dijo Sam. → Sam sugirió pedir pizza. | Suggest va seguido de -ing.
The neighbor offered ____ our dog while we were away. | to watch | watching, watch, watched | El vecino se ofreció a cuidar a nuestro perro mientras no estábamos. | Offer + to + verbo base.
The mechanic refused ____ the car without a deposit. | to fix | fixing, fix, fixed | El mecánico se negó a arreglar el carro sin un depósito. | Refuse + to + verbo base.
She promised ____ me as soon as she landed. | to call | calling, call, called | Prometió llamarme en cuanto aterrizara. | Promise + to + verbo base.
After a long talk, my parents agreed ____ me the money. | to lend | lending, lend, lent | Después de una larga charla, mis padres aceptaron prestarme el dinero. | Agree + to + verbo base.
The nurse asked us ____. | to wait in the hall | - | La enfermera nos pidió que esperáramos en el pasillo. | Ask + persona + to + verbo base: to wait in the hall. | tiles: to, wait, in, the, hall, waiting
"Don't forget your passport," he said. → He told me ____ my passport. | not to forget | don't forget, no to forget, to not forgetting | «No olvides tu pasaporte», dijo. → Me dijo que no olvidara mi pasaporte. | Orden negativa contada: not to + verbo.
"I'll pay for dinner," said Dan. → Dan offered ____ for dinner. | to pay | paying, pay, paid | «Yo pago la cena», dijo Dan. → Dan se ofreció a pagar la cena. | Offer + to + verbo base.
"I won't sign it!" he said. → He refused ____ the contract. | to sign | signing, sign, signed | «¡No lo firmo!», dijo. → Se negó a firmar el contrato. | Refuse + to + verbo base.
The teacher told the students ____ their phones. | to turn off | turn off, turning off, they turn off | La profesora dijo a los alumnos que apagaran los teléfonos. | Tell + persona + to + verbo base.
She suggested ____ the museum before lunch. | visiting | to visit, visit, visits | Sugirió visitar el museo antes de comer. | Suggest va seguido de -ing.
I asked the waiter ____ us the check. | to bring | bring, bringing, for bring | Le pedí al mesero que nos trajera la cuenta. | Ask + persona + to + verbo base.
"I promise I'll be careful," he said. → He promised ____ careful. | to be | being, be, been | «Prometo tener cuidado», dijo. → Prometió tener cuidado. | Promise + to + verbo base.
At first he said no, but a day later he finally ____ to help us. | agreed | suggested, told, enjoyed | Al principio dijo que no, pero un día después por fin aceptó ayudarnos. | Agree + to + verbo base, sin persona.
The guard told me ____ here. | not to park | don't park, no park, not parking | El guardia me dijo que no estacionara aquí. | Orden negativa contada: not to + verbo.
She ____ me to call her when I got home. | asked / told / reminded | suggested, offered, refused | Me pidió que la llamara al llegar a casa. | Con persona + to: asked, told o reminded; suggest, offer y refuse no llevan persona.
"Why don't we meet at six?" → She suggested ____ at six. | meeting | to meet, meet, meets | «¿Y si nos vemos a las seis?» → Sugirió que nos viéramos a las seis. | Suggest va seguido de -ing.`
	}),
	listen('en_b1_2_listen_interview', 'The strangest job interview', {
		covers: ['enb12.reported-questions', 'enb12.reporting-verbs'],
		hook: `Dana sale de una entrevista de trabajo rarísima: le preguntaron cuántas aves sabía nombrar y qué haría si se escapaba un loro. Se lo cuenta a su amigo Leo.`,
		intro: `Dana acaba de volver de una entrevista en un centro de naturaleza y se la cuenta a Leo. Casi todo lo que oyes son preguntas contadas (She asked me if…, She wanted to know…) y peticiones (She asked me to…, She told me not to…). Escucha primero para saber qué trabajo es y qué ocurrió, y luego busca los datos: números, horas, días. Hay dos o tres preguntas que piden entender lo que no se dice con todas las letras: por qué le preguntaron algo tan raro, y cómo cree Dana que le fue.`,
		tips: [
			rule(`Quién pregunta y quién contesta`, `En un relato de una entrevista hay dos voces: la de la gerente (She asked me…) y la de Dana (I said…). Cada vez que oigas asked o wanted to know, lo siguiente es la pregunta contada; con said o told, la respuesta. Así no mezclas lo que se preguntó con lo que se contestó.`, [[`She asked me how many birds I could name.`, `Me preguntó cuántas aves sabía nombrar.`, `asked me how many`], [`I said I would stay calm.`, `Dije que me mantendría tranquila.`, `I said I would`]], [`«She asked me if I liked birds» es…`, `una pregunta de la gerente`, `una respuesta de Dana / una orden`, `Asked if = pregunta contada.`], { visual: pairs(`la gerente`, `Dana`, [[`asked if she liked birds`, `said yes`], [`asked how many birds she could name`, `said eleven`], [`asked what she would do if a parrot escaped`, `said she would stay calm`], [`asked her to talk like to a parrot`, `said "Hello, beautiful!"`]], `Lo que se preguntó y lo que se contestó.`) }),
			rule(`Por qué preguntan algo raro`, `A veces una pregunta rara tiene una razón práctica, y el texto la da unas frases más tarde. Cuando oigas una pregunta extraña, espera: la explicación suele venir con because o con otro dato que la aclara.`, [[`The roof of the bird house needs cleaning every month.`, `El techo de la pajarera necesita limpieza cada mes.`, `needs cleaning`], [`The birds eat at six.`, `Las aves comen a las seis.`, `eat at six`]], [`Una pregunta rara suele tener…`, `una razón práctica`, `ninguna razón / una broma`, `La explicación viene unas frases después.`]),
			rule(`Horas, números y días`, `En este tipo de audio hay datos que se confunden: eleven y seven, five y fifteen, Friday y Monday. Fíjate en el acento: fifTEEN (final) y FIFty.`, [[`I could name eleven birds.`, `Pude nombrar once aves.`, `eleven`], [`She said she would call me on Friday.`, `Dijo que me llamaría el viernes.`, `on Friday`]], [`«Fifteen», dicho solo, lleva el acento en…`, `la última sílaba`, `la primera / ninguna`, `fifTEEN: el final; FIFty: el principio.`])
		],
		vocab: `a nature center = centro de naturaleza
a manager = gerente
a bird = ave, pájaro
a parrot = loro
heights = las alturas
a roof = techo
to escape = escaparse
to stay calm = mantener la calma
to nod = asentir con la cabeza
a voice = voz
to prepare = preparar
honestly = sinceramente`,
		remember: [`asked if / wanted to know = pregunta contada; said / told = respuesta.`, `Una pregunta rara suele tener una razón práctica más adelante.`],
		exam: EXAM_LISTEN,
		speakers: { Dana: 'female', Leo: 'male' },
		passageTitle: 'The strangest job interview',
		text: `Leo: So, how was the interview? You look confused.
Dana: It was the strangest hour of my life. The manager asked me if I liked birds, and I said yes. Then she asked me how many birds I could name.
Leo: How many did you say?
Dana: Eleven! She wrote it down and nodded. Then she asked whether I was afraid of heights.
Leo: Heights? It's a job at a nature center, isn't it?
Dana: That's what I thought. But she told me that the roof of the bird house needs cleaning every month. She also wanted to know if I could get up at five in the morning.
Leo: Five? Why so early?
Dana: Because the birds eat at six, and somebody has to prepare the food. Then she asked me what I would do if a parrot escaped.
Leo: What did you say?
Dana: I said I would stay calm and open the door slowly. She laughed and asked me to show her how I would talk to a parrot.
Leo: You didn't!
Dana: I did. I said, "Hello, beautiful!" in my best parrot voice. She told me not to worry, because everybody sounds silly at first. Then she asked me if I could start next Monday.
Leo: So you got the job?
Dana: I asked her the same question. She said she would call me on Friday. Honestly, I don't know. But I really want it.
Leo: Why?
Dana: Because for the first time in my life, an interviewer asked me something interesting.`,
		tr: `Leo: Y bien, ¿cómo fue la entrevista? Tienes cara de confundida.
Dana: Fue la hora más extraña de mi vida. La gerente me preguntó si me gustaban las aves y le dije que sí. Luego me preguntó cuántas aves podía nombrar.
Leo: ¿Cuántas le dijiste?
Dana: ¡Once! Lo anotó y asintió. Luego me preguntó si les tenía miedo a las alturas.
Leo: ¿Alturas? Es un trabajo en un centro de naturaleza, ¿no?
Dana: Eso pensaba yo. Pero me dijo que el techo de la pajarera necesita limpieza cada mes. También quiso saber si podía levantarme a las cinco de la mañana.
Leo: ¿A las cinco? ¿Por qué tan temprano?
Dana: Porque las aves comen a las seis y alguien tiene que preparar la comida. Luego me preguntó qué haría si se escapaba un loro.
Leo: ¿Y qué le dijiste?
Dana: Dije que mantendría la calma y abriría la puerta despacio. Se rio y me pidió que le enseñara cómo le hablaría a un loro.
Leo: ¡No lo hiciste!
Dana: Sí lo hice. Dije: «¡Hola, preciosa!» con mi mejor voz de loro. Me dijo que no me preocupara, porque todos suenan ridículos al principio. Luego me preguntó si podía empezar el próximo lunes.
Leo: ¿Entonces conseguiste el trabajo?
Dana: Le hice la misma pregunta. Dijo que me llamaría el viernes. Sinceramente, no lo sé. Pero lo quiero de verdad.
Leo: ¿Por qué?
Dana: Porque por primera vez en mi vida, un entrevistador me preguntó algo interesante.`,
		q: `What kind of place is Dana interviewing at? | a bakery | *a nature center | a hotel || «It's a job at a nature center, isn't it?» || ¿En qué tipo de lugar es la entrevista de Dana?
How many birds could Dana name? | seven | fifteen | *eleven || «Eleven!» || ¿Cuántas aves pudo nombrar Dana?
Why did the manager ask about heights? | *The roof of the bird house needs cleaning every month. | The birds live in tall trees. | Dana wanted to fly. || «the roof of the bird house needs cleaning every month». || ¿Por qué preguntó la gerente por las alturas?
What time would Dana have to get up? | at six | at seven | *at five || «if I could get up at five in the morning». || ¿A qué hora tendría que levantarse Dana?
Why is the work day so early? | The center opens at five. | *The birds eat at six and somebody has to prepare the food. | The manager likes mornings. || «the birds eat at six, and somebody has to prepare the food». || ¿Por qué empieza el trabajo tan temprano?
What did the manager ask about the parrot? | how much it eats | *what Dana would do if it escaped | if Dana had a parrot at home || «what I would do if a parrot escaped». || ¿Qué preguntó la gerente sobre el loro?
What would Dana do if a parrot escaped? | run after it | call the police | *stay calm and open the door slowly || «I would stay calm and open the door slowly.» || ¿Qué haría Dana si se escapara un loro?
How did the manager react to Dana's answer? | She was angry. | She went away. | *She laughed. || «She laughed and asked me to show her…» || ¿Cómo reaccionó la gerente a la respuesta de Dana?
What did the manager ask Dana to do? | to clean the roof of the bird house | *to show how she would talk to a parrot | to sing a song || «asked me to show her how I would talk to a parrot». || ¿Qué le pidió la gerente a Dana?
What did Dana say to the imaginary parrot? | "Good morning!" | *"Hello, beautiful!" | "Come here!" || «I said, "Hello, beautiful!"» || ¿Qué le dijo Dana al loro imaginario?
Why did the manager tell Dana not to worry? | *She thought everybody sounds silly at first. | The parrot was not real. | Dana had the job already. || «because everybody sounds silly at first». || ¿Por qué la gerente le dijo a Dana que no se preocupara?
When will the manager call Dana? | on Monday | *on Friday | tomorrow || «She said she would call me on Friday.» || ¿Cuándo llamará la gerente a Dana?
Does Dana know if she got the job? | Yes, she got it. | No, she did not get it. | *She does not know yet. || «Honestly, I don't know.» || ¿Sabe Dana si consiguió el trabajo?
What can we understand about the job? | It is boring. | It is only for people who know birds well. | *It includes some unusual tasks. || Limpiar techos, levantarse a las cinco y hablar con loros: tareas poco comunes. || ¿Qué se entiende sobre el trabajo?
Why does Dana want the job? | *The interview questions were interesting for her. | The salary is high. | Her friend works there. || «for the first time in my life, an interviewer asked me something interesting». || ¿Por qué quiere Dana el trabajo?`
	}),
	fill('en_b1_2_passive_tenses', 'Passive in all tenses', {
		covers: ['enb12.passive-tenses'],
		hook: `«Se está reparando», «ha sido construido», «será abierto», «se puede hacer»: el inglés pone to be en el tiempo que toca y añade el participio.`,
		intro: `Ya conoces la pasiva en presente y en pasado (is made, was built). Ahora vale para todos los tiempos, con una regla sola: to be en el tiempo que necesitas + participio. Así sale el present perfect (has been built), el continuous (is being repaired), el futuro (will be opened), con modal (can be done) y el past perfect (had been sold). Se usa cuando la acción importa más que quién la hace: las noticias, las normas y los avisos están llenos de pasivas. En español usas «se» o ser / estar; en inglés no hay «se»: hace falta to be.`,
		tips: [
			rule(`To be + participio, en cada tiempo`, `El participio no cambia; lo que cambia es to be: is built (presente), was built (pasado), has been built (present perfect), is being built (continuo), will be built (futuro), can be built (modal), had been built (past perfect). Piensa primero en el tiempo de la frase activa y después pasa to be a ese tiempo.`, [[`The bridge has been repaired.`, `El puente ha sido reparado.`, `has been repaired`], [`The new library will be opened in May.`, `La nueva biblioteca se abrirá en mayo.`, `will be opened`]], [`«Se está reparando» (ahora): It ____ repaired.`, `is being`, `has been / will be`, `Ahora mismo: is being + participio.`], { trap: `«The bridge is repairing» y «It has been repair» están mal: la pasiva siempre lleva to be + participio (repaired).`, visual: pairs(`tiempo`, `pasiva`, [[`presente`, `is built`], [`pasado`, `was built`], [`present perfect`, `has been built`], [`presente continuo`, `is being built`], [`futuro`, `will be built`], [`modal`, `can be built`], [`past perfect`, `had been built`]], `To be cambia de tiempo; el participio no.`) }),
			rule(`Is being o has been`, `Is being + participio es una obra en marcha ahora: The road is being repaired (hay trabajadores). Has been + participio es un resultado: The road has been repaired (ya está arreglada). En español: «se está arreglando» frente a «ha sido arreglada».`, [[`The old factory is being turned into apartments.`, `La antigua fábrica se está convirtiendo en apartamentos.`, `is being turned`], [`The old factory has been turned into apartments.`, `La antigua fábrica se ha convertido en apartamentos.`, `has been turned`]], [`Una obra que se ve ahora: The wall ____ painted.`, `is being`, `has been / was being`, `En marcha ahora: is being.`]),
			rule(`Modales y futuro`, `Modal + be + participio: can be done, must be signed, should be sent, won't be needed. Futuro: will be + participio. La negativa: The tickets won't be sold online. La pregunta: Can this be fixed? Will it be finished on time?`, [[`The form must be signed before Friday.`, `El formulario hay que firmarlo antes del viernes.`, `must be signed`], [`Can this be fixed?`, `¿Esto se puede arreglar?`, `Can this be fixed`]], [`«No se puede hacer»: It can't ____ done.`, `be`, `been / being`, `Después de un modal va be (sin -ing ni -ed).`]),
			rule(`Para qué sirve y by + quien`, `La pasiva se usa si no sabes quién lo hizo, si no importa o si es obvio: My car was stolen. The package will be delivered tomorrow. Si hace falta decir quién, usa by: The book was written by a nurse.`, [[`My bike was stolen last night.`, `Anoche me robaron la bicicleta.`, `was stolen`], [`This song was written by a nurse.`, `Esta canción fue escrita por una enfermera.`, `was written by`]], [`Quien lo hizo no importa o no se sabe:`, `la pasiva`, `el imperativo / el futuro`, `Se usa la pasiva cuando la acción importa más que quién.`])
		],
		recall: [`The tower was built in 1889. English is spoken here. (A2: pasiva simple)`, `It has been repaired. It is being repaired. It will be repaired. (hoy)`],
		remember: [`To be en el tiempo que necesitas + participio (is being / has been / will be / can be / had been).`, `By + quien solo si hace falta decirlo.`],
		vocab: `a bridge = puente
a library = biblioteca
a stadium = estadio
a package = paquete
a factory = fábrica
a winner = ganador
to announce = anunciar
to deliver = entregar
to steal = robar
to cancel = cancelar
a highway = autopista
to repair = reparar`,
		table: { columns: [`tiempo`, `forma`, `ejemplo`], rows: [[`present perfect`, `has / have been + participio`, `It has been fixed.`], [`presente continuo`, `am / is / are being + participio`, `It is being fixed.`], [`futuro`, `will be + participio`, `It will be fixed.`], [`modal`, `can / must be + participio`, `It can be fixed.`], [`past perfect`, `had been + participio`, `It had been fixed.`]] },
		context: [`The old train station has been closed since March. It is being repaired right now, and the tracks will be replaced next month. If everything goes well, the station will be opened again in June.`, `La vieja estación de tren está cerrada desde marzo. Se está reparando ahora mismo y las vías se cambiarán el mes próximo. Si todo va bien, la estación volverá a abrir en junio.`],
		mistakes: [[`The new bridge is building now.`, `The new bridge is being built now.`, `Una obra en marcha: is being + participio.`], [`The results will announce on Friday.`, `The results will be announced on Friday.`, `Futuro pasivo: will be + participio.`]],
		s: `The new library ____ right now, so it's closed. | is being repaired | - | La biblioteca se está reparando ahora mismo, así que está cerrada. | Right now y obra en marcha: is being + participio. | tiles: is, being, repaired, been, repairing
Look! Half the cake ____ already. | has been eaten | is eaten, will be eaten, had eaten | ¡Mira! Ya se ha comido la mitad del pastel. | Already y resultado visible: has been + participio.
The results ____ next Friday. | will be announced | will announce, have been announced, were announced | Los resultados se anunciarán el próximo viernes. | Next Friday: will be + participio.
When we got to the box office, all the tickets ____. | had been sold | have been sold, were selling, had sold | Cuando llegamos a la taquilla, ya se habían vendido todas las entradas. | Antes de otro pasado: had been + participio.
The documents can ____ online. | be signed | sign, been signed, being signed | Los documentos se pueden firmar en línea. | Después de can va be + participio.
Don't worry. Your package ____ tomorrow morning. | will be delivered | will deliver, has been delivered, was delivered | No te preocupes. Tu paquete se entregará mañana por la mañana. | Tomorrow morning: will be + participio.
This tower ____ more than a hundred years ago. | was built | has been built, is built, had been built | Esta torre se construyó hace más de cien años. | Ago pide el pasado: was + participio.
The old cinema ____ into a restaurant at the moment. | is being turned | is turned, has turned, will be turned | El antiguo cine se está convirtiendo en un restaurante en este momento. | At the moment: is being + participio.
By the time the police arrived, the painting ____ from the museum. | had been stolen | has been stolen, was stealing, had stolen | Cuando llegó la policía, el cuadro ya había sido robado del museo. | Antes de otro pasado: had been + participio.
English ____ in many countries around the world. | is spoken | speaks, is speaking, has spoken | El inglés se habla en muchos países del mundo. | Un hecho general: is + participio.
My car ____ three times so far this year. It's a disaster. | has been repaired | is repaired, was repaired, will be repaired | Mi carro ha sido reparado tres veces en lo que va del año. Es un desastre. | So far this year (hasta ahora): has been + participio.
The concert ____ if the weather stays bad. | will be canceled | will cancel, has been canceled, was canceled | El concierto se cancelará si el tiempo sigue mal. | If + presente en la condición: will be + participio.
Questions should ____ in writing. | be sent | send, sent, been sent | Las preguntas deben enviarse por escrito. | Después de should va be + participio.
Only one hotel ____ in this town so far. | has been built | - | Hasta ahora solo se ha construido un hotel en este pueblo. | So far (hasta ahora): has been + participio. | tiles: has, been, built, being, be
How many languages ____ in Switzerland? | are spoken | speak, are speaking, spoken | ¿Cuántos idiomas se hablan en Suiza? | Pregunta pasiva en presente: are + participio.
The meeting ____ because of the storm, so we stayed home. | had been canceled / was canceled | has been canceled, will be canceled, was canceling | La reunión se había cancelado por la tormenta, así que nos quedamos en casa. | Fue antes de quedarnos en casa: had been canceled; was canceled también vale.
The new highway ____ next spring. | will be opened | - | La nueva autopista se abrirá la próxima primavera. | Next spring: will be + participio. | tiles: will, be, opened, been, is
Children under six must not ____ alone. | be left | leave, left, been left | Los menores de seis años no deben quedarse solos. | Después de must not va be + participio.
Dinner ____ at seven. Please be on time. | will be served | will serve, is serving, has been served | La cena se servirá a las siete. Por favor, sé puntual. | Un anuncio futuro: will be + participio.
The window ____ by a soccer ball last week. | was broken | has been broken, is broken, had been broken | La ventana fue rota por un balón de fútbol la semana pasada. | Last week: pasado simple pasivo.
Is the road open? – No, it ____ since the storm. | has been closed | is closed, was closed, will be closed | ¿Está abierta la carretera? – No, está cerrada desde la tormenta. | Since + resultado hasta ahora: has been + participio.`
	}),
	fill('en_b1_2_have_done', 'Have / get something done', {
		covers: ['enb12.have-done'],
		hook: `«Me corté el pelo» no dice si lo hiciste tú o la peluquera. En inglés sí: I cut my hair (tú), I had my hair cut (otra persona).`,
		intro: `En español «me arreglé el carro» puede significar que tú lo arreglaste o que lo llevaste al taller. El inglés separa las dos ideas. Si lo haces tú: I fixed my car. Si lo hace otra persona por ti (un servicio): I had my car fixed, o más informal, I got my car fixed. El orden es siempre have / get + lo que se hace + participio: have my hair cut, get my phone repaired. Normalmente no se nombra a quien lo hace (con by sí se puede). También sirve para algo desagradable que te pasa: I had my bike stolen.`,
		tips: [
			rule(`Have + objeto + participio`, `Se forma con have (o get), después lo que se hace (my car, my hair, the roof) y después el participio: I had my car fixed. She has her nails done every week. El objeto va entre have y el participio; no se dice «I had fixed my car» (eso es un past perfect).`, [[`I had my car fixed yesterday.`, `Ayer llevé el carro a arreglar.`, `had my car fixed`], [`She has her hair cut every month.`, `Se corta el pelo (en la peluquería) cada mes.`, `has her hair cut`]], [`«Llevé a reparar el celular»: I had my phone ____.`, `repaired`, `repair / repairing`, `Objeto + participio.`], { trap: `«I cut my hair at the salon» suena como si tú cortaras el pelo en la peluquería. Para un servicio, di I had my hair cut.`, visual: pairs(`lo haces tú`, `lo hacen por ti`, [[`I cut my hair.`, `I had my hair cut.`], [`I fixed my car.`, `I had my car fixed.`], [`I painted the house.`, `I got the house painted.`], [`I washed my car.`, `I got my car washed.`]], `Misma cosa; en la segunda, otra persona lo hace.`) }),
			rule(`Have o get`, `Get es más informal y vale en casi todos los casos: I got my passport renewed. Have es neutro. Con tiempos: I'm having the roof repaired (continuo), I've had my eyes tested (present perfect), I'll get it done (futuro). Mismo orden en todos.`, [[`We're having new windows installed.`, `Nos están instalando ventanas nuevas.`, `having new windows installed`], [`I need to get my eyes checked.`, `Tengo que hacerme revisar la vista.`, `get my eyes checked`]], [`«Me hice revisar la vista»: I ____ my eyes checked.`, `had / got`, `made / did`, `Have o get; no make ni do.`]),
			rule(`Cuando algo malo te pasa`, `Con el mismo patrón se cuenta algo desagradable que te hacen sin que lo pidas: She had her bag stolen. They had their car towed. Es lo mismo que «me robaron la bolsa»: el sujeto lo sufre.`, [[`She had her bag stolen at the station.`, `Le robaron la bolsa en la estación.`, `had her bag stolen`], [`They had their car towed.`, `Les remolcaron el carro.`, `had their car towed`]], [`«Me robaron el celular»: I had my phone ____.`, `stolen`, `steal / stealing`, `Objeto + participio.`]),
			rule(`Sin have: lo haces tú`, `Si lo haces tú, no uses have ni get: I painted the fence myself. Con myself, yourself… queda claro. Si dices I had the fence painted, significa que pagaste a otra persona o alguien lo hizo por ti.`, [[`I painted the fence myself.`, `Pinté la cerca yo mismo.`, `painted the fence myself`], [`I had the fence painted.`, `Hice pintar la cerca.`, `had the fence painted`]], [`Lo hice yo solo: «I ____ the fence myself.»`, `painted`, `had painted / got painted`, `Con myself: verbo simple.`])
		],
		recall: [`The car was repaired. (A2 y hoy: pasiva)`, `I had my car repaired. (hoy: lo hace otro por mí)`],
		remember: [`have / get + objeto + participio: I had my hair cut.`, `Lo hago yo: verbo normal; lo hace otro por mí o me pasa: have / get + participio.`],
		vocab: `a salon = peluquería
a roof = techo
a passport = pasaporte
to renew = renovar
to install = instalar
to check = revisar
to tow = remolcar
a haircut = corte de pelo
nails = uñas
a fence = cerca
to test = examinar, probar
to pierce = perforar`,
		table: { columns: [`tiempo`, `forma`, `ejemplo`], rows: [[`presente`, `have / has + objeto + participio`, `I have my hair cut every month.`], [`pasado`, `had / got + objeto + participio`, `I had my car fixed.`], [`continuo`, `am having + objeto + participio`, `We're having the roof repaired.`], [`futuro`, `will have / get + objeto + participio`, `I'll get it done.`]] },
		context: [`My neighbor didn't fix his roof himself. He had it repaired by a company last week. Now he's having new windows installed, and next month he's going to get the whole house painted.`, `Mi vecino no arregló el techo él mismo. Se lo hizo reparar a una empresa la semana pasada. Ahora le están instalando ventanas nuevas y el mes próximo hará pintar toda la casa.`],
		mistakes: [[`I cut my hair at the salon yesterday.`, `I had my hair cut at the salon yesterday.`, `Si otra persona lo hace por ti: have + objeto + participio.`], [`I had fixed my car at the garage.`, `I had my car fixed at the garage.`, `El objeto va antes del participio: had my car fixed.`]],
		s: `The brakes were making noise, so I had ____ at the shop. | my truck checked | - | Los frenos hacían ruido, así que hice revisar mi camioneta en el taller. | Have + objeto + participio: el objeto va antes del participio. | tiles: my, truck, checked, check
He goes to the barber every month to have his beard ____. | trimmed | trim, trimming, to trim | Va al barbero cada mes para que le recorten la barba. | Lo hace otra persona: have + objeto + participio.
Last spring we had ____. | the chimney cleaned | - | La primavera pasada hicimos limpiar la chimenea. | Had + objeto + participio: the chimney cleaned, no cleaned the chimney. | tiles: the, chimney, cleaned, clean
Where did you ____ your passport renewed? | get / have | make, do, take | ¿Dónde te renovaron el pasaporte? | Get o have + objeto + participio.
Your hair is getting long. You should get ____. | your hair cut | - | Tu pelo se está alargando. Deberías cortarte el pelo (en la peluquería). | Get + objeto + participio: your hair cut. | tiles: your, hair, cut, cutting
He didn't paint the house himself. He ____ it painted. | had / got | made, did, was | No pintó la casa él mismo. La hizo pintar. | Lo hizo otro por él: had o got + participio.
My phone screen is broken. I'm going to ____ it replaced. | have / get | make, do, put | La pantalla de mi celular está rota. Voy a hacérmela cambiar. | Have o get + objeto + participio.
Why is your hair so short? – I had it ____ yesterday. | cut | cutting, cuts, to cut | ¿Por qué tienes el pelo tan corto? – Me lo hice cortar ayer. | Have + it + participio: cut.
They aren't building the pool themselves. They're ____ one built. | having / getting | making, doing, being | No están construyendo la piscina ellos mismos. Están haciendo construir una. | Servicio en curso: having o getting + objeto + participio.
We ____ our house painted every five years. | have / get | make, do, are | Hacemos pintar la casa cada cinco años. | Costumbre: have o get + objeto + participio.
She ____ her car stolen last night. | had / got | made, did, was | Anoche le robaron el carro. | Algo malo que te pasa: had + objeto + participio.
I'd like to have these photos ____. | printed | print, printing, to print | Quisiera mandar a imprimir estas fotos. | Have + objeto + participio: printed.
I didn't hire anyone. I ____ the kitchen walls myself. | painted | had them painted, got them painted, were painted | No contraté a nadie. Pinté las paredes de la cocina yo mismo. | Lo hizo él mismo: verbo simple, sin have.
I'd like to have ____ to my office. | this package delivered | - | Quisiera que entreguen este paquete en mi oficina. | Have + objeto + participio: this package delivered. | tiles: this, package, delivered, deliver
We had our luggage ____ to the hotel by a service. | sent | send, sending, sends | Hicimos enviar el equipaje al hotel con un servicio. | Had + objeto + participio: sent.
How often do you ____ your car washed? | have / get | make, do, wash | ¿Cada cuánto haces lavar el carro? | Have o get + objeto + participio.
I haven't ____ my eyes tested for years. | had / gotten | made, done, been | Hace años que no me hago examinar la vista. | Present perfect de have o get: had o gotten + objeto + participio.
My laptop is slow, so I'm going to have it ____ by an expert. | checked | check, checking, to check | Mi computadora está lenta, así que voy a hacerla revisar por un experto. | Have + it + participio.
Next week we're having ____. | new carpet installed | - | La semana próxima nos instalan una alfombra nueva. | Plan próximo: having + objeto + participio: new carpet installed. | tiles: new, carpet, installed, install
Did you cut your own hair? – No, I ____ it cut at the salon. | had / got | made, did, was | ¿Te cortaste tú el pelo? – No, me lo cortaron en la peluquería. | Otra persona lo hizo: had o got + objeto + participio.
My sister ____ her ears pierced when she was twelve. | had / got | made, did, was | Mi hermana se perforó las orejas a los doce años. | Servicio en el pasado: had o got + objeto + participio.`
	}),
	read('en_b1_2_read_molasses', 'The day Boston was flooded with molasses', {
		covers: ['enb12.passive-tenses'],
		hook: `En 1919, una ola de melaza de varios metros recorrió un barrio de Boston. Una noticia real, escrita casi toda en pasiva.`,
		intro: `El Boston Molasses Flood es uno de los desastres más raros de la historia de Estados Unidos: un tanque gigante de melaza (un jarabe espeso y dulce) se rompió en una calle muy transitada. Es un texto de estilo periodístico, y por eso casi todos los verbos van en pasiva: was built, had been stored, was heard, were killed, was ordered. Lee primero entero para entender la historia y después busca en cada pregunta la frase que la contesta. Hay algunas preguntas que piden leer entre líneas: por qué hizo la empresa algo, o qué cambió después.`,
		tips: [
			rule(`Noticias y pasiva`, `En una noticia el agente a veces no importa o no se conoce: «A loud sound was heard» (no sabemos quién lo oyó), «21 people were killed». Busca was / were + participio para ver qué pasó, y by para saber quién lo hizo, si aparece.`, [[`A loud sound was heard across the neighborhood.`, `Se oyó un fuerte ruido en todo el barrio.`, `was heard`], [`Twenty-one people were killed.`, `Veintiuna personas murieron.`, `were killed`]], [`«were killed» es una forma de…`, `pasiva`, `futuro / presente continuo`, `Were + participio = pasiva en pasado.`], { visual: { kind: `timeline`, axis: { start: `1915`, end: `después`, now: `hoy` }, marks: [{ at: -2.4, label: `1915`, de: `The tank was built.` }, { at: -1.4, label: `January 1919`, de: `The tank burst open.` }, { at: -0.6, label: `after the case`, de: `The company was ordered to pay.` }] } }),
			rule(`Antes de la noticia: had been`, `Para lo que ya había pasado antes de la noticia se usa had been + participio: «The tank had been built in 1915» (se había construido antes del desastre). Así se distingue lo anterior de lo que cuenta la noticia.`, [[`The tank had been built in 1915.`, `El tanque se había construido en 1915.`, `had been built`], [`About 2.3 million gallons had been stored in it.`, `Se habían almacenado unos 2,3 millones de galones.`, `had been stored`]], [`«had been built» habla de algo…`, `anterior al desastre`, `posterior al desastre / futuro`, `Had been + participio = antes del punto del relato.`]),
			rule(`Medidas y datos de EE. UU.`, `Un galón (gallon) son unos 3,8 litros: 2.3 millones de galones son unos 8,7 millones de litros. Un pie (foot) son unos 30 cm: 25 pies, casi ocho metros. Miles per hour: 35 millas por hora son unos 56 km / h.`, [[`The wave was about 25 feet high.`, `La ola medía unos 25 pies de altura.`, `25 feet`], [`It moved at about 35 miles an hour.`, `Se movía a unas 35 millas por hora.`, `35 miles an hour`]], [`Veinticinco pies son aproximadamente…`, `ocho metros`, `veinticinco metros / un metro`, `Un pie son unos 30 cm: 25 pies, unos 7,5 m.`])
		],
		vocab: `molasses = melaza
a tank = tanque
a wave = ola
to burst = reventar
a foundation = cimientos
sticky = pegajoso
a gallon = galón
a fireboat = barco de bomberos
a court = tribunal
an auditor = auditor
a victim = víctima
the harbor = el puerto`,
		remember: [`Una noticia usa la pasiva: was heard, were killed. Had been = antes del relato.`, `Galón = 3,8 litros; pie = 30 cm; milla = 1,6 km.`],
		exam: EXAM_READ,
		passageTitle: 'The day Boston was flooded with molasses',
		text: `On January 15, 1919, a huge metal tank in the North End of Boston burst open. The tank had been built in 1915 to store molasses, a thick, sweet syrup, and it belonged to a company that made industrial alcohol. About 2.3 million gallons had been stored in it.

Shortly after noon, a loud sound was heard across the neighborhood. A wave of molasses, perhaps 25 feet high, rushed down the streets at about 35 miles an hour. Buildings were pushed off their foundations, and part of an elevated railway was damaged. Twenty-one people were killed, and about 150 were injured.

Police officers, firefighters, soldiers and sailors came to help, but the rescue was made difficult by the sticky mass. Workers could hardly walk in it, and every step took great effort. The streets were cleaned with salt water, which was pumped from fireboats in the harbor, but the cleanup took weeks, and the harbor stayed brown for months.

At first, the company said that the tank had been damaged by a bomb. However, after a long court case, an auditor appointed by the court found that the tank had been badly built, and the company was ordered to pay money to the victims' families. The disaster is often said to have helped lead to stricter building rules: today, plans for big structures must be checked by qualified engineers before anything can be built.`,
		tr: `El 15 de enero de 1919, un enorme tanque de metal en el barrio de North End, en Boston, reventó. El tanque se había construido en 1915 para guardar melaza, un jarabe espeso y dulce, y pertenecía a una empresa que fabricaba alcohol industrial. Se habían almacenado en él unos 2,3 millones de galones.

Poco después del mediodía se oyó un fuerte ruido por todo el barrio. Una ola de melaza, de quizá 25 pies de altura, bajó por las calles a unas 35 millas por hora. Algunos edificios se desplazaron de sus cimientos y se dañó un tramo del ferrocarril elevado. Murieron veintiuna personas y unas 150 resultaron heridas.

Policías, bomberos, soldados y marineros acudieron a ayudar, pero el rescate se hizo difícil por la masa pegajosa. Los trabajadores apenas podían caminar y cada paso costaba un gran esfuerzo. Las calles se limpiaron con agua salada, bombeada desde barcos de bomberos del puerto, pero la limpieza duró semanas y el puerto siguió marrón durante meses.

Al principio, la empresa dijo que el tanque había sido dañado por una bomba. Sin embargo, tras un largo juicio, un auditor designado por el tribunal concluyó que el tanque había sido mal construido, y se ordenó a la empresa pagar dinero a las familias de las víctimas. Suele decirse que el desastre contribuyó a que se endurecieran las normas de construcción: hoy, los planos de grandes estructuras deben ser revisados por ingenieros calificados antes de construir nada.`,
		q: `When did the molasses flood happen? | in 1915 | *on January 15, 1919 | in the summer of 1919 || «On January 15, 1919». || ¿Cuándo ocurrió la inundación de melaza?
Where in Boston did it happen? | in the harbor | in a hospital | *in the North End || «in the North End of Boston». || ¿En qué parte de Boston ocurrió?
What was stored in the tank? | *molasses | water | oil || «to store molasses, a thick, sweet syrup». || ¿Qué se guardaba en el tanque?
What did the company that owned the tank make? | sugar candy | *industrial alcohol | metal tanks || «a company that made industrial alcohol». || ¿Qué fabricaba la empresa dueña del tanque?
How much molasses had been stored in it? | about 23 gallons | *about 2.3 million gallons | about 150 gallons || «About 2.3 million gallons had been stored in it.» || ¿Cuánta melaza se había almacenado?
How high was the wave? | about 5 feet | about 250 feet | *perhaps 25 feet || «perhaps 25 feet high». || ¿Qué altura tenía la ola?
Why was the wave so dangerous? | It was very hot. | *It moved very fast. | It came at night. || «rushed down the streets at about 35 miles an hour». || ¿Por qué era tan peligrosa la ola?
How many people were killed? | 150 | *21 | 35 || «Twenty-one people were killed, and about 150 were injured.» || ¿Cuántas personas murieron?
Why was the rescue difficult? | *The molasses was sticky. | It was dark. | The streets were closed. || «Police officers, firefighters, soldiers and sailors came to help, but the rescue was made difficult by the sticky mass.» || ¿Por qué fue difícil el rescate?
How were the streets cleaned? | with soap and brushes | *with salt water from fireboats | with sand || «cleaned with salt water, which was pumped from fireboats». || ¿Cómo se limpiaron las calles?
How long did the cleanup take? | one day | *weeks | years || «the cleanup took weeks». || ¿Cuánto duró la limpieza?
What did the company say at first? | The tank was old. | The tank had been built by someone else. | *A bomb had damaged the tank. || «the company said that the tank had been damaged by a bomb». || ¿Qué dijo la empresa al principio?
Why do you think the company blamed a bomb? | *It wanted to avoid responsibility. | It wanted to help the victims. | It was sure about it. || Con una bomba, la culpa no sería de la empresa: así evitaba pagar. || ¿Por qué crees que la empresa culpó a una bomba?
What did the court's auditor find? | The tank had been attacked. | *The tank had been badly built. | Nobody was responsible. || «an auditor appointed by the court found that the tank had been badly built». || ¿Qué concluyó el auditor del tribunal?
What did the disaster possibly change? | *Building rules became stricter. | Molasses was no longer made. | The North End was closed. || «helped lead to stricter building rules». || ¿Qué pudo cambiar el desastre?`
	}),
	listen('en_b1_2_listen_salon', 'At the hair salon', {
		covers: ['enb12.have-done', 'enb12.passive-tenses'],
		hook: `Carla se hace teñir el pelo antes de la boda de su hermana y, de paso, cuenta todo lo que ya se ha hecho arreglar para la fiesta: el vestido, las uñas y los zapatos.`,
		intro: `Carla vuelve a la peluquería con Ben, su peluquero, antes de la boda de su hermana. Es la conversación perfecta para oír las dos formas de la lección: have / get something done (I'm having it colored, I got my nails done) y la pasiva en varios tiempos (is being mixed, will be kept, were repaired, are towed). Escucha primero para saber qué se hace y cuándo, y luego fíjate en los datos: horas, días, cantidades. Hay dos preguntas que piden leer entre líneas: por qué Ben dice algo y por qué Carla decide mover el carro.`,
		tips: [
			rule(`Quién hace qué`, `En esta conversación casi nadie dice quién hace las cosas: la tinta is being mixed, the dress is being shortened. No importa quién. Apunta la cosa (hair, dress, nails, shoes) y el tiempo (ahora, ayer, la semana pasada) para ordenar los datos.`, [[`My dress is being shortened right now.`, `Me están acortando el vestido ahora mismo.`, `is being shortened`], [`My shoes were repaired last week.`, `Me arreglaron los zapatos la semana pasada.`, `were repaired`]], [`«is being shortened» es una acción…`, `que ocurre ahora`, `que ya terminó / del futuro`, `Is being + participio: en curso.`], { visual: pairs(`cosa`, `cuándo`, [[`hair cut short`, `la última vez`], [`hair colored`, `hoy`], [`dress shortened`, `ahora mismo`], [`nails done`, `ayer`], [`shoes repaired`, `la semana pasada`]], `Qué se hace y cuándo.`) }),
			rule(`Horas, duraciones y plazos`, `En el audio hay muchas horas y duraciones: ten minutes, two hours, forty minutes, at four, by two thirty. By significa «para» o «antes de»: finished by two thirty = terminado a más tardar a las dos y media. At marca una hora exacta.`, [[`We'll be finished by two thirty.`, `Habremos terminado a las dos y media.`, `by two thirty`], [`I have to be at the dress shop at four.`, `Tengo que estar en la tienda de vestidos a las cuatro.`, `at four`]], [`«By two thirty» significa…`, `a más tardar a las 2:30`, `exactamente a las 2:30 / después de las 2:30`, `By = antes o en ese momento.`]),
			rule(`Entre líneas`, `Ben no dice «estaciona en otro sitio» pero avisa: «After an hour, cars are towed. I had mine towed once.» Si algo tarda dos horas y el aviso es de una hora, ¿qué hará Carla? Une los dos datos.`, [[`That's fine for an hour.`, `Eso vale por una hora.`, `fine for an hour`], [`I had mine towed once, so I know.`, `Una vez se me llevaron el mío, así que lo sé.`, `had mine towed`]], [`Dos horas de peluquería y una hora de permiso: Carla…`, `tiene que mover el carro`, `puede dejarlo / debe irse a casa`, `Si no lo mueve, la grúa se lo llevará.`])
		],
		vocab: `a salon = peluquería
to color = teñir
a stylist = peluquero
a wedding = boda
a heel = tacón
a dress = vestido
a nail = uña
to shorten = acortar
a guest = invitado
to tow = remolcar
to hang = colgar
warm = cálido`,
		remember: [`have / get + cosa + participio: I'm having it colored; I got my nails done.`, `By = a más tardar; at = hora exacta.`],
		exam: EXAM_LISTEN,
		speakers: { Ben: 'male', Carla: 'female' },
		passageTitle: 'At the hair salon',
		text: `Ben: Welcome back, Carla! Last time you had your hair cut short. What are we doing today?
Carla: Today I'm having it colored. My sister is getting married on Saturday, and I want something warmer.
Ben: Nice. Do you have a photo?
Carla: Yes, here. My neighbor had her hair done like this last month.
Ben: Beautiful. The color is being mixed in the back room. It will be ready in ten minutes. Your coat can be hung over there, and your bag will be kept at the desk.
Carla: Thanks. How long will it take?
Ben: About two hours. First your hair will be washed, then the color is put on, and after that it has to be left for forty minutes.
Carla: Two hours! I have to be at the dress shop at four. My dress is being shortened right now, and I need to pick it up.
Ben: No problem. We'll be finished by two thirty. Anything else being done for the wedding?
Carla: I got my nails done yesterday, and my shoes were repaired last week. A heel had broken. And I've been told that a hundred guests have been invited.
Ben: A hundred! Then your hair has to be perfect. Would you like some coffee while you wait?
Carla: Yes, please. By the way, where should I park? I left my car right in front of the door.
Ben: That's fine for an hour. After that, cars are towed. I had mine towed once, so I know.
Carla: Then I'll move it right now.`,
		tr: `Ben: ¡Bienvenida de nuevo, Carla! La última vez te cortaste el pelo muy corto. ¿Qué hacemos hoy?
Carla: Hoy me van a teñir el pelo. Mi hermana se casa el sábado y quiero algo más cálido.
Ben: Qué bien. ¿Tienes una foto?
Carla: Sí, mira. Mi vecina se peinó así el mes pasado.
Ben: Precioso. El tinte se está mezclando en el cuarto de atrás. Estará listo en diez minutos. Tu abrigo se puede colgar ahí y tu bolsa se guardará en el mostrador.
Carla: Gracias. ¿Cuánto va a tardar?
Ben: Unas dos horas. Primero te lavarán el pelo, después te pondrán el tinte y luego hay que dejarlo cuarenta minutos.
Carla: ¡Dos horas! Tengo que estar en la tienda de vestidos a las cuatro. Me están acortando el vestido ahora mismo y tengo que recogerlo.
Ben: Sin problema. Habremos terminado a las dos y media. ¿Te están haciendo algo más para la boda?
Carla: Ayer me hice las uñas y la semana pasada me arreglaron los zapatos. Se había roto un tacón. Y me han dicho que han invitado a cien personas.
Ben: ¡Cien! Entonces tu pelo tiene que quedar perfecto. ¿Quieres un café mientras esperas?
Carla: Sí, por favor. Por cierto, ¿dónde debería estacionar? Dejé el carro justo delante de la puerta.
Ben: Ahí está bien durante una hora. Después se llevan los carros con grúa. A mí una vez me llevaron el mío, así que lo sé.
Carla: Entonces lo muevo ahora mismo.`,
		q: `What did Carla have done the last time? | *She had her hair cut short. | She had her hair colored. | She had her nails done. || «Last time you had your hair cut short.» || ¿Qué se hizo Carla la última vez?
Why is Carla having her hair colored? | She is tired of her hair. | *Her sister is getting married on Saturday. | She has a new job. || «My sister is getting married on Saturday.» || ¿Por qué se tiñe el pelo Carla?
Where is the color being mixed? | at the desk | in the car | *in the back room || «The color is being mixed in the back room.» || ¿Dónde se está mezclando el tinte?
Where will Carla's bag be kept? | *at the desk | in the back room | in her car || «your bag will be kept at the desk». || ¿Dónde se guardará la bolsa de Carla?
How long will the treatment take? | about forty minutes | *about two hours | about ten minutes || «About two hours.» || ¿Cuánto durará el tratamiento?
How long must the color be left on? | ten minutes | two hours | *forty minutes || «it has to be left for forty minutes». || ¿Cuánto tiempo hay que dejar el tinte?
Why does Carla worry about time? | She has a flight. | *She has to be at the dress shop at four. | The salon closes soon. || «I have to be at the dress shop at four.» || ¿Por qué le preocupa la hora a Carla?
What is being done to her dress? | It is being washed. | It is being made. | *It is being shortened. || «My dress is being shortened right now.» || ¿Qué le están haciendo al vestido de Carla?
When will they be finished? | *by two thirty | by four | by noon || «We'll be finished by two thirty.» || ¿Cuándo habrán terminado?
What did Carla have done yesterday? | her shoes | her dress | *her nails || «I got my nails done yesterday.» || ¿Qué se hizo Carla ayer?
Why were her shoes repaired? | The color was wrong. | They were dirty. | *A heel had broken. || «A heel had broken.» || ¿Por qué se arreglaron los zapatos?
How many guests have been invited? | about ten | about fifty | *a hundred || «a hundred guests have been invited». || ¿Cuántos invitados hay?
What does Ben mean by «your hair has to be perfect»? | *Many people will see her at the wedding. | He thinks her hair is bad. | The color is very expensive. || Con cien invitados, mucha gente la verá. || ¿Qué quiere decir Ben con «tu pelo tiene que quedar perfecto»?
What happens to cars left there for more than an hour? | They are washed. | *They are towed. | They are moved by the salon. || «After that, cars are towed.» || ¿Qué ocurre con los carros que se dejan más de una hora?
Why does Carla say she will move her car? | The salon asked her to. | She wants to leave. | *Her hair will take two hours, and the car can stay only one. || Dos horas de peluquería y una de permiso: debe moverlo para que no se lo lleven. || ¿Por qué dice Carla que moverá el carro?`
	}),
	fill('en_b1_2_third_conditional', 'Third conditional', {
		covers: ['enb12.third-conditional'],
		hook: `«Si hubiera sabido, habría llamado»: el inglés lo traduce casi palabra por palabra, con if + had + participio y would have + participio.`,
		intro: `El third conditional habla de algo que no pasó en el pasado y de lo que habría pasado. Aquí el español te ayuda: «si hubiera sabido» es if I had known y «habría llamado» es I would have called. La forma es if + past perfect (had + participio), would have + participio. Se puede cambiar would por could o might: «habría podido» (could have), «quizá habría» (might have). El error clásico de un hispanohablante es poner would también en la parte del if: «If I would have known» está mal; después de if va had.`,
		tips: [
			rule(`If + had + participio, would have + participio`, `La parte del if lleva had + participio (if I had known); la otra, would have + participio (I would have called). Las dos hablan del pasado y de algo que no ocurrió. Negativas: if I hadn't known, I wouldn't have called. Contraídas: If I'd known, I'd have called.`, [[`If I had known, I would have called you.`, `Si hubiera sabido, te habría llamado.`, `had known,would have called`], [`If it hadn't rained, we would have gone to the beach.`, `Si no hubiera llovido, habríamos ido a la playa.`, `hadn't rained,would have gone`]], [`«Si hubiera estudiado, habría aprobado»: If she ____ studied, she would have passed.`, `had`, `would have / has`, `La parte del if lleva had + participio.`], { trap: `«If I would have known» está mal: después de if va had known. Would solo va en la otra parte: I would have called.`, visual: pairs(`español`, `inglés`, [[`si hubiera sabido`, `if I had known`], [`habría llamado`, `I would have called`], [`si no hubiera llovido`, `if it hadn't rained`], [`no habríamos perdido`, `we wouldn't have lost`]], `El español y el inglés usan el mismo molde.`) }),
			rule(`Would, could o might`, `Would have = seguro que habría pasado. Could have = habría podido, tenía la posibilidad. Might have = quizá habría pasado. If we had left earlier, we could have caught the train. If she had trained, she might have won.`, [[`If we had left earlier, we could have caught the train.`, `Si hubiéramos salido antes, habríamos podido tomar el tren.`, `could have caught`], [`She might have won if she hadn't fallen.`, `Quizá habría ganado si no se hubiera caído.`, `might have won`]], [`«Quizá habría ganado»: She ____ won.`, `might have`, `might / had`, `Might have + participio = quizá habría.`]),
			rule(`Preguntas y el orden`, `Pregunta: What would you have done if you had lost your passport? Respuesta corta: I would have called the embassy. El if puede ir al principio o al final; con if delante, hay coma: If I had known, I would have called. / I would have called if I had known.`, [[`What would you have done if you had missed the flight?`, `¿Qué habrías hecho si hubieras perdido el vuelo?`, `would you have done`], [`I would have called if I had known.`, `Habría llamado si lo hubiera sabido.`, `would have called if I had known`]], [`«¿Qué habrías hecho?»: What ____ you have done?`, `would`, `did / had`, `Pregunta: would + sujeto + have + participio.`]),
			rule(`Third o second conditional`, `El second conditional habla del presente o del futuro irreal: If I had time, I would help (ahora). El third conditional, del pasado irreal: If I had had time, I would have helped (entonces). Mira la hora: ¿ahora o antes?`, [[`If I had money, I would buy a car.`, `Si tuviera dinero, compraría un carro.`, `had money,would buy`], [`If I had had money, I would have bought a car.`, `Si hubiera tenido dinero, habría comprado un carro.`, `had had,would have bought`]], [`Algo que no pasó ayer pide…`, `third conditional`, `second conditional / zero`, `Pasado irreal: if + had + participio.`])
		],
		recall: [`If I had more time, I would learn Italian. (B1.1: segundo condicional, hoy)`, `If I had had more time, I would have learned Italian. (hoy: pasado)`],
		remember: [`if + had + participio, would / could / might have + participio.`, `Nunca would en la parte del if: «If I would have known» está mal.`],
		vocab: `a flight = vuelo
traffic = tráfico
an exam = examen
a reservation = reserva
a ride = aventón (que te lleven en carro)
to get lost = perderse
to catch = alcanzar, tomar
to miss = perder (un tren)
sold out = agotado
an embassy = embajada
a map = mapa
injured = lesionado`,
		table: { columns: [`parte del if`, `parte principal`], rows: [[`If I had known,`, `I would have called.`], [`If it hadn't rained,`, `we would have gone.`], [`If we had left earlier,`, `we could have caught it.`], [`If she hadn't fallen,`, `she might have won.`]] },
		context: [`Last Saturday, we missed our train by two minutes. If we had left the house earlier, we would have caught it. If I hadn't stopped for coffee, we might have made it, too. Next time, I'll set the alarm.`, `El sábado pasado perdimos el tren por dos minutos. Si hubiéramos salido de casa antes, lo habríamos tomado. Si yo no hubiera parado a tomar un café, quizá lo habríamos alcanzado. La próxima vez pondré la alarma.`],
		mistakes: [[`If I would have known, I would have called.`, `If I had known, I would have called.`, `En la parte del if va had + participio, no would have.`], [`If I had known, I would called you.`, `If I had known, I would have called you.`, `Falta have: would have + participio.`]],
		s: `If I ____ about the traffic, I would have left earlier. | had known | knew, would have known, have known | Si hubiera sabido del tráfico, habría salido antes. | La parte del if lleva had + participio: had known.
If she had studied harder, she ____ the exam. | would have passed | would pass, had passed, will have passed | Si hubiera estudiado más, habría aprobado el examen. | La otra parte lleva would have + participio.
We wouldn't have missed the bus if we ____ earlier. | had left | left, would have left, have left | No habríamos perdido el autobús si hubiéramos salido antes. | Después de if va had + participio.
If the road hadn't been closed, we ____ to the lake. | would have driven | would drive, had driven, will drive | Si no hubieran cerrado la carretera, habríamos ido en carro hasta el lago. | Pasado irreal: would have + participio.
If you had called me, I ____ you a ride. | would have given | had given, would give, gave | Si me hubieras llamado, te habría llevado en mi carro. | Would have + participio.
Maybe the team ____ the game if its best player hadn't been injured. | might have won / could have won | might win, had won, might be won | Quizá el equipo habría ganado el partido si su mejor jugador no se hubiera lesionado. | Might have + participio = quizá habría.
If he ____ the map, he wouldn't have gotten lost. | had brought | brought, would have brought, has brought | Si hubiera traído el mapa, no se habría perdido. | Después de if va had + participio.
If we had made a reservation, we ____ a table. | could have had | can have, had had, could has | Si hubiéramos hecho una reserva, habríamos podido tener mesa. | Could have + participio = habríamos podido.
What ____ you have done if you had missed the last bus? | would | will, did, had | ¿Qué habrías hecho si hubieras perdido el último autobús? | Pregunta: would + sujeto + have + participio.
If I hadn't eaten so much, I ____ sick. | wouldn't have felt | wouldn't feel, hadn't felt, won't have felt | Si no hubiera comido tanto, no me habría sentido mal. | Negativa: wouldn't have + participio.
Tom wouldn't have driven two hours if he ____ the email about the cancellation. | had read | read, would have read, has read | Tom no habría manejado dos horas si hubiera leído el correo sobre la cancelación. | Después de if va had + participio.
If the taxi had come on time, we ____ the first train. | could have caught | can catch, had caught, could catch | Si el taxi hubiera llegado a tiempo, habríamos podido tomar el primer tren. | Could have + participio = habríamos podido.
If she hadn't lost her phone, she ____ me. | would have called | will call, had called, would call | Si no hubiera perdido el celular, me habría llamado. | Would have + participio.
If I had known you were sick, I ____ you some soup. | would have brought | had brought, would bring, will bring | Si hubiera sabido que estabas enfermo, te habría traído sopa. | Would have + participio.
If the store had been open, I ____ the bread. | would have bought | had bought, would buy, bought | Si la tienda hubiera estado abierta, habría comprado el pan. | Would have + participio.
If I ____ more careful, I wouldn't have broken the glass. | had been | was, would have been, were | Si hubiera tenido más cuidado, no habría roto el vaso. | Después de if va had + participio: had been.
Where would you have gone if you ____ more money? | had had | have, would have had, had | ¿Adónde habrías ido si hubieras tenido más dinero? | Had + participio de have: had had.
I wouldn't have met Ana if I ____ to that party. | hadn't gone | didn't go, wouldn't go, haven't gone | No habría conocido a Ana si no hubiera ido a esa fiesta. | Negativa del if: hadn't + participio.
If you ____ me earlier, I could have helped you. | had told | told, would tell, have told | Si me lo hubieras dicho antes, habría podido ayudarte. | Después de if va had + participio.
If the movie had started on time, we ____ home before midnight. | would have been | would be, had been, will have been | Si la película hubiera empezado a la hora, habríamos estado en casa antes de medianoche. | Would have + participio: would have been.`
	}),
	fill('en_b1_2_regrets', 'Regrets: wish, if only, should have', {
		covers: ['enb12.regrets'],
		hook: `«Ojalá hubiera estudiado» y «no debería haber comido tanto»: los arrepentimientos del pasado llevan had + participio o should have + participio.`,
		intro: `En B1.1 aprendiste I wish I had more time: un deseo sobre el presente, con el verbo en pasado. Para el pasado se da un paso más atrás: I wish I had studied («ojalá hubiera estudiado»), con had + participio. If only dice lo mismo con más fuerza: If only I had called! Y para decir que algo estuvo mal o fue un error se usa should have + participio («debería haber») y shouldn't have («no debería haber»). El español usa el pluscuamperfecto del subjuntivo y el condicional compuesto; el inglés usa had + participio y should have + participio.`,
		tips: [
			rule(`I wish I had + participio`, `Para lamentar algo que pasó (o no pasó) usa wish + had + participio: I wish I had studied. I wish I hadn't said that. Es un lamento: no puedes cambiar lo que pasó. No se usa would: «I wish I would have studied» está mal.`, [[`I wish I had studied harder.`, `Ojalá hubiera estudiado más.`, `wish I had studied`], [`She wishes she hadn't spent so much money.`, `Ojalá no hubiera gastado tanto dinero.`, `hadn't spent`]], [`«Ojalá hubiera llamado»: I wish I ____ called.`, `had`, `would have / have`, `Wish + had + participio.`], { trap: `«I wish I would have studied» está mal: después de wish va had + participio, no would have.`, visual: pairs(`quieres decir`, `frase`, [[`ahora: ojalá tuviera tiempo`, `I wish I had more time.`], [`pasado: ojalá hubiera tenido tiempo`, `I wish I had had more time.`], [`ahora: ojalá no lloviera`, `I wish it weren't raining.`], [`pasado: ojalá no hubiera llovido`, `I wish it hadn't rained.`]], `Un paso atrás en el tiempo: del presente al pasado.`) }),
			rule(`If only`, `If only es más fuerte que I wish y tiene la misma forma: If only I had called! (¡ojalá hubiera llamado!), If only we hadn't left so late. Se dice con tono de pena. Suele ser una exclamación sola, sin segunda frase.`, [[`If only I had called her!`, `¡Ojalá la hubiera llamado!`, `If only I had called`], [`If only we hadn't left so late.`, `Ojalá no hubiéramos salido tan tarde.`, `If only we hadn't left`]], [`«¡Ojalá hubiera esperado!»: If only I ____ waited!`, `had`, `would / have`, `If only + had + participio.`]),
			rule(`Should have / shouldn't have`, `Should have + participio dice que lo correcto era hacer algo y no se hizo: You should have called (tenías que haber llamado). Shouldn't have + participio, que se hizo algo mal: I shouldn't have eaten so much. Es un consejo que llega tarde.`, [[`You should have called us.`, `Deberías haber llamado.`, `should have called`], [`He shouldn't have driven so fast.`, `No debería haber manejado tan rápido.`, `shouldn't have driven`]], [`«No debería haber dicho eso»: I ____ said that.`, `shouldn't have`, `shouldn't / mustn't have`, `Shouldn't have + participio.`]),
			rule(`Presente o pasado`, `Wish + pasado = presente (I wish I had a car: no lo tengo ahora). Wish + had + participio = pasado (I wish I had bought it: no lo compré). Se distingue por el contexto: un hecho de ahora o un hecho que ya pasó.`, [[`I wish I had a bigger kitchen.`, `Ojalá tuviera una cocina más grande.`, `wish I had a`], [`I wish I had bought it.`, `Ojalá lo hubiera comprado.`, `wish I had bought`]], [`Algo que pasó ayer: I wish I ____ it.`, `had known`, `knew / would know`, `Un hecho pasado pide had + participio.`])
		],
		recall: [`I wish I had more time. I wish it weren't raining. (B1.1: presente)`, `I wish I had studied. If only I hadn't said that. I should have called. (hoy: pasado)`],
		remember: [`wish / if only + had + participio = lamentar el pasado.`, `should have / shouldn't have + participio: debería haber / no debería haber.`],
		vocab: `a regret = arrepentimiento
to regret = lamentar
rent = alquiler
a fine = multa
a review = reseña
a ticket = multa (de tránsito)
a diet = dieta
to waste = desperdiciar
soaked = empapado
to spend = gastar
careful = cuidadoso
on time = a tiempo`,
		table: { columns: [`quieres decir`, `inglés`], rows: [[`ojalá hubiera ahorrado más`, `I wish I had saved more.`], [`ojalá no hubiera esperado tanto`, `I wish I hadn't waited so long.`], [`debería haber llamado`, `I should have called.`], [`no debería haber dicho que sí`, `I shouldn't have said yes.`]] },
		context: [`I bought a used car last year without checking it. Now it breaks down every month. I wish I had asked a mechanic first. I shouldn't have trusted the seller. If only I had waited a few weeks!`, `Compré un carro usado el año pasado sin revisarlo. Ahora se descompone cada mes. Ojalá hubiera preguntado antes a un mecánico. No debería haber confiado en el vendedor. ¡Si al menos hubiera esperado unas semanas!`],
		mistakes: [[`I wish I would have studied.`, `I wish I had studied.`, `Wish + had + participio; no would have.`], [`You should called me.`, `You should have called me.`, `Falta have: should have + participio.`]],
		s: `I failed the driving test. I wish I ____ more lessons. | had taken | took, would take, have taken | Reprobé el examen de manejo. Ojalá hubiera tomado más clases. | Lamento del pasado: wish + had + participio.
It's too late now. If only I ____ you the truth! | had told | told, would tell, have told | Ya es tarde. ¡Ojalá te hubiera dicho la verdad! | If only + had + participio.
You look tired. You ____ stayed up so late. | shouldn't have | shouldn't, shouldn't had, hadn't | Te ves cansado. No deberías haberte quedado despierto tan tarde. | Shouldn't have + participio.
The food was awful. We ____ a different restaurant. | should have chosen | should choose, should had chosen, shouldn't have chosen | La comida estuvo horrible. Deberíamos haber elegido otro restaurante. | Should have + participio.
I wish I ____ the rent earlier. Now I have to pay a fine. | had paid | paid, would pay, have paid | Ojalá hubiera pagado el alquiler antes. Ahora tengo que pagar una multa. | Wish + had + participio.
She wishes she ____ that expensive jacket. Now she can't pay her rent. | hadn't bought | didn't buy, wouldn't buy, hasn't bought | Ojalá no hubiera comprado esa chaqueta tan cara. Ahora no puede pagar la renta. | Un hecho pasado: wish + hadn't + participio.
We're lost! If only we ____ for directions at the gas station. | had asked | asked, would ask, have asked | ¡Estamos perdidos! Ojalá hubiéramos preguntado el camino en la gasolinera. | If only + had + participio.
You ____ told me earlier. Now it's too late. | should have | should, would have, must | Deberías habérmelo dicho antes. Ahora es tarde. | Should have + participio.
I wish I ____ more careful with money in my twenties. | had been | was, would be, have been | Ojalá hubiera tenido más cuidado con el dinero a los veinte años. | Wish + had + participio.
He ____ answered the phone while driving. Now he has a ticket. | shouldn't have | shouldn't, shouldn't had, wouldn't | No debería haber contestado el teléfono mientras manejaba. Ahora tiene una multa. | Shouldn't have + participio.
It's Monday again. I wish I ____ a day off today. | had | had had, would have, have | Otra vez lunes. Ojalá tuviera el día libre hoy. | Right now: wish + pasado (presente).
We bought a small house. I wish we ____ a bigger one. | had bought | bought, would buy, have bought | Compramos una casa pequeña. Ojalá hubiéramos comprado una más grande. | Un hecho pasado: wish + had + participio.
My boss was angry. I wish I ____ the report on time. | had sent | sent, would send, have sent | Mi jefe estaba enojado. Ojalá hubiera mandado el informe a tiempo. | Wish + had + participio.
If only I ____ that cake! My diet is ruined. | hadn't eaten | didn't eat, wouldn't eat, haven't eaten | ¡Ojalá no me hubiera comido ese pastel! Mi dieta está arruinada. | If only + hadn't + participio.
You ____ warned me. I wasn't ready. | should have | should, would, could be | Deberías haberme avisado. No estaba listo. | Should have + participio.
Do you think I ____ accepted the offer? | should have | should, must, shall | ¿Crees que debería haber aceptado la oferta? | Should have + participio en una pregunta.
It was a great show. You ____ been there! | should have | should, must, would | Fue un gran espectáculo. ¡Deberías haber estado allí! | Should have + participio.
I wish I ____ my umbrella this morning. I'm soaked. | had taken | took, would take, have taken | Ojalá hubiera llevado el paraguas esta mañana. Estoy empapado. | Wish + had + participio.
He wishes he ____ his old job. The new one is boring. | hadn't left | didn't leave, wouldn't leave, hasn't left | Ojalá no hubiera dejado su antiguo trabajo. El nuevo es aburrido. | Wish + hadn't + participio.
We shouldn't have ____ so much food. Half of it went to waste. | bought | buy, buying, to buy | No deberíamos haber comprado tanta comida. La mitad se desperdició. | Después de shouldn't have va el participio: bought.`
	}),
	listen('en_b1_2_listen_missed_flight', 'The flight Sam missed', {
		covers: ['enb12.third-conditional', 'enb12.regrets'],
		hook: `Sam perdió un vuelo por cinco minutos. Cuando lo cuenta, todo son «si hubiera…» y «ojalá hubiera…». Pero al final, perder el vuelo le dio una sorpresa.`,
		intro: `Sam vuelve de un viaje agotado y le cuenta a su amiga Nora cómo perdió el vuelo y qué pasó después. Vas a oír la lección entera: el third conditional (If I had left at six, I would have made it), los arrepentimientos (I wish I had…) y los consejos tardíos (You should have checked). Escucha primero la historia: qué salió mal y qué pasó al final. Luego busca los datos: horas, cantidades, personas. Dos o tres preguntas piden entender lo que Sam piensa sin decirlo del todo.`,
		tips: [
			rule(`Dos hechos en cada frase`, `Cada frase con if + had + participio cuenta dos cosas: lo que pasó de verdad (I didn't leave at six) y lo que se imagina (I would have made it). Cuando oigas «If I had… I would have…», piensa en lo contrario: lo real es la negación.`, [[`If I had left at six, I would have made it.`, `Si hubiera salido a las seis, lo habría logrado.`, `had left,would have made`], [`If I hadn't missed the flight, I wouldn't have seen her.`, `Si no hubiera perdido el vuelo, no la habría visto.`, `hadn't missed,wouldn't have seen`]], [`«If I hadn't missed the flight» significa que…`, `perdió el vuelo`, `no perdió el vuelo / tomó el vuelo`, `Hadn't + participio: lo contrario es lo real.`], { visual: pairs(`lo que pasó`, `lo que se imagina`, [[`Sam left late.`, `If he had left at six, he would have made it.`], [`He didn't set the alarm.`, `If he had set it, he would have woken up.`], [`He missed the flight.`, `If he hadn't, he wouldn't have met Mrs. Hall.`]], `Lo real y lo imaginado, en cada if.`) }),
			rule(`Consejos y lamentos`, `Cuando Nora dice «You should have checked it», critica algo que ya pasó. Cuando Sam dice «I wish I had slept more», lamenta algo suyo. Escucha el sujeto: you should have = consejo tardío; I wish I had = lamento personal.`, [[`You should have checked it the night before.`, `Deberías haberlo comprobado la noche anterior.`, `should have checked`], [`I wish I had slept more.`, `Ojalá hubiera dormido más.`, `wish I had slept`]], [`«You should have checked» es…`, `un consejo que llega tarde`, `un plan futuro / una promesa`, `Should have = lo correcto que no se hizo.`]),
			rule(`Entre líneas`, `Sam dice «I shouldn't have complained, though». Es un cambio: primero se queja del retraso, y luego ve que gracias a él ocurrió algo bueno. Cuando alguien dice «though» o «still», fíjate: ahí cambia de opinión.`, [[`I shouldn't have complained, though.`, `Pero no debería haberme quejado.`, `shouldn't have complained`], [`Still, I wish I had slept more.`, `Aun así, ojalá hubiera dormido más.`, `Still`]], [`«I shouldn't have complained, though» muestra que Sam…`, `cambió de opinión`, `sigue enojado / no tiene nada que contar`, `Though indica un contraste: algo bueno pasó.`])
		],
		vocab: `a flight = vuelo
to miss = perder
an alarm = alarma
traffic = tráfico
an accident = accidente
a highway = autopista
a bookstore = librería
a designer = diseñador
to complain = quejarse
to arrive on time = llegar a tiempo
exhausted = agotado
the night before = la noche anterior`,
		remember: [`If + had + participio, would have + participio: lo real es lo contrario.`, `You should have = consejo tardío; I wish I had = lamento propio.`],
		exam: EXAM_LISTEN,
		speakers: { Nora: 'female', Sam: 'male' },
		passageTitle: 'The flight Sam missed',
		text: `Nora: You look so tired! What happened to you in Denver?
Sam: Don't ask. I missed my flight by five minutes.
Nora: Five minutes! What went wrong?
Sam: A lot. If I had left the house at six, I would have made it. But I woke up late because I hadn't set the alarm on my phone.
Nora: Oh no. You should have checked it the night before, Sam.
Sam: I know. I wish I had! And then there was traffic on the highway. If there hadn't been an accident, I could still have arrived on time.
Nora: So what did you do?
Sam: The next flight was at four in the afternoon, so I had to wait nine hours at the airport. I shouldn't have complained, though, because something good happened.
Nora: Really?
Sam: In a bookstore, I met my old boss, Mrs. Hall. If I hadn't missed the flight, I wouldn't have seen her. She told me her company needs a designer.
Nora: Are you serious?
Sam: Yes. She asked me to send her my work. If I had arrived on time, I would never have heard about the job.
Nora: So, if you had been on time, you would have missed the best news.
Sam: Exactly. Still, I wish I had slept more on the plane. I'm exhausted, but I'm also very happy.`,
		tr: `Nora: ¡Qué cansado te ves! ¿Qué te pasó en Denver?
Sam: Ni me preguntes. Perdí mi vuelo por cinco minutos.
Nora: ¡Cinco minutos! ¿Qué salió mal?
Sam: Muchas cosas. Si hubiera salido de casa a las seis, lo habría logrado. Pero me desperté tarde porque no había puesto la alarma del celular.
Nora: Ay, no. Deberías haberla revisado la noche anterior, Sam.
Sam: Lo sé. ¡Ojalá lo hubiera hecho! Y luego había tráfico en la autopista. Si no hubiera habido un accidente, todavía habría podido llegar a tiempo.
Nora: ¿Y qué hiciste?
Sam: El siguiente vuelo era a las cuatro de la tarde, así que tuve que esperar nueve horas en el aeropuerto. Pero no debería haberme quejado, porque pasó algo bueno.
Nora: ¿De verdad?
Sam: En una librería me encontré con mi antigua jefa, la señora Hall. Si no hubiera perdido el vuelo, no la habría visto. Me dijo que su empresa necesita un diseñador.
Nora: ¿En serio?
Sam: Sí. Me pidió que le mandara mi trabajo. Si hubiera llegado a tiempo, nunca me habría enterado del empleo.
Nora: O sea, si hubieras llegado a tiempo, te habrías perdido la mejor noticia.
Sam: Exacto. Aun así, ojalá hubiera dormido más en el avión. Estoy agotado, pero también muy contento.`,
		q: `How late was Sam for his flight? | *five minutes | one hour | nine hours || «I missed my flight by five minutes.» || ¿Cuánto se retrasó Sam para su vuelo?
What time should Sam have left the house? | at four | at five | *at six || «If I had left the house at six, I would have made it.» || ¿A qué hora debería haber salido Sam de casa?
Why did Sam wake up late? | His phone was broken. | *He hadn't set the alarm. | He went to bed too early. || «I woke up late because I hadn't set the alarm.» || ¿Por qué se despertó tarde Sam?
What does Nora say Sam should have done? | left the night before | taken a taxi | *checked his alarm the night before || «You should have checked it the night before.» || ¿Qué dice Nora que debería haber hecho Sam?
What else made Sam late? | *traffic from an accident | a closed airport | a lost passport || «there was traffic on the highway… an accident». || ¿Qué más retrasó a Sam?
When was the next flight? | at noon | *at four in the afternoon | the next day || «The next flight was at four in the afternoon.» || ¿Cuándo salía el siguiente vuelo?
How long did Sam wait at the airport? | three hours | *nine hours | two days || «I had to wait nine hours at the airport.» || ¿Cuánto esperó Sam en el aeropuerto?
Where did Sam meet Mrs. Hall? | on the plane | at a restaurant | *in a bookstore || «In a bookstore, I met my old boss, Mrs. Hall.» || ¿Dónde se encontró Sam con la señora Hall?
Who is Mrs. Hall? | a friend of Nora | *Sam's old boss | a flight attendant || «my old boss, Mrs. Hall». || ¿Quién es la señora Hall?
What did Mrs. Hall tell Sam? | *that her company needs a designer | that she was moving | that his flight was canceled || «She told me her company needs a designer.» || ¿Qué le dijo la señora Hall a Sam?
What did she ask Sam to do? | to call the airline | to wait for her | *to send her his work || «She asked me to send her my work.» || ¿Qué le pidió a Sam?
Why does Sam say «I shouldn't have complained»? | *The delay led to something good. | He lost his bag. | Nora was angry. || Perder el vuelo le dio la oportunidad de un trabajo: no debía quejarse. || ¿Por qué dice Sam «no debería haberme quejado»?
What does Nora mean by «you would have missed the best news»? | He would have lost the job. | *Arriving on time would have meant not meeting Mrs. Hall. | The news was bad. || Si hubiera llegado a tiempo, no habría estado en la librería y no sabría del empleo. || ¿Qué quiere decir Nora con «te habrías perdido la mejor noticia»?
What does Sam still regret? | not calling Mrs. Hall | not taking a taxi | *not sleeping more on the plane || «I wish I had slept more on the plane.» || ¿De qué se sigue arrepintiendo Sam?
How does Sam feel at the end? | angry and sad | worried about the job | *tired, but happy about the news || Está agotado, pero la noticia es buena. || ¿Cómo se siente Sam al final?`
	}),
	fill('en_b1_2_past_deduction', 'Deduction about the past', {
		covers: ['enb12.past-deduction'],
		hook: `«Debe de haber llovido», «puede haber sido un error», «no puede haber salido»: para adivinar el pasado, el inglés pone have + participio detrás de must, might y can't.`,
		intro: `En B1.1 aprendiste a deducir el presente: it must be late, she can't be a doctor. Para deducir el pasado se añade have + participio: it must have been late, she can't have been a doctor. Es lo que dices cuando no viste lo que pasó pero tienes pistas. Tres grados: must have (casi seguro), might / could have (quizá) y can't have (imposible). En español, «debe de haber ido» = must have gone y «no puede haber ido» = can't have gone. El error típico es olvidar have: «She must gone».`,
		tips: [
			rule(`Must have + participio`, `Must have + participio = estoy casi seguro de que pasó, por las pistas que veo. The streets are wet, so it must have rained. He's smiling: he must have passed the test. La pista va en la frase.`, [[`The streets are wet. It must have rained.`, `Las calles están mojadas. Debe de haber llovido.`, `must have rained`], [`He's smiling. He must have passed.`, `Está sonriendo. Debe de haber aprobado.`, `must have passed`]], [`«Debe de haber salido»: He ____ left.`, `must have`, `must / should have`, `Casi seguro: must have + participio.`], { trap: `«She must gone» y «She must went» están mal: después de must va have + participio (must have gone).`, visual: { kind: `scale`, low: `imposible`, high: `seguro`, caption: `¿Cuán seguro estás de lo que pasó?`, points: [{ at: 8, de: `can\'t have been him`, en: `imposible` }, { at: 50, de: `might have been him`, en: `quizá` }, { at: 92, de: `must have been him`, en: `casi seguro` }] } }),
			rule(`Might have, could have y may have`, `Might have, could have y may have = quizá pasó, no estoy seguro: She might have forgotten. He could have taken the bus. Las tres son iguales; might y could son las más comunes en conversación.`, [[`She might have forgotten the meeting.`, `Quizá olvidó la reunión.`, `might have forgotten`], [`He could have taken the wrong bus.`, `Puede que haya tomado el autobús equivocado.`, `could have taken`]], [`«Quizá lo perdió»: He ____ lost it.`, `might have`, `must / can't have`, `Quizá: might have + participio.`]),
			rule(`Can't have: imposible`, `Can't have + participio = estoy seguro de que no pasó: They can't have heard the news (si lo hubieran oído, no habrían reaccionado así). En inglés americano también se dice couldn't have (She couldn't have known) y también must not have, sin contraer (She must not have heard), que es muy normal en inglés americano.`, [[`They can't have heard the news.`, `No pueden haberse enterado de la noticia.`, `can't have heard`], [`She couldn't have known.`, `No puede haberlo sabido.`, `couldn't have known`]], [`«No puede haber sido él»: It ____ been him.`, `can't have`, `must have / might have`, `Imposible: can't have + participio.`]),
			rule(`Pasado continuo: been -ing`, `Para algo que estaba en marcha, se añade been + -ing: They must have been working all night. She might have been sleeping. En una conversación se dice rápido: «must've been», «might've been».`, [[`The lights were on. They must have been working late.`, `Las luces estaban encendidas. Debían de haber estado trabajando hasta tarde.`, `must have been working`], [`He didn't answer. He might have been sleeping.`, `No contestó. Quizá estaba durmiendo.`, `might have been sleeping`]], [`«Debía de estar durmiendo»: He must have been ____.`, `sleeping`, `slept / sleep`, `Must have been + -ing: acción en marcha.`])
		],
		recall: [`It must be late. She can't be a doctor. (B1.1: ahora)`, `It must have been late. She can't have been a doctor. (hoy: antes)`],
		remember: [`must have = casi seguro; might / could have = quizá; can't have = imposible.`, `Siempre have + participio (must have gone), no «must gone».`],
		vocab: `a clue = pista
a thief = ladrón
a wallet = cartera
a mistake = error
a joke = broma
to forget = olvidar
mud = barro
to break into = entrar a la fuerza
a package = paquete
tracking = seguimiento
to lock = cerrar con llave
surprised = sorprendido`,
		table: { columns: [`seguridad`, `forma`, `ejemplo`], rows: [[`casi seguro`, `must have + participio`, `He must have left.`], [`quizá`, `might / could have + participio`, `He might have left.`], [`imposible`, `can't / couldn't have + participio`, `He can't have left.`], [`en marcha`, `must have been + -ing`, `He must have been working.`]] },
		context: [`When I got home, the lights were on and the back door was open. Someone must have been inside. The TV was still there, so it can't have been a thief. My brother might have stopped by, or maybe it was the neighbor.`, `Cuando llegué a casa, las luces estaban encendidas y la puerta trasera estaba abierta. Alguien debía de haber estado dentro. La tele seguía allí, así que no puede haber sido un ladrón. Quizá mi hermano pasó por casa, o tal vez fue el vecino.`],
		mistakes: [[`She must gone to the bank.`, `She must have gone to the bank.`, `Falta have: must have + participio.`], [`He can't have saw it.`, `He can't have seen it.`, `Después de have va el participio: seen, no saw.`]],
		s: `There's snow on the cars, so it ____ during the night. | must have snowed | must snow, can't have snowed, must had snowed | Hay nieve sobre los carros, así que debe de haber nevado durante la noche. | Casi seguro por una pista: must have + participio.
The door was locked from the inside, so the thief ____ through it. | can't have come / couldn't have come | must have come, must come, can't came | La puerta estaba cerrada por dentro, así que el ladrón no puede haber entrado por ahí. | Imposible: can't have + participio.
Ana didn't answer her phone. She ____ asleep, or maybe she was in the shower. | might have been / could have been / may have been | must have been, can't have been, might be | Ana no contestó el teléfono. Quizá estaba dormida, o en la ducha. | Quizá: might have + participio.
He's wearing a brand-new, very expensive watch. He ____ a lot of money on it. | must have spent | can't have spent, must spend, should had spent | Lleva un reloj nuevo y muy caro. Debe de haber gastado mucho dinero en él. | La pista permite casi estar seguro: must have + participio.
Jack ____ the party early. I looked for him, and he was gone. | must have left | can't have left, might leave, must left | Jack debe de haberse ido temprano de la fiesta. Lo busqué y ya no estaba. | La pista casi lo asegura: must have + participio.
Rita looked really surprised when she opened the door. She ____ us coming. | can't have seen / couldn't have seen | must have seen, might see, should seen | Rita se veía muy sorprendida al abrir la puerta. No puede habernos visto llegar. | Imposible por la pista: can't have + participio.
Lisa ____ well in the interview. She came out with a big smile and a job offer. | must have done | can't have done, might do, should doing | Lisa debe de haberlo hecho muy bien en la entrevista. Salió con una gran sonrisa y una oferta de trabajo. | Casi seguro: must have + participio.
I saw a woman at the station yesterday. It ____ Mia. She was in Chicago that day. | can't have been / couldn't have been | must have been, might be, can't be | Ayer vi a una mujer en la estación. No puede haber sido Mia. Ese día estaba en Chicago. | Imposible: can't have been.
The cake is gone, and the dog has chocolate on his nose. He ____ it. | must have eaten | can't have eaten, might eat, must eaten | El pastel desapareció y el perro tiene chocolate en la nariz. Debe de habérselo comido. | La pista es clara: must have + participio.
The plane is late. It ____ delayed by the storm, or perhaps by a technical problem. | might have been / could have been / may have been | must have been, can't have been, should been | El avión está retrasado. Quizá lo retrasó la tormenta, o tal vez un problema técnico. | Quizá (or perhaps): might have been.
Sara ____ the message. She replied immediately. | must have received | can't have received, might receive, should receive | Sara debe de haber recibido el mensaje. Contestó enseguida. | La pista casi lo asegura: must have + participio.
The museum was closed all day Monday, so Dan ____ visited it that day, whatever he says. | can't have / couldn't have | must have, might have, should have | El museo estuvo cerrado todo el lunes, así que Dan no puede haberlo visitado ese día, diga lo que diga. | Imposible: can't have + participio.
I can't find my wallet. I ____ it on the bus, but I'm not sure. | might have left / could have left / may have left | must have left, can't have left, must leave | No encuentro mi cartera. Quizá la dejé en el autobús, pero no estoy seguro. | Quizá: might have + participio.
The kitchen light was on at 2 a.m. Mia ____ studying for her exam. | must have been | must be, can't have been, must have | La luz de la cocina estaba encendida a las 2 a. m. Mia debía de estar estudiando para su examen. | Acción en marcha en el pasado: must have been + -ing.
You ____ very tired last night. You slept twelve hours. | must have been | can't have been, might be, must be | Debías de estar muy cansado anoche. Dormiste doce horas. | La pista lo asegura: must have been.
There's no mud on his shoes. He ____ through the park. | can't have walked / couldn't have walked | must have walked, might walked, can't walk | No hay barro en sus zapatos. No puede haber caminado por el parque. | Imposible por la pista: can't have + participio.
The window is broken and the TV is gone. Somebody ____ into the house. | must have broken | can't have broken, might break, must break | La ventana está rota y falta la tele. Alguien debe de haber entrado en la casa por la fuerza. | Casi seguro por las pistas: must have + participio.
I'm not sure why Ben was angry. He ____ my joke seriously. | might have taken / could have taken / may have taken | must have taken, can't have taken, should taking | No sé por qué Ben estaba enojado. Quizá se tomó mi broma en serio. | No estoy seguro: might have + participio.
The package ____ yesterday. The tracking says it's still in Texas. | can't have arrived / couldn't have arrived | must have arrived, might arrive, should arrive | El paquete no puede haber llegado ayer. El seguimiento dice que sigue en Texas. | Imposible por el dato: can't have + participio.`
	}),
	read('en_b1_2_read_roanoke', 'The colony that disappeared', {
		covers: ['enb12.past-deduction', 'enb12.passive-tenses'],
		hook: `En 1587, unos 115 colonos ingleses se instalaron en una isla de la costa de Carolina del Norte. Tres años después, su pueblo estaba vacío y solo quedaba una palabra tallada en un poste.`,
		intro: `Roanoke es uno de los misterios más famosos de la historia de Estados Unidos. Sabemos qué se encontró y cuándo, pero no sabemos qué pasó con las personas. Por eso el texto mezcla dos cosas: hechos (what we know), contados en pasado, y deducciones (what might have happened), con might have, must have y can't have. Aprende a separarlos: cuando el texto dice «White found», es un hecho; cuando dice «they might have moved», es una hipótesis. Lee entero y luego busca la frase de cada pregunta. Algunas preguntas piden deducir como un detective.`,
		tips: [
			rule(`Hechos o hipótesis`, `Un hecho va en pasado simple o pasivo: White found the houses empty. Una hipótesis lleva might, could o must + have + participio: They might have moved. Si hay una palabra de duda (perhaps, maybe, nobody knows), es hipótesis; si hay una fecha o un dato, es hecho.`, [[`White found the colony empty.`, `White encontró la colonia vacía.`, `found`], [`They might have moved to Croatoan Island.`, `Quizá se mudaron a la isla de Croatoan.`, `might have moved`]], [`«They might have moved» es…`, `una hipótesis`, `un hecho / una orden`, `Might have + participio = quizá pasó.`], { visual: { kind: `timeline`, axis: { start: `1587`, end: `1590`, now: `después` }, marks: [{ at: -2.4, label: `1587`, de: `About 115 settlers arrive.` }, { at: -1.3, label: `1587`, de: `White sails home for supplies.` }, { at: -0.4, label: `1590`, de: `White returns: the colony is empty.` }] } }),
			rule(`Pistas para deducir`, `Los detectives usan las pistas: casas desmontadas (según el relato de White), ninguna señal de lucha, ninguna cruz. Con eso se puede deducir: They must have left calmly (casi seguro), They can't have been attacked suddenly (poco probable). Cada pista apoya una deducción.`, [[`The houses had been taken down.`, `Las casas habían sido desmontadas.`, `had been taken down`], [`They can't have left in a panic.`, `No pueden haberse ido presas del pánico.`, `can't have left`]], [`Casas desmontadas y ninguna señal de lucha sugieren que se fueron…`, `con calma`, `en pánico / por una pelea`, `Sin lucha y con las casas desmontadas, no hubo prisa.`]),
			rule(`CROATOAN y la señal`, `Croatoan era el nombre de una isla cercana y de las personas nativas que vivían allí. Los colonos y White habían acordado una señal: si dejaban la colonia por peligro, tallarían una cruz. White encontró la palabra, pero no la cruz: por eso pensó que se habían ido sin peligro.`, [[`Somebody had carved one word on a post: CROATOAN.`, `Alguien había tallado una palabra en un poste: CROATOAN.`, `had carved`], [`White found no cross.`, `White no encontró ninguna cruz.`, `found no cross`]], [`Sin cruz, White pensó que…`, `no había habido peligro`, `habían sido atacados / habían muerto`, `La cruz era la señal de peligro: sin cruz, sin peligro.`])
		],
		vocab: `a settler = colono
a colony = colonia
supplies = provisiones
a mapmaker = cartógrafo
a post = poste
to carve = tallar
a signal = señal
a cross = cruz
inland = hacia el interior
a mystery = misterio
native = nativo
a fate = destino`,
		remember: [`Hecho = pasado (found); hipótesis = might / must / can't + have + participio.`, `La cruz era la señal de peligro; White no la encontró.`],
		exam: EXAM_READ,
		passageTitle: 'The colony that disappeared',
		text: `In 1587, about 115 English men, women and children settled on Roanoke Island, off the coast of what is now North Carolina. Their leader, John White, was an artist and a mapmaker. Soon after they arrived, his daughter had a baby, Virginia Dare, the first child of English parents born in the Americas.

White sailed back to England for supplies, but he could not return quickly. England was at war with Spain, and every ship was needed. When he finally came back in August 1590, three years later, the colony was empty.

White reported that the houses had been taken down. There were no people, and he saw no signs of a fight. On a post, somebody had carved one word: CROATOAN. Before White left, the settlers had agreed to carve a cross if they ever left because of danger. White found no cross, so he thought the colonists had moved to Croatoan Island, south of Roanoke, where friendly Native people lived. Bad weather forced his ships to return to England, and he never saw his family again.

What really happened? Nobody knows. The colonists might have gone to Croatoan Island and lived with the Native people there. They might have moved inland, or they might have tried to sail home. If White's report is right, the houses were taken down, not burned, which suggests that the colonists must have left calmly, not in a hurry, and that they can't have been attacked suddenly. But nobody can be sure. The lost colony of Roanoke is still one of the oldest mysteries in American history.`,
		tr: `En 1587, unos 115 ingleses, entre hombres, mujeres y niños, se establecieron en la isla de Roanoke, frente a la costa de lo que hoy es Carolina del Norte. Su líder, John White, era artista y cartógrafo. Poco después de llegar, su hija tuvo una niña, Virginia Dare, la primera niña de padres ingleses nacida en América.

White volvió a Inglaterra en barco para buscar provisiones, pero no pudo regresar pronto. Inglaterra estaba en guerra con España y se necesitaban todos los barcos. Cuando por fin volvió, en agosto de 1590, tres años después, la colonia estaba vacía.

White contó que las casas habían sido desmontadas. No había personas y no vio señales de lucha. En un poste, alguien había tallado una palabra: CROATOAN. Antes de que White se fuera, los colonos habían acordado tallar una cruz si alguna vez se iban por peligro. White no encontró ninguna cruz, así que pensó que los colonos se habían mudado a la isla de Croatoan, al sur de Roanoke, donde vivían nativos amistosos. El mal tiempo obligó a sus barcos a volver a Inglaterra y nunca volvió a ver a su familia.

¿Qué pasó de verdad? Nadie lo sabe. Los colonos pueden haber ido a la isla de Croatoan y vivido con los nativos de allí. Pueden haberse mudado hacia el interior, o haber intentado navegar de regreso a casa. Si el relato de White es correcto, las casas se habían desmontado, no quemado, lo que sugiere que los colonos debieron de irse con calma, sin prisa, y que no pueden haber sido atacados de repente. Pero nadie puede estar seguro. La colonia perdida de Roanoke sigue siendo uno de los misterios más antiguos de la historia de Estados Unidos.`,
		q: `When did the settlers arrive on Roanoke Island? | *in 1587 | in 1590 | in 1620 || «In 1587, about 115 English men, women and children settled on Roanoke Island.» || ¿Cuándo llegaron los colonos a la isla de Roanoke?
About how many settlers were there? | about 15 | about 1,150 | *about 115 || «about 115 English men, women and children». || ¿Cuántos colonos había, aproximadamente?
Who was John White? | *the leader of the settlers | a soldier | a Native leader || «Their leader, John White, was an artist and a mapmaker.» || ¿Quién era John White?
Who was Virginia Dare? | *a baby born in the colony | White's wife | a Native girl || «his daughter had a baby, Virginia Dare». || ¿Quién era Virginia Dare?
Why did White sail back to England? | to find a new home | *to get supplies | to fight in a war || «White sailed back to England for supplies». || ¿Por qué volvió White a Inglaterra?
Why could White not return quickly? | He was ill. | The colony was far away. | *England was at war with Spain and needed every ship. || «England was at war with Spain, and every ship was needed.» || ¿Por qué White no pudo volver rápido?
How long was White away? | *about three years | one year | ten years || «in August 1590, three years later». || ¿Cuánto tiempo estuvo fuera White?
What did White find in 1590? | a strong fort | a fight | *an empty colony || «the colony was empty». || ¿Qué encontró White en 1590?
What word was carved on a post? | ROANOKE | *CROATOAN | ENGLAND || «somebody had carved one word: CROATOAN». || ¿Qué palabra estaba tallada en un poste?
What signal had the settlers agreed on for danger? | a flag | a fire | *a cross || «they would carve a cross if they ever left because of danger». || ¿Qué señal habían acordado los colonos para el peligro?
Why did White think the colonists were safe? | *He found no cross. | They sent a letter. | He met them. || «White found no cross, so he thought the colonists had moved to Croatoan Island». || ¿Por qué pensó White que los colonos estaban a salvo?
Why did White not search for them on Croatoan Island? | He was afraid. | He found them. | *Bad weather forced his ships to return. || «Bad weather forced his ships to return to England». || ¿Por qué no los buscó White en la isla de Croatoan?
What does White's report about the houses suggest? | *The settlers left calmly. | The settlers were attacked. | The settlers were never there. || «the houses were taken down, not burned, which suggests that the colonists must have left calmly». || ¿Qué sugiere el relato de White sobre las casas?
Which of these is a theory, not a fact? | The colony was empty in 1590. | *The colonists lived with the Native people. | White returned in 1590. || «The colonists might have gone to Croatoan Island and lived with the Native people.» || ¿Cuál de estas ideas es una teoría y no un hecho?
Why is Roanoke called a mystery? | Nobody ever went there. | The houses are still there. | *Nobody knows what happened to the settlers. || «What really happened? Nobody knows.» || ¿Por qué se llama a Roanoke un misterio?`
	}),
	fill('en_b1_2_non_defining', 'Non-defining relative clauses', {
		covers: ['enb12.non-defining'],
		hook: `«Mi hermana, que vive en Denver, es enfermera»: entre comas se añade un dato extra, y en inglés ahí no se puede usar that.`,
		intro: `Ya conoces los defining relative clauses (the man who called, the book that I read): sin ellos no se sabe de quién o de qué hablas. Los non-defining relative clauses solo añaden un dato extra a algo que ya está claro, y van entre comas: My sister, who lives in Denver, is a nurse (tengo una sola hermana; es un dato más). Reglas: nunca that (usa who para personas y which para cosas), no se puede omitir el pronombre, y se añade whose (cuyo) y where (donde). Which también puede referirse a toda la frase anterior.`,
		tips: [
			rule(`Comas y dato extra`, `La cláusula entre comas añade información que no hace falta para identificar: My brother, who is a pilot, lives in Texas (solo tengo un hermano). Sin comas, identifica: The brother who is a pilot lives in Texas (hay otros hermanos). En español, también hay comas: «mi hermano, que es piloto».`, [[`My sister, who lives in Denver, is a nurse.`, `Mi hermana, que vive en Denver, es enfermera.`, `, who lives in Denver,`], [`Yellowstone, which opened in 1872, is a national park.`, `Yellowstone, que se abrió en 1872, es un parque nacional.`, `, which opened in 1872,`]], [`El dato extra va…`, `entre comas`, `sin comas / entre paréntesis siempre`, `Non-defining = entre comas.`], { trap: `«My sister, that lives in Denver» está mal: después de una coma nunca se usa that. Di who (personas) o which (cosas).`, visual: pairs(`defining (sin comas)`, `non-defining (entre comas)`, [[`The woman who called is my aunt.`, `My aunt, who called, lives in Ohio.`], [`The car that I bought is red.`, `My car, which I bought in May, is red.`], [`The town where I grew up is small.`, `Dayton, where I grew up, is small.`], [`The man whose car was stolen called.`, `Mr. Lopez, whose car was stolen, called.`]], `Los datos extra llevan comas; los que identifican, no.`) }),
			rule(`Who, which, whose, where`, `Who para personas: Tom, who lives next door. Which para cosas: The Mississippi, which flows south. Whose = cuyo: Mr. Lopez, whose daughter is a doctor. Where para lugares: Boston, where the Red Sox play. Nunca that, y el pronombre no se puede omitir.`, [[`The Mississippi, which flows south, is long.`, `El Misisipi, que fluye hacia el sur, es largo.`, `, which flows south,`], [`Mr. Lopez, whose daughter is a doctor, is proud.`, `El señor López, cuya hija es médica, está orgulloso.`, `, whose daughter is a doctor,`]], [`«Cuyo hijo»: Ana, ____ son is a pilot.`, `whose`, `who / which`, `Whose = cuyo / de quien.`]),
			rule(`Which para toda la frase`, `Which puede referirse a toda la frase anterior: I forgot my keys, which made me late. Aquí which equivale a «lo cual». La coma va delante y el verbo es singular. Nunca se usa what ni that: «I forgot my keys, what made me late» está mal.`, [[`She told me she was quitting, which surprised everyone.`, `Me dijo que renunciaba, lo cual sorprendió a todos.`, `, which surprised everyone`], [`It rained all day, which was a pity.`, `Llovió todo el día, lo cual fue una pena.`, `, which was a pity`]], [`«Lo cual me molestó»: He didn't call, ____ made me angry.`, `which`, `what / that`, `Which = lo cual.`]),
			rule(`That solo en defining`, `That se usa solo sin comas (the book that I borrowed) y se puede omitir si es objeto (the book I borrowed). En non-defining no hay that ni omisión: My phone, which I bought last month, already has a crack. Mira si hay comas.`, [[`The book that I borrowed is on the table.`, `El libro que pedí prestado está sobre la mesa.`, `that I borrowed`], [`My phone, which I bought last month, has a crack.`, `Mi celular, que compré el mes pasado, tiene una grieta.`, `, which I bought last month,`]], [`Un dato extra entre comas lleva…`, `which`, `that / what`, `That no se usa después de una coma.`])
		],
		recall: [`The man who called is my uncle. The book that I read was great. (A2: defining)`, `My uncle, who called, lives in Ohio. My book, which I read twice, was great. (hoy)`],
		remember: [`Dato extra entre comas: who, which, whose, where; nunca that.`, `, which = «lo cual» para toda la frase anterior.`],
		vocab: `a nurse = enfermera
a national park = parque nacional
a pilot = piloto
a crack = grieta
proud = orgulloso
to quit = renunciar
to flow = fluir
a final = final (de un partido)
the gulf = el golfo
clear = claro, transparente
to surprise = sorprender
a college = universidad`,
		table: { columns: [`palabra`, `se refiere a`, `ejemplo`], rows: [[`who`, `personas`, `Tom, who lives next door,`], [`which`, `cosas o toda la frase`, `My car, which is red,`], [`whose`, `de quien (cuyo)`, `Ana, whose son is a pilot,`], [`where`, `lugares`, `Boston, where I was born,`]] },
		context: [`My neighbor, who is ninety, still walks to the store every day. His house, which was built in 1950, has a big garden, where he grows tomatoes. His grandson, whose name is Max, helps him on weekends, which makes him very happy.`, `Mi vecino, que tiene noventa años, todavía camina a la tienda todos los días. Su casa, que se construyó en 1950, tiene un gran jardín, donde cultiva tomates. Su nieto, que se llama Max, lo ayuda los fines de semana, lo cual lo hace muy feliz.`],
		mistakes: [[`My sister, that lives in Denver, is a nurse.`, `My sister, who lives in Denver, is a nurse.`, `Después de una coma no se usa that: who para personas.`], [`My phone, I bought last month, has a crack.`, `My phone, which I bought last month, has a crack.`, `En non-defining no se omite el pronombre.`]],
		s: `My cousin, ____ lives in Seattle, is a teacher. | who | that, which, whose | Mi primo, que vive en Seattle, es maestro. | Persona + dato extra entre comas: who.
The Grand Canyon, ____ is more than a mile deep, is in Arizona. | which | that, who, where | El Gran Cañón, que tiene más de una milla de profundidad, está en Arizona. | Cosa + dato extra: which.
The man ____ car was stolen called the police. | whose | who, which, who's | El hombre cuyo carro fue robado llamó a la policía. | Cuyo = whose.
We stayed in Chicago, ____ my brother lives. | where | which, that, who | Nos quedamos en Chicago, donde vive mi hermano. | Lugar + dato extra: where.
I lost my wallet, ____ made the trip very stressful. | which | that, what, who | Perdí mi cartera, lo cual hizo el viaje muy estresante. | Which = lo cual, toda la frase.
The Rio Grande, ____ forms part of the border with Mexico, is about 1,900 miles long. | which | that, who, where | El Río Grande (Río Bravo), que forma parte de la frontera con México, mide unas 1900 millas. | Cosa + dato extra: which.
Ms. Kim, ____ restaurant won an award, is opening a second one. | whose | who, which, that | La señora Kim, cuyo restaurante ganó un premio, va a abrir un segundo. | Cuyo restaurante = whose restaurant.
Our flight was canceled, ____ meant a night at the airport. | which | that, what, who | Cancelaron nuestro vuelo, lo cual significó una noche en el aeropuerto. | Which = lo cual.
My laptop, ____ I bought last year, already has a broken key. | which | that, who, what | Mi computadora portátil, que compré el año pasado, ya tiene una tecla rota. | Cosa + coma: which, no that.
The jacket ____ I bought yesterday is too big. | that / which | who, whose, where | La chaqueta que compré ayer me queda grande. | Sin comas es defining: that o which.
Tom, ____ I've known since college, is getting married. | who | that, which, whose | Tom, a quien conozco desde la universidad, se casa. | Persona + coma: who.
Austin, ____ I went to college, is famous for its music. | where | which, who, whose | Austin, donde estudié la universidad, es famosa por su música. | Lugar + dato extra: where.
The house, ____ windows were broken, was empty. | whose | who, which, that | La casa, cuyas ventanas estaban rotas, estaba vacía. | Cuyas ventanas = whose windows.
She never answers my emails, ____ is really annoying. | which | that, what, who | Nunca contesta mis correos, lo cual es muy molesto. | Which = lo cual.
The store ____ I usually shop closed last week. | where | which, who, whose | La tienda donde suelo comprar cerró la semana pasada. | Lugar sin comas: where.
We watched the final, ____ ended at midnight. | which | that, what, who | Vimos la final, que terminó a medianoche. | Cosa + coma: which.
Nikola Tesla, ____ was born in 1856, was a famous inventor. | who | which, that, whose | Nikola Tesla, que nació en 1856, fue un famoso inventor. | Persona + coma: who.
My grandmother, ____ is eighty-eight, still drives. | who | which, that, whose | Mi abuela, que tiene ochenta y ocho años, todavía maneja. | Persona + coma: who.
Last summer we went to Lake Tahoe, ____ the water is incredibly clear. | where | which, that, who | El verano pasado fuimos al lago Tahoe, donde el agua es increíblemente clara. | Lugar + dato extra: where.
The power went out for two hours, ____ ruined the food in the fridge. | which | that, what, who | Se fue la luz por dos horas, lo cual arruinó la comida del refrigerador. | Which = lo cual.
The woman ____ called you left her number. | who / that | whose, where, what | La mujer que te llamó dejó su número. | Sin comas es defining: who o that.`
	}),
	fill('en_b1_2_future_forms', 'Future continuous and future perfect', {
		covers: ['enb12.future-forms'],
		hook: `«Mañana a esta hora estaré volando» y «para junio habré terminado»: el español y el inglés forman estos futuros de la misma manera.`,
		intro: `Aquí el español te ayuda mucho. «Estaré volando» es will be flying (future continuous: algo que estará en marcha en un momento futuro) y «habré terminado» es will have finished (future perfect: algo que ya estará terminado antes de un momento futuro). Las palabras que avisan son this time tomorrow, at 8 p.m. tomorrow, next week at this time (continuous) y by June, by the time, by the end of the year (perfect). El error de un hispanohablante es el contrario: usar will + verbo simple donde el inglés pide la forma larga.`,
		tips: [
			rule(`Will be + -ing: en marcha`, `Future continuous = will be + verbo con -ing. Habla de algo que estará ocurriendo en un momento del futuro: This time tomorrow, I'll be flying to Chicago. Don't call at eight; I'll be having dinner. Se usa también para preguntar con educación: Will you be using the car tonight?`, [[`This time tomorrow, I'll be flying to Chicago.`, `Mañana a esta hora estaré volando a Chicago.`, `I'll be flying`], [`Will you be using the car tonight?`, `¿Vas a usar el carro esta noche?`, `Will you be using`]], [`«Estaré durmiendo»: I'll ____ sleeping.`, `be`, `have / been`, `Will be + -ing.`], { visual: { kind: `timeline`, axis: { start: `ahora`, end: `futuro`, now: `hoy` }, marks: [{ at: 0.8, label: `at 8 tomorrow`, de: `I'll be having dinner.` }, { at: 1.8, label: `by June`, de: `I'll have finished my degree.` }] } }),
			rule(`Will have + participio: ya terminado`, `Future perfect = will have + participio. Habla de algo que ya estará terminado antes de un momento del futuro: By June, I'll have finished my degree. By the time you arrive, we'll have eaten. By = «para / antes de».`, [[`By June, I'll have finished my degree.`, `Para junio habré terminado mi carrera.`, `I'll have finished`], [`By the time you arrive, she will have left.`, `Para cuando llegues, ella se habrá ido.`, `she will have left`]], [`«Para el viernes habré terminado»: By Friday, I ____ finished.`, `will have`, `will be / will`, `Will have + participio.`], { trap: `«By June I will finish» suena a que acabas en junio, no antes de junio. Para decir que ya estará hecho, usa will have finished.`, visual: pairs(`quieres decir`, `inglés`, [[`estaré haciendo (en marcha)`, `I'll be working at 8.`], [`habré hecho (terminado)`, `I'll have worked by 8.`], [`mañana a esta hora…`, `this time tomorrow, I'll be…`], [`para junio…`, `by June, I'll have…`]], `La palabra de tiempo te dice cuál usar.`) }),
			rule(`Palabras clave`, `Para continuous: this time tomorrow, at + hora, next week at this time, in two hours (en marcha). Para perfect: by + fecha, by the time, by the end of, before. Si la frase dice «para», piensa en perfect; si dice «a esa hora», en continuous.`, [[`Next week at this time, we'll be skiing.`, `La semana próxima a esta hora estaremos esquiando.`, `we'll be skiing`], [`By the end of the day, they'll have repaired the roof.`, `Para el final del día habrán reparado el techo.`, `they'll have repaired`]], [`«Para el final del año»: By the end of the year, I ____ saved enough.`, `will have`, `will be / would`, `By the end of + will have + participio.`]),
			rule(`Will o continuous o perfect`, `Will + verbo base es una decisión o una predicción simple: I'll call you. Will be + -ing, algo en marcha: I'll be sleeping at midnight. Will have + participio, algo terminado: I'll have slept by then. Tres formas, tres ideas.`, [[`I'll call you tonight.`, `Te llamaré esta noche.`, `I'll call`], [`I'll be sleeping at midnight.`, `A medianoche estaré durmiendo.`, `I'll be sleeping`]], [`Algo ya terminado antes de las cinco:`, `I'll have finished`, `I'll be finishing / I'll finish`, `Terminado antes de un momento: will have + participio.`])
		],
		recall: [`I'll call you. I'm going to travel. (A2: will y going to)`, `I'll be traveling at this time tomorrow. I'll have finished by Friday. (hoy)`],
		remember: [`will be + -ing = en marcha en un momento futuro.`, `will have + participio = terminado antes de un momento futuro (by June, by the time).`],
		vocab: `a degree = título universitario
a flight = vuelo
to land = aterrizar
a meeting = reunión
a parade = desfile
a band = grupo musical
a stage = escenario
to save = ahorrar
to repair = reparar
to ski = esquiar
by the end of = para finales de
by the time = para cuando`,
		table: { columns: [`forma`, `cuándo`, `ejemplo`], rows: [[`will be + -ing`, `en marcha en un momento futuro`, `I'll be flying at 8.`], [`will have + participio`, `terminado antes de un momento`, `I'll have finished by 8.`], [`pregunta (continuous)`, `Will you be + -ing…?`, `Will you be working late?`], [`negativa (perfect)`, `won't have + participio`, `He won't have arrived.`]] },
		context: [`This time next month, I'll be living in a new city. By the end of the week, the movers will have packed all my boxes, and by the time I arrive, my sister will have cleaned the apartment. I'll be sleeping in my new bed by Friday.`, `A esta hora del mes que viene viviré en una ciudad nueva. Para finales de la semana, los de la mudanza habrán empacado todas mis cajas, y para cuando yo llegue, mi hermana habrá limpiado el apartamento. El viernes ya estaré durmiendo en mi cama nueva.`],
		mistakes: [[`At nine tomorrow I will drive to work.`, `At nine tomorrow I'll be driving to work.`, `Una acción en marcha en el futuro: will be + -ing.`], [`By Friday I will clean the whole house.`, `By Friday I'll have cleaned the whole house.`, `Terminado antes del viernes: will have + participio.`]],
		s: `This time tomorrow, I ____ on a beach in Mexico. | will be sitting / 'll be sitting | sit, will have sat, sat | Mañana a esta hora estaré sentado en una playa de México. | This time tomorrow: will be + -ing.
By the time I'm thirty, I ____ my own house. | will have bought / 'll have bought | will be buying, buy, bought | Para cuando tenga treinta años, habré comprado mi propia casa. | By the time: will have + participio.
Don't call me at eight tomorrow. I ____ a flight. | will be taking / 'll be taking | take, will have taken, took | No me llames mañana a las ocho. Estaré tomando un vuelo. | At eight tomorrow: will be + -ing.
By the time you read this, we ____ in Hawaii. | will have landed / 'll have landed | will land, are landing, landed | Para cuando leas esto, habremos aterrizado en Hawái. | By the time: will have + participio.
Next year at this time, she ____ in London. | will be working / 'll be working | will have worked, works, worked | El año próximo a esta hora estará trabajando en Londres. | At this time: will be + -ing.
I ____ the report by Friday, I promise. | will have finished / 'll have finished | will be finishing, have finished, would finish | Habré terminado el informe para el viernes, te lo prometo. | By Friday: will have + participio.
Can I call you at nine? – No, I ____ home then. | will be driving / 'll be driving | will have driven, drive, drove | ¿Puedo llamarte a las nueve? – No, a esa hora estaré manejando de regreso a casa. | Una acción en marcha a esa hora: will be + -ing.
When you arrive, I ____ for you at the gate. | will be waiting / 'll be waiting | will have waited, have waited, waited | Cuando llegues, te estaré esperando en la puerta. | Acción en marcha cuando llegues: will be + -ing.
By the end of the day, the painters ____ the whole house. | will have painted / 'll have painted | will be painting, paint, painted | Para el final del día, los pintores habrán pintado toda la casa. | By the end of the day: will have + participio.
This time next week, we ____ in the mountains. | will be hiking / 'll be hiking | will have hiked, hike, hiked | A esta hora de la semana próxima estaremos caminando en las montañas. | This time next week: will be + -ing.
I can't meet you tomorrow afternoon. I ____ at the airport. | will be working / 'll be working | will have worked, worked, work | No puedo verte mañana por la tarde. Estaré trabajando en el aeropuerto. | Mañana por la tarde: acción en marcha, will be + -ing.
By 2030, the city ____ 500 new electric buses. | will have bought / 'll have bought | will be buying, buys, bought | Para 2030, la ciudad habrá comprado 500 autobuses eléctricos nuevos. | By 2030: will have + participio.
____ you be using your laptop this evening? I need to send an email. | Will | Have, Are, Did | ¿Vas a usar tu computadora esta noche? Necesito mandar un correo. | Pregunta educada en future continuous: Will you be using…?
I'm sorry, I can't talk now. I ____ in a meeting for the next hour. | will be / 'll be | will have been, would be, was | Lo siento, no puedo hablar ahora. Estaré en una reunión durante la próxima hora. | Durante la próxima hora: will be.
By the end of the trip, Maya ____ twelve countries. | will have visited / 'll have visited | will visit, will be visiting, has visited | Para el final del viaje, Maya habrá visitado doce países. | By the end of: will have + participio.
Call me after seven. I ____ my meeting by then. | will have finished / 'll have finished | finish, will be finishing, have finished | Llámame después de las siete. Habré terminado mi reunión para entonces. | By then: will have + participio.
Next Saturday at noon, the parade ____ down Main Street. | will be marching / 'll be marching | will have marched, marched, has marched | El próximo sábado al mediodía el desfile estará avanzando por Main Street. | At noon: will be + -ing.
The store ____ by the time we get there. | will have closed / 'll have closed | will be closing, closes, closed | La tienda ya habrá cerrado para cuando lleguemos. | By the time: will have + participio.
At seven p.m. tomorrow, the band ____ on stage. Don't be late! | will be playing / 'll be playing | will have played, plays, played | Mañana a las siete de la tarde, la banda estará tocando en el escenario. ¡No llegues tarde! | At seven p.m. tomorrow: will be + -ing.`
	}),
	fill('en_b1_2_so_neither', 'So do I, neither do I', {
		covers: ['enb12.so-neither'],
		hook: `«Yo también» y «yo tampoco» no se dicen con una palabra: en inglés llevan un auxiliar que repite el de la frase anterior.`,
		intro: `En español dices «Me gusta el café. – A mí también» y «No tengo tiempo. – Yo tampoco». En inglés hay tres maneras. Corta y informal: Me too / Me neither. Con auxiliar, para afirmar: So do I. Con auxiliar, para negar: Neither do I (o Nor do I). Lo difícil es el auxiliar: repite el de la frase original: am → am, can → can, have → have, y para los verbos normales, do / does / did. El orden es so / neither + auxiliar + sujeto, con inversión, y nunca una doble negación.`,
		tips: [
			rule(`So + auxiliar + sujeto`, `Para decir «yo también» tras una frase afirmativa: So + auxiliar + yo. I love pizza. – So do I. I'm tired. – So am I. I've been there. – So have I. El auxiliar es el de la primera frase; el sujeto va después.`, [[`I love pizza. – So do I.`, `Me encanta la pizza. – A mí también.`, `So do I`], [`I'm tired. – So am I.`, `Estoy cansado. – Yo también.`, `So am I`]], [`«Puedo nadar. – Yo también»: I can swim. – So ____ I.`, `can`, `do / am`, `Se repite el auxiliar: can.`], { visual: pairs(`te dicen`, `contestas`, [[`I love jazz.`, `So do I.`], [`I'm tired.`, `So am I.`], [`I've been there.`, `So have I.`], [`I can swim.`, `So can I.`], [`I went home early.`, `So did I.`]], `El auxiliar de la respuesta repite el de la frase.`) }),
			rule(`Neither + auxiliar + sujeto`, `Para «yo tampoco» tras una frase negativa: Neither + auxiliar + sujeto. I don't like horror movies. – Neither do I. I can't cook. – Neither can I. Nor do I también se usa. Después de neither, el auxiliar va en forma afirmativa, nunca en negativa: «Neither don't I» está mal.`, [[`I don't like horror movies. – Neither do I.`, `No me gustan las películas de terror. – A mí tampoco.`, `Neither do I`], [`I haven't been there. – Neither have I.`, `No he estado allí. – Yo tampoco.`, `Neither have I`]], [`«Yo tampoco»: I can't cook. – ____ can I.`, `Neither`, `So / Either`, `Tras negativa: neither + auxiliar + sujeto.`], { trap: `«Neither I don't» y «Neither don't I» están mal: neither ya es negativo; el auxiliar va sin not.`}),
			rule(`Me too, me neither, I don't either`, `Las formas cortas: Me too (después de afirmativa), Me neither (después de negativa). Con sujeto y auxiliar: I don't either, I can't either. Es lo mismo que neither: I don't like it. – I don't either. Tras una negativa, las dos formas son normales: me neither o I don't either.`, [[`I really like this song. – Me too!`, `Me gusta mucho esta canción. – ¡A mí también!`, `Me too`], [`I'm not hungry. – I'm not either.`, `No tengo hambre. – Yo tampoco.`, `I'm not either`]], [`«Yo tampoco» corto: I can't cook. – Me ____.`, `neither`, `too / so`, `Después de negativa: me neither.`]),
			rule(`Cuando no hay auxiliar`, `Si la frase original no tiene auxiliar (verbo normal en presente o pasado), se usa do / does / did: I like tea. – So do I. She works here. – So does he. We went home. – So did we. Presente: do o does; pasado: did.`, [[`She works here. – So does he.`, `Ella trabaja aquí. – Él también.`, `So does he`], [`We went home early. – So did I.`, `Nos fuimos pronto a casa. – Yo también.`, `So did I`]], [`«Fuimos a la playa. – Nosotros también»: We went. – So ____ we.`, `did`, `do / went`, `Pasado simple sin auxiliar: did.`])
		],
		recall: [`I don't like coffee. I'm tired. (frases simples de A1–A2)`, `I don't like coffee. – Neither do I. I'm tired. – So am I. (hoy)`],
		remember: [`So / neither + auxiliar + sujeto; el auxiliar repite el de la frase (am, have, can) o es do / does / did.`, `Me too, me neither; nunca «Neither don't I».`],
		vocab: `horror = terror
a song = canción
to cook = cocinar
to understand = entender
hungry = hambriento
to agree = estar de acuerdo
alone = solo
a guess = suposición
too = también
either = tampoco
neither = ni, tampoco
nor = ni`,
		table: { columns: [`te dicen`, `afirmativa`, `negativa`], rows: [[`I like rice.`, `So do I.`, `—`], [`I'm hungry.`, `So am I.`, `—`], [`I don't know.`, `—`, `Neither do I.`], [`I can't swim.`, `—`, `Neither can I. / Me neither.`]] },
		context: [`"I'm exhausted." – "So am I." "I don't want to cook tonight." – "Neither do I. Let's order pizza." "I've never tried the Thai place." – "Neither have I. Let's try it." "I'm starving." – "Me too!"`, `«Estoy agotada». – «Yo también». «No quiero cocinar esta noche». – «Yo tampoco. Pidamos pizza». «Nunca he probado el restaurante tailandés». – «Yo tampoco. Probémoslo». «Me muero de hambre». – «¡Yo también!»`],
		mistakes: [[`I like coffee. – Me neither.`, `I like coffee. – Me too.`, `Tras una frase afirmativa se dice me too; me neither es para negativas.`], [`I haven't seen it. – Neither I have.`, `I haven't seen it. – Neither have I.`, `Con neither va primero el auxiliar y luego el sujeto.`]],
		s: `"I love hiking." – "____." | so do I | - | «Me encanta caminar por la montaña». – «A mí también». | Tras afirmativa: so + auxiliar + sujeto. | tiles: so, do, I, does, neither
"I don't like spicy food." – "____." | I don't either | - | «No me gusta la comida picante». – «A mí tampoco». | Forma con sujeto: I don't either, con either al final. | tiles: I, don't, either, neither, too
"I'm really excited about the trip." – "So ____ I." | am | do, have, did | «Estoy muy emocionado por el viaje». – «Yo también». | Se repite el verbo be: am.
"I've never been to Alaska." – "____." | neither have I | - | «Nunca he estado en Alaska». – «Yo tampoco». | Neither + auxiliar + sujeto: neither have I. | tiles: neither, have, I, do, am
"She can swim." – "So ____ he." | can | does, is, will | «Ella sabe nadar». – «Él también». | Se repite el modal: can.
"I didn't sleep well." – "Neither ____ I." | did | do, was, have | «No dormí bien». – «Yo tampoco». | Pasado simple sin auxiliar: did.
"We went to the beach last summer." – "So ____ we." | did | do, went, were | «Fuimos a la playa el verano pasado». – «Nosotros también». | Pasado simple sin auxiliar: did.
"I can't drive." – "Me ____." | neither | too, so, also | «No sé manejar». – «Yo tampoco». | Tras negativa, la forma corta es me neither.
"I'm not ready." – "I'm not ____." | either | too, neither, so | «No estoy listo». – «Yo tampoco». | Con verbo negativo se usa either, no neither.
"I really like this café." – "Me ____!" | too | either, neither, so | «Me gusta mucho esta cafetería». – «¡A mí también!» | Tras afirmativa: me too.
"I won't be late." – "Neither ____ I." | will | do, would, am | «No llegaré tarde». – «Yo tampoco». | Se repite el auxiliar will.
My sister loves jazz, and ____. | so does my brother | - | A mi hermana le encanta el jazz y a mi hermano también. | Afirmativa: so + does + sujeto. | tiles: so, does, my, brother, do, neither
Tom hasn't called, and ____. | neither has Sara | - | Tom no ha llamado y Sara tampoco. | Negativa: neither + has + sujeto. | tiles: neither, has, Sara, have, so
"I was born in May." – "So ____ I." | was | did, am, have | «Nací en mayo». – «Yo también». | Se repite el verbo be en pasado: was.
She doesn't eat meat, and he doesn't ____. | either | too, neither, so | Ella no come carne y él tampoco. | Con verbo negativo se usa either.
"I'll have the soup." – "So ____ I." | will | do, would, am | «Yo tomaré la sopa». – «Yo también». | Se repite el auxiliar will.
"I don't understand." – "____ do I. Let's ask the teacher." | Neither / Nor | So, Either, Too | «No entiendo». – «Yo tampoco. Preguntémosle a la maestra». | Negativa: neither / nor.
"I'm going to study tonight." – "So ____ I." | am | do, will, have | «Esta noche voy a estudiar». – «Yo también». | Se repite am (am going to).
"I should call my mom." – "So ____ I." | should | do, would, must | «Debería llamar a mi mamá». – «Yo también». | Se repite el modal: should.
"I wouldn't go there alone." – "Neither ____ I." | would | will, do, am | «Yo no iría allí solo». – «Yo tampoco». | Se repite el modal: would.
"I've been waiting for an hour." – "So ____ I." | have | am, do, has | «Llevo una hora esperando». – «Yo también». | Se repite el auxiliar have.`
	}),
	read('en_b1_2_read_valmeyer', 'The town that moved up the hill', {
		covers: ['enb12.non-defining', 'enb12.passive-tenses', 'enb12.third-conditional'],
		hook: `En 1993 el río Misisipi inundó un pueblo de Illinois. Sus vecinos hicieron algo que casi nadie hace: construyeron el pueblo entero otra vez, pero en lo alto de una colina.`,
		intro: `Valmeyer es un pueblo pequeño de Illinois, junto al Misisipi. En el verano de 1993, tras semanas de lluvia, el río rompió el muro que lo protegía y cubrió casi todo. La mayoría de los vecinos decidió no reconstruir en el mismo sitio, sino mudar el pueblo a una colina. El texto usa la pasiva (was damaged, was built), cláusulas explicativas entre comas (Valmeyer, which…) y una hipótesis al final (if they had stayed…). Lee entero y después busca en cada pregunta la frase que la contesta. Hay preguntas que piden leer entre líneas.`,
		tips: [
			rule(`Una historia con causa y consecuencia`, `El texto va de causa a consecuencia: la lluvia hizo subir el río, el muro se rompió, el agua cubrió el pueblo, los vecinos decidieron mudarse. Busca las palabras que unen: after, so, because, instead of. Te dicen por qué pasó cada cosa.`, [[`After weeks of heavy rain, the river rose higher than ever.`, `Tras semanas de lluvia fuerte, el río subió más que nunca.`, `After weeks of heavy rain`], [`Instead of rebuilding, they moved the whole town.`, `En lugar de reconstruir, mudaron el pueblo entero.`, `Instead of rebuilding`]], [`«Instead of rebuilding» significa…`, `en lugar de reconstruir`, `además de reconstruir / después de reconstruir`, `Instead of = en lugar de.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.4, label: `summer 1993`, de: `Weeks of rain; the river rises.` }, { at: -1.7, label: `August 1`, de: `The levee breaks.` }, { at: -0.9, label: `mid-1990s`, de: `A new town is built on the hill.` }] } }),
			rule(`Datos extra entre comas`, `El texto añade datos con cláusulas entre comas: Valmeyer, which is south of St. Louis…; the levee, a wall of earth that keeps water out. Son datos extra: si los quitas, la frase se entiende igual. Recuerda: which para cosas, who para personas.`, [[`The town, which was built next to the river, was flooded.`, `El pueblo, que estaba construido junto al río, se inundó.`, `, which was built next to the river,`], [`The residents, who had lost their homes, voted to move.`, `Los vecinos, que habían perdido sus casas, votaron mudarse.`, `, who had lost their homes,`]], [`En «The town, which was built…», which añade…`, `un dato extra`, `una orden / una pregunta`, `Between commas: dato extra.`]),
			rule(`Pies y millas`, `Los datos van en unidades de EE. UU.: una milla son unos 1,6 km; un pie, unos 30 cm. «More than 300 feet higher» son más de 90 metros más arriba. Cuando el texto dice a few miles, son unos pocos kilómetros.`, [[`The new town is more than 300 feet higher.`, `El pueblo nuevo está más de 300 pies más arriba.`, `300 feet higher`], [`It is a few miles from the old town.`, `Está a unas pocas millas del pueblo viejo.`, `a few miles`]], [`300 pies son más o menos…`, `90 metros`, `30 metros / 300 metros`, `Un pie son unos 30 cm: 300 pies, unos 90 m.`])
		],
		vocab: `a flood = inundación
a levee = dique, muro de contención
a bluff = colina alta junto a un río
a resident = vecino
a vote = votación
a buyout = compra de propiedades
a hill = colina
a school = escuela
to rebuild = reconstruir
to damage = dañar
higher ground = terreno más alto
a river = río`,
		remember: [`Causa y consecuencia: after, so, because, instead of.`, `Datos extra entre comas: , which … , / , who … ,.`],
		exam: EXAM_READ,
		passageTitle: 'The town that moved up the hill',
		text: `Valmeyer, Illinois, is a small town on the Mississippi River, south of St. Louis. For most of the twentieth century, it stood on flat land next to the river, protected by a levee, a wall of earth that keeps water out.

In the summer of 1993, after weeks of heavy rain, the river rose higher than ever. On August 1, the levee broke, and the water covered the town. Nearly every building was damaged, and the residents had to leave.

Many towns would have rebuilt in the same place, but the people of Valmeyer asked a difficult question: what happens if the river comes back? After a vote, most of the residents decided to move the whole town to a bluff, which is more than 300 feet higher than the old streets and a few miles away. The government helped by buying many of the damaged houses, and a new town was planned from nothing, with streets, a school and a park.

Within a few years, families were living in new houses on the hill. Some people stayed in the old town, where a few houses survived or were rebuilt, but most of the community had moved. It must have been a hard decision, because many families had lived by the river for generations.

Today, the town is often used as an example. If the residents had rebuilt in the same place, they might have faced another flood. Instead, they chose to leave the river behind and start again higher up.`,
		tr: `Valmeyer, en Illinois, es un pueblo pequeño junto al río Misisipi, al sur de San Luis. Durante la mayor parte del siglo XX estuvo en un terreno llano junto al río, protegido por un dique, un muro de tierra que impide que pase el agua.

En el verano de 1993, tras semanas de lluvias fuertes, el río subió más que nunca. El 1 de agosto el dique se rompió y el agua cubrió el pueblo. Casi todos los edificios quedaron dañados y los vecinos tuvieron que irse.

Muchos pueblos habrían reconstruido en el mismo lugar, pero la gente de Valmeyer se hizo una pregunta difícil: ¿qué pasa si el río vuelve? Después de una votación, la mayoría de los vecinos decidió trasladar todo el pueblo a una colina alta, que está a más de 300 pies por encima de las calles viejas y a unas pocas millas. El gobierno ayudó comprando muchas de las casas dañadas y se planificó un pueblo nuevo desde cero, con calles, una escuela y un parque.

En pocos años, las familias vivían en casas nuevas en la colina. Algunas personas se quedaron en el pueblo viejo, donde unas pocas casas sobrevivieron o se reconstruyeron, pero la mayor parte de la comunidad se había mudado. Debió de ser una decisión difícil, porque muchas familias llevaban generaciones viviendo junto al río.

Hoy el pueblo se cita a menudo como ejemplo. Si los vecinos hubieran reconstruido en el mismo lugar, quizá habrían sufrido otra inundación. En cambio, decidieron dejar el río atrás y empezar de nuevo más arriba.`,
		q: `Where is Valmeyer? | *in Illinois, next to the Mississippi River | in Texas | on the coast of California || «Valmeyer, Illinois, is a small town on the Mississippi River.» || ¿Dónde está Valmeyer?
What is a levee? | a kind of boat | a type of house | *a wall of earth that keeps water out || «a levee, a wall of earth that keeps water out». || ¿Qué es un levee?
What happened in the summer of 1993? | *There was a lot of rain and the river rose. | A fire burned the town. | A big storm destroyed the school. || «after weeks of heavy rain, the river rose higher than ever». || ¿Qué ocurrió en el verano de 1993?
What happened on August 1? | *The levee broke. | The residents voted. | The new town opened. || «On August 1, the levee broke». || ¿Qué pasó el 1 de agosto?
What happened to the buildings? | Nobody noticed. | *Nearly all were damaged. | They were all new. || «Nearly every building was damaged». || ¿Qué pasó con los edificios?
What question did the people ask? | How much will it cost? | Who will help us? | *What happens if the river comes back? || «what happens if the river comes back?» || ¿Qué se preguntó la gente?
How did they decide? | *They had a vote. | The mayor decided alone. | The government decided. || «After a vote, most of the residents decided». || ¿Cómo lo decidieron?
Where did they move the town? | to another state, far from the river | *to a bluff, a few miles away | to a small island in the river || «to a bluff… a few miles away». || ¿Adónde mudaron el pueblo?
How much higher is the new town? | about 3 feet | about 30 feet | *more than 300 feet || «more than 300 feet higher than the old streets». || ¿Cuánto más alto está el pueblo nuevo?
How did the government help? | *by buying many of the damaged houses | by building a new levee | by giving everyone a car || «The government helped by buying many of the damaged houses». || ¿Cómo ayudó el gobierno?
What was planned in the new town? | only houses | only a school | *streets, a school and a park || «with streets, a school and a park». || ¿Qué se planificó en el pueblo nuevo?
Did everyone leave the old town? | Yes, everybody left. | No, nobody left. | *No, some people stayed. || «Some people stayed in the old town». || ¿Se fue todo el mundo del pueblo viejo?
Why must the decision have been hard? | The new houses were expensive. | *Many families had lived by the river for generations. | The hill was far from a city. || «many families had lived by the river for generations». || ¿Por qué debió de ser difícil la decisión?
What might have happened if they had stayed? | They would have become rich. | *They might have faced another flood. | They would have built a bridge. || «they might have faced another flood». || ¿Qué podría haber pasado si se hubieran quedado?
What is the main idea of the text? | Rivers are dangerous and should be avoided. | The government is slow to help people. | *A community chose to start again in a safer place. || Todo el texto cuenta cómo la gente dejó el río atrás y empezó de nuevo más arriba. || ¿Cuál es la idea principal del texto?`
	}),
	dictation('en_b1_2_dictation', 'Noticias y lo que pudo pasar', {
		covers: ['enb12.reported-questions', 'enb12.reporting-verbs', 'enb12.passive-tenses', 'enb12.have-done', 'enb12.third-conditional', 'enb12.regrets', 'enb12.past-deduction', 'enb12.non-defining', 'enb12.future-forms', 'enb12.so-neither'],
		hook: `Escucha y escribe: lo difícil de oír en este nivel son las formas cortas con have: would've, should've, must've. Suenan «udəv», «shudəv», «mastəv», y es fácil escribir of por error.`,
		intro: `Veintidós frases con lo que has visto en la primera mitad del nivel: preguntas contadas, órdenes y ofertas contadas, la pasiva, algo que te hacen, hipótesis del pasado, arrepentimientos, deducciones, cláusulas entre comas, futuros y respuestas como so do I. Las dificultades de oído son las formas cortas: would've, could've, should've, must've, hadn't, I'll have. Se dicen deprisa y la parte have casi no se oye. Escucha cada frase todas las veces que quieras y escríbela entera: después de would've, should've o must've, lo que sigue es siempre un participio.`,
		tips: [
			rule(`Would've, should've, must've: es have, no of`, `Would have, should have, must have y might have se dicen «udəv», «shudəv», «mastəv», «maitəv». El final suena como of, pero se escribe have (o 've): nunca «would of». Lo que sigue es un participio: would've called, should've gone.`, [[`I should've called her.`, `Debería haberla llamado.`, `should've called`], [`She must've left early.`, `Debe de haberse ido temprano.`, `must've left`]], [`Oyes «shudəv gon». Escribes:`, `should've gone`, `should of gone / should gone`, `Después de should've va el participio.`], { trap: `«I should of called» y «She must of left» son errores muy comunes: la forma es should have / should've, must have / must've, nunca of.`, visual: pairs(`suena…`, `se escribe…`, [[`«udəv»`, `would've`], [`«shudəv»`, `should've`], [`«mastəv»`, `must've`], [`«maitəv»`, `might've`]], `Cuatro formas cortas con have.`) }),
			rule(`Hadn't, wasn't y las preguntas contadas`, `En hadn't, la d casi no suena: «hadnt». En una pregunta contada, no hay inversión: She asked where I lived (no «where did I live»). Escucha el orden: palabra interrogativa + sujeto + verbo.`, [[`He asked me where I worked.`, `Me preguntó dónde trabajaba.`, `where I worked`], [`If I hadn't missed the flight, I wouldn't have met her.`, `Si no hubiera perdido el vuelo, no la habría conocido.`, `hadn't missed`]], [`En una pregunta contada, después de where va…`, `el sujeto y el verbo`, `did y el sujeto / el verbo y el sujeto`, `Sin did y sin inversión.`]),
			rule(`Comas y pausas`, `En las cláusulas entre comas se oye una pequeña pausa: My sister, who lives in Denver, is a nurse. La voz baja un poco en el dato extra. Escribe las comas donde oigas esas pausas. Con which para toda la frase, la pausa va delante: …, which made me late.`, [[`My phone, which I bought last month, has a crack.`, `Mi celular, que compré el mes pasado, tiene una grieta.`, `, which I bought last month,`], [`It rained all day, which was a pity.`, `Llovió todo el día, lo cual fue una pena.`, `, which was a pity`]], [`Un dato extra se escribe…`, `entre comas`, `sin comas / entre guiones siempre`, `Las pausas del audio marcan las comas.`])
		],
		recall: [`I'll call you. I'm tired. (formas cortas de A2)`, `I'd have called. She must've left. I'll have finished. (hoy)`],
		remember: [`would've, should've, must've = would / should / must have, nunca «of».`, `Pregunta contada: palabra interrogativa + sujeto + verbo, sin did.`],
		exam: `Escribir con exactitud lo que se oye, con las formas cortas y los tiempos correctos, es una tarea habitual de las pruebas de escucha de nivel intermedio, y lo que haces al tomar notas.`,
		s: `She asked me where I lived and what I did for a living. | Me preguntó dónde vivía y a qué me dedicaba.
He asked if I had ever been to Alaska. | Me preguntó si había estado alguna vez en Alaska.
My boss told me not to be late again. | Mi jefe me dijo que no llegara tarde otra vez.
The mechanic refused to fix the car without a deposit. | El mecánico se negó a arreglar el carro sin un depósito.
She suggested taking a taxi because it was raining. | Sugirió tomar un taxi porque llovía.
The new library is being repaired right now. | La nueva biblioteca se está reparando ahora mismo.
By the time we arrived, all the tickets had been sold. | Para cuando llegamos, ya se habían vendido todas las entradas.
The results will be announced on Friday. | Los resultados se anunciarán el viernes.
I'm having my car fixed this week. | Me están arreglando el carro esta semana.
She had her bag stolen at the station. | Le robaron la bolsa en la estación.
If I had known, I would have called you. | Si hubiera sabido, te habría llamado.
If it hadn't rained, we could have gone to the beach. | Si no hubiera llovido, habríamos podido ir a la playa.
I wish I had studied harder for the exam. | Ojalá hubiera estudiado más para el examen.
You shouldn't have stayed up so late. | No deberías haberte quedado despierto tan tarde.
The streets are wet. It must have rained during the night. | Las calles están mojadas. Debe de haber llovido durante la noche.
She might have forgotten about the meeting. | Quizá se olvidó de la reunión.
They can't have heard the news. | No pueden haberse enterado de la noticia.
My sister, who lives in Denver, is a nurse. | Mi hermana, que vive en Denver, es enfermera.
I forgot my keys, which made me late for work. | Olvidé mis llaves, lo cual me hizo llegar tarde al trabajo.
This time tomorrow, I'll be flying to Chicago. | Mañana a esta hora estaré volando a Chicago.
By June, I'll have finished my degree. | Para junio habré terminado mi carrera.
"I can't cook." – "Neither can I." | «No sé cocinar». – «Yo tampoco».`
	}),
	repeat('en_b1_2_speak_have', `would've, should've, must've y had been`, {
		covers: ['enb12.reported-questions', 'enb12.third-conditional', 'enb12.regrets', 'enb12.past-deduction', 'enb12.future-forms', 'enb12.so-neither'],
		hook: `En inglés hablado, have casi desaparece: would've, should've y must've suenan como una sola palabra. Aprende ese ritmo y entenderás y hablarás mucho más natural.`,
		intro: `Dieciocho frases para practicar cómo suenan de verdad las formas con have del nivel. Primero, would've, could've, should've, must've y might've: en una frase normal, have se reduce a «əv» y se pega al verbo anterior («udəv», «shudəv»). Segundo, had been («əd bin»): had es débil y been, corto. Tercero, el acento: lo llevan las palabras con contenido (el participio, el sustantivo), no el auxiliar. Cuarto, en las respuestas cortas So do I y Neither can I, el auxiliar sí lleva acento. Escucha cada frase y repítela entera, a la velocidad de la voz, sin separar las palabras.`,
		tips: [
			rule(`Have se debilita: «əv»`, `En would have, should have, must have y might have, la palabra have se dice «əv» (casi sin la h ni la a) y se une a la anterior: «udəv», «shudəv», «mastəv». Lo que suena fuerte es el participio: I should've CALLED. No pronuncies «ai shud jav».`, [[`We should've left earlier.`, `Deberíamos haber salido antes.`, `should've left`], [`He must've forgotten.`, `Debe de habérsele olvidado.`, `must've forgotten`]], [`En «We should've left», la palabra más fuerte es…`, `left`, `should've / we`, `El participio lleva el acento.`], { visual: pairs(`escrito`, `suena…`, [[`would have`, `«udəv»`], [`should have`, `«shudəv»`], [`must have`, `«mastəv»`], [`might have`, `«maitəv»`]], `Cuatro formas con have, pegadas al verbo.`) }),
			rule(`Had been, hadn't y I'd have`, `Had been se dice «əd bin» (had débil, been corta). En hadn't, la d casi no se oye. En I'd have called, I'd es «aid» y have, «əv»: «aidəv». Dilo de corrido, no palabra por palabra.`, [[`If I'd seen it, I'd have told you.`, `Si lo hubiera visto, te lo habría dicho.`, `I'd have told`], [`The bridge had been closed for weeks.`, `El puente había estado cerrado semanas.`, `had been closed`]], [`«I'd have told» suena…`, `«aidəv tould»`, `«ai would jav» / «ai jav tould»`, `I'd = «aid» y have = «əv».`]),
			rule(`So do I, neither can I`, `En las respuestas cortas, el auxiliar sí lleva acento: So DO I, neither CAN I. Pronuncia el auxiliar con fuerza (se repite lo que se dijo) y I débil: «sou DU ai». Y en las preguntas contadas, la entonación baja al final.`, [[`I'm tired. – So am I.`, `Estoy cansado. – Yo también.`, `So am I`], [`I haven't eaten. – Neither have I.`, `No he comido. – Yo tampoco.`, `Neither have I`]], [`En «So do I», se acentúa…`, `do`, `I / so`, `El auxiliar repite y lleva acento.`], { visual: pairs(`frase`, `acento`, [[`I should've called.`, `en called`], [`If I'd known…`, `en known`], [`So do I.`, `en do`], [`Neither can I.`, `en can`]], `El acento marca la palabra clave.`) })
		],
		recall: [`I'll, won't, I'd (A2) · have been, I'd, had (B1.1)`, `would've, should've, must've, I'd have, had been (hoy)`],
		remember: [`would've «udəv», should've «shudəv», must've «mastəv»: have = «əv».`, `Acento en el participio; en So do I, en el auxiliar.`],
		exam: `Pronunciar con claridad las formas cortas y mantener el ritmo de la frase es lo que se valora en una prueba oral de nivel intermedio.`,
		s: `I should've called her. | Debería haberla llamado.
You shouldn't have said that. | No deberías haber dicho eso.
We would've gone if we'd known. | Habríamos ido si lo hubiéramos sabido.
She could've won the race. | Podría haber ganado la carrera.
He must've left early. | Debe de haberse ido temprano.
They might've missed the train. | Quizá perdieron el tren.
It can't have been him. | No puede haber sido él.
If I had known, I'd have called you. | Si hubiera sabido, te habría llamado.
I wish I'd studied harder. | Ojalá hubiera estudiado más.
If only we hadn't left so late. | Ojalá no hubiéramos salido tan tarde.
The tank had been built in 1915. | El tanque se había construido en 1915.
By then, the tickets had been sold. | Para entonces las entradas ya se habían vendido.
I'll have finished by Friday. | Habré terminado para el viernes.
This time tomorrow, I'll be flying. | Mañana a esta hora estaré volando.
She asked me where I lived. | Me preguntó dónde vivía.
He asked if I had a car. | Me preguntó si tenía carro.
"I love jazz." – "So do I." | «Me encanta el jazz». – «A mí también».
"I can't swim." – "Neither can I." | «No sé nadar». – «Yo tampoco».`
	}),
	converse('en_b1_2_speak_check', '¿Qué habrías hecho tú?', {
		covers: ['enb12.reported-questions', 'enb12.reporting-verbs', 'enb12.third-conditional', 'enb12.regrets', 'enb12.past-deduction'],
		hook: `Una persona te cuenta una situación que salió mal y quiere saber qué habrías hecho tú. Da tu opinión, cuenta una historia tuya y habla de lo que lamentas.`,
		intro: `Una comprobación corta de la primera mitad del nivel. Una IA que tú elijas hace de un amigo que te cuenta un problema (un vuelo perdido, una entrevista rara, un carro que se estropea) y te pregunta qué habrías hecho tú. Responde con frases completas: If I had been you, I would have…; deduce qué pasó (it must have been…); cuenta qué te preguntaron o qué te dijeron la última vez que te pasó algo parecido (she asked me if…). Copias el mensaje, hablas en voz alta y vuelves con la puntuación. «Slower, please» y «Can you repeat that?» están siempre permitidos.`,
		tips: [
			rule(`Qué habrías hecho`, `Para decir qué habrías hecho en una situación del pasado usa if + had + participio, would have + participio: If I had been you, I would have called the airline. If I had known, I would have left earlier. Para un consejo tardío: You should have…`, [[`If I had been you, I would have called the airline.`, `Yo en tu lugar habría llamado a la aerolínea.`, `If I had been you,would have called`], [`You should have left earlier.`, `Deberías haber salido antes.`, `should have left`]], [`«Yo habría esperado»: I ____ have waited.`, `would`, `will / had`, `Would have + participio.`], { visual: pairs(`quieres decir`, `frase`, [[`yo habría…`, `I would have called.`], [`tú deberías haber…`, `You should have called.`], [`ojalá hubiera…`, `I wish I had called.`], [`debe de haber…`, `It must have been a mistake.`]], `Cuatro formas para hablar del pasado que no fue.`) }),
			rule(`Deduce qué pasó`, `Cuando no sabes qué pasó, deduce: It must have been a mistake (casi seguro). She might have forgotten (quizá). He can't have known (imposible). Añade tu razón: because the door was open, so…`, [[`It must have been a mistake.`, `Debe de haber sido un error.`, `must have been`], [`She might have forgotten about it.`, `Quizá se olvidó.`, `might have forgotten`]], [`«Quizá fue un error»: It ____ have been a mistake.`, `might`, `must / can't`, `Quizá: might have + participio.`]),
			rule(`Cuenta qué te dijeron o preguntaron`, `Para contar una conversación pasada, usa asked if / where y told me to / not to: The manager asked me if I could start on Monday. She told me not to worry. Recuerda: sin do ni inversión, y un paso atrás.`, [[`The manager asked me if I could start on Monday.`, `La gerente me preguntó si podía empezar el lunes.`, `asked me if I could`], [`She told me not to worry.`, `Me dijo que no me preocupara.`, `told me not to worry`]], [`Para contar una pregunta se usa…`, `asked if / where`, `said that / told that`, `Una pregunta contada: asked + if / where + sujeto + verbo.`])
		],
		vocab: `a problem = problema
a mistake = error
a decision = decisión
to regret = lamentar
to forget = olvidar
a delay = retraso
to cancel = cancelar
an opinion = opinión
a lesson = lección
by accident = por accidente
luckily = por suerte
in the end = al final`,
		remember: [`If + had + participio, would have + participio; should have; wish I had.`, `must / might / can't have + participio; asked if…, told me (not) to…`],
		exam: `Contar qué habrías hecho, deducir qué pasó y dar tu opinión con frases completas es la forma que tiene una prueba oral de nivel intermedio de medir el habla.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 5, minExchanges: 6,
		topic: `Un amigo te cuenta que perdió un vuelo o que tuvo una entrevista de trabajo desastrosa. Pregúntale qué pasó, deduce las razones (must have, might have), dile qué habrías hecho tú (If I had been you…), qué lamentas tú de una situación parecida y cuenta qué te preguntaron o te dijeron la última vez que te pasó algo así. Da tu opinión, no solo datos.`,
		practisePoints: [`Decir qué habrías hecho: If I had been you, I would have…`, `Deducir qué pasó con must have, might have y can't have`, `Hablar de lo que lamentas: I wish I had… / I should have… y contar una pregunta: She asked me if…`],
		scoringCriteria: [`forma bien un third conditional (if + had + participio, would have + participio)`, `usa must have, might have o can't have con un participio correcto`, `expresa un arrepentimiento con wish + had + participio o should have`, `cuenta una pregunta o una orden sin did ni inversión, y da su opinión`],
		targetVocabulary: [`If I had been you, I would have …`, `You should have …`, `I wish I had …`, `It must have been …`, `She asked me if …`, `He told me not to …`],
		priorityErrors: [`would have en la parte del if («If I would have known»)`, `olvidar have en must have / should have («She must gone»)`, `inversión o did en una pregunta contada («She asked me where did I live»)`]
	}),
];

export const scenes = {
	en_b1_2_read_valmeyer: 'a small new town of tidy houses and a school on top of a green hill in the Midwest, a wide brown river with flat fields far below in the distance, a family carrying boxes into a new house in the foreground, a truck, late afternoon light',
	en_b1_2_read_roanoke: 'an empty wooden settlement on a sandy island in the late 1500s, a few house frames taken apart, a tall wooden post with rough marks carved into it at the entrance of a log fence, an English explorer in old clothes holding a lantern and looking at it, a calm gray sea and an old sailing ship far away',
	en_b1_2_listen_missed_flight: 'a tired young man with a small suitcase talking to a woman friend at a small table in a bright airport cafe, two cups of coffee, a big window with an airplane parked outside in the background, an older woman in a coat reading at the next table',
	en_b1_2_read_molasses: 'a narrow brick street in an old American harbor neighborhood in 1919 covered in a thick brown sticky syrup up to the knees, people in long coats and hats helping each other through it, firefighters hosing the street with a big hose, a large broken round metal tank in the background',
	en_b1_2_listen_salon: 'a bright hair salon, a woman customer in a black cape with foil in her hair looking at a photo on her phone, a male stylist in an apron mixing a bowl of color behind a counter, a long mirror, a coat rack and a cup of coffee on a small table',
	en_b1_2_listen_interview: 'a bright bird house at a nature center with colorful parrots on branches, a woman manager in a green shirt sitting across a small table from a nervous young woman who is raising her hands to imitate a parrot, a tall ladder and a bucket of bird food nearby',
};
