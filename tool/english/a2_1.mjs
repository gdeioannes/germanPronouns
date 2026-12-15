// English A2.1 · Stories. Compact authoring: see lib.mjs and BRIEF.md.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs, words } from './lib.mjs';

const EXAM_READ = `Entender un relato y contestar sobre lo que pasó, quién lo hizo y cuándo es una tarea habitual de una prueba de lectura, y lo que haces al leer una noticia o un mensaje.`;
const EXAM_LISTEN = `Seguir a alguien que cuenta qué pasó, con el orden de los hechos y los datos de tiempo, es una tarea típica de comprensión oral, y lo que necesitas en una charla o una llamada.`;

export const module = {
	level: 'A2.1',
	title: 'Stories',
	subtitle: 'Cuenta lo que pasó',
	canDo: [
		'Contar lo que hiciste ayer, el fin de semana o en un viaje',
		'Decir cuándo pasó algo: ago, last, yesterday, in 2019',
		'Contar una historia con «cuando» y «mientras»',
		'Hablar de tus experiencias: Have you ever…? I have never…',
		'Comparar y decir el más grande, el mejor, el peor',
		'Hablar del tiempo, de cómo eran las cosas antes y de cosas que son tuyas'
	],
	themes: ['Fin de semana, viajes y anécdotas', 'Historia y fechas', 'El tiempo y las estaciones', 'Experiencias y récords', 'Estaciones, baños y movimiento'],
	exam: ['Contar una experiencia con orden y con los tiempos correctos es lo que se pide en una prueba de nivel elemental, tanto hablando como escribiendo.'],
	structures: [
		['en21.was-were', "El pasado de to be: was / were"],
		['en21.past-regular', "Pasado simple: verbos regulares"],
		['en21.ed-sounds', "Los tres sonidos de -ed"],
		['en21.irregular-1', "Pasado simple: verbos irregulares I"],
		['en21.irregular-2', "Pasado simple: verbos irregulares II"],
		['en21.past-negative-questions', "Pasado simple: negativas y preguntas"],
		['en21.time-past', "El tiempo en pasado: ago, last, yesterday, in, for"],
		['en21.ordinals-dates', "Ordinales y fechas completas"],
		['en21.past-continuous', "Pasado continuo"],
		['en21.when-while', "Pasado simple o continuo: when / while"],
		['en21.weather', "El tiempo y las estaciones"],
		['en21.perfect-1', "Presente perfecto: ever, never"],
		['en21.perfect-2', "Presente perfecto: already, yet, just"],
		['en21.perfect-vs-past', "Presente perfecto o pasado simple"],
		['en21.for-since', "For y since"],
		['en21.two-objects', "Dos objetos: give it to me"],
		['en21.movement', "Preposiciones de movimiento"],
		['en21.adverbs', "Adverbios en -ly"],
		['en21.superlatives', "Superlativos"],
		['en21.used-to', 'Used to'],
		['en21.possessive-pronouns', "Pronombres posesivos y whose"],
		['en21.make-do', "Make o do"],
		['en21.say-tell', "Say o tell, speak o talk"],
		['en21.vocabulary', "Las palabras del nivel"]
	]
};

export const quizzes = [
	fill('en_a2_1_was_were', "Was y were: el pasado de to be", {
		covers: ['en21.was-were'],
		hook: `Una sola palabra, was, sirve para «fui», «era», «estuve» y «estaba»: el pasado de to be es el más fácil de todos.`,
		intro: `Empezamos a contar historias. El pasado de to be tiene solo dos formas: was (con I, he, she, it) y were (con you, we, they). Sirve para ser y para estar, igual que en presente, y para decir dónde naciste: I was born in Lima. El español distingue «fui», «era», «estuve», «estaba»; el inglés usa was o were para todos. El negativo es wasn't y weren't, y la pregunta pone el verbo delante: Were you at home? Casi siempre va con una palabra de tiempo: yesterday, last night, in 2019.`,
		tips: [
			rule(`Dos formas: was y were`, `I, he, she, it: was. You, we, they: were. There was (hubo / había, uno) y there were (varios). Con nombres: Ana was, Ana and Tom were.`, [[`I was at home. We were at school.`, `Estuve en casa. Estuvimos en la escuela.`, `was,were`], [`There was a bank. There were two banks.`, `Había un banco. Había dos bancos.`, `There was,There were`]], [`My parents ____ in Chicago in 2010.`, `were`, `was / are`, `My parents = they: were.`], { visual: people({ 'to be (past)': `was were was were were were`, 'to be (present)': `am are is are are are` }) }),
			rule(`Un verbo para cuatro pasados`, `En español: fui, era, estuve, estaba. En inglés todo es was / were: I was a student (era), I was in Madrid (estuve). El contexto y la palabra de tiempo te dicen cuál es.`, [[`I was a student in 2015.`, `Era estudiante en 2015.`, `was a student`], [`She was in Mexico last week.`, `Estuvo en México la semana pasada.`, `was in Mexico`]], [`«Estuve en casa ayer»:`, `I was at home yesterday.`, `I were at home yesterday. / I am at home yesterday.`, `I siempre va con was en pasado.`], { trap: `«I were» y «he were» no existen en inglés cotidiano: con I, he, she, it es was.` }),
			rule(`Negativo y pregunta`, `Negativo: was not = wasn't, were not = weren't. Pregunta: el verbo va primero: Was he late? Were they there? Respuesta corta: Yes, he was. / No, they weren't. En respuestas afirmativas no se contrae: Yes, I was.`, [[`She wasn't at work. They weren't happy.`, `Ella no estaba en el trabajo. Ellos no estaban contentos.`, `wasn't,weren't`], [`Were you at the party? – Yes, I was.`, `¿Estuviste en la fiesta? – Sí.`, `Were you,I was`]], [`Was she sick? – No, she ____.`, `wasn't`, `weren't / isn't`, `She pide wasn't en la respuesta corta.`], { visual: { kind: `bracket`, columns: [`verbo`, `sujeto`, `resto`], hot: [0], caption: `En la pregunta, was / were sube delante del sujeto.`, rows: [{ cells: [`Were`, `you`, `at home?`], en: `¿Estabas en casa?` }, { cells: [`Was`, `she`, `late?`], en: `¿Llegó tarde?` }, { cells: [`Where were`, `they`, `born?`], en: `¿Dónde nacieron?` }] } }),
			rule(`Nací en… y las palabras de tiempo`, `«Nací» es I was born (no «I born»). Se dice: I was born in 1990, in Lima, on May 5. Otras palabras de tiempo con was / were: yesterday (ayer), last night (anoche), last week (la semana pasada).`, [[`I was born in Lima in 1990.`, `Nací en Lima en 1990.`, `was born`], [`Where were you yesterday?`, `¿Dónde estuviste ayer?`, `Where were you`]], [`Nací en México:`, `I was born in Mexico.`, `I born in Mexico. / I am born in Mexico.`, `Nacer es was / were born: se dice en pasado.`], { visual: pairs(`español`, `English`, [[`nací`, `I was born`], [`había (uno)`, `there was`], [`había (varios)`, `there were`], [`estuvimos`, `we were`], [`no estaba`, `wasn't`]], `Cinco frases con was y were.`) })
		],
		remember: [`I / he / she / it: was. You / we / they: were.`, `Negativo: wasn't, weren't. Pregunta: Was he…? Were you…?`, `Nací = I was born.`],
		vocab: `last night = anoche
yesterday = ayer
last week = la semana pasada
a party = fiesta
tired = cansado
late = tarde
sick = enfermo
open = abierto
closed = cerrado
boring = aburrido`,
		table: { caption: `to be en pasado`, columns: [``, `afirmativo`, `negativo`, `pregunta`], rows: [[`I / he / she / it`, `was`, `wasn't`, `Was he…?`], [`you / we / they`, `were`, `weren't`, `Were you…?`]] },
		context: [`Where were you last night? – I was at my sister's. She wasn't well, so we were at home. There were a lot of movies on TV.`, `¿Dónde estuviste anoche? – Estaba en casa de mi hermana. No se encontraba bien, así que nos quedamos en casa. Había muchas películas en la tele.`],
		mistakes: [[`I born in 1990.`, `I was born in 1990.`, `Nacer lleva was / were: I was born.`], [`Yesterday I am at home.`, `Yesterday I was at home.`, `Con yesterday el verbo va en pasado: was.`]],
		s: `Yesterday I ____ at home all day. | was | were, am, is | Ayer estuve en casa todo el día. | Yesterday pide pasado; con I, was.
We ____ at the park last Sunday. | were | was, are, be | Estuvimos en el parque el domingo pasado. | We va con were.
She ____ very tired last night. | was | were, is, be | Anoche estaba muy cansada. | She va con was; last night es pasado.
They ____ in New York in 2019. | were | was, are, is | Estuvieron en Nueva York en 2019. | They va con were; in 2019 es pasado.
My parents ____ at the party on Saturday. | were | was, are, is | Mis padres estaban en la fiesta del sábado. | My parents = they: were.
It ____ cold yesterday morning. | was | were, is, are | Ayer por la mañana hacía frío. | It va con was.
I ____ born in 1990 in Lima. | was | were, am, be | Nací en 1990 en Lima. | Nacer se dice I was born.
Where ____ you born? | were | was, are, do | ¿Dónde naciste? | You va con were.
The movie ____ good. It was boring. | wasn't / was not | weren't, isn't, aren't | La película no era buena. Era aburrida. | It was boring: la película no era buena, wasn't.
We ____ at school yesterday. It was Saturday. | weren't / were not | wasn't, aren't, isn't | Ayer no estuvimos en la escuela. Era sábado. | We + negativo en pasado: weren't.
He ____ at work last week because he was sick. | wasn't / was not | weren't, isn't, aren't | No fue al trabajo la semana pasada porque estaba enfermo. | Estaba enfermo, así que no estaba en el trabajo: wasn't.
____ you at home last night? | Were | Was, Are, Did | ¿Estuviste en casa anoche? | You va con were; last night es pasado.
____ your sister at the party on Saturday? | Was | Were, Is, Did | ¿Estuvo tu hermana en la fiesta del sábado? | Your sister = she: was.
Were you at the game? – Yes, I ____. | was | were, am, did | ¿Estuviste en el partido? – Sí. | Con I la respuesta corta es was.
Was it cold? – No, it ____. | wasn't | weren't, isn't, didn't | ¿Hacía frío? – No. | It va con wasn't.
There ____ a big tree in front of the house in 1990. | was | were, is, are | En 1990 había un árbol grande delante de la casa. | Un árbol, uno: there was.
There ____ two cars in the garage last night. | were | was, is, are | Anoche había dos carros en el garaje. | Dos carros, varios: there were.
Last year my brother ____ a student. Now he's a doctor. | was | were, is, be | El año pasado mi hermano era estudiante. Ahora es médico. | Last year pide pasado, y he va con was.
____ the kids hungry after the game? | Were | Was, Are, Did | ¿Tenían hambre los niños después del partido? | The kids = they: were.
The stores ____ open on Sunday. They were closed. | weren't / were not | wasn't, aren't, isn't | Las tiendas no estaban abiertas el domingo. Estaban cerradas. | They were closed: no estaban abiertas, weren't.`
	}),

	fill('en_a2_1_past_regular', "Pasado simple: verbos regulares", {
		covers: ['en21.past-regular'],
		hook: `Para contar lo que pasó, casi siempre basta con añadir -ed, y la misma forma sirve para todas las personas.`,
		intro: `El pasado simple cuenta cosas terminadas: I worked, she lived, we stopped. Con los verbos regulares se añade -ed al verbo, y la forma es igual para todas las personas: no hay -s en he / she / it, ni terminación distinta para yo o nosotros. Eso lo hace más fácil que el español. Hay cuatro pequeñas reglas de ortografía: -d si ya acaba en e (live → lived), consonante + y → -ied (study → studied), vocal + y solo -ed (play → played) y duplicar la consonante en verbos cortos (stop → stopped).`,
		tips: [
			rule(`Verbo + -ed, para todos`, `work → worked. I worked, you worked, he worked, we worked, they worked. Una sola forma. Se usa con palabras como yesterday, last year, in 2019.`, [[`I worked there. She worked there, too.`, `Yo trabajé allí. Ella también.`, `worked`], [`They watched a movie yesterday.`, `Ayer vieron una película.`, `watched`]], [`Yesterday he ____ the car. (wash)`, `washed`, `washes / washing`, `Ayer = pasado, y -ed no cambia con he.`], { visual: people({ work: `worked worked worked worked worked worked`, 'play': `played played played played played played` }) }),
			rule(`Ortografía: e, y, consonante doble`, `Acaba en e: solo -d (live → lived, like → liked). Consonante + y: -ied (study → studied, try → tried). Vocal + y: -ed (play → played). Una sílaba con vocal + consonante: se duplica (stop → stopped, plan → planned).`, [[`She studied and then she stopped.`, `Estudió y luego paró.`, `studied,stopped`], [`We lived in Texas and played soccer.`, `Vivíamos en Texas y jugábamos al fútbol.`, `lived,played`]], [`Pasado de stop:`, `stopped`, `stoped / stoppd`, `Verbo corto con vocal + consonante: se duplica la p.`], { visual: pairs(`verbo`, `pasado`, [[`live`, `lived`], [`study`, `studied`], [`play`, `played`], [`stop`, `stopped`], [`travel`, `traveled (EE. UU.)`]], `Cinco ortografías de -ed.`) }),
			rule(`Una sola forma, sin -s`, `En presente he works lleva -s; en pasado no: he worked. Tampoco hay formas distintas para yo y nosotros como en español (trabajé, trabajamos). Si el verbo ya está en pasado, es -ed y nada más.`, [[`He works now. He worked yesterday.`, `Ahora trabaja. Ayer trabajó.`, `works,worked`], [`My sister called me.`, `Mi hermana me llamó.`, `called`]], [`She ____ me last night. (call)`, `called`, `calls / calling`, `Last night pide pasado: called.`], { trap: `No pongas -s en pasado: «she worked», nunca «she workeds».` }),
			rule(`Dónde va la palabra de tiempo`, `Yesterday, last night, last week y in 2019 suelen ir al final, o al principio de la frase con una coma: I called her yesterday. / Yesterday, I called her. Son la señal de que usas el pasado.`, [[`We cleaned the house on Saturday.`, `Limpiamos la casa el sábado.`, `cleaned`], [`Last year, they moved to Denver.`, `El año pasado se mudaron a Denver.`, `moved`]], [`Last week I ____ my aunt. (visit)`, `visited`, `visit / visiting`, `Last week es pasado: visited.`])
		],
		remember: [`Verbo + -ed, igual con todas las personas.`, `live → lived, study → studied, play → played, stop → stopped.`],
		vocab: `to work = trabajar
to clean = limpiar
to visit = visitar
to move = mudarse
to cook = cocinar
to watch = ver, mirar
to call = llamar
to stop = parar
to travel = viajar
to try = intentar`,
		table: { caption: `Cuatro reglas`, columns: [`Final del verbo`, `Pasado`, `Ejemplo`], rows: [[`normal`, `+ -ed`, `work → worked`], [`e`, `+ -d`, `live → lived`], [`consonante + y`, `-ied`, `study → studied`], [`vocal + consonante (corto)`, `consonante doble + -ed`, `stop → stopped`]] },
		context: [`Yesterday I cleaned the apartment, cooked dinner and called my mother. She asked about my job, and we talked for an hour.`, `Ayer limpié el apartamento, preparé la cena y llamé a mi madre. Me preguntó por mi trabajo y hablamos una hora.`],
		mistakes: [[`She workeds yesterday.`, `She worked yesterday.`, `En pasado no hay -s: solo -ed.`], [`We stoped at the corner.`, `We stopped at the corner.`, `Stop duplica la p: stopped.`]],
		s: `We ____ a movie last night. (watch) | watched | watch, watches, watching | Anoche vimos una película. | Last night pide pasado: watched.
I ____ my aunt on Sunday. (visit) | visited | visit, visits, visiting | Visité a mi tía el domingo. | On Sunday, ya pasado: visited.
She ____ in Boston in 2015. (live) | lived | lives, living, lifed | Vivió en Boston en 2015. | Live acaba en e: solo -d.
He ____ English at night last year. (study) | studied | studyed, studies, studing | El año pasado estudió inglés por las noches. | Consonante + y: -ied.
They ____ soccer after school. (play) | played | plaied, plays, playing | Jugaron al fútbol después de la escuela. | Vocal + y: solo -ed.
The bus ____ at the corner. (stop) | stopped | stoped, stops, stopping | El autobús paró en la esquina. | Stop duplica la p: stopped.
My mother ____ dinner yesterday. (cook) | cooked | cook, cooks, cooking | Mi madre preparó la cena ayer. | Yesterday: cooked.
I ____ to call you three times yesterday. (try) | tried | tryed, tries, trying | Ayer intenté llamarte tres veces. | Consonante + y: try → tried.
Last year they ____ to Denver. (move) | moved | moveed, moves, moving | El año pasado se mudaron a Denver. | Move acaba en e: solo -d.
My brother ____ in a restaurant last summer. (work) | worked | work, works, working | El verano pasado mi hermano trabajó en un restaurante. | Last summer es pasado: worked.
She ____ the door and walked in. (open) | opened | open, opens, opening | Abrió la puerta y entró. | Se cuenta algo ya terminado: opened.
We ____ for the bus for twenty minutes. (wait) | waited | waits, waiting, waitted | Esperamos el autobús veinte minutos. | Wait no duplica la consonante: waited.
The concert ____ at eight o'clock. (start) | started | start, starts, starting | El concierto empezó a las ocho. | Pasado terminado: started.
He ____ his sister for help. (ask) | asked | ask, asks, asking | Le pidió ayuda a su hermana. | Pasado regular: asked.
She ____ the window because it was cold. (close) | closed | close, closes, closeed | Cerró la ventana porque hacía frío. | Close acaba en e: closed.
We ____ about the problem for an hour. (talk) | talked | talk, talks, talking | Hablamos del problema durante una hora. | Pasado regular: talked.
The plane ____ at noon yesterday. (land) | landed | land, lands, landing | Ayer el avión aterrizó a mediodía. | Yesterday pide pasado: landed.
I ____ the whole book in one day. (finish) | finished | finish, finishes, finishing | Terminé el libro entero en un día. | Pasado de finish: finished.
They ____ the kitchen last weekend. (paint) | painted | paint, paints, painting | El fin de semana pasado pintaron la cocina. | Last weekend: painted.
We ____ a lot at the party. (laugh) | laughed | laugh, laughs, laughing | Nos reímos mucho en la fiesta. | Pasado regular: laughed.
I ____ at the airport at 3 p.m. yesterday. (arrive) | arrived | arriveed, arrive, arriving | Ayer llegué al aeropuerto a las tres de la tarde. | Arrive acaba en e: solo -d.
The baby ____ all night. (cry) | cried | cryed, cries, crying | El bebé lloró toda la noche. | Consonante + y: cry → cried.`
	}),

	repeat('en_a2_1_speak_ed', "Los tres sonidos de -ed", {
		covers: ['en21.ed-sounds', 'en21.past-regular'],
		hook: `La terminación -ed no siempre suena «ed»: worked termina en t, played en d y wanted en «id».`,
		intro: `Dieciséis frases para dominar la terminación -ed, el error de pronunciación más común al contar el pasado. Un hispanohablante suele leer cada -ed como una sílaba aparte («trabajed», «jugued»). En inglés hay tres sonidos y depende del sonido anterior: después de un sonido sordo (p, k, f, s, sh, ch) suena t; después de un sonido sonoro (vocales, b, g, l, m, n, r, v, z) suena d; solo después de t y d suena «id» y añade una sílaba. Escucha, repite entera la frase y vigila el final de cada verbo.`,
		tips: [
			rule(`/t/ y /d/: no añaden sílaba`, `Worked, watched, stopped, cooked suenan «uorkt», «uocht», con t final. Played, cleaned, called, lived suenan con d final. En los dos casos el verbo tiene la misma cantidad de sílabas que el presente: work y worked, una sílaba.`, [[`I worked and she played.`, `Yo trabajé y ella jugó.`, `worked,played`], [`We cleaned and cooked.`, `Limpiamos y cocinamos.`, `cleaned,cooked`]], [`En «worked», la terminación suena…`, `t`, `id / ed`, `Después de k (sordo), -ed suena t.`], { visual: pairs(`suena /t/`, `suena /d/`, [[`worked`, `played`], [`watched`, `cleaned`], [`stopped`, `called`], [`cooked`, `lived`]], `Una sílaba en los dos casos.`) }),
			rule(`/ɪd/: solo después de t y d`, `Wanted, needed, started, decided, visited: aquí sí se añade una sílaba, «id». Es porque t + t o d + d serían imposibles de decir juntas. Cuenta las sílabas: want = 1, wanted = 2.`, [[`I wanted a coffee.`, `Quería un café.`, `wanted`], [`She decided to stay.`, `Decidió quedarse.`, `decided`]], [`«Needed» tiene…`, `dos sílabas`, `una sílaba / tres sílabas`, `Después de d, -ed suena «id» y añade una sílaba.`], { visual: pairs(`verbo acaba en`, `-ed suena`, [[`k, p, f, s, ch, sh`, `t`], [`vocal, b, g, l, m, n, r, v, z`, `d`], [`t, d`, `id`]], `Mira el último sonido del verbo.`) }),
			rule(`Truco para decidir`, `Di el verbo en presente y mira el último sonido: si es t o d, -ed es «id» (wait → waited). Si no, solo añade t o d sin sílaba. No leas la letra e: en worked y played, la e no suena.`, [[`We waited and walked.`, `Esperamos y caminamos.`, `waited,walked`], [`They traveled and visited.`, `Viajaron y visitaron.`, `traveled,visited`]], [`En «walked», la e…`, `no suena`, `suena «e» / suena «i»`, `Walked = «uokt»: la e no se pronuncia.`])
		],
		remember: [`-ed suena t (worked), d (played) o «id» (wanted).`, `Solo después de t y d se añade una sílaba.`],
		exam: `Pronunciar con claridad las terminaciones del pasado es lo que una prueba oral evalúa en la parte de contar hechos, y lo que hace que te entiendan a la primera.`,
		s: `I worked on Monday. | Trabajé el lunes.
She watched TV last night. | Anoche vio la tele.
We walked to the park. | Caminamos hasta el parque.
He stopped at the corner. | Paró en la esquina.
They cooked dinner together. | Cocinaron la cena juntos.
I played soccer yesterday. | Ayer jugué al fútbol.
She called her mother. | Llamó a su madre.
We lived in Texas. | Vivíamos en Texas.
He cleaned the kitchen. | Limpió la cocina.
They traveled to Canada. | Viajaron a Canadá.
I wanted a coffee. | Quería un café.
She needed some help. | Necesitaba ayuda.
We visited my aunt on Sunday. | Visitamos a mi tía el domingo.
He started a new job. | Empezó un trabajo nuevo.
They decided to stay home. | Decidieron quedarse en casa.
I waited for the bus. | Esperé el autobús.`
	}),

	listen('en_a2_1_listen_weekend', 'Last weekend', {
		covers: ['en21.was-were', 'en21.past-regular'],
		hook: `Dos compañeros de trabajo se cuentan el fin de semana el lunes por la mañana: uno pintó una puerta, la otra pescó.`,
		intro: `Es lunes por la mañana en una oficina. Ruth y Dan se cuentan qué hicieron el fin de semana. Oirás was y were y muchos verbos regulares en pasado: visited, walked, watched, cooked, painted. Fíjate en la palabra de tiempo (on Saturday, on Sunday), que te dice cuándo pasó cada cosa, y en el final de los verbos: worked, rented y listened suenan distinto. Escucha una vez entera y después, pregunta por pregunta, vuelve sobre cada dato. La conversación es inventada, pero se parece a cualquier lunes.`,
		tips: [
			rule(`Sábado y domingo: ordena los hechos`, `Dos días, dos historias: On Saturday… On Sunday… Cada vez que oigas una palabra de día, anota qué pasó en ese día y quién lo hizo. Así no mezclas lo de Dan con lo de Ruth.`, [[`On Saturday I visited my cousin.`, `El sábado visité a mi primo.`, `On Saturday`], [`On Sunday it rained.`, `El domingo llovió.`, `On Sunday`]], [`«On Sunday» te dice…`, `cuándo pasó algo`, `dónde pasó algo / quién lo hizo`, `On + día responde a «¿cuándo?».`]),
			rule(`Was y were en la conversación`, `Dan y Ruth usan was / were para el tiempo, la fiesta, el lugar: It was great. Was the weather nice? You weren't at home. Los verbos regulares cuentan lo que hicieron.`, [[`It was warm on Saturday.`, `El sábado hizo calor.`, `was warm`], [`You weren't at home.`, `No estabas en casa.`, `weren't`]], [`«You weren't at home» significa…`, `no estabas en casa`, `no eres de casa / no estás en casa`, `Weren't es el negativo pasado de are: no estabas.`], { visual: pairs(`Dan`, `Ruth`, [[`visited his cousin`, `was at the lake`], [`walked and watched a game`, `rented a boat`], [`cooked dinner`, `fished`], [`cleaned and painted`, `relaxed and listened`]], `El fin de semana de cada uno.`) }),
			rule(`Detalles que se escapan`, `Colores, cifras y ciudades se dicen rápido: blue, two runs, Pittsburgh. Si dudas, usa las preguntas: cada una apunta a un dato. Y atiende a un but: marca un cambio (It was warm, but it rained).`, [[`It was warm, but it rained.`, `Hizo calor, pero llovió.`, `but`], [`I wanted red, but I liked blue.`, `Quería rojo, pero me gustó el azul.`, `but`]], [`But marca…`, `un contraste`, `una suma / un tiempo`, `But significa «pero».`])
		],
		vocab: `a cousin = primo
a river = río
a baseball game = partido de béisbol
a team = equipo
a lake = lago
a boat = bote
a wedding = boda
paint = pintura
tiny = diminuto
to relax = relajarse`,
		remember: [`On Saturday… On Sunday… ordena los hechos.`, `Was / were para el tiempo y el lugar; -ed para lo que hicieron.`],
		exam: EXAM_LISTEN,
		speakers: { Ruth: 'female', Dan: 'male' },
		passageTitle: 'Monday morning at the office',
		text: `Ruth: Hi, Dan! How was your weekend?
Dan: It was great, thanks! On Saturday I visited my cousin in Pittsburgh. We walked along the river, and in the afternoon we watched a baseball game.
Ruth: Was it a good game?
Dan: Yes, it was! The home team scored two runs at the end, and everybody shouted. Then we cooked dinner at his apartment.
Ruth: That sounds fun. Was the weather nice?
Dan: It was warm on Saturday, but it rained on Sunday. So I stayed at home, cleaned the kitchen and painted my front door.
Ruth: You painted the door? What color?
Dan: Blue. I wanted red, but I liked the blue paint more. And you, Ruth? Where were you on Saturday? I called you, but you weren't at home.
Ruth: I was at the lake with my sister. We rented a small boat and we fished for two hours.
Dan: Were there any fish?
Ruth: No! There were only two tiny fish, and we returned them to the water. But we laughed a lot.
Dan: And Sunday?
Ruth: Sunday was quiet. I relaxed, and I listened to music all afternoon. I only worked for one hour. I answered ten emails, and that was enough!
Dan: Ten emails on a Sunday? Never again!
Ruth: Never again. Hey, the coffee is ready. Let's go.`,
		tr: `Ruth: ¡Hola, Dan! ¿Qué tal el fin de semana?
Dan: ¡Estuvo genial, gracias! El sábado visité a mi primo en Pittsburgh. Caminamos junto al río y por la tarde vimos un partido de béisbol.
Ruth: ¿Fue un buen partido?
Dan: ¡Sí! El equipo local anotó dos carreras al final y todo el mundo gritó. Después preparamos la cena en su apartamento.
Ruth: Suena divertido. ¿Hizo buen tiempo?
Dan: El sábado hizo calor, pero el domingo llovió. Así que me quedé en casa, limpié la cocina y pinté la puerta de entrada.
Ruth: ¿Pintaste la puerta? ¿De qué color?
Dan: Azul. Yo quería rojo, pero me gustó más la pintura azul. ¿Y tú, Ruth? ¿Dónde estabas el sábado? Te llamé, pero no estabas en casa.
Ruth: Estaba en el lago con mi hermana. Alquilamos un bote pequeño y pescamos durante dos horas.
Dan: ¿Había peces?
Ruth: ¡No! Solo había dos peces diminutos, y los devolvimos al agua. Pero nos reímos mucho.
Dan: ¿Y el domingo?
Ruth: El domingo fue tranquilo. Descansé y escuché música toda la tarde. Solo trabajé una hora. Contesté diez correos, ¡y fue suficiente!
Dan: ¿Diez correos un domingo? ¡Nunca más!
Ruth: Nunca más. Oye, el café ya está listo. Vamos.`,
		q: `Where was Dan on Saturday? | at the lake | *in Pittsburgh | at the office || «On Saturday I visited my cousin in Pittsburgh.» || ¿Dónde estaba Dan el sábado?
What was the weather on Saturday? | cold | rainy | *warm || «It was warm on Saturday.» || ¿Qué tiempo hizo el sábado?
What was the weather on Sunday? | *rainy | warm | sunny || «It rained on Sunday.» || ¿Qué tiempo hizo el domingo?
Was the baseball game good? | No, it wasn't. | Nobody knows. | *Yes, it was. || Dan dice «Yes, it was!» y cuenta el final del partido. || ¿Fue bueno el partido de béisbol?
What color is Dan's front door now? | red | *blue | green || «Blue. I wanted red, but I liked the blue paint more.» || ¿De qué color es ahora la puerta de Dan?
Which color was Dan's first idea? | *red | blue | white || «I wanted red.» || ¿Qué color quería Dan al principio?
Where was Ruth on Saturday? | at home | in Pittsburgh | *at the lake || «I was at the lake with my sister.» || ¿Dónde estaba Ruth el sábado?
Who was with Ruth? | *her sister | her cousin | Dan || «With my sister.» || ¿Quién estaba con Ruth?
Was Ruth at home when Dan called? | Yes, she was. | *No, she wasn't. | Yes, she is. || «You weren't at home.» || ¿Estaba Ruth en casa cuando Dan llamó?
How many fish were there? | ten | *two | no fish || «There were only two tiny fish.» || ¿Cuántos peces había?
What was Sunday like for Ruth? | *quiet | busy | noisy || «Sunday was quiet.» || ¿Cómo fue el domingo de Ruth?
What was Ruth's Sunday work? | a report | a phone call | *ten emails || «I answered ten emails.» || ¿Cuál fue el trabajo de Ruth el domingo?
How long was Ruth's work on Sunday? | two hours | all afternoon | *one hour || «I only worked for one hour.» || ¿Cuánto duró el trabajo de Ruth el domingo?
“Tiny” means… | *diminuto | enorme | tranquilo || «There were only two tiny fish.» || «Tiny» significa…`
	}),

	fill('en_a2_1_irregular_1', "Verbos irregulares I: went, had, did, saw…", {
		match: `go = went
have = had
do = did
see = saw
come = came
get = got
make = made
say = said
eat = ate`,
		covers: ['en21.irregular-1'],
		hook: `Los verbos más usados del inglés no llevan -ed: go cambia a went, y no hay regla: se aprenden como las palabras.`,
		intro: `Los verbos que más usas al contar algo (ir, tener, hacer, ver, venir, tomar, comer) son irregulares: su pasado no lleva -ed y hay que aprenderlo de memoria. Hoy diez: go → went, have → had, do → did, see → saw, come → came, get → got, make → made, say → said, take → took, eat → ate. Como en los regulares, la forma es la misma para todas las personas: I went, she went, they went. El error típico es añadir -ed por analogía: «goed», «eated». No existe: aprende la lista, que es corta.`,
		tips: [
			rule(`Diez verbos, diez formas`, `go → went, have → had, do → did, see → saw, come → came, get → got, make → made, say → said, take → took, eat → ate. Una sola forma para I, you, he, we, they. Aprende primero estos: salen en casi todas las historias.`, [[`We went to the lake and saw a deer.`, `Fuimos al lago y vimos un ciervo.`, `went,saw`], [`She came home and made dinner.`, `Llegó a casa y preparó la cena.`, `came,made`]], [`Yesterday I ____ pizza. (eat)`, `ate`, `eated / eaten`, `Eat es irregular: ate. «Eated» no existe.`], { visual: pairs(`presente`, `pasado`, [[`go`, `went`], [`have`, `had`], [`do`, `did`], [`see`, `saw`], [`come`, `came`], [`get`, `got`], [`make`, `made`], [`say`, `said`], [`take`, `took`], [`eat`, `ate`]], `Diez irregulares para memorizar.`) }),
			rule(`Sin -ed: nunca «goed»`, `Al hablar con rapidez es fácil añadir -ed a todo. Con los irregulares eso es un error: «goed», «haved», «maked» no existen. Si dudas, comprueba si el verbo está en la lista. La forma de la lista vale siempre, al hablar y al escribir.`, [[`I went to school.`, `Fui a la escuela.`, `went`], [`He had a coffee.`, `Tomó un café.`, `had`]], [`Fui al cine:`, `I went to the movies.`, `I goed to the movies. / I go to the movies yesterday.`, `Go es irregular: went.`], { trap: `«I goed» es el error más común: el pasado de go es went.` }),
			rule(`Said y did suenan distinto`, `Said no suena «seid» sino «sed». Did suena «did». Saw suena «so», took suena «tuk», ate suena «eit» (en EE. UU.). Mira la ortografía y escucha cada una: son las que más cuesta oír.`, [[`She said hello.`, `Dijo hola.`, `said`], [`We did the dishes.`, `Lavamos los platos.`, `did`]], [`«Said» suena como…`, `«sed»`, `«seid» / «sait»`, `Said se pronuncia «sed».`]),
			rule(`Get tiene muchos usos`, `Get en pasado es got y sirve para recibir, conseguir, llegar y ponerse: I got a letter (recibí), She got home at six (llegó), He got sick (se enfermó). En una historia aparece mucho; el contexto te dice el sentido.`, [[`I got a letter yesterday.`, `Ayer recibí una carta.`, `got a letter`], [`We got home at six.`, `Llegamos a casa a las seis.`, `got home`]], [`«Llegué a casa tarde»:`, `I got home late.`, `I come home late. / I gotted home late.`, `Llegar a casa = get home; el pasado es got.`], { visual: pairs(`get + …`, `significa`, [[`got a letter`, `recibió una carta`], [`got home`, `llegó a casa`], [`got a job`, `consiguió un trabajo`], [`got sick`, `se enfermó`]], `Un verbo, cuatro sentidos.`) })
		],
		remember: [`go → went, have → had, do → did, see → saw, come → came.`, `get → got, make → made, say → said, take → took, eat → ate.`, `Nunca «goed» ni «eated».`],
		vocab: `a bear = oso
a deer = ciervo
a cake = pastel
a letter = carta
a snowman = muñeco de nieve
a photo = foto
the dishes = los platos
a shower = ducha
traffic = tráfico
a festival = festival`,
		table: { caption: `Diez irregulares`, columns: [`Presente`, `Pasado`, `Presente`, `Pasado`], rows: [[`go`, `went`, `get`, `got`], [`have`, `had`, `make`, `made`], [`do`, `did`, `say`, `said`], [`see`, `saw`, `take`, `took`], [`come`, `came`, `eat`, `ate`]] },
		context: [`Last Saturday we went to a festival. We saw a lot of people, ate tacos and took a lot of photos. We got home at midnight and made some tea.`, `El sábado pasado fuimos a un festival. Vimos mucha gente, comimos tacos e hicimos muchas fotos. Llegamos a casa a medianoche y preparamos té.`],
		mistakes: [[`Yesterday I goed to work.`, `Yesterday I went to work.`, `Go es irregular: el pasado es went.`], [`She eated an apple.`, `She ate an apple.`, `Eat es irregular: ate.`]],
		s: `Yesterday we ____ to the beach. (go) | went | go, goed, gone | Ayer fuimos a la playa. | Yesterday pide pasado: went.
Last Sunday she ____ lunch with her parents. (have) | had | has, haved, having | El domingo pasado almorzó con sus padres. | Last Sunday es pasado: had.
I ____ my homework before dinner yesterday. (do) | did | do, done, doed | Ayer hice la tarea antes de la cena. | Do en pasado: did.
We ____ a bear in the park last summer. (see) | saw | see, seen, seed | El verano pasado vimos un oso en el parque. | See en pasado: saw.
He ____ home at ten o'clock last night. (come) | came | come, comed, coming | Anoche llegó a casa a las diez. | Come en pasado: came.
She ____ a new job in 2020. (get) | got | get, gets, getted | En 2020 consiguió un trabajo nuevo. | In 2020 es pasado: got.
My grandmother ____ this cake yesterday. (make) | made | make, maked, makes | Mi abuela hizo este pastel ayer. | Make en pasado: made.
He ____ "Hello" and smiled. (say) | said | say, says, sayed | Dijo «Hello» y sonrió. | Say en pasado: said.
I ____ a taxi to the airport last week. (take) | took | take, taked, taken | La semana pasada tomé un taxi al aeropuerto. | Take en pasado: took.
They ____ pizza for dinner last night. (eat) | ate | eat, eaten, eated | Anoche cenaron pizza. | Last night es pasado: ate.
When I was a child, we ____ a dog. (have) | had | have, has, haved | Cuando era niño, teníamos un perro. | Was indica pasado: had.
She ____ a long shower and went to bed. (take) | took | take, taked, takes | Se dio una ducha larga y se fue a la cama. | La historia es pasada (went): took.
My brother ____ the dishes after dinner. (do) | did | does, do, done | Mi hermano lavó los platos después de cenar. | Pasado: did.
We ____ a lot of people at the festival. (see) | saw | see, seen, sees | Vimos a mucha gente en el festival. | Pasado: saw.
Ana ____ home late because of the traffic. (get) | got | get, gets, gotten | Ana llegó tarde a casa por el tráfico. | Pasado: got.
They ____ a snowman last winter. (make) | made | make, makes, maked | El invierno pasado hicieron un muñeco de nieve. | Last winter es pasado: made.
My cousin ____ to see us last weekend. (come) | came | come, comes, comed | Mi primo vino a vernos el fin de semana pasado. | Last weekend: came.
Last night I ____ to bed early. (go) | went | go, goes, goed | Anoche me acosté temprano. | Last night: went.
She ____ a lot of photos on the trip. (take) | took | take, takes, taked | Hizo muchas fotos en el viaje. | Pasado: took.
The kids ____ all the cookies! (eat) | ate | eat, eaten, eated | ¡Los niños se comieron todas las galletas! | Pasado: ate.`
	}),

	fill('en_a2_1_irregular_2', "Verbos irregulares II: bought, thought, found…", {
		match: `buy = bought
think = thought
find = found
give = gave
tell = told
write = wrote
know = knew
leave = left
pay = paid`,
		covers: ['en21.irregular-2'],
		hook: `Comprar, pensar, encontrar, escribir, conocer, perder: diez verbos más para contar historias, y otros cuatro que casi no cambian.`,
		intro: `Seguimos con los irregulares, ahora con los que cuentan lo que pasó en detalle: buy → bought, think → thought, find → found, give → gave, tell → told, write → wrote, know → knew, leave → left, meet → met, lose → lost. Algunos tienen sonidos parecidos, lo que ayuda a memorizarlos (bought y thought suenan casi igual). Y hay verbos que no cambian nunca: put, cut, hit y read (que se escribe igual pero suena «red»). Una trampa del español: «conocí a Ana» es I met Ana, no «I knew Ana».`,
		tips: [
			rule(`Diez más: bought, thought, found…`, `buy → bought, think → thought, find → found, give → gave, tell → told, write → wrote, know → knew, leave → left, meet → met, lose → lost. También: sleep → slept, drive → drove, pay → paid. Todos con una sola forma para todas las personas.`, [[`I bought a ticket and found my seat.`, `Compré un boleto y encontré mi asiento.`, `bought,found`], [`She wrote a letter and left.`, `Escribió una carta y se fue.`, `wrote,left`]], [`Ayer perdí mi paraguas:`, `I lost my umbrella yesterday.`, `I losed my umbrella yesterday. / I loosed my umbrella yesterday.`, `Lose es irregular: lost.`], { visual: pairs(`presente`, `pasado`, [[`buy`, `bought`], [`think`, `thought`], [`find`, `found`], [`give`, `gave`], [`tell`, `told`], [`write`, `wrote`], [`know`, `knew`], [`leave`, `left`], [`meet`, `met`], [`lose`, `lost`]], `Diez irregulares más.`) }),
			rule(`Sonidos que se parecen`, `Bought y thought riman: los dos suenan «bot» y «zot», con -ought /ɔːt/. Told rima con sold (vender → sold). Found rima con sound. Memorizar por grupos es más fácil que uno por uno.`, [[`I bought it and thought about it.`, `Lo compré y pensé en ello.`, `bought,thought`], [`She told me that he sold the car.`, `Me dijo que él vendió el carro.`, `told,sold`]], [`Bought rima con…`, `thought`, `sound / told`, `Bought y thought acaban en -ought /ɔːt/.`]),
			rule(`Put, cut, hit, read: no cambian`, `Put, cut, hit y read no cambian en el pasado. Read se escribe igual, pero el pasado se pronuncia «red». La palabra de tiempo te dice cuál es: I read every day (presente, «rid»), I read it yesterday (pasado, «red»).`, [[`I put it in my bag.`, `Lo puse en mi bolsa.`, `put`], [`I read that book last year.`, `Leí ese libro el año pasado.`, `read`]], [`Last year I ____ that book. (read)`, `read`, `readed / reads`, `Read en pasado se escribe igual y suena «red».`], { trap: `«I readed» no existe: read, read, read.` }),
			rule(`Conocer: met o knew`, `En español «conocer» tiene dos sentidos. Conocer a alguien por primera vez es meet (I met Ana in 2012). Conocer a alguien o algo que ya sabes quién es es know (I knew her well). En un relato, meet es el primer encuentro.`, [[`I met Ana at a party.`, `Conocí a Ana en una fiesta.`, `met`], [`I knew Ana very well.`, `Conocía muy bien a Ana.`, `knew`]], [`«Conocí a mi esposo en 2012»:`, `I met my husband in 2012.`, `I knew my husband in 2012. / I meet my husband in 2012.`, `Primer encuentro = met.`], { visual: pairs(`español`, `English`, [[`conocí (por primera vez)`, `I met`], [`conocía (ya sabía)`, `I knew`], [`encontré (lo busqué)`, `I found`], [`perdí`, `I lost`]], `Cuatro formas de contar.`) })
		],
		remember: [`buy → bought, think → thought, find → found, give → gave, tell → told.`, `write → wrote, know → knew, leave → left, meet → met, lose → lost.`, `Put, cut, hit y read no cambian.`],
		vocab: `a ticket = boleto
a seat = asiento
a present = regalo
the truth = la verdad
an umbrella = paraguas
a mistake = error
a restaurant = restaurante
a key = llave
a boss = jefe
a card = tarjeta`,
		table: { caption: `Diez más`, columns: [`Presente`, `Pasado`, `Presente`, `Pasado`], rows: [[`buy`, `bought`, `write`, `wrote`], [`think`, `thought`, `know`, `knew`], [`find`, `found`, `leave`, `left`], [`give`, `gave`, `meet`, `met`], [`tell`, `told`, `lose`, `lost`]] },
		context: [`Last week I lost my keys. I thought about it, then I found them in my coat. I wrote a note to my boss and left the office early.`, `La semana pasada perdí mis llaves. Pensé un rato y luego las encontré en el abrigo. Le escribí una nota a mi jefe y salí temprano de la oficina.`],
		mistakes: [[`I thinked about it.`, `I thought about it.`, `Think es irregular: thought.`], [`I knew my wife in 2012.`, `I met my wife in 2012.`, `Conocer por primera vez es meet.`]],
		s: `I ____ a new jacket on Saturday. (buy) | bought | buy, buyed, buys | El sábado compré una chaqueta nueva. | Pasado de buy: bought.
We ____ about you all day yesterday. (think) | thought | think, thinked, thinks | Ayer pensamos en ti todo el día. | Pasado de think: thought.
She ____ her keys under the sofa. (find) | found | find, finded, finds | Encontró sus llaves debajo del sofá. | Pasado de find: found.
He ____ the keys to his sister. (give) | gave | give, gived, gives | Le dio las llaves a su hermana. | Pasado de give: gave.
She ____ a long email to her boss last night. (write) | wrote | write, writed, writes | Anoche escribió un correo largo a su jefe. | Pasado de write: wrote.
I ____ the answer, so I raised my hand. (know) | knew | know, knowed, knows | Yo sabía la respuesta, así que levanté la mano. | La historia está en pasado: knew.
They ____ the house at eight and took the bus. (leave) | left | leave, leaved, leaves | Salieron de casa a las ocho y tomaron el autobús. | Pasado de leave: left.
I ____ my wife in 2012 at a wedding. (meet) | met | meet, meeted, meets | Conocí a mi esposa en 2012 en una boda. | Primer encuentro en 2012: met.
He ____ his phone on the train. (lose) | lost | lose, losed, loses | Perdió el teléfono en el tren. | Pasado de lose: lost.
She ____ a funny story about her dog. (tell) | told | tell, telled, tells | Contó una historia divertida sobre su perro. | Pasado de tell: told.
My dad ____ this car in 2015. (buy) | bought | buy, buyed, buys | Mi papá compró este carro en 2015. | In 2015 es pasado: bought.
I ____ it was a good idea, so I said yes. (think) | thought | think, thinks, thinked | Pensé que era una buena idea y dije que sí. | Said está en pasado: thought.
We ____ a nice little restaurant near the station. (find) | found | find, finds, finded | Encontramos un restaurante bonito cerca de la estación. | Pasado de find: found.
She ____ her job last month. (leave) | left | leave, leaves, leaved | El mes pasado dejó su trabajo. | Last month es pasado: left.
They ____ at a party in 2018. (meet) | met | meet, meets, meeted | Se conocieron en una fiesta en 2018. | Primer encuentro: met.
I ____ my umbrella on the bus yesterday. (lose) | lost | lose, loses, losed | Ayer perdí mi paraguas en el autobús. | Yesterday es pasado: lost.
He ____ the city very well, so he showed us around. (know) | knew | know, knows, knowed | Conocía muy bien la ciudad, así que nos la enseñó. | Showed está en pasado: knew.
We ____ eight hours last night. (sleep) | slept | sleep, sleeped, sleeps | Anoche dormimos ocho horas. | Last night es pasado: slept.
He ____ to work because he missed the bus. (drive) | drove | drive, drived, drives | Fue conduciendo al trabajo porque perdió el autobús. | Missed indica pasado: drove.
She ____ for the tickets with a credit card. (pay) | paid | pay, pays, paying | Pagó los boletos con tarjeta de crédito. | Pasado de pay: paid.
I ____ that book last year. It was great. (read) | read | reads, readed, reading | Leí ese libro el año pasado. Era genial. | Last year es pasado: read, que suena «red».`
	}),

	fill('en_a2_1_past_negative_questions', "Pasado simple: didn't y did you…?", {
		covers: ['en21.past-negative-questions'],
		hook: `En pasado, el que lleva el pasado es did: después de didn't y de did, el verbo vuelve a su forma simple.`,
		intro: `Para negar y preguntar en pasado simple, el inglés usa did: I didn't go (no fui), Did you go? (¿fuiste?). Did ya lleva el pasado, así que el verbo principal vuelve a su forma base: didn't go, no «didn't went»; Did you go?, no «Did you went?». Es el error más común, porque en español el verbo sí cambia. Es la misma idea que ya conoces del presente con do y does, pero did vale para todas las personas. Con to be no se usa did: Was it good? No, it wasn't.`,
		tips: [
			rule(`Negativo: didn't + verbo base`, `didn't (did not) + verbo en forma base, para todas las personas. I didn't go. She didn't call. They didn't eat. El verbo no lleva ni -ed ni forma irregular: ya está el pasado en didn't.`, [[`I didn't go. She didn't call.`, `No fui. Ella no llamó.`, `didn't go,didn't call`], [`We did not see the movie.`, `No vimos la película.`, `did not see`]], [`Ana didn't ____ me. (call)`, `call`, `called / calls`, `Después de didn't, el verbo va en forma base.`], { trap: `«I didn't went» es el error más común: didn't ya lleva el pasado, así que el verbo es go.`, visual: pairs(`afirmativo`, `negativo`, [[`I went`, `I didn't go`], [`She called`, `She didn't call`], [`We ate`, `We didn't eat`], [`They saw it`, `They didn't see it`]], `En el negativo, el verbo vuelve a la forma base.`) }),
			rule(`Pregunta: Did + sujeto + verbo base`, `Did va primero, después el sujeto, después el verbo en forma base. Did you go? Did she call? Con palabras de pregunta: Where did you go? What did they eat? Respuestas cortas: Yes, I did. / No, I didn't.`, [[`Did you go to the party?`, `¿Fuiste a la fiesta?`, `Did you go`], [`Where did she live?`, `¿Dónde vivía?`, `Where did she live`]], [`Did he ____ the book? (read)`, `read`, `reads / readed`, `Después de did, el verbo es base.`], { visual: { kind: `bracket`, columns: [`palabra`, `did`, `sujeto`, `verbo base`], hot: [1], caption: `Did va delante del sujeto; el verbo se queda en base.`, rows: [{ cells: [`Where`, `did`, `you`, `go?`], en: `¿Adónde fuiste?` }, { cells: [`What`, `did`, `she`, `eat?`], en: `¿Qué comió?` }, { cells: [``, `Did`, `they`, `win?`], en: `¿Ganaron?` }] } }),
			rule(`Con to be no hay did`, `Was y were hacen solos el negativo y la pregunta: Was it good? It wasn't good. No se dice «Did it was?» ni «It didn't be». Si hay otro verbo (go, eat), entonces did.`, [[`Was the movie good? – No, it wasn't.`, `¿Fue buena la película? – No.`, `Was the movie,wasn't`], [`Did you like the movie?`, `¿Te gustó la película?`, `Did you like`]], [`____ the movie long? (be)`, `Was`, `Did / Were`, `Con to be no se usa did: Was the movie…?`]),
			rule(`Una forma de pasado por frase`, `En cada frase, el pasado aparece una sola vez: o en el verbo (I went) o en did / didn't (I didn't go, Did you go?). Si pones los dos, es un error doble: «I didn't went». Pregúntate dónde está el pasado.`, [[`She went. She didn't go.`, `Fue. No fue.`, `went,didn't go`], [`Did they come?`, `¿Vinieron?`, `Did they come`]], [`Cuál es correcta:`, `He didn't like it.`, `He didn't liked it. / He not liked it.`, `Un solo pasado: en didn't, no en el verbo.`])
		],
		remember: [`didn't + verbo base: I didn't go.`, `Did + sujeto + verbo base: Did you go?`, `Con to be: Was it…? It wasn't…`],
		vocab: `the news = las noticias
a gift = regalo
to win = ganar
to complain = quejarse
noisy = ruidoso
a movie = película
vacation = vacaciones
to start = empezar
early = temprano
the airport = el aeropuerto`,
		table: { caption: `Pasado: tres formas`, columns: [`afirmativo`, `negativo`, `pregunta`], rows: [[`I went`, `I didn't go`, `Did you go?`], [`She called`, `She didn't call`, `Did she call?`], [`It was good`, `It wasn't good`, `Was it good?`]] },
		context: [`Did you go to the game? – No, I didn't. I wanted to go, but I didn't have a ticket. Where did you watch it? – At home, on TV.`, `¿Fuiste al partido? – No. Quería ir, pero no tenía boleto. ¿Dónde lo viste? – En casa, por la tele.`],
		mistakes: [[`I didn't went to work.`, `I didn't go to work.`, `Después de didn't, el verbo va en forma base.`], [`Did you saw the movie?`, `Did you see the movie?`, `Después de did, el verbo va en forma base: see.`]],
		s: `I ____ go to work yesterday. | didn't / did not | don't, wasn't, doesn't | Ayer no fui al trabajo. | Pasado negativo con go: didn't.
She ____ call me last night. | didn't / did not | doesn't, hasn't, wasn't | Anoche no me llamó. | Pasado negativo: didn't + verbo base.
We didn't ____ the movie. (like) | like | liked, likes, liking | No nos gustó la película. | Después de didn't, verbo base.
They didn't ____ to the party. (come) | come | came, comes, coming | No vinieron a la fiesta. | Después de didn't, verbo base: come.
He didn't ____ breakfast this morning. (eat) | eat | ate, eaten, eats | Esta mañana no desayunó. | Didn't ya marca el pasado: eat.
Did you ____ the news yesterday? (see) | see | saw, seen, sees | ¿Viste las noticias ayer? | Después de did, verbo base.
____ you go to the beach last weekend? | Did | Do, Were, Does | ¿Fuiste a la playa el fin de semana pasado? | Pregunta en pasado con go: did.
____ she like the gift on Saturday? | Did | Does, Do, Was | ¿Le gustó el regalo el sábado? | Pregunta en pasado con like: did.
Where ____ you go on vacation last year? | did | do, were, does | ¿Adónde fuiste de vacaciones el año pasado? | Last year pide did.
What time ____ the movie start yesterday? | did | does, was, do | ¿A qué hora empezó la película ayer? | Yesterday pide did.
Did you call him? – Yes, I ____. | did | do, was, called | ¿Lo llamaste? – Sí. | La respuesta corta repite did.
Did they win? – No, they ____. | didn't | don't, weren't, wasn't | ¿Ganaron? – No. | La respuesta corta repite did: didn't.
Did Tom like the food? – No, he ____. | didn't | doesn't, wasn't, don't | ¿Le gustó la comida a Tom? – No. | La respuesta corta repite did: didn't.
Was the food good? – Yes, it ____. | was | did, were, is | ¿Estaba buena la comida? – Sí. | Con to be la respuesta corta usa was.
I ____ see him at the party. He wasn't there. | didn't / did not | wasn't, weren't, don't | No lo vi en la fiesta. No estaba allí. | Con see se usa didn't.
We ____ at home last night. We went out. | weren't / were not | didn't, wasn't, aren't | Anoche no estábamos en casa. Salimos. | Con to be (estar) el negativo es weren't.
They ____ happy with the hotel because it was noisy. | weren't / were not | didn't, wasn't, don't | No estaban contentos con el hotel porque era ruidoso. | Con to be el negativo es weren't.
How many people ____ you invite to the party? | did | were, do, does | ¿A cuánta gente invitaste a la fiesta? | Pregunta en pasado con invite: did.
Who ____ you meet at the airport? | did | were, do, does | ¿A quién conociste en el aeropuerto? | Pregunta en pasado con meet: did.
She ____ buy a car. She bought a bike instead. | didn't / did not | wasn't, doesn't, don't | No compró un carro. Compró una bicicleta. | Con buy se usa didn't.
Why ____ you leave early? | did | were, do, does | ¿Por qué te fuiste temprano? | Pregunta en pasado con leave: did.`
	}),

	read('en_a2_1_read_postit', 'The glue that did not stick', {
		covers: ['en21.past-regular', 'en21.irregular-1', 'en21.irregular-2', 'en21.past-negative-questions', 'en21.was-were'],
		hook: `Un científico quiso hacer el pegamento más fuerte del mundo y le salió uno débil. Con él nacieron esas notas amarillas que ves en todas las oficinas.`,
		intro: `Los pequeños papeles amarillos que se pegan y se despegan nacieron de un error, en una gran empresa estadounidense. El texto cuenta cómo pasó, paso a paso, y es una historia verdadera. Está todo en pasado: verbos regulares con -ed, irregulares como made o thought, y didn't para lo que no ocurrió. Lee primero la historia entera para ver el giro (hay un momento en que el error se convierte en idea) y después responde a las preguntas.`,
		tips: [
			rule(`El orden de los hechos`, `Una historia en pasado avanza con palabras de orden: In 1968, then, one day, later, at first, soon. Cada una abre un paso nuevo. Búscalas primero y verás el esquema de la historia.`, [[`In 1968, Silver made a weak glue.`, `En 1968, Silver hizo un pegamento débil.`, `In 1968`], [`Then Fry had an idea.`, `Entonces Fry tuvo una idea.`, `Then`]], [`«At first» significa…`, `al principio`, `al final / de repente`, `At first = al principio.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.4, label: `1968`, de: `Silver made a weak glue.` }, { at: -1.6, label: `1974`, de: `Fry had an idea.` }, { at: -0.8, label: `1980`, de: `The notes went on sale.` }] } }),
			rule(`Pasado: regular o irregular`, `Mira cada verbo: si acaba en -ed (worked, wanted, painted) es regular; si no (made, had, thought, put) es irregular y ya lo conoces. Didn't + base marca lo que no pasó: Nobody needed a weak glue.`, [[`He wanted a strong glue, but he made a weak one.`, `Quería un pegamento fuerte, pero hizo uno débil.`, `wanted,made`], [`The company didn't believe in it.`, `La empresa no creía en la idea.`, `didn't believe`]], [`«He made a mistake» está en…`, `pasado`, `presente / futuro`, `Made es el pasado de make.`]),
			rule(`But: aquí está el giro`, `En las historias, but marca el momento en que algo cambia: He wanted a strong glue, but he made a weak one. Cuando leas but, para y mira qué cambió. Es la forma más rápida de captar la idea.`, [[`The papers fell out, but he had an idea.`, `Los papeles se caían, pero tuvo una idea.`, `but`], [`It was weak, but it was useful.`, `Era débil, pero era útil.`, `but`]], [`But introduce…`, `un contraste`, `una causa / un tiempo`, `But significa «pero».`])
		],
		vocab: `glue = pegamento
weak = débil
strong = fuerte
a mistake = error
a scientist = científico
a coworker = compañero de trabajo
a choir = coro
a page = página
a mark = marca, mancha
a note = nota
at first = al principio
to take off = quitar`,
		remember: [`Orden de la historia: in 1968, then, later, soon.`, `But marca el giro: aquí el error se convierte en idea.`],
		exam: EXAM_READ,
		passageTitle: 'The glue that did not stick',
		text: `In 1968, a scientist named Spencer Silver worked at a big American company. He wanted to make a very strong glue, but he made a mistake. His new glue was weak. It was easy to take off paper, and it left no marks. Silver thought it was interesting, but nobody needed a weak glue. He talked about it at meetings and told his coworkers about it, but nobody had an idea.

Then, in 1974, another man at the company, Art Fry, was in his church choir. Every Sunday he marked the pages of his songbook with little pieces of paper. But the papers dropped out, and he lost his place. One day he thought about Silver's weak glue. "This is the answer!" he said. He put some glue on small yellow papers and he put them in his book. They stayed on the page, and they came off with no problem.

Fry made more of these notes and gave them to people in his office. Everybody loved them, and soon people asked for more. But the company didn't believe in the idea at first. They thought nobody wanted to pay for small pieces of paper.

In 1980, the company sold the notes in stores across the United States. People bought millions of them. Today we use them every day, and a weak glue became a big success.`,
		tr: `En 1968, un científico llamado Spencer Silver trabajaba en una gran empresa estadounidense. Quería hacer un pegamento muy fuerte, pero cometió un error. Su pegamento nuevo era débil. Era fácil despegarlo del papel y no dejaba marcas. A Silver le pareció interesante, pero nadie necesitaba un pegamento débil. Habló de él en reuniones y se lo contó a sus compañeros, pero a nadie se le ocurrió nada.

Entonces, en 1974, otro hombre de la empresa, Art Fry, estaba en el coro de su iglesia. Cada domingo marcaba las páginas de su libro de canciones con trocitos de papel. Pero los papeles se caían y perdía la página. Un día pensó en el pegamento débil de Silver. «¡Esta es la respuesta!», dijo. Puso un poco de pegamento en papelitos amarillos y los metió en su libro. Se quedaban en la página y se quitaban sin problema.

Fry hizo más de estas notas y se las dio a la gente de su oficina. A todos les encantaron y pronto la gente pidió más. Pero la empresa no creyó en la idea al principio. Pensaban que nadie querría pagar por pequeños trozos de papel.

En 1980, la empresa vendió las notas en tiendas de todo Estados Unidos. La gente compró millones. Hoy las usamos todos los días, y un pegamento débil se convirtió en un gran éxito.`,
		q: `Where did Spencer Silver work? | at a church | *at a big American company | at a school || «A scientist named Spencer Silver worked at a big American company.» || ¿Dónde trabajaba Spencer Silver?
What did Silver want to make? | *a very strong glue | a weak glue | a yellow paper || «He wanted to make a very strong glue.» || ¿Qué quería hacer Silver?
What was the problem with his glue? | It was too strong. | It was very expensive. | *It was weak. || «His new glue was weak.» || ¿Cuál era el problema de su pegamento?
Did the glue leave marks on the paper? | *No, it didn't. | Yes, it did. | Nobody knows. || «It left no marks.» || ¿Dejaba marcas el pegamento en el papel?
Did people need a weak glue? | Yes, they did. | *No, nobody needed it. | Yes, everybody did. || «Nobody needed a weak glue.» || ¿Necesitaba la gente un pegamento débil?
Where was Art Fry every Sunday? | at the office | *in his church choir | at the lake || «Art Fry was in his church choir.» || ¿Dónde estaba Art Fry cada domingo?
What did Fry put in his songbook? | *little pieces of paper | coins | yellow glue || «He marked the pages with little pieces of paper.» || ¿Qué ponía Fry en su libro de canciones?
What was the problem with the papers? | They were too big. | They were red. | *They dropped out. || «The papers dropped out, and he lost his place.» || ¿Cuál era el problema de los papeles?
What did Fry think about one day? | a new song | a new job | *Silver's weak glue || «One day he thought about Silver's weak glue.» || ¿En qué pensó Fry un día?
What did the glue do on the page? | *It stayed on the page and came off easily. | It left marks. | It fell out. || «They stayed on the page, and they came off with no problem.» || ¿Qué hacía el pegamento en la página?
Who loved the first notes? | nobody | *the people in Fry's office | only Silver || «Everybody loved them.» || ¿A quién le encantaron las primeras notas?
What did the company think at first? | The idea was great. | *Nobody wanted to pay for small papers. | The notes were too yellow. || «They thought nobody wanted to pay for small pieces of paper.» || ¿Qué pensaba la empresa al principio?
When did the company sell the notes across the United States? | in 1968 | in 1974 | *in 1980 || «In 1980, the company sold the notes in stores across the United States.» || ¿Cuándo vendió la empresa las notas en todo el país?
“Weak” means… | *débil | fuerte | barato || «His new glue was weak.» || «Weak» significa…`
	}),

	fill('en_a2_1_time_past', "El tiempo en pasado: ago, last, yesterday, for", {
		covers: ['en21.time-past'],
		hook: `«Hace dos años» en inglés es two years ago: la palabra «hace» va al final, no al principio.`,
		intro: `Con el pasado simple casi siempre va una palabra de tiempo. Las más usadas son ago (hace), last (pasado: last year, last night), yesterday (ayer), las preposiciones in, on y at con años, días y horas, y for para decir cuánto duró algo. El español pone «hace» delante: «hace dos años». El inglés lo pone detrás: two years ago, y siempre con el pasado simple: I moved here two years ago. Tampoco lleva artículo: last week, no «the last week». Y «anoche» es last night, no «yesterday night».`,
		tips: [
			rule(`ago: detrás del tiempo`, `Número + unidad + ago: two years ago, ten minutes ago, a long time ago. Va siempre con el pasado simple. «Hace dos años que vivo aquí» (todavía vivo) no es ago: eso viene más adelante.`, [[`I started this job three years ago.`, `Empecé este trabajo hace tres años.`, `three years ago`], [`She called ten minutes ago.`, `Llamó hace diez minutos.`, `ten minutes ago`]], [`Hace dos años:`, `two years ago`, `ago two years / before two years`, `Ago va después del tiempo.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.6, label: `5 years ago`, de: `I moved here.` }, { at: -1.4, label: `2 years ago`, de: `I got this job.` }, { at: -0.4, label: `yesterday`, de: `I called her.` }] } }),
			rule(`last y yesterday: sin artículo`, `Last week, last month, last year, last night, last Monday, last summer. Yesterday morning, yesterday afternoon, yesterday evening. No se dice «yesterday night» (es last night), ni «the last week».`, [[`We traveled last summer.`, `Viajamos el verano pasado.`, `last summer`], [`I called her yesterday morning.`, `La llamé ayer por la mañana.`, `yesterday morning`]], [`Anoche:`, `last night`, `yesterday night / the last night`, `Anoche se dice last night.`], { trap: `«The last week» significa la última semana de algo; «la semana pasada» es last week.` }),
			rule(`in, on, at con tiempo`, `In + año, mes, estación, parte del día: in 1998, in May, in the summer, in the morning. On + día y fecha: on Monday, on May 5. At + hora: at 8:30, at night. No se mezclan: «in Monday» es incorrecto.`, [[`He was born in 1998 on May 5.`, `Nació el 5 de mayo de 1998.`, `in 1998,on May 5`], [`We arrived at nine on Friday.`, `Llegamos a las nueve el viernes.`, `at nine,on Friday`]], [`I was born ____ 1995.`, `in`, `on / at`, `Con un año: in.`], { visual: pairs(`preposición`, `con`, [[`in`, `1998, May, summer, the morning`], [`on`, `Monday, May 5, my birthday`], [`at`, `8:30, noon, night`]], `Tres palabras, tres tipos de tiempo.`) }),
			rule(`for: cuánto duró`, `For + duración: for two years, for an hour, for three days. Dice cuánto tiempo duró algo. Ago dice cuánto tiempo hace que pasó. I lived there for two years (duró dos años). I moved two years ago (pasó hace dos años).`, [[`I lived in Texas for two years.`, `Viví dos años en Texas.`, `for two years`], [`We waited for an hour.`, `Esperamos una hora.`, `for an hour`]], [`Esperé una hora:`, `I waited for an hour.`, `I waited an hour ago. / I waited in an hour.`, `For dice cuánto duró.`], { visual: pairs(`español`, `English`, [[`hace dos años`, `two years ago`], [`durante dos años`, `for two years`], [`el año pasado`, `last year`], [`en 2015`, `in 2015`]], `Cuatro formas de decir el tiempo.`) })
		],
		remember: [`Hace dos años = two years ago (ago va detrás).`, `Last week, last night, yesterday morning: sin artículo.`, `in 1998, on Monday, at 8:30; for two years = durante.`],
		vocab: `ago = hace
last = pasado
yesterday = ayer
a long time ago = hace mucho tiempo
a minute = un minuto
a century = siglo
to arrive = llegar
to wait = esperar
to rain = llover
to marry = casarse`,
		table: { caption: `Palabras de tiempo`, columns: [`Palabra`, `Ejemplo`], rows: [[`ago`, `two years ago`], [`last`, `last night, last week`], [`yesterday`, `yesterday morning`], [`in / on / at`, `in 1998, on Monday, at 8:30`], [`for`, `for two years`]] },
		context: [`I moved here two years ago. Before that, I lived in Houston for five years. I got this job last spring, and my wife arrived in June.`, `Me mudé aquí hace dos años. Antes viví cinco años en Houston. Conseguí este trabajo la primavera pasada, y mi esposa llegó en junio.`],
		mistakes: [[`I moved here ago two years.`, `I moved here two years ago.`, `Ago va detrás del tiempo.`], [`I called her yesterday night.`, `I called her last night.`, `«Anoche» es last night.`]],
		s: `I started this job three years ____. | ago | before, last, past | Empecé este trabajo hace tres años. | Hace + tiempo: ago, detrás del número.
She called me ____ night. (the night before today) | last | ago, past, before | Anoche me llamó. | «Anoche» es last night.
They arrived ____. (the day before today) | yesterday | ago, last, before | Llegaron ayer. | «Ayer» se dice yesterday.
We went to the museum ____ Monday. (the Monday before today) | last | ago, yesterday, past | Fuimos al museo el lunes pasado. | «El lunes pasado» es last Monday.
I was born ____ 1995. | in | on, at, ago | Nací en 1995. | Con un año se usa in.
He was born ____ May 5. | on | in, at, for | Nació el 5 de mayo. | Con una fecha se usa on.
She lived in Chicago ____ two years. | for | ago, last, in | Vivió dos años en Chicago. | For dice cuánto duró.
We waited ____ an hour for the bus. | for | ago, in, last | Esperamos una hora el autobús. | For + duración.
It rained ____ three days in a row. | for | ago, last, yesterday | Llovió tres días seguidos. | For + duración.
My grandparents got married fifty years ____. | ago | last, before, for | Mis abuelos se casaron hace cincuenta años. | Hace + tiempo: ago.
____ summer we traveled to Spain. (the summer before this one) | Last | Ago, Yesterday, Before | El verano pasado viajamos a España. | «El verano pasado» es last summer.
I studied English ____ the morning, and then I worked. | in | on, at, ago | Estudié inglés por la mañana y luego trabajé. | Con parte del día: in the morning.
We arrived ____ nine o'clock. | at | in, on, ago | Llegamos a las nueve. | Con una hora se usa at.
I saw Tom ____ Friday night. | on | in, at, for | Vi a Tom el viernes por la noche. | Con un día: on Friday.
I visited Peru four ____ ago. | years | year, yearly, annual | Visité Perú hace cuatro años. | Four va con plural: years.
How long ago did you move? – Two years ____. | ago | before, last, for | ¿Hace cuánto te mudaste? – Hace dos años. | La respuesta con «hace» es ago.
How long did you live there? – ____ five years. | For | Ago, Last, In | ¿Cuánto tiempo viviste allí? – Cinco años. | Para la duración se usa for.
She worked there from 2015 ____ 2018. | to / until | for, ago, at | Trabajó allí de 2015 a 2018. | From … to / until marca el inicio y el final.
He left the house ____ ten minutes ago. | about | for, at, last | Salió de casa hace unos diez minutos. | About = aproximadamente; ago va después del tiempo.
____ year I didn't have a car. Now I do. (the year before this one) | Last | Ago, Yesterday, Past | El año pasado no tenía carro. Ahora sí. | «El año pasado» es last year.`
	}),

	fill('en_a2_1_ordinals_dates', "Ordinales y fechas completas", {
		match: `first = 1.º
second = 2.º
third = 3.º
fifth = 5.º
eighth = 8.º
ninth = 9.º
twelfth = 12.º
twentieth = 20.º
twenty-first = 21.º`,
		covers: ['en21.ordinals-dates'],
		hook: `El 4 de julio se dice July fourth, y 1776, seventeen seventy-six: las fechas se leen en voz alta de una manera muy suya.`,
		intro: `Los números ordinales (first, second, third…) sirven para las fechas, los pisos y los siglos. Son casi todos -th, con tres irregulares al principio (first, second, third) y pequeños cambios: five → fifth, eight → eighth, nine → ninth, twelve → twelfth, twenty → twentieth. En Estados Unidos la fecha va con el mes primero: 7/4/2026 es el 4 de julio, no el 7 de abril. Los años se leen de dos en dos cifras (1776 = seventeen seventy-six) y los siglos llevan ordinal: el siglo XIX es the nineteenth century.`,
		tips: [
			rule(`Ordinales: first, second, third… -th`, `1.º first, 2.º second, 3.º third, y de 4 en adelante -th: fourth, sixth, seventh, tenth. Cambios: fifth (no «fiveth»), eighth, ninth (sin e), twelfth. Decenas: twentieth, thirtieth. Compuestos: solo la última palabra cambia: twenty-first, thirty-second.`, [[`the first, second and third floor`, `el primer, segundo y tercer piso`, `first,second,third`], [`my twenty-fifth birthday`, `mi cumpleaños número veinticinco`, `twenty-fifth`]], [`El 5.º es…`, `fifth`, `fiveth / five`, `Five cambia a fifth.`], { visual: pairs(`cardinal`, `ordinal`, [[`one`, `first`], [`two`, `second`], [`three`, `third`], [`five`, `fifth`], [`eight`, `eighth`], [`nine`, `ninth`], [`twelve`, `twelfth`], [`twenty`, `twentieth`]], `Los ordinales que cambian la raíz.`) }),
			rule(`Fechas: el mes primero`, `En Estados Unidos: mes + día + año. July 4th, 1776, que se lee July fourth, seventeen seventy-six. También the Fourth of July (la fecha del Día de la Independencia). Con números: 7/4/2026 es julio 4, no abril 7. En el español y en el inglés británico, el día va primero.`, [[`July 4th, 1776`, `4 de julio de 1776`, `July 4th`], [`Today is March 5th.`, `Hoy es 5 de marzo.`, `March 5th`]], [`En EE. UU., 3/5/2020 es…`, `March 5th, 2020`, `May 3rd, 2020 / 3rd of May`, `El mes va primero en EE. UU.`], { trap: `El 3/5 de EE. UU. es 5 de marzo, no 3 de mayo: la fecha con números se confunde fácilmente.` }),
			rule(`Años: de dos en dos`, `Se lee en dos grupos: 1776 = seventeen seventy-six; 1999 = nineteen ninety-nine; 1905 = nineteen oh five. Desde 2000: 2000 = two thousand; 2005 = two thousand five; 2019 = two thousand nineteen o twenty nineteen. No se dice «mil setecientos»: no se usa «one thousand seven hundred» para un año.`, [[`in 1776, in 1999`, `en 1776, en 1999`, `1776`], [`in 2005`, `en 2005`, `2005`]], [`1999 se lee…`, `nineteen ninety-nine`, `ninety-nine nineteen / nineteen nine nine`, `Se leen dos pares: nineteen + ninety-nine.`], { visual: pairs(`año`, `se lee`, [[`1492`, `fourteen ninety-two`], [`1776`, `seventeen seventy-six`], [`1999`, `nineteen ninety-nine`], [`2005`, `two thousand five`], [`2019`, `twenty nineteen / two thousand nineteen`]], `Años en voz alta.`) }),
			rule(`Siglos: el ordinal manda`, `El siglo XIX, el de los años 1800, es the nineteenth century. Para el siglo XXI: the twenty-first century. Los años 90 son the nineties (the 1990s). El número del siglo es uno más que las dos primeras cifras del año.`, [[`The 1850s are in the nineteenth century.`, `Los años 1850 están en el siglo XIX.`, `nineteenth century`], [`We live in the twenty-first century.`, `Vivimos en el siglo XXI.`, `twenty-first century`]], [`El año 1776 está en el siglo…`, `eighteenth`, `seventeenth / eighteen`, `1776 es del siglo XVIII: eighteenth.`], { visual: pairs(`años`, `siglo`, [[`1700–1799`, `the eighteenth century`], [`1800–1899`, `the nineteenth century`], [`1900–1999`, `the twentieth century`], [`2000–2099`, `the twenty-first century`]], `Siglo = ordinal, uno más que las dos primeras cifras.`) })
		],
		remember: [`first, second, third; fifth, eighth, ninth, twelfth, twentieth.`, `EE. UU.: mes + día (July 4th); años de dos en dos (seventeen seventy-six).`, `Siglo XIX = the nineteenth century.`],
		vocab: `the first = el primero
the date = la fecha
Independence Day = Día de la Independencia
a century = siglo
a floor = piso, planta
a birthday = cumpleaños
a holiday = fiesta, día festivo
the nineties = los años noventa
the end = el final
the beginning = el principio`,
		table: { caption: `Cómo se dice`, columns: [`Se escribe`, `Se dice`], rows: [[`July 4th, 1776`, `July fourth, seventeen seventy-six`], [`December 25th`, `December twenty-fifth`], [`March 12th, 2005`, `March twelfth, two thousand five`], [`the 19th century`, `the nineteenth century`]] },
		context: [`My birthday is on June 21st. I was born in 1990, in the twentieth century. My brother is older: he was born on March 3rd, 1985.`, `Mi cumpleaños es el 21 de junio. Nací en 1990, en el siglo XX. Mi hermano es mayor: nació el 3 de marzo de 1985.`],
		mistakes: [[`July the four, 1776`, `July fourth, 1776`, `En fechas se usa el ordinal: fourth.`], [`the fiveth floor`, `the fifth floor`, `Five cambia a fifth.`]],
		s: `January 1st is the ____ day of the year. | first | one, once, oneth | El 1 de enero es el primer día del año. | El 1.º es first.
February is the ____ month of the year. | second | two, twoth, twice | Febrero es el segundo mes del año. | El 2.º es second.
March is the ____ month of the year. | third | three, threeth, thirty | Marzo es el tercer mes del año. | El 3.º es third.
April is the ____ month of the year. | fourth | four, forth, fourteen | Abril es el cuarto mes del año. | El 4.º es fourth.
My birthday is on May ____. (5th) | fifth | five, fiveth, fivth | Mi cumpleaños es el 5 de mayo. | Five cambia a fifth.
Christmas is on December ____. (25th) | twenty-fifth | twenty-five, twenty-fiveth, twentieth-five | Navidad es el 25 de diciembre. | 25.º es twenty-fifth: solo cambia la última palabra.
Today is October ____. (12th) | twelfth | twelve, twelveth, twelve-th | Hoy es 12 de octubre. | Twelve cambia a twelfth.
Independence Day is on July ____. (4th) | fourth | four, forth, fourteenth | El Día de la Independencia es el 4 de julio. | 4.º es fourth.
My son's birthday is on June ____. (21st) | twenty-first | twenty-one, twentieth-one, twenty-oneth | El cumpleaños de mi hijo es el 21 de junio. | 21.º es twenty-first.
December ____ is the last day of the year. (31st) | thirty-first | thirty-one, thirty-oneth, thirtieth | El 31 de diciembre es el último día del año. | 31.º es thirty-first.
My grandma was born on March ____, 1950. (30th) | thirtieth | thirty, thirteenth, thirty-oneth | Mi abuela nació el 30 de marzo de 1950. | 30.º es thirtieth.
He lives on the ____ floor. (9th) | ninth | nine, nineth, nineteenth | Vive en el noveno piso. | Nine pierde la e: ninth.
In the US, 3/5/2020 is ____ 5th, 2020. | March | May, April, June | En EE. UU., 3/5/2020 es el 5 de marzo de 2020. | En EE. UU. el mes va primero.
In the US, 12/25 means ____ 25th. | December | January, February, May | En EE. UU., 12/25 es el 25 de diciembre. | El primer número es el mes: 12 = December.
The US declared independence in 1776: “____”. | seventeen seventy-six | one thousand seventy-six, seventeen sixty-seven, seven seventeen sixty | Estados Unidos declaró su independencia en 1776. | 1776 se lee en dos pares.
The movie came out in 1999: “____”. | nineteen ninety-nine | ninety-nine nineteen, nineteen nine nine, one nine nine nine | La película salió en 1999. | 1999 se lee nineteen + ninety-nine.
My brother started school in 2005: “____”. | two thousand five | twenty-five hundred, two thousand fifty, two hundred five | Mi hermano empezó la escuela en 2005. | 2005 se lee two thousand five.
We moved here in 2019: “____”. | twenty nineteen / two thousand nineteen | twenty ninety, nineteen twenty, two thousand ninety | Nos mudamos aquí en 2019. | 2019 se lee twenty nineteen o two thousand nineteen.
The year 1776 is in the ____ century. | eighteenth | seventeenth, nineteenth, eighteen | El año 1776 pertenece al siglo XVIII. | 1776 es del siglo XVIII: eighteenth.
The year 1850 is in the ____ century. | nineteenth | eighteenth, twentieth, nineteen | El año 1850 pertenece al siglo XIX. | 1850 es del siglo XIX: nineteenth.
The year 2019 is in the ____ century. | twenty-first | twentieth, twenty, twenty-one | El año 2019 pertenece al siglo XXI. | 2019 es del siglo XXI: twenty-first.`
	}),

	read('en_a2_1_read_fourth', 'The Fourth of July', {
		covers: ['en21.ordinals-dates', 'en21.time-past', 'en21.past-regular', 'en21.irregular-1', 'en21.irregular-2'],
		hook: `Una decisión del 2 de julio, una fiesta del 4 y dos presidentes que murieron el mismo día, cincuenta años después.`,
		intro: `El 4 de julio es la gran fiesta de Estados Unidos: desfiles, barbacoas y fuegos artificiales. Pero ¿qué pasó de verdad en 1776 y por qué el día importante es el 4 y no el 2? El texto cuenta la historia con fechas completas, ordinales y años leídos en voz alta, y termina con una coincidencia que parece de novela y que es cierta. Todo está en pasado simple. Léelo una vez para ordenar las fechas y otra para responder.`,
		tips: [
			rule(`Fechas en la historia`, `Los textos de historia dan muchas fechas: In 1776, on July 2, on July 4, four days later, a year later. Subraya cada una y escribe al lado qué pasó. Así el texto queda en orden.`, [[`On July 2, they voted for independence.`, `El 2 de julio votaron por la independencia.`, `On July 2`], [`A year later, Philadelphia celebrated.`, `Un año después, Filadelfia lo celebró.`, `A year later`]], [`«Four days later» significa…`, `cuatro días después`, `hace cuatro días / dentro de cuatro días`, `Later = después; se cuenta desde la fecha anterior.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.8, label: `July 2, 1776`, de: `They voted.` }, { at: -2.3, label: `July 4, 1776`, de: `They approved the words.` }, { at: -1.8, label: `July 8, 1776`, de: `People heard it read.` }, { at: -1, label: `July 4, 1826`, de: `Adams and Jefferson died.` }] } }),
			rule(`Pasado: quién hizo qué`, `En una historia, cada frase dice quién hizo qué: Jefferson wrote, they voted, Hancock signed. Busca el sujeto y el verbo, y después la fecha. Los verbos son los regulares e irregulares que ya conoces.`, [[`Jefferson wrote the first draft.`, `Jefferson escribió el primer borrador.`, `wrote`], [`Fifty-six men signed it.`, `Cincuenta y seis hombres lo firmaron.`, `signed`]], [`«Hancock signed first» dice…`, `quién firmó primero`, `quién escribió el texto / cuándo firmó`, `Signed first = firmó primero.`]),
			rule(`Una coincidencia con números`, `El final del texto usa dos fechas y una resta: July 4, 1776 y July 4, 1826. Resta los años: 1826 − 1776 = 50. Los números te dan la respuesta aunque no conozcas todas las palabras.`, [[`Fifty years later, they died on the same day.`, `Cincuenta años después murieron el mismo día.`, `Fifty years later`], [`In 1870 it became an official holiday.`, `En 1870 se convirtió en fiesta oficial.`, `In 1870`]], [`Entre 1776 y 1826 hay…`, `cincuenta años`, `quince años / quinientos años`, `1826 menos 1776 son cincuenta.`])
		],
		vocab: `a colony = colonia
a king = rey
a tax = impuesto
independence = independencia
to vote = votar
to sign = firmar
a lawyer = abogado
fireworks = fuegos artificiales
a parade = desfile
a holiday = fiesta, día festivo
a bell = campana
to belong = pertenecer
to become = convertirse en, llegar a ser`,
		remember: [`Subraya las fechas y apunta qué pasó en cada una.`, `Resta los años: 1826 − 1776 = cincuenta.`],
		exam: EXAM_READ,
		passageTitle: 'Why the Fourth?',
		text: `In 1776, thirteen colonies in North America belonged to Great Britain. The people there paid taxes to the king, but they didn't have a voice in his government. They were angry, and they wanted to be free.

A group of men met in Philadelphia, and they asked a young lawyer from Virginia, Thomas Jefferson, to write the first draft of a famous document. On July 2, the men voted for independence. Two days later, on July 4, they approved the words of the Declaration of Independence. That is why Americans celebrate on the Fourth, and not on the Second. John Hancock was the first to sign, and fifty-six men signed it in all. Four days later, on July 8, people in Philadelphia heard it read aloud in public.

A year later, in 1777, the city celebrated with bells and fireworks. In 1870, July 4th became an official holiday. Today there are parades, picnics and fireworks in every town. People wear red, white and blue, and many families watch the fireworks at night.

There is a curious end to the story. John Adams and Thomas Jefferson, two men from that group, both became president. They died on the same day: July 4, 1826, exactly fifty years later.`,
		tr: `En 1776, trece colonias de América del Norte pertenecían a Gran Bretaña. La gente de allí pagaba impuestos al rey, pero no tenía voz en su gobierno. Estaban enojados y querían ser libres.

Un grupo de hombres se reunió en Filadelfia y le pidieron a un joven abogado de Virginia, Thomas Jefferson, que escribiera el primer borrador de un documento famoso. El 2 de julio los hombres votaron por la independencia. Dos días después, el 4 de julio, aprobaron las palabras de la Declaración de Independencia. Por eso los estadounidenses celebran el 4 y no el 2. John Hancock fue el primero en firmar, y cincuenta y seis hombres la firmaron en total. Cuatro días después, el 8 de julio, la gente de Filadelfia oyó que la leían en voz alta en público.

Un año después, en 1777, la ciudad lo celebró con campanas y fuegos artificiales. En 1870, el 4 de julio se convirtió en fiesta oficial. Hoy hay desfiles, picnics y fuegos artificiales en todos los pueblos. La gente se viste de rojo, blanco y azul, y muchas familias ven los fuegos artificiales por la noche.

La historia tiene un final curioso. John Adams y Thomas Jefferson, dos hombres de aquel grupo, fueron los dos presidentes. Murieron el mismo día: el 4 de julio de 1826, exactamente cincuenta años después.`,
		q: `Who did the thirteen colonies belong to in 1776? | France | *Great Britain | Spain || «Thirteen colonies in North America belonged to Great Britain.» || ¿De quién eran las trece colonias en 1776?
What did the people pay to the king? | rent | *taxes | fines || «The people there paid taxes to the king.» || ¿Qué pagaba la gente al rey?
Who wrote the first draft? | *Thomas Jefferson | John Hancock | John Adams || «Thomas Jefferson [...] write the first draft.» || ¿Quién escribió el primer borrador?
Where did the men meet? | in Boston | in New York | *in Philadelphia || «A group of men met in Philadelphia.» || ¿Dónde se reunieron los hombres?
What happened on July 2? | They signed the paper. | They read it aloud. | *They voted for independence. || «On July 2, the men voted for independence.» || ¿Qué pasó el 2 de julio?
What happened on July 4? | *They approved the words. | They voted for independence. | They went home. || «On July 4, they approved the words.» || ¿Qué pasó el 4 de julio?
Who was the first to sign? | Thomas Jefferson | *John Hancock | John Adams || «John Hancock was the first to sign.» || ¿Quién fue el primero en firmar?
How many men signed in all? | thirteen | *fifty-six | one hundred || «Fifty-six men signed it in all.» || ¿Cuántos hombres firmaron en total?
When did people in Philadelphia hear it read aloud? | on July 2 | on July 4 | *on July 8 || «Four days later, on July 8.» || ¿Cuándo oyó la gente de Filadelfia la lectura en voz alta?
How did the city celebrate in 1777? | *with bells and fireworks | in silence | with a book || «A year later, in 1777, the city celebrated with bells and fireworks.» || ¿Cómo celebró la ciudad en 1777?
When did July 4th become an official holiday? | in 1776 | in 1826 | *in 1870 || «In 1870, July 4th became an official holiday.» || ¿Cuándo fue el 4 de julio fiesta oficial?
Who died on July 4, 1826? | two kings | *Adams and Jefferson | Hancock and Jefferson || «John Adams and Thomas Jefferson [...] died on the same day.» || ¿Quiénes murieron el 4 de julio de 1826?
How many years after 1776 was that? | *fifty | thirty | one hundred || «Exactly fifty years later.» || ¿Cuántos años después de 1776 fue eso?
“To vote” means… | firmar | pagar | *votar || «The men voted for independence.» || «To vote» significa…`
	}),

	fill('en_a2_1_past_continuous', "Pasado continuo: was working, were playing", {
		covers: ['en21.past-continuous'],
		hook: `«Estaba cenando cuando llamaste»: la acción que estaba en marcha en un momento del pasado lleva was o were + -ing.`,
		intro: `El pasado continuo cuenta una acción que estaba en marcha en un momento del pasado: At nine last night, I was watching TV. Se forma con was o were + el verbo con -ing, igual que el presente continuo pero con el verbo to be en pasado. Es casi idéntico al español «estaba viendo»: la diferencia es que el español también puede usar el imperfecto («veía»), mientras que en inglés para una acción en progreso con un momento exacto se usa was / were + -ing. El negativo es wasn't / weren't + -ing y la pregunta, Were you working?, con was o were delante.`,
		tips: [
			rule(`was / were + -ing`, `I, he, she, it: was + -ing. You, we, they: were + -ing. I was working, she was working, they were working. Se usa con una hora o un momento: at nine, at that time, this time yesterday.`, [[`At nine, I was watching TV.`, `A las nueve estaba viendo la tele.`, `was watching`], [`They were playing soccer at three.`, `A las tres jugaban al fútbol.`, `were playing`]], [`At noon, we ____ lunch. (eat)`, `were eating`, `was eating / eating`, `We va con were: were eating.`], { visual: people({ 'past continuous': `was_working were_working was_working were_working were_working were_working`, 'present continuous': `am_working are_working is_working are_working are_working are_working` }) }),
			rule(`Ortografía del -ing`, `Verbo acabado en e: se quita la e (make → making, write → writing). Consonante + vocal + consonante corta: se duplica (sit → sitting, swim → swimming, run → running). Acabado en ie: lie → lying. El resto: solo -ing (play → playing).`, [[`She was making a cake.`, `Estaba haciendo un pastel.`, `making`], [`He was sitting and swimming.`, `Estaba sentado y nadando.`, `sitting,swimming`]], [`She was ____ a letter. (write)`, `writing`, `writeing / writting`, `Se quita la e: writing.`], { visual: pairs(`verbo`, `-ing`, [[`make`, `making`], [`write`, `writing`], [`sit`, `sitting`], [`swim`, `swimming`], [`run`, `running`], [`lie`, `lying`], [`play`, `playing`]], `Cuatro reglas de ortografía.`) }),
			rule(`Negativo y pregunta`, `Negativo: wasn't / weren't + -ing. Pregunta: Was / Were + sujeto + -ing: Were you sleeping? Con palabras de pregunta: What were you doing? Respuesta corta: Yes, I was. / No, I wasn't. No se usa did.`, [[`I wasn't sleeping. I was reading.`, `No dormía. Leía.`, `wasn't sleeping,was reading`], [`What were you doing at midnight?`, `¿Qué hacías a medianoche?`, `What were you doing`]], [`Were you sleeping? – No, I ____.`, `wasn't`, `weren't / didn't`, `Con I la respuesta corta es wasn't.`]),
			rule(`Estaba haciendo / hacía`, `En español el imperfecto («hacía», «veía») cubre muchas cosas. En inglés, para algo en marcha en un momento concreto, usa was / were + -ing: «A las nueve veía la tele» = At nine, I was watching TV. Y se usa a menudo para describir el fondo de la escena.`, [[`It was raining and people were running.`, `Llovía y la gente corría.`, `was raining,were running`], [`What was she doing at that time?`, `¿Qué hacía ella en ese momento?`, `was she doing`]], [`«A las nueve cenábamos»:`, `At nine, we were having dinner.`, `At nine, we was having dinner. / At nine, we having dinner.`, `We va con were + -ing.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.2, to: -1.0, label: `8:30–9:30 p.m.`, de: `I was watching TV.` }, { at: -1.6, label: `9 p.m.`, de: `At nine, I was watching TV.` }] } })
		],
		remember: [`was / were + verbo + -ing: At nine, I was watching TV.`, `Ortografía: make → making, sit → sitting, lie → lying.`, `wasn't / weren't + -ing; Were you…?`],
		vocab: `at that time = en ese momento
this time yesterday = a esta hora ayer
midnight = medianoche
noon = mediodía
a shower = ducha
a neighbor = vecino
a lake = lago
to swim = nadar
to ride = montar
to lie = estar acostado`,
		table: { caption: `Pasado continuo`, columns: [``, `afirmativo`, `negativo`, `pregunta`], rows: [[`I / he / she / it`, `was working`, `wasn't working`, `Was he working?`], [`you / we / they`, `were working`, `weren't working`, `Were you working?`]] },
		context: [`At midnight, the neighbors were having a party. I wasn't sleeping: I was reading a book. My wife was lying on the sofa, and the dog was barking.`, `A medianoche los vecinos hacían una fiesta. Yo no dormía: leía un libro. Mi esposa estaba tumbada en el sofá, y el perro ladraba.`],
		mistakes: [[`At nine, I was watch TV.`, `At nine, I was watching TV.`, `Después de was / were, el verbo lleva -ing.`], [`We was eating at noon.`, `We were eating at noon.`, `We va con were.`]],
		s: `At nine o'clock last night, I ____ TV. (watch) | was watching | were watching, watching, am watching | A las nueve de anoche yo veía la tele. | I va con was + -ing.
At 7 a.m. yesterday, she ____ a shower. (take) | was taking | were taking, taking, is taking | Ayer a las siete se estaba duchando. | She va con was.
We ____ lunch at noon. (eat) | were eating | was eating, eating, are eating | A mediodía estábamos almorzando. | We va con were.
They ____ soccer at three o'clock. (play) | were playing | was playing, playing, are playing | A las tres jugaban al fútbol. | They va con were.
What ____ you doing at midnight? | were | was, did, are | ¿Qué hacías a medianoche? | You va con were.
I ____ sleeping at midnight. I was reading. | wasn't / was not | weren't, didn't, don't | A medianoche no dormía. Leía. | I va con wasn't.
The kids ____ playing outside. They were studying. | weren't / were not | wasn't, didn't, aren't | Los niños no jugaban fuera. Estudiaban. | The kids = they: weren't.
____ it raining when you left? | Was | Were, Did, Is | ¿Llovía cuando saliste? | It va con was.
____ they working at six p.m.? | Were | Was, Did, Are | ¿Trabajaban a las seis de la tarde? | They va con were.
At this time yesterday, I ____ in line at the bank. (wait) | was waiting | were waiting, am waiting, was wait | A esta hora ayer yo hacía fila en el banco. | I va con was + -ing.
At five, my mother ____ dinner. (cook) | was cooking | were cooking, was cook, cooking | A las cinco mi madre preparaba la cena. | My mother = she: was.
Were you sleeping? – No, I ____. | wasn't | weren't, didn't, don't | ¿Dormías? – No. | La respuesta corta con I es wasn't.
Were they listening? – Yes, they ____. | were | was, did, are | ¿Escuchaban? – Sí. | La respuesta corta con they es were.
She was ____ at the window. (sit) | sitting | siting, sitted, sit | Estaba sentada junto a la ventana. | Sit duplica la t: sitting.
He was ____ a letter at that time. (write) | writing | writeing, writting, wrote | En ese momento escribía una carta. | Se quita la e: writing.
We were ____ in the lake. (swim) | swimming | swiming, swimed, swim | Estábamos nadando en el lago. | Swim duplica la m: swimming.
She was ____ her bike in the park. (ride) | riding | rideing, ridding, rode | Montaba en bici en el parque. | Se quita la e: riding.
She was ____ a cake at that time. (make) | making | makeing, makking, maked | En ese momento hacía un pastel. | Se quita la e: making.
My phone ____ working yesterday. It was broken. | wasn't | weren't, didn't, isn't | Mi teléfono no funcionaba ayer. Estaba roto. | My phone = it: wasn't.
At 3 a.m. the neighbors ____ a party. (have) | were having | was having, were have, having | A las tres de la madrugada los vecinos hacían una fiesta. | The neighbors = they: were + -ing.
What was she doing? – She ____ a book. (read) | was reading | were reading, is reading, was read | ¿Qué hacía? – Leía un libro. | She va con was + -ing.`
	}),

	fill('en_a2_1_past_simple_continuous', "Pasado simple o continuo: when y while", {
		covers: ['en21.when-while', 'en21.past-continuous', 'en21.past-regular'],
		hook: `«Caminaba por la calle cuando vi un accidente»: una acción larga en marcha, interrumpida por un hecho corto.`,
		intro: `Las historias mezclan dos tiempos. El pasado continuo pinta el fondo: lo que estaba pasando (I was walking home). El pasado simple cuenta el hecho que interrumpe: lo que pasó de repente (I saw an accident). Se unen con when y while: while + continuo (while I was walking), when + simple (when I saw it). Es la misma idea que el español «mientras caminaba, vi…», pero el inglés exige cada tiempo en su sitio. Verbos como know, like, want y need casi nunca llevan -ing.`,
		tips: [
			rule(`Fondo y hecho`, `El pasado continuo es el fondo (acción larga, en marcha). El pasado simple es el hecho (acción corta, que interrumpe). I was walking home when I saw an accident. Long: was walking. Short: saw.`, [[`I was walking home when I saw a deer.`, `Caminaba a casa cuando vi un ciervo.`, `was walking,saw`], [`She was reading when the lights went out.`, `Leía cuando se fue la luz.`, `was reading,went out`]], [`Cuál es el hecho corto: «He was sleeping when the phone rang»…`, `the phone rang`, `he was sleeping / he sleeps`, `The phone rang es el hecho que interrumpe.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.4, to: -0.6, label: `long (was walking)`, de: `I was walking home…` }, { at: -1.4, label: `short (saw)`, de: `…when I saw an accident.` }] } }),
			rule(`while + continuo, when + simple`, `While va con una acción larga: While I was walking… When va con el hecho: When I saw it… Se puede usar when con el continuo también (When I was walking, I saw…), pero while casi nunca con un hecho corto: «while it started» no.`, [[`While I was driving, I saw a deer.`, `Mientras conducía, vi un ciervo.`, `While I was driving`], [`We were walking when it started to rain.`, `Caminábamos cuando empezó a llover.`, `when it started`]], [`We were walking ____ it started to rain.`, `when`, `while / during`, `Started es el hecho corto: when.`], { trap: `El hecho corto no va con while: «while it started to rain» es incorrecto.` }),
			rule(`El orden y la coma`, `Las dos mitades pueden ir en cualquier orden. Si empiezas con when o while, pones coma: While I was cooking, the phone rang. Si terminas con ellos, no: The phone rang while I was cooking.`, [[`When I got home, she was cooking.`, `Cuando llegué a casa, cocinaba.`, `When I got home`], [`She was cooking when I got home.`, `Cocinaba cuando llegué a casa.`, `when I got home`]], [`Cuál lleva coma:`, `When I got home, she was cooking.`, `When I got home she, was cooking. / When, I got home she was cooking.`, `La coma va al final de la primera parte.`], { visual: pairs(`empieza con when / while`, `termina con when / while`, [[`While I was cooking, the phone rang.`, `The phone rang while I was cooking.`], [`When I got home, she was cooking.`, `She was cooking when I got home.`]], `Con la coma delante; sin coma detrás.`) }),
			rule(`Verbos que no llevan -ing`, `Know, like, love, want, need, have (tener) no se usan con -ing: describen un estado, no una acción en marcha. Se dice I knew the answer, no «I was knowing». Para ellos basta el pasado simple.`, [[`I knew the answer.`, `Sabía la respuesta.`, `knew`], [`She wanted a coffee.`, `Quería un café.`, `wanted`]], [`Cuál es correcta:`, `I wanted a coffee.`, `I was wanting a coffee. / I wanting a coffee.`, `Want no se usa con -ing.`])
		],
		remember: [`Fondo = was / were + -ing; hecho = pasado simple.`, `while + continuo; when + simple.`, `Know, like, want, need: sin -ing.`],
		vocab: `an accident = accidente
a deer = ciervo
the lights = las luces
suddenly = de repente
a noise = ruido
to hear = oír
to hurt = hacer daño
a bear = oso
a text = mensaje de texto
to break = romper`,
		table: { caption: `Dos tiempos, una historia`, columns: [`Fondo`, `Hecho`], rows: [[`I was walking home`, `when I saw an accident.`], [`While she was taking a shower,`, `the phone rang.`], [`They were eating`, `when the music stopped.`]] },
		context: [`I was walking home when I saw a bear. It was eating berries by the road. I stopped, and the bear looked at me. Then I walked away very slowly.`, `Caminaba a casa cuando vi un oso. Estaba comiendo bayas junto al camino. Me detuve y el oso me miró. Luego me alejé muy despacio.`],
		mistakes: [[`While I saw her, I was running.`, `While I was running, I saw her.`, `El hecho corto (saw) va con when; la acción larga, con while.`], [`I was knowing the answer.`, `I knew the answer.`, `Know no lleva -ing.`]],
		s: `I was walking home when I ____ an accident. (see) | saw | was seeing, see, seeing | Caminaba a casa cuando vi un accidente. | El hecho corto va en pasado simple.
While she ____ a shower, the phone rang. (take) | was taking | were taking, taking, is taking | Mientras se duchaba, sonó el teléfono. | La acción larga va en continuo.
They were eating dinner when the music ____. (stop) | stopped | was stopping, stop, stopping | Cenaban cuando se detuvo la música. | El hecho corto va en pasado simple.
He ____ his phone while he was running. (lose) | lost | was losing, lose, losing | Perdió su teléfono mientras corría. | Perder el teléfono es un hecho corto.
We ____ along the river when it started to rain. (walk) | were walking | was walking, walking, are walking | Caminábamos junto al río cuando empezó a llover. | La acción larga va con were + -ing.
I was cooking in the kitchen when I ____ a noise. (hear) | heard | was hearing, hear, hearing | Cocinaba en la cocina cuando oí un ruido. | El hecho corto va en pasado simple.
She ____ a book when the lights went out. (read) | was reading | were reading, reading, is reading | Leía un libro cuando se fue la luz. | La acción larga: was + -ing.
When the teacher came in, the students ____. (talk) | were talking | was talking, talking, are talking | Cuando entró la profesora, los alumnos hablaban. | La acción en marcha: were + -ing.
What ____ you doing when I called? | were | was, did, are | ¿Qué hacías cuando llamé? | You va con were.
What ____ you do when you saw the bear? | did | were, do, are | ¿Qué hiciste cuando viste al oso? | Saw es hecho corto: pregunta con did.
It ____ when we left the house. (snow) | was snowing | were snowing, snowing, is snowing | Nevaba cuando salimos de casa. | La escena de fondo: was + -ing.
My brother ____ at me when I opened the door. (smile) | was smiling | were smiling, smiling, smile | Mi hermano me sonreía cuando abrí la puerta. | La acción de fondo: was + -ing.
We were walking ____ it started to rain. | when | while, during, because | Caminábamos cuando empezó a llover. | El hecho corto va con when.
The phone rang ____ I was taking a shower. | when / while | during, because, and | Sonó el teléfono mientras me duchaba. | Delante de una acción larga valen when y while.
____ I was driving, I saw a deer. | While / When | During, Because, And | Mientras conducía, vi un ciervo. | Delante de la acción larga valen while y when.
The kids ____ when we got home. (sleep) | were sleeping | were sleep, sleeping, are sleeping | Los niños dormían cuando llegamos a casa. | Fondo: were + -ing.
Ana ____ a text while she was driving. (get) | got | was getting, get, getting | Ana recibió un mensaje mientras conducía. | Un mensaje es un hecho corto.
Who ____ you talking to when I saw you? | were | was, did, are | ¿Con quién hablabas cuando te vi? | You va con were.
He wasn't looking when the ball ____ him. (hit) | hit | was hitting, hits, hitting | No miraba cuando la pelota lo golpeó. | El golpe es un hecho corto.
When I got to the office, I ____ a coffee. (want) | wanted | was wanting, want, wanting | Cuando llegué a la oficina, quería un café. | Want no lleva -ing: wanted.`
	}),

	listen('en_a2_1_listen_wallet', 'A wallet on a bench', {
		covers: ['en21.past-continuous', 'en21.when-while', 'en21.past-negative-questions', 'en21.irregular-1', 'en21.time-past'],
		hook: `Una cartera sola en un banco, una llamada y una cara conocida al abrir la puerta: una anécdota con giro final.`,
		intro: `Nora le cuenta a Sam qué le pasó anoche, mientras volvía a casa. El diálogo es inventado, pero sigue el molde de cualquier anécdota: el fondo de la historia (I was walking home, it was raining) y los hechos que ocurren (I saw a wallet, I called, he came). Oirás was y were con -ing, el pasado simple de verbos regulares e irregulares, preguntas con did y las palabras when y while. Escucha primero entera para seguir la historia y quédate con el momento del giro; después responde a las preguntas.`,
		tips: [
			rule(`Anécdota: fondo, hecho, giro`, `Casi todas las anécdotas siguen tres pasos: el fondo (I was walking…), el hecho que lo interrumpe (…when I saw a wallet) y el giro final (It was my new boss!). Busca el giro al final del diálogo.`, [[`I was walking home when I saw a wallet.`, `Caminaba a casa cuando vi una cartera.`, `was walking,saw`], [`It was my new boss!`, `¡Era mi nuevo jefe!`, `was`]], [`El giro de una anécdota está…`, `al final`, `al principio / en el título`, `El giro llega en la última parte.`], { visual: { kind: `moves`, caption: `Los tres pasos de la anécdota de Nora.`, moves: [{ label: `Fondo`, de: [`I was walking home along the river.`] }, { label: `Hecho`, de: [`I saw a wallet on a bench.`] }, { label: `Giro`, de: [`The owner was my new boss!`] }] } }),
			rule(`Preguntas con did`, `Sam pregunta con did: Did you call the number? What did he say? Esas preguntas llevan el verbo en forma base: la respuesta dice el pasado. Atiende a la pregunta y espera la respuesta.`, [[`Did you call the number?`, `¿Llamaste al número?`, `Did you call`], [`What did he say?`, `¿Qué dijo?`, `What did he say`]], [`«What did he say?» pregunta por…`, `lo que dijo`, `lo que hizo / lo que vio`, `Say = decir: la pregunta es qué dijo.`]),
			rule(`Dónde estaba cada cosa`, `La historia dice dónde: on a bench, along the river, at my apartment, at the office. Con on, along y at oirás muchas veces la ubicación; apunta cada lugar y quién estaba allí.`, [[`A wallet was on a bench.`, `Había una cartera en un banco.`, `on a bench`], [`He came to my apartment.`, `Vino a mi apartamento.`, `to my apartment`]], [`«Along the river» significa…`, `a lo largo del río`, `en medio del río / debajo del río`, `Along = a lo largo de.`])
		],
		vocab: `a wallet = cartera, billetera
a bench = banco (para sentarse)
the owner = el dueño
a boss = jefe
a card = tarjeta
a phone number = número de teléfono
worried = preocupado
surprised = sorprendido
honest = honesto
a reward = recompensa
no way = no puede ser`,
		remember: [`Fondo + hecho + giro: was walking… when I saw… it was my boss.`, `Preguntas con did: Did you call? What did he say?`],
		exam: EXAM_LISTEN,
		speakers: { Sam: 'male', Nora: 'female' },
		passageTitle: 'Guess what happened last night',
		text: `Sam: You look happy today, Nora. What happened?
Nora: Guess what! Last night I was walking home along the river when I saw a brown wallet on a bench.
Sam: A wallet? Was there any money in it?
Nora: Yes, about sixty dollars, and a card with only a phone number. It was raining, and nobody was around, so I took it home.
Sam: Did you call the number?
Nora: I did! While I was making tea, I called it. A man answered, and he sounded very worried.
Sam: Of course. What did he say?
Nora: He said, "Oh, thank you! I was looking for it all evening!" He lived only ten minutes away, so he came to my apartment.
Sam: And?
Nora: Well, when I opened the door, I saw his face. It was Mr. Hayes, my new boss! He started at my company only two weeks ago, and I only saw him once, in a meeting.
Sam: No way! What did he do?
Nora: He was very surprised. He took out twenty dollars, but I said no. Then he laughed and said, "OK, but I'm buying you lunch on Monday."
Sam: That's a great story.
Nora: I know! And this morning, when I arrived at the office, everybody was talking about it. He told the whole team.
Sam: Well, you're famous now. And I'm your best friend, so I want some lunch, too.
Nora: Don't worry. I have a plan.`,
		tr: `Sam: Hoy te ves contenta, Nora. ¿Qué pasó?
Nora: ¡Adivina! Anoche volvía a casa a lo largo del río cuando vi una cartera marrón en un banco.
Sam: ¿Una cartera? ¿Tenía dinero?
Nora: Sí, unos sesenta dólares y una tarjeta con solo un número de teléfono. Llovía y no había nadie cerca, así que me la llevé a casa.
Sam: ¿Llamaste al número?
Nora: ¡Sí! Mientras preparaba té, llamé. Un hombre contestó y sonaba muy preocupado.
Sam: Claro. ¿Qué dijo?
Nora: Dijo: «¡Ay, gracias! ¡La estuve buscando toda la noche!». Vivía a solo diez minutos, así que vino a mi apartamento.
Sam: ¿Y?
Nora: Pues cuando abrí la puerta, le vi la cara. ¡Era el señor Hayes, mi nuevo jefe! Empezó en mi empresa hace solo dos semanas y solo lo vi una vez, en una reunión.
Sam: ¡No puede ser! ¿Y qué hizo?
Nora: Se sorprendió mucho. Sacó veinte dólares, pero le dije que no. Entonces se rio y dijo: «Bueno, pero el lunes te invito a almorzar».
Sam: Qué buena historia.
Nora: ¡Ya lo sé! Y esta mañana, cuando llegué a la oficina, todos hablaban de eso. Se lo contó a todo el equipo.
Sam: Bueno, ya eres famosa. Y yo soy tu mejor amigo, así que yo también quiero almorzar.
Nora: No te preocupes. Tengo un plan.`,
		q: `When did Nora find the wallet? | this morning | two weeks ago | *last night || «Last night I was walking home along the river.» || ¿Cuándo encontró Nora la cartera?
Where was she walking? | *along the river | in a park | on a bridge || «Along the river.» || ¿Por dónde caminaba?
Where was the wallet? | on the ground | *on a bench | in a car || «A brown wallet on a bench.» || ¿Dónde estaba la cartera?
What was the weather like? | sunny | *rainy | snowy || «It was raining.» || ¿Qué tiempo hacía?
How much money was in the wallet? | six dollars | two hundred dollars | *about sixty dollars || «About sixty dollars.» || ¿Cuánto dinero había en la cartera?
What else was in the wallet? | *a card with a phone number | a key | a ticket || «A card with only a phone number.» || ¿Qué más había en la cartera?
What was Nora doing when she called? | walking home | eating dinner | *making tea || «While I was making tea, I called it.» || ¿Qué hacía Nora cuando llamó?
How did the man sound on the phone? | angry | *worried | sleepy || «He sounded very worried.» || ¿Cómo sonaba el hombre por teléfono?
How far away did he live? | *ten minutes | an hour | very far || «He lived only ten minutes away.» || ¿A qué distancia vivía?
Who was the man? | her neighbor | her teacher | *her new boss || «It was Mr. Hayes, my new boss!» || ¿Quién era el hombre?
When did he start at the company? | *two weeks ago | last year | last month || «He started at my company only two weeks ago.» || ¿Cuándo empezó en la empresa?
Did Nora take the twenty dollars? | Yes, she did. | *No, she didn't. | Nobody knows. || «He took out twenty dollars, but I said no.» || ¿Aceptó Nora los veinte dólares?
What did Mr. Hayes want to do on Monday? | give her a job | *buy her lunch | call her || «I'm buying you lunch on Monday.» || ¿Qué quiso hacer el señor Hayes el lunes?
“Worried” means… | *preocupado | enojado | cansado || «He sounded very worried.» || «Worried» significa…`
	}),

	fill('en_a2_1_weather', "El tiempo y las estaciones", {
		match: `sunny
cloudy
windy
foggy
freezing
forecast
spring
fall
winter`,
		covers: ['en21.weather'],
		hook: `En español el tiempo «hace»: hace frío, hace sol. En inglés no: it is cold, it is sunny. Y 75 grados es un día agradable, no un horno.`,
		intro: `Hablar del tiempo es el tema de conversación más usado en inglés, sobre todo con desconocidos. Se hace con it + to be: It's cold, It's sunny, It's raining. El español usa «hace» (hace frío); el inglés, nunca make ni do. Las palabras de tiempo pasan de nombre a adjetivo con -y (sun → sunny, rain → rainy, wind → windy). Las estaciones son spring, summer, fall y winter (autumn en inglés británico), y se usan con in the. Una sorpresa: en Estados Unidos la temperatura se da en grados Fahrenheit: 32 °F es 0 °C, y 100 °F son casi 38 °C.`,
		tips: [
			rule(`It is + adjetivo; it + verbo`, `It's sunny, It's cloudy, It's windy, It's foggy, It's rainy / snowy. O con verbo: It's raining, It's snowing (ahora), It rains a lot (costumbre). Nunca «makes sun»: el inglés usa to be.`, [[`It's sunny and warm.`, `Hace sol y calor.`, `It's sunny`], [`It's raining. Take an umbrella!`, `Llueve. ¡Lleva un paraguas!`, `It's raining`]], [`«Hace viento»:`, `It's windy.`, `It makes wind. / It does wind.`, `El tiempo se dice con it + to be.`], { visual: pairs(`nombre`, `adjetivo`, [[`sun`, `sunny`], [`cloud`, `cloudy`], [`wind`, `windy`], [`rain`, `rainy (o raining)`], [`snow`, `snowy (o snowing)`], [`fog`, `foggy`]], `Se añade -y; con rain y snow también hay verbo.`) }),
			rule(`Preguntar y describir`, `What's the weather like? o How's the weather? La respuesta: It's … Para el pasado: It was cold yesterday. It snowed all day. Para el futuro cercano: It's going to rain tomorrow.`, [[`What's the weather like? – It's cold and cloudy.`, `¿Qué tiempo hace? – Hace frío y está nublado.`, `What's the weather like`], [`It's going to snow tomorrow.`, `Mañana va a nevar.`, `going to snow`]], [`¿Qué tiempo hizo ayer?`, `What was the weather like yesterday?`, `What did the weather yesterday? / How is the weather yesterday?`, `En pasado: was.`]),
			rule(`Fahrenheit y Celsius`, `En EE. UU. la temperatura va en grados Fahrenheit: 32 °F = 0 °C (agua que se congela), 50 °F = 10 °C, 68 °F = 20 °C, 86 °F = 30 °C, 100 °F ≈ 38 °C. Truco: resta 30 y divide entre dos, para una idea aproximada.`, [[`It's 68 degrees. That's 20 Celsius.`, `Hace 68 grados. Son 20 Celsius.`, `68 degrees`], [`32 degrees Fahrenheit is freezing.`, `32 grados Fahrenheit es el punto de congelación.`, `freezing`]], [`32 °F son…`, `0 °C`, `32 °C / 100 °C`, `32 °F es el punto de congelación: 0 °C.`], { visual: { kind: `scale`, low: `frío`, high: `calor`, caption: `Cinco palabras para la temperatura: °F y su equivalente en °C.`, points: [{ at: 8, de: `freezing`, en: `32 °F = 0 °C` }, { at: 28, de: `cold`, en: `45 °F = 7 °C` }, { at: 50, de: `cool`, en: `60 °F = 16 °C` }, { at: 70, de: `warm`, en: `75 °F = 24 °C` }, { at: 92, de: `hot`, en: `95 °F = 35 °C` }] } }),
			rule(`Las estaciones: in the…`, `Spring (primavera), summer (verano), fall (otoño; autumn en inglés británico) y winter (invierno). Se dice in the spring, in the summer; con meses, in July. Los árboles cambian de color en the fall.`, [[`It's hot in the summer.`, `Hace calor en verano.`, `in the summer`], [`The leaves change color in the fall.`, `Las hojas cambian de color en otoño.`, `in the fall`]], [`En EE. UU., «otoño» es…`, `fall`, `spring / summer`, `Fall es otoño en inglés americano.`])
		],
		remember: [`El tiempo: it + to be (It's cold), nunca make.`, `sun → sunny, rain → rainy, wind → windy.`, `32 °F = 0 °C; 68 °F = 20 °C; fall = otoño.`],
		vocab: `weather = tiempo (clima)
sunny = soleado
cloudy = nublado
windy = ventoso
foggy = con niebla
freezing = helado
a forecast = pronóstico
degrees = grados
spring = primavera
summer = verano
fall = otoño
winter = invierno`,
		table: { caption: `Fahrenheit y Celsius`, columns: [`°F`, `°C`, `se dice`], rows: [[`32`, `0`, `freezing`], [`50`, `10`, `cold`], [`68`, `20`, `warm`], [`86`, `30`, `hot`], [`100`, `38`, `very hot`]] },
		context: [`What's the weather like in Chicago? – In the winter it's freezing and it snows a lot. In the summer it's hot, about 85 degrees. And in the fall it's windy.`, `¿Qué tiempo hace en Chicago? – En invierno hace un frío helado y nieva mucho. En verano hace calor, unos 85 grados. Y en otoño hace viento.`],
		mistakes: [[`Today makes cold.`, `Today it's cold.`, `El tiempo lleva it + to be, no make.`], [`It's 20 degrees Fahrenheit, so it's warm.`, `It's 20 degrees Fahrenheit, so it's freezing.`, `20 °F son casi −7 °C: es helada, no calor.`]],
		s: `What's the weather ____ today? | like | as, for, with | ¿Qué tiempo hace hoy? | La pregunta fija es What's the weather like?
Look! It's ____. Take your umbrella. | raining / rainy | snowy, sunny, windy | ¡Mira! Llueve. Lleva el paraguas. | El paraguas es por la lluvia.
It's very ____ today. Let's wear sunglasses. | sunny | rainy, snowy, foggy | Hoy hace mucho sol. Pongámonos gafas de sol. | Las gafas de sol son para el sol.
It ____ a lot in Seattle every fall. | rains | rain, raining, is rain | En Seattle llueve mucho todos los otoños. | Costumbre: presente simple, it + -s.
Yesterday it ____ all day, so we stayed at home. | snowed | snows, snowing, is snowing | Ayer nevó todo el día y nos quedamos en casa. | Yesterday pide pasado: snowed.
It's 32°F. That's 0°C. It's ____. | freezing | boiling, warm, hot | Son 32 °F, 0 °C. Hace un frío helado. | 0 °C es la temperatura de congelación.
It's 100°F today. It's very ____. | hot | cold, freezing, cool | Hoy hay 100 °F. Hace mucho calor. | 100 °F son casi 38 °C: calor.
It's 70°F, about 21°C. It's ____. | warm | freezing, cold, snowy | Son 70 °F, unos 21 °C. Hace buen tiempo. | 21 °C es una temperatura agradable: warm.
In the US, the temperature is in degrees ____. | Fahrenheit | Celsius, Kelvin, miles | En EE. UU. la temperatura se da en grados Fahrenheit. | EE. UU. usa la escala Fahrenheit.
Water freezes at 32 degrees ____. | Fahrenheit | Celsius, miles, percent | El agua se congela a 32 grados Fahrenheit. | 32 °F = 0 °C.
Spring, summer, fall and ____ are the four seasons. | winter | weather, snow, cold | Primavera, verano, otoño e invierno son las cuatro estaciones. | La cuarta estación es winter.
In the US, the season after summer is ____. | fall | spring, winter, summer | En EE. UU. la estación después del verano es el otoño. | Otoño en inglés americano es fall.
The leaves change color in the ____. | fall | spring, summer, winter | Las hojas cambian de color en otoño. | Las hojas cambian en el otoño: fall.
It's July, and the beach is full of people: it's ____. | summer | winter, spring, fall | Es julio y la playa está llena de gente: es verano. | Julio es verano (en EE. UU.).
The flowers come out in the ____. (March and April) | spring | summer, fall, winter | Las flores salen en primavera. | Marzo y abril son primavera.
It's hot ____ the summer. | in | on, at, of | Hace calor en verano. | Con una estación se usa in the.
The forecast says it's going to ____ tomorrow. (snow) | snow | snows, snowing, snowed | El pronóstico dice que mañana va a nevar. | Going to + verbo base.
It's ____ outside. I can't see the street. | foggy | sunny, windy, hot | Hay niebla fuera. No veo la calle. | No se ve la calle por la niebla.
It's ____ today. My hat is flying away. | windy | cloudy, foggy, snowy | Hoy hace viento. Mi sombrero se va volando. | El sombrero vuela por el viento.
The sky is gray and there's no sun. It's ____. | cloudy | sunny, hot, windy | El cielo está gris y no hay sol. Está nublado. | Sin sol y con cielo gris: cloudy.
What was the weather like yesterday? – It ____ cold and cloudy. | was | is, were, did | ¿Qué tiempo hizo ayer? – Hizo frío y estuvo nublado. | Yesterday pide pasado: was.`
	}),

	listen('en_a2_1_listen_picnic', 'Is the picnic on?', {
		covers: ['en21.weather', 'en21.time-past', 'en21.was-were'],
		hook: `Un picnic en peligro por un pronóstico que cambia cada día, y un amigo que aún piensa en grados Celsius.`,
		intro: `Tara y Luis hablan por teléfono: el picnic del sábado depende del tiempo. Luis llegó hace poco a Estados Unidos y todavía le cuesta con los grados Fahrenheit, así que Tara le da puntos de referencia. Oirás las palabras del tiempo (cloudy, sunny, windy), temperaturas en Fahrenheit, going to para los planes y el pasado para lo que dijo el pronóstico ayer. Escucha primero la historia completa; después, pregunta por pregunta, apunta cada número y cada día de la semana. Es una charla inventada, como las de cada semana.`,
		tips: [
			rule(`El pronóstico: día + tiempo + grados`, `Un pronóstico da tres datos: cuándo, qué tiempo y cuántos grados. Saturday: cloudy, then rain. Sunday: sunny, 72 degrees. Apunta los tres en una tabla mental antes de responder.`, [[`Sunday looks better: sunny and 72 degrees.`, `El domingo se ve mejor: sol y 72 grados.`, `sunny,72 degrees`], [`It's going to rain in the afternoon.`, `Va a llover por la tarde.`, `going to rain`]], [`«It's going to rain» habla de…`, `el futuro cercano`, `ayer / ahora mismo`, `Going to + verbo habla de lo que va a pasar.`], { visual: pairs(`día`, `pronóstico`, [[`Saturday morning`, `cloudy`], [`Saturday afternoon`, `rain`], [`Sunday`, `sunny, 72 degrees, light wind`], [`Sunday night`, `about 50 degrees`]], `Lo que dice el pronóstico.`) }),
			rule(`Números en Fahrenheit`, `Los grados que oyes son Fahrenheit: 58 es fresco, 72 es agradable, 85 es calor, 100 es mucho calor, 32 es el punto de congelación. Si no sabes cuánto es en Celsius, usa referencias: 32 = 0, 70 ≈ 21, 100 ≈ 38.`, [[`It's fifty-eight degrees today.`, `Hoy hay cincuenta y ocho grados.`, `fifty-eight`], [`It was eighty-five in the afternoon.`, `Había ochenta y cinco por la tarde.`, `eighty-five`]], [`72 grados Fahrenheit son…`, `agradable`, `muy frío / helada`, `72 °F son unos 22 °C: temperatura agradable.`]),
			rule(`Ayer, hoy, mañana`, `Atiende al tiempo de cada verbo: the forecast said (ayer, pasado), it's foggy (hoy), it's going to rain (mañana). Así no mezclas lo que dijeron antes con lo que dicen ahora.`, [[`Yesterday the forecast said sunny.`, `Ayer el pronóstico decía soleado.`, `said`], [`It's going to be cloudy.`, `Va a estar nublado.`, `going to be`]], [`«The forecast said sunny» fue…`, `ayer`, `hoy / mañana`, `Said está en pasado.`])
		],
		vocab: `a picnic = picnic
a forecast = pronóstico
a blanket = manta
a jacket = chaqueta
a lake = lago
light = ligero
foggy = con niebla
just in case = por si acaso
perfect = perfecto
a desert = desierto
favorite = favorito`,
		remember: [`Pronóstico = cuándo + tiempo + grados.`, `Ayer (said), hoy (is), mañana (going to).`],
		exam: EXAM_LISTEN,
		speakers: { Tara: 'female', Luis: 'male' },
		passageTitle: 'The picnic plan',
		text: `Luis: Hi, Tara! Are we still going to have the picnic on Saturday?
Tara: I'm not sure. I'm checking the forecast right now. It says it's going to be cloudy on Saturday morning, and then it's going to rain in the afternoon.
Luis: Rain? But yesterday the forecast said sunny!
Tara: I know. The weather here changes every day. Today it's foggy, and it's only fifty-eight degrees.
Luis: Fifty-eight? In my country, fifty-eight degrees is hotter than a desert! I'm still learning Fahrenheit.
Tara: Ha! Remember: thirty-two is freezing, seventy is nice, and one hundred is very hot. Fifty-eight is cool, about fourteen Celsius.
Luis: OK, that helps. So what's the plan?
Tara: Sunday looks better. The forecast says it's going to be sunny and seventy-two degrees, with a light wind.
Luis: Seventy-two? That sounds nice.
Tara: It's perfect. About twenty-two Celsius. Last week it was eighty-five in the afternoon, but at night it was only fifty.
Luis: So we need a jacket for the evening.
Tara: Yes, a jacket, and also sandwiches, fruit and a blanket. And an umbrella, just in case.
Luis: Great, Sunday it is. By the way, I love the fall here. The leaves are red and yellow.
Tara: The fall is my favorite season, too. Winter is rainy here, and summer is short. See you on Sunday at the lake, Luis!`,
		tr: `Luis: ¡Hola, Tara! ¿Seguimos con el picnic del sábado?
Tara: No estoy segura. Estoy mirando el pronóstico ahora mismo. Dice que el sábado por la mañana va a estar nublado y por la tarde va a llover.
Luis: ¿Lluvia? ¡Pero ayer el pronóstico decía soleado!
Tara: Ya lo sé. Aquí el tiempo cambia cada día. Hoy hay niebla y solo hay cincuenta y ocho grados.
Luis: ¿Cincuenta y ocho? ¡En mi país cincuenta y ocho grados es más calor que en un desierto! Todavía estoy aprendiendo los Fahrenheit.
Tara: ¡Ja! Recuerda: treinta y dos es el punto de congelación, setenta es agradable y cien es muchísimo calor. Cincuenta y ocho es fresco, unos catorce Celsius.
Luis: Vale, eso ayuda. ¿Y cuál es el plan?
Tara: El domingo se ve mejor. El pronóstico dice que va a estar soleado, con setenta y dos grados y un poco de viento.
Luis: ¿Setenta y dos? Suena bien.
Tara: Es perfecto. Unos veintidós Celsius. La semana pasada hubo ochenta y cinco por la tarde, pero por la noche solo cincuenta.
Luis: Entonces necesitamos una chaqueta para la noche.
Tara: Sí, una chaqueta, y también sándwiches, fruta y una manta. Y un paraguas, por si acaso.
Luis: Perfecto, entonces el domingo. Por cierto, me encanta el otoño aquí. Las hojas son rojas y amarillas.
Tara: El otoño también es mi estación favorita. El invierno es lluvioso aquí y el verano es corto. ¡Nos vemos el domingo en el lago, Luis!`,
		q: `Which day is the picnic now? | Friday | Saturday | *Sunday || «Sunday looks better.» || ¿Qué día es ahora el picnic?
What does the forecast say about Saturday morning? | *cloudy | rainy | sunny || «It's going to be cloudy on Saturday morning.» || ¿Qué dice el pronóstico del sábado por la mañana?
What is going to happen on Saturday afternoon? | It's going to be hot. | It's going to be windy. | *It's going to rain. || «Then it's going to rain in the afternoon.» || ¿Qué va a pasar el sábado por la tarde?
What did the forecast say yesterday? | rainy | *sunny | cloudy || «Yesterday the forecast said sunny!» || ¿Qué decía el pronóstico ayer?
What is the weather like today? | *foggy | sunny | windy || «Today it's foggy.» || ¿Qué tiempo hace hoy?
How many degrees is it today? | thirty-two | seventy-two | *fifty-eight || «It's only fifty-eight degrees.» || ¿Cuántos grados hay hoy?
What does Luis say about fifty-eight degrees? | *In his country it's hotter than a desert. | It's freezing. | It's perfect. || «In my country, fifty-eight degrees is hotter than a desert!» || ¿Qué dice Luis de los cincuenta y ocho grados?
How many degrees is freezing? | zero | *thirty-two | one hundred || «Thirty-two is freezing.» || ¿Cuántos grados es helada?
What is "seventy-two" in Celsius? | fourteen | *about twenty-two | thirty-eight || «About twenty-two Celsius.» || ¿Cuántos grados Celsius son setenta y dos?
What is the wind like on Sunday? | *light | strong | no wind || «With a light wind.» || ¿Cómo es el viento el domingo?
How many degrees was it last week at night? | eighty-five | seventy-two | *fifty || «At night it was only fifty.» || ¿Cuántos grados hizo la semana pasada de noche?
What do they need for the evening? | an umbrella | a blanket | *a jacket || «So we need a jacket for the evening.» || ¿Qué necesitan para la noche?
Where is the picnic? | *at the lake | at the beach | in a park || «See you on Sunday at the lake.» || ¿Dónde es el picnic?
What is Tara's favorite season? | summer | *the fall | winter || «The fall is my favorite season, too.» || ¿Cuál es la estación favorita de Tara?
“Just in case” means… | por favor | *por si acaso | otra vez || «And an umbrella, just in case.» || «Just in case» significa…`
	}),

	fill('en_a2_1_perfect_ever_never', "Presente perfecto: have done, ever, never", {
		covers: ['en21.perfect-1'],
		hook: `«¿Has estado alguna vez en Nueva York?» Have you ever been to New York? Un tiempo nuevo: have + participio.`,
		intro: `El presente perfecto une el pasado con el presente: habla de experiencias de tu vida sin decir cuándo pasaron. Se forma con have o has + el participio: I have seen it, she has been there. El participio de los verbos regulares es igual al pasado (worked, lived); el de los irregulares hay que aprenderlo (seen, been, eaten, written). Con ever (alguna vez) preguntas y con never (nunca) niegas: Have you ever been to Texas? I have never eaten sushi. En español se parece a «he visto», pero se usa en menos casos: lo verás más adelante.`,
		tips: [
			rule(`have / has + participio`, `I, you, we, they: have. He, she, it: has. Después, el participio: I have seen, she has seen. En la conversación se contrae: I've seen, she's seen, we've seen. Para los regulares, el participio es igual que el pasado: worked, lived, visited.`, [[`I have visited Texas. She has visited Ohio.`, `He visitado Texas. Ella ha visitado Ohio.`, `have visited,has visited`], [`We've seen that movie.`, `Hemos visto esa película.`, `We've seen`]], [`She ____ never eaten sushi.`, `has`, `have / is`, `She va con has.`], { visual: people({ 'have + seen': `have_seen have_seen has_seen have_seen have_seen have_seen` }) }),
			rule(`Participios irregulares`, `Muchos participios no son iguales al pasado: go → went → gone, be → was / were → been, see → saw → seen, eat → ate → eaten, write → wrote → written, do → did → done, take → took → taken. Otros sí lo son: had, made, met, found, bought, read, lost.`, [[`I have been to Mexico and I have seen the pyramids.`, `He estado en México y he visto las pirámides.`, `been,seen`], [`She has written three books.`, `Ha escrito tres libros.`, `written`]], [`Have you ever ____ a book in English? (write)`, `written`, `wrote / write`, `El participio de write es written.`], { visual: pairs(`infinitivo → pasado`, `participio`, [[`go → went`, `gone`], [`be → was / were`, `been`], [`see → saw`, `seen`], [`eat → ate`, `eaten`], [`write → wrote`, `written`], [`do → did`, `done`], [`take → took`, `taken`], [`fly → flew`, `flown`]], `Ocho participios que no son el pasado.`) }),
			rule(`ever y never`, `Pregunta: Have you ever been to Canada? Respuesta: Yes, I have. / No, I haven't. Con never: I have never been to Canada (nunca he estado). Never ya es negativo: no se dice «I haven't never». Ever solo en preguntas y negativas; en afirmativas, never.`, [[`Have you ever been to Canada?`, `¿Has estado alguna vez en Canadá?`, `Have you ever been`], [`I have never eaten sushi.`, `Nunca he comido sushi.`, `have never eaten`]], [`Nunca he volado:`, `I have never flown.`, `I haven't never flown. / I have flown never.`, `Never ya es negativo, y va entre have y el participio.`], { trap: `«I haven't never» es un doble negativo: se dice I have never… o I haven't…, nunca los dos.` }),
			rule(`been o gone`, `Have been = he estado (y ya volví): I've been to Chicago. Have gone = se fue (y sigue allí): She's gone to Chicago. Se usa been con las experiencias; gone cuando la persona no está.`, [[`I've been to Chicago. It's a great city.`, `He estado en Chicago. Es una gran ciudad.`, `I've been`], [`Where's Tom? – He's gone to the store.`, `¿Dónde está Tom? – Ha ido a la tienda.`, `He's gone`]], [`Tom no está aquí: Tom has ____ to the bank.`, `gone`, `been / went`, `Si no está aquí, es gone.`])
		],
		remember: [`have / has + participio: I have seen.`, `Regular: -ed. Irregular: go → gone, be → been, see → seen…`, `Have you ever…? I have never…`],
		vocab: `ever = alguna vez
never = nunca
sushi = sushi
a pyramid = pirámide
to fly = volar
to ride = montar
to swim = nadar
to try = probar, intentar
an experience = experiencia
a country = país`,
		table: { caption: `Participios`, columns: [`Base`, `Pasado`, `Participio`], rows: [[`work`, `worked`, `worked`], [`go`, `went`, `gone / been`], [`see`, `saw`, `seen`], [`eat`, `ate`, `eaten`], [`write`, `wrote`, `written`], [`have`, `had`, `had`]] },
		context: [`Have you ever been to Mexico? – Yes, I have. I've visited Oaxaca and Mexico City. – Have you ever eaten mole? – No, I haven't. I've never tried it.`, `¿Has estado alguna vez en México? – Sí. He visitado Oaxaca y Ciudad de México. – ¿Has comido mole alguna vez? – No. Nunca lo he probado.`],
		mistakes: [[`I have went to Texas.`, `I have been to Texas.`, `El participio de go es gone; para una visita ya hecha se usa been.`], [`I haven't never seen it.`, `I have never seen it.`, `Never ya es negativo.`]],
		s: `I have ____ to New York three times. (be) | been | was, be, being | He estado en Nueva York tres veces. | Participio de be: been.
Have you ever ____ sushi? (eat) | eaten | ate, eat, eating | ¿Has comido sushi alguna vez? | Después de have, el participio: eaten.
I have never ____ a horse. (ride) | ridden | rode, ride, riding | Nunca he montado a caballo. | Participio de ride: ridden.
We have ____ that movie. It's great. (see) | seen | saw, see, seeing | Hemos visto esa película. Es genial. | Participio de see: seen.
He has never ____ a car. (drive) | driven | drove, drive, driving | Nunca ha conducido un carro. | Participio de drive: driven.
They have ____ in three countries. (live) | lived | live, lives, living | Han vivido en tres países. | Regular: participio = lived.
Have you ever ____ a famous person? (meet) | met | meet, meeted, meeting | ¿Has conocido alguna vez a una persona famosa? | Participio de meet: met.
I've never ____ a book in English. (write) | written | wrote, write, writed | Nunca he escrito un libro en inglés. | Participio de write: written.
She has ____ her keys. (lose) | lost | lose, losed, losing | Ha perdido sus llaves. | Participio de lose: lost.
My brother has never ____ a plane. (take) | taken | took, take, taking | Mi hermano nunca ha tomado un avión. | Participio de take: taken.
Have you ever ____ a big mistake at work? (make) | made | make, maked, making | ¿Has cometido alguna vez un gran error en el trabajo? | Participio de make: made.
I haven't ____ my homework. (do) | done | did, do, doing | No he hecho la tarea. | Participio de do: done.
____ you ever been to Mexico? | Have | Do, Did, Has | ¿Has estado alguna vez en México? | You va con have.
____ he ever visited Texas? | Has | Have, Does, Did | ¿Ha visitado alguna vez Texas? | He va con has.
Have you ever eaten sushi? – Yes, I ____. | have | did, am, do | ¿Has comido sushi alguna vez? – Sí. | La respuesta corta repite have.
Has she ever flown? – No, she ____. | hasn't | haven't, didn't, doesn't | ¿Ha volado alguna vez? – No. | La respuesta corta repite has: hasn't.
I have ____ been to Asia. | never | ever, not, nothing | Nunca he estado en Asia. | Never es nunca: va entre have y el participio.
I ____ never tried Mexican food. | have | has, am, did | Nunca he probado la comida mexicana. | I va con have.
She ____ never been to Spain. | has | have, is, did | Nunca ha estado en España. | She va con has.
Jake isn't here. He's ____ to the store. | gone | been, went, go | Jake no está aquí. Ha ido a la tienda. | Si sigue allí, es gone.
I've ____ to the store. I'm back now. | been | gone, went, go | He ido a la tienda. Ya estoy de vuelta. | Si ya volviste, es been.
Have you ever ____ in the ocean? (swim) | swum | swam, swim, swimmed | ¿Has nadado alguna vez en el océano? | Participio de swim: swum.`
	}),

	fill('en_a2_1_perfect_already_yet_just', "Presente perfecto: already, yet, just", {
		covers: ['en21.perfect-2'],
		hook: `Just es «acabo de», already es «ya» y yet es «todavía no»: tres palabras pequeñas que cambian de sitio en la frase.`,
		intro: `Con el presente perfecto, tres palabras dicen qué tan reciente o qué tan completo está algo. Just significa «acabo de»: I've just finished. Already significa «ya» (antes de lo esperado): I've already eaten. Yet significa «todavía» en negativas y «ya» en preguntas, y va al final de la frase: I haven't eaten yet. Have you eaten yet? Ojo con el sitio: just y already van entre have y el participio; yet va al final. En español «ya» sirve para casi todo; el inglés lo reparte en tres palabras, así que conviene aprenderlo por partes.`,
		tips: [
			rule(`just: acabo de`, `Have / has + just + participio: I've just finished (acabo de terminar), she has just left (acaba de irse). Habla de algo que pasó hace muy poco, y se nota en el presente: aún se ve el efecto.`, [[`I've just finished my homework.`, `Acabo de terminar la tarea.`, `just finished`], [`She has just left.`, `Acaba de irse.`, `has just left`]], [`«Acabo de llegar»:`, `I've just arrived.`, `I just have arrived. / I've arrived just.`, `Just va entre have y el participio.`], { visual: { kind: `bracket`, columns: [`have`, `palabra`, `participio`], hot: [1], caption: `Just y already van entre have y el participio.`, rows: [{ cells: [`I've`, `just`, `arrived.`], en: `Acabo de llegar.` }, { cells: [`She has`, `already`, `left.`], en: `Ya se fue.` }, { cells: [`They've`, `just`, `called.`], en: `Acaban de llamar.` }] } }),
			rule(`already: ya (antes de lo esperado)`, `Already se usa en frases afirmativas: I've already eaten (ya comí). Puede ir entre have y el participio o al final: I've eaten already. A menudo expresa sorpresa: It's only nine, and he has already finished!`, [[`I've already eaten.`, `Ya comí.`, `already eaten`], [`She has already called him.`, `Ya lo llamó.`, `already called`]], [`«Ya vi esa película»:`, `I've already seen that movie.`, `I've yet seen that movie. / I've seen that movie yet.`, `En afirmativas se usa already, no yet.`]),
			rule(`yet: todavía no, y ¿ya?`, `Yet va al final y se usa en negativas y en preguntas: I haven't eaten yet (todavía no), Have you eaten yet? (¿ya comiste?). Respuestas cortas: Not yet. / Yes, I have. En afirmativas no se usa yet.`, [[`I haven't finished yet.`, `Todavía no he terminado.`, `haven't finished yet`], [`Have you eaten yet? – Not yet.`, `¿Ya comiste? – Todavía no.`, `Have you eaten yet,Not yet`]], [`«Todavía no ha llegado»:`, `He hasn't arrived yet.`, `He hasn't arrived already. / He hasn't yet arrived already.`, `En negativas, yet va al final.`], { trap: `«Ya» tiene dos traducciones: already en afirmativas, yet en preguntas.` }),
			rule(`Ya / todavía: un resumen`, `Afirmativa: already o just. Negativa: yet (todavía no). Pregunta: yet (¿ya?). Mira primero el tipo de frase y elige la palabra: dos de las tres van antes del participio, una al final.`, [[`I've already finished. I haven't eaten yet.`, `Ya terminé. Todavía no he comido.`, `already,yet`], [`Has the train just left?`, `¿Se acaba de ir el tren?`, `just left`]], [`En una pregunta con «¿ya?», usa…`, `yet`, `just / ever`, `¿Ya…? en pregunta es yet, al final.`], { visual: pairs(`tipo de frase`, `palabra`, [[`afirmativa, acabo de`, `just`], [`afirmativa, ya`, `already`], [`negativa, todavía no`, `yet (al final)`], [`pregunta, ¿ya?`, `yet (al final)`]], `Cuatro casos.`) })
		],
		remember: [`just = acabo de; already = ya (afirmativa); yet = todavía no / ¿ya? (al final).`, `just y already, entre have y el participio.`],
		vocab: `just = acabo de
already = ya
yet = todavía, ya
the mail = el correo
a package = paquete
to arrive = llegar
to decide = decidir
to start = empezar
the dishes = los platos
the bill = la cuenta
the report = el informe`,
		table: { caption: `Dónde van`, columns: [`Palabra`, `Dónde`, `Ejemplo`], rows: [[`just`, `entre have y participio`, `I've just arrived.`], [`already`, `entre have y participio, o al final`, `I've already eaten.`], [`yet`, `al final (negativa, pregunta)`, `I haven't eaten yet.`]] },
		context: [`Have you eaten yet? – Not yet. I've just arrived. – Well, I've already made some soup. – Great! I haven't had lunch yet.`, `¿Ya comiste? – Todavía no. Acabo de llegar. – Bueno, yo ya preparé sopa. – ¡Genial! Todavía no he almorzado.`],
		mistakes: [[`I've yet eaten.`, `I've already eaten.`, `En afirmativas, already; yet se usa en negativas y preguntas.`], [`I haven't eaten already.`, `I haven't eaten yet.`, `En negativas, yet.`]],
		s: `She has ____ left. She went out two minutes ago. | just | yet, ever, never | Acaba de irse. Salió hace dos minutos. | Hace dos minutos: just.
I've ____ eaten. Thanks, I'm not hungry. (I ate earlier) | already | yet, ever, never | Ya comí. Gracias, no tengo hambre. | Afirmativa, ya: already.
It's only nine o'clock and he has ____ finished the report! | already | yet, ever, never | ¡Solo son las nueve y ya terminó el informe! | Sorpresa de que sea tan pronto: already.
We have ____ arrived. We got here five minutes ago. | just | yet, ever, never | Acabamos de llegar. Llegamos hace cinco minutos. | Hace cinco minutos: just.
I haven't called him ____. | yet | already, just, once | Todavía no lo he llamado. | Negativa, todavía: yet, al final.
They haven't finished ____. | yet | already, just, once | Todavía no han terminado. | Negativa: yet, al final.
Have you finished your homework? – No, not ____. | yet | already, just, once | ¿Terminaste la tarea? – Todavía no. | Respuesta corta: not yet.
Has the mail come ____? | yet | never, always, once | ¿Ya llegó el correo? | En una pregunta, ¿ya?: yet.
The movie hasn't started ____. | yet | already, just, once | La película todavía no ha empezado. | Negativa: yet.
I don't need to call her. I've ____ called her. | already | yet, ever, never | No necesito llamarla. Ya la llamé. | Afirmativa, ya: already.
Look! It has ____ started to snow. | just | yet, ever, never | ¡Mira! Acaba de empezar a nevar. | Look! indica algo que acaba de pasar: just.
We have ____ seen that movie, so let's choose another. | already | yet, ever, never | Ya vimos esa película, así que elijamos otra. | Afirmativa, ya: already.
Wow, you've ____ cleaned the kitchen! It looks great. | already | yet, ever, never | ¡Vaya, ya limpiaste la cocina! Se ve genial. | Sorpresa de que sea tan pronto: already.
The package hasn't arrived ____, but it's on its way. | yet | already, just, once | El paquete todavía no ha llegado, pero viene en camino. | Negativa: yet.
Is Tom here? – Yes, he has ____ arrived. I saw him a minute ago. | just | yet, ever, never | ¿Está Tom? – Sí, acaba de llegar. Lo vi hace un minuto. | Hace un minuto: just.
I've ____ read this book. I read it twice. | already | yet, ever, never | Ya leí este libro. Lo leí dos veces. | Afirmativa, ya: already.
She hasn't decided ____. She needs more time. | yet | already, just, once | Todavía no ha decidido. Necesita más tiempo. | Negativa: yet.
I've just ____ the dishes. (wash) | washed | wash, washes, washing | Acabo de lavar los platos. | Después de have + just, el participio: washed.
She has already ____ the tickets. (buy) | bought | buy, buyed, buying | Ya compró los boletos. | Participio de buy: bought.
They've just ____ the news. (hear) | heard | hear, heared, hearing | Acaban de oír la noticia. | Participio de hear: heard.`
	}),

	fill('en_a2_1_perfect_or_past', "¿Presente perfecto o pasado simple?", {
		covers: ['en21.perfect-vs-past'],
		hook: `El error número uno de los hispanohablantes: «I have gone yesterday». Con ayer, siempre pasado simple.`,
		intro: `Los dos tiempos hablan del pasado, pero de distinta manera. El pasado simple cuenta algo terminado en un momento concreto: I went to Paris in 2019. El presente perfecto habla de algo que pasó sin decir cuándo, o que sigue importando hoy: I have been to Paris. Una palabra de tiempo lo decide todo: si la frase tiene yesterday, last year, in 2019, ago o when…?, el pasado simple es obligatorio. Con ever, never, already, just, yet, since y for, vas al presente perfecto. Y ojo: el español «he ido» no siempre es have gone: «ayer he ido» no existe en inglés, es I went yesterday.`,
		tips: [
			rule(`Tiempo terminado: pasado simple`, `Si la frase tiene un momento terminado (yesterday, last week, in 2019, two years ago, when I was a child, at 5 o'clock), el verbo va en pasado simple. Nunca el presente perfecto: «I have seen it yesterday» es un error.`, [[`I went to Paris in 2019.`, `Fui a París en 2019.`, `went`], [`She called two hours ago.`, `Llamó hace dos horas.`, `called`]], [`Ayer vi a Tom:`, `I saw Tom yesterday.`, `I have seen Tom yesterday. / I see Tom yesterday.`, `Con yesterday, pasado simple.`], { trap: `«I have gone yesterday» es el error más común: con ayer, hace dos años o en 2019, solo I went.`, visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.2, label: `in 2019`, de: `I went to Paris.` }, { at: -0.8, label: `yesterday`, de: `I saw Tom.` }, { at: -2.6, to: 0, label: `since 2015`, de: `I have lived here.` }] } }),
			rule(`Sin momento, o hasta hoy: presente perfecto`, `Con ever, never, already, just, yet y con for / since (hasta ahora), el presente perfecto. I have been to Paris (en mi vida). We have lived here since 2015 (y seguimos viviendo). Lo importante es el presente, no la fecha.`, [[`I have never seen snow.`, `Nunca he visto nieve.`, `have never seen`], [`We have lived here since 2015.`, `Vivimos aquí desde 2015.`, `have lived`]], [`Vivo aquí desde 2015:`, `I have lived here since 2015.`, `I lived here since 2015. / I live here since 2015.`, `Since + presente perfecto cuando sigue siendo cierto.`], { visual: pairs(`palabra de tiempo`, `tiempo`, [[`yesterday, last year, in 2019, ago`, `pasado simple`], [`ever, never, already, just, yet`, `presente perfecto`], [`for, since (hasta hoy)`, `presente perfecto`], [`When…? What time…?`, `pasado simple`]], `La palabra decide.`) }),
			rule(`Pregunta con perfecto, detalles con pasado`, `Se empieza con el presente perfecto para la experiencia y se cambia al pasado simple para dar detalles: Have you been to Paris? – Yes, I have. I went in 2019 and I saw the Eiffel Tower. Y When…? siempre va con pasado simple: When did you go?`, [[`Have you been to Paris? – Yes. I went in 2019.`, `¿Has estado en París? – Sí. Fui en 2019.`, `Have you been,I went`], [`When did you go?`, `¿Cuándo fuiste?`, `When did you go`]], [`«¿Cuándo fuiste?»:`, `When did you go?`, `When have you gone? / When did you went?`, `When pide pasado simple con did.`], { visual: { kind: `moves`, caption: `De la experiencia a los detalles.`, moves: [{ label: `Experiencia (perfecto)`, de: [`Have you ever been to Paris?`, `Yes, I have.`] }, { label: `Detalles (pasado)`, de: [`I went in 2019.`, `I saw the Eiffel Tower.`] }] } }),
			rule(`How long? y When?`, `How long have you lived here? (presente perfecto: hasta hoy). When did you move here? (pasado simple: un momento). En español ambas son «¿desde cuándo / cuándo?». Atiende a la pregunta: si habla de «hasta ahora» es have; si pide una fecha es did.`, [[`How long have you lived here?`, `¿Desde cuándo vives aquí?`, `have you lived`], [`When did you move here?`, `¿Cuándo te mudaste aquí?`, `did you move`]], [`«¿Cuándo naciste?»:`, `When were you born?`, `When have you been born? / When are you born?`, `Nacer se dice en pasado: were born.`])
		],
		remember: [`yesterday, last year, in 2019, ago, When…?: pasado simple.`, `ever, never, already, just, for, since: presente perfecto.`, `Nunca «I have gone yesterday».`],
		vocab: `a time word = palabra de tiempo
the Eiffel Tower = la torre Eiffel
Thai = tailandés
a play = obra de teatro
to get married = casarse
to arrive = llegar
a concert = concierto
snow = nieve
a key = llave
a letter = carta`,
		table: { caption: `La palabra decide`, columns: [`Palabra de tiempo`, `Tiempo`, `Ejemplo`], rows: [[`yesterday, ago, in 2019`, `pasado simple`, `I went to Paris in 2019.`], [`ever, never, already`, `presente perfecto`, `I have never been to Paris.`], [`since, for (hasta hoy)`, `presente perfecto`, `I have lived here since 2015.`]] },
		context: [`Have you ever been to Paris? – Yes, I have. I went there in 2019, and I saw the Eiffel Tower. – I have never been to France. – Well, you have lived here for years: let's go together!`, `¿Has estado alguna vez en París? – Sí. Fui en 2019 y vi la torre Eiffel. – Yo nunca he estado en Francia. – Bueno, llevas años viviendo aquí: ¡vamos juntos!`],
		mistakes: [[`I have seen Tom yesterday.`, `I saw Tom yesterday.`, `Con yesterday, pasado simple.`], [`When have you moved here?`, `When did you move here?`, `When pide pasado simple.`]],
		s: `I ____ to Paris in 2019. (go) | went | have gone, have been, go | Fui a París en 2019. | In 2019 es un momento terminado: pasado simple.
We ____ a great movie last night. (see) | saw | have seen, see, seen | Anoche vimos una película genial. | Last night es terminado: pasado simple.
She ____ in Boston five years ago. (live) | lived | has lived, lives, live | Vivió en Boston hace cinco años. | Hace cinco años: pasado simple.
He ____ his keys yesterday. (lose) | lost | has lost, loses, lose | Ayer perdió las llaves. | Yesterday: pasado simple.
When ____ you arrive? | did | have, do, are | ¿Cuándo llegaste? | When pide pasado simple con did.
What time ____ the concert start last night? | did | has, does, do | ¿A qué hora empezó el concierto anoche? | Last night: did + verbo base.
They ____ married in June. (get) | got | have gotten, get, getting | Se casaron en junio. | June es un momento pasado concreto: got.
I ____ a letter from my aunt last week. (get) | got | have gotten, get, getting | La semana pasada recibí una carta de mi tía. | Last week: pasado simple.
Shakespeare ____ many plays. (write) | wrote | has written, write, written | Shakespeare escribió muchas obras. | Una persona muerta, época terminada: pasado simple.
Last summer we ____ in a small hotel by the sea. (stay) | stayed | have stayed, stay, staying | El verano pasado nos alojamos en un hotelito junto al mar. | Last summer: pasado simple.
When I was a child, we ____ a dog. (have) | had | have had, has, having | Cuando era niño teníamos un perro. | When I was a child: pasado simple.
He ____ a cup of tea ten minutes ago. (make) | made | has made, make, makes | Hizo una taza de té hace diez minutos. | Ago: pasado simple.
We ____ in this house since 2015. (live) | have lived | lived, live, are living | Vivimos en esta casa desde 2015. | Since: presente perfecto.
She ____ here for ten years, and she still loves it. (work) | has worked | worked, works, is working | Trabaja aquí desde hace diez años y todavía le encanta. | For + todavía cierto: presente perfecto.
____ you ever tried Thai food? | Have | Did, Do, Were | ¿Has probado alguna vez comida tailandesa? | Ever + tried: have + participio.
I ____ never seen snow. | have | did, was, am | Nunca he visto nieve. | Never + seen: have.
She has ____ been to Mexico. (not once in her life) | never | ever, yet, just | Nunca ha estado en México. | Never = nunca, entre has y el participio.
They ____ already eaten. | have | did, were, are | Ya han comido. | Already + eaten: have.
We ____ lived here for years. (we still live here) | have | did, were, are | Llevamos años viviendo aquí. | For years y todavía: have + participio.
How long ____ you lived here? | have | did, do, are | ¿Cuánto tiempo llevas viviendo aquí? | How long + hasta hoy: have.
I ____ known her since 2012. | have | did, was, am | La conozco desde 2012. | Since: presente perfecto.`
	}),

	fill('en_a2_1_for_since', "For y since", {
		covers: ['en21.for-since'],
		hook: `«Vivo aquí desde hace tres años» no es «I live here since»: en inglés se dice I have lived here for three years.`,
		intro: `Para decir desde cuándo algo es verdad, el español usa el presente: «vivo aquí desde 2020», «vivo aquí desde hace tres años». El inglés usa el presente perfecto: I have lived here since 2020, I have lived here for three years. Y escoge entre dos palabras: since + el punto donde empezó (since 2020, since Monday, since I was a child) y for + cuánto tiempo (for three years, for a long time). Para preguntar: How long have you lived here? Es una de las trampas más claras del español al inglés: si lo dominas, suenas natural enseguida.`,
		tips: [
			rule(`for + cuánto, since + desde cuándo`, `For + una duración: for three years, for two weeks, for a long time. Since + un punto de partida: since 2020, since Monday, since June, since I was a child. Para la misma situación puedes usar los dos: since 2020 = for six years (según el año).`, [[`I have lived here for three years.`, `Vivo aquí desde hace tres años.`, `for three years`], [`I have lived here since 2020.`, `Vivo aquí desde 2020.`, `since 2020`]], [`Trabaja aquí desde 2018:`, `She has worked here since 2018.`, `She has worked here for 2018. / She works here since 2018.`, `Un año como punto de partida: since.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.6, to: 0, label: `for three years / since 2020`, de: `I have lived here.` }] } }),
			rule(`Presente perfecto, no presente`, `El español dice «vivo aquí desde 2020» (presente). El inglés dice I have lived here since 2020 (presente perfecto). «I live here since 2020» es el error más común del hispanohablante. Se usa con verbos de estado: live, work, know, be, have.`, [[`We have known each other for ten years.`, `Nos conocemos desde hace diez años.`, `have known`], [`He has been sick since Monday.`, `Está enfermo desde el lunes.`, `has been`]], [`«Conozco a Ana desde 2015»:`, `I have known Ana since 2015.`, `I know Ana since 2015. / I knew Ana since 2015.`, `Hasta hoy: presente perfecto.`], { trap: `«I live here since 2020» no existe: se dice I have lived here since 2020.` }),
			rule(`How long…?`, `Para preguntar cuánto tiempo, How long + have / has + sujeto + participio: How long have you lived here? La respuesta: For + duración o Since + punto de partida.`, [[`How long have you lived here? – For two years.`, `¿Cuánto tiempo llevas viviendo aquí? – Dos años.`, `How long have you lived here`], [`How long has she worked here? – Since May.`, `¿Desde cuándo trabaja aquí? – Desde mayo.`, `How long has she worked`]], [`¿Cuánto tiempo llevas aquí?`, `How long have you been here?`, `How long are you here? / How many time are you here?`, `How long + have you been.`], { visual: pairs(`pregunta`, `respuesta`, [[`How long have you lived here?`, `For two years.`], [`How long have you lived here?`, `Since 2024.`], [`How long has she worked there?`, `For a long time.`], [`How long has she worked there?`, `Since May.`]], `Dos formas de responder.`) }),
			rule(`for sin presente perfecto: ya terminó`, `For también va con el pasado simple cuando la situación ya terminó: I lived in Texas for two years (pero ya no vivo allí). Con since, siempre perfecto, porque llega hasta hoy. Compara: I lived there for two years (acabó) y I've lived here for two years (sigue).`, [[`I lived in Texas for two years.`, `Viví dos años en Texas.`, `lived,for two years`], [`I've lived here for two years.`, `Llevo dos años viviendo aquí.`, `I've lived`]], [`Trabajó allí cinco años, y ya no trabaja allí:`, `He worked there for five years.`, `He has worked there for five years. / He works there for five years.`, `Si ya terminó, pasado simple.`])
		],
		remember: [`for + cuánto tiempo; since + desde cuándo.`, `Presente perfecto: I have lived here since 2020. Nunca «I live… since».`, `How long have you…?`],
		vocab: `for = durante, desde hace
since = desde
how long = cuánto tiempo
a long time = mucho tiempo
a while = un rato
since then = desde entonces
a child = niño
sick = enfermo
married = casado
friends = amigos`,
		table: { caption: `for o since`, columns: [`for (cuánto)`, `since (desde cuándo)`], rows: [[`for three years`, `since 2020`], [`for two weeks`, `since Monday`], [`for a long time`, `since I was a child`], [`for ten minutes`, `since eight o'clock`]] },
		context: [`How long have you lived here? – For two years. I moved here in 2024. – Have you had this job for long? – Since last spring. I have known my boss since then.`, `¿Cuánto tiempo llevas viviendo aquí? – Dos años. Me mudé aquí en 2024. – ¿Hace mucho que tienes este trabajo? – Desde la primavera pasada. Conozco a mi jefe desde entonces.`],
		mistakes: [[`I live here since 2020.`, `I have lived here since 2020.`, `Hasta hoy: presente perfecto, no presente.`], [`I have lived here since three years.`, `I have lived here for three years.`, `Con una duración se usa for.`]],
		s: `I have lived here ____ three years. | for | since, ago, in | Vivo aquí desde hace tres años. | Three years es una duración: for.
She has worked here ____ 2018. | since | for, ago, in | Trabaja aquí desde 2018. | 2018 es un punto de partida: since.
We have known each other ____ ten years. | for | since, ago, last | Nos conocemos desde hace diez años. | Ten years es una duración: for.
He has been sick ____ Monday. | since | for, ago, on | Está enfermo desde el lunes. | Monday es un punto de partida: since.
They have been married ____ June. | since | for, ago, in | Están casados desde junio. | June es un punto de partida: since.
I haven't seen her ____ a long time. | for | since, ago, last | Hace mucho que no la veo. | A long time es una duración: for.
I haven't seen him ____ last Christmas. | since | for, ago, at | No lo veo desde la Navidad pasada. | Last Christmas es un punto de partida: since.
How long ____ you lived here? | have | did, do, are | ¿Cuánto tiempo llevas viviendo aquí? | How long + have + participio.
How ____ have you known him? | long | much, many, old | ¿Desde hace cuánto lo conoces? | La pregunta de duración es How long.
She ____ in Texas since she was a child. (live) | has lived | lived, lives, is living | Vive en Texas desde que era niña. | Desde ahora: presente perfecto.
I ____ here since 2020. (live) | have lived | live, lived, am living | Vivo aquí desde 2020. | Since + presente perfecto.
He has been a teacher ____ twenty years. | for | since, ago, last | Es profesor desde hace veinte años. | Twenty years es una duración: for.
Where's my phone? I haven't had it ____ this morning. | since | for, ago, last | ¿Dónde está mi teléfono? No lo tengo desde esta mañana. | This morning es un punto de partida: since.
We have been friends ____ we were children. | since | for, ago, last | Somos amigos desde que éramos niños. | Una cláusula como punto de partida: since.
They have had the same car ____ ten years. | for | since, ago, in | Tienen el mismo carro desde hace diez años. | Ten years es una duración: for.
They bought the car ten years ____. | ago | for, since, last | Compraron el carro hace diez años. | Pasado terminado: ago.
She has been in the US ____ two weeks. | for | since, ago, in | Lleva dos semanas en EE. UU. | Two weeks es una duración: for.
I've been here ____ eight o'clock. | since | for, ago, at | Estoy aquí desde las ocho. | Eight o'clock es un punto de partida: since.
He worked in the bank ____ five years, and then he left. | for | since, ago, last | Trabajó cinco años en el banco y luego se fue. | Una duración ya terminada: for.
We ____ here since 2010. (be) | have been | were, are, was | Estamos aquí desde 2010. | Since + presente perfecto.
Ana ____ her phone for two years, and she still likes it. (have) | has had | had, has, have | Ana tiene su teléfono desde hace dos años y todavía le gusta. | Sigue siendo cierto: presente perfecto.
I've studied English ____ I was twelve. | since | for, ago, last | Estudio inglés desde los doce años. | Una cláusula como punto de partida: since.`
	}),

	read('en_a2_1_read_parks', 'Carol and the national parks', {
		covers: ['en21.perfect-1', 'en21.perfect-2', 'en21.perfect-vs-past', 'en21.for-since', 'en21.past-regular'],
		hook: `Una maestra jubilada de Ohio que ha recorrido más de cuarenta parques nacionales en una furgoneta azul, y los récords reales que ha visto.`,
		intro: `Carol es un personaje inventado, pero los lugares y los récords que visita son todos reales: el primer parque nacional del mundo, el sitio donde se midió la temperatura más alta de la Tierra y la cueva más larga que se conoce. El texto está casi todo en presente perfecto: ha visitado, ha dormido, ha visto, no ha ido todavía. Fíjate en los cuándo: cuando la fecha está dicha (ten years ago, in 1913) el verbo cambia a pasado simple. Lee una vez entera y después responde.`,
		tips: [
			rule(`Experiencias: has / have + participio`, `Cuando el texto dice qué ha hecho alguien en su vida, usa has / have + participio: she has visited, she has seen, she has slept. No dice cuándo, porque lo importante es la experiencia, no la fecha.`, [[`She has visited forty-one parks.`, `Ha visitado cuarenta y un parques.`, `has visited`], [`She has never been to Alaska.`, `Nunca ha estado en Alaska.`, `has never been`]], [`«She has seen geysers» dice…`, `una experiencia`, `una fecha / un plan`, `El presente perfecto cuenta experiencias sin fecha.`]),
			rule(`Con fecha, pasado simple`, `Mira los cambios de tiempo: she has driven fifty thousand miles (perfecto) pero Her trips started ten years ago (pasado, con ago). In 1913 the temperature reached 134°F (pasado, con año). La palabra de tiempo decide.`, [[`Her trips started ten years ago.`, `Sus viajes empezaron hace diez años.`, `started,ago`], [`In 1913 the temperature reached 134°F.`, `En 1913 la temperatura llegó a 134 °F.`, `In 1913`]], [`«In 1913» pide…`, `pasado simple`, `presente perfecto / presente simple`, `Un año terminado: pasado simple.`], { visual: pairs(`sin fecha`, `con fecha`, [[`She has visited 41 parks.`, `She started ten years ago.`], [`She has slept in a van.`, `The temperature reached 134°F in 1913.`], [`She hasn't been to Alaska.`, `She retired in 2015.`]], `Perfecto a la izquierda; pasado simple a la derecha.`) }),
			rule(`Unidades: miles, feet, °F`, `El texto da las medidas a la manera estadounidense: miles (1 milla ≈ 1,6 km), feet (1 pie ≈ 30 cm) y °F. Si no las conoces, lee el número y las palabras de al lado: more than 20,000 feet high es una montaña muy alta.`, [[`It is more than 20,000 feet high.`, `Tiene más de 20 000 pies de altura.`, `20,000 feet`], [`The cave has 400 miles of passages.`, `La cueva tiene 400 millas de pasadizos.`, `400 miles`]], [`Un «mile» es…`, `una milla (≈ 1,6 km)`, `un metro / un kilo`, `Mile = milla.`], { visual: pairs(`unidad`, `aproximadamente`, [[`1 mile`, `1,6 kilómetros`], [`1 foot`, `30 centímetros`], [`134°F`, `57 °C`], [`20,000 feet`, `6 100 metros`]], `Cuatro equivalencias útiles.`) })
		],
		vocab: `a national park = parque nacional
a goal = objetivo
a van = furgoneta
a tent = tienda de campaña
a cabin = cabaña
a geyser = géiser
a cave = cueva
a passage = pasadizo
a mile = milla
a foot (feet) = pie (pies)
retired = jubilado
the highest = el más alto`,
		remember: [`Experiencia sin fecha: has / have + participio.`, `Con fecha (ago, in 1913): pasado simple.`],
		exam: EXAM_READ,
		passageTitle: 'Forty-one parks',
		text: `Carol Evans is sixty-three years old. She is a retired teacher from Ohio, and she has a big goal: to see as many national parks as possible. There are more than sixty in the United States, and she has already visited forty-one of them.

Her trips started ten years ago, when she retired. Since then she has driven more than fifty thousand miles in her old blue van. She has slept in tents, in cabins and in the van, and she has met hundreds of friendly strangers.

She has seen some amazing things. At Yellowstone, the first national park in the world, she has watched geysers shoot hot water into the air. She has walked in Death Valley, in California. In 1913, the temperature there reached 134°F, the hottest air temperature ever recorded on Earth. Carol visited in October, so she was lucky. She has also been inside Mammoth Cave, in Kentucky. It is the longest known cave in the world, with more than four hundred miles of passages. Carol walked only two miles, but she says that was enough.

But Carol has never been to Alaska. Denali is there, the highest mountain in North America: it is more than 20,000 feet high. She hasn't bought her tickets yet, but she is going to go next summer. "I have never been so happy," she says.`,
		tr: `Carol Evans tiene sesenta y tres años. Es una maestra jubilada de Ohio y tiene un gran objetivo: ver tantos parques nacionales como pueda. En Estados Unidos hay más de sesenta, y ella ya ha visitado cuarenta y uno.

Sus viajes empezaron hace diez años, cuando se jubiló. Desde entonces ha recorrido más de cincuenta mil millas en su vieja furgoneta azul. Ha dormido en tiendas, en cabañas y en la furgoneta, y ha conocido a cientos de desconocidos amables.

Ha visto cosas asombrosas. En Yellowstone, el primer parque nacional del mundo, ha visto géiseres que lanzan agua caliente al aire. Ha caminado por el Valle de la Muerte, en California. En 1913, la temperatura allí llegó a 134 °F, la temperatura del aire más alta registrada en la Tierra. Carol fue en octubre, así que tuvo suerte. También ha estado dentro de Mammoth Cave, en Kentucky. Es la cueva más larga que se conoce en el mundo, con más de cuatrocientas millas de pasadizos. Carol caminó solo dos millas, pero dice que fue suficiente.

Pero Carol nunca ha estado en Alaska. Allí está Denali, la montaña más alta de América del Norte: tiene más de 20 000 pies de altura. Todavía no ha comprado los boletos, pero va a ir el próximo verano. «Nunca he sido tan feliz», dice.`,
		q: `What was Carol's job? | *teacher | nurse | pilot || «She is a retired teacher from Ohio.» || ¿Cuál era el trabajo de Carol?
Where is Carol from? | Texas | Alaska | *Ohio || «A retired teacher from Ohio.» || ¿De dónde es Carol?
How many national parks has she visited? | *forty-one | sixty | fourteen || «She has already visited forty-one of them.» || ¿Cuántos parques nacionales ha visitado?
When did her trips start? | last year | *ten years ago | in 1872 || «Her trips started ten years ago.» || ¿Cuándo empezaron sus viajes?
What does she drive? | a motorcycle | *an old blue van | a bus || «In her old blue van.» || ¿Qué conduce?
Where has she slept? | *in tents, cabins and the van | only in hotels | only at home || «She has slept in tents, in cabins and in the van.» || ¿Dónde ha dormido?
Which park is the first national park in the world? | Death Valley | Mammoth Cave | *Yellowstone || «At Yellowstone, the first national park in the world.» || ¿Qué parque es el primer parque nacional del mundo?
What has she watched at Yellowstone? | whales | volcanoes | *geysers || «She has watched geysers shoot hot water into the air.» || ¿Qué ha visto en Yellowstone?
What happened in Death Valley in 1913? | *The temperature reached 134°F. | It snowed. | A cave opened. || «In 1913, the temperature there reached 134°F.» || ¿Qué pasó en el Valle de la Muerte en 1913?
What is Mammoth Cave? | the highest mountain | *the longest known cave in the world | a desert || «It is the longest known cave in the world.» || ¿Qué es Mammoth Cave?
Where is Mammoth Cave? | in Ohio | *in Kentucky | in California || «Mammoth Cave, in Kentucky.» || ¿Dónde está Mammoth Cave?
Has Carol been to Alaska? | Yes, she has. | Yes, twice. | *No, she hasn't. || «Carol has never been to Alaska.» || ¿Ha estado Carol en Alaska?
What is Denali? | *the highest mountain in North America | a cave | a desert || «Denali [...] the highest mountain in North America.» || ¿Qué es Denali?
“Goal” means… | viaje | camión | *objetivo || «She has a big goal.» || «Goal» significa…`
	}),

	listen('en_a2_1_listen_interview', 'A job interview', {
		covers: ['en21.perfect-1', 'en21.perfect-2', 'en21.perfect-vs-past', 'en21.for-since', 'en21.past-negative-questions'],
		hook: `Una entrevista de trabajo en un hotel: «Have you ever…?» y cada respuesta lleva su propia experiencia.`,
		intro: `Omar quiere trabajar en la recepción de un hotel de Estados Unidos y habla con la gerente, la señora Grant. Es una entrevista inventada, pero real en su forma: la entrevistadora pregunta Have you ever…? y Omar responde con sus experiencias y, cuando da detalles, pasa al pasado simple (I worked in Houston for two years). Oirás presente perfecto con for y since, y una pequeña historia con un huésped enojado. Escucha una vez entera y apunta los números y los lugares; con las preguntas, vuelve sobre cada detalle.`,
		tips: [
			rule(`La entrevista: pregunta, experiencia, detalle`, `Una entrevista sigue el mismo patrón: Have you ever worked…? (experiencia, presente perfecto), Yes, I have (respuesta corta) y I worked in Houston for two years (detalle, pasado simple). Reconoce cada paso y atrapa el dato que sigue.`, [[`Have you ever worked in a hotel? – Yes, I have.`, `¿Ha trabajado alguna vez en un hotel? – Sí.`, `Have you ever worked,I have`], [`I worked in Houston for two years.`, `Trabajé dos años en Houston.`, `worked,for two years`]], [`«Yes, I have» responde a…`, `Have you ever…?`, `Did you…? / Are you…?`, `La respuesta corta repite el auxiliar de la pregunta: have.`], { visual: { kind: `moves`, caption: `El patrón de cada respuesta.`, moves: [{ label: `Pregunta`, de: [`Have you ever worked in a hotel?`] }, { label: `Respuesta corta`, de: [`Yes, I have.`] }, { label: `Detalle`, de: [`I worked in Houston for two years.`] }] } }),
			rule(`for y since con números`, `Omar da duraciones con for (for two years, for ten minutes, for a year) y puntos de partida con since (since January). Anota el número y la palabra que lo acompaña: «two years» sin for no dice si es hace dos años o durante dos años.`, [[`I've worked nights since January.`, `Trabajo de noche desde enero.`, `since January`], [`I've studied French for a year.`, `He estudiado francés durante un año.`, `for a year`]], [`«Since January» dice…`, `desde cuándo`, `cuánto tiempo / hace cuánto`, `Since da el punto de partida.`]),
			rule(`Never y not yet`, `Omar usa las negativas para decir lo que todavía no ha hecho: I haven't practiced for a long time; I haven't given notice yet (no he avisado todavía). Escucha el haven't y la palabra que sigue.`, [[`I haven't given notice yet.`, `Todavía no he avisado.`, `haven't given`], [`I haven't practiced for a long time.`, `Hace mucho que no practico.`, `haven't practiced`]], [`«I haven't given notice yet» significa…`, `todavía no he avisado`, `ya avisé / nunca avisé`, `Not yet = todavía no.`])
		],
		vocab: `an interview = entrevista
a front desk = recepción
a guest = huésped
a shift = turno
a gas station = gasolinera
a passport = pasaporte
a booking system = sistema de reservas
to give notice = avisar (de que dejas un trabajo)
calm = tranquilo
angry = enojado
once = una vez`,
		remember: [`Have you ever…? Yes, I have. + detalle en pasado simple.`, `for + cuánto; since + desde cuándo; not yet = todavía no.`],
		exam: EXAM_LISTEN,
		speakers: { 'Ms. Grant': 'female', Omar: 'male' },
		passageTitle: 'Have you ever worked in a hotel?',
		text: `Ms. Grant: Good morning, Omar. Please sit down. Thanks for coming.
Omar: Good morning, Ms. Grant. Thank you for seeing me.
Ms. Grant: So, you want to work at our front desk. Have you ever worked in a hotel?
Omar: Yes, I have. I worked at a small hotel in Houston for two years. Then I moved here last spring.
Ms. Grant: I see. Have you ever worked at night?
Omar: Yes, many times. I've worked the night shift at a gas station since January. It's quiet, but I like it.
Ms. Grant: What languages do you speak?
Omar: Spanish and English. I've also studied French for a year, but I haven't practiced for a long time.
Ms. Grant: Great. Have you ever dealt with an angry guest?
Omar: Oh, yes! Once, a guest lost his passport, and he shouted at me for ten minutes. I stayed calm, I called the police station, and we found the passport in his coat.
Ms. Grant: Wonderful. Why did you leave the hotel in Houston?
Omar: My wife got a new job here, so we moved.
Ms. Grant: Have you worked with computers? We use a booking system.
Omar: Yes, I have. I've used three different booking systems.
Ms. Grant: Good. When can you start?
Omar: I haven't given notice yet at the gas station, but I can start in two weeks.
Ms. Grant: Perfect. Come back tomorrow at ten and meet the team. Welcome to the hotel!
Omar: Thank you so much!`,
		tr: `Sra. Grant: Buenos días, Omar. Por favor, siéntese. Gracias por venir.
Omar: Buenos días, señora Grant. Gracias por recibirme.
Sra. Grant: Entonces quiere trabajar en nuestra recepción. ¿Ha trabajado alguna vez en un hotel?
Omar: Sí. Trabajé dos años en un hotel pequeño en Houston. Luego me mudé aquí la primavera pasada.
Sra. Grant: Ya veo. ¿Ha trabajado alguna vez de noche?
Omar: Sí, muchas veces. Trabajo el turno de noche en una gasolinera desde enero. Es tranquilo, pero me gusta.
Sra. Grant: ¿Qué idiomas habla?
Omar: Español e inglés. También he estudiado francés durante un año, pero hace mucho que no practico.
Sra. Grant: Muy bien. ¿Ha tratado alguna vez con un huésped enojado?
Omar: ¡Claro! Una vez, un huésped perdió su pasaporte y me gritó durante diez minutos. Me mantuve tranquilo, llamé a la comisaría y encontramos el pasaporte en su abrigo.
Sra. Grant: Estupendo. ¿Por qué se fue del hotel de Houston?
Omar: A mi esposa le dieron un trabajo nuevo aquí, así que nos mudamos.
Sra. Grant: ¿Ha trabajado con computadoras? Usamos un sistema de reservas.
Omar: Sí. He usado tres sistemas de reservas distintos.
Sra. Grant: Bien. ¿Cuándo puede empezar?
Omar: Todavía no he avisado en la gasolinera, pero puedo empezar en dos semanas.
Sra. Grant: Perfecto. Vuelva mañana a las diez y conozca al equipo. ¡Bienvenido al hotel!
Omar: ¡Muchas gracias!`,
		q: `What job does Omar want? | a job at a gas station | *a hotel front desk job | a job as a teacher || «You want to work at our front desk.» || ¿Qué trabajo quiere Omar?
How long did he work at the hotel in Houston? | *two years | one year | five years || «I worked at a small hotel in Houston for two years.» || ¿Cuánto tiempo trabajó en el hotel de Houston?
When did he move here? | last winter | two years ago | *last spring || «Then I moved here last spring.» || ¿Cuándo se mudó aquí?
Where has he worked since January? | at a hotel | at a bank | *at a gas station || «I've worked the night shift at a gas station since January.» || ¿Dónde trabaja desde enero?
Has Omar worked at night? | *Yes, he has. | No, he hasn't. | Nobody knows. || «Yes, many times.» || ¿Ha trabajado Omar de noche?
Which languages does he speak? | English and French | *Spanish and English | German and English || «Spanish and English.» || ¿Qué idiomas habla?
How long has he studied French? | for five years | *for a year | for ten minutes || «I've also studied French for a year.» || ¿Cuánto tiempo ha estudiado francés?
Has he practiced French recently? | Yes, every day. | Yes, last week. | *No, not for a long time. || «I haven't practiced for a long time.» || ¿Ha practicado francés últimamente?
What did the angry guest lose? | *his passport | his wallet | his suitcase || «A guest lost his passport.» || ¿Qué perdió el huésped enojado?
How long did the guest shout? | an hour | two days | *ten minutes || «He shouted at me for ten minutes.» || ¿Cuánto tiempo gritó el huésped?
Where did they find the passport? | in the car | *in his coat | in the lobby || «We found the passport in his coat.» || ¿Dónde encontraron el pasaporte?
Why did Omar leave Houston? | *His wife got a new job here. | He lost his job. | He didn't like the hotel. || «My wife got a new job here, so we moved.» || ¿Por qué se fue Omar de Houston?
How many booking systems has he used? | one | two | *three || «I've used three different booking systems.» || ¿Cuántos sistemas de reservas ha usado?
When can Omar start? | *in two weeks | tomorrow | next year || «I can start in two weeks.» || ¿Cuándo puede empezar Omar?
“Shift” means… | cambio de ropa | *turno de trabajo | viaje || «The night shift at a gas station.» || «Shift» significa…`
	}),

	fill('en_a2_1_two_objects', "Dos objetos: give it to me", {
		covers: ['en21.two-objects'],
		hook: `«Dame el libro» se puede decir de dos maneras en inglés, pero «give me it» no es una: se dice give it to me.`,
		intro: `Verbos como give, send, show, tell, bring y buy llevan dos complementos: lo que se da y a quién. El inglés tiene dos órdenes. Primero la persona: She gave me a gift (me, sin to). O primero la cosa, con to: She gave a gift to me. Si la cosa es un pronombre (it, them), solo funciona el segundo: She gave it to me, nunca «gave me it». Con explain y say, to es obligatorio: explain it to me, no «explain me». Y con buy, make y cook se usa for: He made dinner for us.`,
		tips: [
			rule(`Dos órdenes: persona primero o cosa primero`, `Persona + cosa, sin to: She gave me a gift. Cosa + to + persona: She gave a gift to me. El significado es el mismo. Con give, send, show, tell, bring, pass, offer funcionan los dos.`, [[`She gave me a gift.`, `Me dio un regalo.`, `gave me a gift`], [`She gave a gift to me.`, `Me dio un regalo.`, `gave a gift to me`]], [`Mándale la foto:`, `Send her the photo.`, `Send to her the photo. / Send she the photo.`, `Persona primero, sin to y con pronombre de objeto: her.`], { visual: { kind: `blocks`, caption: `Dos órdenes para lo mismo.`, rows: [{ parts: [{ text: `gave`, role: `stem` }, { text: ` me` }, { text: ` a gift` }], result: `gave me a gift`, en: `me dio un regalo` }, { parts: [{ text: `gave`, role: `stem` }, { text: ` a gift` }, { text: ` to`, role: `suffix` }, { text: ` me` }], result: `gave a gift to me`, en: `dio un regalo a mí` }] } }),
			rule(`Pronombre: give it to me`, `Si la cosa es un pronombre (it, them), va primero y con to: Give it to me. Send them to her. Nunca «give me it». Si la cosa es un nombre, ambos órdenes valen: Give me the book.`, [[`Give it to me.`, `Dámelo.`, `Give it to me`], [`I sent them to her.`, `Se los mandé a ella.`, `sent them to her`]], [`Dame las llaves → «Dámelas»:`, `Give them to me.`, `Give me them. / Give to me them.`, `Con pronombre de cosa: cosa + to + persona.`], { trap: `«Give me it» no se dice: con it o them, siempre give it to me.` }),
			rule(`explain, say, describe: siempre to`, `En español «explícame» no lleva preposición. En inglés explain, say, describe, suggest y repeat llevan to delante de la persona: explain it to me, say hello to her. No existe «explain me» ni «say me».`, [[`Can you explain it to me?`, `¿Me lo puedes explicar?`, `explain it to me`], [`She said hello to everybody.`, `Saludó a todos.`, `said hello to`]], [`«Explícame la regla»:`, `Explain the rule to me.`, `Explain me the rule. / Explain to me.`, `Explain lleva to delante de la persona.`], { visual: pairs(`español`, `English`, [[`explícame la regla`, `explain the rule to me`], [`dime hola`, `say hello to me`], [`descríbeme la casa`, `describe the house to me`], [`dime la verdad`, `tell me the truth`]], `Explain, say y describe llevan to; tell no.`) }),
			rule(`to o for`, `Con give, send, show, tell: to. Con buy, make, cook, get, find: for. He bought a gift for her. She made dinner for us. Si quitas la preposición, la persona va primero: He bought her a gift.`, [[`He bought a gift for her.`, `Le compró un regalo.`, `bought a gift for her`], [`She made dinner for us.`, `Nos hizo la cena.`, `made dinner for us`]], [`Compré un regalo para mi madre:`, `I bought a gift for my mother.`, `I bought a gift to my mother. / I bought to my mother a gift.`, `Con buy se usa for.`], { visual: pairs(`con to`, `con for`, [[`give`, `buy`], [`send`, `make`], [`show`, `cook`], [`tell, say, explain`, `get, find`]], `Verbos de dar y verbos de hacer para alguien.`) })
		],
		remember: [`gave me a gift = gave a gift to me.`, `Con pronombre: give it to me (no «give me it»).`, `explain / say / describe + to; buy / make / cook + for.`],
		vocab: `a gift = regalo
a postcard = postal
a photo = foto
a map = mapa
a rule = regla
the truth = la verdad
to bring = traer
to pass = pasar (un objeto)
to show = mostrar
to describe = describir
to offer = ofrecer`,
		table: { caption: `Dos órdenes`, columns: [`persona primero`, `cosa primero`], rows: [[`give me the book`, `give the book to me`], [`send her a message`, `send a message to her`], [`buy him a coffee`, `buy a coffee for him`], [`—`, `give it to me (pronombre)`]] },
		context: [`Can you show me the map? – Sure. I'll give it to you. – Can you also explain the route to me? – Of course. And I'll send you the photos tomorrow.`, `¿Me puedes enseñar el mapa? – Claro. Te lo doy. – ¿Y también me explicas la ruta? – Claro. Y mañana te mando las fotos.`],
		mistakes: [[`Give me it, please.`, `Give it to me, please.`, `Con pronombre, give it to me.`], [`Can you explain me the rule?`, `Can you explain the rule to me?`, `Explain lleva to.`]],
		s: `She gave ____ a present. | me | I, to me, my | Me dio un regalo. | Persona primero, sin to: me.
Can you send ____ the photos? | her | she, to she, hers | ¿Puedes mandarle las fotos? | Persona primero: her, sin to.
He showed ____ his new car. | us | we, to we, ours | Nos enseñó su carro nuevo. | Persona primero: us, sin to.
Please give the keys ____ me. | to | for, at, with | Por favor, dame las llaves. | Cosa primero, to + persona.
I sent the email ____ my boss. | to | for, at, with | Mandé el correo a mi jefe. | Con send, to + persona.
Can you give it ____ me? | to | for, at, of | ¿Me lo puedes dar? | Con pronombre, it to me.
Please explain the rule ____ me. | to | for, at, of | Por favor, explícame la regla. | Explain lleva to.
She told ____ a funny story. | me | I, to I, my | Me contó una historia graciosa. | Con tell, persona primero: me.
She said hello ____ everybody. | to | for, at, with | Saludó a todos. | Say hello lleva to.
I bought a gift ____ my sister. | for | to, at, of | Compré un regalo para mi hermana. | Con buy se usa for.
He made dinner ____ us. | for | to, at, of | Nos hizo la cena. | Con make se usa for.
She baked a big cake ____ me. | for | to, at, of | Me hizo un pastel grande. | Con bake (hacer algo para alguien) se usa for.
She gave ____ to him. (the keys) | them | they, their, it | Se las dio a él. | Las llaves = them; pronombre + to.
I sent ____ to her. (the letter) | it | them, they, him | Se la mandé a ella. | La carta = it; pronombre + to.
Can you show ____ to me? (the photos) | them | it, they, their | ¿Me las puedes enseñar? | Las fotos = them; pronombre + to.
He wrote a long email ____ his friends. | to | for, at, of | Escribió un correo largo a sus amigos. | Con write, to + persona.
Can you buy ____ a coffee? | me | I, to me, for I | ¿Me compras un café? | Persona primero, sin preposición: me.
They sent ____ a postcard from Rome. | us | we, to us, our | Nos mandaron una postal desde Roma. | Persona primero: us.
She gave a book to ____. | him | he, his, hers | Le dio un libro a él. | Después de to, un pronombre de objeto: him.
Please pass ____ the salt. | me | I, to me, my | Por favor, pásame la sal. | Persona primero, sin to: me.
Please bring ____ some water. | me | I, to me, my | Por favor, tráeme agua. | Persona primero, sin to: me.`
	}),

	fill('en_a2_1_movement', "Preposiciones de movimiento", {
		covers: ['en21.movement'],
		hook: `En español el verbo ya dice la dirección («entró», «cruzó»). En inglés el verbo dice cómo, y la preposición, adónde: ran across, walked into.`,
		intro: `Las preposiciones de movimiento dicen hacia dónde va algo: into (entrar en), out of (salir de), across (cruzar), through (atravesar), along (a lo largo de), up (subir), down (bajar), past (pasar de largo) y toward (hacia). En español el verbo suele llevar el movimiento: «cruzó corriendo la calle». En inglés el verbo dice la manera y la preposición, la dirección: He ran across the street. Por eso estas palabras son imprescindibles para contar una historia o dar una indicación. Se aprenden con una imagen en la cabeza: una flecha.`,
		tips: [
			rule(`into y out of: entrar y salir`, `Into es entrar en un lugar cerrado; out of es salir de él. She walked into the house. He took his keys out of his pocket. «En» se dice in para estar (I'm in the house) e into para entrar (I go into the house).`, [[`She walked into the room.`, `Entró en la habitación.`, `into`], [`He took the keys out of his bag.`, `Sacó las llaves de la bolsa.`, `out of`]], [`Salió de la casa:`, `He walked out of the house.`, `He walked out the house to. / He walked outside house.`, `Salir de = out of.`], { visual: pairs(`quieto (lugar)`, `movimiento`, [[`in the house`, `into the house`], [`outside`, `out of the house`], [`at the door`, `through the door`]], `Lugar a la izquierda; movimiento a la derecha.`) }),
			rule(`across, through, along`, `Across: de un lado a otro de una superficie (across the street, across the bridge). Through: por dentro de algo con límites (through a tunnel, through a forest, through a window). Along: a lo largo de una línea (along the river, along the beach).`, [[`We walked across the bridge.`, `Cruzamos el puente.`, `across`], [`The train goes through a tunnel.`, `El tren pasa por un túnel.`, `through`], [`They walked along the river.`, `Caminaron junto al río.`, `along`]], [`El tren pasa por dentro de un túnel:`, `through`, `across / along`, `Por dentro de algo cerrado: through.`], { visual: pairs(`preposición`, `se imagina como`, [[`across`, `de un lado al otro`], [`through`, `por dentro, como un túnel`], [`along`, `siguiendo una línea`]], `Una imagen para cada una.`) }),
			rule(`up, down, past, toward`, `Up es subir y down bajar: up the stairs, down the hill. Past es pasar por delante sin parar: The bus drove past my house. Toward es en dirección a algo (sin llegar todavía): The dog ran toward me. En inglés británico también towards.`, [[`He climbed up the stairs.`, `Subió las escaleras.`, `up`], [`The bus drove past my house.`, `El autobús pasó por delante de mi casa.`, `past`]], [`El perro corría en mi dirección:`, `toward me`, `past me / out of me`, `Toward = hacia, en dirección a.`], { visual: pairs(`preposición`, `significa`, [[`up`, `hacia arriba`], [`down`, `hacia abajo`], [`past`, `pasando de largo`], [`toward`, `en dirección a`]], `Cuatro direcciones.`) }),
			rule(`El verbo dice cómo, la preposición adónde`, `En español el verbo ya lleva el movimiento: «cruzó corriendo». En inglés usas un verbo de manera (ran, walked, jumped, drove) más una preposición de dirección: He ran across the street. La preposición nunca puede faltar: «He crossed running» no se dice.`, [[`She ran across the street.`, `Cruzó la calle corriendo.`, `ran across`], [`They walked down the hill.`, `Bajaron la colina caminando.`, `walked down`]], [`«Subió corriendo las escaleras»:`, `He ran up the stairs.`, `He up ran the stairs. / He ran the stairs up to.`, `Verbo de manera + preposición + lugar.`])
		],
		remember: [`into = entrar; out of = salir; across = cruzar; through = atravesar; along = a lo largo de.`, `up = subir; down = bajar; past = de largo; toward = hacia.`],
		vocab: `the stairs = las escaleras
a tunnel = túnel
a bridge = puente
a hill = colina
a river = río
a forest = bosque
a pocket = bolsillo
a shell = concha
to climb = trepar, subir
to jump = saltar
to roll = rodar
to run = correr`,
		table: { caption: `Movimiento`, columns: [`Preposición`, `Ejemplo`, `Español`], rows: [[`into / out of`, `into the house / out of the car`, `entrar / salir`], [`across / through / along`, `across the street / through a tunnel / along the river`, `cruzar / atravesar / a lo largo`], [`up / down`, `up the stairs / down the hill`, `subir / bajar`], [`past / toward`, `past the bank / toward me`, `de largo / hacia`]] },
		context: [`I got out of the car and walked along the river. I walked across a small bridge, through a park, and up a hill. At the top, I looked down at the whole city.`, `Salí del carro y caminé junto al río. Crucé un pequeño puente, atravesé un parque y subí una colina. Arriba, miré toda la ciudad desde lo alto.`],
		mistakes: [[`He entered in the house.`, `He went into the house.`, `Entrar en = go into; no «enter in».`], [`He took the keys of his pocket.`, `He took the keys out of his pocket.`, `Sacar de dentro es out of, no solo of.`]],
		s: `It was cold outside, so she walked ____ the house. | into | out of, along, past | Hacía frío fuera, así que entró en la casa. | Entrar en un lugar: into.
He took his keys ____ his pocket. (from inside) | out of | into, across, along | Sacó las llaves del bolsillo. | Salir de dentro: out of.
We walked ____ the street to the other side. | across | along, through, past | Cruzamos la calle hasta el otro lado. | De un lado al otro: across.
The train goes ____ a long tunnel. | through | across, along, toward | El tren pasa por un túnel largo. | Por dentro de un túnel: through.
We walked ____ the river for an hour. | along | across, into, through | Caminamos junto al río durante una hora. | Siguiendo el río: along.
He climbed ____ the stairs to the second floor. | up | down, past, into | Subió las escaleras hasta el segundo piso. | Hacia el segundo piso: up.
The ball rolled ____ the hill. It stopped at the bottom. | down | up, into, toward | La pelota rodó colina abajo. Se detuvo abajo. | Hacia el fondo: down.
We drove ____ the post office without stopping. | past | into, out of, up | Pasamos de largo por correos sin parar. | Pasar sin parar: past.
The bird flew ____ me, so I moved away. | toward | past, along, out of | El pájaro volaba hacia mí, así que me aparté. | En mi dirección: toward.
The light came ____ the window and woke me up. | through | along, past, across | La luz entró por la ventana y me despertó. | Por una ventana: through.
Let's walk ____ the beach and look at the shells. | along | through, up, into | Caminemos por la playa y miremos las conchas. | A lo largo de la playa: along.
He jumped ____ the cold water and started to swim. | into | out of, past, along | Saltó al agua fría y empezó a nadar. | Entrar en el agua: into.
She got ____ the car and drove away. | into | out of, along, toward | Se subió al carro y se fue. | Entrar en un carro: into.
The cat jumped ____ the box. (from inside to outside) | out of | into, along, up | El gato saltó fuera de la caja. | De dentro a fuera: out of.
Walk ____ this street until you see the bank. | along / down | into, out of, past | Camina por esta calle hasta ver el banco. | Siguiendo una calle: along o down.
Go ____ the stairs to the basement. | down | up, past, across | Baja las escaleras hasta el sótano. | Hacia el sótano: down.
The bus drove ____ my house, but it didn't stop. | past | into, out of, up | El autobús pasó por delante de mi casa, pero no paró. | Sin parar: past.
The dog was running ____ me. It was happy to see me. | toward | out of, past, along | El perro corría hacia mí. Estaba contento de verme. | Hacia mí: toward.
It started raining, so we ran ____ the building. | into | out of, along, past | Empezó a llover, así que corrimos al interior del edificio. | Para resguardarse: into.
He took the milk ____ the refrigerator. (from inside) | out of | into, across, along | Sacó la leche del refrigerador. | De dentro a fuera: out of.`
	}),

	hunt('en_a2_1_hunt_bathroom', "El baño", 'quest_a2_1_suchbild_badezimmer', spots(`a washing machine = lavadora
a bathtub = bañera
a window = ventana
a shower curtain = cortina de ducha
a curtain rod = barra de la cortina @ curtain rail
a robe = bata de baño @ bathrobe
a hook = gancho
a shower head = cabezal de la ducha
a faucet = grifo @ tap
a sponge = esponja
a rubber duck = patito de goma
a bath mat = alfombrilla de baño
a bathroom scale = báscula de baño
a mirror = espejo
a sink = lavabo @ washbasin
a shelf = estante
a toothbrush = cepillo de dientes
some toothpaste = pasta de dientes
some soap = jabón
some shampoo = champú
a hair dryer = secador de pelo @ hairdryer
some perfume = perfume
a hairbrush = cepillo para el pelo
a comb = peine
a lamp = lámpara
a stool = taburete
a radio = radio
a toilet = inodoro
some toilet paper = papel higiénico
a toilet brush = escobilla del baño
some laundry detergent = detergente para la ropa @ washing powder
a razor = maquinilla de afeitar`), {
		covers: ['en21.vocabulary', 'en21.movement', 'en21.past-regular'],
		hook: `Un baño con treinta y dos objetos: toca cada uno cuando lo nombre la pregunta, y aprende a decir si es a, an o some.`,
		intro: `Un baño lleno de cosas, y tú tienes que tocar la que se nombra. Cada acierto deja una marca. Al avanzar la ronda, el juego esconde el artículo y tú eliges a, an o some. Aquí hay palabras que en Estados Unidos no son las que suelen enseñar: faucet (grifo), sink (lavabo), robe (bata) y laundry detergent (detergente). Y hay cosas que no se cuentan: some soap, some toothpaste, some toilet paper. Tocar la pared vacía no cuesta nada; tocar otro objeto te dice qué has tocado.`,
		tips: [
			rule(`a, an o some`, `Las cosas que se cuentan llevan a o an: a mirror, an apartment. Las que no se cuentan (el jabón, el champú, la pasta de dientes, el papel higiénico) llevan some: some soap, some shampoo, some toothpaste.`, [[`a mirror, a comb, a razor`, `un espejo, un peine, una maquinilla`, `a mirror,a comb`], [`some soap, some toothpaste`, `jabón, pasta de dientes`, `some soap,some toothpaste`]], [`____ toothpaste`, `some`, `a / an`, `Toothpaste no se cuenta: some.`]),
			rule(`Palabras americanas del baño`, `En inglés americano: faucet (en inglés británico: tap), sink (washbasin), robe (bathrobe se usa también), trash can, bathroom scale, laundry detergent (washing powder). Usa las americanas en EE. UU.`, [[`Turn off the faucet, please.`, `Cierra el grifo, por favor.`, `faucet`], [`The robe is on the hook.`, `La bata está en el gancho.`, `robe`]], [`En EE. UU., el grifo es…`, `a faucet`, `a sink / a mirror`, `Faucet es grifo; sink es el lavabo.`], { visual: pairs(`inglés británico`, `inglés americano`, [[`tap`, `faucet`], [`washbasin`, `sink`], [`washing powder`, `laundry detergent`], [`curtain rail`, `curtain rod`]], `Cuatro palabras que cambian.`) }),
			rule(`Dónde está cada cosa`, `Cuando encuentres un objeto, descríbelo: The toothbrush is next to the sink. The rubber duck is on the bathtub. The towel was on the hook, but now it is on the floor. Usa lo que ya sabes: in, on, next to, under.`, [[`The soap is next to the sink.`, `El jabón está junto al lavabo.`, `next to the sink`], [`The duck is in the bathtub.`, `El patito está en la bañera.`, `in the bathtub`]], [`El espejo está ____ el lavabo. (encima)`, `above`, `under / in`, `Above es encima, sin tocar.`])
		],
		remember: [`a / an para lo que se cuenta; some para jabón, champú, pasta de dientes.`, `faucet, sink, robe: palabras americanas.`]
	}),

	hunt('en_a2_1_hunt_train_station', "La estación de tren", 'quest_a2_1_suchbild_bahnhof', spots(`a train = tren
a track = vía
a signal = señal del tren @ railway signal
a shelter = marquesina @ waiting shelter
a phone booth = cabina telefónica @ telephone box
a ticket machine = máquina de boletos
a piano = piano
some stairs = escaleras @ stairs
a handrail = pasamanos
a locker = casillero @ luggage locker
an elevator = ascensor @ lift
a bench = banco
a palm tree = palmera @ palm
a lamppost = farola @ lamp post
a station clock = reloj de la estación
a loudspeaker = altavoz
a camera = cámara
a fire extinguisher = extintor
a mailbox = buzón @ letter box
a bicycle = bicicleta
a stroller = cochecito de bebé @ pram
a piano stool = taburete de piano
a suitcase = maleta
an umbrella = paraguas
a dog = perro
a package = paquete @ parcel
a newspaper = periódico
a bottle = botella
a book = libro
a purse = bolso @ handbag
a pigeon = paloma
some ice cream = helado @ ice cream`), {
		covers: ['en21.vocabulary', 'en21.movement', 'en21.past-regular'],
		hook: `Una estación de tren con piano, palmeras y una paloma: encuentra treinta y dos cosas, y aprende las palabras que usan en Estados Unidos.`,
		intro: `Una estación de tren llena de vida: viajeros, maletas, un piano y hasta una paloma. La pregunta nombra un objeto y tú lo tocas en el dibujo. Cada acierto deja una marca. Cuidado con las palabras: en inglés americano un ascensor es an elevator (en inglés británico: lift), un buzón es a mailbox, un cochecito de bebé es a stroller y un paquete es a package. Muchas de estas cosas se describen con las preposiciones de movimiento que acabas de aprender: el tren pasa por la estación, la gente baja y sube las escaleras.`,
		tips: [
			rule(`Palabras americanas de la estación`, `En EE. UU.: elevator (lift), mailbox (letter box), stroller (pram), package (parcel), purse (handbag), phone booth (telephone box), locker. Usa las americanas en tus textos.`, [[`Take the elevator to the platform.`, `Toma el ascensor hasta el andén.`, `elevator`], [`She put her package in the mailbox.`, `Puso su paquete en el buzón.`, `package,mailbox`]], [`En EE. UU., «ascensor» es…`, `an elevator`, `a lift / a stairs`, `En inglés americano: elevator.`], { visual: pairs(`inglés británico`, `inglés americano`, [[`lift`, `elevator`], [`letter box`, `mailbox`], [`pram`, `stroller`], [`parcel`, `package`], [`handbag`, `purse`]], `Cinco palabras de la estación.`) }),
			rule(`Estar, subir, pasar`, `Describe la escena con lo que ya sabes: The train is on the track. The man is walking up the stairs. The pigeon flew past the clock. The dog ran across the platform. Verbo de manera + preposición de movimiento.`, [[`The man walked up the stairs.`, `El hombre subió las escaleras.`, `walked up`], [`The dog ran across the platform.`, `El perro cruzó corriendo el andén.`, `ran across`]], [`La paloma voló ____ el reloj. (sin parar)`, `past`, `into / along`, `Past es pasar de largo.`]),
			rule(`some stairs, some ice cream`, `Stairs es plural (some stairs) y ice cream no se cuenta (some ice cream). Una escalera se puede decir a staircase o a flight of stairs. Para un helado concreto, a cone: an ice cream cone.`, [[`some stairs`, `unas escaleras`, `some stairs`], [`some ice cream`, `helado`, `some ice cream`]], [`____ stairs`, `some`, `a / an`, `Stairs es plural: some stairs.`])
		],
		remember: [`elevator, mailbox, stroller, package, purse: palabras americanas.`, `some stairs, some ice cream.`]
	}),

	read('en_a2_1_read_route66', 'The Mother Road', {
		covers: ['en21.movement', 'en21.past-regular', 'en21.irregular-1', 'en21.irregular-2', 'en21.ordinals-dates'],
		hook: `Un abuelo y su nieta cruzan Estados Unidos por la carretera más famosa del país, de un lago al océano, con una promesa de hace sesenta años.`,
		intro: `La Ruta 66 existió de verdad: una carretera de unas dos mil cuatrocientas millas que unía Chicago con el océano Pacífico y que muchos llaman «la carretera madre». Hoy todavía se puede conducir casi toda. El texto cuenta, con personajes inventados, un viaje por ella, y es el lugar perfecto para ver las preposiciones de movimiento en su ambiente: out of, across, through, along, past, up, down. Todo está en pasado. Lee primero para seguir el camino y después responde.`,
		tips: [
			rule(`Sigue el mapa con las preposiciones`, `Cada preposición te mueve por el mapa: out of Chicago (sales), across the river (cruzas), through the towns (atraviesas), along the road (sigues), past the desert (pasas), up the mountains (subes), down to the ocean (bajas). Dibuja el viaje.`, [[`They drove out of Chicago and across a river.`, `Salieron de Chicago y cruzaron un río.`, `out of,across`], [`They drove down to the ocean.`, `Bajaron hasta el océano.`, `down to`]], [`«Down to the ocean» significa…`, `hacia abajo hasta el océano`, `a lo largo del océano / por el océano`, `Down = hacia abajo; to marca el destino.`], { visual: { kind: `moves`, caption: `El viaje, paso a paso.`, moves: [{ label: `Salida`, de: [`out of Chicago`] }, { label: `Centro`, de: [`across the Mississippi River`, `through small towns`, `along a straight road`] }, { label: `Montañas y desierto`, de: [`up into the mountains`, `past the Painted Desert`, `across the Mojave Desert`] }, { label: `Llegada`, de: [`down to the Pacific Ocean`] }] } }),
			rule(`Cifras y fechas de la historia`, `El texto da un año (1926, 1985, 1965), una distancia (2,400 miles), un número de estados (eight) y una duración (two weeks). Cada cifra responde a una pregunta: when, how far, how many, how long. Subraya cada una.`, [[`Route 66 opened in 1926.`, `La Ruta 66 se abrió en 1926.`, `1926`], [`It passed through eight states.`, `Pasaba por ocho estados.`, `eight states`]], [`«How long?» pide…`, `una duración`, `un lugar / un año`, `How long = cuánto tiempo.`]),
			rule(`El giro final`, `La historia termina con una frase que da sentido a todo el viaje. Fíjate en el último párrafo: el abuelo dice algo del pasado (In 1965, I drove…) y de hoy (Today I finally finished it). Lo que parecía un paseo era una promesa.`, [[`In 1965, I drove the first part.`, `En 1965 recorrí la primera parte.`, `In 1965`], [`Today I finally finished it.`, `Hoy por fin lo terminé.`, `finally finished`]], [`«Finally» significa…`, `por fin`, `nunca / a veces`, `Finally = por fin, al final.`])
		],
		vocab: `a highway = autopista, carretera
a mile = milla
a state = estado
a river = río
a diner = restaurante de carretera
a gas station = gasolinera
a barn = granero
a desert = desierto
a pier = muelle
a sign = letrero
a trail = camino
finally = por fin`,
		remember: [`Dibuja el viaje: out of, across, through, along, past, up, down.`, `Cifras: when, how far, how many, how long.`],
		exam: EXAM_READ,
		passageTitle: 'The Mother Road',
		text: `Route 66 opened in 1926, and it was one of the first highways in the United States. It started in Chicago, Illinois, and it ended in Santa Monica, California, about 2,400 miles away. It passed through eight states, and people called it the "Mother Road". In 1985 it stopped being an official US highway, but today you can still drive most of it.

Last summer, Lena and her grandfather drove the whole road in two weeks. They drove out of Chicago on a cloudy morning and later crossed the Mississippi River. In Missouri they drove through small towns with old gas stations and old diners. In Oklahoma they drove along a long straight road, past fields and old barns. In New Mexico the road went up into the mountains. In Arizona they drove past the Painted Desert, where the hills look red, orange and purple. Then they drove across the hot Mojave Desert, and on the last day they went down to the Pacific Ocean.

At the end of the road, they walked along the pier at Santa Monica and stood under a sign: "End of the Trail". Lena's grandfather smiled. "In 1965, I drove the first part of this road with your grandmother," he said. "We stopped in Oklahoma, and we never finished. Today I finally finished it."`,
		tr: `La Ruta 66 se abrió en 1926 y fue una de las primeras carreteras de Estados Unidos. Empezaba en Chicago, Illinois, y terminaba en Santa Mónica, California, a unas 2400 millas de distancia. Pasaba por ocho estados y la gente la llamaba la «carretera madre». En 1985 dejó de ser una carretera oficial de Estados Unidos, pero hoy todavía se puede conducir casi toda.

El verano pasado, Lena y su abuelo recorrieron toda la carretera en dos semanas. Salieron de Chicago una mañana nublada y más tarde cruzaron el río Misisipi. En Misuri atravesaron pueblos pequeños con gasolineras viejas y restaurantes de carretera antiguos. En Oklahoma condujeron por una carretera larga y recta, pasando campos y graneros viejos. En Nuevo México la carretera subió a las montañas. En Arizona pasaron junto al Desierto Pintado, donde las colinas se ven rojas, naranjas y moradas. Luego cruzaron el caluroso desierto de Mojave, y el último día bajaron hasta el océano Pacífico.

Al final de la carretera caminaron por el muelle de Santa Mónica y se pararon bajo un letrero: «End of the Trail». El abuelo de Lena sonrió. «En 1965 recorrí la primera parte de esta carretera con tu abuela», dijo. «Nos detuvimos en Oklahoma y nunca la terminamos. Hoy por fin la terminé.»`,
		q: `When did Route 66 open? | *in 1926 | in 1985 | in 1776 || «Route 66 opened in 1926.» || ¿Cuándo se abrió la Ruta 66?
Where did Route 66 start? | in Santa Monica | *in Chicago | in New York || «It started in Chicago, Illinois.» || ¿Dónde empezaba la Ruta 66?
How long was the road? | about 24 miles | *about 2,400 miles | about 240 miles || «About 2,400 miles away.» || ¿Cuánto medía la carretera?
How many states did it pass through? | three | fifty | *eight || «It passed through eight states.» || ¿Por cuántos estados pasaba?
What did people call it? | *the Mother Road | the Long Road | the Big Highway || «People called it the "Mother Road".» || ¿Cómo la llamaba la gente?
What happened in 1985? | It opened. | It got new signs. | *It stopped being an official US highway. || «In 1985 it stopped being an official US highway.» || ¿Qué pasó en 1985?
Who drove the road last summer? | two friends | *Lena and her grandfather | a family of five || «Lena and her grandfather drove the whole road.» || ¿Quién recorrió la carretera el verano pasado?
How long did the trip take? | *two weeks | two days | two years || «In two weeks.» || ¿Cuánto duró el viaje?
Which river did they cross? | the Colorado | the Hudson | *the Mississippi || «They crossed the Mississippi River.» || ¿Qué río cruzaron?
What did they drive through in Missouri? | *small towns | mountains | the ocean || «They drove through small towns.» || ¿Por dónde pasaron en Misuri?
Where did they drive along a long straight road? | in Arizona | *in Oklahoma | in California || «In Oklahoma they drove along a long straight road.» || ¿Dónde recorrieron una carretera larga y recta?
What colors are the hills of the Painted Desert? | blue and green | *red, orange and purple | only white || «The hills look red, orange and purple.» || ¿De qué colores se ven las colinas del Desierto Pintado?
What did the sign at the pier say? | *End of the Trail | Route 66 | Welcome home || «A sign: "End of the Trail".» || ¿Qué decía el letrero del muelle?
Where did the grandfather stop in 1965? | in Arizona | in Chicago | *in Oklahoma || «We stopped in Oklahoma, and we never finished.» || ¿Dónde se detuvo el abuelo en 1965?
“Finally” means… | nunca | a veces | *por fin || «Today I finally finished it.» || «Finally» significa…`
	}),

	fill('en_a2_1_adverbs', "Adverbios: quickly, carefully, well, fast, hard", {
		covers: ['en21.adverbs'],
		hook: `Un conductor cuidadoso y conduce con cuidado: el adjetivo describe a la persona, el adverbio, la acción. Y good tiene un adverbio propio: well.`,
		intro: `Los adverbios de modo cuentan cómo se hace algo: quickly, carefully, well. Se forman casi siempre añadiendo -ly al adjetivo, igual que el español añade -mente (rápido → rápidamente). Los adjetivos describen a una persona o cosa (a careful driver), los adverbios describen un verbo (she drives carefully). Hay irregulares importantes: good → well, y fast, hard, late y early no cambian. Ojo: hardly no es «duramente» sino «apenas», y lately es «últimamente». Con verbos como be, look, feel, smell, taste va el adjetivo: The soup smells good.`,
		tips: [
			rule(`Adjetivo con sustantivo, adverbio con verbo`, `Adjetivo: describe un sustantivo (a careful driver, a slow train). Adverbio: describe un verbo (she drives carefully, it moves slowly). Si preguntas «¿cómo?», es adverbio: How does she drive? Carefully.`, [[`She is a careful driver.`, `Es una conductora cuidadosa.`, `careful`], [`She drives carefully.`, `Conduce con cuidado.`, `carefully`]], [`Es una cantante buena. → ____`, `She is a good singer.`, `She is a well singer. / She is a goodly singer.`, `Con un sustantivo va un adjetivo: good.`], { visual: pairs(`adjetivo`, `adverbio`, [[`quick`, `quickly`], [`careful`, `carefully`], [`slow`, `slowly`], [`quiet`, `quietly`], [`beautiful`, `beautifully`]], `Se añade -ly.`) }),
			rule(`Ortografía: -ly, -ily, -ally`, `Normal: + -ly (slow → slowly). Acaba en y: -ily (easy → easily, happy → happily). Acaba en -le: -ly (gentle → gently). Acaba en -ic: -ically (basic → basically). El inglés americano escribe igual que el británico.`, [[`She answered easily.`, `Respondió con facilidad.`, `easily`], [`The children played happily.`, `Los niños jugaron contentos.`, `happily`]], [`Adverbio de happy:`, `happily`, `happyly / happy`, `Consonante + y: la y cambia a i y se añade -ly.`], { visual: pairs(`adjetivo`, `adverbio`, [[`easy`, `easily`], [`happy`, `happily`], [`gentle`, `gently`], [`terrible`, `terribly`]], `Cambios de ortografía.`) }),
			rule(`Irregulares: well, fast, hard, late, early`, `Good → well (adverbio de good): He speaks English well. Fast, hard, late y early son iguales como adjetivo y como adverbio: a fast train / it runs fast; a hard worker / works hard. Hardly = apenas; lately = últimamente.`, [[`He speaks English well.`, `Habla bien inglés.`, `well`], [`They work hard and arrive early.`, `Trabajan duro y llegan temprano.`, `hard,early`]], [`Corre rápido:`, `He runs fast.`, `He runs fastly. / He runs quick.`, `Fast es adjetivo y adverbio, sin -ly.`], { trap: `«Fastly» no existe. Y hardly no es «duramente»: significa «apenas».` }),
			rule(`be, look, smell, taste: adjetivo`, `Después de be, look, feel, smell, taste, sound y seem va un adjetivo, no un adverbio: The soup smells good. She looks happy. Es una descripción de la cosa, no de una acción.`, [[`The soup smells good.`, `La sopa huele bien.`, `smells good`], [`She looks happy today.`, `Hoy se ve contenta.`, `looks happy`]], [`La sopa huele bien:`, `The soup smells good.`, `The soup smells well. / The soup smells goodly.`, `Smell + adjetivo: good.`])
		],
		remember: [`Adjetivo: sustantivo (a careful driver). Adverbio: verbo (drives carefully).`, `easy → easily; good → well; fast, hard, late, early no cambian.`, `smell, look, taste + adjetivo.`],
		vocab: `quickly = rápidamente
carefully = con cuidado
slowly = despacio
quietly = en silencio
happily = contento
easily = con facilidad
hardly = apenas
lately = últimamente
early = temprano
late = tarde
a driver = conductor
a singer = cantante`,
		table: { caption: `Adjetivo y adverbio`, columns: [`adjetivo`, `adverbio`], rows: [[`quick`, `quickly`], [`easy`, `easily`], [`good`, `well`], [`fast`, `fast`], [`hard`, `hard`], [`late`, `late`]] },
		context: [`My boss is a careful driver: she drives slowly and carefully. Last night we arrived late, but the soup smelled good, and everybody ate happily.`, `Mi jefa es una conductora cuidadosa: conduce despacio y con cuidado. Anoche llegamos tarde, pero la sopa olía bien y todos comieron contentos.`],
		mistakes: [[`He speaks English good.`, `He speaks English well.`, `El adverbio de good es well.`], [`She drives very careful.`, `She drives very carefully.`, `Con el verbo drives va un adverbio: carefully.`]],
		s: `She is a ____ driver. | careful | carefully, care, carelessly | Es una conductora cuidadosa. | Describe un sustantivo: adjetivo.
She drives ____. | carefully | careful, care, carefulness | Conduce con cuidado. | Describe el verbo: adverbio.
He speaks English ____. | well | good, goodly, goodest | Habla bien inglés. | El adverbio de good es well.
He is a ____ speaker. | good | well, goodly, best | Es un buen orador. | Delante de un sustantivo: adjetivo.
The train is ____. | fast | fastly, fastily, fasted | El tren es rápido. | Fast no cambia como adjetivo.
He runs ____. | fast | fastly, fastily, fasten | Corre rápido. | Fast no cambia como adverbio.
They work ____ every day. | hard | hardly, hardy, harden | Trabajan duro todos los días. | Hard no cambia como adverbio.
I'm so tired that I can ____ walk. | hardly | hard, hardy, harden | Estoy tan cansado que apenas puedo caminar. | Hardly = apenas.
The baby is sleeping ____. | quietly | quiet, quietness, quietest | El bebé duerme sin hacer ruido. | Describe el verbo: quietly.
The soup smells ____. | good | well, goodly, goods | La sopa huele bien. | Smell + adjetivo: good.
She looks ____ today. | happy | happily, happiness, happing | Hoy se ve contenta. | Look + adjetivo: happy.
He opened the box ____. | slowly | slow, slowness, slowest | Abrió la caja despacio. | Describe el verbo: slowly.
She answered the question ____. | easily | easy, ease, easiness | Respondió la pregunta con facilidad. | Consonante + y: easily.
It was an ____ question. | easy | easily, ease, easyly | Era una pregunta fácil. | Delante de un sustantivo: adjetivo.
The children played ____ in the garden. | happily | happy, happiness, happyly | Los niños jugaron contentos en el jardín. | Consonante + y: happily.
Drive ____, please. The road is wet. | carefully | careful, care, carefulness | Conduce con cuidado, por favor. La carretera está mojada. | Describe el verbo: carefully.
He arrived ____ for the meeting. (not on time) | late | lately, latly, lated | Llegó tarde a la reunión. | Late no cambia; lately es «últimamente».
She got up ____ and made breakfast. (before six) | early | earlily, earl, earlies | Se levantó temprano y preparó el desayuno. | Early no cambia como adverbio.
She sings ____. | beautifully | beautiful, beauty, beautifuly | Canta maravillosamente. | Describe el verbo: beautifully.
He's a ____ cook. | terrible | terribly, terribleness, terror | Es un cocinero terrible. | Delante de un sustantivo: adjetivo.
She speaks ____ to the baby. (softly and calmly) | gently | gentle, gentleness, gentlely | Le habla al bebé con suavidad. | -le final: gently.`
	}),

	fill('en_a2_1_superlatives', "Superlativos: the biggest, the most expensive", {
		covers: ['en21.superlatives'],
		hook: `«El más alto del mundo» no es «of the world»: en inglés se dice in the world. Y lo mejor es the best.`,
		intro: `El superlativo dice cuál es el mayor de todos: the tallest, the most famous, the best. Se forma como el comparativo que ya conoces, pero con the delante: los adjetivos cortos llevan -est (tall → the tallest) y los largos llevan the most (the most expensive). Hay tres irregulares: good → the best, bad → the worst, y far → the farthest. Y una trampa del español: «el más grande del mundo» es the biggest in the world, con in delante de un lugar y of delante de un grupo (the tallest of the three).`,
		tips: [
			rule(`Adjetivos cortos: the + -est`, `Una sílaba: the + -est (tall → the tallest, old → the oldest). Acaba en e: the + -st (large → the largest). Vocal + consonante: se duplica (big → the biggest, hot → the hottest). Acaba en y: the + -iest (happy → the happiest).`, [[`She is the tallest student.`, `Es la estudiante más alta.`, `the tallest`], [`It was the happiest day of my life.`, `Fue el día más feliz de mi vida.`, `the happiest`]], [`Superlativo de big:`, `the biggest`, `the bigest / the most big`, `Big duplica la g: the biggest.`], { visual: pairs(`adjetivo`, `superlativo`, [[`tall`, `the tallest`], [`large`, `the largest`], [`big`, `the biggest`], [`happy`, `the happiest`], [`hot`, `the hottest`]], `Cuatro ortografías.`) }),
			rule(`Adjetivos largos: the most`, `Dos sílabas o más (sin y): the most + adjetivo. the most expensive, the most famous, the most beautiful, the most interesting. Nunca «the expensivest».`, [[`This is the most expensive hotel in town.`, `Es el hotel más caro de la ciudad.`, `the most expensive`], [`She is the most famous singer in the country.`, `Es la cantante más famosa del país.`, `the most famous`]], [`El libro más interesante:`, `the most interesting book`, `the interestingest book / the more interesting book`, `Adjetivo largo: the most + adjetivo.`]),
			rule(`Irregulares: the best, the worst`, `Good → better → the best. Bad → worse → the worst. Far → farther → the farthest. Después del superlativo se puede añadir ever + presente perfecto: the best movie I have ever seen.`, [[`That was the best movie I have ever seen.`, `Fue la mejor película que he visto.`, `the best`], [`This is the worst coffee in town.`, `Es el peor café de la ciudad.`, `the worst`]], [`Superlativo de bad:`, `the worst`, `the baddest / the most bad`, `Bad es irregular: the worst.`], { visual: pairs(`adjetivo`, `superlativo`, [[`good`, `the best`], [`bad`, `the worst`], [`far`, `the farthest`]], `Tres irregulares.`) }),
			rule(`in the world, of the three: in y of`, `En español: «el más alto del mundo», «de los tres». En inglés: in + lugar (in the world, in the city, in the class) y of + grupo (of the three brothers, of all my friends). También one of the + superlativo plural: one of the biggest cities.`, [[`It is the biggest country in the world.`, `Es el país más grande del mundo.`, `in the world`], [`He is the tallest of the three brothers.`, `Es el más alto de los tres hermanos.`, `of the three`]], [`El más grande del mundo:`, `the biggest in the world`, `the biggest of the world / the biggest on the world`, `Un lugar va con in: in the world.`], { trap: `«The biggest of the world» es un calco del español: se dice in the world.` })
		],
		remember: [`Corto: the + -est (the tallest, the biggest, the happiest).`, `Largo: the most + adjetivo (the most expensive).`, `the best, the worst; in the world / of the three.`],
		vocab: `the world = el mundo
a country = país
an ocean = océano
a river = río
a mountain = montaña
a state = estado
a student = estudiante
a singer = cantante
a player = jugador
a team = equipo
a trip = viaje
a question = pregunta`,
		table: { caption: `Superlativos`, columns: [`adjetivo`, `comparativo`, `superlativo`], rows: [[`tall`, `taller`, `the tallest`], [`big`, `bigger`, `the biggest`], [`expensive`, `more expensive`, `the most expensive`], [`good`, `better`, `the best`], [`bad`, `worse`, `the worst`]] },
		context: [`Mount Everest is the highest mountain in the world. The Pacific is the largest ocean. And the best coffee in town? It's at the smallest cafe on Main Street, but it's also the most expensive!`, `El monte Everest es la montaña más alta del mundo. El Pacífico es el océano más grande. ¿Y el mejor café de la ciudad? Está en la cafetería más pequeña de Main Street, ¡pero también es el más caro!`],
		mistakes: [[`It's the biggest of the world.`, `It's the biggest in the world.`, `Con un lugar se usa in.`], [`This is the expensivest hotel.`, `This is the most expensive hotel.`, `Adjetivo largo: the most.`]],
		s: `Mount Everest is the ____ mountain in the world. (high) | highest | higher, most high, high | El Everest es la montaña más alta del mundo. | Corto: the + -est.
She is the ____ student in the class. (tall) | tallest | taller, most tall, tall | Es la estudiante más alta de la clase. | Corto: the tallest.
This is the ____ hotel in the city. (big) | biggest | bigest, bigger, most big | Es el hotel más grande de la ciudad. | Big duplica la g: biggest.
It was the ____ day of my life. (happy) | happiest | happyest, happier, most happy | Fue el día más feliz de mi vida. | Y final cambia a -iest.
That is the ____ restaurant in town. (expensive) | most expensive | expensivest, more expensive, most expensively | Es el restaurante más caro de la ciudad. | Adjetivo largo: the most.
She is the ____ singer in the country. (famous) | most famous | famousest, more famous, famouser | Es la cantante más famosa del país. | Adjetivo largo: the most.
This is the ____ movie I have ever seen. (good) | best | goodest, better, most good | Es la mejor película que he visto. | Good es irregular: the best.
It was the ____ trip of my life. (bad) | worst | baddest, worse, most bad | Fue el peor viaje de mi vida. | Bad es irregular: the worst.
Alaska is the biggest state ____ the United States. | in | of, from, on | Alaska es el estado más grande de Estados Unidos. | Un lugar lleva in.
He is the tallest ____ the three brothers. | of | in, on, at | Es el más alto de los tres hermanos. | Un grupo lleva of.
This is one of the ____ cities in the US. (old) | oldest | older, most old, oldiest | Es una de las ciudades más antiguas de EE. UU. | One of the + superlativo plural.
The Nile is one of the ____ rivers in the world. (long) | longest | longer, most long, longing | El Nilo es uno de los ríos más largos del mundo. | One of the + superlativo.
The Pacific is the ____ ocean in the world. (large) | largest | larger, most large, largeest | El Pacífico es el océano más grande del mundo. | Acaba en e: the + -st.
Russia is the biggest country ____ the world. | in | of, on, from | Rusia es el país más grande del mundo. | Con un lugar: in the world.
Is this the ____ road to the airport? (short) | shortest | shorter, most short, shortening | ¿Es este el camino más corto al aeropuerto? | Corto: the shortest.
That was the ____ question on the test. (easy) | easiest | easyest, easier, most easy | Esa fue la pregunta más fácil del examen. | Y final cambia a -iest.
He is the ____ person I know. (funny) | funniest | funnyest, funnier, funnily | Es la persona más graciosa que conozco. | Y final cambia a -iest.
She is the ____ driver of all my friends. (careful) | most careful | carefulest, more careful, carefully | Es la conductora más cuidadosa de todos mis amigos. | Adjetivo largo: the most.
It's the ____ book of the year. (interesting) | most interesting | interestingest, more interesting, interesting | Es el libro más interesante del año. | Adjetivo largo: the most.
July is the ____ month of the year in Texas. (hot) | hottest | hotest, hotter, most hot | Julio es el mes más caluroso del año en Texas. | Hot duplica la t: hottest.`
	}),

	read('en_a2_1_read_records', 'Records and extremes', {
		covers: ['en21.superlatives', 'en21.ordinals-dates', 'en21.time-past'],
		hook: `El estado más grande, el lago más profundo, el árbol más alto y el edificio con un número escondido: récords reales de Estados Unidos.`,
		intro: `Hay lugares y cosas de Estados Unidos que ganan algún premio: el estado más grande, el árbol más alto del mundo, el lago más profundo, la ciudad más antigua fundada por europeos. El texto reúne siete récords, todos reales, y los cuenta con superlativos: the biggest, the tallest, the deepest, the oldest, the most visited. Fíjate en in (the biggest state in the US) y en one of the. Lee una vez y busca el número de cada récord; después responde.`,
		tips: [
			rule(`Un récord, un superlativo, un número`, `Cada récord del texto sigue el mismo molde: the + superlativo + sustantivo + in + lugar, y un número que lo prueba (more than 370 feet, 1,776 feet, 1565). Si encuentras the biggest o the tallest, busca el número en la frase.`, [[`Alaska is the biggest state in the US.`, `Alaska es el estado más grande de EE. UU.`, `the biggest state`], [`It is more than 370 feet high.`, `Mide más de 370 pies de altura.`, `370 feet`]], [`«The tallest tree» habla de…`, `el árbol más alto`, `el árbol más viejo / el árbol más ancho`, `Tallest es el más alto.`], { visual: pairs(`récord`, `lugar`, [[`the biggest state`, `Alaska`], [`the deepest lake`, `Crater Lake, Oregon`], [`the tallest building`, `One World Trade Center, New York`], [`the oldest European city`, `St. Augustine, Florida`]], `Cuatro récords del texto.`) }),
			rule(`more than, almost, about`, `Los números de los récords vienen con palabras de cantidad: more than (más de), almost (casi), about (aproximadamente), twice as big as (el doble de grande que). No te dicen el número exacto: mira la palabra que lo acompaña.`, [[`The lake is almost 2,000 feet deep.`, `El lago tiene casi 2000 pies de profundidad.`, `almost`], [`Some trees are more than 4,800 years old.`, `Algunos árboles tienen más de 4800 años.`, `more than`]], [`«Almost» significa…`, `casi`, `más de / exactamente`, `Almost = casi, un poco menos.`]),
			rule(`Una fecha y una comparación`, `En el texto, las fechas sirven para comparar: St. Augustine began in 1565, fifty-five years before 1620, when the Pilgrims arrived. Resta las dos fechas para responder: 1620 − 1565 = 55. Los números te dan la respuesta.`, [[`It began in 1565.`, `Empezó en 1565.`, `1565`], [`The Pilgrims arrived in 1620.`, `Los peregrinos llegaron en 1620.`, `1620`]], [`1620 menos 1565 son…`, `55`, `15 / 100`, `1620 − 1565 = 55.`])
		],
		vocab: `a state = estado
a lake = lago
a tree = árbol
a building = edificio
deep = profundo
tall = alto
old = viejo, antiguo
a record = récord
twice = el doble
a pine = pino
a volume = volumen
the border = la frontera`,
		remember: [`the + superlativo + in + lugar, con un número que lo prueba.`, `more than = más de; almost = casi; about = aproximadamente.`],
		exam: EXAM_READ,
		passageTitle: 'The biggest, tallest and oldest',
		text: `Alaska is the biggest state in the United States. It is more than twice as big as Texas, the second biggest. Alaska also has the biggest national park, Wrangell–St. Elias, which is bigger than the whole country of Switzerland. But it is not the most visited park. That is the Great Smoky Mountains, on the border of North Carolina and Tennessee.

California is home to some of the oldest and tallest living things on Earth. The tallest known tree in the world is a redwood in northern California: it is more than 370 feet high. Some bristlecone pines in the mountains there are more than 4,800 years old. And the largest tree in the world, by volume, is a giant sequoia called General Sherman, in Sequoia National Park.

In Oregon, Crater Lake is the deepest lake in the United States. It is almost 2,000 feet deep, and its water is an incredible blue.

On the East Coast, St. Augustine, in Florida, is the oldest city in the continental United States that Europeans founded and where people still live today. It began in 1565, fifty-five years before the Pilgrims arrived in Massachusetts in 1620.

And in New York, One World Trade Center is the tallest building in the US: 1,776 feet high. The number is no accident. It is the year of the Declaration of Independence.`,
		tr: `Alaska es el estado más grande de Estados Unidos. Es más del doble de grande que Texas, el segundo más grande. Alaska también tiene el parque nacional más grande, Wrangell–St. Elias, que es más grande que todo el país de Suiza. Pero no es el parque más visitado. Ese es Great Smoky Mountains, en la frontera entre Carolina del Norte y Tennessee.

California alberga algunos de los seres vivos más antiguos y más altos de la Tierra. El árbol más alto que se conoce en el mundo es una secuoya roja del norte de California: mide más de 370 pies. Algunos pinos longevos de las montañas de allí tienen más de 4800 años. Y el árbol más grande del mundo, por volumen, es una secuoya gigante llamada General Sherman, en el Parque Nacional Sequoia.

En Oregón, el lago Crater es el lago más profundo de Estados Unidos. Tiene casi 2000 pies de profundidad y su agua es de un azul increíble.

En la costa este, St. Augustine, en Florida, es la ciudad más antigua del territorio continental de Estados Unidos que fundaron los europeos y donde todavía vive gente. Empezó en 1565, cincuenta y cinco años antes de que los peregrinos llegaran a Massachusetts en 1620.

Y en Nueva York, One World Trade Center es el edificio más alto de EE. UU.: 1776 pies de altura. El número no es casualidad. Es el año de la Declaración de Independencia.`,
		q: `Which is the biggest state in the US? | *Alaska | Texas | California || «Alaska is the biggest state in the United States.» || ¿Cuál es el estado más grande de EE. UU.?
Which state is the second biggest? | Alaska | Oregon | *Texas || «Texas, the second biggest.» || ¿Cuál es el segundo estado más grande?
Which park is the biggest national park? | the Great Smoky Mountains | *Wrangell–St. Elias | Sequoia || «Alaska also has the biggest national park, Wrangell–St. Elias.» || ¿Cuál es el parque nacional más grande?
Which is the most visited national park? | *the Great Smoky Mountains | Wrangell–St. Elias | Crater Lake || «The most visited park is the Great Smoky Mountains.» || ¿Cuál es el parque nacional más visitado?
What is the tallest known tree in the world? | a pine | an oak | *a redwood || «The tallest known tree in the world is a redwood.» || ¿Cuál es el árbol más alto que se conoce?
How high is it? | *more than 370 feet | about 37 feet | exactly 2,000 feet || «It is more than 370 feet high.» || ¿Qué altura tiene?
How old are some bristlecone pines? | 48 years | *more than 4,800 years | 480 years || «Some bristlecone pines [...] are more than 4,800 years old.» || ¿Qué edad tienen algunos pinos longevos?
What is General Sherman? | a lake | *the largest tree in the world, by volume | a city || «The largest tree in the world, by volume, is a giant sequoia called General Sherman.» || ¿Qué es General Sherman?
Which is the deepest lake in the US? | *Crater Lake | Lake Texas | the Atlantic || «Crater Lake is the deepest lake in the United States.» || ¿Cuál es el lago más profundo de EE. UU.?
How deep is it? | 20 feet | more than 20,000 feet | *almost 2,000 feet || «It is almost 2,000 feet deep.» || ¿Qué profundidad tiene?
Where is St. Augustine? | in Oregon | in Texas | *in Florida || «St. Augustine, in Florida.» || ¿Dónde está St. Augustine?
When did St. Augustine begin? | *in 1565 | in 1620 | in 1776 || «It began in 1565.» || ¿Cuándo empezó St. Augustine?
How tall is One World Trade Center? | 1,620 feet | *1,776 feet | 1,565 feet || «1,776 feet high.» || ¿Qué altura tiene One World Trade Center?
Why is the number 1,776 special? | It is a telephone number. | *It is the year of the Declaration of Independence. | It is the year the building began. || «It is the year of the Declaration of Independence.» || ¿Por qué es especial el número 1776?
“Deep” means… | alto | frío | *profundo || «The deepest lake.» || «Deep» significa…`
	}),

	fill('en_a2_1_used_to', "Used to: cómo eran las cosas antes", {
		covers: ['en21.used-to'],
		hook: `«Antes jugaba al fútbol todos los días» se dice I used to play soccer every day: un hábito del pasado que ya no existe.`,
		intro: `Used to cuenta lo que era normal antes y ya no lo es: I used to live in Texas (ya no vivo allí), she used to smoke (ya no fuma). Se forma con used to + el verbo simple, igual para todas las personas. En negativa y en pregunta, did lleva el pasado, así que la forma es use to: I didn't use to like coffee, Did you use to live here? Es lo que el español dice con el imperfecto («jugaba», «vivía») y con «antes». Pero con used to solo se cuentan hábitos y situaciones, nunca un hecho que ocurrió una vez.`,
		tips: [
			rule(`used to + verbo simple`, `Used to + verbo base: I used to play, she used to live, they used to have a dog. Habla de un hábito o una situación del pasado que ya no es cierta. No cambia con la persona: no hay «useds to».`, [[`I used to play soccer every day.`, `Antes jugaba al fútbol todos los días.`, `used to play`], [`She used to live in Texas.`, `Antes vivía en Texas.`, `used to live`]], [`Antes tenía el pelo largo:`, `I used to have long hair.`, `I use to have long hair. / I was used to have long hair.`, `En afirmativa: used to + verbo base.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.4, to: -0.8, label: `before`, de: `I used to play soccer.` }, { at: 0, label: `now`, de: `I play tennis.` }] } }),
			rule(`Negativo y pregunta: use to`, `Con did, la forma pasa a use to (sin d): I didn't use to like coffee. Did you use to live here? Where did you use to work? Se dice didn't use to, no «didn't used to», aunque se oiga.`, [[`I didn't use to like coffee.`, `Antes no me gustaba el café.`, `didn't use to`], [`Did you use to live here?`, `¿Vivías antes aquí?`, `Did you use to`]], [`¿Dónde vivías antes?`, `Where did you use to live?`, `Where did you used to live? / Where you used to live?`, `Con did, use to sin d.`], { trap: `«Didn't used to» se oye mucho, pero la forma correcta es didn't use to.` }),
			rule(`Un hábito, no un hecho único`, `Used to solo cuenta lo que ocurría muchas veces o durante un tiempo. Para un hecho único, o con una cifra de veces, se usa el pasado simple: Last summer I went to Spain (no «I used to go to Spain last summer»).`, [[`I used to walk to school.`, `Antes iba caminando a la escuela.`, `used to walk`], [`Last summer I went to Spain.`, `El verano pasado fui a España.`, `went`]], [`Una sola vez, en 2019:`, `In 2019 I bought a car.`, `In 2019 I used to buy a car. / In 2019 I use to buy a car.`, `Un hecho único: pasado simple.`], { visual: pairs(`hábito o situación`, `hecho único`, [[`I used to walk to school.`, `I walked to school yesterday.`], [`She used to live in Texas.`, `She moved to Ohio in 2020.`], [`We used to play cards every Sunday.`, `We played cards last Sunday.`]], `Used to = costumbre; pasado simple = una vez.`) }),
			rule(`Ojo: be used to es otra cosa`, `I used to live here (antes vivía) no es lo mismo que I am used to living here (estoy acostumbrado a vivir aquí). Used to + verbo base = pasado. Be used to + -ing = acostumbrado. Aquí solo se trabaja la primera.`, [[`I used to live in Texas.`, `Antes vivía en Texas.`, `used to live`], [`I am used to the cold.`, `Estoy acostumbrado al frío.`, `am used to`]], [`«Estoy acostumbrado al frío» es…`, `I am used to the cold.`, `I used to the cold. / I use to the cold.`, `Acostumbrado: be used to; no es el pasado habitual.`])
		],
		remember: [`used to + verbo base: hábito o estado del pasado que ya no existe.`, `didn't use to / Did you use to…? (sin d).`, `Hecho único: pasado simple.`],
		vocab: `used to = solía, antes
a habit = hábito
a long time ago = hace mucho
a movie theater = cine
a vegetable = verdura
a school = escuela
to smoke = fumar
to be afraid of = tener miedo de
cards = cartas, naipes
a story = historia
hair = pelo
harder = más difícil`,
		table: { caption: `used to`, columns: [`afirmativo`, `negativo`, `pregunta`], rows: [[`I used to play`, `I didn't use to play`, `Did you use to play?`], [`She used to live here`, `She didn't use to live here`, `Did she use to live here?`]] },
		context: [`I used to live in a small town, and I used to walk to school every day. I didn't use to like vegetables, but now I love them. Did you use to play any sports?`, `Antes vivía en un pueblo pequeño y caminaba a la escuela todos los días. Antes no me gustaban las verduras, pero ahora me encantan. ¿Hacías algún deporte antes?`],
		mistakes: [[`I use to play soccer.`, `I used to play soccer.`, `En afirmativa lleva d: used to.`], [`Did you used to live here?`, `Did you use to live here?`, `Con did, use to sin d.`]],
		s: `I ____ play soccer every day when I was a kid. | used to | use to, am used to, used for | Cuando era niño jugaba al fútbol todos los días. | Hábito del pasado: used to + verbo.
She ____ live in Texas, but now she lives in Ohio. | used to | use to, uses to, is used to | Antes vivía en Texas, pero ahora vive en Ohio. | Situación del pasado: used to.
We ____ go to the beach every summer. | used to | use to, were used to, are used to | Antes íbamos a la playa todos los veranos. | Hábito del pasado: used to.
He ____ smoke, but he stopped five years ago. | used to | use to, is used to, uses to | Antes fumaba, pero lo dejó hace cinco años. | Hábito que ya no existe: used to.
I didn't ____ like coffee, but now I love it. | use to | used to, using to, uses to | Antes no me gustaba el café, pero ahora me encanta. | Con didn't: use to sin d.
They didn't ____ have a car. | use to | used to, using to, be used to | Antes no tenían carro. | Con didn't: use to sin d.
Did you ____ live near the beach? | use to | used to, using to, be used to | ¿Vivías antes cerca de la playa? | Con did: use to sin d.
Where did you ____ live? | use to | used to, using to, be used to | ¿Dónde vivías antes? | Con did: use to sin d.
When I was young, we ____ have dinner at six every day. | used to | use to, were used, using to | Cuando era joven cenábamos a las seis todos los días. | Hábito del pasado: used to.
There ____ be a movie theater here, but it closed. | used to | use to, was used to, uses to | Antes había un cine aquí, pero cerró. | Situación pasada: used to.
My grandfather ____ tell us stories every night. | used to | use to, was used to, uses to | Mi abuelo nos contaba historias todas las noches. | Hábito del pasado: used to.
She ____ have long hair, but now it is short. | used to | use to, is used to, uses to | Antes tenía el pelo largo, pero ahora lo tiene corto. | Situación que ya no es cierta: used to.
I ____ walk to school, but now I take the bus. | used to | use to, am used to, was use to | Antes iba caminando a la escuela, pero ahora tomo el autobús. | Hábito del pasado: used to.
Last summer I ____ to Spain. (one trip) | went | used to go, use to go, was used to go | El verano pasado fui a España. | Un hecho único: pasado simple.
In 2019 we ____ a house. (one time) | bought | used to buy, use to buy, were used to buy | En 2019 compramos una casa. | Un hecho único: pasado simple.
I ____ be afraid of dogs, but now I'm not. | used to | use to, am used to, was used to | Antes tenía miedo de los perros, pero ahora no. | Estado del pasado: used to.
He didn't ____ eat vegetables, but now he does. | use to | used to, uses to, using to | Antes no comía verduras, pero ahora sí. | Con didn't: use to sin d.
We ____ play cards every Sunday when I was a child. | used to | use to, were used to, are used to | Jugábamos a las cartas todos los domingos cuando yo era niño. | Hábito del pasado: used to.
Did she ____ work at a bank? | use to | used to, uses to, using to | ¿Trabajaba antes en un banco? | Con did: use to sin d.
Yesterday I ____ a letter. (one time) | wrote | used to write, use to write, was used to write | Ayer escribí una carta. | Un hecho único: pasado simple.
Life ____ be harder, but now things are easier. | used to | use to, is used to, uses to | La vida antes era más difícil, pero ahora es más fácil. | Situación del pasado: used to.`
	}),

	listen('en_a2_1_listen_grandpa', 'When Grandpa was young', {
		covers: ['en21.used-to', 'en21.past-negative-questions', 'en21.past-regular'],
		hook: `Un abuelo cuenta a su nieta cómo era su pueblo: un cine, un teléfono en el pasillo y un perro que lo esperaba a la salida de la escuela.`,
		intro: `Mia le pregunta a su abuelo Walt cómo era la vida cuando él era joven. Es una conversación inventada, pero llena de lo que dice cualquier abuelo: «antes había…», «antes íbamos…», «no teníamos…». Oirás used to muchas veces, didn't use to, y preguntas con Did you use to…? Atiende a cada hábito: qué hacía Walt, cada cuánto y qué ya no existe. Escucha entera para seguir el tono y vuelve sobre los detalles con las preguntas: son más fáciles de lo que parece si oyes used to.`,
		tips: [
			rule(`Antes / ahora`, `Cada vez que oigas used to, hay un contraste invisible con el presente: antes era así, ahora no. Haz una lista mental de dos columnas: lo que Walt hacía antes y lo que hace ahora.`, [[`We used to go to the movies every Saturday.`, `Antes íbamos al cine todos los sábados.`, `used to go`], [`We didn't use to have cell phones.`, `Antes no teníamos celulares.`, `didn't use to have`]], [`«We didn't use to have cell phones» significa…`, `antes no teníamos celulares`, `ahora no tenemos celulares / nunca tuvimos celulares`, `Didn't use to + verbo: antes no pasaba.`], { visual: pairs(`antes (used to)`, `ahora`, [[`watched movies at a theater`, `streaming at home`], [`one telephone in the hall`, `a phone in every pocket`], [`walked to school`, `takes the bus`]], `Un contraste de cada pareja.`) }),
			rule(`there used to be`, `There used to be + sustantivo habla de algo que existía antes y ya no existe: There used to be a movie theater on Main Street (ya no hay). Es una forma natural de hablar de cómo cambió un lugar.`, [[`There used to be a movie theater here.`, `Antes había un cine aquí.`, `There used to be`], [`There used to be one phone in the hall.`, `Antes había un solo teléfono en el pasillo.`, `used to be`]], [`«There used to be a bakery» significa…`, `antes había una panadería`, `hay una panadería ahora / habrá una panadería`, `There used to be = antes había.`]),
			rule(`Números del recuerdo`, `Los recuerdos traen cifras: a ticket cost twenty-five cents, two miles to school, every Saturday. Apunta el número con su unidad (cents, miles) y con quién o qué va. Una moneda de veinticinco centavos es un quarter.`, [[`A ticket cost twenty-five cents.`, `Un boleto costaba veinticinco centavos.`, `twenty-five cents`], [`I walked two miles to school.`, `Caminaba dos millas a la escuela.`, `two miles`]], [`Veinticinco centavos es…`, `a quarter`, `a nickel / a dime`, `Una moneda de 25 centavos se llama quarter.`])
		],
		vocab: `a movie theater = cine
a cent = centavo
a ticket = boleto
the radio = la radio
bread = pan
to ring = sonar (el teléfono)
to grow up = crecer
a pilot = piloto
afraid = asustado
height = altura
dark = oscuro`,
		remember: [`used to = antes (ya no); didn't use to = antes no.`, `There used to be = antes había.`],
		exam: EXAM_LISTEN,
		speakers: { Mia: 'female', Walt: 'male' },
		passageTitle: 'Things used to be different',
		text: `Mia: Grandpa, what was your town like when you were young?
Walt: Oh, very different. There used to be a movie theater on Main Street, and we used to go every Saturday. A ticket cost twenty-five cents.
Mia: Twenty-five cents! What about phones?
Walt: We didn't use to have cell phones, of course. At home we had one telephone in the hall, and it used to ring all day because my sisters talked for hours.
Mia: And how did you get to school?
Walt: I used to walk two miles, even in the snow. Did you hear that? Two miles!
Mia: Did you use to take a bus?
Walt: No, we didn't. But I used to run with my dog, and he waited for me at the school door every afternoon.
Mia: Did you use to play video games?
Walt: Video games? No! We used to play baseball in the street until it got dark, and at night we used to listen to stories on the radio.
Mia: Did you use to cook?
Walt: Not me. My mother used to make bread every Sunday, and the whole house used to smell like bread. I still miss that smell.
Mia: What did you want to be when you grew up?
Walt: I wanted to be a pilot. But I used to be afraid of heights.
Mia: And now?
Walt: Now? I fly to see you every summer, don't I?
Mia: Grandpa, you're the best.`,
		tr: `Mia: Abuelo, ¿cómo era tu pueblo cuando eras joven?
Walt: Ay, muy diferente. Antes había un cine en Main Street y íbamos todos los sábados. Un boleto costaba veinticinco centavos.
Mia: ¡Veinticinco centavos! ¿Y los teléfonos?
Walt: Antes no teníamos celulares, claro. En casa había un teléfono en el pasillo y sonaba todo el día porque mis hermanas hablaban durante horas.
Mia: ¿Y cómo llegabas a la escuela?
Walt: Caminaba dos millas, incluso con nieve. ¿Me oíste? ¡Dos millas!
Mia: ¿Tomabas el autobús?
Walt: No. Pero corría con mi perro, y él me esperaba en la puerta de la escuela cada tarde.
Mia: ¿Jugabas videojuegos?
Walt: ¿Videojuegos? ¡No! Jugábamos béisbol en la calle hasta que oscurecía y por la noche escuchábamos cuentos en la radio.
Mia: ¿Cocinabas?
Walt: Yo no. Mi madre hacía pan todos los domingos y toda la casa olía a pan. Todavía echo de menos ese olor.
Mia: ¿Qué querías ser de mayor?
Walt: Quería ser piloto. Pero antes me daban miedo las alturas.
Mia: ¿Y ahora?
Walt: ¿Ahora? Vuelo para verte todos los veranos, ¿no?
Mia: Abuelo, eres el mejor.`,
		q: `What used to be on Main Street? | a bakery | a school | *a movie theater || «There used to be a movie theater on Main Street.» || ¿Qué había antes en Main Street?
How often did Walt go to the movies? | *every Saturday | every day | every Sunday || «We used to go every Saturday.» || ¿Cada cuánto iba Walt al cine?
How much did a ticket cost? | five cents | *twenty-five cents | a dollar || «A ticket cost twenty-five cents.» || ¿Cuánto costaba un boleto?
Did Walt's family have cell phones? | Yes, they did. | *No, they didn't. | Yes, one phone. || «We didn't use to have cell phones.» || ¿Tenía el celular la familia de Walt?
Where was the telephone at home? | *in the hall | in the kitchen | in his room || «One telephone in the hall.» || ¿Dónde estaba el teléfono de casa?
Why did the phone ring all day? | because of the neighbors | because of the radio | *because his sisters talked for hours || «My sisters talked for hours.» || ¿Por qué sonaba el teléfono todo el día?
How far did Walt walk to school? | two kilometers | twenty miles | *two miles || «I used to walk two miles.» || ¿Cuánto caminaba Walt hasta la escuela?
Did he take a bus to school? | *No, he didn't. | Yes, he did. | Yes, in the snow. || Mia pregunta y Walt responde «No, we didn't». || ¿Iba Walt en autobús a la escuela?
Who waited for Walt at school? | his sister | *his dog | his mother || «He waited for me at the school door every afternoon.» || ¿Quién esperaba a Walt en la escuela?
Did Walt play video games? | Yes, every day. | *No, he played baseball. | Yes, sometimes. || «Video games? No! We used to play baseball in the street.» || ¿Jugaba Walt videojuegos?
What did they listen to at night? | music | the news | *stories on the radio || «We used to listen to stories on the radio.» || ¿Qué escuchaban por la noche?
What did Walt's mother make every Sunday? | *bread | cake | soup || «My mother used to make bread every Sunday.» || ¿Qué hacía la madre de Walt cada domingo?
What did Walt want to be? | a teacher | a doctor | *a pilot || «I wanted to be a pilot.» || ¿Qué quería ser Walt?
What was he afraid of? | dogs | *heights | the dark || «I used to be afraid of heights.» || ¿A qué le tenía miedo?
“Used to” here means… | *antes, en el pasado | quiero | siempre || «We used to go every Saturday.» || «Used to» aquí significa…`
	}),

	fill('en_a2_1_possessive_pronouns', "Mine, yours, his, hers: ¿de quién es?", {
		match: `mine = mío
yours = tuyo
his = suyo (de él)
hers = suyo (de ella)
ours = nuestro
theirs = suyo (de ellos)
whose = de quién`,
		covers: ['en21.possessive-pronouns'],
		hook: `«Este libro es mío» se dice This book is mine, sin artículo ni apóstrofo: mine, yours, hers, ours, theirs.`,
		intro: `Ya conoces my, your, his, her, our, their: acompañan a un sustantivo (my book). Los pronombres posesivos hacen su trabajo solos, sin sustantivo: mine, yours, his, hers, ours, theirs (It's mine; Which one is yours?). Equivalen a «mío», «tuyo», «suyo», «nuestro». No llevan apóstrofo (hers, no «her's») ni artículo delante, y his no cambia. Para preguntar de quién es algo se usa whose: Whose book is this? Cuidado: whose es «de quién» y who's es «who is».`,
		tips: [
			rule(`my → mine, your → yours…`, `Con sustantivo: my, your, his, her, our, their. Sin sustantivo: mine, yours, his, hers, ours, theirs. Its no tiene forma sola. This is my bag. This bag is mine.`, [[`This is my bag. It's mine.`, `Esta es mi bolsa. Es mía.`, `my bag,mine`], [`That car is ours, not theirs.`, `Ese carro es nuestro, no suyo.`, `ours,theirs`]], [`El libro es de ella. The book is ____.`, `hers`, `her / she`, `Sin sustantivo: hers.`], { visual: pairs(`con sustantivo`, `sin sustantivo`, [[`my book`, `mine`], [`your book`, `yours`], [`his book`, `his`], [`her book`, `hers`], [`our book`, `ours`], [`their book`, `theirs`]], `Seis pares.`) }),
			rule(`Sin apóstrofo, sin artículo`, `Hers, yours, ours y theirs llevan -s y nada más: nunca «her's» ni «your's». Tampoco llevan the delante: El mío = mine, no «the mine». His no cambia.`, [[`Is this pen yours?`, `¿Este bolígrafo es tuyo?`, `yours`], [`The red one is hers.`, `El rojo es de ella.`, `hers`]], [`«El nuestro»:`, `ours`, `the ours / our's`, `Sin artículo y sin apóstrofo.`], { trap: `«Her's» y «your's» llevan apóstrofo por error: se escriben hers y yours.` }),
			rule(`Whose y who's`, `Whose + sustantivo: Whose coat is this? Whose is it? Se responde con un posesivo o con 's: It's mine / It's Ana's. Who's es who is y se pronuncia igual, pero significa otra cosa: Who's that? ¿Quién es ese?`, [[`Whose coat is this? – It's hers.`, `¿De quién es este abrigo? – Es de ella.`, `Whose coat`], [`Who's that man?`, `¿Quién es ese hombre?`, `Who's`]], [`¿De quién es este libro?`, `Whose book is this?`, `Who's book is this? / Of whom is this book?`, `De quién = whose.`], { visual: pairs(`palabra`, `significa`, [[`whose`, `de quién`], [`who's`, `quién es (who is)`]], `Suenan igual; se escriben distinto.`) }),
			rule(`a friend of mine`, `«Un amigo mío» es a friend of mine; «unos vecinos suyos», some neighbors of theirs. Se usa of + pronombre posesivo, no «a my friend». Dos posesivos no pueden ir juntos: no «a my friend».`, [[`She is a friend of mine.`, `Es una amiga mía.`, `of mine`], [`He is a neighbor of ours.`, `Es un vecino nuestro.`, `of ours`]], [`«Un amigo suyo (de él)»:`, `a friend of his`, `a his friend / a friend of he`, `a + sustantivo + of + posesivo.`])
		],
		remember: [`my → mine, your → yours, her → hers, our → ours, their → theirs; his no cambia.`, `Sin apóstrofo: hers, yours, ours, theirs.`, `Whose = de quién; who's = who is.`],
		vocab: `mine = mío
yours = tuyo
hers = suyo (de ella)
ours = nuestro
theirs = suyo (de ellos)
whose = de quién
a coat = abrigo
a bag = bolsa
a pen = bolígrafo
an umbrella = paraguas
a neighbor = vecino
a seat = asiento`,
		table: { caption: `Posesivos`, columns: [`sujeto`, `adjetivo`, `pronombre`], rows: [[`I`, `my`, `mine`], [`you`, `your`, `yours`], [`he`, `his`, `his`], [`she`, `her`, `hers`], [`we`, `our`, `ours`], [`they`, `their`, `theirs`]] },
		context: [`Whose umbrella is this? – It's not mine. Is it yours, Ana? – No, mine is blue. – Maybe it's theirs. – No, theirs is at home. It's a friend's. Oh wait, it's his!`, `¿De quién es este paraguas? – No es mío. ¿Es tuyo, Ana? – No, el mío es azul. – Quizá es de ellos. – No, el suyo está en casa. Es de un amigo. ¡Ah, es de él!`],
		mistakes: [[`This book is the mine.`, `This book is mine.`, `Mine no lleva artículo.`], [`The coat is her's.`, `The coat is hers.`, `Hers no lleva apóstrofo.`]],
		s: `This is my book. The book is ____. | mine | my, me, I | Este es mi libro. El libro es mío. | Sin sustantivo: mine.
Is this your phone? – Yes, it's ____. | mine | my, me, myself | ¿Es tu teléfono? – Sí, es mío. | Sin sustantivo: mine.
That isn't my coat. Is it ____? (the coat of you) | yours | your, you, yourself | Ese no es mi abrigo. ¿Es el tuyo? | Sin sustantivo: yours.
This is Ana's bag. It's ____. | hers | her, she, her's | Esta es la bolsa de Ana. Es suya. | Sin sustantivo: hers.
This is Tom's bike. It's ____. | his | him, he, hers | Esta es la bici de Tom. Es suya. | Sin sustantivo: his.
This is our house. The house is ____. | ours | our, us, we | Esta es nuestra casa. La casa es nuestra. | Sin sustantivo: ours.
These are their tickets. The tickets are ____. | theirs | their, them, there | Estos son sus boletos. Los boletos son suyos. | Sin sustantivo: theirs.
____ coat is this? | Whose | Who's, Who, What | ¿De quién es este abrigo? | De quién + sustantivo: whose.
____ the woman at the door? | Who's | Whose, Who, Which | ¿Quién es la mujer de la puerta? | Quién es: who's (who is).
Whose keys are these? – They're ____. (they belong to Ben) | his | he, him, hers | ¿De quién son estas llaves? – Son suyas (de Ben). | Sin sustantivo: his.
I lost my phone. Can I use ____, please? (the phone of you) | yours | your, you, yourself | Perdí mi teléfono. ¿Puedo usar el tuyo? | Sin sustantivo: yours.
Is that her car or ____? (the car belongs to him) | his | he's, him, hers | ¿Ese es su carro o el de él? | Sin sustantivo: his.
My coat is blue. ____ is black. (your coat) | Yours | Your, You, You're | Mi abrigo es azul. El tuyo es negro. | Sin sustantivo: yours.
Our house is big, but ____ is bigger. (their house) | theirs | their, there, them | Nuestra casa es grande, pero la suya es más grande. | Sin sustantivo: theirs.
She is a friend of ____. (my friend) | mine | my, me, I | Es una amiga mía. | A friend of + posesivo: mine.
This isn't my pen. It's ____. (her pen) | hers | her, she, her's | Este no es mi bolígrafo. Es suyo (de ella). | Sin sustantivo: hers.
Whose is this? – It's ____. (it belongs to us) | ours | our, us, we | ¿De quién es esto? – Es nuestro. | Sin sustantivo: ours.
My room is small. ____ is big. (their room) | Theirs | Their, They, There | Mi habitación es pequeña. La suya es grande. | Sin sustantivo: theirs.
We have our tickets. Do you have ____? (the tickets of you) | yours | your, you, yourself | Tenemos nuestros boletos. ¿Tienes los tuyos? | Sin sustantivo: yours.
The red car is ____, not yours. (my car) | mine | my, me, I | El carro rojo es mío, no tuyo. | Sin sustantivo: mine.`
	}),

	fill('en_a2_1_make_do', "Make o do", {
		covers: ['en21.make-do'],
		hook: `El español usa «hacer» para todo; el inglés separa do (una tarea) de make (algo que se crea). Hay frases fijas que hay que aprender.`,
		intro: `Hacer la tarea, hacer una pregunta, hacer un pastel, hacer ejercicio, hacer un error: en español todo es «hacer». En inglés hay dos verbos. Do es para actividades, tareas y trabajos, sobre todo las que se repiten (do homework, do the dishes, do exercise, do a favor). Make es para crear o producir algo (make a cake, make coffee, make a plan, make money, make a mistake). Como no hay una regla que cubra todo, se aprenden en bloques: el verbo con su sustantivo. En pasado, did y made; en participio, done y made.`,
		tips: [
			rule(`do: tareas y trabajos`, `Do se usa con actividades y obligaciones: do homework, do the dishes, do the laundry, do exercise, do a job, do your best, do a favor. También se usa para hablar en general: What are you doing? I'm not doing anything.`, [[`I do my homework after dinner.`, `Hago la tarea después de cenar.`, `do my homework`], [`Can you do me a favor?`, `¿Me haces un favor?`, `do me a favor`]], [`Hago ejercicio cada mañana:`, `I do exercise every morning.`, `I make exercise every morning. / I do exercises.`, `Ejercicio, tarea y platos van con do.`], { visual: pairs(`do`, `significa`, [[`do homework`, `hacer la tarea`], [`do the dishes`, `lavar los platos`], [`do the laundry`, `lavar la ropa`], [`do a favor`, `hacer un favor`], [`do your best`, `hacer lo mejor posible`]], `Tareas y obligaciones.`) }),
			rule(`make: crear algo`, `Make se usa para crear o producir: make a cake, make coffee, make a plan, make money, make a mistake, make a decision, make noise, make friends, make a phone call, make a reservation, make an effort.`, [[`She made a cake and a plan.`, `Hizo un pastel y un plan.`, `made a cake,a plan`], [`He made a big mistake.`, `Cometió un gran error.`, `made a big mistake`]], [`Cometí un error:`, `I made a mistake.`, `I did a mistake. / I took a mistake.`, `Un error se hace con make.`], { visual: pairs(`make`, `significa`, [[`make a mistake`, `cometer un error`], [`make a decision`, `tomar una decisión`], [`make money`, `ganar dinero`], [`make friends`, `hacer amigos`], [`make a phone call`, `hacer una llamada`], [`make the bed`, `hacer la cama`]], `Crear o producir.`) }),
			rule(`Hacer en español no es siempre make o do`, `Algunas frases con «hacer» llevan otros verbos: hacer una pregunta = ask a question; hacer una foto = take a photo; hacer deporte = play sports; hacer la cena = make dinner (o cook). Si dudas, piensa: ¿es una tarea (do) o algo que se crea (make)?`, [[`She asked a question.`, `Hizo una pregunta.`, `asked a question`], [`We took a photo.`, `Hicimos una foto.`, `took a photo`]], [`Hacer una pregunta:`, `ask a question`, `make a question / do a question`, `Una pregunta se hace con ask.`]),
			rule(`En pasado y en pregunta`, `Do → did → done; make → made → made. Yesterday I did my homework; I've made dinner. En pregunta, What are you doing? (actividad) y What are you making? (algo que se crea).`, [[`I did the dishes. He made coffee.`, `Lavé los platos. Él hizo café.`, `did the dishes,made coffee`], [`What are you making? – Soup.`, `¿Qué estás preparando? – Sopa.`, `What are you making`]], [`«¿Qué estás haciendo?» (actividad):`, `What are you doing?`, `What are you making? / What are you doing it?`, `Do para actividad en general.`])
		],
		remember: [`do = tareas (homework, dishes, laundry, exercise, a favor).`, `make = crear (a cake, coffee, a mistake, a decision, money, friends, a plan).`, `Hacer una pregunta = ask; hacer una foto = take.`],
		vocab: `homework = tarea
the dishes = los platos
the laundry = la ropa sucia
a favor = favor
a mistake = error
a decision = decisión
a plan = plan
money = dinero
exercise = ejercicio
a reservation = reserva
noise = ruido
an effort = esfuerzo`,
		table: { caption: `Frases fijas`, columns: [`do`, `make`], rows: [[`do homework`, `make a cake`], [`do the dishes`, `make coffee`], [`do exercise`, `make a mistake`], [`do a favor`, `make a decision`], [`do your best`, `make money`]] },
		context: [`I did my homework, did the dishes and made dinner. Then I made a phone call and made a plan for the weekend. – What are you doing now? – I'm making a cake.`, `Hice la tarea, lavé los platos y preparé la cena. Luego hice una llamada y un plan para el fin de semana. – ¿Qué haces ahora? – Estoy haciendo un pastel.`],
		mistakes: [[`I made my homework.`, `I did my homework.`, `La tarea es una obligación: do.`], [`She did a cake.`, `She made a cake.`, `Un pastel se crea: make.`]],
		s: `I need to ____ my homework tonight. | do | make, take, get | Esta noche tengo que hacer la tarea. | Tarea: do.
Can you ____ me a favor? | do | make, take, give | ¿Me haces un favor? | Un favor: do.
She ____ a big mistake at work yesterday. | made | did, took, had | Ayer cometió un gran error en el trabajo. | Un error: make.
Let's ____ a plan for the trip. | make | do, take, get | Hagamos un plan para el viaje. | Un plan: make.
He ____ the dishes after dinner. | did | made, took, had | Lavó los platos después de cenar. | Los platos: do.
They ____ a lot of money by selling old cars. | made | did, took, put | Ganaron mucho dinero vendiendo carros viejos. | Dinero: make.
I always ____ the bed in the morning. | make | do, take, have | Siempre hago la cama por la mañana. | La cama: make.
Please don't ____ so much noise. | make | do, take, give | Por favor, no hagas tanto ruido. | Ruido: make.
We ____ exercise every morning. | do | make, have, put | Hacemos ejercicio todas las mañanas. | Ejercicio: do.
She ____ a phone call to her mother. | made | did, took, put | Hizo una llamada a su madre. | Una llamada: make.
What are you ____? (what activity) | doing | making, taking, having | ¿Qué estás haciendo? | Actividad en general: do.
What are you ____ for dinner? (cooking) | making | doing, taking, putting | ¿Qué estás preparando para la cena? | Algo que se crea: make.
He ____ his best to win the race. | did | made, took, had | Hizo todo lo posible por ganar la carrera. | Your best: do.
Can I ____ a suggestion? | make | do, play, ask | ¿Puedo hacer una sugerencia? | Una sugerencia: make.
I need to ____ the laundry. | do | make, take, have | Tengo que lavar la ropa. | La ropa: do.
We ____ friends with our neighbors last year. | made | did, took, had | El año pasado hicimos amistad con los vecinos. | Amigos: make.
She ____ coffee for everybody this morning. | made | did, took, put | Esta mañana preparó café para todos. | Café: make.
They ____ a decision yesterday. | made | did, had, put | Ayer tomaron una decisión. | Una decisión: make.
He ____ a great job on the project. | did | made, took, had | Hizo un gran trabajo en el proyecto. | Un trabajo: do.
Can you ____ a reservation for four? | make | do, give, put | ¿Puedes hacer una reserva para cuatro? | Una reserva: make.
I'm ____ my best to learn English. | doing | making, taking, having | Estoy haciendo lo mejor posible para aprender inglés. | Your best: do.
She ____ an effort to arrive on time. | made | did, took, had | Hizo un esfuerzo por llegar a tiempo. | Un esfuerzo: make.`
	}),

	fill('en_a2_1_say_tell', "Say o tell, speak o talk", {
		covers: ['en21.say-tell'],
		hook: `«Decir» son dos verbos: say lleva las palabras, tell lleva a la persona. Y «hablar» también: speak un idioma, talk con alguien.`,
		intro: `El español dice «decir» y «hablar» para todo. El inglés reparte. Say va con las palabras que se dicen (say hello, say yes, say that…); tell va con la persona a la que se lo dices (tell me, tell her, tell the truth). Después de tell hay siempre una persona; después de say, no: He said he was tired, He told me he was tired. Con speak y talk pasa algo parecido: speak es para los idiomas y las situaciones más formales (speak Spanish, speak to the manager); talk es para una conversación (talk to a friend, talk about the weather).`,
		tips: [
			rule(`say + palabras; tell + persona`, `Say + lo que se dice: say hello, say "no", say that. Tell + persona + lo que se dice: tell me, tell her a story, tell us the truth. No se dice «say me» ni «tell hello»: He said hello; He told me a story.`, [[`She said hello to everybody.`, `Saludó a todos.`, `said hello`], [`He told me a funny story.`, `Me contó una historia graciosa.`, `told me`]], [`Dime la verdad:`, `Tell me the truth.`, `Say me the truth. / Tell the truth me.`, `Tell lleva persona; con say no.`], { visual: pairs(`say`, `tell`, [[`say hello`, `tell a story`], [`say yes`, `tell the truth`], [`say that…`, `tell me (that)…`], [`say nothing`, `tell a joke`], [`say goodbye`, `tell the time`]], `Say = las palabras; tell = a quién o qué cuenta.`) }),
			rule(`Frases fijas`, `Con tell: tell the truth, tell a lie, tell a story, tell a joke, tell the time, tell the difference. Con say: say hello, say goodbye, say thank you, say sorry, say something, say nothing. Aprende cada una completa.`, [[`Don't tell a lie.`, `No digas una mentira.`, `tell a lie`], [`He said nothing.`, `No dijo nada.`, `said nothing`]], [`«Dime la hora»:`, `Tell me the time.`, `Say me the time. / Tell the time me.`, `La hora se dice con tell.`]),
			rule(`He said that… / He told me that…`, `Para contar lo que alguien dijo: said (that) + lo dicho, o told + persona + (that) + lo dicho. He said he was tired = He told me he was tired. Nunca «he said me» ni «he told that».`, [[`She said she was busy.`, `Dijo que estaba ocupada.`, `said she was busy`], [`She told me she was busy.`, `Me dijo que estaba ocupada.`, `told me`]], [`Me dijo que estaba cansado:`, `He told me he was tired.`, `He said me he was tired. / He told that he was tired.`, `Tell lleva persona: told me.`], { trap: `«He said me» y «he told that» son errores comunes: si hay persona, tell; si no, say.` }),
			rule(`speak o talk`, `Speak: idiomas (speak Spanish), situaciones formales y llamadas (Can I speak to Mr. Lee?). Talk: conversaciones normales entre personas (talk to a friend, talk about football, talk for hours). Se dice speak a language, no «talk English».`, [[`I speak Spanish and a little English.`, `Hablo español y un poco de inglés.`, `speak`], [`We talked about the weather for an hour.`, `Hablamos del tiempo durante una hora.`, `talked about`]], [`«Hablo inglés»:`, `I speak English.`, `I talk English. / I say English.`, `Un idioma se habla con speak.`], { visual: pairs(`speak`, `talk`, [[`speak Spanish`, `talk to a friend`], [`speak to the manager`, `talk about the weather`], [`speak slowly`, `talk for hours`]], `Idiomas y asuntos formales / conversaciones.`) })
		],
		remember: [`say + palabras; tell + persona (tell me, tell a story, tell the truth).`, `He said he was tired = He told me he was tired.`, `speak un idioma; talk una conversación.`],
		vocab: `to say = decir
to tell = decir, contar
to speak = hablar
to talk = hablar, conversar
a lie = mentira
a joke = chiste
the truth = la verdad
a story = historia
the time = la hora
a manager = gerente
slowly = despacio
nothing = nada`,
		table: { caption: `say, tell, speak, talk`, columns: [`verbo`, `con`, `ejemplo`], rows: [[`say`, `palabras`, `say hello / say that…`], [`tell`, `persona`, `tell me / tell a story`], [`speak`, `idioma, formal`, `speak Spanish / speak to the manager`], [`talk`, `conversación`, `talk to a friend / talk about…`]] },
		context: [`She said hello and told me a funny story. Then she asked me a question, but I couldn't speak: I only said "Thank you." We talked for an hour about her trip.`, `Saludó y me contó una historia graciosa. Luego me hizo una pregunta, pero no pude hablar: solo dije «Gracias». Hablamos una hora de su viaje.`],
		mistakes: [[`He said me the truth.`, `He told me the truth.`, `Con persona, tell.`], [`I talk English.`, `I speak English.`, `Un idioma se habla con speak.`]],
		s: `She ____ hello to everybody. | said | told, spoke, talking | Saludó a todos. | Say + hello.
He ____ me a funny story. | told | said, spoke, talked | Me contó una historia graciosa. | Tell + persona + historia.
Can you ____ me the time? | tell | say, speak, talk | ¿Me dices la hora? | La hora: tell.
I ____ English and Spanish. | speak | say, tell, talk | Hablo inglés y español. | Un idioma: speak.
They ____ about the weather for an hour. | talked | said, told, saying | Hablaron del tiempo durante una hora. | Una conversación: talk.
He ____ me the truth. | told | said, spoke, talked | Me dijo la verdad. | La verdad: tell.
She ____ "No" and left. | said | told, spoke, talked | Dijo «No» y se fue. | Las palabras exactas: say.
Can I ____ to the manager, please? | speak | say, tell, saying | ¿Puedo hablar con el gerente, por favor? | Hablar con alguien en formal: speak.
Please don't ____ a lie. | tell | say, speak, talk | Por favor, no digas mentiras. | Una mentira: tell.
He ____ that he was tired. | said | told, spoke, talked | Dijo que estaba cansado. | Say that + lo dicho.
He ____ me that he was tired. | told | said, spoke, talked | Me dijo que estaba cansado. | Tell + persona + that.
She doesn't ____ French. | speak | say, tell, talk | No habla francés. | Un idioma: speak.
We always ____ on the phone for hours. | talk | say, tell, says | Siempre hablamos por teléfono durante horas. | Una conversación: talk.
Don't ____ anything. Be quiet. | say | tell, speak, talk | No digas nada. Calla. | Say anything.
Can you ____ me where the bank is? | tell | say, speak, talk | ¿Me dices dónde está el banco? | Tell + persona.
Can you ____ more slowly, please? | speak | say, tell, saying | ¿Puedes hablar más despacio, por favor? | Hablar más despacio: speak.
I ____ good morning to my neighbor. | said | told, spoke, talked | Le dije buenos días a mi vecino. | Say + good morning.
He ____ a good joke yesterday. | told | said, spoke, talked | Ayer contó un buen chiste. | Un chiste: tell.
She ____ nothing. She was angry. | said | told, spoke, talked | No dijo nada. Estaba enojada. | Say nothing.
"Hello!" he ____. | said | told, spoke, talked | «¡Hola!», dijo. | Las palabras exactas: said.
Our teacher ____ us to open the books. | told | said, spoke, talked | Nuestro profesor nos dijo que abriéramos los libros. | Tell + persona + to.
Who are you ____ to? | talking | saying, telling, tell | ¿Con quién estás hablando? | Una conversación: talking.`
	}),

	cloze('en_a2_1_text_chicago', 'The coldest trip', {
		covers: ['en21.past-regular', 'en21.irregular-1', 'en21.irregular-2', 'en21.past-continuous', 'en21.when-while', 'en21.perfect-1', 'en21.perfect-2', 'en21.for-since', 'en21.superlatives', 'en21.used-to', 'en21.movement', 'en21.possessive-pronouns', 'en21.time-past'],
		hook: `Un viaje a Chicago en pleno invierno, con una maleta perdida: dieciséis huecos que mezclan todo el nivel.`,
		intro: `Un hombre cuenta su viaje más frío: aterrizó en Chicago con cinco grados Fahrenheit y sin maleta. Faltan dieciséis palabras, y cada una pone a prueba un punto del nivel: pasado simple, pasado continuo con when y while, presente perfecto con never y since, superlativos, used to, preposiciones de movimiento y un posesivo. Cada hueco tiene una pista pequeña (el verbo o el significado), así que no es de memoria: es de montar frases. Lee primero el texto entero y fíjate en cada palabra de tiempo: ella decide casi todo.`,
		tips: [
			rule(`La palabra de tiempo decide`, `Con ago, last year, yesterday y when: pasado simple. Con since, ever, never, already: presente perfecto. Con while y una acción en marcha: pasado continuo. Busca primero esa palabra, después elige el verbo.`, [[`Two years ago, I traveled to Chicago.`, `Hace dos años viajé a Chicago.`, `ago,traveled`], [`Since then I have visited it three times.`, `Desde entonces la he visitado tres veces.`, `Since then,have visited`]], [`«Since then» pide…`, `presente perfecto`, `pasado simple / pasado continuo`, `Since + hasta hoy: have + participio.`], { visual: pairs(`palabra`, `tiempo`, [[`ago, yesterday, when (hecho)`, `pasado simple`], [`while, at that time`, `pasado continuo`], [`never, ever, since, already`, `presente perfecto`]], `Tres señales.`) }),
			rule(`Fondo y hecho`, `La acción larga o la escena de fondo va en continuo (it was snowing, I was waiting) y el hecho corto que ocurre en ella, en simple (I heard my name). While acompaña al continuo; when, al hecho corto.`, [[`I was waiting when I heard my name.`, `Esperaba cuando oí mi nombre.`, `was waiting,heard`], [`While we were walking, a man asked us for directions.`, `Mientras caminábamos, un hombre nos pidió indicaciones.`, `were walking,asked`]], [`Mientras caminábamos…`, `While we were walking…`, `While we walked… / While we were walk…`, `While + pasado continuo para la acción larga.`]),
			rule(`Superlativo, used to, posesivo`, `Tres detalles cierran el texto: the coldest (corto, + -est), used to (antes, y ya no) y hers (sin sustantivo). Pregúntate qué piden: ¿superlativo?, ¿costumbre antigua?, ¿posesivo solo?`, [[`It was the coldest day of the year.`, `Fue el día más frío del año.`, `the coldest`], [`It was hers.`, `Era suyo (de ella).`, `hers`]], [`«Antes odiaba el invierno»:`, `I used to hate winter.`, `I use to hate winter. / I was used to hate winter.`, `Un hábito del pasado: used to.`])
		],
		vocab: `a bag = maleta, bolso
a coat = abrigo
a lake = lago
the airport = el aeropuerto
the loudspeaker = el altavoz
a bridge = puente
directions = indicaciones
snow = nieve
a worker = empleado
to land = aterrizar
warm = cálido, abrigado
the cold = el frío`,
		remember: [`ago, when (hecho): pasado simple; while / escena: continuo; since, never: perfecto.`, `the coldest, used to, hers.`],
		text: `Two years [ago|hace · two years|last,before,for|«Hace dos años»: ago va después del tiempo.], I traveled to Chicago to visit my cousin. When the plane landed, it [was snowing|snow · it|snowed,is snowing,has snowed|Escena de fondo: pasado continuo.]. It was the [coldest|cold · the … day|colder,more cold,coldly|Superlativo corto: the coldest.] day of the year: only five degrees Fahrenheit!

I was waiting for my bag when I [heard|hear · I|hear,hears,have heard|El hecho corto que interrumpe: pasado simple.] my name on the loudspeaker. A worker [told|tell · the worker|said,spoke,talked|Tell va con persona: told me.] me, "Your bag [didn't|negativa · arrive|wasn't,doesn't,hasn't|Pasado negativo con arrive: didn't.] arrive. It went to Miami!"

My cousin [made|make · my cousin|did,maked,makes|Un té se crea: make → made.] me some hot tea and gave me a big coat. It was [hers|she · the coat|her,she,her's|Sin sustantivo: hers.], but it was warm, and I loved it.

The next day, while we [were walking|walk · we|walk,was walking,are walking|Acción larga con while: pasado continuo.] [along|a lo largo de|through,out of,up|Siguiendo la orilla del lago: along.] the lake, a man asked us for directions. We walked across a bridge and found a little cafe.

That was the [worst|bad · the … trip|baddest,worse,most bad|Bad es irregular: the worst.] trip of my life, but I loved the city. I [used to|antes, pero ya no|use to,was used to,am used to|Antes odiaba el invierno y ya no: used to.] hate winter, and now I like it. I have [never|ni una vez|ever,yet,just|Nunca he estado: never, entre have y el participio.] been so cold in my life. [Since|desde|For,Ago,Last|Since + punto de partida: since then.] then I [have visited|visit · I|visited,visit,am visiting|Since pide presente perfecto: have visited.] Chicago three times, and I've [already|ya|yet,ever,ago|Afirmativa, ya: already.] bought a winter coat for the next trip.

Have you ever been to Chicago in winter?`,
		tr: `Hace dos años viajé a Chicago para visitar a mi prima. Cuando aterrizó el avión, estaba nevando. Era el día más frío del año: ¡solo cinco grados Fahrenheit!

Esperaba mi maleta cuando oí mi nombre por el altavoz. Un empleado me dijo: «Su maleta no llegó. ¡Se fue a Miami!»

Mi prima me hizo un té caliente y me dio un abrigo grande. Era suyo, pero era cálido, y me encantó.

Al día siguiente, mientras caminábamos junto al lago, un hombre nos pidió indicaciones. Cruzamos un puente y encontramos una cafetería pequeña.

Fue el peor viaje de mi vida, pero me encantó la ciudad. Antes odiaba el invierno, y ahora me gusta. Nunca he pasado tanto frío en mi vida. Desde entonces he visitado Chicago tres veces, y ya he comprado un abrigo de invierno para el próximo viaje.

¿Has estado alguna vez en Chicago en invierno?`
	}),

	read('en_a2_1_read_liberty', 'Lady Liberty\'s long trip', {
		covers: ['en21.past-regular', 'en21.irregular-1', 'en21.irregular-2', 'en21.past-continuous', 'en21.perfect-vs-past', 'en21.for-since', 'en21.superlatives', 'en21.ordinals-dates', 'en21.time-past'],
		hook: `Una estatua que cruzó el Atlántico en 214 cajas, un pedestal pagado con monedas y un color que cambió solo: la historia verdadera de la Estatua de la Libertad.`,
		intro: `Un repaso de todo el nivel con una historia real. La Estatua de la Libertad no nació en Nueva York: la hicieron en Francia, la mandaron en piezas por el océano y los neoyorquinos tuvieron que pagar el pedestal. El texto mezcla pasado simple (se contó cómo llegó), presente perfecto (lo que sigue siendo cierto hoy: has been green since…), fechas completas, un superlativo y for y since. Léelo con calma: es más largo que los anteriores, y cada tiempo tiene su motivo. Después contesta a las preguntas, que van en el orden del texto.`,
		tips: [
			rule(`La historia en orden`, `La estatua tiene una línea de tiempo clara: la diseñan, la construyen, la envían (1885), la inauguran (October 28, 1886), cambia de color y llega hasta hoy. Apunta cada fecha con su hecho: así las preguntas son fáciles.`, [[`In 1885, workers put it into 214 boxes.`, `En 1885 los obreros la guardaron en 214 cajas.`, `In 1885`], [`On October 28, 1886, the statue opened.`, `El 28 de octubre de 1886 se inauguró la estatua.`, `October 28, 1886`]], [`«On October 28, 1886» es…`, `una fecha completa`, `un año solo / una hora`, `Mes + día + año: una fecha completa.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.8, label: `1885`, de: `The statue arrived in pieces.` }, { at: -2.3, label: `Oct. 28, 1886`, de: `The statue opened.` }, { at: -1.2, label: `about 1920`, de: `It turned green.` }, { at: -2.6, to: 0, label: `since 1886`, de: `It has stood in New York.` }] } }),
			rule(`Pasado y presente perfecto`, `El texto cuenta el pasado con pasado simple (arrived, opened, turned) y lo que sigue siendo cierto hoy con presente perfecto (has been green, have seen). Fíjate en since y en for: llevan el presente perfecto.`, [[`It turned green slowly.`, `Se volvió verde poco a poco.`, `turned`], [`It has been green since about 1920.`, `Es verde desde alrededor de 1920.`, `has been green`]], [`«Has been green since 1920» dice…`, `sigue siendo verde`, `ya no es verde / fue verde una vez`, `Presente perfecto con since: llega hasta hoy.`]),
			rule(`Una preposición para cada tramo`, `El viaje de la estatua usa preposiciones de movimiento: across the Atlantic, into boxes, from France to New York, up to the crown. Cada una describe un tramo. Dibuja el camino si te ayuda.`, [[`They sent it across the Atlantic Ocean.`, `La mandaron a través del océano Atlántico.`, `across`], [`Visitors climb up to the crown.`, `Los visitantes suben hasta la corona.`, `up to`]], [`«Across the Atlantic» significa…`, `de un lado al otro del Atlántico`, `a lo largo del Atlántico / dentro del Atlántico`, `Across = de un lado al otro.`])
		],
		vocab: `a statue = estatua
a gift = regalo
a sculptor = escultor
a crate = caja grande
a pedestal = pedestal
an immigrant = inmigrante
copper = cobre
iron = hierro
a publisher = editor
a newspaper = periódico
the crown = la corona
to turn green = volverse verde`,
		remember: [`Pasado simple para lo que pasó; presente perfecto con since / for para lo que sigue.`, `Subraya fechas y hechos; across, into, from … to para el viaje.`],
		exam: EXAM_READ,
		passageTitle: 'Lady Liberty\'s long trip',
		text: `The Statue of Liberty is one of the most famous statues in the world, but it didn't start in New York. It was a gift from France to the United States. A French sculptor, Frédéric Auguste Bartholdi, designed it, and Gustave Eiffel, the man who later built the Eiffel Tower, made the iron structure inside.

In France, workers built the statue in pieces. In 1885, they put it into 214 big wooden crates and sent it across the Atlantic Ocean on a ship. It arrived in New York in June. But then there was a problem: the United States didn't have a pedestal, and the money was short. A newspaper publisher, Joseph Pulitzer, asked ordinary people to help. Thousands of people gave a dollar or less, and the pedestal was finally ready in 1886.

On October 28, 1886, the statue officially opened. It was brown then, the color of new copper. Slowly, the wind and the rain changed it, and it has been green since about 1920. Nobody painted it.

Since 1886, millions of immigrants have seen the statue from the ships when they arrived in New York. Today visitors take a boat to Liberty Island. Some climb up to the crown, and they look out across the harbor, the same view that the first immigrants saw.`,
		tr: `La Estatua de la Libertad es una de las estatuas más famosas del mundo, pero no empezó en Nueva York. Fue un regalo de Francia a Estados Unidos. Un escultor francés, Frédéric Auguste Bartholdi, la diseñó, y Gustave Eiffel, el hombre que después construyó la torre Eiffel, hizo la estructura de hierro del interior.

En Francia, los obreros construyeron la estatua por piezas. En 1885 la metieron en 214 grandes cajas de madera y la enviaron a través del océano Atlántico en un barco. Llegó a Nueva York en junio. Pero entonces hubo un problema: Estados Unidos no tenía pedestal y faltaba dinero. Un editor de periódicos, Joseph Pulitzer, pidió ayuda a la gente común. Miles de personas dieron un dólar o menos, y el pedestal por fin estuvo listo en 1886.

El 28 de octubre de 1886 se inauguró oficialmente la estatua. Entonces era marrón, el color del cobre nuevo. Poco a poco, el viento y la lluvia la cambiaron, y es verde desde alrededor de 1920. Nadie la pintó.

Desde 1886, millones de inmigrantes han visto la estatua desde los barcos al llegar a Nueva York. Hoy los visitantes toman un barco hasta la isla de la Libertad. Algunos suben hasta la corona y miran el puerto, la misma vista que vieron los primeros inmigrantes.`,
		q: `Where did the statue start? | *in France | in New York | in Boston || «It didn't start in New York. It was a gift from France.» || ¿Dónde empezó la estatua?
Who designed the statue? | Gustave Eiffel | Joseph Pulitzer | *Frédéric Auguste Bartholdi || «A French sculptor, Frédéric Auguste Bartholdi, designed it.» || ¿Quién diseñó la estatua?
What did Gustave Eiffel make? | the statue's face | the pedestal | *the iron structure inside || «Eiffel [...] made the iron structure inside.» || ¿Qué hizo Gustave Eiffel?
What did Eiffel build later? | *the Eiffel Tower | the Statue of Liberty | a bridge || «The man who later built the Eiffel Tower.» || ¿Qué construyó Eiffel después?
How many crates did workers use? | 24 | *214 | 2,014 || «They put it into 214 big wooden crates.» || ¿Cuántas cajas usaron los obreros?
How did the statue cross the Atlantic? | by plane | *on a ship | by train || «Sent it across the Atlantic Ocean on a ship.» || ¿Cómo cruzó la estatua el Atlántico?
When did it arrive in New York? | in 1886 | in July 1885 | *in June 1885 || «In 1885 [...] It arrived in New York in June.» || ¿Cuándo llegó a Nueva York?
What was the problem when it arrived? | *There was no pedestal and the money was short. | The statue was broken. | The statue was too big. || «The United States didn't have a pedestal, and the money was short.» || ¿Cuál era el problema al llegar?
Who asked ordinary people to help? | Gustave Eiffel | the sculptor | *Joseph Pulitzer || «A newspaper publisher, Joseph Pulitzer, asked ordinary people to help.» || ¿Quién pidió ayuda a la gente común?
How much did many people give? | a hundred dollars | *a dollar or less | nothing || «Thousands of people gave a dollar or less.» || ¿Cuánto dieron muchas personas?
When did the statue officially open? | *on October 28, 1886 | on July 4, 1885 | on June 1, 1886 || «On October 28, 1886, the statue officially opened.» || ¿Cuándo se inauguró oficialmente la estatua?
What color was the statue at first? | green | gray | *brown || «It was brown then, the color of new copper.» || ¿De qué color era la estatua al principio?
How long has it been green? | *since about 1920 | since 1886 | since 1885 || «It has been green since about 1920.» || ¿Desde cuándo es verde?
Did anybody paint it green? | Yes, the workers did. | *No, nobody did. | Yes, in 1920. || «Nobody painted it.» || ¿Alguien la pintó de verde?
“Crate” means… | cuerda | *caja grande de madera | bandera || «214 big wooden crates.» || «Crate» significa…`
	}),

	listen('en_a2_1_listen_review', 'Back from Seattle', {
		covers: ['en21.past-regular', 'en21.irregular-1', 'en21.irregular-2', 'en21.past-negative-questions', 'en21.past-continuous', 'en21.when-while', 'en21.perfect-1', 'en21.perfect-2', 'en21.for-since', 'en21.superlatives', 'en21.used-to', 'en21.possessive-pronouns', 'en21.make-do', 'en21.say-tell', 'en21.weather'],
		hook: `Una amiga vuelve de Seattle con la cartera perdida, un pescado casi en la cabeza y un plan para el sábado.`,
		intro: `Elena acaba de volver de una semana en Seattle y se lo cuenta a su amigo Jack en una cafetería. Es la conversación más larga del nivel y reúne casi todo: pasado simple y continuo, presente perfecto con never, already y since, used to, whose, make y do, say y tell, el tiempo y un superlativo. Es un diálogo inventado, con lugares reales: el Pike Place Market que ya conoces de A1.1 y el ferry de Seattle. Escucha primero entera para seguir la historia de la cartera; después, pregunta por pregunta, vuelve sobre cada detalle.`,
		tips: [
			rule(`Dos historias en una`, `Hay dos hilos: el viaje de Elena (el tiempo, el ferry, el mercado, la cartera) y lo que cuenta Jack de su hermano. Los verbos te dicen cuál: Elena cuenta en pasado (I took, I watched); de su hermano, en presente perfecto (He has lived in Denver since…).`, [[`I took the ferry across the water.`, `Tomé el ferry para cruzar el agua.`, `took`], [`He has lived in Denver since then.`, `Vive en Denver desde entonces.`, `has lived`]], [`«He has lived in Denver since then» dice…`, `que sigue viviendo allí`, `que vivió allí una vez / que ya no vive allí`, `Presente perfecto con since: sigue siendo cierto.`], { visual: pairs(`Elena`, `el hermano de Jack`, [[`was in Seattle for a week`, `lived there for two years`], [`took a ferry`, `lost his phone`], [`left her wallet at the market`, `has lived in Denver since then`]], `Dos historias.`) }),
			rule(`Preguntas y respuestas cortas`, `Jack usa preguntas con did, have y whose: Did you go to Pike Place? Has he been back? Whose wallet is this? Responde con la respuesta corta: Yes, I did. / No, I haven't. / It's mine. Escucha el auxiliar para saber el tiempo.`, [[`Did you go to Pike Place? – Yes, I did.`, `¿Fuiste a Pike Place? – Sí.`, `Did you go,I did`], [`Have you ever been on a ferry? – Never!`, `¿Alguna vez has ido en ferry? – ¡Nunca!`, `Have you ever been`]], [`«Have you ever…?» pregunta por…`, `una experiencia`, `un plan / un precio`, `Have you ever pregunta por experiencias de la vida.`]),
			rule(`Pike Place, otra vez`, `Pike Place Market (Seattle) ya salió en el nivel A1.1: la cerdita Rachel, los pescados lanzados, la Gum Wall. Elena lo visita y vive la escena del pescado: while she took photos, a fish almost hit her head. Reconoce el lugar y el tiempo se explica solo.`, [[`While I was taking photos, a fish almost hit my head.`, `Mientras hacía fotos, un pescado casi me da en la cabeza.`, `was taking`], [`I bought a scarf.`, `Compré una bufanda.`, `bought`]], [`«While I was taking photos» es…`, `la acción larga`, `el hecho corto / el final`, `While + continuo: la acción en marcha.`])
		],
		vocab: `a ferry = ferry, transbordador
a scarf = bufanda
a wallet = cartera
a market = mercado
a mistake = error
a concert = concierto
a ticket = boleto
a photo = foto
to hit = golpear
lucky = afortunado
almost = casi
not yet = todavía no`,
		remember: [`Pasado simple para el viaje, perfecto para lo que sigue.`, `Did / Have / Whose: escucha el auxiliar.`],
		exam: EXAM_LISTEN,
		speakers: { Jack: 'male', Elena: 'female' },
		passageTitle: 'Back from Seattle',
		text: `Jack: Elena! You're back! How was Seattle?
Elena: It was wonderful, but it rained for five days. It rains a lot there, you know.
Jack: Yes, I know. Did you do anything fun?
Elena: A lot. On the last day it was sunny and fifty-five degrees, so I took the ferry to Bainbridge Island. It was the best part of the trip, and it was my first time on a ferry!
Jack: Never? That's funny. Did you go to Pike Place Market?
Elena: Of course. I watched the fish workers. While I was taking photos, a fish almost hit my head!
Jack: Ha! Did you buy anything?
Elena: I bought a scarf. And I made a big mistake: I left my wallet at the market.
Jack: Oh no! Did you find it?
Elena: Yes! A woman ran after me. She asked, "Whose wallet is this?" and I said, "It's mine!" She told me she saw it on a table.
Jack: You were lucky. My brother used to live in Seattle, and he lost his phone there.
Elena: Really? When did he live there?
Jack: He lived there for two years, until 2022. He has lived in Denver since then.
Elena: Has he been back?
Jack: Not yet. He hasn't had time.
Elena: Tell him to go. It's a great city.
Jack: I'm going to tell him. And what about the coffee? Did you drink a lot?
Elena: Of course. The best coffee I've ever had.
Jack: I did the laundry last weekend and I made soup. That's all. I haven't done anything interesting since Monday.
Elena: Then come to my place on Saturday. I've already bought the tickets for a concert.
Jack: Great idea!`,
		tr: `Jack: ¡Elena! ¡Ya volviste! ¿Qué tal Seattle?
Elena: Maravilloso, pero llovió cinco días. Allí llueve mucho, ya sabes.
Jack: Sí, ya lo sé. ¿Hiciste algo divertido?
Elena: Muchas cosas. El último día hizo sol y había cincuenta y cinco grados, así que tomé el ferry a Bainbridge Island. Fue lo mejor del viaje, ¡y era mi primera vez en un ferry!
Jack: ¿Nunca? Qué gracioso. ¿Fuiste al mercado de Pike Place?
Elena: Claro. Vi a los trabajadores del pescado. ¡Mientras hacía fotos, un pescado casi me da en la cabeza!
Jack: ¡Ja! ¿Compraste algo?
Elena: Compré una bufanda. Y cometí un gran error: dejé la cartera en el mercado.
Jack: ¡Ay, no! ¿La encontraste?
Elena: ¡Sí! Una mujer corrió detrás de mí. Preguntó: «¿De quién es esta cartera?», y yo dije: «¡Es mía!». Me contó que la vio en una mesa.
Jack: Tuviste suerte. Mi hermano vivía antes en Seattle y allí perdió el teléfono.
Elena: ¿En serio? ¿Cuándo vivió allí?
Jack: Vivió allí dos años, hasta 2022. Vive en Denver desde entonces.
Elena: ¿Ha vuelto?
Jack: Todavía no. No ha tenido tiempo.
Elena: Dile que vaya. Es una gran ciudad.
Jack: Se lo voy a decir. ¿Y el café? ¿Tomaste mucho?
Elena: Por supuesto. El mejor café que he tomado en mi vida.
Jack: Yo lavé la ropa el fin de semana pasado e hice sopa. Eso es todo. No he hecho nada interesante desde el lunes.
Elena: Entonces ven a mi casa el sábado. Ya compré los boletos de un concierto.
Jack: ¡Buena idea!`,
		q: `How long did it rain in Seattle? | one day | *five days | two days || «It rained for five days.» || ¿Cuánto tiempo llovió en Seattle?
What was the weather on the last day? | rainy | *sunny | snowy || «On the last day it was sunny.» || ¿Qué tiempo hizo el último día?
How many degrees was it? | thirty-five | seventy-five | *fifty-five || «Fifty-five degrees.» || ¿Cuántos grados hacía?
Where did Elena take the ferry to? | *to Bainbridge Island | to Pike Place | to Denver || «I took the ferry to Bainbridge Island.» || ¿Adónde fue Elena en ferry?
What does Elena say about ferries? | She takes one every day. | She hates them. | *It was her first time on one. || «It was my first time on a ferry!» || ¿Qué dice Elena de los ferris?
What almost hit Elena's head? | a ball | *a fish | a bird || «A fish almost hit my head!» || ¿Qué casi golpea la cabeza de Elena?
What was Elena doing when it happened? | *taking photos | buying a scarf | eating lunch || «While I was taking photos.» || ¿Qué hacía Elena cuando pasó?
What did she buy? | a hat | a book | *a scarf || «I bought a scarf.» || ¿Qué compró?
What was her mistake? | *She left her wallet at the market. | She lost her phone. | She missed the ferry. || «I left my wallet at the market.» || ¿Cuál fue su error?
Who found the wallet? | a worker | *a woman at the market | Jack's brother || «A woman ran after me.» || ¿Quién encontró la cartera?
What did the woman ask? | What is your name? | *Whose wallet is this? | Where is the market? || «She asked, "Whose wallet is this?"» || ¿Qué preguntó la mujer?
How long did Jack's brother live in Seattle? | *two years | one year | five years || «He lived there for two years.» || ¿Cuánto tiempo vivió el hermano de Jack en Seattle?
Where does Jack's brother live now? | in Seattle | in Chicago | *in Denver || «He has lived in Denver since then.» || ¿Dónde vive ahora el hermano de Jack?
Has he been back to Seattle? | Yes, twice. | Yes, last year. | *No, not yet. || «Not yet. He hasn't had time.» || ¿Ha vuelto a Seattle?
What has Elena already bought? | *tickets for a concert | a scarf | a coat || «I've already bought the tickets for a concert.» || ¿Qué ha comprado ya Elena?`
	}),

	dictation('en_a2_1_dictation', "Historias y experiencias", {
		covers: ['en21.was-were', 'en21.past-regular', 'en21.irregular-1', 'en21.irregular-2', 'en21.past-negative-questions', 'en21.time-past', 'en21.ordinals-dates', 'en21.past-continuous', 'en21.weather', 'en21.perfect-1', 'en21.perfect-2', 'en21.for-since', 'en21.two-objects', 'en21.movement', 'en21.adverbs', 'en21.superlatives', 'en21.used-to', 'en21.possessive-pronouns', 'en21.make-do', 'en21.say-tell'],
		hook: `Escucha y escribe: el pasado suena distinto de como se escribe, y las terminaciones -ed casi no se oyen.`,
		intro: `Veintiséis frases para escribir lo que oyes, con todo el nivel: was y were, el pasado regular e irregular, didn't, ago, el pasado continuo, el presente perfecto, used to y el resto. Las dificultades son tres. Primero, la terminación -ed, que suena t, d o «id» pero se escribe siempre -ed. Segundo, las contracciones (didn't, I've, she's). Tercero, las palabras que suenan igual (two, too, to; their, there; past, passed; write, right). Escucha cada frase tantas veces como quieras y, al corregir, fíjate en las terminaciones.`,
		tips: [
			rule(`-ed se oye t, d o «id»`, `Worked suena «uorkt», played «pleid» y wanted «uóntid», pero las tres se escriben -ed. En el dictado, escucha el verbo, decide si es pasado (por la palabra de tiempo) y escribe -ed. Si hay didn't o did delante, el verbo va sin -ed.`, [[`We worked and she played.`, `Trabajamos y ella jugó.`, `worked,played`], [`I didn't work.`, `No trabajé.`, `didn't work`]], [`Con didn't, el verbo…`, `va sin -ed`, `lleva -ed / lleva -s`, `Didn't ya lleva el pasado.`], { visual: pairs(`suena`, `se escribe`, [[`«uorkt»`, `worked`], [`«pleid»`, `played`], [`«uóntid»`, `wanted`], [`«gon»`, `gone`]], `El oído y la ortografía.`) }),
			rule(`Contracciones y -'s`, `Didn't, wasn't, I've, she's, it's, we've se escuchan rápidas pero llevan apóstrofo. She's puede ser she is o she has: mira la palabra siguiente. She's lived here = has lived. She's tired = is tired.`, [[`I've never seen snow.`, `Nunca he visto nieve.`, `I've never seen`], [`She's lived here since 2015.`, `Vive aquí desde 2015.`, `She's lived`]], [`En «She's lived», 's es…`, `has`, `is / was`, `Después hay un participio: has.`]),
			rule(`Números y fechas`, `Los años y las fechas se escriben en cifras o en letras: 1990 = nineteen ninety; July 4th. En el dictado, escribe lo que oyes: si dicen «seventeen seventy-six», escribe 1776 o las palabras. Ordinales: first, second, third, fourth…`, [[`I was born in nineteen ninety.`, `Nací en 1990.`, `nineteen ninety`], [`It's on July fourth.`, `Es el cuatro de julio.`, `July fourth`]], [`«Fourth» se escribe…`, `fourth`, `forth / fourt`, `Fourth: cuarto, con u.`])
		],
		remember: [`-ed se escribe igual aunque suene t, d o «id».`, `Contracciones con apóstrofo: didn't, I've, she's.`],
		exam: `Escribir al oír frases con pasados y fechas es una tarea habitual de una primera prueba, y lo que haces al apuntar un mensaje o una cita.`,
		s: `I was born in 1990 in Lima. | Nací en 1990 en Lima.
We were at the park last Sunday. | El domingo pasado estuvimos en el parque.
She studied English and stopped at nine. | Estudió inglés y paró a las nueve.
They went to the beach and ate a big lunch. | Fueron a la playa y comieron un almuerzo grande.
I didn't see him at the party. | No lo vi en la fiesta.
Did you buy the tickets yesterday? | ¿Compraste los boletos ayer?
He lost his keys two days ago. | Perdió las llaves hace dos días.
I was walking home when it started to rain. | Caminaba a casa cuando empezó a llover.
It was cold, and it was snowing all morning. | Hacía frío y nevó toda la mañana.
Water freezes at thirty-two degrees Fahrenheit. | El agua se congela a treinta y dos grados Fahrenheit.
Have you ever been to New York? | ¿Has estado alguna vez en Nueva York?
I have never eaten sushi. | Nunca he comido sushi.
We have already finished our homework. | Ya hemos terminado la tarea.
She has lived here since 2015. | Vive aquí desde 2015.
My brother has worked in a hotel for three years. | Mi hermano trabaja en un hotel desde hace tres años.
I went to Paris in 2019. | Fui a París en 2019.
Please give it to me. | Por favor, dámelo.
He drove past the bank and along the river. | Pasó en carro por delante del banco y siguió por el río.
She sings beautifully and speaks English well. | Canta maravillosamente y habla bien inglés.
It's the biggest city in the state. | Es la ciudad más grande del estado.
I used to play soccer every day. | Antes jugaba al fútbol todos los días.
Whose coat is this? – It's mine. | ¿De quién es este abrigo? – Es mío.
She made a mistake and said sorry. | Cometió un error y pidió perdón.
He told me the truth. | Me dijo la verdad.
Independence Day is on July fourth. | El Día de la Independencia es el cuatro de julio.
We talked about the weather for an hour. | Hablamos del tiempo durante una hora.`
	}),
	dictation('en_a2_1_dictation_trip', "Un viaje", {
		covers: ['en21.irregular-1', 'en21.irregular-2', 'en21.past-continuous', 'en21.perfect-1', 'en21.superlatives'],
		hook: `Un viaje contado en veinte frases: verbos irregulares que no se escriben como suenan.`,
		intro: `Veinte frases de alguien que cuenta un viaje: el vuelo, el hotel, lo que vio y lo que salió mal. El reto está en los pasados irregulares, que se escriben de formas inesperadas (bought, caught, thought suenan casi igual al final), en los pares que suenan igual (ate y eight, read en presente y en pasado se escriben igual pero suenan distinto) y en have, que casi desaparece en I've y we've. Escucha cada frase las veces que quieras.`,
		tips: [
			rule(`-ought y -aught`, `Bought, thought, brought y caught, taught terminan con el mismo sonido, «ot». La diferencia está solo en la escritura: buy → bought, think → thought, bring → brought; catch → caught, teach → taught.`, [[`We bought the tickets online.`, `Compramos los boletos por internet.`, `bought`], [`I caught the last train.`, `Tomé el último tren.`, `caught`]], [`El pasado de think se escribe…`, `thought`, `thinked / tought`, `Think → thought, con -ough-.`], { visual: pairs(`presente`, `pasado`, [[`buy`, `bought`], [`think`, `thought`], [`bring`, `brought`], [`catch`, `caught`], [`teach`, `taught`]], `Un mismo sonido, dos escrituras.`) }),
			rule(`Suenan igual`, `Ate (comí) suena como eight (8). Read en pasado suena como red (rojo), pero se escribe igual que en presente. Won (ganó) suena como one. El sentido de la frase te dice cuál es.`, [[`We ate at eight.`, `Comimos a las ocho.`, `ate,eight`], [`I read the map yesterday.`, `Leí el mapa ayer.`, `read`]], [`«Ayer leí un libro»: Yesterday I ____ a book.`, `read`, `red / readed`, `El pasado de read se escribe igual: read.`]),
			rule(`I've, we've, she's`, `En el presente perfecto, have se contrae y casi no se oye: I've been, we've seen. She's puede ser she is o she has: si después viene un participio (been, gone, seen), es has.`, [[`I've never been to Canada.`, `Nunca he estado en Canadá.`, `I've`], [`She's already gone home.`, `Ella ya se fue a casa.`, `She's`]], [`«She's lost her passport»: she's =`, `she has`, `she is / she was`, `Con un participio (lost): she has.`])
		],
		remember: [`bought, thought, brought; caught, taught.`, `I've y we've casi no se oyen, pero se escriben.`],
		exam: `Escribir lo que alguien cuenta en pasado, con sus verbos irregulares, es una prueba clásica de un nivel elemental alto.`,
		s: `Last summer we flew to Denver. | El verano pasado volamos a Denver.
We bought the tickets two months ago. | Compramos los boletos hace dos meses.
The flight left at eight in the morning. | El vuelo salió a las ocho de la mañana.
It was raining when we arrived. | Estaba lloviendo cuando llegamos.
We took a taxi to the hotel. | Tomamos un taxi al hotel.
I thought the room was too small. | Pensé que la habitación era demasiado pequeña.
We ate at a little restaurant near the station. | Comimos en un restaurante pequeño cerca de la estación.
My sister caught a cold on the second day. | Mi hermana se resfrió el segundo día.
While she was sleeping, I went for a walk. | Mientras ella dormía, salí a caminar.
I saw the mountains for the first time. | Vi las montañas por primera vez.
It was the most beautiful view of the trip. | Fue la vista más hermosa del viaje.
We didn't have time to visit the museum. | No tuvimos tiempo de visitar el museo.
Did you bring your camera? | ¿Trajiste tu cámara?
I've never been so tired in my life. | Nunca he estado tan cansado en mi vida.
Have you ever lost your passport? | ¿Alguna vez has perdido tu pasaporte?
We've already seen the photos. | Ya vimos las fotos.
I used to hate long trips. | Antes odiaba los viajes largos.
She told me the story yesterday. | Ella me contó la historia ayer.
We stayed there for a week. | Nos quedamos allí una semana.
It was the best vacation we have ever had. | Fueron las mejores vacaciones que hemos tenido.`
	}),

	converse('en_a2_1_speak_check', "Cuéntame tu último viaje", {
		covers: ['en21.past-regular', 'en21.irregular-1', 'en21.irregular-2', 'en21.past-negative-questions', 'en21.time-past', 'en21.was-were'],
		hook: `Una ronda corta: cuenta adónde fuiste en tu último viaje, con quién, qué hiciste y qué tal estuvo.`,
		intro: `Una comprobación corta de lo que ya sabes contar. Una IA que tú elijas hace de un compañero curioso: copias el mensaje, hablas en voz alta y vuelves con la puntuación. Te pregunta por tu último viaje: adónde fuiste, cuándo, con quién, qué hiciste y cómo fue el tiempo. Tú puedes preguntar también. Usa el pasado simple, y was y were para el tiempo y los lugares. Las respuestas cortas valen; si no entiendes, usa «Slower, please» o «Can you repeat that?», que siempre están permitidos.`,
		tips: [
			rule(`Una frase de pasado completa`, `Responde con una frase entera en pasado: I went to Chicago last winter. We stayed for a week. It was very cold. Una palabra sola («Chicago») no enseña el verbo. Cada frase lleva sujeto, verbo en pasado y un dato.`, [[`I went to Chicago last winter.`, `Fui a Chicago el invierno pasado.`, `went`], [`We stayed for a week.`, `Nos quedamos una semana.`, `stayed`]], [`«Fui a Chicago» se dice…`, `I went to Chicago.`, `I go to Chicago last year. / I goed to Chicago.`, `Go en pasado: went.`], { visual: { kind: `moves`, caption: `Cuenta el viaje en cinco pasos.`, moves: [{ label: `Dónde y cuándo`, de: [`I went to … last …`] }, { label: `Con quién`, de: [`I went with my …`] }, { label: `Qué hiciste`, de: [`We visited … and ate …`] }, { label: `El tiempo`, de: [`It was … and …`] }, { label: `Tu opinión`, de: [`It was the best … ever.`] }] } }),
			rule(`Didn't, did y las palabras de tiempo`, `Para decir lo que no hiciste: I didn't visit the museum. Para preguntar: Did you like it? Y usa ago, last y in: two years ago, last summer, in July. Es lo que hace que tu pasado suene claro.`, [[`I didn't visit the museum.`, `No visité el museo.`, `didn't visit`], [`We went there two years ago.`, `Fuimos allí hace dos años.`, `two years ago`]], [`«No vi nada»:`, `I didn't see anything.`, `I didn't saw anything. / I not see anything.`, `Didn't + verbo base.`]),
			rule(`Pide ayuda y devuelve la pregunta`, `Si no entiendes: Slower, please. Can you repeat that? Para devolver la pregunta: And you? Have you ever been to…? Devolver la pregunta mantiene la conversación y te da tiempo para pensar.`, [[`Can you repeat that, please?`, `¿Puedes repetirlo, por favor?`, `Can you repeat that`], [`And you? Have you ever been there?`, `¿Y tú? ¿Has estado allí alguna vez?`, `And you,Have you ever been`]], [`Para pedir que hablen más despacio:`, `Slower, please.`, `Faster, please. / Louder, please.`, `Slower es «más despacio».`])
		],
		vocab: `a trip = viaje
a vacation = vacaciones
last summer = el verano pasado
two years ago = hace dos años
to visit = visitar
to stay = quedarse, alojarse
a hotel = hotel
the weather = el tiempo
a beach = playa
to take photos = hacer fotos
Slower, please. = Más despacio, por favor.`,
		remember: [`Frases enteras en pasado: I went…, We stayed…, It was…`, `Slower, please. Can you repeat that? And you?`],
		exam: `Contar un viaje reciente con orden y en pasado es la tarea oral más típica de una prueba de nivel elemental.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 5, minExchanges: 5,
		topic: `Una ronda rápida con un compañero curioso: cuento adónde fui en mi último viaje, cuándo, con quién, qué hice y cómo fue el tiempo.`,
		practisePoints: [`Pasado simple: I went, we stayed, I didn't…`, `Palabras de tiempo: last summer, two years ago, in July`, `Was / were para el tiempo y los lugares: It was cold. The hotel was nice.`],
		scoringCriteria: [`usa el pasado simple, regular e irregular, en las frases sobre el viaje`, `didn't + verbo base para lo que no hizo`, `usa al menos dos palabras de tiempo (ago, last, in…)`, `la respuesta corresponde a la pregunta`, `hace al menos una pregunta de vuelta`],
		targetVocabulary: [`I went to`, `we stayed`, `It was`, `last summer`, `two years ago`, `Can you repeat that?`],
		priorityErrors: [`goed / eated: forma irregular mal formada`, `didn't con el verbo en pasado (I didn't went)`, `ago antes del tiempo (ago two years)`]
	}),

	converse('en_a2_1_speak_conversation', "Contar una historia", {
		covers: ['en21.past-continuous', 'en21.when-while', 'en21.perfect-1', 'en21.perfect-2', 'en21.perfect-vs-past', 'en21.used-to', 'en21.for-since'],
		hook: `Cuéntale a alguien una experiencia: qué estabas haciendo, qué pasó de repente y qué dijiste.`,
		intro: `Una conversación de verdad, con una IA de tu elección como interlocutora: copias un mensaje ya preparado, hablas en voz alta y vuelves con la puntuación. La situación es una cena con amigos nuevos, donde alguien dice: «Cuéntame algo que te pasó». Cuentas una historia con fondo (I was walking home…) y hecho (…when I saw…), hablas de tus experiencias (I have never…, I have lived here since…) y de cómo eran las cosas antes (I used to…). Las respuestas cortas valen y «Slower, please» está siempre permitido.`,
		tips: [
			rule(`Fondo, hecho, final`, `Una buena historia tiene tres partes: el fondo (I was walking home), el hecho (when I saw a wallet) y el final (so I called the owner). Usa while o when para unir las dos primeras, y so o then para el final.`, [[`I was walking when I saw a deer.`, `Caminaba cuando vi un ciervo.`, `was walking,saw`], [`Then I took a photo.`, `Luego hice una foto.`, `Then`]], [`Mientras cocinaba, sonó el teléfono:`, `While I was cooking, the phone rang.`, `While I cooked, the phone was ringing. / While I was cooked, the phone rang.`, `While + pasado continuo para la acción larga.`], { visual: { kind: `moves`, caption: `Las tres partes de una historia.`, moves: [{ label: `Fondo`, de: [`I was walking home along the river.`] }, { label: `Hecho`, de: [`…when I saw a wallet.`] }, { label: `Final`, de: [`So I called the owner.`] }] } }),
			rule(`Experiencia o detalle`, `Una experiencia lleva presente perfecto: I have never seen snow. Un detalle con fecha lleva pasado simple: I saw snow in 2019. Empieza con una y sigue con el otro: Have you ever…? Yes, I have. I went…`, [[`I've been to Chicago. I went there in 2019.`, `He estado en Chicago. Fui en 2019.`, `I've been,I went`], [`I have lived here since 2020.`, `Vivo aquí desde 2020.`, `have lived,since`]], [`Con «in 2019» uso…`, `el pasado simple`, `el presente perfecto / el futuro`, `Un año terminado pide pasado simple.`]),
			rule(`Cuando no sabes una palabra`, `Si no sabes una palabra, rodéala: It's a thing for … / It's like a … / How do you say … in English? Pedir ayuda es parte de hablar. No te quedes callado: sigue la historia con otras palabras.`, [[`How do you say «cartera» in English?`, `¿Cómo se dice «cartera» en inglés?`, `How do you say`], [`It's a small bag for money.`, `Es una bolsa pequeña para el dinero.`, `It's a small bag`]], [`Para pedir una palabra:`, `How do you say … in English?`, `How say you …? / What is … in English say?`, `How do you say … es la frase fija.`])
		],
		vocab: `a story = historia
an experience = experiencia
suddenly = de repente
then = luego
so = así que
at that moment = en ese momento
a dinner = cena
a friend = amigo
to happen = pasar, ocurrir
funny = gracioso
strange = extraño
Slower, please. = Más despacio, por favor.`,
		remember: [`Fondo (was + -ing) + hecho (pasado simple): I was … when I saw …`, `Experiencia = perfecto; detalle con fecha = pasado simple.`],
		exam: `Contar una experiencia personal con orden, con el tiempo verbal adecuado, es el centro de una prueba oral de nivel elemental.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 5,
		topic: `Una cena con amigos nuevos: cuento una historia que me pasó (qué estaba haciendo, qué pasó de repente y cómo terminó), hablo de mis experiencias y de cómo eran las cosas antes.`,
		practisePoints: [`Contar con pasado continuo y simple: I was walking when I saw…`, `Experiencias: I have never…, Have you ever…? y los detalles en pasado simple`, `Cómo eran las cosas: I used to…, since y for`, `Preguntar de vuelta: And you? What happened next?`],
		scoringCriteria: [`usa el pasado continuo para el fondo y el pasado simple para el hecho`, `distingue presente perfecto (experiencia) de pasado simple (fecha)`, `usa when o while correctamente`, `usa for o since con el presente perfecto al menos una vez`, `hace al menos dos preguntas de vuelta`],
		targetVocabulary: [`I was walking when`, `suddenly`, `I have never`, `I used to`, `since`, `And you?`],
		priorityErrors: [`present perfect con una fecha terminada (I have gone yesterday)`, `while con un hecho corto`, `I live here since… en vez de I have lived`]
	}),

	write('en_a2_1_write_trip', "Un mensaje sobre un viaje", {
		covers: ['en21.past-regular', 'en21.irregular-1', 'en21.irregular-2', 'en21.time-past', 'en21.was-were', 'en21.superlatives', 'en21.adverbs'],
		hook: `Escribe a un amigo sobre tu último viaje o fin de semana: qué hiciste, cómo fue y cuál fue lo mejor.`,
		intro: `Un amigo te escribe: «¿Qué tal tu fin de semana?». Escribe un mensaje de seis o siete frases sobre tu último viaje o fin de semana, en la aplicación; después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. Usa el pasado simple, palabras de tiempo (last weekend, two days ago, on Saturday), was y were para el tiempo y los lugares, y al menos un superlativo. No traduzcas palabra por palabra del español: usa las frases que has practicado.`,
		tips: [
			rule(`Un orden para el mensaje`, `Un mensaje así sigue un camino: saludo, adónde fuiste, con quién, qué hiciste (dos o tres cosas), el tiempo o el lugar (was / were), qué fue lo mejor (superlativo) y un cierre. Una frase por paso.`, [[`Last weekend I went to the lake with my sister.`, `El fin de semana pasado fui al lago con mi hermana.`, `Last weekend,went`], [`It was the best trip of the year.`, `Fue el mejor viaje del año.`, `the best`]], [`Para empezar un mensaje:`, `Hi Ana! How are you?`, `Hello Ana, how do you do? / Hi Ana, how you are?`, `Hi + nombre + How are you?`], { visual: { kind: `moves`, caption: `El camino del mensaje.`, moves: [{ label: `Saludo`, de: [`Hi …! How are you?`] }, { label: `Adónde y con quién`, de: [`Last weekend I went to … with …`] }, { label: `Qué hiciste`, de: [`We visited … and ate …`] }, { label: `El tiempo y lo mejor`, de: [`It was … The best part was …`] }, { label: `Cierre`, de: [`Write soon! / See you!`] }] } }),
			rule(`Revisa tres cosas`, `Antes de enviar: (1) todos los verbos en pasado, (2) las formas irregulares correctas (went, ate, saw: nada de goed), (3) didn't + verbo base. Un texto breve y claro vale más que uno largo con errores.`, [[`We didn't go to the museum.`, `No fuimos al museo.`, `didn't go`], [`I ate tacos and saw a movie.`, `Comí tacos y vi una película.`, `ate,saw`]], [`Cuál es correcta:`, `I saw a deer.`, `I seed a deer. / I have saw a deer.`, `See en pasado: saw.`], { kind: `warning` }),
			rule(`Un cierre natural`, `Para terminar un mensaje a un amigo: Write soon! See you on Saturday! Talk to you later! Con alguien formal: Best wishes, o Best regards. Y firma con tu nombre.`, [[`Write soon! Love, Ana`, `¡Escríbeme pronto! Un abrazo, Ana`, `Write soon`], [`See you on Saturday!`, `¡Nos vemos el sábado!`, `See you on`]], [`Para despedirte de un amigo:`, `See you soon!`, `Goodbye of you! / I see you soon!`, `See you soon! es la frase fija.`])
		],
		vocab: `a message = mensaje
a weekend = fin de semana
a trip = viaje
a hotel = hotel
a beach = playa
a museum = museo
the weather = el tiempo
the best part = lo mejor
last weekend = el fin de semana pasado
two days ago = hace dos días
See you soon! = ¡Hasta pronto!`,
		remember: [`Todo en pasado: went, ate, saw, was, were.`, `didn't + verbo base; superlativo: the best.`],
		exam: `Escribir un mensaje corto a un amigo contando un viaje, con orden y en pasado, es una de las tareas habituales de una prueba escrita de nivel elemental.`
	}, {
		topic: `Escribe un mensaje a un amigo sobre tu último viaje o fin de semana: adónde fuiste, con quién, qué hiciste, cómo fue el tiempo, qué no hiciste y cuál fue lo mejor.`,
		practisePoints: [`pasado simple regular e irregular`, `was / were para el tiempo y los lugares`, `ago, last o in con el pasado`, `un superlativo (the best…)`, `didn't + verbo base`],
		scoringCriteria: [`aparecen al menos seis de los datos pedidos`, `cada dato es una frase completa en pasado`, `los verbos irregulares están bien formados`, `usa al menos una palabra de tiempo (last, ago, on, in)`, `usa didn't + verbo base al menos una vez`],
		targetVocabulary: [`last weekend`, `I went to`, `we visited`, `It was`, `the best`, `I didn't`, `See you soon`],
		priorityErrors: [`goed / eated: forma irregular mal formada`, `I didn't went`, `present perfect con una fecha terminada`],
		charMin: 220, charMax: 700
	}),
	write('en_a2_1_write_before_now', "Antes y ahora", {
		covers: ['en21.used-to', 'en21.perfect-1', 'en21.for-since', 'en21.past-regular', 'en21.perfect-vs-past'],
		hook: `Cómo era tu vida hace diez años y cómo es hoy: seis frases con used to, for y since.`,
		intro: `Un amigo al que no ves desde hace años te escribe: «What's new? How has your life changed?». Contesta con seis o siete frases en la aplicación; después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. Cuenta qué hacías antes y ya no haces (used to), desde cuándo vives o trabajas donde estás (for, since) y una cosa que has hecho y otra que nunca has hecho. Recuerda: si dices cuándo pasó, es pasado simple; si no lo dices, presente perfecto.`,
		tips: [
			rule(`Used to: antes sí, ahora no`, `Used to + verbo base habla de un hábito o un estado del pasado que ya no existe: I used to live with my parents. En negativa y en pregunta, sin -d: I didn't use to cook.`, [[`I used to play soccer every weekend.`, `Antes jugaba fútbol todos los fines de semana.`, `used to play`], [`I didn't use to like coffee.`, `Antes no me gustaba el café.`, `didn't use to`]], [`«Antes vivía en Lima»:`, `I used to live in Lima.`, `I use to live in Lima. / I was used to live in Lima.`, `Un estado del pasado que ya no existe: used to + verbo base.`], { visual: pairs(`antes`, `ahora`, [[`I used to live in Lima`, `I live in Quito`], [`I used to smoke`, `I don't smoke anymore`], [`I didn't use to cook`, `I cook every day`]], `Antes y ahora.`) }),
			rule(`For y since: desde cuándo`, `Con el presente perfecto, for da la duración (for three years) y since el punto de partida (since 2020, since March). El español usa el presente («vivo aquí desde…»); el inglés, el presente perfecto.`, [[`I have lived here for three years.`, `Vivo aquí desde hace tres años.`, `have lived,for`], [`I have worked at the bank since 2021.`, `Trabajo en el banco desde 2021.`, `have worked,since`]], [`«Vivo aquí desde 2019»:`, `I have lived here since 2019.`, `I live here since 2019. / I have lived here for 2019.`, `Desde un punto del pasado hasta hoy: presente perfecto + since.`], { kind: `warning` }),
			rule(`¿Dices cuándo? Pasado simple`, `Con una fecha o un momento terminado (in 2019, last year, two years ago) va el pasado simple: I moved here in 2019. Sin momento, para hablar de experiencias, el presente perfecto: I have never lived alone.`, [[`I moved to a new city two years ago.`, `Me mudé a otra ciudad hace dos años.`, `moved,ago`], [`I have never had a dog.`, `Nunca he tenido perro.`, `have never had`]], [`I ____ my job last year.`, `changed`, `have changed / used to change`, `Last year es un momento terminado: pasado simple.`])
		],
		vocab: `to change = cambiar
to move = mudarse
to grow up = crecer
to get married = casarse
a neighborhood = barrio
a job = trabajo
alone = solo
still = todavía
anymore = ya no
ten years ago = hace diez años
since then = desde entonces
these days = hoy en día`,
		remember: [`Used to + verbo base: antes sí, ahora no.`, `For + duración, since + punto de partida, con have + participio.`],
		exam: `Comparar el pasado con el presente es una tarea de escritura habitual en un nivel elemental alto: pide tres tiempos en un solo texto.`
	}, {
		topic: `Escribe a un amigo cómo ha cambiado tu vida en los últimos diez años: dónde vivías y dónde vives ahora, qué hacías antes y ya no haces, desde cuándo estás en tu casa o en tu trabajo, una cosa que has hecho en estos años y una que nunca has hecho.`,
		practisePoints: [`used to + verbo base`, `presente perfecto con for o since`, `pasado simple con ago, last o in + año`, `never con el presente perfecto`, `still o anymore`],
		scoringCriteria: [`hay al menos dos frases con used to`, `hay al menos una frase con for o since y presente perfecto`, `los hechos con fecha van en pasado simple`, `los participios irregulares están bien formados`],
		targetVocabulary: [`I used to`, `I have lived`, `for … years`, `since`, `ago`, `I have never`, `anymore`],
		priorityErrors: [`presente simple con since (I live here since)`, `use to sin -d en afirmativa`, `presente perfecto con una fecha terminada`],
		charMin: 200, charMax: 700
	}),

];

export const deck = {
	id: 'en_a2_1_vocabulary',
	extra: `a story = historia
a trip = viaje
a journey = travesía
an adventure = aventura
a memory = recuerdo
an accident = accidente
a surprise = sorpresa
a mistake = error
a problem = problema
a secret = secreto
a gift = regalo
a ticket = boleto
a passport = pasaporte
a farm = granja
a village = pueblo
a castle = castillo
a bridge = puente
a tunnel = túnel
a harbor = puerto
a storm = tormenta
a thunderstorm = tormenta eléctrica
a temperature = temperatura
a season = estación
to decide = decidir
to forget = olvidar
to remember = recordar
to arrive = llegar
to return = volver
to wake up = despertarse
to fall asleep = quedarse dormido
to laugh = reír
to cry = llorar
to find out = enterarse
to give up = rendirse
suddenly = de repente
finally = por fin
afterwards = después
meanwhile = mientras tanto
once = una vez
twice = dos veces
never = nunca`
};

export const scenes = {
	en_a2_1_listen_weekend: 'two coworkers talking by a coffee machine in a sunny office on Monday morning, one with a paint-stained hand and a small blue paint can on the desk, the other holding a fishing hat',
	en_a2_1_read_postit: 'a cheerful 1970s office table with a stack of small yellow sticky notes, a small bottle of glue, a songbook with yellow paper bookmarks sticking out of its pages, and a man in a sweater smiling at the notes',
	en_a2_1_read_fourth: 'a sunny town parade on the Fourth of July with children waving small flags, a marching band in blue uniforms, bunting on a brick building, and colorful fireworks beginning in a blue evening sky behind the rooftops',
	en_a2_1_listen_wallet: 'a rainy evening along a river path with a young woman in a raincoat holding an umbrella and looking at a brown leather wallet on a wooden bench, wet street lamps glowing, a small kettle steaming in a warm kitchen window in the background',
	en_a2_1_listen_picnic: 'two friends on a phone call, one looking at a weather forecast on a phone screen with a cloudy sky outside the window, a picnic basket with a blanket, sandwiches and an umbrella on the table',
	en_a2_1_read_parks: 'a retired woman with gray hair standing beside an old blue van at a viewpoint in a national park, a steaming geyser in the distance, tall pine trees, a paper map and a backpack on the van hood, afternoon light',
	en_a2_1_listen_interview: 'a bright hotel office with a woman in a blazer sitting across a desk from a young man in a shirt and tie, a computer screen with a booking calendar, a potted plant and a hotel key rack on the wall behind them',
	en_a2_1_read_route66: 'an old two-lane desert highway at sunset with a vintage diner and a gas station on the side, a classic blue car driving along the road with an elderly man at the wheel and a young woman smiling beside him, red rock hills in the distance',
	en_a2_1_read_records: 'a collage landscape of American extremes: a very tall redwood tree in a forest, a deep blue lake in a mountain crater, and a skyscraper behind a river with small boats, a hiker looking up at the tree',
	en_a2_1_listen_grandpa: 'a warm living room with an elderly man in a cardigan sitting in an armchair and a teenage girl on the sofa listening, an old black rotary telephone on a shelf, framed old photos and a loaf of fresh bread on a table',
	en_a2_1_read_liberty: 'a harbor in the late afternoon with a ferry crossing the water toward a large green copper statue of a woman holding a torch on a stone pedestal, seagulls in the sky and visitors on the ferry deck taking photos',
	en_a2_1_listen_review: 'two friends at a small cafe table with coffee cups, a woman showing photos of a ferry and a busy fish market on her phone, a scarf on the chair beside her, a man laughing across the table'
};
