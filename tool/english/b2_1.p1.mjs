// English B2.1 · Turning points, first half. See BRIEF.md, BRIEF_B1.md and BRIEF_B2.md.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs } from './lib.mjs';

const EXAM_READ = `Leer un texto largo sobre un hecho o un tema de actualidad, entender la idea principal y lo que el autor da a entender sin decirlo es una tarea habitual de las pruebas de lectura de nivel intermedio alto.`;
const EXAM_LISTEN = `Seguir una conversación natural, captar los datos y entender la actitud y la intención de quien habla es una tarea típica de comprensión oral de nivel intermedio alto.`;

export const quizzes = [
	fill('en_b2_1_past_perfect_continuous', 'Past perfect continuous', {
		covers: ['enb21.past-perfect-continuous'],
		hook: `«Llevaba cuarenta minutos esperando cuando llegó el autobús»: el español usa «llevaba + gerundio»; el inglés tiene una forma propia, had been waiting.`,
		intro: `Ya conoces el present perfect continuous (I've been waiting) y el past perfect (I had left). El past perfect continuous los junta: had been + verbo en -ing. Cuenta cuánto tiempo llevaba pasando algo antes de otro momento del pasado: «llevaba tres años trabajando allí cuando me ascendieron», o por qué algo estaba como estaba: «tenía los ojos rojos porque había estado llorando». Es el present perfect continuous contado desde el pasado: un paso atrás. En español no hay un tiempo exacto; se traduce con «llevaba + gerundio» o «había estado + gerundio».`,
		tips: [
			rule(`Had been + -ing`, `Se forma con had + been + verbo en -ing, igual para todas las personas: I had been, she had been, they had been. Negativa: hadn't been waiting. Pregunta: Had you been waiting long? Describe una acción que empezó antes de un momento del pasado y seguía hasta él (o acababa de parar).`, [[`When Ana called, I had been sleeping for an hour.`, `Cuando Ana llamó, yo llevaba una hora durmiendo.`, `had been sleeping`], [`They hadn't been talking, so the room was silent.`, `No habían estado hablando, así que la sala estaba en silencio.`, `hadn't been talking`]], [`«Llevaba horas trabajando»: She ____ for hours.`, `had been working`, `has been working / was been working`, `Antes de un momento del pasado: had been + -ing.`], { trap: `«I had been to wait» y «I was been waiting» están mal: la forma es siempre had been + verbo en -ing.`, visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.6, label: `9:00`, de: `We start waiting.` }, { at: -1.2, label: `9:40`, de: `The bus comes.` }, { at: -0.6, label: `after`, de: `We had been waiting for forty minutes.` }] } }),
			rule(`Es el present perfect continuous, un paso atrás`, `Si cuentas desde ahora, usas have been -ing; si cuentas desde un momento del pasado, ese tiempo da un paso atrás y pasa a had been -ing. Lo mismo ocurre en el reported speech: «I've been waiting» se cuenta como she said she had been waiting.`, [[`I've been waiting for an hour.`, `Llevo una hora esperando.`, `I've been waiting`], [`She said she had been waiting for an hour.`, `Dijo que llevaba una hora esperando.`, `had been waiting`]], [`Contado desde el pasado: When he arrived, I ____ for an hour.`, `had been waiting`, `have been waiting / am waiting`, `Desde un momento pasado: had been + -ing.`], { visual: pairs(`desde ahora`, `desde el pasado`, [[`I've been working here for years.`, `I had been working there for years when I quit.`], [`She's been crying.`, `Her eyes were red: she had been crying.`], [`How long have you been driving?`, `How long had you been driving when the car stopped?`]], `Un paso atrás en el tiempo.`) }),
			rule(`Causa y resultado visible`, `Se usa también para explicar por qué algo estaba así en el pasado: la acción acababa de terminar y se veía el resultado. His hands were dirty. He had been fixing the car. La acción larga explica la escena.`, [[`The floor was wet. Someone had been cleaning.`, `El suelo estaba mojado. Alguien había estado limpiando.`, `had been cleaning`], [`Mia was out of breath. She had been running.`, `Mia estaba sin aliento. Había estado corriendo.`, `had been running`]], [`Tenía las manos cubiertas de harina: ____ bread.`, `he had been baking`, `he has been baking / he is baking`, `Una acción reciente que explica la escena pasada.`]),
			rule(`Simple o continuo`, `Si importa cuánto duró o que la acción estaba en curso, usa had been -ing. Si importa el resultado, cuántas veces o que terminó, usa had + participio: had written eleven emails, had read the book twice. Los verbos de estado (know, own, like, believe) nunca van en continuo: had known, no «had been knowing».`, [[`By lunch she had answered twelve calls.`, `Para la hora de comer había contestado doce llamadas.`, `had answered`], [`I had never believed in ghosts.`, `Nunca había creído en los fantasmas.`, `had never believed`]], [`Con un número: By six, he ____ four pizzas.`, `had made`, `had been making / has been making`, `Un número cuenta un resultado: past perfect simple.`], { visual: pairs(`had been + -ing`, `had + participio`, [[`How long: she had been driving for hours.`, `How many: she had driven 300 miles.`], [`En curso: I had been reading all day.`, `Terminado: I had read the whole book.`], [`—`, `Estado: I had never doubted him.`]], `Duración o resultado.`) })
		],
		recall: [`I've been waiting for an hour. (B1.1: present perfect continuous)`, `I had been waiting for an hour when she came. (hoy: un paso atrás)`],
		remember: [`had been + -ing: lo que llevaba pasando antes de otro momento del pasado, o la causa de lo que se ve.`, `Un número o algo terminado pide had + participio; los verbos de estado no van en continuo.`],
		vocab: `a delay = retraso
a promotion = ascenso
exhausted = agotado
out of breath = sin aliento
flour = harina
a shift = turno
to quit = dejar (un trabajo)
to knit = tejer
a marathon = maratón
a landlord = casero
to stay up = quedarse despierto
for hours = durante horas`,
		table: { columns: [`forma`, `significado`, `ejemplo`], rows: [[`had been + -ing`, `llevaba haciendo (antes de otro momento)`, `I had been waiting for an hour.`], [`hadn't been + -ing`, `no llevaba haciendo`, `We hadn't been sleeping well.`], [`Had you been + -ing?`, `¿llevabas haciendo?`, `Had you been working long?`], [`had + participio`, `resultado o número`, `I had read two chapters.`]] },
		context: [`When I finally reached the lake, I was exhausted. I had been hiking since dawn, and my boots were soaked because it had been raining all morning. A man was fishing there. He told me he had been waiting for a bite for three hours.`, `Cuando por fin llegué al lago, estaba agotado. Llevaba caminando desde el amanecer y tenía las botas empapadas porque había estado lloviendo toda la mañana. Un hombre pescaba allí. Me dijo que llevaba tres horas esperando a que picara un pez.`],
		mistakes: [[`When I arrived, she was waiting since an hour.`, `When I arrived, she had been waiting for an hour.`, `Con una duración antes de un momento pasado: had been + -ing, y for, no since + hora.`], [`We had been knowing each other for years.`, `We had known each other for years.`, `Know es un verbo de estado: no va en continuo.`]],
		s: `When the bus finally came, we ____ for forty minutes. | had been waiting | have been waiting, were wait, had be waiting | Cuando por fin llegó el autobús, llevábamos cuarenta minutos esperando. | Duración antes de un momento pasado: had been + -ing.
Her eyes were red because she ____. | had been crying | has been crying, cries, was been crying | Tenía los ojos rojos porque había estado llorando. | Una acción reciente explica lo que se ve: had been + -ing.
By the time Ravi quit, he ____ at the same company for eleven years. | had been working | has been working, was been working, works | Para cuando Ravi renunció, llevaba once años en la misma empresa. | Duración con for hasta un momento pasado: had been + -ing.
By noon she ____ eleven emails. | had written | had been writing, has written, was written | Para el mediodía había escrito once correos. | Un número cuenta un resultado: had + participio, no continuo.
We ____ each other for years before we became business partners. | had known | had been knowing, have known, were knowing | Nos conocíamos desde hacía años antes de ser socios. | Know es un verbo de estado: had known, nunca continuo.
The smell of onions filled the house. Somebody ____ in the kitchen. | had been cooking | has been cooking, cooks, is been cook | El olor a cebolla llenaba la casa. Alguien había estado cocinando en la cocina. | Una acción reciente deja una señal en el pasado: had been + -ing.
Ben looked terrible. I asked him what he ____ all night. | had been doing | does, was been doing, had be doing | Ben tenía un aspecto horrible. Le pregunté qué había estado haciendo toda la noche. | Reported speech: un paso atrás, had been + -ing.
How long ____ for the company before they promoted you? | had you been working | - | ¿Cuánto tiempo llevabas trabajando en la empresa antes de que te ascendieran? | Pregunta: had + sujeto + been + -ing. | tiles: had, you, been, working, have, are
Lena's hands were covered in paint. She ____ the fence. | had been painting | has been painting, paints, was been paint | Las manos de Lena estaban cubiertas de pintura. Había estado pintando la cerca. | El resultado se ve en el pasado: had been + -ing.
When the police arrived, the thieves ____ already. | had left | had been leaving, have left, were left | Cuando llegó la policía, los ladrones ya se habían ido. | Un hecho terminado con already: had + participio.
Tom ____ the novel for three years when his editor finally called. | had been writing | has been writing, wrote, is writing | Tom llevaba tres años escribiendo la novela cuando por fin llamó su editora. | Duración antes de un momento pasado: had been + -ing.
I ____ about quitting for months before I told my boss. | had been thinking | have been thinking, am thinking, had be thinking | Llevaba meses pensando en renunciar antes de decírselo a mi jefa. | Duración (for months) hasta un momento pasado: had been + -ing.
The neighbors were angry. The dog ____ all night. | had been barking | has been barking, was bark, is barking | Los vecinos estaban enojados. El perro había estado ladrando toda la noche. | La causa que se ve en el pasado: had been + -ing.
By the time the movie came out, I ____ the novel twice. | had read | had been reading, have read, was reading | Para cuando se estrenó la película, yo había leído la novela dos veces. | Twice cuenta las veces: had + participio.
She told me she ____ for me at the wrong entrance for twenty minutes. | had been waiting | is waiting, waits, had be waiting | Me dijo que llevaba veinte minutos esperándome en la entrada equivocada. | Reported speech: un paso atrás, had been + -ing.
They ____ the house for six years when the market collapsed. | had been renting | have been renting, were rented, rent | Llevaban seis años alquilando la casa cuando se hundió el mercado. | Duración antes de un momento pasado: had been + -ing.
He was proud of himself: he ____ the marathon three times. | had finished | had been finishing, has finished, was finished | Estaba orgulloso: había terminado el maratón tres veces. | Three times cuenta las veces: had + participio.
Why was the kitchen so hot? – My sister ____ since six. | had been cooking | has been cooking, cooks, was been cook | ¿Por qué hacía tanto calor en la cocina? – Mi hermana llevaba cocinando desde las seis. | Se explica una escena pasada: had been + -ing, con since.
It was a big surprise. I ____ about that company until my friend mentioned it. | hadn't heard | haven't heard, hadn't been hearing, didn't been heard | Fue una gran sorpresa. No había oído hablar de esa empresa hasta que mi amigo la mencionó. | Hear no es una acción larga en curso: hadn't heard.
The singer's voice was weak. She ____ for three hours without a break. | had been rehearsing | has been rehearsing, rehearses, was been rehearse | La voz de la cantante estaba débil. Llevaba tres horas ensayando sin descanso. | La duración explica el resultado: had been + -ing.`
	}),
	fill('en_b2_1_future_in_past', 'The future seen from the past', {
		covers: ['enb21.future-in-past'],
		hook: `«Iba a llamarte, pero se me acabó la batería» y «el tren estaba a punto de salir»: el inglés tiene fórmulas fijas para hablar del futuro desde el pasado.`,
		intro: `Cuando cuentas algo pasado, a veces necesitas hablar de lo que en aquel momento todavía era futuro: lo que ibas a hacer, lo que estaba a punto de ocurrir, lo que alguien sabía que pasaría. El español usa «iba a», «estaba a punto de» o el condicional («sabía que llamaría»). El inglés pone la forma de futuro un paso atrás: am going to pasa a was going to, will pasa a would. Con ellas cuentas planes que no se cumplieron, momentos justo antes de un hecho y predicciones de una historia: I was going to call you. The train was about to leave. She knew he would help.`,
		tips: [
			rule(`Was / were going to + verbo`, `Se usa para un plan o una intención del pasado, y casi siempre sugiere que no se cumplió: I was going to call you, but I fell asleep (iba a llamarte, pero…). La forma es was / were + going to + verbo base, igual que el going to del presente pero en pasado.`, [[`We were going to buy a house, but prices went up.`, `Íbamos a comprar una casa, pero subieron los precios.`, `were going to buy`], [`She wasn't going to tell anyone.`, `No iba a decírselo a nadie.`, `wasn't going to tell`]], [`«Iba a ayudarte»: I ____ help you.`, `was going to`, `am going to / will`, `Un plan del pasado: was going to + verbo base.`], { trap: `«I was going to called you» y «I was going to calling you» están mal: después de going to va el verbo base (call).`, visual: pairs(`ahora`, `visto desde el pasado`, [[`I'm going to call you.`, `I was going to call you.`], [`She's going to quit.`, `She was going to quit.`], [`They're going to move.`, `They were going to move.`], [`It will rain.`, `I thought it would rain.`]], `El futuro da un paso atrás.`) }),
			rule(`Was / were about to + verbo`, `Was about to significa «estaba a punto de»: el hecho estaba por ocurrir, a segundos. Suele ir con when: I was about to leave when the phone rang. A diferencia de was going to, no habla de un plan sino de un momento muy cercano.`, [[`The movie was about to start.`, `La película estaba a punto de empezar.`, `was about to start`], [`I was about to open the door when it opened.`, `Estaba a punto de abrir la puerta cuando se abrió.`, `was about to open`]], [`«Estaban a punto de irse»: They ____ leave.`, `were about to`, `was going / are about to`, `Con they va were: were about to + verbo base.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.4, label: `then`, de: `We were about to leave.` }, { at: -1.6, label: `suddenly`, de: `The phone rang.` }, { at: -0.6, label: `then`, de: `We stayed.` }] } }),
			rule(`Would: lo que iba a pasar, visto desde el pasado`, `Would sirve para el futuro de un momento del pasado, sobre todo después de verbos como know, think, say, hope o promise: She knew he would help (sabía que ayudaría). En un relato también marca lo que pasaría más adelante: Years later, he would become a doctor.`, [[`I thought it would rain, so I took an umbrella.`, `Pensé que llovería, así que llevé un paraguas.`, `would rain`], [`Years later, the shop would become famous.`, `Años después, la tienda sería famosa.`, `would become`]], [`«Prometió que volvería»: He promised he ____ back.`, `would come`, `will come / is coming`, `Después de promised en pasado: would.`]),
			rule(`Cuál elegir`, `Was going to = un plan (que quizá no se cumplió). Was about to = el segundo anterior al hecho. Would = una predicción o un hecho posterior contados desde el pasado. Si el plan se cumplió, puedes decir simplemente I called you.`, [[`I was going to quit, but I stayed.`, `Iba a renunciar, pero me quedé.`, `was going to quit`], [`I was about to quit when she offered me a raise.`, `Estaba a punto de renunciar cuando me ofreció un aumento.`, `was about to quit`]], [`Un plan que no se cumplió: I ____ call you, but I forgot.`, `was going to`, `was about to / would`, `Plan sin cumplir: was going to.`], { visual: pairs(`forma`, `idea`, [[`was / were going to`, `un plan, casi siempre sin cumplir`], [`was / were about to`, `a punto de ocurrir`], [`would`, `futuro contado desde el pasado`]], `Tres formas del futuro en el pasado.`) })
		],
		recall: [`I'm going to call you. It will rain. (A2: going to y will)`, `I was going to call you. I thought it would rain. (hoy: un paso atrás)`],
		remember: [`was going to = un plan; was about to = a punto de; would = futuro visto desde el pasado.`, `Siempre verbo base detrás: was going to call, was about to leave, would help.`],
		vocab: `a plan = plan
a contract = contrato
to apologize = disculparse
to board = embarcar
a bite = mordisco
to hesitate = dudar
to predict = predecir
a rumor = rumor
a surprise = sorpresa
later on = más adelante
at the last minute = a última hora
to give up = rendirse`,
		table: { columns: [`forma`, `sentido`, `ejemplo`], rows: [[`was / were going to`, `un plan`, `I was going to call you.`], [`was / were about to`, `a punto de`, `The train was about to leave.`], [`would`, `futuro desde el pasado`, `She knew he would help.`], [`wasn't going to`, `no pensaba`, `I wasn't going to say anything.`]] },
		context: [`I was going to take the early train, but I overslept. When I got to the station, the last train was about to leave, so I ran. I was sure my boss would be angry, but he only laughed. He said he would have done the same.`, `Iba a tomar el tren temprano, pero me quedé dormido. Cuando llegué a la estación, el último tren estaba a punto de salir, así que corrí. Estaba seguro de que mi jefe se enojaría, pero solo se rio. Dijo que él habría hecho lo mismo.`],
		mistakes: [[`I was going to called her yesterday.`, `I was going to call her yesterday.`, `Después de going to va el verbo base, sin -ed.`], [`She said she will come on Friday.`, `She said she would come on Friday.`, `Después de said en pasado, will pasa a would.`]],
		s: `I ____ text you last night, but my battery died. | was going to | texted, was text, am going to | Iba a escribirte anoche, pero se me acabó la batería. | Un plan que no se cumplió: was going to + verbo base.
The train was ____ to leave, so we ran. | about | able, used, willing | El tren estaba a punto de salir, así que corrimos. | Estaba a punto de salir: was about to.
When she was young, she knew she ____ be a doctor one day. | would | will, is, can | De joven sabía que algún día sería médica. | Futuro visto desde el pasado, después de knew: would.
Sam was going to ____ the job, but then he got a better offer. | take | took, taking, takes | Sam iba a aceptar el trabajo, pero luego recibió una oferta mejor. | Después de going to va el verbo base: take.
Sara was ____ when the doorbell rang. | about to sit down | - | Sara estaba a punto de sentarse cuando sonó el timbre. | Un hecho a segundos de ocurrir: was about to + verbo base. | tiles: about, to, sit, down, sat, for
Years later, that quiet boy ____ become the mayor of the town. | would | will, has, is | Años después, aquel niño callado llegaría a ser alcalde del pueblo. | Un hecho posterior contado desde el pasado: would.
Nobody knew then that the company ____ change the world. | would | will, has, can | Nadie sabía entonces que la empresa cambiaría el mundo. | Futuro contado desde el pasado (knew): would.
I ____ going to mention it, but the news was too exciting. | wasn't | didn't, hadn't, won't | No pensaba mencionarlo, pero la noticia era demasiado emocionante. | Plan negativo del pasado: wasn't going to.
We ____ about to board when they announced a delay. | were | was, are, will | Estábamos a punto de embarcar cuando anunciaron un retraso. | Con we va were: were about to.
Julia thought the exam ____ be easy, but it was very hard. | would | will, does, is | Julia pensaba que el examen sería fácil, pero fue muy difícil. | Después de thought en pasado: would.
He was about to ask her out ____ she said she was engaged. | when | because, so, if | Estaba a punto de invitarla a salir cuando ella dijo que estaba comprometida. | Un hecho que interrumpe: was about to … when.
It looked like the roof ____ fall on us at any second. | was about to | was able to, used to, had to | Parecía que el techo iba a caerse encima de nosotros en cualquier segundo. | A segundos de ocurrir: was about to + verbo base.
We were going to ____ to Denver, but my wife got a better job here. | move | moving, moved, moves | Íbamos a mudarnos a Denver, pero a mi esposa le salió un trabajo mejor aquí. | Después de going to va el verbo base: move.
She promised me she ____ be home by six, but she never came. | would | will, is, can | Me prometió que estaría en casa a las seis, pero nunca llegó. | Después de promised en pasado: would.
I had planned it for weeks: I ____ ask for a raise on Friday. | was going to | was about to, am going to, used to | Lo había planeado durante semanas: el viernes iba a pedir un aumento. | Un plan con fecha futura: was going to + verbo base; was about to es solo para el segundo anterior.
On the first day, Lena didn't suspect that she ____ stay for twenty years. | would | will, is, has | El primer día, Lena no sospechaba que se quedaría veinte años. | Hecho posterior en un relato: would.
They ____ to cut the cake when the lights went out. | were about | are about, would about, was about | Estaban a punto de cortar el pastel cuando se fue la luz. | Con they va were: were about to.
I knew she ____ say yes, because she had been smiling all evening. | would | will, does, can | Sabía que diría que sí, porque había estado sonriendo toda la tarde. | Predicción desde el pasado (knew): would.
The boss ____ going to announce a raise, but then the company lost its biggest client. | was | would, had, is | El jefe iba a anunciar un aumento, pero entonces la empresa perdió a su mayor cliente. | Un plan sin cumplir: was going to.
The pilot told us we ____ land in ten minutes, but we circled for an hour. | would | will, are, can | El piloto nos dijo que aterrizaríamos en diez minutos, pero dimos vueltas durante una hora. | Después de told en pasado: would.
Just as the singer was about ____ her first song, the microphone died. | to start | starting, start, started | Justo cuando la cantante estaba a punto de empezar su primera canción, el micrófono se averió. | Was about + to + verbo base.`
	}),
	listen('en_b2_1_listen_career_change', 'Why Priya left the bank', {
		covers: ['enb21.past-perfect-continuous', 'enb21.future-in-past'],
		hook: `Priya llevaba nueve años en un banco, con un buen sueldo y a punto de firmar tres años más. Un martes, algo en la mano le hizo parar. Ahora cuenta por qué lo dejó todo.`,
		intro: `Marcus acaba de enterarse de que Priya dejó un empleo muy bien pagado y le pide que se lo explique. En su relato oirás las formas de esta primera parte del nivel: had been working (lo que llevaba haciendo), was going to y was about to (lo que iba a pasar) y would (lo que creía que pasaría). Escucha primero para entender qué ocurrió y qué decidió, y luego busca los datos: años, meses, el día de la semana, el sueldo. Algunas preguntas piden entender lo que Priya siente sin decirlo con todas las letras.`,
		tips: [
			rule(`Qué llevaba pasando y qué iba a pasar`, `En un relato de un cambio, ordena los hechos: lo que llevaba pasando mucho tiempo (had been working, had been staying late), el plan que tenía (was going to ask for a promotion), el momento justo antes de decidir (was about to sign) y lo que creía que ocurriría (would get better). Cada forma te dice en qué punto de la historia estás.`, [[`I had been working there for nine years.`, `Llevaba nueve años trabajando allí.`, `had been working`], [`I was about to sign the contract.`, `Estaba a punto de firmar el contrato.`, `was about to sign`]], [`«Estaba a punto de firmar» es…`, `was about to sign`, `was going to sign / would sign`, `A segundos de ocurrir: was about to.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.6, label: `nine years`, de: `She had been working at the bank.` }, { at: -1.7, label: `March`, de: `She was going to ask for a promotion.` }, { at: -0.9, label: `one Tuesday`, de: `She was about to sign.` }] } }),
			rule(`Datos y números`, `En el audio hay cifras que se parecen: nine y nineteen, half y a third, three more years y three months. Escucha el acento: ninTEEN y NINE. Anota cada dato con su palabra clave (years, half as much).`, [[`I earn about half as much now.`, `Ahora gano aproximadamente la mitad.`, `half as much`], [`Three more years.`, `Tres años más.`, `Three more years`]], [`«Half as much» significa…`, `la mitad`, `el doble / un tercio`, `Half = la mitad.`]),
			rule(`Entre líneas: lo que siente`, `Priya no dice «estaba agotada», pero cuenta que le temblaba la mano y que no recordaba cuándo fue feliz un lunes. Si alguien describe un detalle del cuerpo o una costumbre, probablemente muestra cómo se sentía. Pregúntate: ¿qué quiere decir con eso?`, [[`I couldn't remember the last time I'd been happy on a Monday.`, `No recordaba la última vez que había sido feliz un lunes.`, `couldn't remember`], [`I'd rather be terrified than bored.`, `Prefiero estar aterrada a aburrida.`, `rather be terrified`]], [`Una mano que tiembla antes de firmar muestra…`, `duda o estrés`, `alegría / sueño`, `Es una señal de nervios o de agotamiento.`])
		],
		vocab: `a bank = banco
a salary = sueldo
a promotion = ascenso
a contract = contrato
to quit = renunciar
a carpenter = carpintero
a shop = taller
furniture = muebles
to retire = jubilarse
terrified = aterrorizado
bored = aburrido
to regret = lamentar`,
		remember: [`had been -ing = lo que llevaba pasando; was going to / was about to = lo que iba a pasar; would = lo que creía que pasaría.`, `Una mano que tiembla o una costumbre muestran el estado de ánimo sin decirlo.`],
		exam: EXAM_LISTEN,
		speakers: { Marcus: 'male', Priya: 'female' },
		passageTitle: 'Why Priya left the bank',
		text: `Marcus: Priya! I heard you left the bank. Nine years, and you just quit?
Priya: It's true. Honestly, I'm still a little shocked myself.
Marcus: But you had a great salary. What happened?
Priya: I had. I had been working there for nine years, and I was going to ask for a promotion in March. I had even prepared a speech. Then one Tuesday morning, I was about to sign a new contract, three more years, when I noticed that my hand was shaking.
Marcus: Shaking?
Priya: Yes. I had been staying late almost every night, and I had been telling myself that things would get better after the next big project. They never did.
Marcus: So what did you do?
Priya: I put the pen down and went for a walk. Sitting on a bench, I realized I couldn't remember the last time I'd been happy on a Monday. I had always thought I would retire from that bank.
Marcus: And now? What are you doing?
Priya: I'm training to be a carpenter. A friend had been making furniture in his garage for years, and he was going to close the shop. Instead, he asked me to join him.
Marcus: A carpenter? You? You can't even hang a picture!
Priya: That's exactly what my mother said. She told me I would regret it within a month.
Marcus: And do you?
Priya: Not for a second. I earn about half as much, and my back hurts every evening. But yesterday I finished a table, and I stood there for ten minutes just looking at it.
Marcus: I would have been terrified.
Priya: I was. But I'd rather be terrified than bored for another thirty years.`,
		tr: `Marcus: ¡Priya! Me enteré de que dejaste el banco. ¿Nueve años y simplemente renunciaste?
Priya: Es verdad. Sinceramente, yo misma sigo un poco en shock.
Marcus: Pero tenías un sueldo estupendo. ¿Qué pasó?
Priya: Sí. Llevaba nueve años trabajando allí y en marzo iba a pedir un ascenso. Hasta había preparado un discurso. Entonces, un martes por la mañana, estaba a punto de firmar un contrato nuevo, tres años más, cuando noté que me temblaba la mano.
Marcus: ¿Te temblaba?
Priya: Sí. Me había estado quedando hasta tarde casi todas las noches y me decía que todo mejoraría después del siguiente gran proyecto. Nunca mejoró.
Marcus: ¿Y qué hiciste?
Priya: Dejé el bolígrafo y salí a caminar. Sentada en un banco, me di cuenta de que no recordaba la última vez que había sido feliz un lunes. Siempre había pensado que me jubilaría en ese banco.
Marcus: ¿Y ahora? ¿Qué haces?
Priya: Estoy aprendiendo carpintería. Un amigo llevaba años haciendo muebles en su garaje y iba a cerrar el taller. En lugar de eso, me pidió que me uniera a él.
Marcus: ¿Carpintera? ¿Tú? ¡Si ni siquiera sabes colgar un cuadro!
Priya: Eso mismo dijo mi madre. Me dijo que me arrepentiría en un mes.
Marcus: ¿Y te arrepientes?
Priya: Ni un segundo. Gano más o menos la mitad y me duele la espalda cada tarde. Pero ayer terminé una mesa y me quedé diez minutos mirándola.
Marcus: Yo habría estado aterrado.
Priya: Yo lo estaba. Pero prefiero estar aterrada a aburrirme otros treinta años.`,
		q: `How long had Priya worked at the bank? | six years | *nine years | nineteen years || «I had been working there for nine years». || ¿Cuánto tiempo llevaba Priya trabajando en el banco?
What was she going to ask for in March? | a new office | a longer vacation | *a promotion || «I was going to ask for a promotion in March.» || ¿Qué iba a pedir Priya en marzo?
What was she about to do when she stopped? | give a speech | *sign a new contract | quit || «I was about to sign a new contract». || ¿Qué estaba a punto de hacer cuando se detuvo?
How long was the new contract? | one year | five years | *three more years || «three more years». || ¿Cuánto duraba el nuevo contrato?
Why did Priya put the pen down? | *Her shaking hand made her question her life. | She had forgotten her glasses. | Marcus called her. || «my hand was shaking… I put the pen down and went for a walk». Su cuerpo le avisó. || ¿Por qué dejó Priya el bolígrafo?
What had she been telling herself? | that the bank would close | *that things would get better after the next project | that she would be rich || «things would get better after the next big project». || ¿Qué se había estado diciendo?
What does Marcus's remark «You can't even hang a picture!» show? | *He doubts that she has the skills for the job. | He wants to buy a picture. | He is proud of her. || Se sorprende y duda de que sepa de carpintería. || ¿Qué muestra el comentario de Marcus «¡Si ni siquiera sabes colgar un cuadro!»?
What did she not remember? | her old address | her first day at the bank | *the last time she'd been happy on a Monday || «I couldn't remember the last time I'd been happy on a Monday.» || ¿Qué no recordaba?
What did her friend make in his garage? | *furniture | cars | pictures || «making furniture in his garage». || ¿Qué hacía su amigo en el garaje?
Why did the friend ask Priya to join him? | He was going to leave the country. | *He was going to close the shop and asked her to join him instead. | She had money to give him. || «he was going to close the shop. Instead, he asked me to join him.» || ¿Por qué le pidió el amigo que se uniera?
What did her mother say would happen? | *She would regret it within a month. | She would be rich. | She would find a husband. || «She told me I would regret it within a month.» || ¿Qué dijo su madre que pasaría?
How much does Priya earn now? | the same | twice as much | *about half as much || «I earn about half as much». || ¿Cuánto gana ahora Priya?
What can we understand about how Priya feels now? | She is sorry about her decision. | *She is happy, even if the work is hard. | She wants her old job back. || Habla de su mesa terminada con orgullo y no se arrepiente «ni un segundo». || ¿Qué se entiende sobre cómo se siente ahora?
What does Priya mean by «I'd rather be terrified than bored»? | *She prefers a scary new life to a safe, dull one. | She is afraid of her new job. | She misses the bank. || Prefiere el miedo del cambio al aburrimiento seguro. || ¿Qué quiere decir con «prefiero estar aterrada a aburrida»?`
	}),
	read('en_b2_1_read_pony_express', 'The Pony Express', {
		covers: ['enb21.past-perfect-continuous', 'enb21.future-in-past'],
		hook: `En 1860, un joven salió a caballo de Misuri con el correo rumbo a California. Prometía llegar en diez días. Duró solo dieciocho meses, y no fue por falta de valor.`,
		intro: `El Pony Express fue un servicio de correo a caballo que unió el este y el oeste de Estados Unidos justo antes de que llegara el telégrafo. Es un texto de historia, con fechas, distancias y una causa clara de su final. Lee primero entero para entender qué quería conseguir y por qué terminó, y luego busca los datos en cada pregunta. Verás pasados con matices (had been traveling, had been stretching) y algunas preguntas piden leer entre líneas: qué se esperaba, qué salió mal y cómo lo recuerda la gente hoy.`,
		tips: [
			rule(`Qué se pretendía y qué pasó`, `Una historia de un proyecto cuenta dos cosas: lo que se quería (was meant to, was supposed to, promised) y lo que de verdad ocurrió. Cuando oigas «was meant to» o «promised», espera un contraste con what happened: but, however, yet. La causa del final suele estar justo ahí.`, [[`The Pony Express promised ten days.`, `El Pony Express prometía diez días.`, `promised`], [`However, it lasted only about eighteen months.`, `Sin embargo, duró solo unos dieciocho meses.`, `However`]], [`«Was meant to» expresa…`, `lo que se pretendía`, `lo que ocurrió de verdad / una orden`, `Was meant to = se pretendía.`], { visual: { kind: `timeline`, axis: { start: `1860`, end: `1861`, now: `hoy` }, marks: [{ at: -2.6, label: `April 1860`, de: `The first riders leave.` }, { at: -1.5, label: `October 24, 1861`, de: `The telegraph lines meet.` }, { at: -0.9, label: `two days later`, de: `The service closes.` }] } }),
			rule(`Distancias y precios de entonces`, `Las millas y los dólares de 1860 no son los de hoy. Una milla son unos 1,6 km: 1.900 millas son unos 3.000 km. Cinco dólares en 1860 eran mucho más de lo que parece hoy: el correo era un lujo. Fíjate en las palabras around, about y nearly: son aproximaciones.`, [[`The route was nearly 1,900 miles long.`, `La ruta medía casi 1.900 millas.`, `nearly 1,900 miles`], [`Riders changed horses every ten to fifteen miles.`, `Los jinetes cambiaban de caballo cada diez o quince millas.`, `ten to fifteen miles`]], [`1.900 millas son más o menos…`, `3.000 kilómetros`, `300 kilómetros / 19.000 kilómetros`, `Una milla son unos 1,6 km.`]),
			rule(`Inferencias en un texto de historia`, `Algunas respuestas no están escritas: se deducen. Si el texto dice que el telégrafo cruzaba el país en minutos y que el Pony Express tardaba diez días, ¿por qué cerró? Une los dos datos. Pregúntate qué quiere decir el autor con su ejemplo.`, [[`A message could now cross the continent in minutes.`, `Ahora un mensaje podía cruzar el continente en minutos.`, `in minutes`], [`The riders had been faster than any ship.`, `Los jinetes habían sido más rápidos que cualquier barco.`, `had been faster`]], [`Diez días frente a unos minutos: el servicio cerró porque…`, `era mucho más lento`, `era más barato / era nuevo`, `El telégrafo era mucho más rápido.`])
		],
		vocab: `a rider = jinete
a mail bag = bolsa de correo
a station = estación, parada
a stagecoach = diligencia
a telegraph = telégrafo
a wire = cable
a route = ruta
a desert = desierto
a mountain = montaña
to promise = prometer
dangerous = peligroso
at first = al principio`,
		remember: [`Was meant to / promised = lo que se quería; however, yet = lo que pasó.`, `Una milla = 1,6 km; around, about, nearly = aproximado.`],
		exam: EXAM_READ,
		passageTitle: 'The Pony Express',
		text: `In April 1860, a young man jumped onto a fast horse in St. Joseph, Missouri, and rode west with a leather mail bag on his saddle. He was one of the first riders of the Pony Express, and his job was to carry letters to California, about 1,900 miles away, faster than anyone had ever done it.

Until then, mail for the West Coast had been traveling by ship or by stagecoach, and it took weeks. The Pony Express promised ten days. To keep that promise, the company set up well over a hundred stations along the route, and the riders changed horses every ten to fifteen miles. Each rider usually covered between 75 and 100 miles before handing the bag to the next one. The riders were young and light, which helped the horses run faster, and they rode through deserts, over mountains and across snow in winter.

The service was expensive. At first, a letter weighing half an ounce cost five dollars, which was a lot of money in those days, so most customers were businesses and newspapers. Big news, such as the result of the 1860 presidential election, was carried at full speed, and in some towns crowds gathered to welcome the riders.

But the Pony Express had a rival that no horse could beat. At the same time, workers had been stretching telegraph wires across the country from both coasts. On October 24, 1861, the two lines were joined in Salt Lake City, and a message could now cross the continent in minutes. Only two days later, the Pony Express came to an end.

It had lasted only about eighteen months, and it is believed to have lost a great deal of money. Even so, Americans never forgot it. Today, there is a museum about it in St. Joseph, and its riders are remembered as symbols of speed and courage, although the job that made them famous lasted less than two years.`,
		tr: `En abril de 1860, un joven montó en un caballo veloz en St. Joseph, Misuri, y cabalgó hacia el oeste con una bolsa de cuero para el correo sobre la silla. Era uno de los primeros jinetes del Pony Express y su trabajo era llevar cartas a California, a unas 1.900 millas, más rápido de lo que nadie lo había hecho jamás.

Hasta entonces, el correo para la costa oeste había viajado en barco o en diligencia y tardaba semanas. El Pony Express prometía diez días. Para cumplir la promesa, la empresa montó más de un centenar de estaciones a lo largo de la ruta y los jinetes cambiaban de caballo cada diez o quince millas. Cada jinete solía recorrer entre 75 y 100 millas antes de entregar la bolsa al siguiente. Los jinetes eran jóvenes y ligeros, lo que ayudaba a los caballos a correr más rápido, y cabalgaban por desiertos, sobre montañas y entre la nieve en invierno.

El servicio era caro. Al principio, una carta de media onza costaba cinco dólares, mucho dinero en aquella época, así que casi todos los clientes eran empresas y periódicos. Las grandes noticias, como el resultado de las elecciones presidenciales de 1860, se llevaban a toda velocidad, y en algunos pueblos la gente se reunía para recibir a los jinetes.

Pero el Pony Express tenía un rival que ningún caballo podía vencer. Al mismo tiempo, los obreros habían estado tendiendo cables de telégrafo por el país desde las dos costas. El 24 de octubre de 1861 las dos líneas se unieron en Salt Lake City y un mensaje podía cruzar el continente en minutos. Solo dos días después, el Pony Express llegó a su fin.

Había durado solo unos dieciocho meses y se cree que perdió muchísimo dinero. Aun así, los estadounidenses nunca lo olvidaron. Hoy hay un museo sobre él en St. Joseph y sus jinetes se recuerdan como símbolos de velocidad y valor, aunque el trabajo que los hizo famosos duró menos de dos años.`,
		q: `Where did the first riders start? | *in St. Joseph, Missouri | in Sacramento | in Salt Lake City || «in St. Joseph, Missouri». || ¿Dónde empezaron los primeros jinetes?
How far was the route? | about 190 miles | about 19,000 miles | *about 1,900 miles || «about 1,900 miles away». || ¿Qué longitud tenía la ruta?
Why was a ten-day promise impressive? | *Mail to the West Coast had taken weeks. | Horses were new in the West. | Ten days is a long time. || «it took weeks» frente a «promised ten days». || ¿Por qué era impresionante prometer diez días?
How long did the Pony Express promise to take? | *ten days | one day | two months || «The Pony Express promised ten days.» || ¿Cuánto prometía tardar el Pony Express?
What happened every ten to fifteen miles? | The mail was counted. | The rider slept. | *The riders changed horses. || «the riders changed horses every ten to fifteen miles». || ¿Qué pasaba cada diez o quince millas?
Why were the riders young and light? | *so that the horses could run faster | because they were cheap | because they were not afraid || «They were young and light, so the horses could run faster». || ¿Por qué eran los jinetes jóvenes y ligeros?
How much did a half-ounce letter cost at first? | *five dollars | five cents | fifty dollars || «a letter weighing half an ounce cost five dollars». || ¿Cuánto costaba al principio una carta de media onza?
How far did each rider usually ride? | about ten miles | more than 500 miles | *between 75 and 100 miles || «between 75 and 100 miles». || ¿Cuánto solía recorrer cada jinete?
What does the text suggest about big news, such as the 1860 election? | It was sent by ship. | *People wanted it so much that it was carried at full speed. | Nobody cared about it. || «carried at full speed, and in some towns crowds gathered to welcome the riders». || ¿Qué sugiere el texto sobre las grandes noticias, como la elección de 1860?
What was the rival of the Pony Express? | the railroad | *the telegraph | the stagecoach || «a rival that no horse could beat… telegraph wires». || ¿Cuál era el rival del Pony Express?
When were the two telegraph lines joined? | in April 1860 | *on October 24, 1861 | in 1900 || «On October 24, 1861». || ¿Cuándo se unieron las dos líneas de telégrafo?
Why did the Pony Express close? | *A message could cross the continent in minutes by telegraph. | There were no more horses. | The riders were afraid. || «a message could now cross the continent in minutes». || ¿Por qué cerró el Pony Express?
Why do you think most customers were businesses and newspapers? | *Only they could afford a letter that cost five dollars. | Families did not know how to write. | Farmers were not allowed to use it. || Un precio de cinco dólares estaba fuera del alcance de la mayoría de las familias. || ¿Por qué crees que casi todos los clientes eran empresas y periódicos?
What can we understand about how people remember the Pony Express? | They think it was a failure. | *They admire it even though it was short and lost money. | They have forgotten it. || «Americans never forgot it… symbols of speed and courage». || ¿Qué se entiende sobre cómo se recuerda el Pony Express?`
	}),
	fill('en_b2_1_mixed_conditionals', 'Mixed conditionals', {
		covers: ['enb21.mixed-conditionals'],
		hook: `«Si hubiera aceptado ese trabajo, ahora viviría en Denver»: una condición del pasado con un resultado de hoy. El español lo hace sin pensar; en inglés hay que mezclar dos condicionales que ya conoces.`,
		intro: `Ya sabes el second conditional (If I had money, I would buy it) y el third conditional (If I had known, I would have called). A veces el tiempo de la condición y el del resultado no coinciden: una decisión del pasado cambia cómo es tu vida hoy, o una forma de ser de ahora explica algo que pasó. Entonces se mezclan las dos partes: if + had + participio con would + verbo base (pasado → presente), o if + pasado con would have + participio (presente → pasado). Para elegir, mira las palabras de tiempo de cada mitad: now, today, these days frente a last year, yesterday, then.`,
		tips: [
			rule(`Pasado → presente`, `La condición es un hecho del pasado que no ocurrió; el resultado se nota hoy. Forma: if + had + participio, would + verbo base. Palabras típicas del resultado: now, today, these days, still. En español: «si hubiera aceptado, ahora viviría en Denver».`, [[`If I had taken that job, I would be living in Denver now.`, `Si hubiera aceptado ese trabajo, ahora viviría en Denver.`, `had taken,would be living`], [`If she hadn't studied law, she would be a teacher today.`, `Si no hubiera estudiado derecho, hoy sería maestra.`, `hadn't studied,would be`]], [`«Si hubiera ahorrado, ahora tendría casa»: If I ____ saved, I would have a house now.`, `had`, `would have / were`, `Condición pasada: had + participio.`], { trap: `«If I would have taken it, I would be rich now» se oye en el habla de EE. UU., pero se considera incorrecto, sobre todo por escrito: después de if no va would. Di if I had taken it.`, visual: pairs(`condición (pasado)`, `resultado (hoy)`, [[`If I had learned to swim,`, `I wouldn't be afraid of the sea.`], [`If they had moved to Texas,`, `they would live near the coast.`], [`If you had told me,`, `I would know the truth now.`]], `if + had + participio → would + verbo base.`) }),
			rule(`Presente → pasado`, `La condición es cómo eres o cómo son las cosas ahora; el resultado pasó ya. Forma: if + pasado simple (were con todos), would have + participio. En español: «si fuera más valiente, habría dicho algo». La condición no es un momento, sino un rasgo o una situación que dura.`, [[`If I were braver, I would have said something.`, `Si fuera más valiente, habría dicho algo.`, `were braver,would have said`], [`If he weren't so careless, he wouldn't have lost the keys.`, `Si no fuera tan descuidado, no habría perdido las llaves.`, `weren't,wouldn't have lost`]], [`«Si fuera más organizada, habría llegado a tiempo»: If I were more organized, I ____ arrived on time.`, `would have`, `will have / had`, `Resultado pasado: would have + participio.`], { visual: pairs(`condición (ahora / siempre)`, `resultado (pasado)`, [[`If she weren't so shy,`, `she would have spoken to him.`], [`If I knew the city,`, `I wouldn't have taken that wrong turn.`], [`If he had a better memory,`, `he wouldn't have forgotten the date.`]], `if + pasado → would have + participio.`) }),
			rule(`Could y might, y el orden`, `En la parte del resultado puedes cambiar would por could (podría) o might (quizá): If he had saved, he could buy a house now. If I were fitter, I might have finished the race. El if puede ir al final, sin coma: I wouldn't be here if I had said no.`, [[`If he had saved, he could buy a house now.`, `Si hubiera ahorrado, ahora podría comprar una casa.`, `could buy`], [`I wouldn't be here if I had said no.`, `No estaría aquí si hubiera dicho que no.`, `wouldn't be,had said`]], [`«Quizá ahora estaría mejor»: If I had rested, I ____ better now.`, `might feel`, `might have felt / would have felt`, `Resultado de hoy: might + verbo base.`]),
			rule(`Cuál de las tres combinaciones`, `Pregúntate dos veces ¿cuándo?: una vez para la condición y otra para el resultado. Pasado + pasado = third conditional. Presente + presente = second conditional. Pasado → hoy y hoy → pasado son las dos mezclas. Las palabras de tiempo de cada mitad te lo dicen.`, [[`If I had listened (then), I would know (now).`, `Si hubiera escuchado (entonces), sabría (ahora).`, `had listened,would know`], [`If I were smarter (always), I would have listened (then).`, `Si fuera más listo (siempre), habría escuchado (entonces).`, `were smarter,would have listened`]], [`«Si estudiara más, ayer habría aprobado»: If I ____ more, I would have passed yesterday.`, `studied`, `had studied / would study`, `Condición del presente: pasado simple.`], { visual: pairs(`mezcla`, `forma`, [[`pasado → hoy`, `if had + participio, would + verbo`], [`hoy → pasado`, `if pasado, would have + participio`], [`pasado → pasado`, `if had + participio, would have + participio`], [`hoy → futuro`, `if pasado, would + verbo`]], `Las cuatro combinaciones.`) })
		],
		recall: [`If I had money, I would buy it. If I had known, I would have called. (second y third)`, `If I had known, I would be happier now. If I were braver, I would have spoken. (hoy: mezcla)`],
		remember: [`Pasado → hoy: if + had + participio, would + verbo base (now, today).`, `Hoy → pasado: if + pasado, would have + participio. Nunca would en la parte del if.`],
		vocab: `a career = carrera profesional
a degree = título universitario
debt = deuda
a mortgage = hipoteca
shy = tímido
careless = descuidado
stubborn = terco
organized = organizado
brave = valiente
to regret = lamentar
a missed chance = oportunidad perdida
these days = hoy en día`,
		table: { columns: [`condición`, `resultado`, `ejemplo`], rows: [[`had + participio (pasado)`, `would + verbo (hoy)`, `If I had stayed, I'd be there now.`], [`pasado simple (hoy)`, `would have + participio (pasado)`, `If I were taller, I'd have joined.`], [`had + participio`, `could / might + verbo`, `If I had trained, I could run now.`], [`pasado simple`, `might have + participio`, `If I knew him, I might have said hi.`]] },
		context: [`I always wanted to be a pilot. If I had studied math in high school, I would be flying planes now. But I was lazy, and I'm still a bit lazy today: if I were more disciplined, I would have started flying lessons years ago. Maybe it isn't too late.`, `Siempre quise ser piloto. Si hubiera estudiado matemáticas en la secundaria, ahora estaría pilotando aviones. Pero era perezoso y todavía lo soy un poco: si fuera más disciplinado, habría empezado las clases de vuelo hace años. Quizá no sea tarde.`],
		mistakes: [[`If I would have studied, I would have a job now.`, `If I had studied, I would have a job now.`, `En la parte del if no va would (se oye en la conversación, pero se corrige): if I had studied.`], [`If I were braver, I would say something yesterday.`, `If I were braver, I would have said something yesterday.`, `Un resultado de ayer pide would have + participio.`]],
		s: `If I ____ more carefully last year, I wouldn't be in debt now. | had planned | planned, would plan, have planned | Si hubiera planeado mejor el año pasado, ahora no tendría deudas. | Condición del pasado (last year): had + participio.
If she weren't so shy, she ____ to the speaker after the talk. | would have spoken | would speak, had spoken, would be speaking | Si no fuera tan tímida, habría hablado con el conferenciante después de la charla. | Resultado pasado: would have + participio.
If we had bought the apartment in 2015, we ____ rich now. | would be | would have been, will be, had been | Si hubiéramos comprado el apartamento en 2015, ahora seríamos ricos. | Now pide un resultado de hoy: would + verbo base.
If I weren't afraid of flying, I ____ to Japan last summer. | would have gone | would go, had gone, would be going | Si no le tuviera miedo a volar, habría ido a Japón el verano pasado. | Last summer pide un resultado pasado: would have + participio.
If Tom had gone to medical school, he ____ a doctor today. | would be | would have been, will be, had been | Si Tom hubiera ido a la facultad de medicina, hoy sería médico. | Today pide un resultado de hoy: would be.
If the company hadn't lost that client, we ____ so worried about money these days. | wouldn't be | wouldn't have been, won't be, hadn't been | Si la empresa no hubiera perdido ese cliente, hoy en día no estaríamos tan preocupados por el dinero. | These days pide un resultado de hoy: wouldn't be.
If she weren't so stubborn, she ____ my advice back then. | would have taken | would take, had taken, would be taking | Si no fuera tan terca, habría seguido mi consejo en aquel momento. | Back then pide un resultado pasado: would have + participio.
If you had studied medicine, you ____ much more money now. | would be earning / would earn | would have earned, had earned, will earn | Si hubieras estudiado medicina, ahora ganarías mucho más dinero. | Now pide un resultado de hoy: would + verbo base.
We wouldn't be lost now if you ____ the map. | had brought | brought, would bring, have brought | Ahora no estaríamos perdidos si hubieras traído el mapa. | La condición es un hecho pasado: had + participio.
If he didn't have such a bad temper, he ____ that argument on Friday. | wouldn't have started | wouldn't start, hadn't started, wouldn't be starting | Si no tuviera tan mal carácter, no habría empezado esa discusión el viernes. | Resultado pasado (on Friday): wouldn't have + participio.
If I hadn't moved to Chicago in 2010, I ____ married to her today. | wouldn't be | wouldn't have been, am not, hadn't been | Si no me hubiera mudado a Chicago en 2010, hoy no estaría casado con ella. | Today pide un resultado de hoy: wouldn't be.
If she were a better driver, she ____ the accident last week. | wouldn't have had | wouldn't have, hadn't had, wouldn't be having | Si fuera mejor conductora, no habría tenido el accidente la semana pasada. | Last week pide would have + participio.
If I ____ English at school, I wouldn't need a translator now. | had learned | learned, would learn, have learned | Si hubiera aprendido inglés en la escuela, ahora no necesitaría un traductor. | Condición pasada: had + participio.
If you were more careful, you ____ the glass this morning. | wouldn't have broken | wouldn't break, hadn't broken, wouldn't be broken | Si fueras más cuidadoso, no habrías roto el vaso esta mañana. | This morning ya pasó: wouldn't have + participio.
If the bridge had been finished on time, the town ____ so empty today. | wouldn't be | wouldn't have been, hadn't been, won't be | Si el puente se hubiera terminado a tiempo, el pueblo no estaría tan vacío hoy. | Today pide un resultado de hoy: wouldn't be.
If she hadn't taken the job abroad, she ____ at home now. | would be living | - | Si no hubiera aceptado el trabajo en el extranjero, ahora viviría en casa. | Pasado → hoy: would be + -ing. | tiles: would, be, living, have, been, lived
If I were more organized, I ____. | wouldn't have missed the deadline | - | Si fuera más organizado, no habría perdido el plazo. | Hoy → pasado: wouldn't have + participio. | tiles: wouldn't, have, missed, the, deadline, be
Sara ____ so tired today if she had gone to bed earlier last night. | wouldn't be | wouldn't have been, hadn't been, won't be | Sara no estaría tan cansada hoy si se hubiera acostado antes anoche. | Today pide un resultado de hoy: wouldn't be.
If I knew how to cook, I ____ that terrible takeout last night. | wouldn't have eaten | wouldn't eat, hadn't eaten, wouldn't be eating | Si supiera cocinar, no habría comido esa comida para llevar tan mala anoche. | Last night pide wouldn't have + participio.
If my parents hadn't taken me to the library as a child, I ____ a reader today. | wouldn't be | wouldn't have been, am not, hadn't been | Si mis padres no me hubieran llevado a la biblioteca de niño, hoy no sería lector. | Today pide un resultado de hoy: wouldn't be.`
	}),
	fill('en_b2_1_if_alternatives', 'Other ways to say if', {
		covers: ['enb21.if-alternatives'],
		hook: `«Aunque llueva», «de lo contrario», «si no fuera por», «suponiendo que»: el español tiene muchas formas de decir if, y el inglés también, cada una con su estructura.`,
		intro: `If no es la única forma de plantear una condición. En inglés de nivel avanzado se usan palabras que dan un matiz: supposing o suppose (imagina que…), otherwise (si no, de lo contrario), even if (aunque, sin importar que pase) frente a even though (aunque, un hecho real), y but for (si no fuera por). Ya conoces unless y as long as. Lo difícil para un hispanohablante es que aunque se traduce de dos maneras: even if para algo hipotético, even though para algo que ya es un hecho. Con cada palabra, la forma del verbo la marca la idea: real, irreal o pasado.`,
		tips: [
			rule(`Supposing y suppose`, `Supposing (that) y suppose (that) sirven para imaginar y suelen ir al principio de una pregunta: Supposing you could live anywhere, where would you go? El tiempo funciona como en if: pasado simple para algo irreal ahora y had + participio para el pasado. Suppose es más corto y coloquial.`, [[`Suppose you could live anywhere. Where would you go?`, `Imagina que pudieras vivir donde quisieras. ¿Adónde irías?`, `Suppose you could`], [`Supposing it had rained, would they have canceled the game?`, `Suponiendo que hubiera llovido, ¿habrían cancelado el partido?`, `Supposing it had rained`]], [`«Imagina que perdieras el trabajo»: ____ you lost your job, what would you do?`, `Supposing`, `Otherwise / Unless`, `Imaginar una situación: supposing o suppose.`], { visual: pairs(`palabra`, `idea`, [[`supposing / suppose`, `imagina que… (hipótesis)`], [`otherwise`, `si no, de lo contrario`], [`even if`, `aunque (aunque ocurra o no)`], [`even though`, `aunque (ya es un hecho)`], [`but for`, `si no fuera por`], [`as long as`, `siempre que`]], `Seis palabras con el sentido de if.`) }),
			rule(`Otherwise`, `Otherwise significa «si no» o «de lo contrario» y va al principio de la segunda frase, después de un punto o de un punto y coma. Después de un presente suele llevar will (Hurry up; otherwise you'll miss the bus). Después de un pasado, would have + participio (She took the job; otherwise she would have been unemployed).`, [[`Hurry up; otherwise you'll miss the bus.`, `Apúrate; si no, perderás el autobús.`, `otherwise you'll miss`], [`She took the job; otherwise she would have been unemployed.`, `Aceptó el trabajo; si no, habría quedado sin empleo.`, `otherwise she would have been`]], [`«Estudia; si no, reprobarás»: Study; ____ you'll fail.`, `otherwise`, `supposing / even if`, `Otherwise = si no. Después de punto y coma.`], { trap: `Otherwise ya significa «si no»: no añadas if ni otra negación. «Otherwise if you don't» y «otherwise you won't to» están mal; basta otherwise + will / would have.` }),
			rule(`Even if o even though`, `Even if es hipotético: no sabes si pasará (Even if I had the money, I wouldn't buy it). Even though es un hecho: ya es verdad (Even though it was late, we kept talking). Pregúntate: ¿es real o es una posibilidad? Con even if se pueden usar los tiempos de if.`, [[`Even if I had the money, I wouldn't buy it.`, `Aunque tuviera el dinero, no lo compraría.`, `Even if I had`], [`Even though it was late, we kept talking.`, `Aunque era tarde, seguimos hablando.`, `Even though it was`]], [`Un hecho real: «Aunque estaba cansado, siguió»: ____ he was tired, he kept going.`, `Even though`, `Even if / Otherwise`, `Es un hecho: even though.`]),
			rule(`But for y as long as`, `But for + nombre = «si no fuera por»: But for the nurse, he might have died. Para el presente: But for her advice, I wouldn't know. Va con would (have): el resultado de lo que no pasó. As long as (siempre que) lo repasas: I'll lend you the car as long as you drive carefully.`, [[`But for the loan, we would have lost the house.`, `Si no fuera por el préstamo, habríamos perdido la casa.`, `But for the loan`], [`I'll lend you the car as long as you drive carefully.`, `Te presto el carro siempre que manejes con cuidado.`, `as long as`]], [`«Si no fuera por su ayuda…»: ____ her help, I would have failed.`, `But for`, `Otherwise / Supposing`, `But for + nombre = si no fuera por.`])
		],
		recall: [`If it rains, we stay. Unless you hurry, you'll be late. As long as you try. (B1: first conditional, unless)`, `Supposing, otherwise, even if, even though, but for (hoy)`],
		remember: [`Supposing / suppose = imagina que; otherwise = si no; but for = si no fuera por.`, `Even if = hipótesis; even though = hecho real.`],
		vocab: `a loan = préstamo
a game = partido
a receipt = recibo
a refund = reembolso
a deadline = plazo
a storm = tormenta
a nurse = enfermera
to cancel = cancelar
to borrow = pedir prestado
to promise = prometer
anyway = de todos modos
in case = por si acaso`,
		table: { columns: [`palabra`, `significado`, `ejemplo`], rows: [[`supposing / suppose`, `imagina que`, `Suppose you won, what would you do?`], [`otherwise`, `si no`, `Leave now; otherwise you'll be late.`], [`even if`, `aunque (hipótesis)`, `I'd go even if it rained.`], [`even though`, `aunque (hecho)`, `I went even though it rained.`], [`but for`, `si no fuera por`, `But for you, I'd be lost.`]] },
		context: [`The plan is simple. We drive to the lake on Saturday, even if it rains, as long as the road is open. We leave early; otherwise we'll sit in traffic. Supposing the car breaks down, we have my brother's number. But for his help last year, we wouldn't dare try.`, `El plan es sencillo. El sábado vamos en carro al lago, aunque llueva, siempre que la carretera esté abierta. Salimos temprano; si no, nos quedaremos en el tráfico. Suponiendo que el carro se descomponga, tenemos el número de mi hermano. Si no fuera por su ayuda del año pasado, no nos atreveríamos a intentarlo.`],
		mistakes: [[`Even if it was raining, we went to the beach.`, `Even though it was raining, we went to the beach.`, `Un hecho que ya ocurrió pide even though, no even if.`], [`Hurry up, otherwise you will to be late.`, `Hurry up; otherwise you'll be late.`, `Después de otherwise va un verbo normal con will, sin to.`]],
		s: `____ you had a million dollars, what would you buy? | Supposing / Suppose | Otherwise, Unless, Although | Imagina que tuvieras un millón de dólares, ¿qué comprarías? | Imaginar una situación: supposing o suppose, con pasado simple.
Write it down; ____ you'll forget it. | otherwise | supposing, even if, but for | Anótalo; si no, se te olvidará. | Otherwise = si no, de lo contrario.
I took a taxi; ____ I would have missed my flight. | otherwise | supposing, even though, as long as | Tomé un taxi; si no, habría perdido mi vuelo. | Otherwise + would have + participio: lo que habría pasado si no.
I won't change my mind ____ you offer me double the money. | even if | even though, otherwise, but for | No cambiaré de opinión aunque me ofrezcas el doble. | La oferta es hipotética: even if.
She went to work ____ she had a terrible cold. | even though | even if, otherwise, supposing | Fue a trabajar aunque tenía un resfriado terrible. | Es un hecho pasado: even though.
You can borrow my car ____ you bring it back by six. | as long as | even if, otherwise, but for | Puedes usar mi carro siempre que lo devuelvas antes de las seis. | Una condición: as long as = siempre que.
We'd better leave now. ____ we'll miss the train. | Otherwise | But for, Even if, Supposing | Mejor salgamos ya. Si no, perderemos el tren. | Otherwise = si no, de lo contrario.
He would have lost his job, ____. | but for his boss's help | - | Habría perdido su trabajo si no hubiera sido por la ayuda de su jefe. | But for + nombre = si no fuera por. | tiles: but, for, his, boss's, help, otherwise
But for the storm, we ____ on time. | would have arrived | would arrive, had arrived, will arrive | Si no fuera por la tormenta, habríamos llegado a tiempo. | But for + resultado pasado: would have + participio.
____ the doctor had said no, would you have gone anyway? | Supposing / Suppose | Otherwise, Even though, But for | Y si el médico hubiera dicho que no, ¿habrías ido de todos modos? | Hipótesis sobre el pasado: supposing + had + participio.
____ I was exhausted, I finished the report. | Even though | Even if, Otherwise, As long as | Aunque estaba agotado, terminé el informe. | Un hecho pasado: even though.
The tickets are expensive, but we'll go ____ we have to borrow money. | even if | even though, otherwise, but for | Las entradas son caras, pero iremos aunque tengamos que pedir dinero prestado. | Posibilidad futura: even if.
Keep the receipt. ____ they won't give you a refund. | Otherwise | Supposing, Even though, But for | Guarda el recibo. Si no, no te harán el reembolso. | Otherwise = si no.
Supposing she ____ no, what would you do? | said | saying, to say, would say | Y si ella dijera que no, ¿qué harías? | Hipótesis del presente con would you do: pasado simple.
He passed the exam, ____ he had hardly studied. | even though | even if, otherwise, as long as | Aprobó el examen, aunque casi no había estudiado. | Un hecho: even though.
The plan is perfect ____ nobody finds out. | as long as | even though, otherwise, but for | El plan es perfecto siempre que nadie se entere. | Condición necesaria: as long as.
But for your advice, I ____ that offer. | would have accepted | would accept, had accepted, will accept | Si no fuera por tu consejo, habría aceptado esa oferta. | But for + resultado pasado: would have + participio.
Even if she ____ me an apology tomorrow, I wouldn't forgive her. | sent | sends, had sent, would send | Aunque me mandara una disculpa mañana, no la perdonaría. | Hipótesis del presente: even if + pasado simple.
Lock the door; ____ somebody might walk in. | otherwise | even if, supposing, but for | Cierra con llave; si no, podría entrar alguien. | Otherwise = si no.
____ the lawyer, he would have gone to prison. | But for | Supposing, Otherwise, As long as | Si no fuera por el abogado, habría ido a prisión. | But for + nombre = si no fuera por.`
	}),
	listen('en_b2_1_listen_what_if', 'The what-if game', {
		covers: ['enb21.mixed-conditionals'],
		hook: `Elena y Jonah juegan al «¿y si…?»: una decisión distinta y cómo sería su vida hoy. Pero cada «y si» tiene su precio.`,
		intro: `Dos amigos se sientan una noche de domingo a imaginar cómo serían sus vidas si hubieran decidido otra cosa. Vas a oír los mixed conditionals de esta lección: if I had accepted, I would be living… (pasado → hoy) y if I weren't so cautious, I would have said yes (cómo soy → lo que pasó). Escucha primero para saber qué decisión cuenta cada uno, y luego busca los datos: lugares, años, semanas. Algunas preguntas piden entender lo que Jonah y Elena sienten sin decirlo con claridad.`,
		tips: [
			rule(`Qué decisión y qué consecuencia`, `En cada «what if» hay dos partes: lo que no hicieron (if I had accepted… / if I hadn't gone into marketing…) y cómo sería hoy (I would be living… / I wouldn't be married…). Apunta las dos con una palabra: Jonah = Portland / ocean; Elena = piano / band.`, [[`If I had accepted the job, I would be living by the ocean now.`, `Si hubiera aceptado el trabajo, ahora viviría junto al océano.`, `had accepted,would be living`], [`If I hadn't gone into marketing, I wouldn't be married to him.`, `Si no hubiera entrado en marketing, no estaría casada con él.`, `hadn't gone,wouldn't be married`]], [`«If I had accepted» habla de…`, `algo que no hizo`, `algo que hizo / algo que hará`, `Had + participio en un if irreal: no ocurrió.`], { visual: pairs(`lo que no hicieron`, `cómo sería hoy`, [[`Jonah did not take the Portland job.`, `He would be living by the ocean, less stressed.`], [`Elena stopped playing the piano.`, `She could be playing in a band.`], [`Elena went into marketing.`, `She is married to Dan.`]], `Una decisión, una vida distinta.`) }),
			rule(`Cómo soy y lo que pasó`, `Jonah dice if I weren't so cautious, I would have said yes: su forma de ser (hoy y siempre) explica lo que ocurrió entonces. Escucha were / weren't en la primera mitad y would have + participio en la segunda. Es la mezcla al revés.`, [[`If I weren't so cautious, I would have said yes.`, `Si no fuera tan cauteloso, habría dicho que sí.`, `weren't,would have said`], [`If I were more stubborn, I would have fought for it.`, `Si fuera más terca, habría luchado por ello.`, `were,would have fought`]], [`«If I weren't so shy, I would have spoken» significa que la persona…`, `es tímida y no habló`, `es valiente y habló / habló por timidez`, `Weren't shy: lo que es hoy; would have spoken: lo que no pasó.`]),
			rule(`Entre líneas`, `Nadie dice «me arrepiento» ni «estoy bien», pero se nota. Cuando Elena dice «I can't complain» y Jonah «every what-if has a price», quieren decir que las decisiones que tomaron también les dieron cosas buenas. Escucha los tonos de la conversación: broma, pena o conformidad.`, [[`So I can't complain.`, `Así que no puedo quejarme.`, `can't complain`], [`Every what-if has a price.`, `Cada «y si» tiene su precio.`, `has a price`]], [`«Every what-if has a price» sugiere que…`, `cada elección tiene pérdidas y ganancias`, `todo es muy caro / nadie decide bien`, `Una decisión distinta traería también otras pérdidas.`])
		],
		vocab: `a what-if = un «y si…»
cautious = cauteloso
a coin = moneda
to flip a coin = tirar una moneda
talent = talento
a band = banda de música
a teenager = adolescente
stubborn = terco
fit = en forma
impatient = impaciente
to chew = masticar
a price = precio`,
		remember: [`If + had + participio, would + verbo base: una decisión pasada, una vida de hoy.`, `If + were, would have + participio: cómo soy, lo que pasó.`],
		exam: EXAM_LISTEN,
		speakers: { Elena: 'female', Jonah: 'male' },
		passageTitle: 'The what-if game',
		text: `Elena: Do you ever play the what-if game?
Jonah: All the time. Mostly on Sunday evenings.
Elena: Okay, go. What's yours?
Jonah: Easy. If I had accepted the job in Portland five years ago, I would be living by the ocean now, and I would probably be a lot less stressed.
Elena: Why didn't you take it?
Jonah: Because I was scared. If I weren't so cautious, I would have said yes immediately. Instead, I made a list of pros and cons for three weeks, and by then they had hired somebody else.
Elena: Three weeks! You would have been better off flipping a coin.
Jonah: I know. What about you?
Elena: Mine is the piano. If I had kept practicing as a teenager, I could be playing in a band today. My teacher said I had real talent.
Jonah: So why did you stop?
Elena: My brother was born, and the apartment was tiny. My mom said the noise was too much. Honestly, if I were more stubborn, I would have fought for it.
Jonah: But if you had become a musician, you wouldn't have met Dan, right?
Elena: Right. I met him at my first office job. If I hadn't gone into marketing, I wouldn't be married to him now. So I can't complain.
Jonah: See? Every what-if has a price. If I had gone to Portland, I would never have met my neighbors, and they are the reason I got the dog.
Elena: The dog! If you hadn't gotten the dog, you wouldn't be so fit now.
Jonah: True. But if the dog weren't so impatient, he wouldn't have chewed my shoes this morning.
Elena: Ha! Fine. But next Sunday, I want a new game.`,
		tr: `Elena: ¿Alguna vez juegas al «¿y si…?»?
Jonah: Todo el tiempo. Sobre todo los domingos por la noche.
Elena: Bien, empieza. ¿Cuál es el tuyo?
Jonah: Fácil. Si hubiera aceptado el trabajo en Portland hace cinco años, ahora viviría junto al océano y probablemente estaría mucho menos estresado.
Elena: ¿Por qué no lo aceptaste?
Jonah: Porque tenía miedo. Si no fuera tan cauteloso, habría dicho que sí enseguida. En cambio, hice una lista de pros y contras durante tres semanas y para entonces ya habían contratado a otra persona.
Elena: ¡Tres semanas! Más te habría valido tirar una moneda.
Jonah: Lo sé. ¿Y el tuyo?
Elena: El mío es el piano. Si hubiera seguido practicando de adolescente, hoy podría estar tocando en una banda. Mi profesor decía que tenía talento de verdad.
Jonah: ¿Y por qué lo dejaste?
Elena: Nació mi hermano y el apartamento era diminuto. Mi mamá decía que el ruido era demasiado. Sinceramente, si fuera más terca, habría luchado por ello.
Jonah: Pero si te hubieras dedicado a la música, no habrías conocido a Dan, ¿verdad?
Elena: Cierto. Lo conocí en mi primer trabajo de oficina. Si no hubiera entrado en marketing, ahora no estaría casada con él. Así que no puedo quejarme.
Jonah: ¿Ves? Cada «¿y si…?» tiene su precio. Si hubiera ido a Portland, nunca habría conocido a mis vecinos, y ellos son la razón por la que tengo el perro.
Elena: ¡El perro! Si no hubieras tenido el perro, ahora no estarías tan en forma.
Jonah: Cierto. Pero si el perro no fuera tan impaciente, no me habría mordisqueado los zapatos esta mañana.
Elena: ¡Ja! Bueno. Pero el próximo domingo quiero un juego nuevo.`,
		q: `When do Elena and Jonah usually play the game? | on Friday nights | *on Sunday evenings | at work || «Mostly on Sunday evenings.» || ¿Cuándo suelen jugar al juego?
Where was the job Jonah did not take? | in Seattle | in Denver | *in Portland || «the job in Portland». || ¿Dónde estaba el trabajo que Jonah no aceptó?
How would Jonah's life be different now? | He would be richer. | *He would live by the ocean and be less stressed. | He would have no friends. || «I would be living by the ocean now… a lot less stressed». || ¿Cómo sería diferente la vida de Jonah ahora?
Why did he not take the job? | *He took too long to decide, and somebody else got it. | It paid too little. | He did not like the city. || «a list of pros and cons for three weeks, and by then they had hired somebody else». || ¿Por qué no aceptó el trabajo?
What does Jonah mean by «Every what-if has a price»? | *A different choice would have cost him something good too. | Everything is too expensive. | Nobody should play the game. || Si hubiera ido a Portland, no habría conocido a sus vecinos ni tendría perro. || ¿Qué quiere decir Jonah con «cada y si tiene su precio»?
What does Elena mean by «flipping a coin»? | She thinks he is lucky. | She wants money. | *She thinks he should have decided faster. || Una moneda decide en un segundo: él tardó tres semanas. || ¿Qué quiere decir Elena con «tirar una moneda»?
What instrument did Elena stop playing? | the guitar | the violin | *the piano || «Mine is the piano.» || ¿Qué instrumento dejó Elena?
Why did Elena stop? | She did not like it. | *The apartment was small and the noise was a problem. | Her teacher left. || «My brother was born, and the apartment was tiny… the noise was too much.» || ¿Por qué lo dejó?
What does Elena think would have helped her keep the piano? | *being more stubborn | being more famous | being more careful || «if I were more stubborn, I would have fought for it». || ¿Qué cree Elena que le habría ayudado a seguir con el piano?
Where did Elena meet Dan? | in a band | at a party | *at her first office job || «I met him at my first office job.» || ¿Dónde conoció Elena a Dan?
What field did Elena go into? | *marketing | music | medicine || «If I hadn't gone into marketing». || ¿En qué campo entró Elena?
What does «I can't complain» tell us about Elena? | She is angry. | *She is happy with how things turned out. | She wants to change her life. || Si la decisión la llevó a Dan, está contenta con el resultado. || ¿Qué dice «no puedo quejarme» sobre Elena?
Why did Jonah get his dog? | He found it in the street. | Elena gave it to him. | *His neighbors are the reason. || «they are the reason I got the dog». || ¿Por qué tiene Jonah un perro?
What is the tone of the end of the conversation? | *light and friendly | sad and serious | angry || Bromean con el perro y Elena pide otro juego. || ¿Cuál es el tono del final de la conversación?`
	}),
	fill('en_b2_1_unreal_present', "It's time, would rather, as if", {
		covers: ['enb21.unreal-present'],
		hook: `«Ya es hora de que nos vayamos», «preferiría que no fumaras», «habla como si lo supiera todo»: en español estas frases llevan subjuntivo; en inglés llevan un pasado que no habla del pasado.`,
		intro: `En tres estructuras muy comunes el inglés usa un pasado simple para hablar del presente o del futuro, igual que el español usa el subjuntivo imperfecto. It's time + sujeto + pasado (it's time we left) dice que ya hay que hacerlo; would rather + sujeto + pasado (I'd rather you didn't) expresa una preferencia sobre lo que hace otra persona; as if / as though + pasado (he talks as if he knew everything) compara con algo que no es verdad. Ese pasado es irreal: es un paso atrás que significa «no es así ahora». Para el pasado de verdad, el paso atrás es had + participio.`,
		tips: [
			rule(`It's time + sujeto + pasado`, `It's time, it's high time y it's about time + sujeto + pasado simple significan «ya es hora de que»: It's high time you found a job. Habla del presente, con un matiz de impaciencia. Con el mismo sujeto puedes usar it's time to + verbo (It's time to go), sin matiz de crítica.`, [[`It's high time you found a job.`, `Ya es hora de que encuentres trabajo.`, `found`], [`It's time we ordered.`, `Ya es hora de que pidamos.`, `ordered`]], [`«Ya es hora de que te vayas»: It's time you ____.`, `left`, `leave / will leave`, `It's time + sujeto + pasado simple.`], { trap: `Con it's time + sujeto, el verbo va en pasado y no en infinitivo: «It's time you to go» y «It's time you will go» están mal.`, visual: pairs(`quieres decir`, `inglés`, [[`Ya es hora de que te levantes.`, `It's time you got up.`], [`Ya es hora de que lo digamos.`, `It's high time we said it.`], [`Es hora de irnos (los dos).`, `It's time to go.`]], `El pasado habla del presente.`) }),
			rule(`I'd rather + pasado`, `Con el mismo sujeto, would rather + verbo base: I'd rather stay home. Con otra persona, would rather + sujeto + pasado simple: I'd rather you didn't call after ten. Y si te quejas de algo ya hecho, had + participio: I'd rather you hadn't told her. La negativa es didn't, no don't. En un inglés más formal de EE. UU. también se oye I'd rather you not call.`, [[`I'd rather stay home.`, `Prefiero quedarme en casa.`, `rather stay`], [`I'd rather you didn't call after ten.`, `Preferiría que no llamaras después de las diez.`, `rather you didn't call`]], [`«Preferiría que vinieras»: I'd rather you ____.`, `came`, `will come / to come`, `Otra persona: would rather + sujeto + pasado.`], { visual: pairs(`quién`, `forma`, [[`el mismo sujeto`, `I'd rather + verbo base`], [`otra persona (ahora)`, `I'd rather you + pasado simple`], [`otra persona (antes)`, `I'd rather you + had + participio`]], `Tres usos de would rather.`) }),
			rule(`As if / as though`, `As if y as though comparan con algo irreal o dudoso. Con un pasado simple, el contraste es con el presente: She talks as if she knew everything (pero no lo sabe). Con had + participio, con el pasado: He looked as if he had seen a ghost. Si lo que dices puede ser verdad, vale el presente: He looks as if he's tired (probablemente lo está).`, [[`She talks as if she knew everything.`, `Habla como si lo supiera todo.`, `as if she knew`], [`He looked as if he had seen a ghost.`, `Parecía haber visto un fantasma.`, `as if he had seen`]], [`«Habla como si fuera mi jefe (pero no lo es)»: He talks as if he ____ my boss.`, `were`, `is / has been`, `Algo que no es verdad: pasado (were).`]),
			rule(`Pasado irreal o pasado de verdad`, `Mira el momento de la acción. Presente o futuro: pasado simple. Pasado: had + participio. It's time we left (ahora); I'd rather you hadn't left (antes); as if nothing had happened (antes del momento del que hablas). Were vale para todas las personas: as if I were, as if he were.`, [[`I'd rather you hadn't left so early.`, `Preferiría que no te hubieras ido tan pronto.`, `rather you hadn't left`], [`She acted as if nothing had happened.`, `Actuó como si no hubiera pasado nada.`, `as if nothing had happened`]], [`Algo que ya pasó: I'd rather you ____ told him.`, `hadn't`, `didn't / wouldn't`, `Un hecho pasado: had + participio.`])
		],
		recall: [`I wish I had more time. If I were you, I'd go. (B1.1: wish, second conditional)`, `It's time we left. I'd rather you didn't. He talks as if he knew. (hoy: otros usos del pasado irreal)`],
		remember: [`It's (high) time + sujeto + pasado; I'd rather + sujeto + pasado; as if + pasado.`, `Para el pasado de verdad: had + participio. Were con todas las personas.`],
		vocab: `a deadline = fecha límite
a habit = hábito
to smoke = fumar
a ghost = fantasma
a millionaire = millonario
politics = política
a bike lane = ciclovía
to order = pedir (comida)
to show off = presumir
embarrassed = avergonzado
It's about time = Ya era hora
nothing happened = no pasó nada`,
		table: { columns: [`estructura`, `forma`, `ejemplo`], rows: [[`it's (high) time`, `+ sujeto + pasado`, `It's time we left.`], [`would rather (otra persona)`, `+ sujeto + pasado`, `I'd rather you stayed.`], [`would rather (antes)`, `+ sujeto + had + participio`, `I'd rather you hadn't.`], [`as if / as though`, `+ pasado o had + participio`, `He talks as if he knew.`]] },
		context: [`My neighbor has a loud dog. It's high time he did something about it. I'd rather he didn't tie it up outside at night, but he behaves as though the street belonged to him. Yesterday I told him politely, and he looked at me as if I had asked for a million dollars.`, `Mi vecino tiene un perro ruidoso. Ya es hora de que haga algo al respecto. Preferiría que no lo atara afuera por la noche, pero se comporta como si la calle fuera suya. Ayer se lo dije con educación y me miró como si le hubiera pedido un millón de dólares.`],
		mistakes: [[`It's time we go.`, `It's time we went.`, `Con it's time + sujeto va el pasado simple.`], [`I'd rather you don't smoke here.`, `I'd rather you didn't smoke here.`, `Con would rather y otra persona, el verbo va en pasado: didn't.`]],
		s: `It's high time we ____ for the airport. | left | to leave, will leave, leaving | Ya es hora de que salgamos hacia el aeropuerto. | It's high time + sujeto + pasado simple.
I'd rather you ____ use my laptop without asking. | didn't | can't, haven't, won't | Preferiría que no usaras mi computadora sin preguntar. | Would rather + otra persona + pasado: didn't.
He gives orders as if he ____ the boss, but he is only an intern. | were / was | being, will be, would be | Da órdenes como si fuera el jefe, pero solo es un pasante. | Algo que no es verdad: as if + were.
My boss behaves as though the company ____ to him, but his father owns it. | belonged | will belong, was belonging, would belong | Mi jefe se comporta como si la empresa fuera suya, pero el dueño es su padre. | Algo que no es verdad: as though + pasado simple.
Would you rather we ____ on Friday or on Saturday? | met | to meet, meeting, would meet | ¿Prefieres que nos veamos el viernes o el sábado? | Would rather + sujeto + pasado simple.
Mia looked as if she ____ a marathon. | had run | ran, has run, would run | Mia parecía haber corrido un maratón. | Algo anterior a looked: as if + had + participio.
I'd rather ____ a taxi than drive in this snow. | take | to take, taking, took | Prefiero tomar un taxi que manejar con esta nieve. | Con el mismo sujeto: would rather + verbo base.
It's about time the city ____ more bike lanes. | built | builds, will build, to build | Ya era hora de que la ciudad construyera más ciclovías. | It's about time + sujeto + pasado simple.
I'd rather you ____ told anyone about my plans yesterday. | hadn't | didn't, wouldn't, haven't | Preferiría que no hubieras contado ayer mis planes a nadie. | Un hecho pasado: would rather + had + participio.
He greeted me warmly, as if we ____ never argued. | had | have, would, were | Me saludó con cariño, como si nunca hubiéramos discutido. | Algo anterior a su saludo: as if + had + participio.
It's time ____. | we went to bed | - | Ya es hora de que nos vayamos a la cama. | It's time + sujeto + pasado simple. | tiles: we, went, to, bed, had
I'd rather ____. | you didn't tell him | - | Preferiría que no se lo dijeras. | Would rather + otra persona + didn't + verbo base. | tiles: you, didn't, tell, him, told
He spends money as if he ____ a millionaire. | were / was | has been, will be, would be | Gasta dinero como si fuera millonario. | Algo irreal: as if + were (o was).
The meeting is boring. It's time they ____ it. | ended | end, will end, to end | La reunión es aburrida. Ya es hora de que la terminen. | It's time + sujeto + pasado simple.
Would you rather I ____ the window? | closed | to close, closing, will close | ¿Prefieres que cierre la ventana? | Would rather + sujeto + pasado simple.
My mother talks to me as if I ____ five years old. | were / was | being, will be, have been | Mi madre me habla como si tuviera cinco años. | Algo que no es verdad: as if + were.
I'd rather ____ online than wait in line. | order | to order, ordering, ordered | Prefiero pedir en línea que hacer fila. | Con el mismo sujeto: would rather + verbo base.
I'd rather you ____ me the truth now than find out later. | told | to tell, would tell, telling | Preferiría que me dijeras la verdad ahora que enterarme después. | Would rather + otra persona + pasado simple.
It's high time he ____ for a job: he has been at home for a year. | looked | looks, will look, looking | Ya es hora de que busque trabajo: lleva un año en casa. | It's high time + sujeto + pasado simple.
He stood there as though he ____ what to say. | didn't know | doesn't know, wouldn't know, hasn't known | Se quedó allí como si no supiera qué decir. | Escena en pasado (stood): as though + pasado simple (didn't know).`
	}),
	read('en_b2_1_read_chicago_river', 'The river that flows backward', {
		covers: ['enb21.unreal-present', 'enb21.passive-reporting'],
		hook: `En 1900, Chicago hizo algo que parece imposible: dio la vuelta a un río. Ahora corre hacia el otro lado. Y se hizo por una razón muy poco romántica.`,
		intro: `A finales del siglo XIX, Chicago echaba sus desechos al río Chicago, y el río desembocaba en el lago Míchigan, de donde la ciudad sacaba el agua potable. Los ingenieros encontraron una solución audaz: cambiar el sentido de la corriente. Es un texto de historia con causas, una gran obra y quejas de los vecinos. Habrá formas irreales («si no lo hubieran hecho…») y frases del tipo «se dice que…». Lee entero primero y luego busca las respuestas. Algunas preguntas piden leer entre líneas: por qué protestó cierta gente y qué opinaba la ciudad.`,
		tips: [
			rule(`Problema, solución, consecuencia`, `Un texto sobre una obra importante suele seguir tres pasos: el problema (waste poured into the river), la solución (the river was reversed) y las consecuencias, buenas y malas (safer water, but new worries). Busca las palabras que lo marcan: so, instead, however, but, although.`, [[`The river flowed into the lake, where the city got its water.`, `El río desembocaba en el lago, de donde la ciudad sacaba el agua.`, `flowed into the lake`], [`The cure had a cost, however.`, `La solución tuvo un coste, sin embargo.`, `however`]], [`«However» introduce…`, `un contraste`, `una causa / una lista`, `However marca un contraste con lo anterior.`], { visual: { kind: `timeline`, axis: { start: `1892`, end: `después`, now: `hoy` }, marks: [{ at: -2.8, label: `1892`, de: `Digging begins.` }, { at: -1.8, label: `January 1900`, de: `The river starts to flow the other way.` }, { at: -1.0, label: `1906`, de: `The Supreme Court does not stop the canal.` }] } }),
			rule(`Se dice, se cree`, `Los textos de historia usan it is said / believed / often argued that… y he is thought to have… para presentar ideas que no son seguras. Fíjate: no es un hecho, es lo que se cree. En español: «se dice que», «se cree que». Verás esta estructura completa en la lección sobre el passive reporting.`, [[`It is often said that it was a great feat.`, `Suele decirse que fue una gran hazaña.`, `It is often said`], [`The canal is believed to have saved many lives.`, `Se cree que el canal salvó muchas vidas.`, `is believed to have saved`]], [`«Is believed to have saved» presenta…`, `una idea no del todo segura`, `un hecho comprobado / una orden`, `Is believed = se cree: no es un hecho.`]),
			rule(`Si no lo hubieran hecho…`, `El texto imagina qué habría pasado de otra forma: If the river had not been reversed, the city might not have grown so fast. Es un third conditional con might (quizá). Cuando veas if + had + participio, piensa: ¿qué no ocurrió y qué se imagina?`, [[`If they hadn't acted, more people would have died.`, `Si no hubieran actuado, habrían muerto más personas.`, `If they hadn't acted`], [`It's time the problem was solved, they said.`, `Ya era hora de que se resolviera el problema, decían.`, `It's time`]], [`«If the canal hadn't been built…» habla de…`, `algo que no ocurrió`, `algo que ocurrirá / algo que ocurre cada día`, `If + had + participio: un hecho pasado irreal.`])
		],
		vocab: `a river = río
a canal = canal
sewage = aguas residuales
waste = desechos
typhoid = fiebre tifoidea
cholera = cólera
an engineer = ingeniero
a gate = compuerta
a lawsuit = demanda
to dye = teñir
downstream = río abajo
a feat = hazaña`,
		remember: [`Problema, solución, consecuencia: however, instead, so.`, `It is said / believed that…: no es un hecho seguro. If + had + participio: lo que no pasó.`],
		exam: EXAM_READ,
		passageTitle: 'The river that flows backward',
		text: `At the end of the nineteenth century, Chicago had a problem that people could smell. The city was growing fast, and its homes, slaughterhouses and factories poured their waste into the Chicago River. The river flowed into Lake Michigan, and Lake Michigan was where the city got its drinking water. Diseases such as typhoid and cholera spread, and many people died.

The engineers found a bold answer: if the river could not be cleaned, it had to be turned around. Between 1892 and 1900, workers dug a canal about 28 miles long. When the gates were opened in January 1900, the river began to flow the other way, away from the lake and toward the Mississippi River system. Chicago's waste was now sent downstream, and the city's drinking water was safer.

Not everybody was pleased. The people of St. Louis, farther down the river, feared that Chicago's sewage would poison their water, and the state of Missouri took Illinois to court. Many people downstream felt it was time someone stopped Chicago. But in 1906, the Supreme Court did not stop the canal.

Chicagoans themselves were proud. It is often said that the reversal was one of the great engineering feats of its time, and it is believed to have saved countless lives. Some people even argue that, if the river had not been reversed, the city might not have kept growing so fast.

Like most cures, this one had a cost. Today, scientists worry that invasive fish, such as Asian carp, could use the canal to reach the Great Lakes, and the work goes on to keep them out. Every March, the river is dyed bright green for St. Patrick's Day, a tradition that began in 1962. Few visitors who watch it know that, for more than a century, the river has been flowing in the wrong direction on purpose.`,
		tr: `A finales del siglo XIX, Chicago tenía un problema que la gente podía oler. La ciudad crecía rápidamente y sus casas, mataderos y fábricas echaban sus desechos al río Chicago. El río desembocaba en el lago Míchigan y el lago Míchigan era de donde la ciudad sacaba su agua potable. Se extendieron enfermedades como la fiebre tifoidea y el cólera, y murió mucha gente.

Los ingenieros encontraron una respuesta audaz: si no se podía limpiar el río, había que darle la vuelta. Entre 1892 y 1900, los obreros excavaron un canal de unas 28 millas de largo. Cuando se abrieron las compuertas en enero de 1900, el río empezó a fluir en sentido contrario, alejándose del lago y hacia el sistema del río Misisipi. Los desechos de Chicago se enviaban ahora río abajo y el agua potable de la ciudad era más segura.

No todos quedaron contentos. La gente de St. Louis, más abajo en el río, temía que las aguas residuales de Chicago envenenaran su agua, y el estado de Misuri llevó a Illinois a los tribunales. Muchos río abajo pensaban que ya era hora de que alguien detuviera a Chicago. Pero en 1906 la Corte Suprema no detuvo el canal.

Los propios habitantes de Chicago estaban orgullosos. Suele decirse que la inversión fue una de las grandes hazañas de ingeniería de su tiempo y se cree que salvó incontables vidas. Algunos incluso sostienen que, si no se hubiera invertido el río, la ciudad quizá no habría seguido creciendo tan rápido.

Como la mayoría de las curas, esta tuvo un coste. Hoy los científicos temen que peces invasores, como la carpa asiática, puedan usar el canal para llegar a los Grandes Lagos, y se sigue trabajando para impedírselo. Cada marzo el río se tiñe de verde brillante por el día de San Patricio, una tradición que empezó en 1962. Pocos visitantes que lo miran saben que, desde hace más de un siglo, el río corre a propósito en el sentido contrario.`,
		q: `What was Chicago's problem at the end of the nineteenth century? | too little water | *waste in the river that polluted the drinking water | too many bridges || «poured their waste into the Chicago River… the lake… drinking water». || ¿Cuál era el problema de Chicago a finales del siglo XIX?
Where did the city get its drinking water? | from the Mississippi | from wells | *from Lake Michigan || «Lake Michigan was where the city got its drinking water.» || ¿De dónde sacaba la ciudad el agua potable?
Which diseases spread? | measles and flu | *typhoid and cholera | malaria and plague || «Diseases such as typhoid and cholera spread». || ¿Qué enfermedades se extendieron?
What was the engineers' idea? | to clean the lake | to move the city | *to turn the river around || «if the river could not be cleaned, it had to be turned around». || ¿Cuál fue la idea de los ingenieros?
How long was the canal? | about 2.8 miles | *about 28 miles | about 280 miles || «a canal about 28 miles long». || ¿Qué longitud tenía el canal?
When did the river begin to flow the other way? | in 1892 | in 1906 | *in January 1900 || «When the gates were opened in January 1900». || ¿Cuándo empezó el río a fluir en sentido contrario?
Where did the waste go after that? | into the lake | *downstream, away from the lake | into the sea || «Chicago's waste was now sent downstream». || ¿Adónde iban los desechos después?
Why were people in St. Louis worried? | *They thought the sewage would poison their water. | They did not want visitors. | They needed more rain. || «feared that Chicago's sewage would poison their water». || ¿Por qué estaba preocupada la gente de St. Louis?
What did the Supreme Court decide in 1906? | to close the canal | to build a new canal | *not to stop the canal || «the Supreme Court did not stop the canal». || ¿Qué decidió la Corte Suprema en 1906?
What does «felt it was time someone stopped Chicago» show? | *Many people were tired of what Chicago was doing. | Everybody loved Chicago. | Chicago had stopped already. || «felt it was time someone stopped Chicago»: pensaban que ya era hora. || ¿Qué muestra «era hora de que alguien detuviera a Chicago»?
Why does the text say the reversal «is believed to have saved» lives? | The text says it did not save lives. | *«Believed» means people think so, but it is not certain. | The author is angry. || «it is believed to have saved countless lives»: no es un hecho comprobado, es lo que se cree. || ¿Por qué dice el texto que se «cree» que la inversión salvó vidas?
What do some people argue about Chicago's growth? | The canal slowed it down. | *The city might not have kept growing so fast without the reversal. | The river had nothing to do with it. || «if the river had not been reversed, the city might not have kept growing so fast». || ¿Qué sostienen algunos sobre el crecimiento de Chicago?
What worries scientists today? | The river is too green. | The canal is too short. | *Invasive fish could reach the Great Lakes. || «invasive fish, such as Asian carp, could use the canal». || ¿Qué preocupa hoy a los científicos?
What does the author mean by «the river has been flowing in the wrong direction on purpose»? | *The river flows backward deliberately, because people made it so. | The river is broken. | Nobody knows why it flows that way. || Es una paradoja: el sentido «equivocado» fue elegido a propósito. || ¿Qué quiere decir el autor con «a propósito»?`
	}),
	fill('en_b2_1_modals_past', 'Needn\'t have, was supposed to, should have', {
		covers: ['enb21.modals-past'],
		hook: `«No hacía falta que trajeras flores», «se suponía que llegaría a las ocho», «podrías habérmelo dicho»: el español lo dice con tres verbos distintos; el inglés usa modales con have + participio.`,
		intro: `Los verbos modales en pasado hablan de lo que era necesario, esperado o posible, y de cómo salió. Needn't have + participio dice que hiciste algo que no hacía falta (ya lo hiciste). Didn't need to + verbo dice que no hacía falta, y no dice si lo hiciste: el contexto lo aclara. Was / were supposed to + verbo cuenta lo que se esperaba, casi siempre con un matiz de «pero no pasó». Y should have, could have y might have, que ya conoces, dan consejos tardíos, posibilidades que no se aprovecharon y reproches. En inglés de Estados Unidos, needn't have es poco común y suena formal o británico: lo normal es didn't need to o didn't have to. Se entiende perfectamente y aparece en libros y exámenes, por eso se practica aquí.`,
		tips: [
			rule(`Needn't have o didn't need to`, `Needn't have + participio: lo hiciste y no hacía falta (You needn't have bought flowers: las compraste, y sobraban). Didn't need to + verbo base: no era necesario y normalmente no lo hiciste (I didn't need to buy flowers, so I didn't). En EE. UU. se prefiere decir I didn't need to buy flowers, but I did (o You didn't have to buy flowers); needn't have suena formal o británico, aunque se entiende.`, [[`You needn't have bought flowers; the hotel gave us some.`, `No hacía falta que compraras flores; el hotel nos dio unas.`, `needn't have bought`], [`I didn't need to buy flowers, so I didn't.`, `No necesitaba comprar flores, así que no las compré.`, `didn't need to buy`]], [`«No hacía falta que corrieras» (ya corriste): You ____.`, `needn't have run`, `didn't need to run / needn't run`, `Lo hiciste y sobraba: needn't have + participio.`], { trap: `«I needn't to go» y «I didn't need go» están mal: needn't va sin to y sin -ed; didn't need va con to + verbo base.`, visual: pairs(`forma`, `qué dice`, [[`needn't have + participio`, `lo hiciste, y no hacía falta`], [`didn't need to + verbo`, `no era necesario (¿lo hiciste? el contexto)`], [`didn't have to + verbo`, `igual, muy usado en EE. UU.`]], `Tres formas para «no hacía falta».`) }),
			rule(`Was / were supposed to`, `Was / were supposed to + verbo base: lo que se esperaba o se había acordado, y que normalmente no ocurrió. The movie was supposed to start at eight (pero empezó a las nueve). Con negativa y presente es una norma: You aren't supposed to park here (no se permite). En español: «se suponía que…», «debía…».`, [[`The movie was supposed to start at eight.`, `La película debía empezar a las ocho.`, `was supposed to start`], [`You aren't supposed to park here.`, `No se debe estacionar aquí.`, `aren't supposed to`]], [`«Se suponía que ayudaba»: She ____ help us.`, `was supposed to`, `should have / needs to`, `Una expectativa: was supposed to + verbo.`]),
			rule(`Should, could y might have`, `Should have + participio: lo correcto que no se hizo (You should have called me). Could have: la posibilidad que no se aprovechó (She could have won if she had trained). Might have: quizá era posible. Couldn't / can't have + participio: imposible (She can't have known). Shouldn't have: no era correcto.`, [[`You should have called me.`, `Deberías haberme llamado.`, `should have called`], [`She could have won if she had trained.`, `Podría haber ganado si hubiera entrenado.`, `could have won`]], [`«No deberías haberlo dicho»: You ____ said that.`, `shouldn't have`, `needn't have / can't have`, `Un reproche: shouldn't have + participio.`], { visual: pairs(`quieres decir`, `inglés`, [[`lo correcto que no hiciste`, `You should have asked.`], [`la posibilidad no aprovechada`, `You could have asked.`], [`lo hiciste y no hacía falta`, `You needn't have asked.`], [`lo que se esperaba`, `You were supposed to ask.`]], `Cuatro matices del pasado.`) }),
			rule(`Elegir el matiz`, `Necesidad: needn't have / didn't need to. Expectativa: was supposed to. Reproche o consejo tardío: should / shouldn't have. Posibilidad: could / might have. Imposible: can't / couldn't have. Pregúntate: ¿qué quiere decir el hablante sobre lo que pasó o no pasó?`, [[`We needn't have hurried; the bus was late.`, `No hacía falta que nos apuráramos; el autobús iba tarde.`, `needn't have hurried`], [`He was supposed to call, but he didn't.`, `Debía llamar, pero no lo hizo.`, `was supposed to call`]], [`Reproche: «Podrías haber avisado»: You ____ warned me.`, `could have`, `needn't have / were supposed`, `Una posibilidad no aprovechada: could have.`])
		],
		recall: [`You should call her. You must be careful. (A2: should, must)`, `You should have called her. You needn't have worried. It was supposed to arrive. (hoy)`],
		remember: [`needn't have + participio: lo hice y sobraba; didn't need to + verbo: no hacía falta.`, `was supposed to = se esperaba; should / could have = reproche o posibilidad no aprovechada.`],
		vocab: `a gift = regalo
a flight = vuelo
a wedding = boda
an invitation = invitación
a deadline = plazo
to warn = avisar
to rush = apresurarse
a mistake = error
a reproach = reproche
a rule = norma
allowed = permitido
in advance = con antelación`,
		table: { columns: [`quieres decir`, `forma`, `ejemplo`], rows: [[`lo hice y sobraba`, `needn't have + participio`, `I needn't have worried.`], [`no hacía falta`, `didn't need to + verbo`, `I didn't need to wait.`], [`se esperaba`, `was supposed to + verbo`, `She was supposed to call.`], [`reproche`, `should have + participio`, `You should have asked.`], [`posibilidad perdida`, `could have + participio`, `You could have asked.`]] },
		context: [`I was supposed to meet Dan at the station at six. I rushed all the way there, but the train was delayed, so I needn't have hurried. I could have stayed home for another hour. Dan texted: "You shouldn't have run! I didn't need you there so early."`, `Debía encontrarme con Dan en la estación a las seis. Corrí todo el camino, pero el tren llevaba retraso, así que no hacía falta que me apurara. Podría haberme quedado en casa una hora más. Dan escribió: «¡No deberías haber corrido! No necesitaba que llegaras tan temprano».`],
		mistakes: [[`You needn't to have come.`, `You needn't have come.`, `Needn't va sin to: needn't have + participio.`], [`She was suppose to call.`, `She was supposed to call.`, `Se escribe supposed, con -ed.`]],
		s: `We took umbrellas, but it never rained. We ____ them. | needn't have taken | mustn't have taken, can't have taken, wouldn't have to take | Llevamos paraguas, pero nunca llovió. No hacía falta que los lleváramos. | Lo hicimos y sobraba: needn't have + participio.
Luckily the shop was open, so I ____ go to the other store. | didn't need to | needn't have, mustn't, hadn't | Por suerte la tienda estaba abierta, así que no necesité ir a la otra. | Con go (verbo base): didn't need to go.
The train was ____ to arrive at nine, but it came at ten. | supposed | able, willing, ready | El tren debía llegar a las nueve, pero llegó a las diez. | Una expectativa que no se cumplió: was supposed to.
You ____ told me you were allergic! I would have cooked something else. | should have / could have | must have, would have, may have | ¡Debiste decirme que eras alérgico! Habría cocinado otra cosa. | Un reproche: should / could have + participio.
He ____ been home: his car wasn't in the driveway. | can't have / couldn't have | needn't have, should have, wasn't supposed to | No puede haber estado en casa: su carro no estaba en la entrada. | Imposible por una pista: can't / couldn't have + participio.
I ____ to pick up the kids at three, but I forgot. | was supposed | was able, would, could | Debía recoger a los niños a las tres, pero se me olvidó. | Una obligación acordada: was supposed to.
You ____ cooked so much; nobody was hungry. | needn't have | - | No hacía falta que cocinaras tanto; nadie tenía hambre. | Lo hiciste y sobraba: needn't have + participio. | tiles: needn't, have, to, had, need
You weren't ____ to touch that painting. Please step back. | supposed | bound, able, used | No debías tocar ese cuadro. Por favor, retroceda. | Una norma: weren't supposed to.
I'm sorry I forgot. I ____ written it down. | should have | must have, needn't have, can't have | Perdón por olvidarlo. Debería haberlo anotado. | Un reproche a sí mismo: should have + participio.
The doctor says I ____ come back next week; the test was fine. | don't need to / needn't | needn't have, shouldn't have, wasn't supposed to | El médico dice que no necesito volver la semana próxima; la prueba salió bien. | Es presente: don't need to o needn't + verbo base.
Why did you borrow it from the bank? You ____ asked me; I would have lent you the money. | could have / should have | must have, needn't have, can't have | ¿Por qué lo pediste prestado al banco? Podrías habérmelo pedido a mí; te habría prestado el dinero. | Una posibilidad no aprovechada: could have + participio.
Nobody told me the meeting was canceled. I ____ all that way. | needn't have driven | didn't need to drove, mustn't have driven, shouldn't drive | Nadie me dijo que se canceló la reunión. No hacía falta que manejara hasta allá. | Lo hice y sobraba: needn't have + participio.
Tom was ____ to be here at eight, but nobody has seen him. | supposed | able, used, enough | Tom debía estar aquí a las ocho, pero nadie lo ha visto. | Una expectativa sin cumplir: was supposed to.
She ____ known about the surprise party; she looked truly shocked. | can't have / couldn't have | needn't have, should have, was supposed to | No puede haber sabido de la fiesta sorpresa; parecía realmente impactada. | Imposible por una pista: can't / couldn't have + participio.
You ____ bring a gift, but it was kind of you. | didn't need to / didn't have to | needn't have, shouldn't, mustn't have | No necesitabas traer un regalo, pero fue amable de tu parte. | Con bring (verbo base): didn't need to bring.
Why didn't you wake me? I ____ to be at work at seven! | was supposed | used, could have, should | ¿Por qué no me despertaste? ¡Debía estar en el trabajo a las siete! | Una obligación acordada: was supposed to.
I knew the answer and I stayed silent. I ____ said something. | should have / could have | needn't have, can't have, mustn't have | Sabía la respuesta y me quedé callado. Debería haber dicho algo. | Un reproche a sí mismo: should have + participio.
The flight was delayed three hours, so we ____ rushed to the airport. | needn't have | needn't, didn't need, couldn't | El vuelo se retrasó tres horas, así que no hacía falta que corriéramos al aeropuerto. | Lo hicimos y sobraba: needn't have + participio.
It was a secret! You ____ told her about it. | shouldn't have | mustn't have, wouldn't have, don't need to | ¡Era un secreto! No debiste contárselo. | Un reproche: shouldn't have + participio.
The package ____ to arrive on Monday, but it came on Thursday. | was supposed | was able, had better, would | El paquete debía llegar el lunes, pero llegó el jueves. | Una expectativa sin cumplir: was supposed to.`
	}),
	fill('en_b2_1_modals_likelihood', 'Likelihood: bound to, likely to, no way', {
		covers: ['enb21.modals-likelihood'],
		hook: `«Seguro que gana», «es poco probable que venga», «de ninguna manera lo termino hoy»: el inglés tiene fórmulas para cada grado de probabilidad, además de will y might.`,
		intro: `Ya conoces must, might y can't para hacer deducciones. A este nivel se necesitan más formas para decir cuánto crees que algo va a pasar. Be bound to + verbo y be sure to + verbo dicen «seguro que»; be likely to y be unlikely to, «es probable» y «es poco probable»; there's no way + frase, «de ninguna manera», «no hay forma de que». Todas llevan el verbo base detrás de to (She's bound to win), no un -ing ni un pasado. Para el pasado, there's no way + could have + participio: There's no way he could have known.`,
		tips: [
			rule(`Be bound to y be sure to`, `Be bound to + verbo base = «seguro que» (es lógico que ocurra): With that training, she's bound to win. Be sure to / be certain to dicen lo mismo: He's sure to call. Pero cuidado: en una orden, Be sure to + verbo significa «no olvides»: Be sure to lock the door.`, [[`With that training, she's bound to win.`, `Con ese entrenamiento, seguro que gana.`, `bound to win`], [`He's sure to call tonight.`, `Seguro que llama esta noche.`, `sure to call`]], [`«Seguro que se enoja»: He's ____ to get angry.`, `bound`, `used / able`, `Be bound to = seguro que.`], { trap: `«She's bound winning» y «She's bound to wins» están mal: después de to va el verbo base (win).`, visual: { kind: `scale`, low: `improbable`, high: `seguro`, caption: `¿Cuánta probabilidad dice cada forma?`, points: [{ at: 6, de: `There's no way he'll agree.`, en: `ni de broma` }, { at: 24, de: `He's unlikely to agree.`, en: `poco probable` }, { at: 66, de: `He's likely to agree.`, en: `probable` }, { at: 94, de: `He's bound to agree.`, en: `seguro` }] } }),
			rule(`Likely y unlikely`, `Be likely to + verbo base: Prices are likely to rise. Be unlikely to + verbo base: It's unlikely to snow in July. También con that: It's likely that prices will rise. Likely es adjetivo; como adverbio, «It will likely rain» se oye mucho en EE. UU., pero en un texto formal se prefiere It will probably rain.`, [[`Prices are likely to rise next year.`, `Es probable que los precios suban el año próximo.`, `likely to rise`], [`It's unlikely to snow in July.`, `Es poco probable que nieve en julio.`, `unlikely to snow`]], [`«Es poco probable que venga»: He's ____ to come.`, `unlikely`, `unable / not likely come`, `Poco probable: unlikely to + verbo base.`]),
			rule(`There's no way`, `There's no way + frase significa «de ninguna manera» o «no hay forma de que». Con presente o futuro: There's no way I'll finish today. Para el pasado: There's no way she could have known. Es más fuerte que probably not, y coloquial. Sinónimos: there's no chance, no way. Con no way solo: No way!`, [[`There's no way I'll finish by Friday.`, `No hay forma de que termine para el viernes.`, `no way I'll finish`], [`There's no way she could have known.`, `No hay forma de que haya podido saberlo.`, `could have known`]], [`«No hay forma de que esté listo»: There's no ____ it will be ready.`, `way`, `time / not`, `Fórmula fija: there's no way.`]),
			rule(`Pasado, presente y negativo`, `Todas estas formas tienen un equivalente para el pasado con could have o was / were bound to. She was bound to find out (era inevitable que se enterara). Y la negativa: He isn't likely to come (= es poco probable). Cuidado: not unlikely significa «bastante probable». Elige por el grado: seguro, probable, poco probable, imposible.`, [[`She was bound to find out sooner or later.`, `Era inevitable que se enterara tarde o temprano.`, `was bound to find out`], [`He isn't likely to come.`, `No es probable que venga.`, `isn't likely to come`]], [`«Era inevitable»: It was ____ to happen.`, `bound`, `able / used`, `Was bound to = era seguro.`])
		],
		recall: [`She must be tired. He might come. It can't be true. (B1: deducción)`, `She's bound to be tired. He's unlikely to come. There's no way it's true. (hoy)`],
		remember: [`be bound / sure / likely / unlikely to + verbo base; there's no way + frase.`, `Be sure to en una orden = no olvides.`],
		vocab: `a chance = posibilidad
a contract = contrato
a price = precio
to rise = subir
to pick up = contestar (el teléfono)
a result = resultado
a delay = retraso
inevitable = inevitable
eventually = al final
sooner or later = tarde o temprano
a rumor = rumor
to expect = esperar (algo)`,
		table: { columns: [`grado`, `forma`, `ejemplo`], rows: [[`seguro`, `bound / sure to + verbo`, `He's bound to call.`], [`probable`, `likely to + verbo`, `It's likely to rain.`], [`poco probable`, `unlikely to + verbo`, `She's unlikely to win.`], [`imposible`, `there's no way + frase`, `There's no way I'll go.`]] },
		context: [`I've studied for weeks, so I'm sure to pass the test, but my friend Leo is unlikely to. He hasn't opened a book. He thinks he's bound to be lucky. There's no way I'd bet on that, though. If he fails, he's likely to blame the teacher.`, `He estudiado semanas, así que seguro que apruebo, pero es poco probable que mi amigo Leo lo haga. No ha abierto un libro. Cree que seguro que tendrá suerte. De ninguna manera apostaría por eso. Si reprueba, es probable que culpe al profesor.`],
		mistakes: [[`She's bound winning the race.`, `She's bound to win the race.`, `Después de bound to va el verbo base.`], [`It's unlikely that he comes tomorrow.`, `It's unlikely that he'll come tomorrow.`, `Después de unlikely that va will (o would) para el futuro.`]],
		s: `With her experience, she is ____ to get the promotion. | bound | used, enough, ever | Con su experiencia, seguro que consigue el ascenso. | Seguro que: be bound to + verbo base.
It's cold and cloudy; it is ____ to snow tonight. | likely | able, used, ever | Hace frío y está nublado; es probable que nieve esta noche. | Probable: be likely to + verbo base.
He is unlikely to ____ the job; he has no experience. | get | getting, got, gets | Es poco probable que consiga el trabajo; no tiene experiencia. | Después de unlikely to va el verbo base: get.
There's no way I ____ finish this report by Friday. | can / will | am, do, have | De ninguna manera puedo terminar este informe para el viernes. | There's no way + frase: I can / I'll finish.
Without their best player, our team ____. | is bound to lose | - | Sin su mejor jugador, nuestro equipo seguro que pierde. | Be bound to + verbo base. | tiles: is, bound, to, lose, losing
Don't worry about the exam. You're ____ to pass; you've studied for weeks. | sure / bound / certain | unlikely, not, afraid | No te preocupes por el examen. Seguro que apruebas; has estudiado semanas. | Seguro que: sure, bound o certain to + verbo.
Be ____ to take your passport when you go to the airport. | sure | bound, likely, unlikely | Asegúrate de llevar tu pasaporte cuando vayas al aeropuerto. | Una orden: be sure to = no olvides.
There's no way he ____ have seen us; the room was completely dark. | could / would | is, may, must | No hay forma de que nos haya visto; la habitación estaba completamente a oscuras. | There's no way + could have + participio (pasado).
He is unlikely ____ late; he's always on time. | to be | be, being, will be | Es poco probable que llegue tarde; siempre es puntual. | Después de unlikely va to + verbo base.
With so many tourists coming, the hotels are ____ to be full in July. | likely | enough, ever, willing | Con tantos turistas, es probable que los hoteles estén llenos en julio. | Probable: be likely to + verbo base.
They've been dating for ten years; they're bound ____ married soon. | to get | get, getting, got | Llevan diez años saliendo; seguro que se casan pronto. | Bound + to + verbo base: to get.
The new phone is expensive; there's no ____ I'm buying it. | way | chance of, time, use | El teléfono nuevo es caro; de ninguna manera lo compro. | Fórmula fija: there's no way.
She's ____ to be disappointed when she hears the news. | bound | used, enough, ever | Seguro que se decepcionará cuando oiga la noticia. | Seguro que: be bound to + verbo base.
The company is ____ to hire more staff this year; it has just won three big contracts. | likely | unlikely, unable, unwilling | Es probable que la empresa contrate más personal este año; acaba de ganar tres grandes contratos. | El contexto es positivo: be likely to.
She's ____ to forget; she remembers every birthday. | unlikely | likely, bound, sure | Es poco probable que lo olvide; recuerda todos los cumpleaños. | El contexto dice lo contrario: unlikely to.
It was ____ to happen: the old bridge hadn't been repaired for years. | bound | able, used, ready | Tenía que pasar: el viejo puente no se reparaba desde hacía años. | Era inevitable: was bound to + verbo base.
A power outage has hit the whole block, so it's quite ____ that the museum will close early today. | likely | unlikely, unsure, sure | Un apagón dejó sin luz a toda la cuadra, así que es bastante probable que el museo cierre hoy más temprano. | Con un apagón en curso: it's likely that + will.
Don't bother calling him; there's no ____ he will pick up at this hour. | chance / way | matter, wish, use | No te molestes en llamarlo; no hay posibilidad de que conteste a esta hora. | Fórmula: there's no chance / no way + frase.
We are ____ to find a cheaper place; apartments here cost a fortune. | unlikely | bound, sure, able | Es poco probable que encontremos un lugar más barato; los apartamentos aquí cuestan una fortuna. | El contexto es negativo: unlikely to.
The weather forecast says it will be sunny, so it's ____ rain tomorrow. | unlikely to | bound to, sure to, likely to | El pronóstico dice que habrá sol, así que es poco probable que llueva mañana. | Con un pronóstico de sol: unlikely to + verbo.`
	}),
	listen('en_b2_1_listen_move', 'Should we move?', {
		covers: ['enb21.modals-likelihood', 'enb21.modals-past'],
		hook: `El casero sube el alquiler por segunda vez en dos años. Mara y Ben piensan en mudarse a una ciudad más barata, pero Mara tiene miedo de dejar la que ya es su casa.`,
		intro: `Una pareja habla de su futuro después de recibir un aviso de subida de alquiler. Oirás las formas de probabilidad de esta lección (bound to, likely to, unlikely to, there's no way) y también didn't need to (needn't have es más británico) y was supposed to. Escucha primero para saber qué proponen y qué teme cada uno, y luego busca los datos: cifras, años, porcentajes. Algunas preguntas piden entender lo que cada uno siente sin decirlo del todo, y a quién le cuesta más decidir.`,
		tips: [
			rule(`Cuánto creen que pasará`, `En el diálogo cada probabilidad tiene su forma: bound to (seguro), likely to (probable), unlikely to (poco probable), there's no way (imposible). Escúchalas y apunta de qué habla cada una: el alquiler, el trabajo, la transferencia, la mudanza. Así separas hechos de miedos.`, [[`It's bound to go up again.`, `Seguro que sube otra vez.`, `bound to go up`], [`They're unlikely to say no.`, `Es poco probable que digan que no.`, `unlikely to say no`]], [`«Unlikely» significa que algo…`, `probablemente no pasará`, `seguro pasará / ya pasó`, `Unlikely = poco probable.`], { visual: { kind: `scale`, low: `improbable`, high: `seguro`, caption: `Lo que Mara y Ben creen que pasará.`, points: [{ at: 8, de: `There's no way I can decide from a spreadsheet.`, en: `imposible` }, { at: 24, de: `They're unlikely to say no.`, en: `poco probable` }, { at: 66, de: `You're likely to find something.`, en: `probable` }, { at: 92, de: `The rent is bound to go up again.`, en: `seguro` }] } }),
			rule(`Cifras y porcentajes`, `Hay varias cifras que se parecen: two thousand three hundred, thirty percent, eight years, two years. Anota cada una con su palabra: rent, cheaper, since we moved, increases. Fíjate en el acento de thirty (THIRty) y thirteen (thirTEEN).`, [[`The rent goes up to $2,300.`, `El alquiler sube a 2.300 dólares.`, `$2,300`], [`It's thirty percent cheaper.`, `Es un treinta por ciento más barato.`, `thirty percent`]], [`«Thirty percent cheaper» significa que cuesta…`, `un 30 % menos`, `un 30 % más / treinta dólares menos`, `Cheaper = más barato.`]),
			rule(`Quién duda y quién empuja`, `Una decisión así tiene a alguien que propone (Ben) y a alguien que duda (Mara). Fíjate en las frases que usan: «I'd miss everything here» (duda), «Part of you wants to go» (empuja). El final es una solución intermedia: visitar la ciudad antes de decidir.`, [[`I'd miss everything here.`, `Extrañaría todo lo de aquí.`, `I'd miss`], [`Let's visit Pittsburgh for a weekend.`, `Visitemos Pittsburgh un fin de semana.`, `Let's visit`]], [`«Let's visit for a weekend» es…`, `una solución intermedia`, `una decisión final / una negativa`, `No deciden aún: primero van a ver.`])
		],
		vocab: `rent = alquiler
a landlord = casero
an increase = subida
a transfer = traslado
a job market = mercado laboral
a salary = sueldo
a spreadsheet = hoja de cálculo
a sofa = sofá
a lake = lago
a scholarship = beca
cheaper = más barato
terrified = aterrorizado`,
		remember: [`bound to = seguro; likely to = probable; unlikely to = poco probable; there's no way = imposible.`, `Quien duda y quien propone se oyen en lo que dicen; el final suele ser un acuerdo intermedio.`],
		exam: EXAM_LISTEN,
		speakers: { Mara: 'female', Ben: 'male' },
		passageTitle: 'Should we move?',
		text: `Mara: The landlord just sent an email. The rent goes up to $2,300 in March.
Ben: Again? That's the second increase in two years. It's bound to go up again next year.
Mara: That's what worries me. There's no way we can keep paying that, not if I want to save anything.
Ben: Then let's talk about Pittsburgh. My cousin says apartments there are about thirty percent cheaper, and bigger too.
Mara: Is the job market good there? You're likely to find something in your field, but I'm not so sure about mine.
Ben: Your company has an office there, remember? If you ask for a transfer, they're unlikely to say no. They keep saying they need people.
Mara: Maybe. But I'd miss everything here. Our friends, the lake, the café on the corner.
Ben: We'd make new friends. And honestly, we didn't need to buy that huge sofa. It won't fit in a smaller place.
Mara: We needed a sofa, Ben! Anyway, I was supposed to call my manager today about the transfer, and I haven't.
Ben: See? Part of you wants to go.
Mara: Part of me is terrified. When we moved here eight years ago, I cried every night for a month.
Ben: And now you always say you'd never leave.
Mara: Exactly. Moving is hard, but staying isn't free either.
Ben: So what do we do?
Mara: Let's visit Pittsburgh for a weekend. There's no way I can decide from a spreadsheet.
Ben: Deal. And if we like it, we're sure to wish we had tried sooner.
Mara: Or we hate it, and we're glad to have this apartment, even at $2,300.`,
		tr: `Mara: El casero acaba de mandar un correo. El alquiler sube a 2.300 dólares en marzo.
Ben: ¿Otra vez? Es el segundo aumento en dos años. Seguro que vuelve a subir el año que viene.
Mara: Eso es lo que me preocupa. De ninguna manera podemos seguir pagando eso, no si quiero ahorrar algo.
Ben: Entonces hablemos de Pittsburgh. Mi primo dice que allí los apartamentos son un treinta por ciento más baratos, y más grandes también.
Mara: ¿Hay buen mercado laboral allí? Es probable que tú encuentres algo en tu campo, pero no estoy tan segura en el mío.
Ben: Tu empresa tiene una oficina allí, ¿recuerdas? Si pides un traslado, es poco probable que digan que no. Siempre dicen que necesitan gente.
Mara: Quizá. Pero extrañaría todo lo de aquí. Nuestros amigos, el lago, la cafetería de la esquina.
Ben: Haríamos nuevos amigos. Y, sinceramente, no necesitábamos comprar ese sofá enorme. No cabrá en un lugar más pequeño.
Mara: ¡Necesitábamos un sofá, Ben! En fin, hoy se suponía que iba a llamar a mi jefe por el traslado y no lo he hecho.
Ben: ¿Ves? Una parte de ti quiere ir.
Mara: Una parte de mí está aterrorizada. Cuando nos mudamos aquí hace ocho años, lloré todas las noches durante un mes.
Ben: Y ahora siempre dices que nunca te irías.
Mara: Exacto. Mudarse es difícil, pero quedarse tampoco sale gratis.
Ben: Entonces, ¿qué hacemos?
Mara: Visitemos Pittsburgh un fin de semana. De ninguna manera puedo decidir con una hoja de cálculo.
Ben: Trato hecho. Y si nos gusta, seguro que desearemos haberlo intentado antes.
Mara: O lo odiamos y nos alegramos de tener este apartamento, incluso a 2.300.`,
		q: `What did the landlord's email say? | The apartment was sold. | *The rent goes up to $2,300 in March. | They must leave in March. || «The rent goes up to $2,300 in March.» || ¿Qué decía el correo del casero?
How many increases have there been in two years? | one | three | *two || «the second increase in two years». || ¿Cuántas subidas ha habido en dos años?
What does Ben think about next year's rent? | *It is bound to go up again. | It will go down. | It will stay the same. || «It's bound to go up again next year.» || ¿Qué piensa Ben de la renta del año que viene?
Who is more hesitant about moving? | Ben | *Mara | Neither of them || «I'd miss everything here… Part of me is terrified.» || ¿Quién duda más de mudarse?
How much cheaper are apartments in Pittsburgh, says Ben's cousin? | about three percent | about half | *about thirty percent || «about thirty percent cheaper». || ¿Cuánto más baratos son los apartamentos, según el primo de Ben?
Who is likely to find a job in their field? | Mara | *Ben | both || «You're likely to find something in your field». || ¿Quién probablemente encontrará trabajo en su campo?
Why does Ben think Mara's company will say yes? | *It has an office there and keeps saying it needs people. | It is closing. | Mara's manager is his friend. || «Your company has an office there… they need people». || ¿Por qué cree Ben que la empresa de Mara dirá que sí?
What would Mara miss? | *her friends, the lake and a café | her family | her office || «Our friends, the lake, the café on the corner.» || ¿Qué extrañaría Mara?
What does Ben say about the sofa? | They should buy a new one. | *They didn't need to buy it, because it won't fit in a smaller place. | It is perfect. || «we didn't need to buy that huge sofa». || ¿Qué dice Ben del sofá?
What was Mara supposed to do today? | pay the rent | visit Pittsburgh | *call her manager || «I was supposed to call my manager today». || ¿Qué se suponía que debía hacer Mara hoy?
What does Ben understand from the fact that Mara has not called? | She hates the idea. | *Part of her wants to go. | She forgot about it. || Ben dice: «Part of you wants to go». || ¿Qué entiende Ben de que Mara no haya llamado?
How did Mara feel when they moved there eight years ago? | excited | bored | *scared; she cried every night for a month || «I cried every night for a month.» || ¿Cómo se sintió Mara al mudarse allí hace ocho años?
What do they decide to do? | move right away | stay | *visit Pittsburgh for a weekend || «Let's visit Pittsburgh for a weekend.» || ¿Qué deciden hacer?
What does Mara mean by «staying isn't free either»? | The apartment is cheap. | *Staying also has costs, such as the rent. | Moving is easy. || Quedarse cuesta: el alquiler sube y no se ahorra. || ¿Qué quiere decir Mara con «quedarse tampoco sale gratis»?`
	}),
	fill('en_b2_1_passive_reporting', 'It is said that… / He is said to…', {
		covers: ['enb21.passive-reporting'],
		hook: `«Se dice que es muy rico», «se cree que el ladrón huyó anoche»: en español basta «se»; el inglés usa una pasiva con say, think, believe, expect y report.`,
		intro: `Los periódicos y los libros de historia están llenos de «se dice que…», «se cree que…», «se espera que…». El inglés tiene dos moldes. El primero empieza con it: It is said that he is very rich. El segundo pone la persona o cosa como sujeto: He is said to be very rich. Después de to va un infinitivo: to be (ahora), to have + participio (antes), to be + -ing (en curso). Sirve con verbos como say, think, believe, know, report, expect y consider. No hay «se»: en inglés hace falta is / are / was / were + participio.`,
		tips: [
			rule(`It is said / believed that + frase`, `Pon it + is / was + participio + that + una frase completa: It is believed that the bridge is unsafe. It was reported that two people were hurt. Es el molde más fácil: después de that, la frase es normal, con su propio tiempo.`, [[`It is believed that the bridge is unsafe.`, `Se cree que el puente es inseguro.`, `It is believed that`], [`It was reported that two people were hurt.`, `Se informó de que dos personas resultaron heridas.`, `It was reported that`]], [`«Se espera que llueva»: It ____ that it will rain.`, `is expected`, `expects / is expecting`, `Es + participio + that + frase.`], { trap: `«It says that he is rich» suena como si un cartel lo dijera. «Se dice que» es it is said that, o he is said to be.`, visual: pairs(`molde con it`, `molde con sujeto`, [[`It is said that she is ill.`, `She is said to be ill.`], [`It is believed that he left.`, `He is believed to have left.`], [`It is expected that prices will rise.`, `Prices are expected to rise.`]], `Dos formas para decir lo mismo.`) }),
			rule(`Sujeto + is said to + infinitivo`, `El sujeto de la frase va delante y después is / are said / thought / believed / expected + to + infinitivo. Ahora: to be, to work. Antes: to have + participio (The painting is thought to have been stolen in 1990). En curso: to be + -ing (The mayor is said to be working on a plan).`, [[`The mayor is said to be ill.`, `Se dice que el alcalde está enfermo.`, `is said to be`], [`The painting is thought to have been stolen in 1990.`, `Se cree que el cuadro fue robado en 1990.`, `to have been stolen`]], [`«Se cree que escapó»: He is believed ____.`, `to have escaped`, `to escape / escaping`, `Algo anterior: to have + participio.`], { visual: pairs(`cuándo`, `forma`, [[`ahora`, `is said to be / to know`], [`antes`, `is said to have been / to have left`], [`en curso`, `is said to be working`], [`pasado + antes`, `was said to have left`]], `El infinitivo cambia con el tiempo.`) }),
			rule(`Pasado: was said to y was believed that`, `Si la creencia era del pasado, el primer verbo también va en pasado: It was believed that the earth was flat. He was said to be the best player. Fíjate: la creencia puede ser de entonces, y lo que se dice puede ser anterior (was said to have left).`, [[`It was believed that the earth was flat.`, `Se creía que la Tierra era plana.`, `It was believed`], [`He was said to have left the country.`, `Se decía que había salido del país.`, `was said to have left`]], [`«Se creía que era rico»: He ____ to be rich.`, `was believed`, `is believed / believed`, `Una creencia del pasado: was believed to.`]),
			rule(`Verbos que se usan así`, `Se usan con este molde: say, think, believe, know, expect, report, consider, understand, claim, estimate. Se reserva para noticias, historia y textos formales: en una conversación lo normal es they say… o people think… Is supposed to be (se supone que es) también se usa: The restaurant is supposed to be excellent.`, [[`The restaurant is supposed to be excellent.`, `Se supone que el restaurante es excelente.`, `is supposed to be`], [`The company is estimated to employ 5,000 people.`, `Se estima que la empresa da empleo a 5.000 personas.`, `is estimated to employ`]], [`Un texto formal: «Se estima que»:`, `is estimated`, `estimates / is estimating`, `Pasiva con estimate: is estimated to.`])
		],
		recall: [`English is spoken here. It was built in 1850. (A2: pasiva)`, `It is said that she is rich. She is said to be rich. He is thought to have left. (hoy)`],
		remember: [`It is said that + frase; sujeto + is said to + infinitivo (to be, to have + participio).`, `Se usa en noticias e historia; en conversación, they say…`],
		vocab: `a rumor = rumor
a castle = castillo
a fortune = fortuna
a thief = ladrón
a painting = cuadro
a mayor = alcalde
to estimate = estimar
to claim = afirmar
to expect = esperar
to consider = considerar
according to = según
the news = las noticias`,
		table: { columns: [`molde con it`, `molde con sujeto`], rows: [[`It is said that he is rich.`, `He is said to be rich.`], [`It is thought that she left.`, `She is thought to have left.`], [`It is expected that it will rain.`, `It is expected to rain.`], [`It was believed that it was safe.`, `It was believed to be safe.`]] },
		context: [`The old house on Maple Street is said to be haunted. It is believed that a family disappeared there in 1920. The owner is thought to have buried a fortune under the floor, but nobody has found anything. It is reported that tourists come every fall.`, `La vieja casa de Maple Street, se dice, está embrujada. Se cree que una familia desapareció allí en 1920. Se piensa que el dueño enterró una fortuna bajo el suelo, pero nadie ha encontrado nada. Se informa de que cada otoño vienen turistas.`],
		mistakes: [[`He is said that he is rich.`, `He is said to be rich. / It is said that he is rich.`, `Con he como sujeto va to + infinitivo; con it, that + frase.`], [`She is thought to be left the country.`, `She is thought to have left the country.`, `Algo anterior: to have + participio.`]],
		s: `It ____ that the old castle is haunted. | is said | says, is saying, is say | Se dice que el viejo castillo está embrujado. | Molde con it: it is said that + frase.
He is said ____ very rich, but he lives in a small apartment. | to be | being, be, that is | Se dice que es muy rico, pero vive en un apartamento pequeño. | He is said + to + infinitivo: to be.
The thief is believed ____ the country last night. | to have left | leaving, to leave, having left | Se cree que el ladrón salió del país anoche. | Algo anterior (last night): to have + participio.
It is expected that the president ____ a speech tomorrow. | will give | gave, has given, to give | Se espera que el presidente dé un discurso mañana. | After that va una frase normal, con will por tomorrow.
The company ____ record profits next week. | is expected to announce | - | Se espera que la empresa anuncie ganancias récord la próxima semana. | Sujeto + is expected + to + verbo base. | tiles: is, expected, to, announce, expect
The painter is thought ____ the picture in 1890. | to have painted | to paint, painting, having painted | Se cree que el pintor hizo el cuadro en 1890. | Algo anterior: to have + participio.
It was believed that the Earth ____ flat. | was | is, has been, would | Se creía que la Tierra era plana. | Creencia del pasado: that + was.
Cats are said ____ nine lives. | to have | having, to has, have | Se dice que los gatos tienen nueve vidas. | Is said + to + have (infinitivo).
The missing hikers are reported ____ safe and well. | to be | being, to been, have been | Se informa de que los excursionistas desaparecidos están sanos y salvos. | Ahora: are reported + to be.
She is considered ____ the best chef in the city. | to be | being, be, that | Se la considera la mejor cocinera de la ciudad. | Is considered + to be.
The building ____ to have been built in 1850. | is believed | believes, was believing, has believe | Se cree que el edificio se construyó en 1850. | Pasiva: is believed to have been built.
It is reported that three people ____ injured in the accident. | were | to be, being, was | Se informa de que tres personas resultaron heridas en el accidente. | Después de that: frase normal en pasado, con plural: were.
He is said to ____ more than ten languages. | speak | speaks, speaking, spoken | Se dice que habla más de diez idiomas. | Después de to va el verbo base.
The old man is thought ____ a fortune hidden under his house. | to have | having, to has, have | Se piensa que el anciano tiene una fortuna escondida bajo su casa. | Is thought + to + have.
It is believed ____. | that the lake is very deep | - | Se cree que el lago es muy profundo. | Molde con it: that + frase completa. | tiles: that, the, lake, is, very, deep, to, be
Tomorrow's storm is expected ____ the worst in fifty years. | to be | being, to have been, be | Se espera que la tormenta de mañana sea la peor en cincuenta años. | Futuro: is expected to be.
The two companies ____ to have merged in secret last year. | are said | say, said, are saying | Se dice que las dos empresas se fusionaron en secreto el año pasado. | Are said + to have + participio.
At the time, the new medicine ____ to cure everything. | was believed | believed, is believing, has believed | En aquel entonces, se creía que la nueva medicina curaba todo. | Creencia del pasado: was believed to.
The lost city was thought ____ somewhere in the jungle. | to be | to have, being, be | Se pensaba que la ciudad perdida estaba en algún lugar de la selva. | Was thought + to be.
Now the town ____ to be one of the safest in the state. | is known | knows, known, is knowing | Hoy se sabe que el pueblo es uno de los más seguros del estado. | Is known + to be.`
	}),
	read('en_b2_1_read_seattle_underground', 'The city that raised its streets', {
		covers: ['enb21.passive-reporting', 'enb21.past-perfect-continuous'],
		hook: `Tras un incendio en 1889, Seattle decidió subir sus calles varios metros. Los pisos bajos de los edificios viejos quedaron bajo tierra, y hoy se pueden visitar.`,
		intro: `Seattle, en el estado de Washington, es una ciudad moderna con una ciudad antigua escondida debajo. El texto cuenta por qué sus calles estaban mal construidas, cómo un incendio dio a sus dirigentes una oportunidad y qué ocurrió con los pisos bajos. Verás formas de este nivel: el passive reporting (is said to have started, it is believed that) y el past perfect continuous (had been complaining). Lee entero primero y luego busca cada dato. Algunas preguntas piden leer entre líneas: por qué nadie se atrevía a subir las calles antes, y qué significa el final.`,
		tips: [
			rule(`Antes del incendio y después`, `El texto va en orden de causa y efecto: el problema de siempre (calles al nivel de la marea), el hecho que lo cambió (el incendio) y la decisión (subir las calles). Para lo que llevaba pasando antes se usa had been -ing: People had been complaining for years. Para lo posterior, el pasado simple.`, [[`People had been complaining for years.`, `La gente llevaba años quejándose.`, `had been complaining`], [`The city decided to raise its streets.`, `La ciudad decidió subir sus calles.`, `decided`]], [`«Llevaban años quejándose» pide…`, `had been complaining`, `were complained / complain`, `Había durado hasta un momento pasado: had been + -ing.`], { visual: { kind: `timeline`, axis: { start: `antes`, end: `después`, now: `hoy` }, marks: [{ at: -2.8, label: `before 1889`, de: `Tides flood the streets.` }, { at: -2.0, label: `June 6, 1889`, de: `The fire.` }, { at: -1.2, label: `after the fire`, de: `The streets are raised.` }, { at: -0.4, label: `1960s`, de: `Tours begin.` }] } }),
			rule(`Se dice y se cree`, `Dos cosas del texto no se saben seguras: cómo empezó el fuego (is said to have started) y si murió alguien (it is believed that nobody died). Fíjate cuándo el autor se protege con este molde: señala lo que viene de relatos antiguos y no de pruebas.`, [[`It is said to have started in a workshop.`, `Se dice que empezó en un taller.`, `is said to have started`], [`It is believed that nobody died.`, `Se cree que no murió nadie.`, `It is believed that`]], [`«Is said to have started» indica que el dato…`, `es un relato, no una prueba`, `es seguro / es falso`, `Is said = se dice.`]),
			rule(`Pies y bloques`, `Doce pies son unos 3,6 metros; treinta pies, unos 9 metros. Un block es una manzana de edificios. Veinticinco manzanas de la zona comercial son una parte enorme de una ciudad entonces pequeña. Fíjate en las palabras about, more than, as much as.`, [[`The streets were raised by twelve feet or more.`, `Las calles se subieron doce pies o más.`, `twelve feet or more`], [`About twenty-five blocks burned.`, `Se quemaron unas veinticinco manzanas.`, `About twenty-five blocks`]], [`Doce pies son más o menos…`, `3,6 metros`, `1,2 metros / 12 metros`, `Un pie son unos 30 cm: 12 pies, unos 3,6 m.`])
		],
		vocab: `a fire = incendio
a block = manzana (de edificios)
mud flats = terrenos fangosos
a tide = marea
a drain = desagüe
glue = pegamento
a wall = muro
a skylight = tragaluz
to raise = subir, elevar
to flood = inundar
a passage = pasadizo
a tour = visita guiada`,
		remember: [`Había durado hasta un momento pasado: had been -ing. Lo que se dice sin prueba: is said to have…, it is believed that…`, `Un pie son unos 30 cm; un block es una manzana de edificios.`],
		exam: EXAM_READ,
		passageTitle: 'The city that raised its streets',
		text: `In 1889, Seattle was a young city that had been growing very fast. It stood on muddy flats beside the water, and its streets were almost at the level of the tide. When the tide came in, water pushed up through the drains, and toilets sometimes overflowed. People had been complaining about it for years, but nobody had found the money, or the courage, to raise the streets.

Then, on June 6, 1889, a fire broke out. It is said to have started when a pot of glue boiled over in a workshop. The buildings were made of wood, and the flames spread quickly. By the next morning, about twenty-five blocks of the business district were gone. It is believed that nobody died, but the center of the city was in ruins.

The city leaders refused to rebuild at the old level. This time, they decided, the streets would be raised, by twelve feet or more, and in some places by as much as thirty. New buildings would be made of brick and stone instead of wood. While the work was being done, people had to use ladders to get from the new street down to the old sidewalk. In the end, the first floors of the old buildings were left underground, and shops moved to the new street level.

For years, some of these dark passages were used for storage. Thick glass skylights in the new sidewalks let a little daylight in, and over the years the sun is said to have turned the glass purple. Early in the twentieth century, the city closed the passages because they were considered unhealthy, and they were forgotten for decades. Since the 1960s, visitors have been able to walk through them on tours.

Without the fire, Seattle might still have been flooding at high tide today. For once, a disaster had helped a city solve a problem it had been ignoring.`,
		tr: `En 1889, Seattle era una ciudad joven que había estado creciendo muy rápido. Estaba sobre terrenos fangosos junto al agua y sus calles quedaban casi a la altura de la marea. Cuando subía la marea, el agua subía por los desagües y a veces se desbordaban los inodoros. La gente llevaba años quejándose, pero nadie había encontrado el dinero, o el valor, para subir las calles.

Entonces, el 6 de junio de 1889, estalló un incendio. Se dice que empezó cuando una olla de pegamento se desbordó en un taller. Los edificios eran de madera y las llamas se extendieron rápidamente. A la mañana siguiente habían desaparecido unas veinticinco manzanas del distrito comercial. Se cree que no murió nadie, pero el centro de la ciudad estaba en ruinas.

Los dirigentes de la ciudad se negaron a reconstruir al nivel antiguo. Esta vez, decidieron, las calles se subirían doce pies o más y en algunos sitios hasta treinta. Los edificios nuevos serían de ladrillo y piedra en lugar de madera. Mientras se hacía la obra, la gente tenía que usar escaleras de mano para pasar de la calle nueva a la acera vieja. Al final, los primeros pisos de los edificios viejos quedaron bajo tierra y las tiendas pasaron al nuevo nivel de la calle.

Durante años, algunos de esos pasadizos oscuros se usaron como almacén. Gruesos tragaluces de vidrio en las nuevas aceras dejaban pasar algo de luz y se dice que con los años el sol puso el vidrio de color púrpura. A principios del siglo XX la ciudad cerró los pasadizos porque se consideraban insalubres y se olvidaron durante décadas. Desde los años sesenta, los visitantes pueden recorrerlos en visitas guiadas.

Sin el incendio, Seattle quizá seguiría inundándose con la marea alta. Por una vez, un desastre había ayudado a una ciudad a resolver un problema que llevaba tiempo ignorando.`,
		q: `Where was Seattle built in 1889? | on a high mountain | in a dry desert | *on muddy flats beside the water || «It stood on muddy flats beside the water». || ¿Dónde estaba construida Seattle en 1889?
What happened when the tide came in? | *Water pushed up through the drains. | The streets froze. | The shops closed. || «water pushed up through the drains, and toilets sometimes overflowed». || ¿Qué pasaba cuando subía la marea?
Why had nobody raised the streets before the fire? | They did not know how. | *They had not found the money or the courage. | The streets were already high. || «nobody had found the money, or the courage, to raise the streets». || ¿Por qué nadie había subido las calles antes del incendio?
When did the fire start? | in 1950 | in the 1960s | *on June 6, 1889 || «on June 6, 1889, a fire broke out». || ¿Cuándo empezó el incendio?
How is the fire said to have started? | A lamp fell over. | A train caught fire. | *A pot of glue boiled over in a workshop. || «a pot of glue boiled over in a workshop». || ¿Cómo se dice que empezó el incendio?
How did people get from the new street to the old sidewalk during the work? | They took a boat. | *They used ladders. | They crossed on bridges. || «people had to use ladders to get from the new street down to the old sidewalk». || ¿Cómo pasaba la gente de la calle nueva a la acera vieja durante la obra?
How many blocks burned? | about two | about two hundred | *about twenty-five || «about twenty-five blocks». || ¿Cuántas manzanas se quemaron?
What do we know about deaths? | *It is believed that nobody died. | Thousands died. | Ten people died. || «It is believed that nobody died». || ¿Qué se sabe de las muertes?
Why did the leaders refuse to rebuild at the old level? | *The old level kept flooding at high tide. | The city had no money. | The fire had destroyed the land. || El texto explica el problema de la marea; subir las calles era la solución. || ¿Por qué se negaron los dirigentes a reconstruir al nivel antiguo?
Why were the new buildings made of brick and stone instead of wood? | *The wooden buildings had burned very quickly. | Brick is cheaper. | The mayor liked stone. || «The buildings were made of wood, and the flames spread quickly… brick and stone instead of wood.» || ¿Por qué los edificios nuevos fueron de ladrillo y piedra y no de madera?
What happened to the old first floors? | They were demolished. | *They stayed underground. | They became parks. || «the first floors of the old buildings were left underground». || ¿Qué pasó con los primeros pisos viejos?
Why did the glass of the skylights turn purple? | The workers painted it. | It was made that way. | *The sun is said to have changed it over the years. || «the sun is said to have turned the glass purple». || ¿Por qué se puso morado el vidrio?
Why did the city close the passages in the early 1900s? | They were full. | *They were considered unhealthy. | People wanted to build there. || «they were considered unhealthy». || ¿Por qué cerró la ciudad los pasadizos a principios del siglo XX?
What does «a disaster had helped a city solve a problem» suggest? | *The fire forced the city to do what it had avoided before. | Disasters are always good. | Seattle was proud of the fire. || Sin el incendio, nadie habría subido las calles. || ¿Qué sugiere «un desastre había ayudado a una ciudad a resolver un problema»?`
	}),
	fill('en_b2_1_participle_clauses', 'Participle clauses', {
		covers: ['enb21.participle-clauses'],
		hook: `«Habiendo terminado el informe, se fue a casa»: en inglés escrito y formal, una frase con participio sustituye a una oración larga con because, when o which.`,
		intro: `Una participle clause es una oración reducida que empieza con un participio en lugar de un sujeto y un verbo conjugado: Having finished the report, she went home (= After she had finished the report, she went home). Hay tres tipos. -ing (Walking home, I met a friend: dos acciones a la vez o una razón). Having + participio (la primera acción terminó antes de la segunda). Participio pasado (Built in 1900, the bridge is still used: significado pasivo, = which was built). Sirven para escribir con más fluidez, pero tienen una regla de oro: el sujeto de la segunda parte es el mismo que el de la primera.`,
		tips: [
			rule(`Having + participio`, `Having + participio dice que la primera acción terminó antes de la segunda, con el mismo sujeto: Having read the contract, she signed it (= After she had read it…). También da una razón: Having missed the bus, we took a taxi. La negativa es not having + participio. En español: «habiendo leído…».`, [[`Having read the contract, she signed it.`, `Habiendo leído el contrato, lo firmó.`, `Having read`], [`Having missed the bus, we took a taxi.`, `Como perdimos el autobús, tomamos un taxi.`, `Having missed`]], [`«Después de cenar, salimos»: ____ dinner, we went out.`, `Having finished`, `To finish / Finished`, `Primero terminó una acción: having + participio.`], { trap: `«After to have finished» y «Having finish» están mal: la forma es having + participio (finished).`, visual: pairs(`con dos oraciones`, `con participio`, [[`After she had read the contract, she signed it.`, `Having read the contract, she signed it.`], [`Because we had missed the bus, we took a taxi.`, `Having missed the bus, we took a taxi.`], [`She didn't have a key, so she waited.`, `Not having a key, she waited.`]], `Una frase larga, hecha corta.`) }),
			rule(`Verbo + -ing`, `Una cláusula con -ing da una acción a la vez que otra o una razón: Walking to work, I saw an accident (mientras caminaba). Not wanting to wake him, I left quietly (como no quería). Con while, after o before el sentido es más claro: While walking, After leaving, Before going. Siempre el mismo sujeto.`, [[`Walking to work, I saw an accident.`, `Cuando iba caminando al trabajo, vi un accidente.`, `Walking to work`], [`Not wanting to wake him, I left quietly.`, `Como no quería despertarlo, me fui sin hacer ruido.`, `Not wanting`]], [`«Como no sabía qué hacer»: ____ what to do, she called me.`, `Not knowing`, `Not known / No knowing`, `Una razón con la negativa: not + -ing.`]),
			rule(`Participio pasado: significado pasivo`, `El participio pasado solo (built, painted, written) significa «que fue…». Painted green, the door looked new (= Because it was painted green…). También detrás de un nombre: The letter written by hand was beautiful (= which was written). En títulos y descripciones: Seen from above, the city looks like a map.`, [[`Painted green, the door looked new.`, `Pintada de verde, la puerta parecía nueva.`, `Painted green`], [`The letter written by hand was beautiful.`, `La carta escrita a mano era preciosa.`, `written by hand`]], [`«Vista desde arriba, la ciudad parece un mapa»: ____ from above, the city looks like a map.`, `Seen`, `Seeing / Having seen`, `Significado pasivo: participio pasado.`], { visual: pairs(`cláusula con participio`, `se transforma en`, [[`Built in 1900, …`, `Because it was built in 1900, …`], [`The house built in 1900 …`, `The house which was built in 1900 …`], [`Seen from above, …`, `When it is seen from above, …`], [`Frightened by the noise, …`, `Because he was frightened by the noise, …`]], `El participio pasado = pasiva reducida.`) }),
			rule(`La regla del sujeto`, `El sujeto de la cláusula participial es el sujeto de la oración principal. «Walking down the street, a car hit me» está mal: no era el carro el que caminaba. Se dice Walking down the street, I was hit by a car. Esta regla se llama dangling participle (participio colgante) y se corrige en escritura formal.`, [[`Walking down the street, I was hit by a car.`, `Mientras caminaba por la calle, me atropelló un carro.`, `Walking down the street, I was hit`], [`Opening the door, he saw a stranger.`, `Al abrir la puerta, vio a un desconocido.`, `Opening the door, he saw`]], [`¿Quién abre la puerta? «Opening the door, ____ saw a stranger.»`, `he`, `a stranger / the room`, `El sujeto de la principal es quien abre.`])
		],
		recall: [`After she had finished, she left. Because it was built in 1900… (B1: pasiva, conectores)`, `Having finished, she left. Built in 1900, the bridge is still used. (hoy: participle clauses)`],
		remember: [`Having + participio (acción anterior), -ing (a la vez o razón), participio pasado (significado pasivo).`, `El sujeto es el mismo en las dos partes: nada de «Walking home, the rain started».`],
		vocab: `a contract = contrato
a bridge = puente
a report = informe
a stranger = desconocido
the noise = el ruido
nervous = nervioso
a shell = concha
an accident = accidente
to realize = darse cuenta
quietly = sin hacer ruido
permission = permiso
from above = desde arriba`,
		table: { columns: [`tipo`, `forma`, `ejemplo`], rows: [[`acción anterior`, `having + participio`, `Having eaten, we left.`], [`a la vez / razón`, `verbo + -ing`, `Feeling ill, he went home.`], [`negativa`, `not + -ing / not having + participio`, `Not knowing, I asked.`], [`pasiva reducida`, `participio pasado`, `Built in 1900, it is old.`]] },
		context: [`Having spent two weeks in Lisbon, we took the train north. Walking through the old town on the last evening, I saw a small restaurant built into a wall. Not knowing what to order, I pointed at a dish served at the next table. It turned out to be the best meal of the trip.`, `Habiendo pasado dos semanas en Lisboa, tomamos el tren hacia el norte. Caminando por la ciudad vieja la última tarde, vi un pequeño restaurante construido en una pared. Sin saber qué pedir, señalé un plato que servían en la mesa de al lado. Resultó ser la mejor comida del viaje.`],
		mistakes: [[`Walking home, the rain started.`, `Walking home, I got caught in the rain.`, `El sujeto de la segunda parte debe ser quien camina.`], [`Having not finished, she stayed late.`, `Not having finished, she stayed late.`, `Lo normal es not having + participio.`]],
		s: `____ the report, she went home. | Having finished | Finished, To finish, Be finished | Terminado el informe, se fue a casa. | Una acción anterior con el mismo sujeto: having + participio.
____ down the street, I met an old friend. | Walking | Walked, Having walking, To walk | Caminando por la calle, me encontré con un viejo amigo. | Dos acciones a la vez: verbo + -ing.
____ what to say, Tom stayed silent. | Not knowing | Knowing not, Not known, Don't knowing | Sin saber qué decir, Tom se quedó callado. | Una razón en negativa: not + -ing.
____ in 1900, the bridge is still used today. | Built | Building, Having build, To build | Construido en 1900, el puente todavía se usa hoy. | Significado pasivo: participio pasado.
The cake ____ by my grandmother was delicious. | made | making, having made, to make | El pastel hecho por mi abuela estaba delicioso. | Pasiva reducida detrás del nombre: participio pasado.
____, she called her mother. | Having heard the news | - | Después de oír la noticia, llamó a su madre. | Acción anterior con el mismo sujeto: having + participio. | tiles: having, heard, the, news, to, was
____ by the noise, the baby started to cry. | Frightened | Frightening, Having frighten, Being frighten | Asustado por el ruido, el bebé empezó a llorar. | Significado pasivo: participio pasado (frightened).
____ from the top of the tower, the city looks like a toy. | Seen | Seeing, Having seen, To see | Vista desde lo alto de la torre, la ciudad parece de juguete. | Significado pasivo: participio pasado.
____ tired, I went to bed early. | Feeling / Being | Been, Be, To feel | Cansado, me acosté temprano. | Una razón: verbo + -ing.
____ the door, he realized he had left his keys inside. | Having locked | Locked, To lock, Lock | Habiendo cerrado la puerta con llave, se dio cuenta de que había dejado las llaves dentro. | Acción anterior: having + participio.
Walking along the beach, ____. | I found an old coin | an old coin was found, the wind was cold, the sun began to set | Caminando por la playa, encontré una moneda antigua. | El sujeto de la principal es quien camina: I found.
The documents ____ in the safe were stolen. | kept | keeping, having kept, to keep | Los documentos guardados en la caja fuerte fueron robados. | Pasiva reducida: participio pasado.
____ to leave early, she asked for permission. | Wanting | Wanted, To wanting, Want | Queriendo irse temprano, pidió permiso. | Una razón: verbo + -ing.
____, he walked home. | Not having a car | - | Como no tenía carro, volvió a casa a pie. | Razón en negativa: not having. | tiles: not, having, a, car, no, have
____ the instructions carefully, you will avoid mistakes. | Following | Followed, Having followed, To following | Siguiendo las instrucciones con cuidado, evitará errores. | Una acción que ocurre a la vez: verbo + -ing.
The man ____ next to me spoke English with a strong accent. | sitting | sat, having sat, sits | El hombre sentado a mi lado hablaba inglés con un fuerte acento. | -ing detrás del nombre: estaba sentado en ese momento.
____ with the result, the manager gave everyone a bonus. | Pleased | Pleasing, Having pleased, To please | Satisfecho con el resultado, el gerente dio un bono a todos. | Significado pasivo: participio pasado.
Built on a rock, ____. | the castle has never fallen | - | Construido sobre una roca, el castillo nunca ha caído. | El sujeto es lo construido: the castle. | tiles: the, castle, has, never, fallen, we
The people ____ for the bus were getting wet in the rain. | waiting | waited, having wait, wait | La gente que esperaba el autobús se estaba mojando con la lluvia. | -ing detrás del nombre: lo que hacían en ese momento.
____ been told to wait, we sat down. | Having | Being, Been, To have | Como nos habían dicho que esperáramos, nos sentamos. | Having been + participio: acción anterior y pasiva.
The package, ____ by mistake, arrived a week late. | sent | sending, having send, to send | El paquete, enviado por error, llegó una semana tarde. | Significado pasivo: participio pasado.`
	}),
	fill('en_b2_1_perfect_forms', 'Perfect forms: seem to have, regret having', {
		covers: ['enb21.perfect-forms'],
		hook: `«Parece haberlo olvidado», «niega haberlo visto», «lamento haberlo dicho»: en español el infinitivo compuesto es raro; el inglés lo usa constantemente.`,
		intro: `Para hablar de algo que ocurrió antes del momento de la frase, el inglés cambia el infinitivo o el -ing por su forma perfecta. Después de seem, appear, be said o be believed va to have + participio (She seems to have forgotten). Después de verbos como deny, admit, regret, remember y apologize va having + participio (He denied having seen her), aunque -ing simple también vale. Y con la pasiva, having been + participio (He denied having been told). La idea es siempre la misma: primero pasó algo, y ahora lo cuentas o lo valoras. Compara: seems to be (ahora) y seems to have been (antes).`,
		tips: [
			rule(`Seem / appear + to have + participio`, `Seem y appear van con to + verbo base si hablas de ahora (She seems to be tired) y con to have + participio si hablas de antes (She seems to have forgotten her umbrella: parece que se le olvidó). Con acciones en curso: seems to have been working. En español: «parece haber olvidado».`, [[`She seems to have forgotten her umbrella.`, `Parece haber olvidado el paraguas.`, `seems to have forgotten`], [`The old man appears to have lived here all his life.`, `El anciano parece haber vivido aquí toda su vida.`, `appears to have lived`]], [`«Parece que perdió la llave»: He seems ____ his key.`, `to have lost`, `to lose / losing`, `Una acción anterior: to have + participio.`], { trap: `«She seems to have forget» y «She seems have forgotten» están mal: seems + to have + participio (forgotten).`, visual: pairs(`ahora`, `antes`, [[`He seems to be happy.`, `He seems to have been happy.`], [`She appears to know them.`, `She appears to have known them.`], [`They seem to be working.`, `They seem to have been working.`]], `El infinitivo perfecto mira hacia atrás.`) }),
			rule(`Deny, admit, regret + having + participio`, `Después de deny, admit, regret, remember, apologize for y mention, el -ing puede ir en forma perfecta para decir que fue antes: He denied having seen her. I regret having said that. También vale la forma simple (denied seeing, regret saying), sobre todo en conversación; la perfecta enfatiza «antes».`, [[`He denied having seen her.`, `Negó haberla visto.`, `denied having seen`], [`I regret having said that.`, `Lamento haber dicho eso.`, `regret having said`]], [`«Admitió haber mentido»: He admitted ____.`, `having lied`, `to have lie / lying to`, `Admit + having + participio.`]),
			rule(`Having been + participio`, `Cuando la acción es pasiva, se pone having been + participio: He is happy to have been chosen. She denied having been told. Having been warned, they stayed home. Es la combinación de having + participio con la pasiva (to be + participio).`, [[`He is happy to have been chosen.`, `Está contento de haber sido elegido.`, `to have been chosen`], [`Having been warned, they stayed home.`, `Como les habían avisado, se quedaron en casa.`, `Having been warned`]], [`«Negó que le hubieran avisado»: He denied ____ warned.`, `having been`, `to have / being been`, `Pasiva anterior: having been + participio.`], { visual: pairs(`activa`, `pasiva`, [[`having told`, `having been told`], [`to have chosen`, `to have been chosen`], [`having found`, `having been found`]], `Se añade been en la pasiva.`) }),
			rule(`Sentimientos y deseos`, `El infinitivo perfecto también aparece detrás de adjetivos de sentimiento (sorry, pleased, glad, sad): I'm sorry to have kept you waiting. Habla de algo anterior. Para «le habría gustado ir», el inglés de EE. UU. dice would have liked to go; would like to have gone suena más británico, aunque se entiende.`, [[`I'm sorry to have kept you waiting.`, `Perdón por haberte hecho esperar.`, `to have kept`], [`We were glad to have met her.`, `Nos alegramos de haberla conocido.`, `to have met`]], [`«Perdón por haberlo olvidado»: I'm sorry ____ it.`, `to have forgotten`, `to forget / forgetting to`, `Un sentimiento sobre algo anterior: to have + participio.`])
		],
		recall: [`She is said to be rich. He's thought to have left. (hoy: passive reporting)`, `She seems to have forgotten. He denied having seen her. Having been told… (hoy)`],
		remember: [`seem / appear / be said + to have + participio: algo anterior; deny / admit / regret + having + participio.`, `Having been + participio en la pasiva. Ahora: to be; antes: to have been.`],
		vocab: `to deny = negar
to admit = admitir
to regret = lamentar
to apologize = disculparse
to forget = olvidar
to lose = perder
a thief = ladrón
a key = llave
a mistake = error
a promise = promesa
a lie = mentira
exhausted = agotado`,
		table: { columns: [`ahora`, `antes`], rows: [[`seems to be sad`, `seems to have been sad`], [`denies knowing him`, `denies having known him`], [`happy to be chosen`, `happy to have been chosen`], [`regrets saying it`, `regrets having said it`]] },
		context: [`My neighbor seems to have lost her cat. She admits having left the window open, and she regrets not having put a name tag on its collar. She is sorry to have worried everyone, but she was thrilled when a boy said he had seen it. The cat is believed to have been hiding in a garage.`, `Mi vecina parece haber perdido a su gato. Admite haber dejado la ventana abierta y lamenta no haberle puesto una placa con el nombre en el collar. Siente haber preocupado a todos, pero se emocionó cuando un chico dijo que lo había visto. Se cree que el gato estuvo escondido en un garaje.`],
		mistakes: [[`He denied to have seen her.`, `He denied having seen her.`, `Después de deny va -ing, no to + infinitivo.`], [`She seems to be forgotten her keys.`, `She seems to have forgotten her keys.`, `Algo anterior: to have + participio, sin be.`]],
		s: `The window is open and the jewels are gone. The thief seems ____ through it. | to have escaped | to escape, escaping, having escaped | La ventana está abierta y las joyas han desaparecido. El ladrón parece haber escapado por allí. | Algo anterior: seems + to have + participio.
He denied ____ the money. | having taken / taking | to take, take, to have took | Negó haber tomado el dinero. | Después de deny: -ing o having + participio.
She regrets ____ her job without a plan. | having quit / quitting | to quit, quit, to be quitting | Lamenta haber dejado su trabajo sin un plan. | Regret + -ing: la acción es anterior.
The meeting appears ____ canceled hours ago; nobody has come. | to have been | to be, being, having been | La reunión parece haberse cancelado hace horas; no ha venido nadie. | Hours ago pide algo anterior: to have been + participio.
He admitted ____ the car. | having crashed | - | Admitió haber chocado el carro. | Admit + having + participio. | tiles: having, crashed, to, crash
She was angry at ____ about the change at the last minute. | not having been told | not having told, not to be told, not being telling | Estaba enojada por no haber sido informada del cambio a última hora. | Pasiva anterior: not having been + participio.
I remember ____ him at the party, but I can't recall his name. | meeting / having met | to meet, to have met, meet | Recuerdo haberlo conocido en la fiesta, pero no recuerdo su nombre. | Remember + -ing: algo ya hecho.
You seem ____ a lot of weight since last summer. | to have lost | to lose, losing, having lost | Pareces haber perdido mucho peso desde el verano pasado. | Since last summer: algo anterior, to have + participio.
He appears ____ very well at the moment; he looks relaxed. | to be doing | to have done, having done, do | Parece que le va muy bien en este momento; se ve relajado. | At the moment (ahora): to be + -ing.
I'm sorry ____ you waiting. | to have kept | keeping, having keep, to keeping | Perdón por haberte hecho esperar. | Sentimiento sobre algo anterior: to have + participio.
I'm glad ____ the chance to meet her last week. | to have had | to have, having, to had | Me alegro de haber tenido la oportunidad de conocerla la semana pasada. | Un sentimiento sobre algo anterior: to have + participio.
They deny ____ anything wrong. | having done / doing | to do, to have did, done | Niegan haber hecho algo malo. | Deny + having + participio o -ing.
He is reported ____ the country yesterday. | to have left | to leave, leaving, having left | Se informa de que salió del país ayer. | Yesterday pide algo anterior: to have + participio.
He says nobody told him about the plan. He denies ____ about it. | having been told / being told | having told, to tell, having been telling | Dice que nadie le contó el plan. Niega que le hayan avisado. | Pasiva anterior: having been + participio.
I don't regret ____ the job abroad; it changed my life. | taking / having taken | to take, take, to have take | No lamento haber tomado el trabajo en el extranjero; me cambió la vida. | Regret + -ing o having + participio.
She seems ____ her keys. | to have lost | - | Parece haber perdido las llaves. | Algo anterior: seems + to have + participio. | tiles: to, have, lost, losing, has
The ancient city is believed ____ by an earthquake. | to have been destroyed | to destroy, destroying, to be destroying | Se cree que la antigua ciudad fue destruida por un terremoto. | Pasiva anterior: to have been + participio.
He apologized for ____ late. | being / having been | to be, be, been | Se disculpó por llegar tarde. | Apologize for + -ing.
The two men are said ____ each other for years before the deal. | to have known | to know, knowing, having known | Se dice que los dos hombres se conocían desde hacía años antes del trato. | Antes de otro hecho pasado: to have + participio.
Both drivers deny ____ the red light. | having run / running | to run, to have run, run | Los dos conductores niegan haberse saltado el semáforo en rojo. | Deny + -ing o having + participio.
She is thrilled ____ the award last night. | to have won | to win, winning, having win | Está emocionada de haber ganado el premio anoche. | Sentimiento sobre algo anterior: to have + participio.`
	}),
	dictation('en_b2_1_dictation', 'Decisiones y cambios', {
		covers: ['enb21.past-perfect-continuous', 'enb21.future-in-past', 'enb21.mixed-conditionals', 'enb21.if-alternatives', 'enb21.unreal-present', 'enb21.modals-past', 'enb21.modals-likelihood', 'enb21.passive-reporting', 'enb21.participle-clauses', 'enb21.perfect-forms'],
		hook: `Escucha y escribe: en este nivel las frases son largas y las palabras pequeñas desaparecen. Se oye «hadbeen» pegado, «would've» sin la v, y una coma que solo se nota por una pausa.`,
		intro: `Veintitrés frases con la gramática de la primera mitad del nivel: lo que llevaba pasando, el futuro visto desde el pasado, los mixed conditionals, otras formas de if, it's time y would rather, los modales del pasado y de probabilidad, el passive reporting, las cláusulas con participio y las formas perfectas. Lo difícil de oír está en las formas cortas (hadn't, I'd, they're, would've) y en las comas: tras una cláusula con participio o con if hay una pausa. Escucha cada frase todas las veces que quieras y escríbela entera; después compara con el original palabra por palabra.`,
		tips: [
			rule(`Formas débiles y contracciones`, `Had been suena casi «hədbin», would have suena «wudəv», I'd es «aid» y they're es «ther». Escribe la forma completa si la frase es formal o neutra, y la contracción si oyes la forma corta: varias de estas frases llevan contracciones (I'd, it's, they're, hadn't).`, [[`They'd been waiting for an hour.`, `Llevaban una hora esperando.`, `They'd been waiting`], [`I'd rather you stayed.`, `Preferiría que te quedaras.`, `I'd rather`]], [`Oyes «wudəv left». Escribes:`, `would have left`, `would of left / would left`, `Después de would va have, nunca of.`], { trap: `«would of» y «should of» son errores muy comunes: se pronuncia «əv», pero se escribe have o 've.`, visual: pairs(`suena…`, `se escribe…`, [[`«hədbin»`, `had been`], [`«wudəv»`, `would have`], [`«aid rather»`, `I'd rather`], [`«hadnt»`, `hadn't`]], `Cuatro formas débiles.`) }),
			rule(`Comas: pausas que se oyen`, `Cuando oyes una pausa tras una cláusula con participio (Having finished the report, she left) o con if (If I had known, I would have called), pon una coma. Si la cláusula va al final, no hay coma: She left, having finished. Con if al final tampoco: I would have called if I had known.`, [[`Seen from above, the city looks small.`, `Vista desde arriba, la ciudad parece pequeña.`, `Seen from above,`], [`I would have called if I had known.`, `Habría llamado si lo hubiera sabido.`, `if I had known`]], [`La coma va…`, `tras una cláusula inicial`, `antes de if si va al final / entre sujeto y verbo`, `Pausa tras la cláusula del principio.`]),
			rule(`Cifras y fechas`, `Las fechas y cantidades de estas frases se escriben con cifras o con letras según el texto: nine years, in 1900, $2,300. Escribe el año con cifras (1900) y los números pequeños con letra (nine). El símbolo $ va delante: $2,300, no 2,300$.`, [[`The bridge was built in 1900.`, `El puente se construyó en 1900.`, `1900`], [`The rent is $2,300 a month.`, `El alquiler es de 2.300 dólares al mes.`, `$2,300`]], [`El dólar en inglés se escribe…`, `$2,300`, `2,300$ / 2.300$`, `El signo va delante y la coma separa los miles.`])
		],
		recall: [`I'll call you. She's tired. I'd like some tea. (A2: contracciones)`, `They'd been waiting. I'd rather you stayed. It's high time we left. (hoy)`],
		remember: [`had been «hədbin», would've «wudəv»: se escribe have, nunca of.`, `Coma tras una cláusula inicial (participio o if); el signo $ va delante.`],
		exam: `Escribir con exactitud lo que se oye, con las formas cortas y las comas correctas, es una tarea habitual de las pruebas de escucha de nivel intermedio alto.`,
		s: `She had been working there for nine years when she decided to leave. | Llevaba nueve años trabajando allí cuando decidió irse.
I was going to call you, but my phone died. | Iba a llamarte, pero mi teléfono se apagó.
The train was about to leave when we reached the platform. | El tren estaba a punto de salir cuando llegamos al andén.
He knew that she would say yes. | Sabía que ella diría que sí.
If I had taken that job, I would be living in Denver now. | Si hubiera aceptado ese trabajo, ahora viviría en Denver.
If I were braver, I would have said something. | Si fuera más valiente, habría dicho algo.
Supposing you lost your job, what would you do? | Suponiendo que perdieras tu trabajo, ¿qué harías?
Take a coat; otherwise you'll be cold. | Lleva un abrigo; si no, tendrás frío.
It's high time we made a decision. | Ya es hora de que tomemos una decisión.
I'd rather you didn't tell anyone yet. | Preferiría que no se lo dijeras a nadie todavía.
He talks as if he knew everything. | Habla como si lo supiera todo.
You needn't have brought so much food. | No hacía falta que trajeras tanta comida.
The package was supposed to arrive on Monday. | El paquete debía llegar el lunes.
They're bound to raise the rent again next year. | Seguro que suben el alquiler otra vez el año que viene.
There's no way I can finish this by Friday. | No hay forma de que termine esto para el viernes.
The bridge is said to have been built in 1900. | Se dice que el puente se construyó en 1900.
It is believed that nobody was hurt. | Se cree que no resultó herido nadie.
Having finished the report, she went home. | Terminado el informe, se fue a casa.
Not knowing what to do, he called his sister. | Sin saber qué hacer, llamó a su hermana.
The rent goes up to $2,300 in March. | El alquiler sube a 2.300 dólares en marzo.
She seems to have forgotten her umbrella. | Parece haber olvidado el paraguas.
He denied having seen her, and he regrets having lied. | Negó haberla visto y lamenta haber mentido.
Having been told the news, they decided to move. | Al saber la noticia, decidieron mudarse.`
	}),
	repeat('en_b2_1_speak_stress', 'Acento de contraste y formas débiles', {
		covers: ['enb21.past-perfect-continuous', 'enb21.future-in-past', 'enb21.mixed-conditionals', 'enb21.modals-past', 'enb21.modals-likelihood', 'enb21.unreal-present'],
		hook: `En inglés cambias el sentido de una frase solo con el acento: I said TUESDAY, not Thursday. Y las palabras pequeñas, como had been o would have, casi desaparecen.`,
		intro: `El español da casi la misma duración a cada sílaba; el inglés da fuerza a unas palabras y comprime las demás. En una frase, las palabras de contenido (el nombre, el verbo principal, el dato) suenan fuertes y largas, y las palabras gramaticales suenan débiles y cortas. Cuando quieres corregir o contrastar algo (I said TUESDAY, not Thursday), mueves el acento a esa palabra. Dieciséis frases para practicar los dos puntos: el acento de contraste y las formas débiles de had been, would have, I'd y could've. Escucha cada frase y repítela entera, a la velocidad de la voz, sin separar las palabras.`,
		tips: [
			rule(`El acento de contraste`, `La palabra más fuerte de la frase es la que corrige o resalta. I said TUESDAY, not Thursday: tuesday suena más largo y alto. Si cambias el acento, cambia el significado: I didn't say HE stole it (otra persona) frente a I didn't say he STOLE it (lo tomó prestado).`, [[`I said TUESDAY, not Thursday.`, `Dije martes, no jueves.`, `TUESDAY`], [`It wasn't Mark who called; it was DAVE.`, `No fue Mark quien llamó; fue Dave.`, `DAVE`]], [`Quieres corregir el día: «Dije martes, no jueves». El acento va en…`, `Tuesday`, `said / not`, `El acento marca la palabra que corriges.`], { visual: pairs(`acento en…`, `significa…`, [[`I didn't SAY he stole it.`, `solo lo pensé / lo insinué`], [`I didn't say HE stole it.`, `lo robó otra persona`], [`I didn't say he STOLE it.`, `lo tomó prestado`]], `La palabra fuerte cambia el sentido.`) }),
			rule(`Had been, would have, I'd`, `Had been se dice «əd bin» (had débil, been corta). Would have se dice «wudəv», could've «kudəv», I'd «aid». Lo fuerte es el participio o el verbo principal: She had been WORKING; We would've LEFT earlier. No digas «ai wud jav».`, [[`She had been WORKING all night.`, `Había estado trabajando toda la noche.`, `had been WORKING`], [`We would've LEFT earlier.`, `Nos habríamos ido antes.`, `would've LEFT`]], [`En «She had been WORKING», la palabra más fuerte es…`, `working`, `had / been`, `El verbo principal lleva el acento.`]),
			rule(`Ritmo: lo débil se comprime`, `El inglés tiene un ritmo marcado por las palabras fuertes: entre una y otra, las débiles se aprietan. En I was going to CALL you, was going to suena casi «wəz gənə». Si dices todas las sílabas con la misma duración, como en español, la frase sonará lenta y difícil de entender.`, [[`I was going to CALL you, but I forgot.`, `Iba a llamarte, pero me olvidé.`, `was going to CALL`], [`He could've TOLD me, but he DIDN'T.`, `Podría haberme dicho, pero no lo hizo.`, `could've TOLD,DIDN'T`]], [`«Was going to» suena…`, `corto, casi «wəz gənə»`, `lento y fuerte, palabra por palabra / con todas las sílabas iguales`, `Las palabras débiles se comprimen.`], { visual: pairs(`escrito`, `suena…`, [[`was going to`, `«wəz gənə»`], [`would have`, `«wudəv»`], [`had been`, `«əd bin»`], [`I'd rather`, `«aid rathər»`]], `Cuatro formas comprimidas.`) })
		],
		recall: [`I'll, won't, I'd (A2) · would've, should've (B1.2)`, `had been, would have, I'd rather + acento de contraste (hoy)`],
		remember: [`El acento marca la palabra que corriges: I said TUESDAY, not Thursday.`, `Lo fuerte es el verbo principal; had been, would have y was going to son débiles.`],
		exam: `Pronunciar con ritmo natural, acentuando la información importante, es lo que se valora en una prueba oral de nivel intermedio alto.`,
		s: `I said TUESDAY, not Thursday. | Dije martes, no jueves.
It wasn't Mark who called; it was DAVE. | No fue Mark quien llamó; fue Dave.
She had been WORKING all night. | Había estado trabajando toda la noche.
We would've LEFT earlier, but the bus was late. | Nos habríamos ido antes, pero el autobús llegó tarde.
I was going to CALL you, but I forgot. | Iba a llamarte, pero se me olvidó.
They'd been WAITING for an hour. | Llevaban una hora esperando.
He could've TOLD me, but he DIDN'T. | Podría habérmelo dicho, pero no lo hizo.
I asked for COFFEE, not tea. | Pedí café, no té.
If I'd KNOWN, I'd have come. | Si lo hubiera sabido, habría venido.
She must've been EXHAUSTED. | Debe de haber estado agotada.
We weren't LATE; we were EARLY. | No llegamos tarde; llegamos temprano.
I'd rather you didn't SMOKE here. | Preferiría que no fumaras aquí.
He's bound to say NO. | Seguro que dice que no.
She had been crying, but she said she was FINE. | Había estado llorando, pero dijo que estaba bien.
Not THREE, but FOUR. | No tres, sino cuatro.
It's high time we LEFT. | Ya es hora de que nos vayamos.`
	}),
	converse('en_b2_1_speak_check', 'Una decisión que cambió tu vida', {
		covers: ['enb21.past-perfect-continuous', 'enb21.future-in-past', 'enb21.mixed-conditionals', 'enb21.unreal-present', 'enb21.modals-likelihood', 'enb21.perfect-forms'],
		hook: `Cuenta una decisión que cambió tu vida, qué estaba pasando antes, y cómo sería todo si hubieras decidido otra cosa. Después, ¿qué crees que va a pasar?`,
		intro: `Una comprobación corta de la primera mitad del nivel. Una IA que tú elijas hace de un amigo interesado en tu historia: pregunta qué decidiste, qué habías estado haciendo antes, qué ibas a hacer en lugar de eso y cómo sería tu vida ahora con otra decisión. Responde con frases completas y razones: I had been working as…, I was going to…, If I had stayed, I would be…; si fueras más… habrías…; y da tu opinión sobre lo que probablemente pasará (I'm bound to…, it's unlikely that…). Copias el mensaje, hablas en voz alta y vuelves con la puntuación. «Slower, please» y «Can you repeat that?» están siempre permitidos.`,
		tips: [
			rule(`Contar qué había antes`, `Para contar tu cambio, empieza con lo que llevabas haciendo y lo que ibas a hacer: I had been studying law for two years, and I was going to graduate in June. Después, el hecho que cambió todo (but then…), con el pasado simple. Un buen relato tiene antes, giro y ahora.`, [[`I had been studying law for two years.`, `Llevaba dos años estudiando derecho.`, `had been studying`], [`I was going to graduate in June.`, `Iba a graduarme en junio.`, `was going to graduate`]], [`«Estaba a punto de firmar cuando…»: I ____ sign when she called.`, `was about to`, `would / had been`, `Un momento justo antes del hecho: was about to.`], { visual: pairs(`parte del relato`, `forma`, [[`antes (lo que llevabas haciendo)`, `I had been working…`], [`plan (lo que ibas a hacer)`, `I was going to…`], [`giro (lo que cambió)`, `then I decided…`], [`hoy (cómo estás)`, `now I…`]], `Antes, giro, ahora.`) }),
			rule(`Imaginar la otra vida`, `Para decir cómo sería hoy tu vida con otra decisión: If I had stayed, I would be living in… (pasado → hoy). Para decir cómo eres y qué habría pasado: If I were more confident, I would have asked for the job. Y para lamentar o valorar: It's time I…, I'd rather… Con tus propias palabras y razones.`, [[`If I had stayed, I would be living in Madrid.`, `Si me hubiera quedado, viviría en Madrid.`, `If I had stayed,would be living`], [`If I were more confident, I would have asked.`, `Si fuera más seguro, habría preguntado.`, `If I were,would have asked`]], [`«Si hubiera dicho que no, ahora estaría…»: If I ____ said no, I would be…`, `had`, `would / were`, `Condición pasada: had + participio.`]),
			rule(`Hablar del futuro con probabilidad`, `Para terminar, di qué crees que pasará: I'm bound to miss my family; I'm likely to stay here; it's unlikely that I'll move back; there's no way I'd change my mind. Y añade la razón: because…, so… Una respuesta con razón siempre suena más natural.`, [[`I'm bound to miss my family.`, `Seguro que extrañaré a mi familia.`, `bound to miss`], [`There's no way I'd go back.`, `De ninguna manera volvería.`, `There's no way`]], [`«Es poco probable que me vaya»: I'm ____ to leave.`, `unlikely`, `bound / sure`, `Poco probable: unlikely to + verbo.`])
		],
		vocab: `a decision = decisión
a turning point = punto de inflexión
a risk = riesgo
to quit = dejar
to move away = mudarse lejos
to graduate = graduarse
confident = seguro de sí mismo
a regret = arrepentimiento
a chance = oportunidad
to hesitate = dudar
in the end = al final
as a result = como resultado`,
		remember: [`Antes (had been -ing), plan (was going to), giro, hoy; si hubiera… ahora sería…`, `bound to / likely to / unlikely to + razón.`],
		exam: `Contar una experiencia, imaginar alternativas y defender una opinión con ejemplos, durante varios minutos, es lo que se pide en una prueba oral de nivel intermedio alto.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 6, minExchanges: 8,
		topic: `Cuenta una decisión que cambió tu vida (mudarte, cambiar de trabajo, empezar o dejar unos estudios). Explica qué habías estado haciendo antes y qué ibas a hacer, imagina cómo sería tu vida hoy si hubieras decidido otra cosa (If I had…, I would be…), compara con cómo eres (If I were more…, I would have…) y di qué crees que pasará ahora (I'm bound to…, it's unlikely that…). Defiende tu opinión con razones; no cuentes solo hechos.`,
		practisePoints: [`Contar qué habías estado haciendo y qué ibas a hacer: had been -ing, was going to, was about to`, `Imaginar otra vida: If I had…, I would be… / If I were…, I would have…`, `Decir qué crees que pasará: bound to, likely to, unlikely to, there's no way`],
		scoringCriteria: [`cuenta un hecho con had been -ing, was going to o was about to bien formados`, `usa un mixed conditional con la forma correcta (if + had + participio, would + verbo; if + were, would have + participio)`, `usa al menos una forma de probabilidad (bound to, likely to, unlikely to)`, `da razones, mantiene la conversación durante al menos ocho intercambios y sus respuestas son completas`],
		targetVocabulary: [`I had been working as …`, `I was going to …`, `I was about to …`, `If I had …, I would be …`, `If I were …, I would have …`, `I'm bound to …`, `It's unlikely that …`, `There's no way …`],
		priorityErrors: [`would en la parte del if («If I would have stayed»)`, `olvidar had en had been («I been working»)`, `going to sin was («I going to call»)`, `no usar la forma perfecta para lo anterior («seems to forget» en vez de seems to have forgotten)`]
	}),
	write('en_b2_1_write_essay', 'Un ensayo de opinión', {
		covers: ['enb21.mixed-conditionals', 'enb21.if-alternatives', 'enb21.modals-likelihood', 'enb21.passive-reporting', 'enb21.participle-clauses'],
		hook: `¿Es mejor quedarse en la ciudad donde creciste o mudarse a otra? Escribe un ensayo de opinión con los dos lados y una conclusión clara que defienda tu postura.`,
		intro: `Escribe en la aplicación un ensayo de opinión de 180 a 220 palabras sobre una pregunta que divide: quedarse en la ciudad donde creciste o mudarse. Después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. Un buen ensayo tiene una introducción con tu postura (thesis), un párrafo a favor, uno en contra (con su respuesta) y una conclusión que no repite, sino que cierra. Usa un registro algo formal, sin contracciones, y la gramática del nivel: un mixed conditional (If I had moved…, I would be…), it is said that…, una cláusula con participio y una forma de probabilidad (is likely to, is bound to).`,
		tips: [
			rule(`La estructura de un ensayo de opinión`, `1) Introducción: presenta el tema y tu postura (In my view, …). 2) Un argumento a favor con un ejemplo. 3) Un argumento en contra y tu respuesta (However, …; Even so, …). 4) Conclusión: cierra con tu opinión y una idea final (In conclusion, …). Cada párrafo, una idea; no más de cuatro párrafos.`, [[`In my view, moving away is worth the risk.`, `En mi opinión, mudarse vale el riesgo.`, `In my view`], [`In conclusion, both choices have a price.`, `En conclusión, las dos opciones tienen un precio.`, `In conclusion`]], [`Para presentar el argumento contrario:`, `However, …`, `Because, … / For example, …`, `However marca el contraste con lo anterior.`], { visual: { kind: `moves`, caption: `Un ensayo de opinión, en orden.`, moves: [{ label: `Introducción`, de: [`In my view, …`] }, { label: `A favor`, de: [`First, … For example, …`] }, { label: `En contra`, de: [`However, some people argue that…`] }, { label: `Conclusión`, de: [`In conclusion, …`] }] } }),
			rule(`Registro formal y conectores`, `En un ensayo evita las contracciones (do not, it is) y las expresiones de chat (a lot of stuff). Usa conectores: First, Moreover, However, On the other hand, As a result, In conclusion. Y usa la voz pasiva y el passive reporting para dar distancia: It is often said that…, Young people are believed to…`, [[`It is often said that big cities offer more opportunities.`, `Suele decirse que las grandes ciudades ofrecen más oportunidades.`, `It is often said that`], [`Moreover, rents are likely to keep rising.`, `Además, es probable que los alquileres sigan subiendo.`, `Moreover,likely to`]], [`Una expresión formal para añadir un argumento:`, `Moreover, …`, `Also, you know, … / And then, …`, `Moreover es un conector formal.`]),
			rule(`La gramática del nivel en tu texto`, `Para dar fuerza a tu argumento, usa: un mixed conditional (If I had stayed, I would be unhappy now), otherwise / even if / but for (But for my job, I would have stayed), una cláusula con participio (Having lived abroad, I understand…), y una forma de probabilidad (It is unlikely that everyone will agree). Con medida: tres o cuatro estructuras bien usadas valen más que diez forzadas.`, [[`Having lived abroad, I understand both sides.`, `Habiendo vivido en el extranjero, entiendo los dos lados.`, `Having lived`], [`Even if the salary is high, loneliness is a real cost.`, `Aunque el sueldo sea alto, la soledad es un coste real.`, `Even if`]], [`Para opinar con matiz sobre algo no seguro:`, `It is unlikely that…`, `It is sure that… / There is no way that…`, `Unlikely da un matiz prudente.`])
		],
		vocab: `a thesis = tesis, postura
an argument = argumento
a drawback = desventaja
an advantage = ventaja
to move away = mudarse lejos
a hometown = ciudad natal
an opportunity = oportunidad
loneliness = soledad
the cost of living = el costo de vida
a conclusion = conclusión
moreover = además
in my view = en mi opinión`,
		remember: [`Introducción con tu postura, a favor, en contra con respuesta, conclusión.`, `Registro formal, conectores, y tres o cuatro estructuras del nivel bien usadas.`],
		exam: `Escribir un ensayo de opinión con una postura clara, argumentos de los dos lados y una conclusión, en unas 200 palabras, es una tarea habitual de las pruebas de escritura de nivel intermedio alto.`
	}, {
		topic: `¿Es mejor quedarse en la ciudad donde creciste o mudarse a otra? Escribe un ensayo de opinión de 180 a 220 palabras. Presenta tu postura, da un argumento a favor y uno en contra (con tu respuesta) y termina con una conclusión. Usa un registro formal y al menos tres estructuras del nivel: un mixed conditional, it is said / believed that…, una cláusula con participio y una forma de probabilidad (is likely to, is bound to, is unlikely to).`,
		practisePoints: [`introducción con postura, a favor, en contra con respuesta y conclusión`, `registro formal: sin contracciones y con conectores (moreover, however, in conclusion)`, `un mixed conditional y un passive reporting (it is said that…)`, `una cláusula con participio y una forma de probabilidad`],
		scoringCriteria: [`tiene una postura clara, un argumento a favor, uno en contra y una conclusión`, `usa al menos tres conectores formales bien colocados`, `usa al menos tres estructuras del nivel con la forma correcta`, `tiene entre 180 y 220 palabras y un registro formal coherente`],
		targetVocabulary: [`In my view`, `First,`, `Moreover,`, `However,`, `It is often said that`, `If I had …, I would …`, `Having lived …`, `In conclusion`],
		priorityErrors: [`would en la parte del if («If I would have moved»)`, `contracciones en un ensayo formal («don't», «it's»)`, `participio colgante («Walking home, the rain started»)`, `falta una conclusión que cierre la postura`],
		charMin: 950, charMax: 1500
	})
];

export const scenes = {
	en_b2_1_listen_career_change: 'a woman in her thirties in a workshop apron holding a smooth wooden table leg, a man in a shirt and tie leaning on a workbench and looking at her with surprise, sawdust, clamps and unfinished chairs around them, warm afternoon light through a big window',
	en_b2_1_read_pony_express: 'a young rider in a hat and dusty vest galloping on a brown horse across a dry prairie in 1860, a leather mail pouch over the saddle, a small wooden relay station and a fresh horse waiting with a boy in the distance, mountains and a big sky',
	en_b2_1_listen_what_if: 'two friends sitting on a sofa in a cozy living room on a Sunday evening, one holding a mug and laughing, the other with a small dog chewing a shoe at his feet, an old upright piano against the wall, a lamp and a window with city lights',
	en_b2_1_read_chicago_river: 'an old photograph style scene of a wide river in Chicago around 1900, steel bridges, brick warehouses and workers with shovels and wheelbarrows next to a big lock gate where water is rushing, a steam crane, tall chimneys in the background',
	en_b2_1_listen_move: 'a young couple at a kitchen table in a small city apartment, a laptop showing a map and a coffee each, moving boxes stacked in a corner, a huge gray sofa too large for the room, evening light through the window',
	en_b2_1_read_seattle_underground: 'a dim brick passage under a city street in the 1890s, thick glass skylights in the ceiling letting in purple light, old storefronts with wooden doors and iron columns, a few visitors with lanterns walking on a stone floor'
};
