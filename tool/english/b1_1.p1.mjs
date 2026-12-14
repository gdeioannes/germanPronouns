// English B1.1 · Life stories, first half. See BRIEF.md and BRIEF_B1.md.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs } from './lib.mjs';

const EXAM_READ = `Leer un texto con hechos y relatos y contestar sobre lo que dice, también entre líneas, es una tarea habitual de una prueba de lectura de nivel intermedio, y lo que haces al leer una noticia o un artículo.`;
const EXAM_LISTEN = `Seguir una entrevista o una conversación, captar los datos y entender lo que la gente quiere decir sin decirlo es una tarea típica de comprensión oral de nivel intermedio.`;

export const quizzes = [
	fill('en_b1_1_pp_continuous', 'Present perfect continuous', {
		covers: ['enb11.pp-continuous'],
		hook: `«Llevo dos horas esperando» no se dice con un verbo en presente, como en español, sino con have been + -ing.`,
		intro: `En español dices «espero desde las nueve» o «llevo dos años estudiando»: presente, o llevar + gerundio. En inglés se usa el present perfect continuous: have / has + been + verbo con -ing (I've been waiting). Sirve para algo que empezó en el pasado y sigue ahora, o que acaba de terminar y se nota. Se acompaña de for (cuánto tiempo) o since (desde cuándo), y la pregunta es How long have you been …? Un hispanohablante dice «I wait here since nine»: ese es el error.`,
		tips: [
			rule(`Have / has + been + -ing`, `Se forma con have o has, después been, después el verbo con -ing: I've been working, she has been waiting. Cuenta algo que empezó antes y sigue ahora. En español basta «llevo trabajando» o «trabajo desde»; en inglés, con for o since, nunca el presente solo.`, [[`I've been working here for two years.`, `Llevo dos años trabajando aquí.`, `'ve been working`], [`She has been waiting since nine.`, `Espera desde las nueve.`, `has been waiting`]], [`«Llevo una hora esperando»: I ____ for an hour.`, `'ve been waiting`, `wait / am waiting`, `Algo que empezó antes y sigue: have been + -ing.`], { trap: `«I wait here since nine» y «I am waiting since nine» están mal: con since o for se usa have been + -ing.`, visual: pairs(`español`, `inglés`, [[`llevo esperando`, `I've been waiting`], [`ella lleva viviendo`, `she has been living`], [`llevamos estudiando`, `we've been studying`], [`¿cuánto llevas esperando?`, `how long have you been waiting?`]], `«Llevar + gerundio» = have been + -ing.`) }),
			rule(`For o since`, `For + cuánto tiempo: for two hours, for ten years, for a long time. Since + desde cuándo (un momento): since nine, since 2019, since Monday, since I was a child. For responde «¿cuánto?»; since, «¿desde cuándo?».`, [[`I've lived here for ten years.`, `Vivo aquí desde hace diez años.`, `for ten years`], [`I've lived here since 2015.`, `Vivo aquí desde 2015.`, `since 2015`]], [`____ Monday: es un momento, no una duración.`, `since`, `for / during`, `Un punto en el tiempo lleva since.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.4, label: `since 2019`, de: `I started this job.` }, { at: -0.6, label: `for seven years`, de: `I have been doing it.` }] } }),
			rule(`La pregunta: How long…?`, `How long + have / has + sujeto + been + -ing: How long have you been waiting? How long has she been studying? La respuesta con for o since: For an hour. / Since eight. No se usa «since when» para esto.`, [[`How long have you been waiting?`, `¿Cuánto llevas esperando?`, `How long have you been waiting`], [`How long has it been raining?`, `¿Cuánto lleva lloviendo?`, `has it been raining`]], [`«¿Cuánto lleva viviendo aquí?»: How long ____ she been living here?`, `has`, `is / does`, `Con she: has + been + -ing.`]),
			rule(`Lo que acaba de terminar`, `También se usa para algo que acaba de terminar pero se ve: Your hands are dirty. What have you been doing? – I've been working in the garden. Aquí no hay for ni since: miras el resultado.`, [[`I'm tired. I've been running.`, `Estoy cansado. He estado corriendo.`, `'ve been running`], [`Why is your hair wet? – It's been raining.`, `¿Por qué tienes el pelo mojado? – Ha estado lloviendo.`, `been raining`]], [`Estás sudando y sin aliento: «I ____ running.»`, `'ve been`, `'m / was`, `Se ve el resultado de algo reciente: have been + -ing.`])
		],
		recall: [`I have lived here for two years (present perfect, A2)`, `I've been living here for two years (la actividad dura)`],
		remember: [`have / has + been + -ing, con for (cuánto) o since (desde cuándo).`, `How long have you been …? Nunca el presente solo con for ni since.`],
		vocab: `to wait for = esperar
a bus stop = parada de autobús
since = desde
for = durante, desde hace
lately = últimamente
all day = todo el día
out of breath = sin aliento
to look for = buscar
dirty = sucio
to learn = aprender`,
		table: { columns: [`afirmativa`, `negativa`, `pregunta`], rows: [[`I've been waiting`, `I haven't been waiting`, `Have I been waiting?`], [`she's been working`, `she hasn't been working`, `Has she been working?`], [`it's been raining`, `it hasn't been raining`, `Has it been raining?`], [`they've been living`, `they haven't been living`, `Have they been living?`]] },
		context: [`I've been working at the same bakery since 2019. My boss has been baking bread there for thirty years. How long have you been working here?`, `Trabajo en la misma panadería desde 2019. Mi jefe lleva treinta años horneando pan allí. ¿Cuánto llevas trabajando aquí?`],
		mistakes: [[`I am waiting here since nine.`, `I've been waiting here since nine.`, `Con since se usa have been + -ing, no el presente.`], [`I've been waiting for nine o'clock.`, `I've been waiting since nine o'clock.`, `Un momento del reloj lleva since; for es para una duración.`]],
		s: `I'm tired because I ____ since six this morning. | 've been working / have been working | work, am working, was worked | Estoy cansado porque llevo trabajando desde las seis de la mañana. | Desde un momento hasta ahora: have been + -ing.
Poor Ana is still at the bus stop. She ____ for twenty minutes. | has been waiting / 's been waiting | is waiting, waits, was wait | La pobre Ana sigue en la parada. Lleva veinte minutos esperando. | Sigue ahí ahora: has been + -ing con for.
Dan, ____ in Denver? | how long have you been living | - | Dan, ¿cuánto llevas viviendo en Denver? | Orden de la pregunta: how long + have you + been + -ing. | tiles: how, long, have, you, been, living, are
It ____ all day, and the streets are flooded. | has been raining / 's been raining | rains, is raining, was rain | Ha estado lloviendo todo el día y las calles están inundadas. | Todo el día y sigue el efecto: has been + -ing.
My eyes hurt. I ____ at a screen all day. | 've been looking / have been looking | look, am looking, was look | Me duelen los ojos. He estado mirando una pantalla todo el día. | Todo el día hasta ahora: have been + -ing.
Tom ____ the guitar since he was twelve. | has been playing / 's been playing | plays, is playing, was play | Tom toca la guitarra desde los doce años. | Since + momento del pasado: has been + -ing.
I've been working here ____ 2019. | since | for, from, during | Trabajo aquí desde 2019. | 2019 es un momento, no una duración: since.
We've been dating ____ three years. | for | since, from, during | Llevamos tres años saliendo. | Three years es una duración: for.
Hi, Maria! ____ for me? | how long have you been waiting | - | ¡Hola, María! ¿Cuánto llevas esperándome? | Se pregunta la duración: how long + have you + been + -ing. | tiles: how, long, have, you, been, waiting, did
You look so tired! ____ all night? | what have you been doing | - | ¡Qué cara de cansancio tienes! ¿Qué has estado haciendo toda la noche? | Pregunta con have you been + -ing: what have you been doing. | tiles: what, have, you, been, doing, did
She's out of breath because she ____. | has been running / 's been running | runs, is running, was run | Está sin aliento porque ha estado corriendo. | Se nota el resultado de algo reciente: has been + -ing.
I ____ for a new job for months, but nothing yet. | 've been looking / have been looking | look, am looking, was look | Llevo meses buscando un trabajo nuevo, pero todavía nada. | For months + sigue ahora: have been + -ing.
He's been teaching ____ the 1990s. | since | for, during, from | Da clases desde los años noventa. | The 1990s es un punto de partida: since.
The whole yard is white. ____ snowing? | how long has it been | - | Todo el patio está blanco. ¿Cuánto lleva nevando? | Con it va has: how long has it been + -ing. | tiles: how, long, has, it, been, is
Someone ____ my coffee! The cup is half empty. | has been drinking / 's been drinking | drinks, is drinking, was drink | ¡Alguien se ha estado tomando mi café! La taza está medio vacía. | Se ve el resultado: has been + -ing.
I've been ____ you all morning. Where were you? | calling | called, call, to call | Llevo toda la mañana llamándote. ¿Dónde estabas? | Después de been va el verbo con -ing: calling.
The kids ____ video games since lunch, so I'm turning off the Wi-Fi. | have been playing / 've been playing | play, are playing, were played | Los niños llevan jugando videojuegos desde el almuerzo, así que voy a apagar el wifi. | Since lunch y sigue ahora: have been + -ing.
I've been ____ to learn to swim for years, but I never have time. | trying | tried, try, to try | Llevo años intentando aprender a nadar, pero nunca tengo tiempo. | Been + -ing: trying.
Mia has been ____ since noon, so dinner smells great. | cooking | cooked, cook, to cook | Mia lleva cocinando desde el mediodía, así que la cena huele de maravilla. | Been + -ing: cooking.
We've been waiting ____ eight, so we're cold. | since | for, during, in | Llevamos esperando desde las ocho, así que tenemos frío. | Eight es un momento del reloj: since.`
	}),
	fill('en_b1_1_pp_simple_continuous', 'Simple or continuous', {
		covers: ['enb11.pp-simple-continuous'],
		hook: `«He leído tres libros» y «llevo todo el día leyendo» son dos frases distintas en inglés: una cuenta el resultado y la otra la actividad.`,
		intro: `El present perfect tiene dos formas. El simple (I've read) se fija en el resultado o en la cantidad: tres libros, cuatro maratones, ya está hecho. El continuous (I've been reading) se fija en la actividad y en cuánto dura, aunque no haya terminado. Pregunta clave: ¿cuántos? (simple) o ¿cuánto tiempo, qué estabas haciendo? (continuous). Hay una excepción importante: los verbos de estado (know, own, like, have = poseer) casi nunca van en continuous, igual que en español no dices «estoy conociendo a María desde hace años».`,
		tips: [
			rule(`Resultado o actividad`, `El simple dice qué se ha completado o cuánto hay: I've painted the bedroom. (ya está pintada). El continuous dice qué has estado haciendo, y el efecto se ve: I've been painting. (estoy manchado de pintura, quizá no he terminado).`, [[`I've painted the bedroom. Come and see it!`, `He pintado el dormitorio. ¡Ven a verlo!`, `'ve painted`], [`I've been painting all day.`, `Llevo todo el día pintando.`, `'ve been painting`]], [`El cuarto ya está terminado: I ____ it.`, `'ve painted`, `'ve been painting / paint`, `Resultado terminado: present perfect simple.`], { visual: pairs(`te fijas en…`, `usas`, [[`el resultado, lo terminado`, `I've written the report.`], [`la actividad, cuánto dura`, `I've been writing all day.`], [`una cantidad (how many)`, `I've written five emails.`], [`una duración (how long)`, `I've been writing for an hour.`]], `Simple = qué se ha hecho; continuous = qué has estado haciendo.`) }),
			rule(`How many o how long`, `How many / how much + simple: How many books have you read? How long + continuous: How long have you been reading? Si hay un número de cosas, usa el simple; con for / since y una actividad que sigue, el continuous.`, [[`How many emails have you written today?`, `¿Cuántos correos has escrito hoy?`, `have you written`], [`How long have you been writing?`, `¿Cuánto llevas escribiendo?`, `have you been writing`]], [`«¿Cuántas tazas de café has tomado hoy?»: How many cups of coffee ____ you had today?`, `have`, `have been / are`, `La cantidad pide el simple: have you had.`]),
			rule(`Verbos de estado: simple`, `Know, own, have (poseer), like, love, want, need, believe, belong no se usan en continuous. Se dice I've known her for years (no «I've been knowing»), she has owned this car since 2018, I've had this phone for three years.`, [[`I've known Maria for ten years.`, `Conozco a María desde hace diez años.`, `'ve known`], [`She has owned this car since 2018.`, `Tiene este carro desde 2018.`, `has owned`]], [`«Tengo este reloj desde 2015»: I ____ this watch since 2015.`, `'ve had`, `'ve been having / have`, `Have = poseer es un estado: simple.`], { trap: `Aunque el español use «desde hace», con know, own, like o have (tener) el inglés pide el simple: «I've been knowing» no existe.`, visual: pairs(`estado (simple)`, `actividad (continuous)`, [[`I've known her for years.`, `I've been seeing her every week.`], [`I've had this car since May.`, `I've been driving it all week.`], [`She's owned it for years.`, `She's been using it lately.`], [`We've liked it here.`, `We've been enjoying the weather.`]], `Estados a la izquierda; acciones a la derecha.`) }),
			rule(`Live y work: los dos valen`, `Con live, work, study y teach, los dos tiempos son posibles cuando hay for o since: I've lived here for ten years / I've been living here for ten years. El continuous suena algo más temporal. En los ejercicios, elige según el contexto.`, [[`I've worked here for three years.`, `Trabajo aquí desde hace tres años.`, `'ve worked`], [`I've been working here since May.`, `Trabajo aquí desde mayo.`, `'ve been working`]], [`Con know usas…`, `el simple`, `el continuous / ninguno`, `Know es un verbo de estado.`])
		],
		recall: [`I've lived here for two years. Have you ever been to Chicago? (A2)`, `I've been living here for two years. How many have you read? (hoy)`],
		remember: [`Resultado o cantidad: simple. Actividad o duración: continuous.`, `Know, own, have (poseer), like, love, want: simple, no continuous.`],
		vocab: `a thesis = tesis
a marathon = maratón
a driveway = entrada para el carro
to repair = reparar
to own = poseer
to belong = pertenecer
a report = informe
a country = país
so far = hasta ahora
to finish = terminar`,
		table: { columns: [`simple (resultado)`, `continuous (actividad)`], rows: [[`I've read three books.`, `I've been reading all day.`], [`She's run four marathons.`, `She's been running.`], [`He's painted the room.`, `He's been painting.`], [`We've known them for years.`, `(no existe)`]] },
		context: [`My neighbor has been fixing his car all morning. He has changed two tires, but he hasn't finished yet. I've known him for ten years, and he never gives up.`, `Mi vecino lleva toda la mañana arreglando su carro. Ya ha cambiado dos llantas, pero todavía no ha terminado. Lo conozco desde hace diez años y nunca se rinde.`],
		mistakes: [[`I've been knowing her for years.`, `I've known her for years.`, `Know es un verbo de estado: nunca continuous.`], [`I've been reading three books, and I liked all of them.`, `I've read three books, and I liked all of them.`, `Libros terminados y contados: se usa el simple.`]],
		s: `I ____ three books this month, and I liked all of them. | 've read / have read | 've been reading, was reading, am reading | Este mes he leído tres libros y me gustaron todos. | Tres libros terminados (una cantidad): present perfect simple.
I ____ all day, and my eyes are tired. | 've been reading / have been reading | 've read, read, am reading | Llevo todo el día leyendo y tengo los ojos cansados. | All day y efecto visible: continuous.
How many photos have you ____ today? | taken | been taking, took, take | ¿Cuántas fotos has tomado hoy? | How many pide el simple: taken.
I've ____ Carlos since college. | known | been knowing, knew, know | Conozco a Carlos desde la universidad. | Know es un verbo de estado: simple.
He has ____ this house since 2010. | owned | been owning, own, owns | Es dueño de esta casa desde 2010. | Own es un verbo de estado: simple.
The sandwich is gone! Someone has ____ it. | eaten | been eating, eat, ate | ¡El sándwich ha desaparecido! Alguien se lo ha comido. | El sándwich ya no está: resultado, simple.
You're covered in paint. – Yes, I've been ____ the kitchen. | painting | painted, paint, to paint | Estás lleno de pintura. – Sí, he estado pintando la cocina. | Se ve la actividad reciente: been + -ing.
Come and look! I've ____ the fence. | painted | been painting, paint, am painting | ¡Ven a mirar! He pintado la cerca. | Ya está terminado: simple.
Ben has been ____ his thesis for two years, and he still isn't done. | writing | written, wrote, write | Ben lleva dos años escribiendo su tesis y todavía no termina. | For two years y sin acabar: been + -ing.
Ben has ____ his thesis. He finished it last night. | written | been writing, writing, wrote | Ben ha escrito su tesis. La terminó anoche. | Ya terminó: simple.
I've always ____ that honesty matters. | believed | been believing, believing, believe | Siempre he creído que la honestidad importa. | Believe es un verbo de estado: simple.
She's been ____ for her keys for ten minutes. | looking | looked, look, to look | Lleva diez minutos buscando sus llaves. | For ten minutes y sigue: been + -ing.
How many countries have you ____? | visited | been visiting, visit, visiting | ¿Cuántos países has visitado? | How many: simple.
I've ____ this laptop for three years. It still works well. | had | been having, have, having | Tengo esta laptop desde hace tres años. Todavía funciona bien. | Have = poseer es un verbo de estado: had.
Dad has been ____ the sink all morning. The kitchen floor is full of tools. | fixing | fixed, fix, been fix | Papá lleva toda la mañana arreglando el fregadero. El piso de la cocina está lleno de herramientas. | All morning y sigue: been + -ing.
Dana has ____ five half marathons so far. | run | been running, ran, running | Dana ha corrido cinco medios maratones hasta ahora. | Five half marathons es una cantidad: simple.
No lunch for me, thanks. I've already ____. | eaten | been eating, ate, eat | Para mí no hay almuerzo, gracias. Ya he comido. | Ya hecho: simple.
They've been ____ for a new apartment since March. | looking | looked, look, to look | Llevan desde marzo buscando un apartamento nuevo. | Since March y sigue: been + -ing.
I've ____ Jake's sister twice. | met | been meeting, meet, been met | He conocido a la hermana de Jake dos veces. | Twice cuenta veces: simple.
Why are you out of breath? – I've been ____ up the stairs. | running | run, ran, to run | ¿Por qué estás sin aliento? – He estado corriendo escaleras arriba. | Actividad reciente que se nota: been + -ing.`
	}),
	listen('en_b1_1_listen_lighthouse', 'The man at the lighthouse', {
		covers: ['enb11.pp-continuous', 'enb11.pp-simple-continuous'],
		hook: `Walt lleva doce años en un faro del lago Michigan. Cuenta cuánto tiempo lleva, qué ha cambiado y por qué solo enciende la luz los fines de semana.`,
		intro: `Una presentadora de radio entrevista a Walt, un jubilado que da visitas guiadas en un faro. Vas a oír mucho present perfect: las cosas que lleva haciendo (I've been giving tours), las que han cambiado (we've had more visitors) y las que nunca ha hecho (I've never heard wind like that). Escucha primero para saber de qué va y luego para cazar los números: años, visitantes y escalones. Hay dos o tres preguntas que piden leer entre líneas: lo que Walt quiere decir sin decirlo.`,
		tips: [
			rule(`For y since te dan el dato`, `Cuando oyes for, te dicen cuánto: for twelve years, for three years. Con since, desde cuándo: since I retired. Apunta el número o el momento que sigue, porque es el dato de muchas preguntas.`, [[`We've been restoring the lamp for three years.`, `Llevamos tres años restaurando la lámpara.`, `for three years`], [`I've been here since I retired.`, `Estoy aquí desde que me jubilé.`, `since I retired`]], [`«Since I retired» responde a…`, `desde cuándo`, `cuánto tiempo / cuántos`, `Since da el punto de partida.`]),
			rule(`Lo que no dicen: inferir`, `A veces la respuesta no está en una frase, sino en dos. Si Walt dice «my wife says I should stop, but I keep climbing», no dice que le guste, pero se entiende. Pregúntate: ¿qué quiere decir?`, [[`My wife says I should stop, but I keep climbing.`, `Mi mujer dice que debería dejarlo, pero sigo subiendo.`, `I keep climbing`], [`"Volunteering" is a big word.`, `«Voluntario» es una palabra grande.`, `a big word`]], [`«I keep climbing» significa…`, `sigue subiendo`, `dejó de subir / nunca sube`, `Keep + -ing = seguir haciendo algo.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.4, label: `12 years ago`, de: `Walt retired and started the tours.` }, { at: -1.2, label: `3 years ago`, de: `They began restoring the lamp.` }, { at: -0.4, label: `this year`, de: `More than ten thousand visitors.` }] } }),
			rule(`Números en el audio`, `Los números suenan parecidos: thirteen y thirty, fourteen y forty. En thirteen, fourteen… el acento va en el final (thir-TEEN); en thirty, forty, en el principio (THIR-ty). Ninety-four son dos palabras: ninety + four.`, [[`There are ninety-four steps.`, `Hay noventa y cuatro escalones.`, `ninety-four`], [`More than ten thousand visitors.`, `Más de diez mil visitantes.`, `ten thousand`]], [`«Ninety-four» se escribe…`, `94`, `49 / 904`, `Ninety = 90, four = 4.`])
		],
		vocab: `a lighthouse = faro
a volunteer = voluntario
a tour = visita guiada
to polish = sacar brillo
brass = latón
a shipping company = naviera
to retire = jubilarse
a lamp = lámpara
a storm = tormenta
knees = rodillas
a step = escalón
to guide = guiar`,
		remember: [`for = cuánto tiempo; since = desde cuándo.`, `Algunas respuestas hay que deducirlas de lo que dicen entre líneas.`],
		exam: EXAM_LISTEN,
		speakers: { Nina: 'female', Walt: 'male' },
		passageTitle: 'The man at the lighthouse',
		text: `Nina: Today's guest has been volunteering at a lighthouse on Lake Michigan for twelve years. Welcome, Walt.
Walt: Thanks, Nina. "Volunteering" is a big word. I give tours and I polish the brass. That's about it.
Nina: How long have you been giving tours?
Walt: Since I retired. Before that, I worked for a shipping company in Chicago. I've always loved the lake.
Nina: What has changed in twelve years?
Walt: A lot. We had about two thousand visitors a summer when I started. This year we've had more than ten thousand.
Nina: Why so many?
Walt: People have been posting photos online. And we've been restoring the old lamp for three years. It finally works again. We turn it on at night, but only on weekends.
Nina: Why only on weekends?
Walt: It takes two people to run it, and most of our volunteers work during the week.
Nina: Have you ever stayed there overnight?
Walt: Once, during a storm in October. I've never heard wind like that. I didn't sleep at all.
Nina: Is the job hard?
Walt: The stairs! There are ninety-four, and my knees have been complaining for years. My wife says I should stop, but I keep climbing.
Nina: What do you tell visitors?
Walt: That this tower has been guiding ships for more than a hundred years. And nobody has ever asked me to stop talking about it.`,
		tr: `Nina: El invitado de hoy lleva doce años de voluntario en un faro del lago Michigan. Bienvenido, Walt.
Walt: Gracias, Nina. «Voluntario» es una palabra grande. Hago visitas guiadas y saco brillo al latón. Eso es todo.
Nina: ¿Cuánto llevas haciendo las visitas?
Walt: Desde que me jubilé. Antes trabajaba para una naviera en Chicago. Siempre me ha encantado el lago.
Nina: ¿Qué ha cambiado en doce años?
Walt: Mucho. Cuando empecé teníamos unos dos mil visitantes cada verano. Este año hemos tenido más de diez mil.
Nina: ¿Por qué tantos?
Walt: La gente ha estado publicando fotos en internet. Y llevamos tres años restaurando la lámpara antigua. Por fin funciona otra vez. La encendemos de noche, pero solo los fines de semana.
Nina: ¿Por qué solo los fines de semana?
Walt: Hacen falta dos personas para manejarla, y la mayoría de nuestros voluntarios trabajan entre semana.
Nina: ¿Alguna vez te has quedado allí a pasar la noche?
Walt: Una vez, durante una tormenta en octubre. Nunca he oído un viento así. No dormí nada.
Nina: ¿El trabajo es duro?
Walt: ¡Las escaleras! Son noventa y cuatro escalones y mis rodillas llevan años quejándose. Mi esposa dice que debería dejarlo, pero sigo subiendo.
Nina: ¿Qué cuentas a los visitantes?
Walt: Que esta torre lleva más de cien años guiando barcos. Y nadie me ha pedido nunca que deje de hablar de ella.`,
		q: `How long has Walt been volunteering at the lighthouse? | two years | *twelve years | thirty years || Nina dice «for twelve years». || ¿Cuánto tiempo lleva Walt de voluntario en el faro?
On which lake is the lighthouse? | *Lake Michigan | Lake Superior | Lake Erie || «a lighthouse on Lake Michigan». || ¿En qué lago está el faro?
What does Walt do at the lighthouse? | *He gives tours and polishes brass. | He fixes old boats at the harbor. | He lives there all year. || «I give tours and I polish the brass.» || ¿Qué hace Walt en el faro?
What was Walt's job before he retired? | He was a teacher. | He was a sailor on a small boat. | *He worked for a shipping company. || «I worked for a shipping company in Chicago.» || ¿A qué se dedicaba Walt antes de jubilarse?
Why does Walt say "Volunteering is a big word"? | He is paid a lot. | *His work is simple. | He works every day. || Dice «That's about it»: su trabajo es sencillo. || ¿Por qué dice Walt que «voluntario» es una palabra grande?
How many visitors came this year? | about two thousand | *more than ten thousand | about a hundred || «This year we've had more than ten thousand.» || ¿Cuántos visitantes han venido este año?
Why are there more visitors now? | The lighthouse is bigger. | The tickets are free. | *People have posted photos online. || «People have been posting photos online.» || ¿Por qué hay más visitantes ahora?
How long have they been restoring the lamp? | *for three years | for twelve years | since last week || «we've been restoring the old lamp for three years». || ¿Cuánto llevan restaurando la lámpara?
When do they turn the lamp on? | every night | *only on weekends | only in summer || «only on weekends». || ¿Cuándo encienden la lámpara?
Why only then? | The lamp is broken and nobody can fix it. | *It needs two people, and the volunteers work during the week. | Visitors do not come on weekdays, only on weekends. || «It takes two people to run it, and most of our volunteers work during the week.» || ¿Por qué solo entonces?
When did Walt stay overnight in the lighthouse? | *during a storm in October | on a summer weekend | on the first night || «Once, during a storm in October.» || ¿Cuándo pasó Walt una noche en el faro?
Why didn't Walt sleep that night? | *The wind was very loud. | The bed was bad. | He was working. || «I've never heard wind like that. I didn't sleep at all.» || ¿Por qué no durmió Walt esa noche?
What is hard about the job? | the visitors | the cold | *the ninety-four steps || «The stairs! There are ninety-four.» || ¿Qué es lo difícil del trabajo?
What can we understand about Walt from «I keep climbing»? | *He wants to continue. | He is going to stop soon. | He hates the stairs. || Su mujer dice que lo deje, pero él sigue subiendo: le gusta. || ¿Qué se entiende de Walt por «I keep climbing»?
What does the last sentence tell us about Walt? | He talks too little about it. | *He loves to talk about the lighthouse. | Visitors are bored by his stories. || «Nobody has ever asked me to stop talking about it»: habla mucho de él con gusto. || ¿Qué nos dice la última frase sobre Walt?`
	}),
	fill('en_b1_1_past_perfect', 'Past perfect', {
		covers: ['enb11.past-perfect'],
		hook: `«Cuando llegamos, el tren ya había salido»: el pretérito pluscuamperfecto español se traduce casi palabra por palabra con had + participio.`,
		intro: `Aquí el español te ayuda: «había salido» es had left. El past perfect (had + participio) cuenta lo que pasó antes de otro momento del pasado: primero el tren salió, después llegamos. Es igual para todas las personas (I had, she had, they had), se contrae a 'd (she'd left) y la negativa es hadn't. Va con by the time, already, never … before y when. La trampa es mezclarlo con el present perfect: have left habla de ahora; had left, de un pasado anterior.`,
		tips: [
			rule(`Had + participio`, `Had no cambia: I had, you had, she had, they had. Después va el participio: had left, had seen, had eaten. Negativa: hadn't left. Pregunta: Had you left? Contraída: I'd left, she'd already gone.`, [[`The train had already left.`, `El tren ya había salido.`, `had already left`], [`She hadn't eaten all day.`, `No había comido en todo el día.`, `hadn't eaten`]], [`«Ya había salido»: it ____ already left.`, `had`, `has / did`, `Un pasado anterior lleva had + participio.`], { trap: `«I didn't had» y «she had went» están mal: la negativa es hadn't + participio, y después de had va el participio (gone), no el pasado (went).`, visual: pairs(`español`, `inglés`, [[`había salido`, `had left`], [`no había comido`, `hadn't eaten`], [`ya habíamos llegado`, `we had already arrived`], [`¿habías estado?`, `had you been?`]], `El pluscuamperfecto español: había + participio = had + participio.`) }),
			rule(`Primero y después`, `Hay dos hechos en el pasado. El que pasó antes va en past perfect; el que pasó después, en past simple: When we got to the station (después), the train had left (antes). Dibuja la línea del tiempo.`, [[`When I woke up, the snow had melted.`, `Cuando me desperté, la nieve se había derretido.`, `had melted`], [`She had never seen snow before she moved here.`, `Nunca había visto nieve antes de mudarse aquí.`, `had never seen`]], [`El hecho más antiguo va en…`, `past perfect`, `present perfect / present`, `Lo anterior: had + participio.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `ahora` }, marks: [{ at: -2.2, label: `1st`, de: `The train had left.` }, { at: -1, label: `2nd`, de: `We got to the station.` }] } }),
			rule(`Palabras que lo avisan`, `By the time (para cuando), already (ya), never … before (nunca … antes), just (acababa de), yet en negativas (todavía no): By the time we arrived, the movie had started. When we arrived, it hadn't started yet.`, [[`By the time we arrived, the movie had started.`, `Para cuando llegamos, la película había empezado.`, `By the time,had started`], [`The concert hadn't started yet.`, `El concierto todavía no había empezado.`, `hadn't started yet`]], [`Con «by the time» el hecho anterior va en…`, `past perfect`, `present perfect / future`, `By the time + pasado → had + participio.`]),
			rule(`Participios irregulares y preguntas`, `Mira bien el participio: go → gone, take → taken, grow → grown, eat → eaten, lose → lost, begin → begun. Pregunta: Had you ever been there? Respuesta corta: Yes, I had. / No, I hadn't.`, [[`Had you ever been to Boston before that trip?`, `¿Habías estado alguna vez en Boston antes de ese viaje?`, `Had you ever been`], [`Somebody had taken my umbrella.`, `Alguien se había llevado mi paraguas.`, `had taken`]], [`«Se había ido»: she had ____.`, `gone`, `went / go`, `Después de had va el participio: gone.`], { visual: pairs(`infinitivo`, `participio`, [[`go`, `gone`], [`take`, `taken`], [`grow`, `grown`], [`eat`, `eaten`], [`lose`, `lost`], [`begin`, `begun`]], `Seis participios que se confunden con el pasado.`) })
		],
		recall: [`She has left. (present perfect: ahora)`, `She had left before I arrived. (past perfect: antes de otro pasado)`],
		remember: [`had + participio: lo que pasó antes de otro momento del pasado.`, `Negativa hadn't; después de had, el participio (gone, no went).`],
		vocab: `a station = estación
a concert = concierto
popcorn = palomitas
an umbrella = paraguas
a beard = barba
snow = nieve
to melt = derretirse
a trip = viaje
to lose = perder
to recognize = reconocer
to arrive = llegar
already = ya`,
		table: { columns: [`afirmativa`, `negativa`, `pregunta`], rows: [[`I had left (I'd left)`, `I hadn't left`, `Had I left?`], [`she had gone (she'd gone)`, `she hadn't gone`, `Had she gone?`], [`we had finished`, `we hadn't finished`, `Had we finished?`], [`they had eaten`, `they hadn't eaten`, `Had they eaten?`]] },
		context: [`By the time I got to the airport, my flight had already left. I was upset because I hadn't checked the time. I had never missed a flight before.`, `Para cuando llegué al aeropuerto, mi vuelo ya había salido. Estaba molesto porque no había mirado la hora. Nunca había perdido un vuelo.`],
		mistakes: [[`When I arrived, the train has left.`, `When I arrived, the train had left.`, `Un pasado anterior a otro pasado: had + participio, no have.`], [`She had went home.`, `She had gone home.`, `Después de had va el participio: gone.`]],
		s: `By the time we got to the stop, the bus ____. | had left / 'd left | left, has left, was leaving | Para cuando llegamos a la parada, el autobús ya se había ido. | By the time + pasado: lo anterior va en had + participio.
When the movie started, we ____ already bought popcorn. | had / 'd | have, were, did | Cuando empezó la película, ya habíamos comprado palomitas. | Comprar fue anterior a empezar: had + participio.
Lola was amazed by the ocean. She had never ____ it before. | seen | saw, see, been seeing | Lola se quedó asombrada con el océano. Nunca lo había visto. | Never … before en el pasado: had never + participio (seen).
I was nervous because I ____ never flown before. | had / 'd | have, was, did | Estaba nervioso porque nunca había volado. | Un pasado anterior: had never flown.
We were hungry because we ____ eaten since breakfast. | hadn't / had not | haven't, weren't, hasn't | Teníamos hambre porque no habíamos comido desde el desayuno. | La negativa del pasado anterior: hadn't + participio.
The meeting ____ already started when Paul arrived. | had | has, is, did | La reunión ya había empezado cuando llegó Paul. | Empezar fue antes de llegar: had + participio.
I called Ben at nine, but he had already ____ to bed. | gone | went, go, been going | Llamé a Ben a las nueve, pero ya se había acostado. | Después de had va el participio: gone.
Our car wasn't in the driveway. Someone had ____ it. | taken | took, take, been taking | Nuestro carro no estaba en la entrada. Alguien se lo había llevado. | Participio de take: taken.
She didn't recognize him; he had ____ a beard. | grown | grew, grow, growing | No lo reconoció; se había dejado barba. | Participio de grow: grown.
I had never ____ sushi before I moved to California. | eaten | ate, eat, been eating | Nunca había comido sushi antes de mudarme a California. | Had never + participio: eaten.
We found our seats, and the show hadn't started ____. | yet | already, ever, never | Encontramos nuestros asientos y la función todavía no había empezado. | En una negativa, «todavía no» es yet.
She had lived in Texas ____ ten years before she moved to Ohio. | for | since, during, from | Había vivido en Texas diez años antes de mudarse a Ohio. | Ten years es una duración: for.
It was my first time in New York. I ____ been there before. | hadn't | haven't, wasn't, didn't | Era mi primera vez en Nueva York. No había estado antes. | Un pasado anterior en negativa: hadn't been.
Why was she crying? She ____ her phone on the train. | had lost / 'd lost | has lost, was losing, loses | ¿Por qué lloraba? Había perdido su teléfono en el tren. | La razón es anterior: had + participio.
____ you ever driven in snow before that winter? | Had | Have, Did, Were | ¿Habías manejado alguna vez en la nieve antes de ese invierno? | Pregunta en past perfect: Had + sujeto + participio.
When I got home, my brother ____ the whole cake! | had finished / 'd finished | has finished, was finishing, finishes | Cuando llegué a casa, mi hermano se había terminado todo el pastel. | Terminar fue antes de llegar: had finished.
The movie was strange. I ____ the book first. | had read / 'd read | have read, was reading, am reading | La película era rara. Antes había leído el libro. | Leer fue anterior a ver la película: had read.
By the time he arrived, we ____ everything. | had eaten / 'd eaten | ate, have eaten, were eating | Para cuando llegó, nos lo habíamos comido todo. | By the time + pasado: había comido = had eaten.
Nobody was home. They ____ left for the airport. | had / 'd | have, were, did | No había nadie en casa. Se habían ido al aeropuerto. | Se habían ido antes: had + participio.
He didn't know the news because nobody ____ told him. | had | has, was, did | No sabía la noticia porque nadie se la había contado. | Contárselo era anterior: had + participio.`
	}),
	fill('en_b1_1_narrative', 'The tenses of a story', {
		covers: ['enb11.narrative'],
		hook: `Para contar una historia en inglés combinas tres pasados, como el indefinido, el imperfecto y el pluscuamperfecto del español. Cada uno tiene su trabajo.`,
		intro: `En una historia hay hechos, escena de fondo y cosas que pasaron antes. Los hechos van en past simple (I opened the door), el fondo y lo que estaba ocurriendo en past continuous (it was raining, I was walking) y lo anterior en past perfect (I had forgotten my keys). Es casi lo que haces en español con «abrí», «llovía» y «había olvidado». La diferencia: el inglés no tiene un imperfecto único; los hábitos del pasado se dicen con used to o would, y la acción en curso con was / were + -ing. While y when te ayudan a ordenar.`,
		tips: [
			rule(`Tres tiempos, tres trabajos`, `Past simple: lo que pasó, uno detrás de otro (I opened the door, I saw a box). Past continuous: el fondo o lo que estaba pasando (it was raining, people were waiting). Past perfect: lo que había pasado antes (I had left my keys).`, [[`It was raining when I left the house.`, `Llovía cuando salí de casa.`, `was raining,left`], [`I couldn't get in because I had left my keys inside.`, `No pude entrar porque había dejado las llaves dentro.`, `had left`]], [`El fondo de la escena, lo que estaba pasando: «people ____ outside».`, `were waiting`, `waited / had waited`, `Una acción en curso en el fondo: past continuous.`], { visual: pairs(`tiempo`, `trabajo`, [[`past simple`, `los hechos, uno tras otro`], [`past continuous`, `el fondo y lo que estaba pasando`], [`past perfect`, `lo que ya había pasado antes`]], `Los tres pasados de una historia.`) }),
			rule(`Una acción interrumpida: when y while`, `Una acción larga (past continuous) es interrumpida por otra corta (past simple): I was cooking when the phone rang. While se une a la acción larga: While I was cooking, the phone rang. When se une a la acción corta.`, [[`I was walking home when it started to rain.`, `Iba caminando a casa cuando empezó a llover.`, `was walking,started`], [`While we were eating, the lights went out.`, `Mientras comíamos, se fue la luz.`, `were eating,went out`]], [`____ I was cooking, the phone rang. (mientras)`, `While`, `When / Before`, `While va con la acción larga.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `ahora` }, marks: [{ at: -2.2, label: `was cooking`, de: `a long action` }, { at: -1.2, label: `rang`, de: `a short action` }] } }),
			rule(`Antes o después: past perfect`, `Si lo que cuentas pasó antes del punto de la historia, usa had + participio: When I got home, my sister had eaten the whole pizza. By the time y never … before piden past perfect.`, [[`When I got home, my sister had eaten the whole pizza.`, `Cuando llegué a casa, mi hermana se había comido toda la pizza.`, `got,had eaten`], [`He was nervous. He had never given a speech before.`, `Estaba nervioso. Nunca había dado un discurso.`, `had never given`]], [`Primero ocurrió A, después B: A va en…`, `past perfect`, `past simple / present`, `El hecho anterior va en past perfect.`]),
			rule(`Conectores para ordenar`, `First, then, after that, later, suddenly, in the end, finally: te ayudan a seguir el orden. Suddenly y then van con past simple: Suddenly, the lights went out. Con el fondo usa while o as.`, [[`First I called him. Then I waited.`, `Primero lo llamé. Después esperé.`, `First,Then`], [`In the end, we found the keys.`, `Al final encontramos las llaves.`, `In the end`]], [`Un hecho inesperado: «____, the lights went out.»`, `Suddenly`, `Usually / Often`, `Suddenly = de repente: un hecho en past simple.`])
		],
		recall: [`I was walking. I lived there. She had left. (A2 + B1.1)`, `Una historia mezcla los tres pasados.`],
		remember: [`Past simple: hechos; past continuous: fondo; past perfect: lo anterior.`, `While + acción larga; when + acción corta.`],
		vocab: `suddenly = de repente
to slip = resbalar
a noise = ruido
the power = la electricidad
to go out = apagarse
a thief = ladrón
a fire alarm = alarma de incendios
a key = llave
to break in = entrar por la fuerza
a road = camino, carretera
everyone = todos
in the end = al final`,
		table: { columns: [`tiempo`, `ejemplo`, `sirve para`], rows: [[`past simple`, `I opened the door.`, `hechos`], [`past continuous`, `It was raining.`, `fondo, acción en curso`], [`past perfect`, `I had lost my key.`, `lo anterior`], [`while / when`, `While I was cooking, the phone rang.`, `acción larga y corta`]] },
		context: [`It was raining when I left work. I was walking to the bus stop when I realized I had left my umbrella on my desk. Suddenly, a stranger stopped and offered me his.`, `Llovía cuando salí del trabajo. Iba caminando a la parada cuando me di cuenta de que había dejado el paraguas en el escritorio. De repente, un desconocido se detuvo y me ofreció el suyo.`],
		mistakes: [[`While I cooked, the phone rang.`, `While I was cooking, the phone rang.`, `Una acción en curso interrumpida va en past continuous.`], [`I was open the door.`, `I opened the door.`, `was + -ing o el pasado simple: nunca was + verbo base.`]],
		s: `While Tom ____ the dishes, he dropped a glass. | was washing | had washed, is washing, has washed | Mientras Tom lavaba los platos, se le cayó un vaso. | Acción larga con while: past continuous.
I was jogging in the park when I ____ a strange noise. | heard | had heard, was hearing, hear | Estaba trotando en el parque cuando oí un ruido extraño. | La acción corta que interrumpe: past simple.
The room was dark. Somebody ____ already turned off the lights. | had / 'd | has, was, did | La habitación estaba oscura. Alguien ya había apagado las luces. | Already + pasado anterior a la escena: had + participio.
It was a sunny day, and the children ____ in the park. | were playing | had played, are playing, have played | Era un día soleado y los niños estaban jugando en el parque. | El fondo de la escena: past continuous.
I ____ the news when the power went out. | was watching | had watched, am watching, have watched | Estaba viendo las noticias cuando se fue la luz. | Acción en curso interrumpida: past continuous.
By the time we got to the party, most people ____ home. | had gone | have gone, go, are going | Para cuando llegamos a la fiesta, la mayoría ya se había ido a casa. | By the time + pasado: lo anterior en past perfect.
She ____ for the bus when she saw an old friend. | was waiting | had waited, has waited, waits | Esperaba el autobús cuando vio a un viejo amigo. | Acción en curso interrumpida por saw.
Mike couldn't get in because he had ____ his keys at work. | left | leave, leaving, leaves | Mike no pudo entrar porque se había dejado las llaves en el trabajo. | La razón es anterior: had + participio (left).
We were all chatting quietly. ____, the lights went out. | Suddenly | Usually, Always, Often | Estábamos todos charlando en voz baja. De repente se fue la luz. | Un hecho inesperado en past simple: Suddenly.
We ____ a movie when the fire alarm went off. | were watching | had watched, watch, have watched | Estábamos viendo una película cuando sonó la alarma de incendios. | Acción en curso interrumpida: past continuous.
I didn't answer the phone because I ____ in the shower. | was | were, had, am | No contesté el teléfono porque estaba en la ducha. | Una situación en curso en ese momento: was.
We looked everywhere for the cat. ____, we found her asleep in the laundry basket. | In the end | Usually, Always, Often | Buscamos al gato por todas partes. Al final lo encontramos dormido en el cesto de la ropa. | In the end = al final: cierra la historia en past simple.
The thief ____ through the window and grabbed a laptop. | came in | was coming in, had come in, comes in | El ladrón entró por la ventana y agarró una computadora portátil. | Dos hechos seguidos de la historia: past simple.
Everyone ____ when the thief came in. | was sleeping | had slept, sleep, are sleeping | Todos dormían cuando entró el ladrón. | Fondo en curso interrumpido: past continuous.
He knew the road well because he ____ driven there many times. | had / 'd | has, was, did | Conocía bien la carretera porque había manejado por ella muchas veces. | Lo anterior a la escena: had + participio.
First I ____ the door, then the dog ran out. | opened | was opening, had opened, open | Primero abrí la puerta y luego el perro salió corriendo. | First … then: dos hechos seguidos, past simple.
It ____ when we got to the stadium, so we bought ponchos. | was raining | had rained, is raining, rains | Llovía cuando llegamos al estadio, así que compramos ponchos. | La situación del fondo: past continuous.
When we got back from the trip, we ____ that somebody had broken in. | found | had found, were finding, find | Cuando volvimos del viaje, descubrimos que alguien había entrado. | El hecho principal: past simple; lo anterior, had broken in.
She was very nervous. She had never ____ in public before. | sung | sang, sing, singing | Estaba muy nerviosa. Nunca había cantado en público. | Had never + participio: sung.
While Dad was driving, Mom ____ a map. | was reading | had read, reads, is reading | Mientras papá conducía, mamá leía un mapa. | Dos acciones en curso a la vez: past continuous.`
	}),
	read('en_b1_1_read_box', 'The man who mailed himself to freedom', {
		covers: ['enb11.past-perfect', 'enb11.narrative'],
		hook: `En 1849 un hombre esclavizado en Virginia se envió a sí mismo por correo en una caja de madera. Una historia verdadera, contada con los tiempos del pasado.`,
		intro: `Henry Brown nació en la esclavitud y ideó una fuga increíble: viajar dentro de una caja de madera hasta una ciudad donde sería libre. El texto está contado con los tres pasados que acabas de ver: hechos en past simple, escena de fondo en past continuous y lo anterior en past perfect. Lee primero la historia entera sin parar; después busca en cada pregunta la frase que la responde. Algunas preguntas piden entender lo que el texto sugiere sin decirlo. Es una historia dura, pero real, y termina bien.`,
		tips: [
			rule(`Quién hizo qué, y cuándo`, `Una historia real tiene fechas y orden. Mira los verbos: los hechos principales van en past simple (he climbed, they closed, it arrived). Lo que había pasado antes va en past perfect (his wife had been sold). Así sabes qué fue primero.`, [[`His wife and children had been sold.`, `Su esposa y sus hijos habían sido vendidos.`, `had been sold`], [`His friends closed the lid.`, `Sus amigos cerraron la tapa.`, `closed`]], [`«had been sold» habla de algo que pasó…`, `antes de que decidiera huir`, `después de la fuga / durante el viaje`, `Had + participio = anterior al punto de la historia.`], { visual: { kind: `moves`, caption: `La historia, en orden.`, moves: [{ label: `1848`, de: [`His family was sold away.`] }, { label: `March 1849`, de: [`He climbed into the box.`] }, { label: `27 hours`, de: [`Wagon, train, steamboat.`] }, { label: `Philadelphia`, de: [`He opened the lid: «How do you do, gentlemen?»`] }] } }),
			rule(`Entre líneas`, `Hay cosas que el texto no dice con todas las letras. «He decided that he had nothing left to lose» significa que ya no tenía nada más que perder y no le importaba el riesgo. Pregúntate por qué actúan así los personajes.`, [[`He had nothing left to lose.`, `No le quedaba nada que perder.`, `nothing left to lose`], [`At first, nobody inside moved.`, `Al principio nadie se movió dentro.`, `nobody inside moved`]], [`«Nothing left to lose» sugiere que…`, `el riesgo ya no lo detenía`, `tenía mucho dinero / le gustaba el riesgo`, `Si no pierdes nada más, arriesgas más.`]),
			rule(`Medidas y palabras de EE. UU.`, `La caja medía unos tres pies de largo (feet; un pie son unos 30 cm, así que casi un metro). Express mail era un servicio de envíos rápido. Antislavery es «contra la esclavitud»: un activista antislavery quería abolirla.`, [[`The box was about three feet long.`, `La caja medía unos tres pies de largo.`, `three feet long`], [`He sent it by express mail.`, `Lo envió por correo expreso.`, `express mail`]], [`Three feet son aproximadamente…`, `un metro`, `tres metros / tres centímetros`, `Un pie son unos 30 cm: tres pies, casi 90 cm.`])
		],
		vocab: `slavery = esclavitud
a slaveholder = esclavista
a tobacco factory = fábrica de tabaco
a wooden box = caja de madera
a lid = tapa
an escape = fuga
express mail = correo expreso
a wagon = carreta
a steamboat = barco de vapor
upside down = boca abajo
to survive = sobrevivir
freedom = libertad`,
		remember: [`Past simple = hechos; past perfect = lo anterior.`, `Lee entre líneas: nothing left to lose = el riesgo ya no importa.`],
		exam: EXAM_READ,
		passageTitle: 'The man who mailed himself to freedom',
		text: `Henry Brown was born into slavery in Virginia, and as a young man he worked in a tobacco factory in Richmond. In 1848, his life changed forever. His wife and children had been sold to a slaveholder in North Carolina, and Brown knew he would probably never see them again. He decided that he had nothing left to lose, and he began to plan an escape.

His plan was strange. With the help of friends, he had a wooden box made. It was about three feet long, so small that he had to curl up inside. In March 1849, Brown climbed inside with a little water and a few small holes for air. His friends closed the lid, wrote the address of an antislavery friend in Philadelphia on it, and sent it by express mail. Philadelphia was in a free state, and that was where Brown wanted to go.

The journey took about twenty-seven hours. The box traveled by wagon, train and steamboat. Although a label said "This side up," workers sometimes turned it upside down, and Brown had to stay in that position for a long time. He could not move or call for help.

When the box finally arrived, members of the Anti-Slavery Society opened it carefully. At first, nobody inside moved. Then Brown sat up and said, "How do you do, gentlemen?" He had survived.

After that, Henry Brown became known as Henry "Box" Brown. He gave speeches about slavery, and in 1850, after a new law made the North less safe for people who had escaped, he moved to England, where he kept telling his story.`,
		tr: `Henry Brown nació en la esclavitud en Virginia, y de joven trabajó en una fábrica de tabaco de Richmond. En 1848, su vida cambió para siempre. Su esposa y sus hijos habían sido vendidos a un esclavista de Carolina del Norte, y Brown sabía que probablemente no volvería a verlos. Decidió que ya no le quedaba nada que perder y empezó a planear una fuga.

Su plan era extraño. Con la ayuda de amigos, mandó hacer una caja de madera. Medía unos tres pies de largo, tan pequeña que tuvo que acurrucarse dentro. En marzo de 1849, Brown se metió con un poco de agua y unos pequeños agujeros para el aire. Sus amigos cerraron la tapa, escribieron en ella la dirección de un amigo antiesclavista de Filadelfia y la enviaron por correo expreso. Filadelfia estaba en un estado libre, y allí quería ir Brown.

El viaje duró unas veintisiete horas. La caja viajó en carreta, en tren y en barco de vapor. Aunque una etiqueta decía «This side up» (este lado hacia arriba), los trabajadores a veces la ponían boca abajo, y Brown tuvo que quedarse en esa posición durante mucho tiempo. No podía moverse ni pedir ayuda.

Cuando la caja por fin llegó, miembros de la Sociedad Antiesclavista la abrieron con cuidado. Al principio nadie dentro se movió. Entonces Brown se sentó y dijo: «¿Cómo están, caballeros?». Había sobrevivido.

Después, Henry Brown pasó a ser conocido como Henry «Box» Brown. Dio discursos sobre la esclavitud y, en 1850, cuando una nueva ley hizo el norte menos seguro para quienes habían escapado, se mudó a Inglaterra, donde siguió contando su historia.`,
		q: `Where was Henry Brown born? | *in Virginia | in Pennsylvania | in North Carolina || «Henry Brown was born into slavery in Virginia.» || ¿Dónde nació Henry Brown?
Where did he work as a young man? | *in a tobacco factory in Richmond | on a farm outside Richmond | on a steamboat on the James River || «he worked in a tobacco factory in Richmond». || ¿Dónde trabajó de joven?
What had happened to his wife and children by 1848? | They had escaped. | *They had been sold. | They had died. || «His wife and children had been sold to a slaveholder in North Carolina.» || ¿Qué les había pasado a su esposa y sus hijos en 1848?
What does «nothing left to lose» tell us about Brown? | He was very rich. | He was afraid of the risk. | *He was ready to take any risk. || Si no te queda nada, arriesgas todo. || ¿Qué dice de Brown «nothing left to lose»?
How big was the box? | as big as a room | about ten feet long | *about three feet long || «It was about three feet long, so small that he had to curl up inside.» || ¿Qué tamaño tenía la caja?
What did Brown take into the box? | a lot of food | a map | *a little water and a few holes for air || «with a little water and a few small holes for air». || ¿Qué llevó Brown dentro de la caja?
Why did his friends write an address on the box? | *so it would go to Philadelphia | to hide it | to sell it || Querían que llegara a Filadelfia. || ¿Por qué escribieron una dirección en la caja?
Why did Brown want to go to Philadelphia? | It was close to his home. | His family lived there. | *It was in a free state. || «Philadelphia was in a free state, and that was where Brown wanted to go.» || ¿Por qué quería ir Brown a Filadelfia?
How long did the journey take? | *about twenty-seven hours | about two hours | about two weeks || «The journey took about twenty-seven hours.» || ¿Cuánto duró el viaje?
How did the box travel? | by plane and car | only by train | *by wagon, train and steamboat || «by wagon, train and steamboat». || ¿Cómo viajó la caja?
Why was the label «This side up» not enough? | *Workers sometimes turned the box upside down. | Nobody could read it. | It was in another language. || «Although a label said "This side up," workers sometimes turned it upside down.» || ¿Por qué no bastaba la etiqueta?
Why did the members of the Anti-Slavery Society open the box carefully? | The box was very old. | They wanted to keep the wood. | *They did not know if he was alive. || «At first, nobody inside moved.» No sabían si estaba vivo. || ¿Por qué abrieron la caja con cuidado?
What did Brown say when he sat up? | «Thank you, friends.» | *«How do you do, gentlemen?» | nothing || «Brown sat up and said, "How do you do, gentlemen?"» || ¿Qué dijo Brown al sentarse?
What did Brown do in 1850? | *He moved to England. | He returned to Virginia. | He went to North Carolina. || «he moved to England, where he kept telling his story». || ¿Qué hizo Brown en 1850?
Why did he move to England? | He was bored. | *The North was less safe for people who had escaped. | He wanted to be a sailor. || «a new law made the North less safe for people who had escaped». || ¿Por qué se mudó a Inglaterra?`
	}),
	fill('en_b1_1_would_used_to', 'Would, used to, be used to, get used to', {
		covers: ['enb11.would-used-to'],
		hook: `«Solía vivir en Texas» y «estoy acostumbrado a vivir en Texas» se parecen en inglés, pero no son lo mismo: used to + verbo no es be used to + -ing.`,
		intro: `Para hablar de cómo eran las cosas antes, el inglés tiene dos herramientas. Used to + verbo sirve para costumbres y estados del pasado que ya no existen (I used to live in Texas). Would + verbo sirve solo para costumbres repetidas, nunca para estados (every summer we would visit my grandma). Y hay una trampa muy común: be used to + -ing significa «estar acostumbrado a» y get used to + -ing es «acostumbrarse a». Se parecen a used to, pero no tienen nada que ver con el pasado: I'm used to getting up early.`,
		tips: [
			rule(`Used to + verbo base: antes sí, ahora no`, `Used to + verbo base habla de algo que pasaba o era así antes y ya no: I used to smoke. She used to be shy. Sirve para hábitos y para estados. Negativa y pregunta: didn't use to / Did you use to…? (sin la d final).`, [[`I used to live in Texas.`, `Antes vivía en Texas.`, `used to live`], [`Did you use to play the piano?`, `¿Tocabas el piano antes?`, `use to play`]], [`«Antes vivía aquí»: I ____ live here.`, `used to`, `am used to / use to`, `Antes sí, ahora no: used to + verbo.`], { trap: `Con did o didn't, la d desaparece: «Did you use to…?» y «I didn't use to…», no «Did you used to».`, visual: pairs(`español`, `inglés`, [[`solía vivir`, `I used to live`], [`antes era tímida`, `she used to be shy`], [`no solía gustarme`, `I didn't use to like it`], [`¿solías jugar?`, `did you use to play?`]], `«Solía» = used to + verbo base.`) }),
			rule(`Would: solo para costumbres`, `Would + verbo base sirve para acciones que se repetían: Every summer we would visit my grandma. Hace falta que ya esté claro que hablas del pasado. No sirve para estados: no se dice «I would live in Texas» ni «she would be shy». Para estados, solo used to.`, [[`Every summer, we would visit my grandma.`, `Cada verano visitábamos a mi abuela.`, `would visit`], [`I used to have a dog.`, `Antes tenía un perro.`, `used to have`]], [`Un estado («antes sabía francés»): I ____ know French.`, `used to`, `would / am used to`, `Know es un estado: used to, no would.`], { visual: pairs(`tipo`, `puedes usar`, [[`costumbre repetida`, `used to o would`], [`estado (live, be, have, know)`, `solo used to`], [`un hecho único`, `past simple (ni used to ni would)`], [`algo de ahora`, `be used to + -ing`]], `Would no sirve para estados.`) }),
			rule(`Be used to + -ing: estar acostumbrado`, `Be used to + -ing (o un sustantivo) significa «estar acostumbrado a», y habla del presente (o de un momento): I'm used to getting up early. El verbo siguiente lleva -ing, porque to es una preposición. Negativa: I'm not used to the noise.`, [[`I'm used to getting up early.`, `Estoy acostumbrado a levantarme temprano.`, `'m used to getting`], [`He isn't used to driving in snow.`, `No está acostumbrado a manejar con nieve.`, `isn't used to driving`]], [`«Estoy acostumbrado a trabajar de noche»: I'm used to ____ at night.`, `working`, `work / worked`, `To es una preposición: después va el verbo con -ing.`]),
			rule(`Get used to + -ing: acostumbrarse`, `Get used to + -ing es el proceso de acostumbrarse: It took me a month to get used to driving on the right. En el pasado, got used to; en el presente continuo, I'm getting used to.`, [[`I'm slowly getting used to the food.`, `Poco a poco me voy acostumbrando a la comida.`, `getting used to`], [`She got used to the cold in a year.`, `Se acostumbró al frío en un año.`, `got used to`]], [`«Me estoy acostumbrando»: I'm ____ used to it.`, `getting`, `get / got`, `Presente continuo + used to: getting used to.`], { visual: pairs(`inglés`, `español`, [[`I used to run.`, `Antes corría.`], [`I'm used to running.`, `Estoy acostumbrado a correr.`], [`I'm getting used to running.`, `Me estoy acostumbrando a correr.`], [`I got used to running.`, `Me acostumbré a correr.`]], `Cuatro formas parecidas con sentidos distintos.`) })
		],
		recall: [`I used to play soccer. (A2: used to)`, `I'm used to playing soccer. / I'm getting used to it. (hoy)`],
		remember: [`used to + verbo: antes sí, ahora no; would solo con costumbres, no con estados.`, `be / get used to + -ing: estar acostumbrado / acostumbrarse.`],
		vocab: `a farm = granja
shy = tímido
a pancake = panqueque, tortita
to get up = levantarse
the noise = el ruido
a night shift = turno de noche
glasses = gafas, lentes
a vegetarian = vegetariano
the heat = el calor
to smoke = fumar
a habit = costumbre
to get used to = acostumbrarse a`,
		table: { columns: [`forma`, `significa`, `ejemplo`], rows: [[`used to + verbo`, `antes sí, ahora no`, `I used to live in Utah.`], [`would + verbo`, `costumbre repetida`, `We would swim every morning.`], [`be used to + -ing`, `estar acostumbrado`, `I'm used to the noise.`], [`get used to + -ing`, `acostumbrarse`, `I'm getting used to the cold.`]] },
		context: [`I used to live in Arizona, so the winters here were a shock. Every morning I would scrape ice off my car. Now I'm used to driving in snow, but I'm still getting used to the dark afternoons.`, `Antes vivía en Arizona, así que los inviernos de aquí fueron un golpe. Cada mañana rascaba el hielo del carro. Ahora estoy acostumbrado a manejar con nieve, pero todavía me estoy acostumbrando a las tardes oscuras.`],
		mistakes: [[`I'm used to get up early.`, `I'm used to getting up early.`, `Después de be used to va el verbo con -ing.`], [`I would live in Boston when I was a child.`, `I used to live in Boston when I was a child.`, `Would no se usa con estados como live.`]],
		s: `When I was a kid, we ____ every summer at my grandma's farm. | would stay / used to stay | are used to stay, got used to stay, use to stay | De niño, pasábamos cada verano en la granja de mi abuela. | Una costumbre repetida del pasado: would o used to.
My family ____ in Ohio, but now we live in Maine. | used to live | would live, am used to live, got used to live | Mi familia vivía en Ohio, pero ahora vivimos en Maine. | Un estado del pasado: used to, no would.
She ____ very shy, but now she loves talking to people. | used to be | would be, is used to be, was used to be | Antes era muy tímida, pero ahora le encanta hablar con la gente. | Un estado del pasado: used to be.
My dad ____ the radio every morning while he shaved. | would turn on / used to turn on | is turning on, was used to turn on, use to turn on | Mi padre ponía la radio cada mañana mientras se afeitaba. | Una costumbre del pasado: would o used to.
I'm not used to ____ up so early. | getting | get, got, to get | No estoy acostumbrado a levantarme tan temprano. | Be used to + -ing: getting.
It took me weeks to get used to ____ my coffee without sugar. | drinking | drink, drank, to drink | Me costó semanas acostumbrarme a tomar el café sin azúcar. | Get used to + -ing: drinking.
He's from Alaska, so he's used to ____ in the cold. | working | work, worked, to work | Es de Alaska, así que está acostumbrado a trabajar en el frío. | Be used to + -ing: working.
I ____ eat meat, but now I'm a vegetarian. | used to | am used to, got used to, would used to | Antes comía carne, pero ahora soy vegetariano. | Algo que ya no haces: used to + verbo.
I didn't ____ like spicy food, but now I love it. | use to | used to, would, am used to | Antes no me gustaba la comida picante, pero ahora me encanta. | Después de didn't, used to pierde la d: use to.
____ you use to have long hair when you were in college? | Did | Do, Were, Would | ¿Antes tenías el pelo largo cuando estabas en la universidad? | Pregunta en pasado: did + use to (sin la d final).
Living in Miami was hard at first, but now I'm ____ used to the humidity. | getting | get, got, to get | Vivir en Miami fue difícil al principio, pero ahora me voy acostumbrando a la humedad. | Un proceso que avanza ahora: I'm getting used to.
After two winters in Chicago, I'm finally used to ____ a heavy coat. | wearing | wear, wore, to wear | Después de dos inviernos en Chicago, por fin estoy acostumbrado a llevar un abrigo grueso. | Be used to + -ing: wearing.
When she first moved to New York, she couldn't sleep because of the noise. Now she ____ it. | is used to / 's used to | used to, would, was used to | Cuando se mudó a Nueva York, no podía dormir por el ruido. Ahora ya está acostumbrada. | Estar acostumbrada, ahora: is used to.
My grandpa ____ a small boat when I was little. | used to have | would have, am used to have, got used to have | Mi abuelo tenía un bote pequeño cuando yo era niño. | Have (poseer) es un estado: used to have.
Every winter we ____ skating on the lake near our house. | would go / used to go | were used to go, got used to go, use to go | Cada invierno íbamos a patinar al lago cerca de casa. | Una costumbre repetida: would o used to.
It's my first night shift, so I'm not used to ____ awake at night. | staying | stay, stayed, to stay | Es mi primer turno de noche, así que no estoy acostumbrado a estar despierto de noche. | Be used to + -ing: staying.
He got used to ____ with his new glasses after a few days. | seeing | see, saw, to see | Se acostumbró a ver con sus lentes nuevos después de unos días. | Get used to + -ing: seeing.
It took me a year to ____ used to the heat in Phoenix. | get | got, getting, gets | Me costó un año acostumbrarme al calor de Phoenix. | Después de to va el verbo base: get used to.
In the 1980s, kids ____ a lot more outside than today. | would play / used to play | are used to play, got used to play, are playing | En los años ochenta los niños jugaban mucho más fuera que hoy. | Una costumbre del pasado: would o used to.
My phone is new, so I'm still getting used ____ the big screen. | to | at, with, for | Mi teléfono es nuevo, así que todavía me estoy acostumbrando a la pantalla grande. | La preposición de get used es to.`
	}),
	listen('en_b1_1_listen_winter', 'My first Minnesota winter', {
		covers: ['enb11.would-used-to'],
		hook: `Camila es de Panamá y vive en Minnesota. Cuenta qué le costó más del invierno y a qué se ha acostumbrado ya.`,
		intro: `Dos compañeros de trabajo hablan un día de diez grados bajo cero. Camila llegó de Panamá hace dos años y ahora se acostumbra al invierno del norte de Estados Unidos. Vas a oír las cuatro formas del ejercicio anterior: used to (antes), would (cada día), be used to (estar acostumbrada) y get used to (acostumbrarse). Escucha una vez para entender qué fue lo difícil y otra para anotar qué cosas ya no le molestan. Una o dos preguntas piden deducir lo que Camila siente sin decirlo.`,
		tips: [
			rule(`Antes y ahora`, `En el audio hay dos épocas: el pasado de Camila en Panamá (I used to wear sandals) y su vida de hoy (I'm used to the snow). Si oyes used to + verbo, es cómo era antes; si oyes I'm used to + algo, es cómo está ahora.`, [[`In Panama I used to wear sandals all year.`, `En Panamá llevaba sandalias todo el año.`, `used to wear`], [`Now I'm used to the snow.`, `Ahora estoy acostumbrada a la nieve.`, `I'm used to`]], [`«I used to wear sandals» habla de…`, `un hábito que ya no tiene`, `lo que lleva ahora / un plan`, `Used to + verbo = antes sí, ahora no.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.4, label: `in Panama`, de: `I used to wear sandals.` }, { at: -1.2, label: `first winter`, de: `I wasn't used to the dark.` }, { at: -0.4, label: `now`, de: `I'm getting used to it.` }] } }),
			rule(`Would y -ing: las costumbres`, `Would + verbo cuenta algo que repetía cada día (I would leave work and it was already night). Después de be / get used to, oirás verbos con -ing: getting used to driving. No te confundas: to es una preposición.`, [[`Every morning I would stand at the bus stop.`, `Cada mañana me quedaba de pie en la parada.`, `would stand`], [`I'm getting used to staying in.`, `Me estoy acostumbrando a quedarme en casa.`, `getting used to staying`]], [`«Every morning I would stand» es…`, `una costumbre del pasado`, `un plan / algo de ahora`, `Would + verbo repetido = hábito pasado.`]),
			rule(`Cifras y grados`, `En Estados Unidos la temperatura se dice en grados Fahrenheit: minus ten (−10 °F) son unos −23 °C. Y la hora: four-thirty = 4:30. Escucha el número y el signo: minus ten es mucho más frío que ten.`, [[`It's minus ten outside.`, `Hace diez grados bajo cero.`, `minus ten`], [`The sun sets at about four-thirty.`, `El sol se pone hacia las cuatro y media.`, `four-thirty`]], [`«Minus ten» significa…`, `diez grados bajo cero`, `diez grados / cien grados`, `Minus = menos: por debajo de cero.`])
		],
		vocab: `a winter = invierno
the dark = la oscuridad
to set = ponerse (el sol)
boots = botas
a skyway = pasarela cubierta entre edificios
a bus stop = parada de autobús
ice skating = patinaje sobre hielo
a snowstorm = tormenta de nieve
to shake = temblar
miserable = muy mal, desdichado
to miss = echar de menos
quiet = silencio, tranquilo`,
		remember: [`used to + verbo = antes; would = costumbre repetida; be / get used to + -ing = acostumbrarse.`, `Minus ten = diez grados bajo cero (Fahrenheit en EE. UU.).`],
		exam: EXAM_LISTEN,
		speakers: { Dave: 'male', Camila: 'female' },
		passageTitle: 'My first Minnesota winter',
		text: `Dave: Camila, it's minus ten outside. How are you doing?
Camila: Honestly, I'm getting used to it. Two years ago I was miserable. In Panama I used to wear sandals all year.
Dave: What was the hardest part?
Camila: The dark. The sun sets at about four-thirty in December, and I wasn't used to that. I would leave work and it was already night.
Dave: And the cold?
Camila: The cold I can handle, if I dress well. My first winter, every morning I would stand at the bus stop and count the minutes.
Dave: What helped?
Camila: Real boots. And the skyways. Some buildings downtown are connected, so you can walk between them without going outside.
Dave: Is there anything you miss?
Camila: Walking after dinner. At home we used to walk to the ice cream shop every night. Here, I'm used to staying in after dark.
Dave: So what do you do now?
Camila: I've started ice skating on Saturdays. It took me three months to get used to falling down.
Dave: Ha! And the snow?
Camila: Now I'm used to driving in it. And I even like the quiet after a snowstorm. Next year I'm going to buy skis.
Dave: You see? You're becoming a real Minnesotan.
Camila: Please don't say that. I still use two blankets, and I still hate the wind.`,
		tr: `Dave: Camila, afuera hay diez grados bajo cero. ¿Cómo estás?
Camila: Sinceramente, me estoy acostumbrando. Hace dos años estaba desesperada. En Panamá llevaba sandalias todo el año.
Dave: ¿Qué fue lo más difícil?
Camila: La oscuridad. En diciembre el sol se pone hacia las cuatro y media y yo no estaba acostumbrada. Salía del trabajo y ya era de noche.
Dave: ¿Y el frío?
Camila: El frío lo aguanto, si me abrigo bien. Mi primer invierno, cada mañana me quedaba parada en la parada del autobús contando los minutos.
Dave: ¿Qué te ayudó?
Camila: Unas botas de verdad. Y las pasarelas cubiertas. Algunos edificios del centro están conectados, así que puedes ir de uno a otro sin salir a la calle.
Dave: ¿Echas de menos algo?
Camila: Caminar después de cenar. En casa caminábamos a la heladería todas las noches. Aquí ya estoy acostumbrada a quedarme en casa cuando oscurece.
Dave: ¿Y qué haces ahora?
Camila: He empezado a patinar sobre hielo los sábados. Tardé tres meses en acostumbrarme a caerme.
Dave: ¡Ja! ¿Y la nieve?
Camila: Ahora ya estoy acostumbrada a manejar en la nieve. Y hasta me gusta el silencio después de una tormenta de nieve. El año que viene voy a comprarme unos esquís.
Dave: ¿Ves? Te estás convirtiendo en una verdadera habitante de Minnesota.
Camila: Por favor, no digas eso. Todavía uso dos mantas y todavía odio el viento.`,
		q: `Where does Camila come from? | *from Panama | from Mexico | from Minnesota || «In Panama I used to wear sandals all year.» || ¿De dónde es Camila?
How cold is it today? | *ten degrees below zero | ten degrees above zero | zero degrees || «it's minus ten outside». || ¿Qué temperatura hace hoy?
How does Camila feel about winter now? | She hates it completely. | *She is slowly getting used to it. | She loves it already. || «I'm getting used to it.» || ¿Cómo se siente Camila con el invierno ahora?
What did she wear in Panama? | *sandals | boots | skis || «I used to wear sandals all year.» || ¿Qué llevaba en Panamá?
What was the hardest part of winter? | the cold | the snow | *the dark || «The dark. The sun sets at about four-thirty.» || ¿Qué fue lo más difícil del invierno?
What was it like when she left work in December? | *It was already night. | The bus was late. | It was snowing. || «I would leave work and it was already night.» || ¿Cómo era cuando salía del trabajo en diciembre?
What did she do at the bus stop every morning? | She read a book. | She talked to Dave. | *She stood and counted the minutes. || «every morning I would stand at the bus stop and count the minutes». || ¿Qué hacía en la parada cada mañana?
What helped Camila? | a car | a warm hat | *boots and the skyways || «Real boots. And the skyways.» || ¿Qué la ayudó?
What is a skyway? | a kind of bus | a ski track | *a walkway between buildings || «Some buildings downtown are connected, so you can walk between them.» || ¿Qué es un skyway?
What did Camila use to do in Panama after dinner? | *She walked to an ice cream shop. | She stayed home. | She went skating. || «At home we used to walk to the ice cream shop every night.» || ¿Qué hacía en Panamá después de cenar?
What does she do on Saturdays now? | go skiing | go shopping | *go ice skating || «I've started ice skating on Saturdays.» || ¿Qué hace ahora los sábados?
How long did it take her to get used to falling down? | three weeks | *three months | three years || «It took me three months to get used to falling down.» || ¿Cuánto tardó en acostumbrarse a caerse?
Why does she say «Please don't say that»? | *She doesn't feel like a real Minnesotan yet. | She doesn't like Dave. | She wants to leave the city. || Todavía usa dos mantas y odia el viento: no se siente de allí. || ¿Por qué dice «Please don't say that»?
What can we understand about Camila's life in Minnesota? | She wants to go home immediately. | *She misses some things but is adapting. | She has no problems at all. || Echa de menos caminar de noche, pero patina y piensa comprar esquís. || ¿Qué se entiende de la vida de Camila en Minnesota?`
	}),
	fill('en_b1_1_second_conditional', 'Second conditional', {
		covers: ['enb11.second-conditional'],
		hook: `«Si tuviera dinero, viajaría»: el subjuntivo del español se convierte en un simple pasado en inglés, y el condicional en would.`,
		intro: `El second conditional habla de cosas imaginarias o poco probables: «Si tuviera más dinero, viajaría por el mundo». Se forma con if + past simple en una parte y would + verbo base en la otra. Aunque lleva pasado, habla del presente o del futuro: es el pasado de la irrealidad. Para un hispanohablante es fácil de entender y fácil de equivocar: en español la parte del si lleva subjuntivo (tuviera), y en inglés no existe el subjuntivo, solo el pasado (had). El error típico es poner would después de if: «If I would have money» está mal.`,
		tips: [
			rule(`If + pasado, would + verbo`, `La parte del if va en past simple (If I had, If she lived), y el resultado con would + verbo base (I would travel). Habla de algo imaginario. No uses would después de if.`, [[`If I had more money, I would travel the world.`, `Si tuviera más dinero, viajaría por el mundo.`, `had,would travel`], [`If she lived here, she would visit us.`, `Si viviera aquí, nos visitaría.`, `lived,would visit`]], [`«Si tuviera tiempo, leería más»: If I ____ time, I would read more.`, `had`, `would have / have`, `La parte del if va en past simple.`], { trap: `«If I would have money» es el error más frecuente: la parte del if lleva past simple (If I had), nunca would.`, visual: { kind: `bracket`, columns: [`if + past simple`, `would + verbo`], hot: [0], caption: `El pasado va con if; would va en el resultado.`, rows: [{ cells: [`If I had more time,`, `I would read more.`], en: `Si tuviera más tiempo, leería más.` }, { cells: [`If she lived here,`, `she would visit us.`], en: `Si viviera aquí, nos visitaría.` }, { cells: [`If we won the lottery,`, `we would buy a house.`], en: `Si ganáramos la lotería, compraríamos una casa.` }] } }),
			rule(`If I were…: were para todas las personas`, `En la parte del if, el verbo to be suele ser were para todas las personas: If I were rich, if he were here, if it were warmer. Así se escribe en inglés formal; was se oye mucho en la conversación, pero were es la forma que se enseña. If I were you = «yo en tu lugar».`, [[`If I were you, I would call him.`, `Yo en tu lugar, lo llamaría.`, `If I were you`], [`If it were warmer, we could go swimming.`, `Si hiciera más calor, podríamos ir a nadar.`, `If it were`]], [`«Yo en tu lugar»: If I ____ you…`, `were`, `am / be`, `If I were you: la fórmula para dar un consejo.`]),
			rule(`Would, could, might en el resultado`, `Would = lo haría seguro (en la imaginación). Could = podría. Might = quizá. If I had a boat, I could fish every weekend. If she had time, she might help. Pregunta: What would you do if…? Respuesta corta: I would. / I wouldn't.`, [[`If I had a boat, I could fish every weekend.`, `Si tuviera un bote, podría pescar cada fin de semana.`, `could fish`], [`What would you do if you won the lottery?`, `¿Qué harías si ganaras la lotería?`, `What would you do,won`]], [`«Quizá me ayudaría»: she ____ help me.`, `might`, `will / does`, `Might = quizá, posibilidad.`], { visual: pairs(`palabra`, `quiere decir`, [[`would`, `lo haría (seguro)`], [`could`, `podría (capacidad)`], [`might`, `quizá lo haría`], [`wouldn't`, `no lo haría`]], `Cuatro grados de certeza en el resultado.`) }),
			rule(`Primer o segundo condicional`, `Primer condicional: algo posible (If it rains, we'll stay home). Segundo: algo imaginario o improbable (If I won a million, I'd buy an island). Los dos llevan una parte if y una de resultado, pero el tiempo cambia: presente + will contra pasado + would.`, [[`If I win, I will celebrate.`, `Si gano, lo celebraré.`, `win,will celebrate`], [`If I won a million, I would buy an island.`, `Si ganara un millón, compraría una isla.`, `won,would buy`]], [`Algo imaginario: «If I ____ a million…»`, `won`, `win / will win`, `Una situación imaginaria pide past simple.`], { visual: pairs(`tipo`, `forma`, [[`posible`, `if + presente, will + verbo`], [`imaginario`, `if + pasado, would + verbo`], [`consejo`, `If I were you, I would…`], [`pregunta`, `What would you do if…?`]], `Elige la forma según lo real que sea.`) })
		],
		recall: [`If it rains, we'll stay home. (A2: primer condicional)`, `If I had more time, I would read more. (hoy: lo imaginario)`],
		remember: [`If + past simple, would + verbo base; nunca would después de if.`, `If I were you…: were para todas las personas.`],
		vocab: `the lottery = la lotería
an island = isla
a raise = aumento de sueldo
a boat = bote, barco
to quit = dejar, renunciar
an apology = disculpa
patient = paciente
loud = ruidoso
anywhere = en cualquier lugar
to complain = quejarse
to offer = ofrecer
a promotion = ascenso`,
		table: { columns: [`parte if`, `resultado`], rows: [[`If I had more money,`, `I would travel.`], [`If she were here,`, `she would help.`], [`If we lived downtown,`, `we could walk to work.`], [`If it weren't so loud,`, `I might sleep.`]] },
		context: [`If I won the lottery, I would quit my job and buy a small boat. I could fish every day, and I might even learn to sail. But if I were you, I wouldn't tell my boss yet.`, `Si ganara la lotería, dejaría mi trabajo y compraría un bote pequeño. Podría pescar todos los días, y quizá hasta aprendería a navegar. Pero yo en tu lugar no se lo diría todavía a mi jefe.`],
		mistakes: [[`If I would have money, I would travel.`, `If I had money, I would travel.`, `Después de if va past simple, no would.`], [`If I am you, I would call him.`, `If I were you, I would call him.`, `Para dar un consejo se dice If I were you.`]],
		s: `If I ____ more money, I would travel the world. | had | have, would have, will have | Si tuviera más dinero, viajaría por el mundo. | La parte del if va en past simple: had.
If she ____ a car, she would drive to work. | had | has, would have, will have | Si tuviera carro, iría manejando al trabajo. | Situación imaginaria: past simple en el if.
____, I'd talk to the manager first. | if I were you | - | Yo en tu lugar, hablaría primero con el gerente. | La fórmula del consejo: if I were you, con were aunque sea «yo». | tiles: if, I, were, you, was
I ____ a bigger apartment if I got a raise. | would rent / 'd rent / could rent | rent, will rent, rented | Alquilaría un apartamento más grande si me subieran el sueldo. | El resultado imaginario lleva would + verbo.
What ____ if you lost your keys? | would you do | - | ¿Qué harías si perdieras tus llaves? | Pregunta del segundo condicional: would + sujeto + verbo. | tiles: would, you, do, did
If it ____ sunnier, we could eat outside today. | were | is, will be, would be | Si hubiera más sol, podríamos comer afuera hoy. | Situación irreal en el if: were.
The forecast says rain tomorrow. If it rains, we ____ the picnic. | will cancel / 'll cancel | would cancel, cancelled, cancel | El pronóstico dice que lloverá. Si llueve, cancelaremos el picnic. | Algo posible (el pronóstico lo dice): primer condicional, will + verbo.
If she ____ more patient, she might be a better teacher. | were | is, will be, would be | Si fuera más paciente, quizá sería mejor profesora. | Situación irreal: if + were.
If I had a garden, I ____ grow tomatoes. | would / could / 'd | will, can, am | Si tuviera un jardín, plantaría tomates. | Resultado imaginario: would o could + verbo.
If the pay were better, I wouldn't ____ this job. | quit | quits, quitting, to quit | Si el sueldo fuera mejor, no dejaría este trabajo. | Después de would va el verbo base: quit.
If you ____ in my place, what would you do? | were | are, be, would be | Si estuvieras en mi lugar, ¿qué harías? | Situación irreal: if you were.
If we had a bigger kitchen, we ____ have more friends over. | would / 'd / could | will, did, are | Si tuviéramos una cocina más grande, invitaríamos a más amigos. | Resultado imaginario: would + verbo.
I'd be happier ____ so much. | if I didn't work | - | Sería más feliz si no trabajara tanto. | La parte del if va en past simple, negativa: if + I + didn't + verbo. | tiles: if, I, didn't, work, don't
If he ____ so loud, the neighbors wouldn't complain. | weren't | isn't, wouldn't be, won't be | Si no fuera tan ruidoso, los vecinos no se quejarían. | Situación irreal negativa: weren't.
If I could fly, I ____ to Hawaii every weekend. | would fly / 'd fly | will fly, flew, fly | Si pudiera volar, volaría a Hawái cada fin de semana. | Resultado imaginario: would + verbo.
If it didn't rain so much here, I ____ outside more. | would be / 'd be | will be, am, was | Si no lloviera tanto aquí, estaría más tiempo afuera. | Resultado imaginario: would + be.
Would you take the job if they ____ you more money? | offered | offer, would offer, will offer | ¿Aceptarías el trabajo si te ofrecieran más dinero? | La parte del if va en past simple: offered.
If I ____ the answer, I would tell you. | knew | know, would know, will know | Si supiera la respuesta, te la diría. | La parte del if va en past simple: knew.
If you studied more, you ____ pass the exam easily. | would / 'd / could | will, did, are | Si estudiaras más, aprobarías el examen fácilmente. | Resultado imaginario: would + verbo.
If I were you, I ____ for help. | would ask / 'd ask | will ask, asked, ask | Yo en tu lugar, pediría ayuda. | If I were you pide would + verbo.
Where ____ you live if you could live anywhere? | would | will, did, do | ¿Dónde vivirías si pudieras vivir en cualquier sitio? | Pregunta imaginaria: would + sujeto + verbo.
If they ____ children, they might move to the country. | had | have, would have, will have | Si tuvieran hijos, quizá se mudarían al campo. | La parte del if va en past simple: had.`
	}),
	fill('en_b1_1_wish', 'Wish e if only', {
		covers: ['enb11.wish'],
		hook: `«Ojalá tuviera más tiempo» se dice I wish I had more time: el verbo va en pasado, aunque hables de ahora.`,
		intro: `Con wish expresas un deseo sobre algo que no es así ahora: «ojalá tuviera más tiempo» (pero no lo tengo). En español usas el imperfecto del subjuntivo («tuviera»); en inglés, un simple pasado: I wish I had more time. Si quieres decir que te gustaría poder hacer algo, usa wish + could (I wish I could swim). If only es lo mismo, pero más fuerte, como un suspiro: If only I knew! Cuidado con dos cosas: con to be se dice were para todas las personas (I wish I were taller), y wish no es hope: hope es para algo que sí puede pasar.`,
		tips: [
			rule(`I wish + pasado: deseo sobre el presente`, `I wish + past simple habla de algo que no es así ahora: I wish I had a car (no tengo). I wish I lived closer (vivo lejos). Es como «ojalá tuviera» o «ojalá viviera». Se dice con el mismo pasado que el segundo condicional.`, [[`I wish I had more time.`, `Ojalá tuviera más tiempo.`, `wish I had`], [`She wishes she lived in a bigger city.`, `Ojalá viviera en una ciudad más grande.`, `wishes she lived`]], [`«Ojalá tuviera una bicicleta»: I wish I ____ a bike.`, `had`, `have / would have`, `Un deseo sobre el presente lleva past simple.`], { trap: `«I wish I would have a car» y «I wish I have a car» están mal: después de wish va el past simple (had), no would ni presente.`, visual: pairs(`realidad`, `deseo`, [[`I don't have time.`, `I wish I had time.`], [`I live far away.`, `I wish I lived closer.`], [`It's raining.`, `I wish it weren't raining.`], [`I'm short.`, `I wish I were taller.`]], `Del hecho presente al deseo: el verbo retrocede al pasado.`) }),
			rule(`I wish I were…: were para todos`, `Con to be, el deseo usa were en todas las personas: I wish I were taller, I wish it were Friday, I wish he were here. Verás was en la conversación, pero were es el que se enseña. Negativa: I wish it weren't raining.`, [[`I wish it were Friday.`, `Ojalá fuera viernes.`, `it were`], [`I wish it weren't so cold.`, `Ojalá no hiciera tanto frío.`, `weren't`]], [`«Ojalá fuera más alto»: I wish I ____ taller.`, `were`, `am / will be`, `Con to be en un deseo: were.`]),
			rule(`I wish I could: lo que no puedes hacer`, `Wish + could expresa una habilidad que no tienes: I wish I could swim (no sé nadar). I wish I could stay longer (tengo que irme). No uses can después de wish: pasado → could.`, [[`I wish I could swim.`, `Ojalá supiera nadar.`, `wish I could`], [`I wish I could stay longer, but I have to go.`, `Ojalá pudiera quedarme más, pero tengo que irme.`, `wish I could`]], [`«Ojalá pudiera ir»: I wish I ____ go.`, `could`, `can / will`, `Wish + could: lo que no puedes hacer.`], { visual: pairs(`realidad`, `deseo`, [[`I can't swim.`, `I wish I could swim.`], [`I can't come.`, `I wish I could come.`], [`I don't know.`, `I wish I knew.`], [`I have to work.`, `I wish I didn't have to work.`]], `Can pasa a could; los demás verbos, a pasado.`) }),
			rule(`If only y wish contra hope`, `If only = wish, pero con más fuerza: If only I knew the answer! Hope es otra cosa: se usa con algo posible. I hope it doesn't rain (puede pasar). I wish it weren't raining (ya llueve).`, [[`If only I knew the answer!`, `¡Ojalá supiera la respuesta!`, `If only I knew`], [`I hope you have a good trip.`, `Espero que tengas un buen viaje.`, `I hope you have`]], [`Un deseo imposible: «If only I ____ it!»`, `knew`, `know / will know`, `If only + past simple.`])
		],
		recall: [`If I had more money, I would travel. (hoy: second conditional)`, `I wish I had more money. (el mismo pasado: wish)`],
		remember: [`I wish / if only + past simple (were con to be, could con can) para deseos sobre el presente.`, `Hope es para lo posible; wish, para lo que no es así.`],
		vocab: `a wish = deseo
taller = más alto
closer = más cerca
a pet = mascota
to allow = permitir
slow = lento
a problem = problema
patient = paciente
a vacation = vacaciones
to speak = hablar
to cook = cocinar
to swim = nadar`,
		table: { columns: [`realidad`, `deseo`], rows: [[`I don't have a car.`, `I wish I had a car.`], [`It's raining.`, `I wish it weren't raining.`], [`I can't swim.`, `I wish I could swim.`], [`She works nights.`, `She wishes she didn't have to.`]] },
		context: [`It's Monday morning, and it's raining. I wish it were Saturday. I wish I didn't have to work today, and I wish I could stay in bed. If only I had a time machine!`, `Es lunes por la mañana y está lloviendo. Ojalá fuera sábado. Ojalá no tuviera que trabajar hoy, y ojalá pudiera quedarme en la cama. ¡Si al menos tuviera una máquina del tiempo!`],
		mistakes: [[`I wish I would have more time.`, `I wish I had more time.`, `Un deseo sobre el presente lleva past simple.`], [`I wish I can swim.`, `I wish I could swim.`, `Después de wish, can pasa a could.`]],
		s: `I wish we ____ more space in this apartment. | had | have, would have, will have | Ojalá tuviéramos más espacio en este apartamento. | Un deseo sobre el presente: past simple.
The neighbors are playing loud music again. I wish they ____ so loud. | weren't | aren't, wouldn't, don't | Los vecinos otra vez ponen música a todo volumen. Ojalá no fueran tan ruidosos. | Un deseo negativo con to be: weren't.
I wish I ____ my own place. I'm tired of sharing a room. | had | have, would have, will have | Ojalá tuviera mi propio lugar. Estoy harto de compartir cuarto. | Deseo sobre el presente: had.
Ana wishes she ____ near her family. | lived | lives, would live, is living | Ojalá Ana viviera cerca de su familia. | Wishes + past simple: lived.
I wish I ____ speak French. | could | can, would, will | Ojalá supiera hablar francés. | Wish + could: la habilidad que no tienes.
If only I ____ his phone number! | knew | know, would know, will know | ¡Ojalá supiera su número de teléfono! | If only + past simple: knew.
I get so nervous before interviews. I wish I ____ calmer. | were | am, would be, will be | Me pongo muy nervioso antes de las entrevistas. Ojalá fuera más tranquilo. | Con to be, were para todas las personas.
He wishes he ____ work on Saturdays. | didn't have to | doesn't have to, wouldn't have to, hasn't to | Ojalá no tuviera que trabajar los sábados. | Deseo en negativa: didn't have to.
We wish we ____ closer to the beach. | lived | live, would live, are living | Ojalá viviéramos más cerca de la playa. | Wish + past simple: lived.
I wish I ____ sing. My voice is terrible. | could | can, would, may | Ojalá supiera cantar. Mi voz es horrible. | Wish + could: la habilidad que no tienes.
It's freezing! I wish we ____ in Florida. | were | are, would be, be | ¡Hace un frío helador! Ojalá estuviéramos en Florida. | Un deseo con to be: were.
I ____ I could come to your party, but I have to work. | wish | hope, want, expect | Ojalá pudiera ir a tu fiesta, pero tengo que trabajar. | Un deseo imposible: wish + could.
My flight was canceled again. I wish the airline ____ more flights to Denver. | had | has, would have, will have | Cancelaron mi vuelo otra vez. Ojalá la aerolínea tuviera más vuelos a Denver. | Deseo sobre el presente: had.
My brother wishes he ____ a dog, but his apartment doesn't allow pets. | had | has, would have, will have | Ojalá mi hermano tuviera un perro, pero su apartamento no permite mascotas. | Deseo sobre el presente: had.
I wish you ____ here with us. | were | are, be, would be | Ojalá estuvieras aquí con nosotros. | Un deseo con to be: were.
If only I ____ speak Italian! Our trip would be easier. | could | can, would, did | ¡Ojalá supiera hablar italiano! Nuestro viaje sería más fácil. | If only + could: la habilidad que no tienes.
I wish my phone ____ so slow. | weren't | isn't, wouldn't be, doesn't | Ojalá mi teléfono no fuera tan lento. | Deseo en negativa con to be: weren't.
They wish they ____ so many problems. | didn't have | don't have, wouldn't have, haven't | Ojalá no tuvieran tantos problemas. | Deseo en negativa: didn't have.
I'm so tired. I wish I ____ on vacation right now. | were | am, would be, will be | Estoy muy cansado. Ojalá estuviera de vacaciones ahora mismo. | Un deseo con to be: were.
If only it ____ so cold today! | weren't | isn't, wouldn't be, won't be | ¡Ojalá no hiciera tanto frío hoy! | Un deseo con to be en negativa: weren't.
I wish I ____ cook as well as my mother. | could | can, would, did | Ojalá supiera cocinar tan bien como mi madre. | Wish + could: la habilidad que no tienes.
I wish I ____ more patient with my kids. | were | am, would be, will be | Ojalá fuera más paciente con mis hijos. | Un deseo con to be: were.`
	}),
	read('en_b1_1_read_whittier', 'The town under one roof', {
		covers: ['enb11.second-conditional', 'enb11.wish'],
		hook: `En Whittier, Alaska, la mayoría de los vecinos vive en el mismo edificio, y el único camino a casa es un túnel que cierra por la noche.`,
		intro: `Whittier es un pueblo de la costa de Alaska al que se llega por un túnel de tren y de carro. La mayoría de sus habitantes vive en un único edificio de catorce pisos. El texto describe cómo es esa vida y, al final, te pide que te imagines allí: es el second conditional en acción (If you lived there, you would…). Lee primero para entender cómo funciona el pueblo y luego para contestar. Algunas preguntas piden deducir lo que significa vivir así, no solo encontrar el dato.`,
		tips: [
			rule(`Imaginar: if + pasado, would`, `Al final del texto te piden imaginar una vida distinta: If you lived there, you would see the same neighbors every day. If + past simple, would + verbo. No es un plan; es una imaginación.`, [[`If you lived there, you would know your neighbors.`, `Si vivieras allí, conocerías a tus vecinos.`, `lived,would know`], [`If you missed the last opening, you would stay in town.`, `Si perdieras la última apertura, te quedarías en el pueblo.`, `missed,would stay`]], [`«Si vivieras allí»: If you ____ there…`, `lived`, `would live / live`, `Un caso imaginario: if + past simple.`], { visual: { kind: `bracket`, columns: [`if + past simple`, `would + verbo`], hot: [0], caption: `Dos frases del texto, imaginadas.`, rows: [{ cells: [`If you lived there,`, `you would walk to school inside.`], en: `Si vivieras allí, irías a la escuela por dentro.` }, { cells: [`If you missed the last opening,`, `you would stay in town.`], en: `Si perdieras la última apertura, te quedarías.` }] } }),
			rule(`Cifras y distancias`, `El texto usa millas y pisos: sixty miles (unos 100 km), two and a half miles (unos 4 km), fourteen stories (stories = pisos de un edificio). Story, plural stories, es un piso; no confundir con story = historia.`, [[`a fourteen-story building`, `un edificio de catorce pisos`, `fourteen-story`], [`about sixty miles from Anchorage`, `a unas sesenta millas de Anchorage`, `sixty miles`]], [`Una milla son aproximadamente…`, `1,6 kilómetros`, `160 metros / 16 kilómetros`, `1 milla = 1,6 km.`]),
			rule(`Lee lo que no se dice`, `Cuando el texto dice «the tunnel closes at night», se entiende que no puedes salir ni entrar hasta la mañana. Fíjate en las consecuencias: ¿qué pasa si llegas tarde, o si necesitas ir al hospital a las doce?`, [[`The tunnel closes at night.`, `El túnel cierra por la noche.`, `closes at night`], [`Nobody can drive in or out until morning.`, `Nadie puede entrar ni salir en carro hasta la mañana.`, `until morning`]], [`Si el túnel cierra por la noche…`, `no puedes salir por carretera hasta la mañana`, `puedes salir por otro camino / el pueblo se vacía`, `Es la única carretera: sin túnel, no hay salida por tierra.`])
		],
		vocab: `a tunnel = túnel
a tower = torre, edificio alto
a story = piso (de un edificio)
an underground passage = pasillo subterráneo
a post office = oficina de correos
a church = iglesia
the coast = la costa
shared = compartido
to close = cerrar
a mile = milla
a neighbor = vecino
the last = el último`,
		remember: [`If + past simple, would + verbo: imaginar cómo sería.`, `Story = piso; mile = 1,6 km.`],
		exam: EXAM_READ,
		passageTitle: 'The town under one roof',
		text: `Whittier, Alaska, is a small town on the coast, about sixty miles from Anchorage. Fewer than three hundred people live there, and most of them live in the same building: Begich Towers, a fourteen-story building that was built in the 1950s for the military.

Inside the building, or very close to it, there is a post office, a small store and a church. There is also a school, connected to the building by an underground passage. In winter, when Whittier gets a lot of snow and strong wind, the children can go to school without putting on a coat. That is why people sometimes call Whittier "the town under one roof."

The most unusual thing about the town is how you get there. The only road goes through the Anton Anderson Memorial Tunnel, which is about two and a half miles long. The same tunnel is shared by cars and trains, so traffic goes in one direction at a time, and each direction waits its turn. At night the tunnel closes, and nobody can drive in or out until morning.

Now imagine it. If you lived in Whittier, you would know every neighbor by name. You would walk to the store in your slippers, and the school would be only a few minutes away. But you would have to watch the clock. If you missed the last opening of the tunnel, you would have to stay in town for the night. Would you like that, or would you wish you lived somewhere with more doors to the outside?`,
		tr: `Whittier, Alaska, es un pueblo pequeño de la costa, a unas sesenta millas de Anchorage. Allí viven menos de trescientas personas, y la mayoría vive en el mismo edificio: Begich Towers, un edificio de catorce pisos construido en los años cincuenta para los militares.

Dentro del edificio, o muy cerca, hay una oficina de correos, una tienda pequeña y una iglesia. También hay una escuela, conectada con el edificio por un pasillo subterráneo. En invierno, cuando en Whittier cae mucha nieve y hace mucho viento, los niños pueden ir a la escuela sin ponerse el abrigo. Por eso a veces se llama a Whittier «el pueblo bajo un solo techo».

Lo más inusual del pueblo es cómo se llega. La única carretera pasa por el túnel Anton Anderson Memorial, que mide unas dos millas y media. El mismo túnel lo comparten carros y trenes, así que el tráfico va en una dirección cada vez, y cada sentido espera su turno. De noche el túnel cierra y nadie puede entrar ni salir en carro hasta la mañana.

Ahora imagínalo. Si vivieras en Whittier, conocerías por su nombre a todos tus vecinos. Irías a la tienda en pantuflas, y la escuela estaría a pocos minutos. Pero tendrías que vigilar el reloj. Si perdieras la última apertura del túnel, tendrías que quedarte en el pueblo esa noche. ¿Te gustaría, o desearías vivir en un lugar con más puertas al exterior?`,
		q: `Where is Whittier? | *on the coast of Alaska | in Texas | in the middle of Canada || «Whittier, Alaska, is a small town on the coast.» || ¿Dónde está Whittier?
How many people live there? | about three thousand | more than ten thousand | *fewer than three hundred || «Fewer than three hundred people live there.» || ¿Cuánta gente vive allí?
Where do most of the people live? | in small houses | *in one big building | on boats || «most of them live in the same building». || ¿Dónde vive la mayoría de la gente?
How tall is Begich Towers? | four stories | forty stories | *fourteen stories || «a fourteen-story building». || ¿Qué altura tiene Begich Towers?
Who was the building built for? | *for the military | for tourists | for teachers || «built in the 1950s for the military». || ¿Para quién se construyó el edificio?
What is connected to the building by an underground passage? | *the school | the store | the church || «a school, connected to the building by an underground passage». || ¿Qué está conectado al edificio por un pasillo subterráneo?
Why can children go to school without a coat in winter? | The school is very warm, so they take their coats off. | They live in a warm country. | *They do not have to go outside. || El pasillo subterráneo los lleva dentro, sin salir a la nieve. || ¿Por qué los niños pueden ir a la escuela sin abrigo en invierno?
Why do people call Whittier «the town under one roof»? | The town is so small that it has only one street. | *Most of life happens in one building. | It rains all the time there. || La mayoría vive y hace su vida en un solo edificio. || ¿Por qué llaman a Whittier «el pueblo bajo un solo techo»?
How do you get to Whittier by road? | *through a tunnel | over a bridge | by a mountain path || «The only road goes through the Anton Anderson Memorial Tunnel.» || ¿Cómo se llega a Whittier por carretera?
How long is the tunnel? | about two miles | about ten miles | *about two and a half miles || «about two and a half miles long». || ¿Cuánto mide el túnel?
Who uses the tunnel? | only cars | only trains | *cars and trains || «The same tunnel is shared by cars and trains.» || ¿Quién usa el túnel?
What happens at night? | *The tunnel closes. | The traffic doubles. | The train runs more often. || «At night the tunnel closes.» || ¿Qué pasa por la noche?
What would happen if you missed the last opening? | You would drive through the tunnel anyway. | *You would stay in town for the night. | You would take a boat home. || «you would have to stay in town for the night». || ¿Qué pasaría si perdieras la última apertura?
What does the writer suggest about life in Whittier? | *It has good points and bad points. | It is boring and nobody is happy there. | It is better than any city. || Hay ventajas (vecinos, escuela cerca) y límites (el reloj, el túnel). || ¿Qué sugiere el autor sobre la vida en Whittier?
What does the last question ask the reader? | where Whittier is | how much a house costs | *if they would prefer a place with more ways out || Pregunta si preferirías vivir donde hay más salidas. || ¿Qué pregunta al lector la última frase?`
	}),
	fill('en_b1_1_zero_unless', 'Zero conditional, unless, in case', {
		covers: ['enb11.zero-unless'],
		hook: `«Si calientas hielo, se derrite» y «lleva un paraguas por si llueve» son dos ideas distintas: if no es lo mismo que in case.`,
		intro: `El zero conditional habla de verdades que siempre se cumplen: if + presente, presente (If you heat ice, it melts). Como en español: «si calientas hielo, se derrite». Tampoco lleva will. Después vienen cuatro palabras que se confunden: unless (a menos que, = if not), as long as y provided that (siempre que, con esa condición) e in case (por si acaso: lo haces antes, para estar preparado, no porque ya haya pasado). Un hispanohablante dice «take an umbrella if it rains»; lo natural es take an umbrella in case it rains.`,
		tips: [
			rule(`Zero conditional: verdades generales`, `If + presente simple, presente simple. Se usa para hechos de la ciencia, reglas y costumbres: If you heat water to 212°F, it boils. If I drink coffee late, I can't sleep. Aquí if se puede cambiar por when sin cambiar el sentido. No lleva will.`, [[`If you heat ice, it melts.`, `Si calientas hielo, se derrite.`, `heat,melts`], [`If I drink coffee late, I can't sleep.`, `Si tomo café tarde, no puedo dormir.`, `drink,can't sleep`]], [`«Si mezclas azul y amarillo, sale verde»: If you mix blue and yellow, you ____ green.`, `get`, `will got / are getting`, `Una verdad general: presente en las dos partes.`], { visual: { kind: `bracket`, columns: [`if + presente`, `presente`], hot: [0], caption: `Dos presentes: es una regla, no una predicción.`, rows: [{ cells: [`If you heat ice,`, `it melts.`], en: `Si calientas hielo, se derrite.` }, { cells: [`If you mix blue and yellow,`, `you get green.`], en: `Si mezclas azul y amarillo, sale verde.` }, { cells: [`If I drink coffee late,`, `I can't sleep.`], en: `Si tomo café tarde, no duermo.` }] } }),
			rule(`Unless = if not`, `Unless significa «a menos que», o «si no»: Unless you hurry, you'll miss the bus = If you don't hurry, you'll miss the bus. Después de unless el verbo va en afirmativa: nunca «unless you don't hurry». Y en presente, no en will.`, [[`Unless you hurry, you'll miss the bus.`, `A menos que te des prisa, perderás el autobús.`, `Unless you hurry`], [`I'll go to the party unless I'm too tired.`, `Iré a la fiesta a menos que esté demasiado cansado.`, `unless I'm`]], [`«Saldremos a menos que llueva»: We'll go out ____ it rains.`, `unless`, `in case / as long as`, `Unless = if not: saldremos si no llueve.`], { trap: `«Unless you don't hurry» tiene doble negación: unless ya es negativo. Se dice Unless you hurry.`, visual: pairs(`con unless`, `con if not`, [[`Unless you hurry…`, `If you don't hurry…`], [`Unless it rains…`, `If it doesn't rain…`], [`Unless I'm tired…`, `If I'm not tired…`], [`Unless you study…`, `If you don't study…`]], `Unless = if not: la misma idea, en afirmativa.`) }),
			rule(`As long as y provided that: con esa condición`, `As long as y provided that (más formal) significan «siempre que», «con tal de que»: You can borrow my car as long as you drive carefully. Pon la condición que tiene que cumplirse. En presente, no en will.`, [[`You can borrow my car as long as you drive carefully.`, `Puedes usar mi carro siempre que manejes con cuidado.`, `as long as you drive`], [`Children enter free provided that an adult is with them.`, `Los niños entran gratis siempre que vayan con un adulto.`, `provided that an adult is`]], [`«Siempre que me lo devuelvas»: I'll lend it ____ you give it back.`, `as long as`, `unless / in case`, `La condición que debe cumplirse: as long as.`]),
			rule(`In case: por si acaso`, `In case + presente habla de lo que haces antes para estar preparado: Take an umbrella in case it rains (no llueve aún). No es lo mismo que if: Take an umbrella if it rains = solo lo llevas cuando llueve, y eso sería ya tarde.`, [[`Take an umbrella in case it rains.`, `Lleva un paraguas por si llueve.`, `in case it rains`], [`I always carry a snack in case I get hungry.`, `Siempre llevo un snack por si me da hambre.`, `in case I get`]], [`«Por si llueve»: Take an umbrella ____ it rains.`, `in case`, `unless / as long as`, `Prepararte antes de que pase: in case.`], { visual: pairs(`palabra`, `idea`, [[`if`, `si pasa, entonces…`], [`unless`, `a menos que (= if not)`], [`as long as`, `siempre que (con esa condición)`], [`in case`, `por si acaso, para estar preparado`]], `Cuatro palabras, cuatro ideas.`) })
		],
		recall: [`If it rains, we'll stay home. (A2: primer condicional)`, `If you heat ice, it melts. / Unless it rains… / in case it rains… (hoy)`],
		remember: [`Zero conditional: if + presente, presente (verdades generales).`, `Unless = if not; as long as = con la condición; in case = por si acaso.`],
		vocab: `ice = hielo
to melt = derretirse
to boil = hervir
to freeze = congelarse
an umbrella = paraguas
a snack = snack, refrigerio
to lock = cerrar con llave
to lend = prestar
to pay back = devolver (dinero)
free = gratis
a button = botón
careful = cuidadoso`,
		table: { columns: [`palabra`, `significa`, `ejemplo`], rows: [[`if`, `si`, `If you freeze water, it becomes ice.`], [`unless`, `a menos que`, `Unless it rains, we'll play outside.`], [`as long as`, `siempre que`, `You can come as long as you're quiet.`], [`in case`, `por si acaso`, `Take a coat in case it gets cold.`]] },
		context: [`I always take a jacket in case it gets cold. I'll go to the lake with you as long as it doesn't rain. Unless the bus is late, we'll be there by noon.`, `Siempre llevo una chaqueta por si hace frío. Iré al lago contigo siempre que no llueva. A menos que el autobús llegue tarde, estaremos allí a mediodía.`],
		mistakes: [[`Take an umbrella if it rains.`, `Take an umbrella in case it rains.`, `Lo haces antes de que llueva: in case, no if.`], [`Unless you don't hurry, you'll be late.`, `Unless you hurry, you'll be late.`, `Unless ya significa «si no»: no pongas otra negación.`]],
		s: `If you put butter in a hot pan, it ____. | melts | melted, is melting, would melt | Si pones mantequilla en una sartén caliente, se derrite. | Una verdad general: presente en las dos partes.
If you mix red and white, you ____ pink. | get | got, would get, are getting | Si mezclas rojo y blanco, sale rosa. | Una verdad general: presente.
If you add salt to water, it ____ at a slightly higher temperature. | boils | boiled, would boil, boiling | Si le añades sal al agua, hierve a una temperatura un poco más alta. | Un hecho científico: presente simple.
Unless you ____ now, you'll be late for work. | leave | will leave, don't leave, left | A menos que salgas ya, llegarás tarde al trabajo. | Después de unless va el presente en afirmativa.
Charge your phone ____ you need it later. | in case | unless, as long as, although | Carga el celular por si lo necesitas más tarde. | Te preparas antes de que pase: in case.
You can borrow my car ____ you drive carefully. | as long as / provided that / provided / if | in case, although, so that | Puedes usar mi carro siempre que manejes con cuidado. | La condición que debe cumplirse: as long as.
I'll walk home ____ it's raining. | unless | in case, as long as, so that | Iré caminando a casa a menos que esté lloviendo. | Unless = a menos que, es decir, if not.
I always keep some cash at home ____ the ATM doesn't work. | in case | unless, as long as, although | Siempre tengo efectivo en casa por si el cajero no funciona. | Por si acaso: in case.
Lock your bike ____ somebody tries to steal it. | in case | unless, as long as, so | Pon el candado a tu bicicleta por si alguien intenta robarla. | Para estar preparado: in case.
Plants die ____ you water them. | unless | in case, as long as, so that | Las plantas se mueren a menos que las riegues. | Unless = if you don't.
If the temperature ____ below 32°F, water freezes. | falls | will fall, fell, would fall | Si la temperatura baja de 32 °F, el agua se congela. | Una verdad general: presente.
I can lend you the money ____ you pay me back next month. | as long as / provided that / provided / if | in case, unless, although | Puedo prestarte el dinero siempre que me lo devuelvas el mes que viene. | Una condición que debe cumplirse: as long as.
Dogs are allowed in the park ____ they stay on a leash. | as long as / provided that / provided / if | unless, in case, although | Se permiten perros en el parque siempre que vayan con correa. | La condición necesaria: as long as o provided that.
I'll wait here ____ you're back by six. | as long as / provided that / provided / if | in case, unless, although | Esperaré aquí siempre que vuelvas antes de las seis. | La condición para esperar: as long as.
Wear a helmet ____ you fall off your bike. | in case | unless, as long as, although | Usa casco por si te caes de la bicicleta. | Prevención: in case.
She never goes out ____ she has finished her homework. | unless | in case, as long as, although | Nunca sale a menos que haya terminado la tarea. | Unless = if not: solo sale si la terminó.
If I skip breakfast, I feel dizzy and I ____ concentrate. | can't | can, couldn't, wasn't able to | Si me salto el desayuno, me mareo y no puedo concentrarme. | Una regla personal: presente.
When you press this button, the machine ____. | starts | started, would start, starting | Cuando presionas este botón, la máquina arranca. | Un hecho general: presente.
You won't pass ____ you study. | unless | in case, as long as, although | No aprobarás a menos que estudies. | Unless = if you don't study.
Bring a jacket ____ it gets cold tonight. | in case | unless, as long as, although | Trae una chaqueta por si hace frío esta noche. | Te preparas antes: in case.
If you don't wear sunscreen, your skin ____. | burns | burned, would burn, burning | Si no te pones protector solar, la piel se quema. | Una verdad general: presente.`
	}),
	fill('en_b1_1_deduction', 'Deduction: must, might, could, can\'t', {
		covers: ['enb11.deduction'],
		hook: `«Debe de estar cansado» = He must be tired: must be es «seguro que está». Lo contrario, «no puede ser», se dice can't be.`,
		intro: `Para sacar conclusiones sobre el presente según lo que ves o sabes, el inglés usa cuatro verbos. Must be: estoy casi seguro de que es así (He's been working for sixteen hours. He must be tired). Might be o could be: es posible, pero no sé (She might be at the gym). Can't be: estoy casi seguro de que no es así (He's ten. He can't be a doctor). La negativa más clara es can't be («no puede ser»). En inglés americano también se oye must not be, sin contraer (He must not be home = seguro que no está), pero la forma corta mustn't suena a prohibición.`,
		tips: [
			rule(`Must be: estoy casi seguro`, `Must + be (o un verbo) afirma una conclusión muy probable, basada en lo que ves: She's wearing a uniform. She must be a police officer. No es una obligación aquí: es una deducción. Equivale a «seguro que», «debe de».`, [[`He's been working for sixteen hours. He must be tired.`, `Lleva dieciséis horas trabajando. Debe de estar cansado.`, `must be tired`], [`Somebody must be working late.`, `Seguro que alguien está trabajando hasta tarde.`, `must be working`]], [`«Seguro que está en casa; hay luz»: She ____ at home.`, `must be`, `can't be / won't be`, `Conclusión muy probable: must be.`], { visual: { kind: `scale`, low: `imposible`, high: `seguro`, caption: `Cuatro grados de certeza.`, points: [{ at: 95, de: `must be`, en: `seguro que es` }, { at: 55, de: `might / could be`, en: `quizá es` }, { at: 5, de: `can't be`, en: `no puede ser` }] } }),
			rule(`Might be y could be: es posible`, `Might be o could be dicen que algo es posible, pero no lo sabes: I don't know where Ana is. She might be at the gym. She could be at the library. Los dos significan lo mismo.`, [[`She might be at the gym.`, `Quizá esté en el gimnasio.`, `might be`], [`He could be a new teacher.`, `Podría ser un profesor nuevo.`, `could be`]], [`«Quizá esté en casa»: She ____ at home.`, `might be`, `must be / can't be`, `Posible, sin certeza: might be.`]),
			rule(`Can't be: no puede ser`, `Cuando estás casi seguro de que algo NO es así, usa can't be: He's only ten. He can't be a doctor. En español, «no puede ser». En inglés americano también se dice must not be, sin contraer (He must not be home). Mustn't contraído suena a «prohibido».`, [[`He's only ten. He can't be a doctor.`, `Solo tiene diez años. No puede ser médico.`, `can't be`], [`That can't be true!`, `¡Eso no puede ser verdad!`, `can't be`]], [`Imposible: «No puede ser su casa»: It ____ his house.`, `can't be`, `must be / won't be`, `Casi imposible: can't be.`], { trap: `«He mustn't be a doctor» suena a «tiene prohibido ser médico». Para «no puede ser», di can't be.`, visual: pairs(`quieres decir`, `usas`, [[`seguro que es`, `must be`], [`quizá es`, `might be / could be`], [`no puede ser`, `can't be`], [`está prohibido`, `mustn't (otro significado)`]], `Elige según tu certeza.`) }),
			rule(`Must be + -ing, y la razón`, `Para algo que pasa ahora, usa be + -ing: Somebody must be working late. The light is on. Casi siempre añades la razón: porque ves una luz, porque su carro no está, porque suena un teclado.`, [[`The light is on. Somebody must be working late.`, `La luz está encendida. Seguro que alguien trabaja hasta tarde.`, `must be working`], [`Their car isn't here, so they can't be home.`, `Su carro no está, así que no pueden estar en casa.`, `can't be home`]], [`Se oye música: «Seguro que están bailando»: They ____ dancing.`, `must be`, `must / can't`, `Para una acción ahora: must be + -ing.`])
		],
		recall: [`He may be tired. / maybe (A2: quizá)`, `He must be tired. / He can't be tired. (hoy: deducción)`],
		remember: [`must be = seguro; might / could be = quizá; can't be = imposible.`, `«No puede ser» = can't be; mustn't contraído = prohibido.`],
		vocab: `a uniform = uniforme
a badge = placa, insignia
a police officer = policía
a driveway = entrada para el carro
the library = biblioteca
the gym = gimnasio
tired = cansado
exhausted = agotado
the address = dirección
a new teacher = profesor nuevo
true = cierto, verdadero
to clap = aplaudir`,
		table: { columns: [`certeza`, `forma`, `ejemplo`], rows: [[`casi seguro que sí`, `must be`, `He must be hungry.`], [`posible`, `might / could be`, `She might be at the pool.`], [`casi seguro que no`, `can't be`, `That can't be his car.`], [`ahora mismo`, `must be + -ing`, `The kids must be playing outside.`]] },
		context: [`The lights are on and I can hear music. They must be having a party. The driveway is empty, so Sam can't be home, but his sister could be. I don't know. She might be upstairs.`, `Las luces están encendidas y se oye música. Seguro que están de fiesta. La entrada está vacía, así que Sam no puede estar en casa, pero su hermana podría estar. No sé. Quizá esté arriba.`],
		mistakes: [[`He can't is at home. His car is gone.`, `He can't be at home. His car is gone.`, `Después de can't va el verbo base: be.`], [`She must to be tired.`, `She must be tired.`, `Después de must va el verbo sin to.`]],
		s: `I'm sure the phone call is from Mom. It ____ Mom. She always calls at six. | must be | can't be, won't be, must to be | Seguro que la llamada es de mamá. Siempre llama a las seis. | Conclusión casi segura: must be.
She's only twelve years old. She ____ my math teacher! | can't be | must be, will be, can't to be | ¡Solo tiene doce años! No puede ser mi profesora de matemáticas. | Casi imposible: can't be.
I don't know where Ana is. She ____ at the pool or at her mom's. | might be / could be / may be | must be, can't be, will be | No sé dónde está Ana. Quizá esté en la piscina o en casa de su mamá. | Una posibilidad sin certeza: might be o could be.
It has her initials on it, so I'm sure it ____ hers. | must be | can't be, won't be, must to be | Tiene sus iniciales, así que seguro que es suyo. | Casi seguro por la prueba: must be.
Jack ____ at work. I saw him at the mall five minutes ago. | can't be / must not be | must be, will be, can't to be | Jack no puede estar en el trabajo. Lo vi en el centro comercial hace cinco minutos. | Casi imposible por la prueba: can't be.
The man at the gate has a badge and a radio. He ____ a security guard. | must be | can't be, won't be, must to be | El hombre de la puerta lleva una placa y un radio. Seguro que es guardia de seguridad. | La prueba hace casi seguro: must be.
The Johnsons' truck is gone from the driveway, so they ____ home. | can't be / must not be | must be, will be, can't to be | La camioneta de los Johnson no está en la entrada, así que no pueden estar en casa. | La prueba dice que no: can't be.
Who is that man? – I don't know. He ____ a new neighbor. | might be / could be / may be | must be, can't be, will be | ¿Quién es ese hombre? – No sé. Quizá sea un vecino nuevo. | No lo sé con certeza: might be o could be.
It's snowing in August? That ____ right! | can't be | must be, will be, can't to be | ¿Nieva en agosto? ¡No puede ser verdad! | Casi imposible: can't be.
Listen! Somebody is playing the piano. It ____ Emma. She's the only one home. | must be | can't be, won't be, must to be | ¡Escucha! Alguien toca el piano. Tiene que ser Emma. Es la única que está en casa. | La razón la hace casi seguro: must be.
She's been studying since six this morning. She ____ exhausted. | must be | can't be, won't be, must to be | Lleva estudiando desde las seis de la mañana. Debe de estar agotada. | Casi seguro por los hechos: must be.
Nobody answers the door. They ____ out, or maybe they're in the back yard. | might be / could be / may be | must be, can't be, will be | Nadie abre la puerta. Quizá hayan salido, o quizá estén en el patio de atrás. | Solo es una posibilidad (maybe): might be o could be.
This ____ the right address. There's no number 45 on this street. | can't be / must not be | must be, will be, can't to be | No puede ser la dirección correcta. No hay número 45 en esta calle. | Casi imposible por la prueba: can't be.
My keys ____ in my coat. I'm not sure, I haven't checked. | might be / could be / may be | must be, can't be, will be | Quizá mis llaves estén en el abrigo. No estoy seguro, no he mirado. | No lo sé con certeza: might be o could be.
That restaurant is always full. The food ____ good. | must be | can't be, won't be, must to be | Ese restaurante siempre está lleno. La comida debe de ser buena. | La prueba hace casi seguro: must be.
I don't believe it. It ____ true. It's impossible! | can't be | must be, will be, can't to be | No me lo creo. No puede ser verdad. ¡Es imposible! | Imposible: can't be.
I don't know who she is. She ____ a friend of Ben's. | might be / could be / may be | must be, can't be, will be | No sé quién es. Quizá sea amiga de Ben. | No lo sé con certeza: might be o could be.
Everybody is clapping and smiling. They ____ the show. | must like / must enjoy / must love | can't like, won't like, must to like | Todos aplauden y sonríen. Seguro que les gusta el espectáculo. | Casi seguro por lo que ves: must like.
I can smell coffee in the kitchen. Somebody ____ making breakfast. | must be | can't be, won't be, must to be | Huele a café en la cocina. Seguro que alguien está preparando el desayuno. | La prueba hace casi seguro: must be + -ing.
My brother ____ at the gym. His gym bag is still on the sofa. | can't be / must not be | must be, will be, can't to be | Mi hermano no puede estar en el gimnasio. Su bolso de deporte sigue en el sofá. | Casi imposible por la prueba: can't be.`
	}),
	listen('en_b1_1_listen_lost_found', 'At the lost-and-found counter', {
		covers: ['enb11.deduction'],
		hook: `Dos empleados de un aeropuerto abren una mochila sin nombre y deducen de quién es mirando lo que lleva dentro. ¿Acertarán?`,
		intro: `En el mostrador de objetos perdidos de un aeropuerto, Marcus y Tina encuentran una mochila azul sin etiqueta. Para saber de quién es solo tienen las pistas de dentro, y las usan para deducir: it must be, it can't be, she might be. Escucha una vez para entender las pistas y la conclusión, y otra para fijarte en quién está seguro y quién solo supone. Alguna pregunta pide leer entre líneas: por qué una pista descarta algo. Al final aparece alguien por el mostrador.`,
		tips: [
			rule(`Quién está seguro y quién supone`, `Escucha cuánta certeza tiene cada frase. Must be: «seguro que es». Might be o could be: «quizá». Can't be: «imposible». Anota la pista que lleva a cada conclusión, porque las preguntas preguntan por qué.`, [[`It must belong to a grandparent.`, `Seguro que es de un abuelo.`, `must belong`], [`She might be the granddaughter.`, `Quizá sea la nieta.`, `might be`]], [`«It can't be a kid's bag» significa…`, `es imposible que sea de un niño`, `quizá es de un niño / seguro que es de un niño`, `Can't be = imposible.`], { visual: { kind: `scale`, low: `imposible`, high: `seguro`, caption: `Lo que dicen Marcus y Tina.`, points: [{ at: 92, de: `must belong to a grandparent`, en: `seguro: de un abuelo` }, { at: 50, de: `might be the granddaughter`, en: `quizá: la nieta` }, { at: 6, de: `can't be a kid's bag`, en: `imposible: de un niño` }] } }),
			rule(`Pistas y conclusiones`, `Cada objeto es una pista: los lentes de leer indican un adulto; los crayones y el dinosaurio, un niño cerca. Junta las pistas: adulto + juguetes = abuelo o padre. Así se deduce.`, [[`Reading glasses. So it can't be a kid's bag.`, `Lentes de leer. Así que no es de un niño.`, `can't be`], [`Crayons and a toy dinosaur. It must belong to a grandparent.`, `Crayones y un dinosaurio. Seguro que es de un abuelo.`, `must belong`]], [`Lentes de leer + crayones: el dueño es probablemente…`, `un adulto con un niño`, `un niño solo / un estudiante`, `Dos pistas juntas: adulto y niño.`]),
			rule(`Preguntas en el mostrador`, `El empleado pregunta para comprobar: What's inside? Does it have a tag? Es la persona que reclama la bolsa quien debe describir lo que hay dentro, antes de que se la den. Escucha qué detalle da la señora que lo sabe solo el dueño.`, [[`What's inside the bag?`, `¿Qué hay dentro de la bolsa?`, `What's inside`], [`That must be yours.`, `Eso tiene que ser suyo.`, `must be yours`]], [`Para comprobar que es suyo, el empleado…`, `le pide describir el contenido`, `le da la bolsa sin preguntar / le pide dinero`, `El dueño de verdad sabe qué lleva.`])
		],
		vocab: `a backpack = mochila
lost and found = objetos perdidos
a gate = puerta de embarque
a boarding pass = tarjeta de embarque
reading glasses = lentes de leer
a charger = cargador
a crayon = crayón, lápiz de cera
a toy = juguete
a tag = etiqueta
a seat = asiento
a drawing = dibujo
to belong to = pertenecer a`,
		remember: [`must be = seguro; might / could be = quizá; can't be = imposible.`, `Junta las pistas para deducir.`],
		exam: EXAM_LISTEN,
		speakers: { Marcus: 'male', Tina: 'female', Ruth: 'female' },
		passageTitle: 'At the lost-and-found counter',
		text: `Marcus: Tina, somebody left a blue backpack at gate twelve. Let's see whose it is.
Tina: Is there a name tag?
Marcus: No. But look inside. Reading glasses, a phone charger, and a boarding pass.
Tina: Reading glasses. So it can't be a kid's bag. The owner must be an adult.
Marcus: Maybe. But there are also crayons and a toy dinosaur.
Tina: Then it must belong to a grandparent. Or to a parent.
Marcus: Is there a name on the boarding pass?
Tina: No. It's cut off. I can only see a seat number, 14C, and a flight to Denver at six.
Marcus: It's only five o'clock now.
Tina: Then the owner must still be in the airport.
Marcus: And look at this. A drawing of a house. It says, "Lily, age six."
Tina: So Lily can't be the owner. She's only six. But she might be the granddaughter.
Marcus: Wait. Somebody is coming to the counter.
Ruth: Excuse me. I think I left a blue backpack at gate twelve.
Tina: What's inside it, ma'am?
Ruth: My reading glasses, crayons, and my granddaughter's toy dinosaur. His name is Rex.
Marcus: Is there a tag on him?
Ruth: Yes. On his tail. It says "Rex" in purple letters.
Tina: That must be your backpack, then. Here you are.
Ruth: Oh, thank you so much! Lily has been crying for an hour. She won't sleep without Rex.`,
		tr: `Marcus: Tina, alguien dejó una mochila azul en la puerta doce. A ver de quién es.
Tina: ¿Tiene etiqueta con el nombre?
Marcus: No. Pero mira dentro. Lentes de leer, un cargador de teléfono y una tarjeta de embarque.
Tina: Lentes de leer. O sea, no puede ser la mochila de un niño. El dueño debe de ser un adulto.
Marcus: Quizá. Pero también hay crayones y un dinosaurio de juguete.
Tina: Entonces tiene que ser de un abuelo. O de un padre o una madre.
Marcus: ¿Hay un nombre en la tarjeta de embarque?
Tina: No. Está cortada. Solo veo un número de asiento, 14C, y un vuelo a Denver a las seis.
Marcus: Ahora son solo las cinco.
Tina: Entonces el dueño tiene que seguir en el aeropuerto.
Marcus: Y mira esto. Un dibujo de una casa. Dice: «Lily, 6 años».
Tina: O sea que Lily no puede ser la dueña. Solo tiene seis años. Pero podría ser la nieta.
Marcus: Espera. Alguien viene al mostrador.
Ruth: Perdone. Creo que dejé una mochila azul en la puerta doce.
Tina: ¿Qué hay dentro, señora?
Ruth: Mis lentes de leer, crayones y el dinosaurio de juguete de mi nieta. Se llama Rex.
Marcus: ¿Tiene una etiqueta?
Ruth: Sí. En la cola. Dice «Rex» con letras moradas.
Tina: Entonces tiene que ser su mochila. Aquí tiene.
Ruth: ¡Ay, muchas gracias! Lily lleva una hora llorando. No duerme sin Rex.`,
		q: `Where did somebody leave the blue backpack? | *at gate twelve | at the counter | in the restroom || «a blue backpack at gate twelve». || ¿Dónde dejó alguien la mochila azul?
Is there a name tag on the bag? | Yes, a red one. | Yes, a purple one. | *No. || Tina pregunta y Marcus dice «No». || ¿Hay una etiqueta con el nombre en la mochila?
What does Marcus find inside first? | a laptop | *reading glasses, a charger and a boarding pass | a sandwich || «Reading glasses, a phone charger, and a boarding pass.» || ¿Qué encuentra Marcus primero dentro?
Why does Tina say it can't be a kid's bag? | *The reading glasses are for an adult. | There are crayons inside. | The bag is too big. || «Reading glasses. So it can't be a kid's bag.» || ¿Por qué dice Tina que no puede ser de un niño?
What other things are inside? | a book and a hat | shoes and a towel | *crayons and a toy dinosaur || «there are also crayons and a toy dinosaur». || ¿Qué otras cosas hay dentro?
Who does Tina think the bag belongs to? | a student | *a grandparent or a parent | a teacher || «it must belong to a grandparent. Or to a parent.» || ¿De quién cree Tina que es la bolsa?
What can Tina see on the boarding pass? | the owner's name and phone number | a photo of the owner | *a seat number and a flight to Denver || «a seat number, 14C, and a flight to Denver at six»: no hay nombre. || ¿Qué ve Tina en la tarjeta de embarque?
What does the drawing say? | *«Lily, age six» | «Rex, age six» | «Gate twelve» || «Lily, age six.» || ¿Qué dice el dibujo?
Why can't Lily be the owner? | *She is only six. | She is too old to have a bag. | She is not at the airport. || Tina dice «She's only six». || ¿Por qué Lily no puede ser la dueña?
What does Tina think Lily might be? | the owner's daughter | *the owner's granddaughter | the owner's friend || «she might be the granddaughter». || ¿Qué cree Tina que podría ser Lily?
Who comes to the counter? | a boy | a pilot | *Ruth || Una mujer llega y pregunta por la mochila. || ¿Quién llega al mostrador?
What does Ruth say is inside the bag? | a laptop and a coat | *reading glasses, crayons and a toy dinosaur | a tablet and a sandwich || «My reading glasses, crayons, and my granddaughter's toy dinosaur.» || ¿Qué dice Ruth que hay dentro?
Why does Tina give her the bag? | *Ruth described what is inside. | She knows Ruth from the airport. | Ruth asked for it twice. || La señora describe el contenido y detalles que solo el dueño conoce. || ¿Por qué Tina le da la bolsa?
What can we understand about Lily at the end? | She does not like Rex. | *Rex is very important to her. | She is angry with her grandmother. || «Lily has been crying for an hour. She won't sleep without Rex.» || ¿Qué se entiende de Lily al final?`
	}),
	fill('en_b1_1_reported', 'Reported speech', {
		covers: ['enb11.reported'],
		hook: `«Dijo que estaba cansada» y «dijo que vendría al día siguiente»: el español retrocede el tiempo igual que el inglés. Solo cambian las palabras: said o told, y los pronombres.`,
		intro: `El reported speech cuenta lo que otra persona dijo, sin las palabras exactas. Aquí el español te ayuda mucho: «Estoy cansada» pasa a «dijo que estaba cansada», y «lo haré mañana» pasa a «dijo que lo haría al día siguiente». El inglés hace lo mismo: el verbo da un paso atrás (am → was, will → would, have done → had done) y las palabras de tiempo cambian (tomorrow → the next day). Los errores propios de un hispanohablante son con say y tell: «she said me» y «he told that» están mal.`,
		tips: [
			rule(`Un paso atrás: backshift`, `Lo que alguien dijo en presente se cuenta en pasado: am / is → was; do / does → did; will → would; can → could; have done → had done; past simple → had done. «I'm tired» → She said (that) she was tired. «I will help» → He said he would help.`, [[`"I'm tired," she said. → She said she was tired.`, `«Estoy cansada», dijo. → Dijo que estaba cansada.`, `was tired`], [`"I will call you," he said. → He said he would call me.`, `«Te llamaré», dijo. → Dijo que me llamaría.`, `would call`]], [`«Lo haré»: She said she ____ do it.`, `would`, `will / does`, `will da un paso atrás: would.`], { trap: `«She said me that…» y «He told that…» están mal: say no lleva persona (said that), tell sí (told me that).`, visual: pairs(`lo que dijo`, `lo que cuentas`, [[`am / is`, `was`], [`will`, `would`], [`can`, `could`], [`have done`, `had done`], [`do / does`, `did`]], `El verbo da un paso atrás en el tiempo.`) }),
			rule(`Pronombres y palabras de tiempo`, `Los pronombres cambian al punto de vista del que cuenta: «I love my job,» said Carlos → Carlos said he loved his job. Las palabras de tiempo también: tomorrow → the next day, yesterday → the day before, now → then, here → there, this → that.`, [[`Carlos said he loved his job.`, `Carlos dijo que le encantaba su trabajo.`, `he loved his`], [`She said she would come the next day.`, `Dijo que vendría al día siguiente.`, `the next day`]], [`«Mañana» en estilo indirecto: He said he would come ____.`, `the next day`, `tomorrow / yesterday`, `Tomorrow pasa a the next day.`], { visual: pairs(`dicho`, `contado`, [[`tomorrow`, `the next day`], [`yesterday`, `the day before`], [`now`, `then`], [`here`, `there`], [`this`, `that`]], `Las palabras de tiempo y lugar también cambian.`) }),
			rule(`Said o told`, `Said va sin persona: She said that she was tired. Told lleva siempre persona: She told me that she was tired. No digas said me ni told that. That se puede quitar: She said she was tired.`, [[`She said that she was tired.`, `Dijo que estaba cansada.`, `said that`], [`She told me she was tired.`, `Me dijo que estaba cansada.`, `told me`]], [`«Me dijo que»: She ____ me that she was tired.`, `told`, `said / spoke`, `Con persona después: told.`]),
			rule(`Cuándo no hace falta retroceder`, `Si lo que dijo sigue siendo verdad y lo cuentas enseguida, a veces el verbo no cambia: She says she lives in Boston. Pero con un hecho pasado, o con tomorrow → the next day, el cambio es normal. En los ejercicios, el contexto te lo dice.`, [[`He told me he didn't know the answer.`, `Me dijo que no sabía la respuesta.`, `didn't know`], [`She said she had never been to Alaska.`, `Dijo que nunca había estado en Alaska.`, `had never been`]], [`Un hecho pasado se cuenta en…`, `un tiempo más atrás`, `presente / futuro`, `Lo que ya pasó pide un paso atrás.`])
		],
		recall: [`She says she is tired. (presente: no cambia)`, `She said she was tired. (hoy: un paso atrás)`],
		remember: [`said that / told me that; el verbo da un paso atrás (is → was, will → would, have done → had done).`, `tomorrow → the next day; yesterday → the day before; here → there.`],
		vocab: `to promise = prometer
to admit = admitir
the next day = el día siguiente
the day before = el día anterior
then = entonces
there = allí
a report = informe
the meeting = la reunión
to cancel = cancelar
a rumor = rumor
a message = mensaje
to explain = explicar`,
		table: { columns: [`dijo`, `contado`], rows: [[`«I'm tired.»`, `She said she was tired.`], [`«I will call you.»`, `He said he would call me.`], [`«I have finished.»`, `He said he had finished.`], [`«I'll see you tomorrow.»`, `She said she would see me the next day.`]] },
		context: [`My sister called yesterday. She said she was at the airport and that her flight had been canceled. She told me she would call again the next day. I said I could pick her up.`, `Mi hermana llamó ayer. Dijo que estaba en el aeropuerto y que su vuelo había sido cancelado. Me dijo que volvería a llamar al día siguiente. Yo dije que podía ir a recogerla.`],
		mistakes: [[`She said me that she was tired.`, `She told me that she was tired.`, `Said no lleva persona; told sí.`], [`He said he will come the next day.`, `He said he would come the next day.`, `Will da un paso atrás: would.`]],
		s: `Yesterday Ana ____ tired, so we went home. | told me that she was / told me she was / said that she was / said she was | - | Ayer Ana me dijo que estaba cansada, así que nos fuimos a casa. | Said sin persona, told me con persona; después, el verbo da un paso atrás: she was. | tiles: said, told, me, that, she, was, is
"I will call you tomorrow," he said. → He said ____ the next day. | he would call me / that he would call me | - | «Te llamaré mañana», dijo. → Dijo que me llamaría al día siguiente. | Will da un paso atrás: he would call me, sin did ni will. | tiles: that, he, would, call, me, will
When I met her, she told me she ____ in Boston, but now she lives in Denver. | lived | lives, has lived, would live | Cuando la conocí, me dijo que vivía en Boston, pero ahora vive en Denver. | Un presente contado en pasado: lived.
Tom said he ____ finished the report when I arrived. | had | has, was, did | Tom dijo que ya había terminado el informe cuando llegué. | Have done da un paso atrás: had done.
"We are going to the beach tomorrow," they said. → They said they ____ going to the beach the next day. | were | are, was, had been | «Mañana vamos a la playa», dijeron. → Dijeron que irían a la playa al día siguiente. | Are da un paso atrás: were.
"I can't come," she said. → She told me ____ the next day. | she couldn't come / that she couldn't come | - | «No puedo venir», dijo. → Me dijo que no podía venir al día siguiente. | Can't da un paso atrás: couldn't; el sujeto pasa de I a she. | tiles: that, she, couldn't, come, I, can't
"I'll see you tomorrow," he said. → He said he would see me the ____ day. | next / following | last, tomorrow, before | «Te veo mañana», dijo. → Dijo que me vería al día siguiente. | Tomorrow pasa a the next day.
"I was here yesterday." → He said he had been there ____. | the day before / the previous day | yesterday, tomorrow, the next day | «Estuve aquí ayer». → Dijo que había estado allí el día anterior. | Yesterday pasa a the day before.
He ____ me that he was hungry. | told | said, spoke, talked | Me dijo que tenía hambre. | Con persona (me) se usa told.
She ____ she was tired. | said | told, spoke, talked | Dijo que estaba cansada. | Sin persona se usa said.
Mark ____ us that the meeting was canceled. | told | said, spoke, talked | Mark nos dijo que la reunión estaba cancelada. | Con persona (us) se usa told.
At the time, he said he ____ know, but later he found out. | didn't | doesn't, don't, hasn't | Entonces dijo que no sabía, pero más tarde se enteró. | Don't know da un paso atrás: didn't know.
Before her trip, she told me she ____ never been to Canada. | had | has, have, was | Antes de su viaje, me dijo que nunca había estado en Canadá. | Have been da un paso atrás: had been.
"I'm working on a report," he said. → He said he ____ working on a report. | was | is, has been, were | «Estoy trabajando en un informe», dijo. → Dijo que estaba trabajando en un informe. | Am da un paso atrás: was.
She said she ____ help me with the move, but she never came. | would | will, did, has | Dijo que me ayudaría con la mudanza, pero nunca vino. | Will da un paso atrás: would.
My brother said he ____ to quit, but he changed his mind. | was going | is going, goes, will go | Mi hermano dijo que iba a renunciar, pero cambió de idea. | Am going to da un paso atrás: was going to.
"I saw her yesterday," he said. → He said ____ the day before. | he had seen her / that he had seen her | - | «La vi ayer», dijo. → Dijo que la había visto el día anterior. | Un pasado se cuenta con had + participio: he had seen her. | tiles: that, he, had, seen, her, has, I
We were in Rome last year. He told me he loved it ____. | there | here, then, where | Estuvimos en Roma el año pasado. Me dijo que le encantaba allí. | Here pasa a there.
He told me ____ the meeting was at ten. | that | what, which, if | Me dijo que la reunión era a las diez. | Después de told me va that (se puede omitir).
"I hate my commute," said Rosa. → Rosa said that ____ hated her commute. | she | I, you, her | «Odio mi trayecto al trabajo», dijo Rosa. → Rosa dijo que odiaba su trayecto al trabajo. | I pasa a she cuando lo cuenta otra persona.
"We love our new house," they said. → They said that they loved ____ new house. | their | our, her, its | «Nos encanta nuestra casa nueva», dijeron. → Dijeron que les encantaba su casa nueva. | Our pasa a their.`
	}),
	read('en_b1_1_read_radio', 'The night Martians landed on the radio', {
		covers: ['enb11.reported', 'enb11.narrative'],
		hook: `En 1938 una obra de radio sobre una invasión de Marte llenó los periódicos al día siguiente. Lo curioso es lo que contaron los periódicos, y lo que descubrieron los historiadores después.`,
		intro: `El 30 de octubre de 1938, una cadena de radio de Estados Unidos emitió una versión de «La guerra de los mundos», contada como si fueran noticias de última hora. Al día siguiente, los periódicos dijeron que había causado pánico en todo el país. Años después, los investigadores vieron que el pánico fue mucho menor. El texto usa reported speech: lo que dijeron los periódicos, lo que contó Welles, lo que dicen hoy los historiadores. Lee distinguiendo qué es un hecho y quién lo cuenta, porque aquí lo importante es quién lo dice.`,
		tips: [
			rule(`Quién lo dice`, `En el texto casi todo está contado por alguien: newspapers said, historians say, Welles told reporters. Con said that + pasado, el texto no afirma que sea verdad: solo cuenta lo que se dijo. Fíjate en el verbo retrocedido: had caused, had never wanted.`, [[`Newspapers said that the play had caused mass panic.`, `Los periódicos dijeron que la obra había causado pánico en masa.`, `said that,had caused`], [`Welles told reporters that they had never wanted to scare anyone.`, `Welles dijo a los periodistas que nunca habían querido asustar a nadie.`, `told reporters,had never wanted`]], [`«Newspapers said that the panic was huge» significa…`, `los periódicos lo contaron así`, `sin duda fue enorme / nadie lo contó`, `Said that cuenta lo que dijeron, sin garantizar que sea verdad.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.4, label: `Oct. 30, 1938`, de: `The radio play was broadcast.` }, { at: -1.8, label: `next day`, de: `Newspapers said there was panic.` }, { at: -0.4, label: `today`, de: `Historians say it was smaller.` }] } }),
			rule(`Hechos y exageración`, `El texto cambia de idea a mitad: primero, lo que contaron los periódicos; luego, lo que dicen los historiadores. Palabras clave: probably (probablemente), exaggerated (exagerado), some people (algunas personas, no todas). Muestran que algo es posible, pero no seguro.`, [[`The stories were probably exaggerated.`, `Las historias probablemente estaban exageradas.`, `probably exaggerated`], [`Some people did get frightened.`, `Algunas personas sí se asustaron.`, `Some people`]], [`«Some people were scared» significa que…`, `no todos se asustaron`, `todos se asustaron / nadie se asustó`, `Some = algunos, no todos.`]),
			rule(`Fechas y nombres`, `En inglés, la fecha se escribe con el mes primero: October 30, 1938 (30 de octubre de 1938). H. G. Wells es el autor del libro; Orson Welles dirigió la obra de radio. No son la misma persona: se parecen los apellidos.`, [[`on the evening of October 30, 1938`, `la tarde del 30 de octubre de 1938`, `October 30, 1938`], [`a novel by H. G. Wells`, `una novela de H. G. Wells`, `H. G. Wells`]], [`En EE. UU., «October 30» se escribe…`, `con el mes primero`, `con el día primero / sin mes`, `El inglés de EE. UU. pone primero el mes.`])
		],
		vocab: `a radio play = obra de radio
a broadcast = emisión
a station = emisora
a news bulletin = boletín de noticias
a reporter = reportero
panic = pánico
to frighten = asustar
exaggerated = exagerado
a historian = historiador
advertising = publicidad
a headline = titular
to tune in = sintonizar`,
		remember: [`said that / told reporters that: cuentan lo que dijeron, no garantizan que sea cierto.`, `El mes va primero en las fechas de EE. UU.`],
		exam: EXAM_READ,
		passageTitle: 'The night Martians landed on the radio',
		text: `On the evening of October 30, 1938, millions of Americans were listening to the radio. On one station, a music program suddenly stopped. A voice said that something strange had been seen on Mars. A few minutes later, reporters said that metal cylinders had landed on a farm in New Jersey and that creatures from Mars were coming out of them.

It was not real. It was a radio play of "The War of the Worlds," a novel by H. G. Wells, performed by a young director named Orson Welles and his theater group. Welles had decided to tell the story like a news broadcast, with "reporters," "scientists," and even a "government official." The play said at the beginning that it was fiction, but many listeners had tuned in late and missed the announcement.

The next day, newspapers across the country said that the play had caused mass panic. One headline said that listeners had been in a panic. Welles told reporters that he and his group had never wanted to scare anyone.

Today, many historians say that the panic was smaller than the newspapers reported. A lot of people were listening to a popular comedy show on another station, so not so many people heard the play. Some people did get frightened, and some called the police or the newspapers. But the stories about people running into the streets were probably exaggerated. Some historians think that newspapers liked the story because radio was taking advertising money from them.

Even so, there is a lesson here. When a story sounds exciting, ask who said it, and how they know.`,
		tr: `La tarde del 30 de octubre de 1938, millones de estadounidenses escuchaban la radio. En una emisora, un programa de música se interrumpió de repente. Una voz dijo que se había visto algo extraño en Marte. Unos minutos después, unos reporteros dijeron que unos cilindros de metal habían aterrizado en una granja de Nueva Jersey y que de ellos salían criaturas de Marte.

No era real. Era una obra de radio de «La guerra de los mundos», una novela de H. G. Wells, representada por un joven director llamado Orson Welles y su grupo de teatro. Welles había decidido contar la historia como una emisión de noticias, con «reporteros», «científicos» e incluso un «funcionario del gobierno». La obra decía al principio que era ficción, pero muchos oyentes habían sintonizado tarde y no oyeron el aviso.

Al día siguiente, los periódicos de todo el país dijeron que la obra había causado pánico en masa. Un titular decía que los oyentes habían entrado en pánico. Welles dijo a los periodistas que él y su grupo nunca habían querido asustar a nadie.

Hoy, muchos historiadores dicen que el pánico fue menor de lo que contaron los periódicos. Mucha gente escuchaba un popular programa de humor en otra emisora, así que no fueron tantos los que oyeron la obra. Algunas personas sí se asustaron, y algunas llamaron a la policía o a los periódicos. Pero las historias de gente corriendo por las calles probablemente estaban exageradas. Algunos historiadores creen que a los periódicos les gustaba la historia porque la radio les quitaba dinero de publicidad.

Aun así, hay una lección. Cuando una historia suena emocionante, pregunta quién la contó y cómo lo sabe.`,
		q: `When was the radio play broadcast? | *on October 30, 1938 | in 1898 | on Halloween, 1948 || «On the evening of October 30, 1938.» || ¿Cuándo se emitió la obra de radio?
What stopped suddenly on the radio? | the news | *a music program | a baseball game || «a music program suddenly stopped». || ¿Qué se interrumpió de repente en la radio?
What did the voice on the radio say first? | There was a fire in New York. | The president was coming to speak. | *Something strange had been seen on Mars. || «a voice said that something strange had been seen on Mars». || ¿Qué dijo primero la voz de la radio?
Where did the «metal cylinders» land? | *on a farm in New Jersey | in Texas | in the ocean || «landed on a farm in New Jersey». || ¿Dónde aterrizaron los «cilindros de metal»?
Who wrote the novel? | Orson Welles | *H. G. Wells | the reporters || «a novel by H. G. Wells». || ¿Quién escribió la novela?
How did Welles decide to tell the story? | like a fairy tale | like a song | *like a news broadcast || «tell the story like a news broadcast». || ¿Cómo decidió contar la historia Welles?
Why did some listeners miss the announcement? | The radio was broken. | *They had tuned in late. | They were asleep. || «many listeners had tuned in late and missed the announcement». || ¿Por qué algunos oyentes no oyeron el aviso?
What did the newspapers say the next day? | *The play had caused mass panic. | The play was boring. | The play was canceled. || «newspapers across the country said that the play had caused mass panic». || ¿Qué dijeron los periódicos al día siguiente?
What did Welles tell reporters? | He wanted to scare people. | He was not sorry about the panic. | *They had never wanted to scare anyone. || «Welles told reporters that he and his group had never wanted to scare anyone.» || ¿Qué dijo Welles a los periodistas?
What do many historians say today? | The panic was bigger. | *The panic was smaller than reported. | There was no play. || «the panic was smaller than the newspapers reported». || ¿Qué dicen hoy muchos historiadores?
Why did fewer people hear the play? | It was too late at night. | The radio stations closed. | *Many were listening to a comedy show. || «A lot of people were listening to a popular comedy show on another station.» || ¿Por qué lo oyeron menos personas?
What does «probably exaggerated» suggest about the stories of people running into the streets? | *They may not be completely true. | They are surely true. | They were invented by Welles. || Probably indica que no es seguro: los historiadores dudan. || ¿Qué sugiere «probably exaggerated» sobre las historias de gente en la calle?
Why might newspapers have liked the story, according to some historians? | They loved science fiction. | They wanted to help Welles. | *Radio was taking advertising money from them. || «newspapers liked the story because radio was taking advertising money from them». || ¿Por qué pudo gustarles la historia a los periódicos, según algunos historiadores?
What is the lesson of the text? | *Ask who says a story and how they know. | Never listen to the radio. | Science fiction is dangerous. || «When a story sounds exciting, ask who said it, and how they know.» || ¿Cuál es la lección del texto?`
	}),
	listen('en_b1_1_listen_neighbor', 'What the landlord said', {
		covers: ['enb11.reported'],
		hook: `Omar cuenta a su compañera de apartamento lo que le dijo el casero y lo que le contó la nueva vecina. ¿Se puede fiar uno de lo que dice el casero?`,
		intro: `Dos compañeros de apartamento se ponen al día: la calefacción no funciona, el casero ha dicho cosas y ha llegado una vecina nueva. Casi todo lo que oyes es reported speech en una conversación real: he said (that), she told me (that), he hadn't promised anything. Escucha primero para saber quién dijo qué, y luego para comprobar si las promesas del casero coinciden con lo que hizo. Hay dos o tres preguntas que piden deducir lo que Jess y Omar piensan, aunque no lo digan.`,
		tips: [
			rule(`Quién dijo qué`, `Cuando alguien cuenta lo que otro dijo, hay dos voces. Fíjate en el sujeto de said y told: he said (el casero), she told me (la vecina). Apunta cada cosa con su dueño, porque las preguntas lo mezclan.`, [[`He said he would send a repairman on Thursday.`, `Dijo que mandaría a un técnico el jueves.`, `He said,would send`], [`She told me she worked at a bakery.`, `Me dijo que trabajaba en una panadería.`, `She told me`]], [`«She told me she worked at a bakery» lo dijo…`, `la vecina`, `el casero / Omar`, `She = la vecina; told me = me dijo.`], { visual: pairs(`quién`, `qué dijo`, [[`the landlord`, `he would send a repairman on Thursday`], [`the landlord`, `the rent would go up in January`], [`Paula`, `she had moved from Seattle`], [`Paula`, `she worked at a bakery`]], `Cada afirmación con su dueño.`) }),
			rule(`El verbo da un paso atrás`, `Lo que ya pasó antes de que lo dijeran va en past perfect: he hadn't promised anything; the elevator had been broken. Lo que iba a pasar va con would: the rent would go up. Si oyes would, era un plan o una promesa.`, [[`He said he hadn't promised anything.`, `Dijo que no había prometido nada.`, `hadn't promised`], [`He said the rent would go up in January.`, `Dijo que el alquiler subiría en enero.`, `would go up`]], [`«the rent would go up» habla de…`, `un futuro que anunció`, `algo que ya pasó / algo que nunca pasa`, `would después de said = un futuro contado desde el pasado.`]),
			rule(`Entre líneas`, `Jess y Omar no dicen «no me fío del casero», pero se nota: «I know», «Unbelievable», «this time I'll keep a copy». Escucha el tono y las pequeñas frases: te dicen lo que piensan.`, [[`I think he doesn't read his messages.`, `Creo que no lee sus mensajes.`, `doesn't read`], [`This time I'll keep a copy.`, `Esta vez me quedaré con una copia.`, `keep a copy`]], [`«This time I'll keep a copy» sugiere que…`, `no se fía de lo que prometen`, `confía mucho / quiere irse`, `Quiere una prueba por escrito porque ya la engañaron.`])
		],
		vocab: `a landlord = casero, propietario
a heater = calefacción, calentador
a repairman = técnico
the rent = el alquiler
to go up = subir
a neighbor = vecino
a bakery = panadería
an elevator = ascensor, elevador
to be broken = estar roto
to promise = prometer
unbelievable = increíble
a copy = copia`,
		remember: [`he said / she told me + un paso atrás; would = lo que iba a pasar.`, `Apunta cada afirmación con su dueño.`],
		exam: EXAM_LISTEN,
		speakers: { Jess: 'female', Omar: 'male' },
		passageTitle: 'What the landlord said',
		text: `Jess: Hey Omar, did you talk to the landlord about the heater?
Omar: Yes. He said he would send a repairman on Thursday.
Jess: He told me the same thing two weeks ago.
Omar: I know. I told him the apartment was freezing, and he said he was sorry. Then he said the rent would go up in January.
Jess: What? Again? He told us last year that it wouldn't change.
Omar: Exactly. I reminded him of that, and he said he hadn't promised anything.
Jess: Unbelievable. By the way, did you meet the new neighbor?
Omar: Yes! She said her name was Paula, and that she had moved from Seattle last week.
Jess: Seattle? That's a long way. What's she like?
Omar: Very nice. She told me she worked at a bakery and that she was going to bring us fresh bread on Saturday, to say hello.
Jess: Did she say anything about noise?
Omar: She said she had a dog, but she promised he was very quiet. His name is Biscuit.
Jess: Biscuit? I already like her.
Omar: She also told me the elevator had been broken since Monday.
Jess: Did the landlord say anything about that?
Omar: He said he hadn't heard about it. I think he doesn't read his messages.
Jess: Then I'll write him a letter. And this time I'll keep a copy.`,
		tr: `Jess: Oye, Omar, ¿hablaste con el casero sobre la calefacción?
Omar: Sí. Dijo que mandaría a un técnico el jueves.
Jess: A mí me dijo lo mismo hace dos semanas.
Omar: Ya lo sé. Le dije que el apartamento estaba helado y me dijo que lo sentía. Luego dijo que el alquiler subiría en enero.
Jess: ¿Qué? ¿Otra vez? Nos dijo el año pasado que no cambiaría.
Omar: Exacto. Se lo recordé y dijo que él no había prometido nada.
Jess: Increíble. Por cierto, ¿conociste a la nueva vecina?
Omar: ¡Sí! Dijo que se llamaba Paula y que se había mudado de Seattle la semana pasada.
Jess: ¿Seattle? Queda muy lejos. ¿Cómo es?
Omar: Muy simpática. Me contó que trabajaba en una panadería y que el sábado nos iba a traer pan fresco, para saludarnos.
Jess: ¿Dijo algo del ruido?
Omar: Dijo que tenía un perro, pero me prometió que era muy tranquilo. Se llama Biscuit.
Jess: ¿Biscuit? Ya me cae bien.
Omar: También me dijo que el ascensor llevaba roto desde el lunes.
Jess: ¿Dijo algo el casero sobre eso?
Omar: Dijo que no se había enterado. Creo que no lee sus mensajes.
Jess: Entonces le escribiré una carta. Y esta vez me quedaré con una copia.`,
		q: `What did the landlord say he would do on Thursday? | *send a repairman | lower the rent | paint the apartment || «He said he would send a repairman on Thursday.» || ¿Qué dijo el casero que haría el jueves?
When did the landlord tell Jess the same thing? | yesterday | last year | *two weeks ago || «He told me the same thing two weeks ago.» || ¿Cuándo le dijo lo mismo el casero a Jess?
What did Omar tell the landlord about the apartment? | *It was freezing. | It was too noisy. | It was too small. || «I told him the apartment was freezing.» || ¿Qué le dijo Omar al casero sobre el apartamento?
What else did the landlord say? | The rent would go down. | *The rent would go up in January. | They had to move. || «he said the rent would go up in January». || ¿Qué más dijo el casero?
What had the landlord told them last year? | *The rent wouldn't change. | The rent would go up. | He would sell the building. || «He told us last year that it wouldn't change.» || ¿Qué les había dicho el casero el año pasado?
How does the landlord answer when Omar reminds him? | He says he is sorry. | He says he will lower the rent. | *He says he hadn't promised anything. || «he said he hadn't promised anything». || ¿Cómo responde el casero cuando Omar se lo recuerda?
What is the new neighbor's name? | Biscuit | Jess | *Paula || «She said her name was Paula.» || ¿Cómo se llama la nueva vecina?
Where did Paula move from? | *from Seattle | from Chicago | from Boston || «she had moved from Seattle last week». || ¿De dónde se mudó Paula?
What does Paula do? | She is a teacher. | *She works at a bakery. | She is a nurse. || «She told me she worked at a bakery.» || ¿A qué se dedica Paula?
What is she going to bring on Saturday? | cake | coffee | *bread || «she was going to bring us fresh bread on Saturday». || ¿Qué va a traer el sábado?
What is Biscuit? | *a dog | a cat | a baker || «She said she had a dog... His name is Biscuit.» || ¿Qué es Biscuit?
Since when has the elevator been broken? | since January | *since Monday | since last year || «the elevator had been broken since Monday». || ¿Desde cuándo está roto el ascensor?
Why does Omar say the landlord doesn't know about the elevator? | He lives far away. | *He probably doesn't read his messages. | He never lives there. || «I think he doesn't read his messages.» || ¿Por qué cree Omar que el casero no sabe lo del ascensor?
Why does Jess say «this time I'll keep a copy»? | *She doesn't trust the landlord's words. | She wants to move. | She likes writing letters. || El casero ya negó sus promesas, así que quiere una prueba. || ¿Por qué dice Jess que esta vez se quedará con una copia?`
	}),
	dictation('en_b1_1_dictation', 'Experiencias e historias', {
		covers: ['enb11.pp-continuous', 'enb11.pp-simple-continuous', 'enb11.past-perfect', 'enb11.narrative', 'enb11.would-used-to', 'enb11.second-conditional', 'enb11.wish', 'enb11.zero-unless', 'enb11.deduction', 'enb11.reported'],
		hook: `Escucha y escribe: en este nivel casi todo lo difícil de oír son contracciones: I've been, I'd, hadn't, she'd. Se dicen muy rápido y casi no se oyen.`,
		intro: `Veintidós frases con lo que has visto en la primera mitad del nivel: lo que llevas haciendo, historias en pasado, costumbres, deseos, hipótesis, deducciones y lo que alguien dijo. Las dificultades de oído son las contracciones: I've been suena «aiv bin», I'd suena «aid» (I would o I had), hadn't casi no suena la d, y la -ed de used to es muda («iust tu»). Escucha cada frase todas las veces que quieras y escríbela entera. Si dudas entre had y would, el resto de la frase te dice cuál es: después de had va un participio; después de would, un verbo base.`,
		tips: [
			rule(`I've been, she's been, I'd been`, `Have been se dice rápido: «aiv bin». Es have, no of: nunca escribas «I of been». Con she o it, suena she's been, it's been (is o has: aquí es has). Escucha si después viene un verbo con -ing: es el present perfect continuous.`, [[`I've been waiting for an hour.`, `Llevo una hora esperando.`, `I've been waiting`], [`It's been raining all day.`, `Ha estado lloviendo todo el día.`, `It's been raining`]], [`Oyes «aiv bin working». Escribes:`, `I've been working`, `I of been working / I been working`, `I've = I have; después, been + -ing.`], { visual: pairs(`suena…`, `se escribe…`, [[`«aiv bin»`, `I've been`], [`«hadnt»`, `hadn't`], [`«aid»`, `I'd (would o had)`], [`«iust tu»`, `used to`]], `Cuatro sonidos que se confunden.`) }),
			rule(`I'd: would o had`, `I'd suena igual con would y con had. Mira lo que sigue: I'd + verbo base = would (I'd travel); I'd + participio = had (I'd already left). Y hadn't: la d casi no suena, pero está: «had-nt».`, [[`I'd travel the world if I had more money.`, `Viajaría por el mundo si tuviera más dinero.`, `I'd travel`], [`When we arrived, the movie hadn't started.`, `Cuando llegamos, la película no había empezado.`, `hadn't started`]], [`«I'd left» es…`, `I had left`, `I would left / I did left`, `I'd + participio = had.`]),
			rule(`Used to, wish y if only`, `En used to, la d casi no suena: «iust tu». En la negativa y la pregunta es use to (didn't use to). En un deseo: I wish I had… / I wish it were… / If only I knew. Escucha were: «uer».`, [[`I used to live in Texas.`, `Antes vivía en Texas.`, `used to live`], [`I wish it were Saturday.`, `Ojalá fuera sábado.`, `wish it were`]], [`Después de didn't oyes «iust tu». Escribes…`, `didn't use to`, `didn't used to / didn't using to`, `Con did o didn't, la d se pierde: use to.`])
		],
		recall: [`I've been waiting. / I'd like a coffee. (contracciones del nivel)`, `I'd left. / hadn't. / I wish it were Friday. (hoy)`],
		remember: [`I've = I have (nunca «of»); I'd = would o had según lo que siga.`, `Después de didn't: use to; I wish + were / could.`],
		exam: `Escribir con exactitud lo que se oye, con las formas cortas y los tiempos correctos, es una tarea habitual de las pruebas de escucha de nivel intermedio, y lo que haces al tomar notas.`,
		s: `I've been waiting for you for an hour. | Llevo una hora esperándote.
How long have you been living here? | ¿Cuánto llevas viviendo aquí?
I've read three books this month. | He leído tres libros este mes.
She has known him since she was ten. | Lo conoce desde que tenía diez años.
By the time we got to the station, the train had left. | Para cuando llegamos a la estación, el tren ya había salido.
I couldn't get in because I'd left my keys at work. | No pude entrar porque había dejado las llaves en el trabajo.
He was walking home when it started to rain. | Iba caminando a casa cuando empezó a llover.
We hadn't eaten all day, so we were very hungry. | No habíamos comido en todo el día, así que teníamos mucha hambre.
I used to live in Texas, but now I live in Maine. | Antes vivía en Texas, pero ahora vivo en Maine.
Every summer we would stay at my grandmother's farm. | Cada verano nos quedábamos en la granja de mi abuela.
I'm still getting used to the winter here. | Todavía me estoy acostumbrando al invierno de aquí.
If I had more time, I would learn to play the guitar. | Si tuviera más tiempo, aprendería a tocar la guitarra.
If I were you, I would ask for help. | Yo en tu lugar, pediría ayuda.
I wish I could speak French. | Ojalá supiera hablar francés.
If only it weren't raining! | ¡Ojalá no estuviera lloviendo!
If you heat ice, it melts. | Si calientas hielo, se derrite.
Take an umbrella in case it rains. | Lleva un paraguas por si llueve.
You can borrow my car as long as you drive carefully. | Puedes usar mi carro siempre que manejes con cuidado.
He's only ten, so he can't be your teacher. | Solo tiene diez años, así que no puede ser tu profesor.
She must be tired. She's been working since six. | Debe de estar cansada. Lleva trabajando desde las seis.
My landlord said he would fix the heater on Thursday. | Mi casero dijo que arreglaría la calefacción el jueves.
She told me that she had never been to Alaska. | Me dijo que nunca había estado en Alaska.`
	}),
	repeat('en_b1_1_speak_weak_forms', `have been, I'd, had y if I were`, {
		covers: ['enb11.pp-continuous', 'enb11.past-perfect', 'enb11.would-used-to', 'enb11.second-conditional', 'enb11.wish', 'enb11.deduction', 'enb11.reported'],
		hook: `Los nativos casi no pronuncian have, had y would: los dicen debilitados y pegados al verbo. Aprende esos sonidos y tu inglés sonará fluido.`,
		intro: `Diecisiete frases para practicar cómo suenan de verdad las formas cortas del nivel. Primero, have been: en una frase normal suena «əv bin», casi sin la a de have. Segundo, I'd y she'd: una sola sílaba («aid», «shid»), sea would o had. Tercero, used to suena «iuste» y were en if I were you se debilita a «uər». Cuarto, las palabras importantes (el verbo, el sustantivo) llevan el acento; las pequeñas (have, been, had) se dicen deprisa. Escucha cada frase y repítela entera, a la velocidad de la voz, sin separar las palabras.`,
		tips: [
			rule(`Have been se debilita`, `En I've been waiting, have se reduce a «əv» y been a «bin» (con i corta). Lo que se oye con fuerza es el verbo: WAITING. No pronuncies «ai jav bien». Con she o it, 's: she's been.`, [[`I've been waiting for an hour.`, `Llevo una hora esperando.`, `I've been waiting`], [`How long have you been working here?`, `¿Cuánto llevas trabajando aquí?`, `have you been working`]], [`En «I've been waiting», la palabra más fuerte es…`, `waiting`, `have / been`, `El verbo con -ing lleva el acento.`], { visual: pairs(`escrito`, `suena…`, [[`I have been`, `«aiv bin»`], [`she has been`, `«shiz bin»`], [`I would`, `«aid»`], [`I had`, `«aid»`]], `Las formas cortas casi no se oyen.`) }),
			rule(`I'd, she'd: una sola sílaba`, `I'd es would o had: «aid». She'd, he'd, we'd: «shid», «hid», «uid». Lo que sigue te dice cuál es: I'd travel (would) o I'd already left (had). No separes: «ai would» suena rígido; «aid» suena natural.`, [[`If I had more time, I'd travel.`, `Si tuviera más tiempo, viajaría.`, `I'd travel`], [`She'd never seen snow before.`, `Nunca había visto nieve.`, `She'd never seen`]], [`«I'd already left» es…`, `I had already left`, `I would already left / I did already left`, `I'd + participio = had.`]),
			rule(`Used to, wish y were`, `Used to suena «iuste» (la d desaparece junto a la t). Wish lleva una i corta («uish», no «uiish»). Y en if I were you, were se dice débil, «uər»: if I were you suena «if ai uər iu».`, [[`I used to live in Texas.`, `Antes vivía en Texas.`, `used to live`], [`If I were you, I'd call her.`, `Yo en tu lugar, la llamaría.`, `If I were you`]], [`«Wish» se pronuncia con…`, `una i corta`, `una i larga como «uiish» / una e`, `Wish rima con fish: i corta.`], { visual: pairs(`palabra`, `suena…`, [[`used to`, `«iuste»`], [`wish`, `«uish» (i corta)`], [`were (débil)`, `«uər»`], [`wouldn't`, `«udnt»`]], `Cuatro sonidos del nivel.`) })
		],
		recall: [`I'll, won't, I'd (A2: formas cortas)`, `I've been, she'd, hadn't, if I were (hoy)`],
		remember: [`I've been «aiv bin»; I'd «aid»; she'd «shid»; used to «iuste».`, `Acento en el verbo o en el sustantivo; had, have y been, rápidos.`],
		exam: `Pronunciar con claridad las formas cortas y mantener el ritmo de la frase es lo que se valora en una prueba oral de nivel intermedio.`,
		s: `I've been waiting for an hour. | Llevo una hora esperando.
How long have you been working here? | ¿Cuánto llevas trabajando aquí?
She's been studying since nine. | Lleva estudiando desde las nueve.
They haven't been sleeping well. | No han estado durmiendo bien.
I'd already left when he called. | Ya me había ido cuando llamó.
She'd never seen snow before. | Nunca había visto nieve.
We hadn't eaten all day. | No habíamos comido en todo el día.
If I had more time, I'd travel. | Si tuviera más tiempo, viajaría.
If I were you, I'd call her. | Yo en tu lugar, la llamaría.
I wish I had a bigger kitchen. | Ojalá tuviera una cocina más grande.
I wish it weren't raining. | Ojalá no estuviera lloviendo.
If only I could speak French! | ¡Ojalá supiera hablar francés!
I used to live in Texas. | Antes vivía en Texas.
I'm not used to the cold yet. | Todavía no estoy acostumbrado al frío.
It must be late. | Debe de ser tarde.
He can't be a doctor. He's only ten. | No puede ser médico. Solo tiene diez años.
She said she would call me the next day. | Dijo que me llamaría al día siguiente.`
	}),
	converse('en_b1_1_speak_check', 'Experiencias y cuánto llevas haciéndolo', {
		covers: ['enb11.pp-continuous', 'enb11.pp-simple-continuous', 'enb11.narrative', 'enb11.would-used-to', 'enb11.second-conditional', 'enb11.wish'],
		hook: `Una persona nueva en tu ciudad quiere conocerte: cuéntale qué llevas haciendo, cómo eras antes y qué harías si pudieras cambiar algo.`,
		intro: `Una comprobación corta de la primera mitad del nivel. Una IA que tú elijas hace de alguien que acaba de conocerte en un curso o en una fiesta, y te hace preguntas sobre tu vida: cuánto tiempo llevas en tu trabajo o tu ciudad, cómo eras antes, qué cosas te cuesta acostumbrarte y qué cambiarías si pudieras. Responde con frases completas y, sobre todo, da opinión y cuenta una pequeña historia. Copias el mensaje, hablas en voz alta y vuelves con la puntuación. «Slower, please» y «Can you repeat that?» están siempre permitidos.`,
		tips: [
			rule(`Cuánto llevas haciendo algo`, `Para decir qué llevas haciendo, usa have been + -ing con for o since: I've been living here for three years. I've been learning English since January. Para un estado, el simple: I've known her for years.`, [[`I've been working here since 2021.`, `Trabajo aquí desde 2021.`, `I've been working`], [`How long have you been studying English?`, `¿Cuánto llevas estudiando inglés?`, `have you been studying`]], [`«Llevo dos años viviendo aquí»: I've been living here ____ two years.`, `for`, `since / during`, `Una duración lleva for.`], { visual: pairs(`quieres decir`, `frase`, [[`cuánto tiempo llevas`, `I've been living here for two years.`], [`desde cuándo`, `I've been working here since May.`], [`cuántas veces`, `I've visited Chicago twice.`], [`algo que sabes`, `I've known her for years.`]], `Cuatro preguntas, cuatro respuestas.`) }),
			rule(`Cuenta una pequeña historia`, `Para contar algo que te pasó, usa los tres pasados: past simple para los hechos (I missed the train), past continuous para la escena (it was raining) y past perfect para lo anterior (I had forgotten my ticket). Conecta con then, after that, in the end.`, [[`It was raining when I left, and I had forgotten my umbrella.`, `Llovía cuando salí y se me había olvidado el paraguas.`, `was raining,had forgotten`], [`In the end, a stranger gave me his.`, `Al final, un desconocido me dio el suyo.`, `In the end`]], [`Lo que ya había pasado antes de la escena va en…`, `past perfect`, `past simple / present`, `Lo anterior: had + participio.`]),
			rule(`Opinión: if I were… y I wish…`, `Para dar tu opinión sobre cosas imaginarias, usa if + pasado, would: If I could, I would move to the coast. Para un deseo, I wish I had more time. Y para el pasado: I used to…, I'm used to…, I'm getting used to….`, [[`If I could change one thing, I would work fewer hours.`, `Si pudiera cambiar una cosa, trabajaría menos horas.`, `If I could,I would work`], [`I wish I had more free time.`, `Ojalá tuviera más tiempo libre.`, `I wish I had`]], [`«Ojalá tuviera más tiempo»: I wish I ____ more time.`, `had`, `would have / have`, `Un deseo sobre el presente: past simple.`])
		],
		vocab: `a hometown = ciudad natal
to move = mudarse
a hobby = pasatiempo
free time = tiempo libre
a coworker = compañero de trabajo
to get used to = acostumbrarse a
a change = cambio
a story = historia
for years = durante años
since last year = desde el año pasado
to miss = echar de menos
an experience = experiencia`,
		remember: [`for + duración, since + momento; have been + -ing.`, `Historia: past simple, past continuous y past perfect; opinión: if + pasado, would.`],
		exam: `Contar tus experiencias, tu historia y tu opinión con frases completas, sin parar a cada paso, es la forma que tiene una prueba oral de nivel intermedio de medir el habla.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 5, minExchanges: 6,
		topic: `Una persona acaba de conocerte. Cuéntale cuánto tiempo llevas en tu trabajo, tus estudios o tu ciudad, cómo eras antes (used to), a qué te has acostumbrado o te cuesta acostumbrarte, una historia que te pasó y qué cambiarías si pudieras. Da tu opinión, no solo datos.`,
		practisePoints: [`Decir cuánto llevas haciendo algo: I've been … for / since …`, `Contar una historia corta con past simple, past continuous y past perfect`, `Hablar de cambios y deseos: I used to…, I'm used to…, If I could…, I wish…`],
		scoringCriteria: [`usa have been + -ing con for o since`, `distingue el past simple, el continuous y el past perfect al contar`, `forma bien un condicional con if + pasado y would, o un deseo con wish`, `hace al menos una pregunta de vuelta y da su opinión`],
		targetVocabulary: [`I've been … for / since`, `How long have you been …?`, `I used to …`, `I'm used to …`, `If I could, I would …`, `I wish I had …`],
		priorityErrors: [`el presente con since o for en lugar de have been + -ing`, `would después de if`, `be used to con el verbo base en lugar de -ing`]
	}),
];

export const scenes = {
	en_b1_1_listen_lighthouse: 'a white lighthouse tower on a rocky shore of a big lake at sunset, an older man in a warm jacket polishing the brass rail at the top while a woman with a microphone interviews him, a small group of visitors climbing the winding stairs',
	en_b1_1_read_box: 'a wooden crate on a horse wagon at a river dock in the 1840s, two men in old-fashioned clothes carefully lifting it toward a steamboat, bales and barrels on the dock, early morning mist over the water',
	en_b1_1_listen_winter: 'a young woman in a thick winter coat, hat and boots waiting at a snowy bus stop in the early dark, tall glowing office windows behind her, a friend in a scarf laughing next to her with a paper coffee cup',
	en_b1_1_read_whittier: 'a tall fourteen-story concrete apartment building at the foot of steep snowy mountains beside a gray bay, a dark railway tunnel entrance cut into the rock nearby, snow falling and a few small cars waiting in line',
	en_b1_1_listen_lost_found: 'an airport lost-and-found counter with a blue backpack open on top, a woman worker holding up reading glasses and a man worker holding a toy dinosaur, a stuffed shelf of forgotten bags and umbrellas behind them',
	en_b1_1_read_radio: 'a family of four in the 1930s sitting around a big wooden radio in a living room at night, a warm table lamp, a father leaning close with a worried face and a daughter holding her mother by the hand, a newspaper on the floor',
	en_b1_1_listen_neighbor: 'two roommates standing in the hallway of an old apartment building, one holding a letter and the other pointing at a small electric heater on the floor, a closed elevator door, a neighbor door with a doormat and a small dog sitting in front of it'
};
