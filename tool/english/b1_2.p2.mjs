// English B1.2 · Opinions and the news, second half (see BRIEF_B1.md). Compact authoring: lib.mjs.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs } from './lib.mjs';

const EXAM_READ = `Leer una carta de opinión o una noticia y contestar sobre lo que dice, también entre líneas, es una tarea habitual de una prueba de lectura de nivel intermedio, y lo que haces al leer un periódico.`;
const EXAM_LISTEN = `Seguir un debate o un programa con varias voces y captar los datos y las opiniones es una tarea típica de comprensión oral de nivel intermedio, y lo que necesitas en una reunión o en la radio.`;

export const quizzes = [
	fill('en_b1_2_contrast', 'Contrast: despite, although, whereas, however', {
		covers: ['enb12.contrast'],
		hook: `En español «a pesar de» sirve para todo: «a pesar de la lluvia» y «a pesar de que llovía». En inglés hay palabras distintas según lo que viene detrás: un nombre o una frase con verbo.`,
		intro: `Para contrastar dos ideas el inglés elige la palabra según la gramática de lo que sigue. Despite e in spite of van con un nombre o con un verbo en -ing: despite the rain, in spite of being tired. Although y even though van con una frase completa (sujeto + verbo): although it was raining. Whereas y while contraponen dos cosas distintas: She likes tea, whereas I like coffee. Y however y on the other hand abren una frase nueva y llevan coma. Ya conoces although y however del nivel anterior: hoy afinas cuándo va cada una.`,
		recall: [`Ya sabes although y however: although it was cold, however, I went out.`, `Hoy: despite / in spite of + nombre o -ing, whereas y on the other hand.`],
		tips: [
			rule(`Despite e in spite of: nombre o -ing`, `Despite y in spite of significan lo mismo («a pesar de») y van seguidas de un nombre o de un verbo en -ing: despite the rain, in spite of feeling tired. Despite no lleva of; in spite sí: in spite of.`, [[`Despite the rain, we walked to the stadium.`, `A pesar de la lluvia, caminamos hasta el estadio.`, `Despite the rain`], [`In spite of feeling tired, she finished the report.`, `A pesar de sentirse cansada, terminó el informe.`, `In spite of feeling`]], [`____ the traffic, we arrived early.`, `Despite`, `Although / Whereas`, `Después va un nombre (the traffic): despite o in spite of.`], { trap: `Despite of no existe: o despite, o in spite of. Y después de despite no va un sujeto con verbo conjugado.`, visual: pairs(`a pesar de…`, `inglés`, [[`un nombre`, `despite the price`], [`un verbo (-ing)`, `in spite of being late`], [`una frase con verbo`, `although he was late`], [`una frase con verbo, más fuerte`, `even though he was late`]], `Lo que viene detrás decide la palabra.`) }),
			rule(`Although y even though: una frase completa`, `Although y even though van seguidas de sujeto + verbo: although it was raining, even though she had no experience. Even though es más fuerte que although (algo muy sorprendente). Pueden ir al principio o en medio de la frase.`, [[`Although it was raining, we walked to the stadium.`, `Aunque llovía, caminamos hasta el estadio.`, `Although it was raining`], [`He got the job even though he had no experience.`, `Consiguió el trabajo a pesar de que no tenía experiencia.`, `even though he had`]], [`She speaks Spanish ____ she has never lived in Mexico.`, `even though`, `despite / in spite of`, `Después hay sujeto y verbo (she has lived): even though.`], { visual: { kind: `bracket`, columns: [`palabra`, `lo que sigue`], hot: [0], caption: `La palabra de contraste y su continuación.`, rows: [{ cells: [`despite / in spite of`, `the rain · being tired`], en: `nombre o -ing` }, { cells: [`although / even though`, `it was raining`], en: `sujeto + verbo` }, { cells: [`whereas / while`, `my sister likes tea`], en: `otra idea, sujeto + verbo` }] } }),
			rule(`Whereas y while: dos cosas que se oponen`, `Whereas y while ponen frente a frente dos cosas distintas: Tom is very organized, whereas his brother is always late. No dicen «a pesar de»: solo contraponen. Se usa una coma antes de whereas / while.`, [[`Tom is very organized, whereas his brother is always late.`, `Tom es muy organizado, mientras que su hermano siempre llega tarde.`, `whereas his brother`], [`City life is exciting, while country life is quiet.`, `La vida en la ciudad es emocionante, mientras que la del campo es tranquila.`, `while country life`]], [`My sister loves summer, ____ I prefer winter.`, `whereas`, `despite / in spite of`, `Dos personas que se contraponen: whereas (o while).`]),
			rule(`However y on the other hand: otra frase`, `However y on the other hand empiezan una frase nueva, después de un punto, y llevan coma: The apartment is small. However, it has a great view. No se unen con coma a la frase anterior. On the other hand suele seguir a On the one hand.`, [[`The apartment is small. However, it has a great view.`, `El apartamento es pequeño. Sin embargo, tiene una vista preciosa.`, `However,`], [`A car gives you freedom. On the other hand, it costs a lot.`, `Un carro te da libertad. Por otro lado, cuesta mucho.`, `On the other hand,`]], [`I like the job. ____, I miss my old coworkers.`, `However`, `Despite / Although`, `Empieza una frase nueva con coma: however.`])
		],
		remember: [`Despite / in spite of + nombre o -ing. Although / even though + sujeto y verbo.`, `Whereas / while contraponen dos cosas. However y on the other hand abren frase nueva.`, `Nunca «despite of».`],
		vocab: `the traffic = tráfico
a stadium = estadio
experience = experiencia
a knee = rodilla
an injury = lesión
a view = vista
organized = organizado
quiet = tranquilo
a coworker = compañero de trabajo
a report = informe`,
		table: { columns: [`palabra`, `después va…`, `ejemplo`], rows: [[`despite / in spite of`, `nombre o -ing`, `despite the rain`], [`although / even though`, `sujeto + verbo`, `although it rained`], [`whereas / while`, `sujeto + verbo (contraste)`, `, whereas I prefer tea`], [`however / on the other hand`, `frase nueva, con coma`, `However, it was fun.`]] },
		context: [`Despite the high price, many people bought the phone. Although it was expensive, it sold out. My brother loves it, whereas I think it is too big. It is a good phone. However, the battery is weak.`, `A pesar del precio alto, mucha gente compró el teléfono. Aunque era caro, se agotó. A mi hermano le encanta, mientras que a mí me parece demasiado grande. Es un buen teléfono. Sin embargo, la batería es débil.`],
		mistakes: [[`Despite of the rain, we went out.`, `Despite the rain, we went out. / In spite of the rain, we went out.`, `Despite no lleva of; in spite sí.`], [`Despite it was raining, we went out.`, `Although it was raining, we went out.`, `Después de despite no va sujeto + verbo: usa although.`]],
		s: `____ the heavy snow, the trains ran on time. | Despite / In spite of | Although, Even though, Whereas | A pesar de la fuerte nevada, los trenes salieron a tiempo. | Después va un nombre (the heavy snow): despite o in spite of.
We went swimming ____ the water was cold. | although / even though | despite, in spite of, whereas | Fuimos a nadar aunque el agua estaba fría. | Después hay sujeto y verbo (the water was): although o even though.
____ being tired, she finished the report before lunch. | Despite / In spite of | However, Whereas, Because | A pesar de estar cansada, terminó el informe antes del almuerzo. | Después va un verbo en -ing (being): despite o in spite of.
She won the race ____ she had a sore ankle. | even though / although | despite, in spite of, whereas | Ganó la carrera aunque le dolía el tobillo. | Después hay sujeto y verbo (she had): even though o although.
My sister loves hot weather, ____ I prefer the cold. | whereas / while | despite, in spite of, because | A mi hermana le encanta el calor, mientras que yo prefiero el frío. | Dos personas que se contraponen: whereas o while.
The hotel is cheap. ____, it is far from downtown. | However / On the other hand | Despite, Although, Whereas | El hotel es barato. Sin embargo, queda lejos del centro. | Empieza una frase nueva, con coma: however o on the other hand.
I slept well ____. | in spite of the noise / despite the noise | - | Dormí bien a pesar del ruido. | Después va un nombre (the noise): in spite of o despite. Despite va sin of. | tiles: in spite of, despite, the, noise, although
She was hired ____. | even though she had no degree / although she had no degree | - | La contrataron aunque no tenía título. | Aquí sigue sujeto + verbo (she had): even though o although, no despite. | tiles: even though, although, she, had, no, degree, despite
____ he is very rich, he drives an old car. | Although / Even though | Despite, In spite of, However | Aunque es muy rico, maneja un carro viejo. | Después hay sujeto y verbo (he is): although o even though.
In spite ____ the cold, we had a picnic in the park. | of | to, from, with | A pesar del frío, hicimos un picnic en el parque. | Se dice in spite of, siempre con of. Despite va sin of.
He still plays soccer ____ his knee injury. | despite / in spite of | although, even though, whereas | Sigue jugando fútbol a pesar de su lesión de rodilla. | Después va un nombre (his knee injury): despite o in spite of.
Ana always arrives early, ____ her sister is never on time. | whereas / while | despite, in spite of, because | Ana siempre llega temprano, mientras que su hermana nunca llega a tiempo. | Dos personas que se contraponen: whereas o while.
In spite of ____ a bad cold, he went to work. | having | have, to have, he had | A pesar de tener un resfriado fuerte, fue a trabajar. | Después de in spite of va un verbo en -ing: having.
Living downtown is convenient. ____, it is very noisy. | However / On the other hand | Although, Despite, Whereas | Vivir en el centro es cómodo. Por otro lado, es muy ruidoso. | Empieza una frase nueva, con coma: however o on the other hand.
____ the movie was three hours long, nobody left. | Although / Even though | Despite, In spite of, However | Aunque la película duró tres horas, nadie se fue. | Después hay sujeto y verbo (the movie was): although o even though.
Summers here are hot and humid, ____ winters are mild and dry. | whereas / while | despite, in spite of, unless | Los veranos aquí son calurosos y húmedos, mientras que los inviernos son suaves y secos. | Dos cosas que se contraponen: whereas o while.
____ the fact that it was late, we kept talking. | Despite / In spite of | Although, Even though, Whereas | A pesar de que era tarde, seguimos hablando. | Despite o in spite of + the fact that + frase: lo que va justo después es un nombre (the fact).
I enjoy my new job. ____, the trip home takes over an hour. | However / On the other hand | Although, Despite, In spite of | Disfruto mi nuevo trabajo. Sin embargo, el viaje de regreso dura más de una hora. | Empieza una frase nueva, con coma: however o on the other hand.
Leo plays the piano well ____ he never had a lesson. | even though / although | despite, in spite of, whereas | Leo toca bien el piano aunque nunca tuvo una clase. | Después hay sujeto y verbo (he never had): even though o although.
____ his sore throat, the singer performed all night. | Despite / In spite of | Although, Even though, However | A pesar de su dolor de garganta, el cantante actuó toda la noche. | Después va un nombre (his sore throat): despite o in spite of.`
	}),
	fill('en_b1_2_purpose_result', 'Purpose and result: in order to, so as not to, therefore', {
		covers: ['enb12.purpose-result'],
		hook: `En español «para» sirve para todo: «para ahorrar», «para que lo oigas», «para no llegar tarde». En inglés cada «para» tiene su forma, y «por eso» tiene dos: therefore y that's why.`,
		intro: `Hay dos preguntas: ¿para qué lo hago? (finalidad) y ¿qué pasó por eso? (resultado). Para la finalidad, con el mismo sujeto, se usa to o in order to + verbo base: I called to ask. Si es negativa: so as not to o in order not to + verbo base: I whispered so as not to wake her. Si cambia el sujeto o hay can, could, would, se usa so that + frase, que ya conoces. Para el resultado: therefore y as a result abren una frase nueva con coma, y that's why es «por eso». Lo que un hispanohablante evita: poner for + verbo («for learn»).`,
		recall: [`Ya sabes so that: I left early so that I could get a seat.`, `Hoy: to / in order to, so as not to, y therefore, as a result, that's why.`],
		tips: [
			rule(`To e in order to: «para» + verbo`, `Para decir con qué fin haces algo, usa to o in order to + verbo base: I use this app to practice. In order to es un poco más formal y significa lo mismo. Con un verbo nunca se usa for. For va con un nombre: for practice, for a walk.`, [[`I called the bank to ask about my account.`, `Llamé al banco para preguntar por mi cuenta.`, `to ask`], [`He gets up early in order to avoid the traffic.`, `Se levanta temprano para evitar el tráfico.`, `in order to avoid`]], [`I use this app ____ practice my English.`, `to`, `for / so that`, `Un verbo después de «para» con el mismo sujeto: to + verbo base.`], { trap: `El español dice «para aprender» y muchos escriben «for learn» o «for to learn». En inglés es to learn o in order to learn.`, visual: pairs(`quieres decir`, `inglés`, [[`para practicar (yo)`, `to practice / in order to practice`], [`para no despertarlo (yo)`, `so as not to wake him`], [`para que él duerma`, `so that he can sleep`], [`por eso`, `that's why / therefore`]], `Cada «para» tiene su forma.`) }),
			rule(`So as not to: la finalidad negativa`, `Para «para no…» usa so as not to o in order not to + verbo base: She whispered so as not to wake the baby. Es decir, el not va antes de to. Con la forma negativa no se usa solo to.`, [[`She whispered so as not to wake the baby.`, `Susurró para no despertar al bebé.`, `so as not to wake`], [`I wrote it down in order not to forget.`, `Lo anoté para no olvidarlo.`, `in order not to forget`]], [`Sara checked the map ____ get lost.`, `so as not to`, `so that / in order to`, `Una finalidad negativa lleva not: so as not to o in order not to.`]),
			rule(`So that: cuando cambia el sujeto`, `Si el sujeto cambia, o si hay can, could, will o would, usa so that + frase completa: We turned off the TV so that the children could sleep. Si el sujeto es el mismo y no hay modal, to es más natural.`, [[`We turned off the TV so that the children could sleep.`, `Apagamos la tele para que los niños pudieran dormir.`, `so that the children could`], [`I wrote the address down so that I wouldn't forget it.`, `Anoté la dirección para no olvidarla.`, `so that I wouldn't`]], [`We left early ____ we could get good seats.`, `so that`, `to / in order to`, `Hay una frase con sujeto y can/could (we could): so that.`], { visual: { kind: `bracket`, columns: [`forma`, `después va…`], hot: [0], caption: `La forma de la finalidad según lo que sigue.`, rows: [{ cells: [`to / in order to`, `verbo base`], en: `mismo sujeto: to practice` }, { cells: [`so as not to`, `verbo base`], en: `finalidad negativa: so as not to wake` }, { cells: [`so that`, `sujeto + verbo`], en: `otro sujeto o can / would: so that we could` }] } }),
			rule(`Therefore, as a result, that's why`, `Therefore y as a result («por lo tanto», «como resultado») abren una frase nueva y llevan coma: The road was closed. Therefore, we took the train. That's why es «por eso» y va seguido de una frase: He lost his keys twice. That's why he bought a key holder.`, [[`The road was closed. As a result, we took the train.`, `La carretera estaba cerrada. Como resultado, tomamos el tren.`, `As a result,`], [`He lost his keys twice. That's why he bought a key holder.`, `Perdió las llaves dos veces. Por eso compró un llavero.`, `That's why`]], [`Prices went up. ____, fewer people bought tickets.`, `Therefore`, `In order to / Despite`, `Una consecuencia, en frase nueva y con coma: therefore o as a result.`])
		],
		remember: [`To / in order to + verbo base (mismo sujeto). Negativo: so as not to. Otro sujeto o can / would: so that.`, `Therefore y as a result abren frase y llevan coma; that's why = por eso. Nunca for + verbo.`],
		vocab: `traffic = tráfico
a key holder = llavero
to whisper = susurrar
to wake = despertar
a seat = asiento
a map = mapa
to get lost = perderse
a ticket = boleto
a river = río
to avoid = evitar`,
		table: { columns: [`quieres decir`, `inglés`, `ejemplo`], rows: [[`para + verbo`, `to / in order to`, `I called to ask.`], [`para no + verbo`, `so as not to`, `so as not to wake her`], [`para que + frase`, `so that`, `so that she could sleep`], [`por lo tanto`, `therefore, as a result`, `Therefore, we left.`], [`por eso`, `that's why`, `That's why I left.`]] },
		context: [`I get up at five in order to catch the early bus. I leave quietly so as not to wake my wife. The bus is always full. As a result, I stand for forty minutes. That's why I take a book.`, `Me levanto a las cinco para tomar el autobús temprano. Salgo sin hacer ruido para no despertar a mi esposa. El autobús siempre va lleno. Como resultado, voy de pie cuarenta minutos. Por eso llevo un libro.`],
		mistakes: [[`I went there for learn English.`, `I went there to learn English.`, `Con un verbo se usa to, no for.`], [`She whispered to not wake him.`, `She whispered so as not to wake him.`, `Para la finalidad negativa usa so as not to o in order not to.`]],
		s: `I called the clinic ____ make an appointment. | to / in order to | for, so, that | Llamé a la clínica para hacer una cita. | Para la finalidad con el mismo sujeto: to o in order to + verbo base.
He sets two alarms ____ be sure he wakes up. | in order to / to | for, so that, because | Pone dos alarmas para asegurarse de despertarse. | Mismo sujeto y un verbo: in order to o to + verbo base.
He closed the door softly ____ his roommate. | so as not to wake / in order not to wake | - | Cerró la puerta suavemente para no despertar a su compañero de cuarto. | La finalidad negativa lleva not antes de to: so as not to o in order not to, y luego el verbo base. | tiles: so as, in order, not to, wake, for, don't
We lowered the music ____ the neighbors could sleep. | so that | to, in order to, so as not to | Bajamos la música para que los vecinos pudieran dormir. | Hay otro sujeto y could: so that + frase.
I set a reminder on my phone ____ I wouldn't miss the meeting. | so that | to, in order to, for | Puse un recordatorio en el celular para no perderme la reunión. | Después hay sujeto y would: so that + frase.
He wore a heavy coat ____ cold. | so as not to get / in order not to get | - | Se puso un abrigo grueso para no pasar frío. | La finalidad negativa lleva not antes de to: so as not to get o in order not to get. | tiles: so as, in order, not to, get, for, getting
The snow was very heavy. ____, all flights were canceled. | Therefore / As a result | In order to, Despite, Whereas | Nevaba muy fuerte. Por lo tanto, cancelaron todos los vuelos. | Una consecuencia, en frase nueva y con coma: therefore o as a result.
It rained all week. ____, the river rose. | As a result / Therefore | Although, So as not to, Even though | Llovió toda la semana. Como resultado, el río subió. | Una consecuencia, en frase nueva: as a result o therefore.
She missed two buses. That's ____ she bought a bike. | why | because, so, if | Perdió dos autobuses. Por eso se compró una bicicleta. | «Por eso» se dice that's why.
I was tired, ____ I went to bed early. | so | because, although, so that | Estaba cansado, así que me acosté temprano. | Una consecuencia unida con coma: so.
I went to bed early ____ I was tired. | because | so, so that, therefore | Me acosté temprano porque estaba cansado. | Una causa: because + frase.
Gas got more expensive. ____, more people took the bus. | As a result / Therefore | Whereas, Despite, In order to | La gasolina subió de precio. Como resultado, más gente tomó el autobús. | Una consecuencia, en frase nueva y con coma: as a result o therefore.
She is learning Italian ____ she can work in Rome next year. | so that | to, in order to, for | Estudia italiano para poder trabajar en Roma el año que viene. | Después hay sujeto y can (she can): so that.
I use a dictionary app ____ check new words. | to / in order to | for, so that, that's why | Uso una aplicación de diccionario para comprobar palabras nuevas. | Mismo sujeto y un verbo: to o in order to + verbo base.
We saved money for years. ____ why we could buy the house. | That's | Therefore, Because, However | Ahorramos durante años. Por eso pudimos comprar la casa. | «Por eso» es that's why.
I left an hour early ____ late for the interview. | in order not to be / so as not to be | - | Salí una hora antes para no llegar tarde a la entrevista. | Aquí not va antes de to: in order not to be o so as not to be, no «in order to not». | tiles: in order, so as, not to, be, for, being
Marco put his bag next to the door ____ it in the morning. | so as not to forget / in order not to forget | - | Marco puso su bolsa junto a la puerta para no olvidarla en la mañana. | La finalidad negativa lleva not antes de to: so as not to forget o in order not to forget. | tiles: so as, in order, not to, forget, for, don't
The company lost a lot of money last year. ____, it is closing two offices. | Therefore / As a result | In order to, Whereas, Despite | La empresa perdió mucho dinero el año pasado. Por lo tanto, cierra dos oficinas. | Una consecuencia, en frase nueva y con coma: therefore o as a result.
We took the early flight ____ have more time in Chicago. | to / in order to | for, so that, therefore | Tomamos el vuelo temprano para tener más tiempo en Chicago. | Mismo sujeto y un verbo: to o in order to + verbo base.
The city is full of tourists in July. ____, hotels are expensive. | As a result / Therefore | Whereas, In order to, Despite | La ciudad está llena de turistas en julio. Como resultado, los hoteles son caros. | Una consecuencia, en frase nueva y con coma: as a result o therefore.`
	}),
	fill('en_b1_2_preposition_ing', 'Preposition + -ing: interested in learning, before leaving', {
		covers: ['enb12.preposition-ing'],
		hook: `En español después de una preposición va el infinitivo: «antes de salir», «en vez de manejar». En inglés va el verbo en -ing: before leaving, instead of driving. Es el error número uno al hablar.`,
		intro: `En español dices «estoy interesado en aprender», «gracias por ayudar», «sin decir nada»: preposición + infinitivo. En inglés, después de una preposición (in, of, at, for, about, before, after, without, instead of, by) el verbo siempre va en -ing: interested in learning, thank you for helping, without saying anything. Hay una trampa: en look forward to seeing, el to es una preposición, no el to del infinitivo, así que también lleva -ing. Y los verbos como want, decide, hope y agree no llevan preposición: van con to + verbo base.`,
		recall: [`Ya sabes verbo + -ing o to: enjoy playing, want to go.`, `Hoy: preposición + -ing (before leaving, good at cooking, look forward to seeing).`],
		tips: [
			rule(`Preposición + -ing`, `Después de una preposición, el verbo va en -ing: before leaving, after eating, instead of taking the bus, without saying goodbye, by listening to podcasts. En español usas el infinitivo; en inglés nunca «before to leave».`, [[`Before leaving the house, turn off the lights.`, `Antes de salir de casa, apaga las luces.`, `Before leaving`], [`She walked instead of taking the bus.`, `Fue a pie en vez de tomar el autobús.`, `instead of taking`]], [`After ____ dinner, we watched a movie.`, `eating`, `eat / to eat`, `Después de una preposición (after): -ing.`], { trap: `El español dice «antes de salir» y muchos escriben «before to leave» o «before leave». En inglés es before leaving.`, visual: pairs(`español (infinitivo)`, `inglés (-ing)`, [[`antes de salir`, `before leaving`], [`en vez de manejar`, `instead of driving`], [`sin decir nada`, `without saying anything`], [`después de comer`, `after eating`]], `El infinitivo español es -ing en inglés.`) }),
			rule(`Adjetivo o verbo + preposición + -ing`, `Muchas palabras llevan su preposición, y después va -ing: interested in, good at, tired of, afraid of, responsible for, thank you for, apologize for, insist on, talk about, think about. Aprende la pareja entera: interested in learning, good at cooking.`, [[`I'm interested in taking a photography class.`, `Me interesa tomar un curso de fotografía.`, `interested in taking`], [`Thank you for helping me with the move.`, `Gracias por ayudarme con la mudanza.`, `for helping`]], [`Cansado de hacer lo mismo: tired of ____ the same thing.`, `doing`, `do / to do`, `Tired of es una preposición: va -ing.`], { visual: pairs(`pareja`, `ejemplo`, [[`interested in`, `interested in learning`], [`good at`, `good at making people laugh`], [`afraid of`, `afraid of speaking in public`], [`thank you for`, `thank you for waiting`]], `La preposición va pegada a la palabra.`) }),
			rule(`El to que es una preposición`, `En look forward to, be used to y object to, el to es una preposición, no el to del infinitivo. Por eso lleva -ing: I look forward to seeing you. Truco: si puedes poner un nombre (I look forward to the party), es una preposición y va -ing.`, [[`We are looking forward to seeing you next week.`, `Tenemos ganas de verte la semana que viene.`, `looking forward to seeing`], [`He isn't used to getting up early.`, `No está acostumbrado a levantarse temprano.`, `used to getting`]], [`Tengo ganas de verte: I look forward to ____ you.`, `seeing`, `see / to see`, `Look forward to + -ing: el to es una preposición.`]),
			rule(`Sin preposición: to + verbo base`, `Los verbos como want, decide, hope, agree, plan y promise no llevan preposición: van con to + verbo base: She decided to find a new job. We hope to see you soon. Si hay preposición, -ing; si no la hay y el verbo pide to, el infinitivo.`, [[`She decided to find a new job.`, `Decidió buscar un trabajo nuevo.`, `decided to find`], [`We hope to see you soon.`, `Esperamos verte pronto.`, `hope to see`]], [`Esperar (hope) + verbo: We hope ____ you soon.`, `to see`, `seeing / see`, `Hope va seguido de to + verbo base, no de -ing.`])
		],
		remember: [`Después de una preposición el verbo va en -ing: before leaving, instead of driving.`, `Look forward to y be used to llevan -ing (el to es una preposición). Want, decide, hope + to + verbo base.`],
		vocab: `a photography class = curso de fotografía
a move = mudanza
to apologize = disculparse
to insist = insistir
to postpone = posponer
in public = en público
a podcast = pódcast
to improve = mejorar
to turn off = apagar
the same thing = lo mismo`,
		table: { columns: [`antes…`, `inglés`, `ejemplo`], rows: [[`preposición`, `+ -ing`, `before leaving`], [`adjetivo + preposición`, `+ -ing`, `good at cooking`], [`look forward to / used to`, `+ -ing`, `looking forward to seeing`], [`want, decide, hope, agree`, `to + verbo base`, `decided to move`]] },
		context: [`I'm interested in learning Italian. I'm not good at remembering words, so I practice by listening to songs. Instead of watching TV, I study for twenty minutes. I'm looking forward to speaking with real Italians next summer.`, `Me interesa aprender italiano. No soy bueno para recordar palabras, así que practico escuchando canciones. En vez de ver la tele, estudio veinte minutos. Tengo ganas de hablar con italianos de verdad el verano que viene.`],
		mistakes: [[`Before to leave, call me.`, `Before leaving, call me.`, `Después de una preposición va -ing, no to + verbo.`], [`I look forward to see you.`, `I look forward to seeing you.`, `En look forward to, el to es una preposición: lleva -ing.`]],
		s: `He's interested in ____ for the new job at the library. | applying / looking | apply, to apply, applied | Le interesa postularse al nuevo trabajo en la biblioteca. | Después de la preposición in va -ing: interested in applying.
We took the train downtown ____. | instead of driving | - | Fuimos al centro en tren en vez de manejar. | Después de instead of va -ing: instead of driving, no «instead of to drive». | tiles: instead of, driving, drive, to drive
Before ____ for the airport, I always check my passport. | leaving | leave, to leave, left | Antes de salir hacia el aeropuerto, siempre reviso mi pasaporte. | Después de la preposición before va -ing: leaving.
My parents are really looking forward ____. | to seeing our new apartment | - | Mis padres tienen muchas ganas de ver nuestro apartamento nuevo. | En look forward to, el to es una preposición: va -ing, to seeing, no «to see». | tiles: to, seeing, our, new, apartment, see
He decided ____ a small restaurant in Austin. | to open | opening, open, opened | Decidió abrir un restaurante pequeño en Austin. | Decide no lleva preposición: va con to + verbo base.
He is good at ____ people laugh. | making | make, to make, made | Se le da bien hacer reír a la gente. | Después de la preposición at va -ing: good at making.
Thank you for ____ me to the airport. | driving / taking | drive, to drive, drove | Gracias por llevarme al aeropuerto. | Después de la preposición for va -ing: thank you for driving.
She left the party ____ to anyone. | without saying goodbye | - | Se fue de la fiesta sin despedirse de nadie. | Después de la preposición without va -ing: without saying, no «without to say». | tiles: without, saying, goodbye, say, said
After ____ the dishes, he took a nap. | washing / doing | wash, to wash, washed | Después de lavar los platos, se echó una siesta. | Después de la preposición after va -ing: after washing.
I'm tired of ____ for the bus in the rain. | waiting | wait, to wait, waited | Estoy cansado de esperar el autobús bajo la lluvia. | Después de la preposición of va -ing: tired of waiting.
He is afraid of ____ in public. | speaking | speak, to speak, spoke | Le da miedo hablar en público. | Después de la preposición of va -ing: afraid of speaking.
I want ____ a doctor when I grow up. | to be | being, be, been | Quiero ser médico cuando sea grande. | Want no lleva preposición: va con to + verbo base.
You can improve your English by ____ to podcasts every day. | listening | listen, to listen, listened | Puedes mejorar tu inglés escuchando pódcast todos los días. | Después de la preposición by va -ing: by listening.
We talked about ____ a dog, but we haven't decided yet. | getting | get, to get, got | Hablamos de adoptar un perro, pero todavía no hemos decidido. | Después de la preposición about va -ing: talked about getting.
They agreed ____ the meeting to Monday. | to move | moving, move, moved | Acordaron cambiar la reunión al lunes. | Agree no lleva preposición: va con to + verbo base.
He insisted on ____ for dinner. | paying | pay, to pay, paid | Insistió en pagar la cena. | Después de la preposición on va -ing: insisted on paying.
I'm not sure about ____ in a big city. | living | live, to live, lived | No estoy seguro de vivir en una ciudad grande. | Después de la preposición about va -ing: sure about living.
She apologized for ____ late to the interview. | being | be, to be, was | Se disculpó por llegar tarde a la entrevista. | Después de la preposición for va -ing: apologized for being.
They hope ____ a house next year. | to buy | buying, buy, bought | Esperan comprar una casa el año que viene. | Hope no lleva preposición: va con to + verbo base.
He is responsible for ____ the new employees. | training | train, to train, trained | Es responsable de capacitar a los nuevos empleados. | Después de la preposición for va -ing: responsible for training.
She is thinking of ____ her old car. | selling | sell, to sell, sold | Está pensando en vender su carro viejo. | Después de la preposición of va -ing: thinking of selling.`
	}),
	fill('en_b1_2_make_let', 'Make, let, be allowed to', {
		covers: ['enb12.make-let'],
		hook: `En español «me hizo esperar» y «me dejó esperar» llevan el infinitivo. En inglés make y let también van con verbo base, sin to; pero allow y be allowed sí llevan to.`,
		intro: `Tres ideas distintas. Make = obligar o hacer que alguien haga algo: My boss makes us work late. Let = permitir: My parents let me stay out. Ambos van con persona + verbo base, sin to. Allow = permitir de manera más formal, y siempre lleva to: The school doesn't allow students to use phones. La forma pasiva de permitir es be allowed to: I'm allowed to stay out. El español «dejar» cubre let y allow; el inglés casi no usa let en pasiva: no se dice «I was let to go», sino I was allowed to go.`,
		recall: [`Ya sabes can y have to: I can go, you have to wait.`, `Hoy: make / let + persona + verbo base, y allow / be allowed to + to.`],
		tips: [
			rule(`Make: obligar, sin to`, `Make someone + verbo base significa que alguien obliga o provoca algo: The teacher made us read the text again. The movie made me cry. Después de make no va to: «made us to read» es un error. En pasiva sí aparece to: We were made to read it again.`, [[`The teacher made us read the text again.`, `La profesora nos hizo leer el texto otra vez.`, `made us read`], [`Her jokes always make me laugh.`, `Sus chistes siempre me hacen reír.`, `make me laugh`]], [`The movie made me ____. It was so sad.`, `cry`, `to cry / crying`, `Make + persona + verbo base, sin to.`], { trap: `En español «me hizo llorar» o «me obligó a llorar». En inglés nunca «made me to cry»: después de make va el verbo base.`, visual: { kind: `bracket`, columns: [`sujeto + verbo`, `persona`, `después`], hot: [0], caption: `Make y let van con el verbo base.`, rows: [{ cells: [`The teacher made`, `us`, `read the text`], en: `nos obligó a leer` }, { cells: [`My parents let`, `me`, `stay out`], en: `me dejan quedarme fuera` }, { cells: [`The school allows`, `students`, `to use phones`], en: `permite a los alumnos usar celulares` }] } }),
			rule(`Let: permitir, sin to`, `Let someone + verbo base significa permitir: My parents let me stay out until midnight. Es muy usado en let me know (avísame) y let me see (déjame ver). Let casi no se usa en pasiva: para la pasiva se usa be allowed to.`, [[`My parents let me stay out until midnight.`, `Mis padres me dejan quedarme fuera hasta la medianoche.`, `let me stay`], [`Please let me know when you arrive.`, `Avísame cuando llegues, por favor.`, `let me know`]], [`Our landlord lets us ____ a cat, but not a dog.`, `have`, `to have / having`, `Let + persona + verbo base, sin to.`]),
			rule(`Allow y be allowed to: con to`, `Allow someone to + verbo base es más formal: The airline doesn't allow passengers to bring large bags on board. La pasiva, be allowed to, es lo más natural: You aren't allowed to use the pool after ten. Aquí sí hay to. Se niega con don't allow / aren't allowed.`, [[`The school doesn't allow students to use phones in class.`, `La escuela no permite que los alumnos usen celulares en clase.`, `allow students to use`], [`Visitors aren't allowed to take photos.`, `A los visitantes no se les permite sacar fotos.`, `aren't allowed to take`]], [`Are visitors ____ to take photos in the museum?`, `allowed`, `let / made`, `La pasiva de permitir es be allowed to; let casi no se usa en pasiva.`], { visual: pairs(`quieres decir`, `inglés`, [[`me obligaron a esperar`, `they made me wait`], [`me dejaron esperar`, `they let me wait`], [`me permitieron esperar`, `they allowed me to wait`], [`se me permite esperar`, `I'm allowed to wait`]], `Cuatro formas de contarlo.`) }),
			rule(`Dejar: let o allow`, `El español «dejar» sirve para permitir. En inglés: let + persona + verbo base (corto, de todos los días), allow + persona + to (formal) y be allowed to (la pasiva). Si alguien «no te deja», di my mother won't let me, my school doesn't allow it, o I'm not allowed to.`, [[`Ana's mother won't let her go to the concert alone.`, `La madre de Ana no la deja ir sola al concierto.`, `won't let her go`], [`When I was a child, I wasn't allowed to stay up late.`, `Cuando era niño, no me dejaban acostarme tarde.`, `wasn't allowed to stay`]], [`La madre no la deja: Her mother won't ____ her go.`, `let`, `allow / make`, `Después de la persona va un verbo base sin to: let.`])
		],
		remember: [`Make y let + persona + verbo base, sin to. Allow + persona + to + verbo.`, `La pasiva de permitir es be allowed to. En pasiva de make sí hay to: was made to wait.`],
		vocab: `a landlord = dueño del apartamento
an airline = aerolínea
a passenger = pasajero
a visitor = visitante
a uniform = uniforme
paperwork = trámites, papeleo
a concert = concierto
a pool = piscina
rude = grosero
to stay up = quedarse despierto`,
		table: { columns: [`verbo`, `después va…`, `ejemplo`], rows: [[`make`, `persona + verbo base`, `made me wait`], [`let`, `persona + verbo base`, `let me go`], [`allow`, `persona + to + verbo`, `allowed me to go`], [`be allowed`, `to + verbo`, `I'm allowed to go`]] },
		context: [`When I was a teenager, my parents let me go to concerts, but they made me come home by eleven. At school we weren't allowed to use our phones. Now I let my own kids stay up late on Fridays.`, `Cuando era adolescente, mis padres me dejaban ir a conciertos, pero me hacían volver a casa a las once. En la escuela no se nos permitía usar el celular. Ahora yo dejo a mis hijos acostarse tarde los viernes.`],
		mistakes: [[`My boss made us to work late.`, `My boss made us work late.`, `Después de make va el verbo base, sin to.`], [`I was let to go home early.`, `I was allowed to go home early.`, `Let casi no se usa en pasiva: usa be allowed to.`]],
		s: `My boss ____ us work late every Friday, and nobody likes it. | makes | lets, allows, wants | Mi jefe nos hace trabajar hasta tarde todos los viernes y a nadie le gusta. | Obligar: make + persona + verbo base. «Nobody likes it» indica obligación.
My aunt lets her kids ____ the movie they want on Fridays. | choose | to choose, choosing, chose | Mi tía deja que sus hijos elijan la película que quieran los viernes. | Let + persona + verbo base, sin to.
Visitors ____ in the staff lot. Only employees can. | aren't allowed to park | - | Los visitantes no pueden estacionarse en el estacionamiento del personal. Solo los empleados pueden. | La pasiva de permitir es be allowed to + verbo base: aren't allowed to park. | tiles: aren't, allowed, to, park, let, parking
The gym doesn't allow children ____ the weights. | to use | use, using, used | El gimnasio no permite que los niños usen las pesas. | Allow + persona + to + verbo base.
That song always ____ me smile. It reminds me of summer. | makes | wants, was, allowed | Esa canción siempre me hace sonreír. Me recuerda al verano. | Hacer que alguien sienta algo: makes + persona + verbo base.
At my old school, we weren't ____ to wear jeans. | allowed | let, made, allow | En mi antigua escuela no nos permitían usar jeans. | La pasiva de permitir es be allowed to.
Her kids hate it, but she ____ them do their homework first. | makes | lets, allows, hopes | A sus hijos no les gusta, pero ella los hace hacer la tarea primero. | Obligar: make + persona + verbo base. «Hate it» indica obligación.
Please ____ us know if the meeting is canceled. | let | make, allow, allowed | Avísennos si cancelan la reunión, por favor. | Let us know = avísennos.
Ana loves weekends because her mother ____ until midnight. | lets her stay up | - | A Ana le encantan los fines de semana porque su mamá la deja quedarse despierta hasta la medianoche. | Permitir: let + persona + verbo base, sin to: lets her stay up. | tiles: lets, her, stay, up, makes, to
Are dogs ____ to enter the restaurant? | allowed | let, made, allow | ¿Se permite que entren perros al restaurante? | La pasiva de permitir: be allowed to.
The hotel doesn't ____ guests to smoke in the rooms. | allow | let, make, allowed | El hotel no permite que los huéspedes fumen en las habitaciones. | Después de la persona va to + verbo: allow. Let y make no llevan to.
They made him ____ the paperwork twice. | sign | to sign, signing, signed | Le hicieron firmar los documentos dos veces. | Make + persona + verbo base, sin to.
Our landlord ____ the walls any color we like. | lets us paint / allows us to paint | - | El dueño del apartamento nos deja pintar las paredes del color que queramos. | Let + persona + verbo base, sin to; allow + persona + to + verbo. | tiles: lets, allows, us, paint, to
You aren't allowed ____ the pool after ten p.m. | to use | use, using, used | No se permite usar la piscina después de las diez de la noche. | Be allowed + to + verbo base.
The clinic was running late, and the nurse ____ for an hour. | made us wait | - | La clínica iba atrasada y la enfermera nos hizo esperar una hora. | Obligar: make + persona + verbo base, sin to: made us wait. | tiles: made, us, wait, to, waiting
He was so rude that the manager made him ____. | leave | to leave, leaving, left | Fue tan grosero que el gerente lo hizo irse. | Make + persona + verbo base, sin to.
Nobody forces them, but employees are ____ to work from home on Fridays. | allowed | made, let, forced | Nadie los obliga, pero los empleados pueden trabajar desde casa los viernes. | «Nobody forces them» indica permiso: be allowed to.
We wanted to go to the beach, but the rain ____ us stay inside. | made | let, allowed, wanted | Queríamos ir a la playa, pero la lluvia nos obligó a quedarnos adentro. | Obligar: made + persona + verbo base. El but indica que no era lo deseado.
Sorry, I can't ____ you to borrow my car. | allow | let, make, allowed | Lo siento, no puedo permitirte que uses mi carro. | Después de la persona va to + verbo: allow. Let y make no llevan to.
Her parents didn't ____ her to date until she was sixteen. | allow | let, make, allowed | Sus padres no le permitieron tener novio hasta los dieciséis. | Después de la persona va to + verbo base: allow. Después de didn't va el verbo base.`
	}),
	read('en_b1_2_read_letters', 'Letters to the editor: a four-day school week', {
		covers: ['enb12.contrast', 'enb12.purpose-result', 'enb12.opinion'],
		hook: `El consejo escolar quiere que los niños estudien cuatro días a la semana. Una madre, un antiguo maestro y una estudiante escriben al periódico, y cada uno ve el asunto de otra manera.`,
		intro: `En muchos pueblos pequeños de Estados Unidos, el periódico local publica cartas de los lectores (letters to the editor): cada uno da su opinión sobre un tema del pueblo. Estas tres cartas son inventadas, pero el debate es real: algunos distritos escolares han pasado a una semana de cuatro días. Lee una vez para saber quién está a favor y quién en contra, y otra para contestar. Fíjate en cómo cada autor defiende su idea (in my opinion, I disagree, on one hand… on the other hand) y en las preguntas que piden leer entre líneas.`,
		tips: [
			rule(`Cómo se da una opinión por escrito`, `Una carta de opinión dice pronto de qué lado está el autor: I am writing in favor of…, I disagree, In my opinion… Después da razones y a veces reconoce el otro lado: Although…, Despite… Busca primero la frase donde el autor toma partido.`, [[`I am writing in favor of the four-day week.`, `Escribo para apoyar la semana de cuatro días.`, `in favor of`], [`I disagree.`, `No estoy de acuerdo.`, `I disagree`]], [`«I disagree» quiere decir que el autor…`, `no está de acuerdo`, `no entiende / está de acuerdo`, `I disagree = no estoy de acuerdo.`], { visual: pairs(`el autor dice…`, `quiere decir…`, [[`I am writing in favor of…`, `está a favor`], [`I disagree.`, `está en contra`], [`I see both sides.`, `ve ventajas y desventajas`], [`The board should ask…`, `pide algo a quien decide`]], `Las frases que muestran de qué lado está cada autor.`) }),
			rule(`Contraste y finalidad en el texto`, `Los autores usan las palabras del nivel: although y despite (a pesar de), whereas (mientras que), on one hand… on the other hand (por un lado… por otro) y so that / in order to (para). Cuando las veas, pregúntate qué dos ideas se oponen o para qué se hace algo.`, [[`Although the day is longer, the district saves money.`, `Aunque el día es más largo, el distrito ahorra dinero.`, `Although`], [`I work at the store so that I can save for college.`, `Trabajo en la tienda para poder ahorrar para la universidad.`, `so that I can save`]], [`«Whereas now they end at 3:30» compara…`, `el horario nuevo con el actual`, `dos escuelas / dos profesores`, `Whereas contrapone el horario futuro y el de ahora.`]),
			rule(`La escuela en Estados Unidos`, `En EE. UU. los cursos se llaman grades: fourth grade es cuarto grado (niños de nueve años, más o menos). Un school district es el conjunto de escuelas de una zona, y lo dirige un school board (junta escolar), que vota las decisiones. High school es la secundaria superior, y college, la universidad.`, [[`I taught fourth grade for thirty years.`, `Di clase en cuarto grado durante treinta años.`, `fourth grade`], [`The board should ask the students before it votes.`, `La junta debería preguntar a los estudiantes antes de votar.`, `The board`]], [`Quien decide por el distrito escolar es…`, `the school board`, `the high school / the college`, `El school board vota las decisiones del distrito.`])
		],
		vocab: `a letter to the editor = carta al director
a school board = junta escolar
a district = distrito escolar
fourth grade = cuarto grado
heating = calefacción
a dentist = dentista
to disagree = no estar de acuerdo
to concentrate = concentrarse
a farm store = tienda agrícola
college = universidad
to vote = votar
a benefit = ventaja`,
		remember: [`Una carta de opinión dice pronto de qué lado está el autor y da razones.`, `Although / despite, whereas y on one hand… on the other hand marcan el contraste.`],
		exam: EXAM_READ,
		passageTitle: 'Letters to the editor',
		text: `Our readers have written many letters about the school board's plan to move to a four-day week next fall. Here are three of them.

I am writing in favor of the four-day school week. Some people worry about long Fridays at home, but my children are less tired now than last year, and I no longer have to take them out of class for the dentist. Although the school day is longer, the district saves money on buses and heating. In my opinion, a good week doesn't need five days. – Maria Lopez

I disagree. I taught fourth grade for thirty years, and I know that children forget things quickly. Despite the savings, longer days are hard for young children, who also need time to play after school, and many parents work on Fridays. Who will look after the kids? Instead of cutting a day, the board should look for money somewhere else. – Frank Davis

As a high school student, I see both sides. On one hand, a long weekend gives me time to work at the farm store so that I can save for college. On the other hand, classes would end at 4:30, whereas now they end at 3:30, and I don't want to give up soccer practice. The board should ask the students before it votes. – Priya Shah`,
		tr: `Nuestros lectores han escrito muchas cartas sobre el plan de la junta escolar de pasar a una semana de cuatro días el próximo otoño. Aquí van tres.

Escribo para apoyar la semana escolar de cuatro días. Algunos se preocupan por los viernes largos en casa, pero mis hijos están menos cansados que el año pasado y ya no tengo que sacarlos de clase para ir al dentista. Aunque la jornada escolar es más larga, el distrito ahorra dinero en autobuses y calefacción. En mi opinión, una buena semana no necesita cinco días. – Maria Lopez

No estoy de acuerdo. Di clase en cuarto grado durante treinta años y sé que los niños olvidan las cosas rápido. A pesar del ahorro, las jornadas más largas son difíciles para los niños pequeños, que además necesitan tiempo para jugar después de la escuela, y muchos padres trabajan los viernes. ¿Quién cuidará de los niños? En vez de quitar un día, la junta debería buscar el dinero en otra parte. – Frank Davis

Como estudiante de secundaria, veo las dos caras. Por un lado, un fin de semana largo me da tiempo para trabajar en la tienda agrícola y así poder ahorrar para la universidad. Por otro lado, las clases terminarían a las 4:30, mientras que ahora terminan a las 3:30, y no quiero dejar los entrenamientos de fútbol. La junta debería preguntar a los estudiantes antes de votar. – Priya Shah`,
		q: `What plan are the letters about? | *a four-day school week | a new school building | a longer summer vacation || «…the school board's plan to move to a four-day week next fall.» || ¿De qué plan tratan las cartas?
Who will vote on the plan? | the parents | the students | *the school board || «The board should ask the students before it votes.» || ¿Quién votará el plan?
What does Maria Lopez think of the plan? | She is against it. | *She is in favor of it. | She has no opinion. || «I am writing in favor of the four-day school week.» || ¿Qué piensa Maria Lopez del plan?
How are Maria's children now? | *less tired | more bored | sick more often || «…my children are less tired now than last year.» || ¿Cómo están ahora los hijos de Maria?
Why does Maria no longer take her children out of class? | The dentist visits the school. | *They can go on the day off. | They don't need the dentist. || «…I no longer have to take them out of class for the dentist.» Hay un día sin clases en que pueden ir. || ¿Por qué Maria ya no saca a sus hijos de clase?
According to Maria, where does the district save money? | on books and teachers | on food and sports | *on buses and heating || «…the district saves money on buses and heating.» || Según Maria, ¿en qué ahorra el distrito?
Who is Frank Davis? | *a former fourth-grade teacher | a student | a school board member || «I taught fourth grade for thirty years.» || ¿Quién es Frank Davis?
What does Frank believe about young children? | They like long days. | *Long days are hard for them. | They never forget. || «…longer days are hard for young children.» || ¿Qué cree Frank sobre los niños pequeños?
Why does Frank ask «Who will look after the kids?» | He wants to hire a babysitter. | He is looking for a job. | *Many parents work on Fridays. || «…many parents work on Fridays. Who will look after the kids?» || ¿Por qué pregunta Frank «Who will look after the kids?»
What does Frank want the board to do? | *find money somewhere else | cut another day | build a new school || «Instead of cutting a day, the board should look for money somewhere else.» || ¿Qué quiere Frank que haga la junta?
Why does Priya want a long weekend? | to travel | *to work at the farm store | to play soccer || «…a long weekend gives me time to work at the farm store so that I can save for college.» || ¿Por qué quiere Priya un fin de semana largo?
When would classes end under the new plan? | *at 4:30 | at 3:30 | at 2:30 || «…classes would end at 4:30, whereas now they end at 3:30.» || ¿A qué hora terminarían las clases con el nuevo plan?
What does «I see both sides» mean? | *She sees good and bad points. | She agrees with nobody. | She agrees with everybody. || Priya da una ventaja («On one hand») y una desventaja («On the other hand»). || ¿Qué significa «I see both sides»?
Why is Priya worried about the new schedule? | She doesn't like her teachers. | *She may have less time for soccer. | She wants longer classes. || «…classes would end at 4:30… and I don't want to give up soccer practice.» || ¿Por qué le preocupa a Priya el nuevo horario?
Frank would probably agree that… | a four-day week is a great idea for small children | students should decide the schedule alone | *saving money is not enough of a reason || Frank dice que, a pesar del ahorro, los días largos son duros para los niños. || Frank probablemente estaría de acuerdo en que…`
	}),
	fill('en_b1_2_opinion', 'Giving opinions: in my opinion, I see your point, agree with', {
		covers: ['enb12.opinion'],
		hook: `«Estoy de acuerdo» es I agree, no «I am agree». Y para dar tu opinión sin sonar brusco el inglés tiene sus frases hechas: in my opinion, I'd say, as far as I'm concerned.`,
		intro: `Dar una opinión en inglés es más que decir I think. Hay frases para suavizar (I'd say, I'm not sure about that), para marcar tu postura (in my opinion, as far as I'm concerned) y para discrepar con educación (I see your point, but…). Además, agree lleva preposición: agree with alguien o algo que alguien dijo, agree on o about un tema. Un error muy común es traducir «estoy de acuerdo» como «I am agree»: en inglés agree es un verbo, no un adjetivo. Aquí practicas las frases y las preposiciones que usas en cualquier debate.`,
		recall: [`Ya sabes decir I think y I don't think so.`, `Hoy: in my opinion, I'd say, as far as I'm concerned, I see your point, agree with.`],
		tips: [
			rule(`Frases para dar tu opinión`, `In my opinion, … (en mi opinión), I'd say… (yo diría que…), As far as I'm concerned, … (por lo que a mí respecta), Personally, I think… Después va una frase completa. In my opinion lleva in, no «on my opinion» ni «from my opinion».`, [[`In my opinion, the old logo was better.`, `En mi opinión, el logo anterior era mejor.`, `In my opinion`], [`As far as I'm concerned, the meeting could be shorter.`, `Por lo que a mí respecta, la reunión podría ser más corta.`, `As far as I'm concerned`]], [`____ my opinion, school should start later.`, `In`, `On / From`, `La frase fija es in my opinion.`], { trap: `El español dice «en mi opinión» y «a mi parecer»; no se usa «on my opinion». Y «I think» necesita una frase entera: I think it's too expensive.`, visual: pairs(`quieres decir`, `inglés`, [[`en mi opinión`, `in my opinion`], [`yo diría que…`, `I'd say…`], [`por lo que a mí respecta`, `as far as I'm concerned`], [`¿qué piensas de…?`, `what do you think of / about…?`]], `Frases para dar tu opinión.`) }),
			rule(`Agree: with, on, about`, `Agree es un verbo, no un adjetivo: I agree, no «I am agree». Con una persona o con lo que dijo: agree with: I agree with you. Con un tema: agree on / about: We agreed on a date. Para el contrario: I disagree, o I don't agree. Para pedir la opinión: Do you agree with me?`, [[`I agree with you.`, `Estoy de acuerdo contigo.`, `agree with`], [`We finally agreed on a date for the party.`, `Por fin acordamos una fecha para la fiesta.`, `agreed on`]], [`Estoy de acuerdo contigo: I ____ with you.`, `agree`, `am agree / am`, `Agree es un verbo: I agree, sin am.`], { visual: { kind: `bracket`, columns: [`agree + preposición`, `qué sigue`], hot: [0], caption: `La preposición según lo que sigue.`, rows: [{ cells: [`agree with`, `a person or an opinion`], en: `I agree with Maria.` }, { cells: [`agree on`, `a decision or a price`], en: `We agreed on a date.` }, { cells: [`agree about`, `a topic`], en: `They agree about the movie.` }] } }),
			rule(`Ver el otro lado: I see your point, but…`, `Para discrepar con educación, primero reconoce lo bueno: I see your point, but… (veo lo que dices, pero…), That's true, but… Para dudar: I'm not sure about that. Evita un «No» seco: suena más amable. Para aceptar que cada uno piensa distinto: Let's agree to disagree.`, [[`I see your point, but I still think we should wait.`, `Entiendo lo que dices, pero sigo pensando que deberíamos esperar.`, `I see your point, but`], [`I'm not sure about that.`, `No estoy seguro de eso.`, `I'm not sure about that`]], [`Entiendo lo que dices, pero…:`, `I see your point, but…`, `I see your face, but… / I look your point, but…`, `Se dice I see your point.`]),
			rule(`A favor y en contra`, `I'm in favor of (a favor de), I'm for, I'm against (en contra de). In favor of y against son preposiciones: llevan un nombre o -ing: I'm against building a highway through the park. Para preguntar: What do you think of / about…? What's your opinion on…?`, [[`I'm against building a new highway through the park.`, `Estoy en contra de construir una carretera nueva por el parque.`, `against building`], [`I'm in favor of longer lunch breaks.`, `Estoy a favor de pausas de almuerzo más largas.`, `in favor of`]], [`A favor de: I'm in favor ____ the plan.`, `of`, `for / to`, `Se dice in favor of.`])
		],
		remember: [`In my opinion, I'd say, as far as I'm concerned: frases para dar tu opinión. Agree with (alguien), agree on (un tema), nunca «I am agree».`, `I see your point, but… para discrepar con educación. In favor of / against + nombre o -ing.`],
		vocab: `a logo = logo
a highway = carretera
a menu = menú
a rule = regla
unfair = injusto
salty = salado
bitter = amargo
a candidate = candidato
remote work = trabajo remoto
as far as I'm concerned = por lo que a mí respecta
a date = fecha
a lunch break = pausa del almuerzo`,
		table: { columns: [`quieres decir`, `inglés`, `ejemplo`], rows: [[`en mi opinión`, `in my opinion`, `In my opinion, it's too long.`], [`estoy de acuerdo`, `I agree (with you)`, `I agree with you.`], [`veo lo que dices, pero…`, `I see your point, but…`, `I see your point, but I disagree.`], [`no estoy seguro`, `I'm not sure about that`, `I'm not sure about that.`], [`a favor / en contra`, `in favor of / against`, `against building…`]] },
		context: [`In my opinion, remote work is a great idea. As far as I'm concerned, I work better at home. I see your point, but I'm not sure about that. Many people miss the office. I agree with you on that. Let's agree to disagree.`, `En mi opinión, el trabajo remoto es una gran idea. Por lo que a mí respecta, trabajo mejor en casa. Veo lo que dices, pero no estoy seguro de eso. Mucha gente extraña la oficina. Estoy de acuerdo contigo en eso. Dejémoslo en que no estamos de acuerdo.`],
		mistakes: [[`I am agree with you.`, `I agree with you.`, `Agree es un verbo: I agree, sin am.`], [`On my opinion, it is too expensive.`, `In my opinion, it is too expensive.`, `La frase fija es in my opinion.`]],
		s: `I agree ____ Maria. She is right about the price. | with | to, on, at | Estoy de acuerdo con Maria. Tiene razón sobre el precio. | Con una persona se dice agree with.
We finally agreed ____ a price for the car. | on | with, to, at | Por fin acordamos un precio por el carro. | Con una decisión o un precio se dice agree on.
What do you think ____ the new menu? | of / about | at, on, in | ¿Qué piensas del menú nuevo? | La pregunta fija es what do you think of / about.
____ my opinion, the second plan is safer. | In | On, At, By | En mi opinión, el segundo plan es más seguro. | La frase fija es in my opinion.
____ I'm concerned, ten dollars is too much for a sandwich. | As far as | As long as, As well as, As soon as | Por lo que a mí respecta, diez dólares es demasiado por un sándwich. | La frase fija es as far as I'm concerned.
I see your point, ____ I'd rather go by train. | but | so, because, or | Entiendo lo que dices, pero prefiero ir en tren. | Se reconoce el punto y se discrepa con but.
I'm not ____ about that. Maybe we should ask Tom. | sure | agree, true, think | No estoy seguro de eso. Quizá deberíamos preguntarle a Tom. | La frase fija es I'm not sure about that.
I'd ____ it's too expensive for a small café. | say | tell, speak, talk | Yo diría que es demasiado caro para un café pequeño. | La frase fija es I'd say.
Do you ____ with me that the test was unfair? | agree | think, say, tell | ¿Estás de acuerdo conmigo en que el examen fue injusto? | Agree with + persona: do you agree with me.
I'm ____ the new rule. I think it's unfair. | against | for, in, on | Estoy en contra de la nueva regla. Me parece injusta. | Una opinión negativa: I'm against.
I'm in favor ____ free parking downtown. | of | for, to, with | Estoy a favor del estacionamiento gratis en el centro. | Se dice in favor of.
Many people ____ with the plan, but I think it's a great idea. | disagree | agree, believe, think | Mucha gente no está de acuerdo con el plan, pero yo creo que es una gran idea. | El but marca un contraste: otros discrepan, yo no.
The soup was too salty. – I think so ____. | too | neither, either, so | La sopa estaba demasiado salada. – Yo también lo creo. | Estar de acuerdo con algo afirmativo: I think so too.
A: Pizza is the best food. B: I'm not sure ____ that. I prefer tacos. | about | with, on, in | A: La pizza es la mejor comida. B: No estoy seguro de eso. Prefiero los tacos. | La frase fija es I'm not sure about that.
I'm against ____ the old library. It's full of history. | closing | close, to close, closed | Estoy en contra de cerrar la biblioteca vieja. Está llena de historia. | Después de la preposición against va -ing: closing.
What's your ____ on remote work? | opinion / view | idea, think, mind | ¿Cuál es tu opinión sobre el trabajo remoto? | La pregunta fija es what's your opinion on.
A: Tacos are boring. B: I ____ with you. I love them. | disagree | agree, agreed, am | A: Los tacos son aburridos. B: No estoy de acuerdo contigo. A mí me encantan. | I love them muestra que B no comparte la opinión: disagree with you.
I ____ with you. You have a point. | agree | am agree, am, agreeing | Estoy de acuerdo contigo. Tienes razón. | Agree es un verbo: I agree, no «I am agree».
I'm not a big fan ____ the idea. It sounds expensive. | of | for, about, with | No soy muy partidario de la idea. Parece cara. | Se dice a fan of.
We can't agree, so let's agree to ____. | disagree | agree, argue, win | No nos ponemos de acuerdo, así que dejémoslo así. | La expresión fija es agree to disagree.`
	}),
	listen('en_b1_2_listen_town_meeting', 'A town meeting about the old movie theater', {
		covers: ['enb12.opinion', 'enb12.contrast', 'enb12.purpose-result', 'enb12.make-let'],
		hook: `El viejo cine del pueblo lleva ocho años cerrado. ¿Un estacionamiento o un cine pequeño de nuevo? En la reunión del pueblo, cada vecino tiene su idea.`,
		intro: `Una reunión pública en un pueblo pequeño de Estados Unidos: el consejo municipal escucha a los vecinos antes de votar. Rosa dirige la reunión, Walt tiene una ferretería, Ana quiere salvar el cine y Dan propone algo intermedio. Escucha una vez para saber quién defiende qué, y otra para captar los datos: las horas, los años, las cifras. Oirás las frases de opinión del nivel (in my opinion, I see your point, but…, as far as I'm concerned), contrastes (whereas, although) y finalidades (in order to, so that). Algunas preguntas piden entender lo que no se dice.`,
		tips: [
			rule(`Quién defiende qué`, `En un debate hay varias voces: apunta quién habla y qué defiende. Las frases de opinión te lo dicen: In my opinion… (toma partido), I see your point, but… (va a discrepar), As far as I'm concerned… (da su postura). Después de but, escucha con atención: ahí viene la idea de verdad.`, [[`In my opinion, we need the parking.`, `En mi opinión, necesitamos el estacionamiento.`, `In my opinion`], [`I see your point, but I'm not sure about that.`, `Entiendo lo que dices, pero no estoy seguro de eso.`, `I see your point, but`]], [`«I see your point, but…» anuncia que quien habla…`, `va a discrepar con educación`, `está totalmente de acuerdo / se va a ir`, `Después de «but» viene la objeción.`], { visual: pairs(`oyes…`, `significa…`, [[`In my opinion, we need parking`, `Walt: a favor del estacionamiento`], [`we could open it again`, `Ana: a favor del cine`], [`there's a middle way`, `Dan: una solución intermedia`], [`That might work`, `Walt: casi acepta`]], `Cuatro posturas del debate.`) }),
			rule(`Horas, años y cifras`, `En una reunión se dan datos: cuántos años (eight years), a qué hora (at seven, six thirty) y cuánta gente (sixty people). Cuidado con las parejas que suenan casi igual: sixty (acento en la primera sílaba) y sixteen (en la última). Apunta cada número con su motivo.`, [[`The theater has been closed for eight years.`, `El cine lleva cerrado ocho años.`, `for eight years`], [`Only sixty people are allowed in the room.`, `Solo se permite entrar a sesenta personas en la sala.`, `sixty people`]], [`Para distinguir sixty de sixteen, escucha…`, `dónde cae el acento`, `la primera letra / el género`, `Sixty se acentúa al principio; sixteen, al final.`]),
			rule(`Lo que se dice sin decirlo`, `Hay frases que quieren decir más. «Volunteers can't fix a roof» no responde directamente, pero muestra que Walt no está convencido. «That might work, as long as it doesn't cost too much» es un sí con condición: no un sí total. Pregúntate qué quiere decir cada frase.`, [[`Volunteers can't fix a roof.`, `Los voluntarios no pueden arreglar un techo.`, `can't fix a roof`], [`That might work, as long as it doesn't cost too much.`, `Eso podría funcionar, siempre que no cueste demasiado.`, `as long as`]], [`«That might work, as long as…» es…`, `un sí con condición`, `un no rotundo / un sí total`, `As long as pone una condición: un sí con condición.`])
		],
		vocab: `a town meeting = reunión del pueblo
a parking lot = estacionamiento
a movie theater = cine
a hardware store = ferretería
a roof = techo
a projector = proyector
a volunteer = voluntario
a council = consejo municipal
to tear down = derribar
a banner = pancarta
a middle way = punto medio
the fire department = el cuerpo de bomberos`,
		remember: [`Apunta quién defiende qué: in my opinion, I see your point, but…`, `Después de but viene la objeción. Sixty y sixteen: fíjate en el acento.`],
		exam: EXAM_LISTEN,
		speakers: { Rosa: 'female', Walt: 'male', Ana: 'female', Dan: 'male' },
		passageTitle: 'A town meeting about the old movie theater',
		text: `Rosa: Good evening, everyone. Tonight we're talking about one question: should the old Rialto movie theater become a parking lot? Walt, please go first.
Walt: Thank you. In my opinion, we need the parking. On Saturdays there are hardly any spaces downtown, so shoppers drive to the mall instead. As a result, my hardware store loses customers.
Rosa: Ana?
Ana: I see your point, Walt, but I'm not sure about that. The theater has been closed for eight years, and people still love the building. Instead of tearing it down, we could open it again as a small movie theater.
Walt: Who will pay for it? A parking lot is cheap, whereas a movie theater needs a new roof and a new projector.
Ana: Volunteers could help in order to save money. Last year the library let volunteers paint the reading room, and it saved a lot.
Walt: Volunteers can't fix a roof.
Dan: As far as I'm concerned, there's a middle way. Although the building is old, the front could stay so that the town keeps its history. The back could become a small parking area.
Walt: Hmm. That might work, as long as it doesn't cost too much.
Rosa: Thank you all. The council will vote next Tuesday at seven. Doors open at six thirty, but only sixty people are allowed in the room, so please arrive early.
Ana: Can we bring posters?
Rosa: Small ones, yes. The fire department doesn't allow large banners in the hall.`,
		tr: `Rosa: Buenas noches a todos. Esta noche hablamos de una sola pregunta: ¿debe el viejo cine Rialto convertirse en un estacionamiento? Walt, por favor, empieza tú.
Walt: Gracias. En mi opinión, necesitamos el estacionamiento. Los sábados casi no hay lugares en el centro, así que los clientes van al centro comercial. Como resultado, mi ferretería pierde clientes.
Rosa: ¿Ana?
Ana: Entiendo lo que dices, Walt, pero no estoy segura de eso. El cine lleva ocho años cerrado y a la gente todavía le encanta el edificio. En vez de derribarlo, podríamos abrirlo otra vez como un cine pequeño.
Walt: ¿Y quién lo va a pagar? Un estacionamiento es barato, mientras que un cine necesita un techo nuevo y un proyector nuevo.
Ana: Los voluntarios podrían ayudar para ahorrar dinero. El año pasado la biblioteca dejó que unos voluntarios pintaran la sala de lectura, y se ahorró mucho.
Walt: Los voluntarios no pueden arreglar un techo.
Dan: Por lo que a mí respecta, hay un punto medio. Aunque el edificio es viejo, se podría conservar la fachada para que el pueblo mantenga su historia. La parte de atrás podría ser un pequeño estacionamiento.
Walt: Mmm. Eso podría funcionar, siempre que no cueste demasiado.
Rosa: Gracias a todos. El consejo votará el próximo martes a las siete. Las puertas abren a las seis y media, pero en la sala solo se permiten sesenta personas, así que lleguen temprano, por favor.
Ana: ¿Podemos traer carteles?
Rosa: Pequeños, sí. El cuerpo de bomberos no permite pancartas grandes en la sala.`,
		q: `What question are the people discussing? | *whether the old theater should become a parking lot | whether to build a new library | whether to sell the hardware store || «…should the old Rialto movie theater become a parking lot?» || ¿Qué pregunta discuten?
Why does Walt want more parking? | Shoppers prefer to walk to the stores. | *There is no space, so they go to the mall. | The mall has closed for repairs. || «On Saturdays there are hardly any spaces downtown, so shoppers drive to the mall instead.» || ¿Por qué quiere Walt más estacionamiento?
What happens to Walt's store because of the parking problem? | It closes. | It gets bigger. | *It loses customers. || «As a result, my hardware store loses customers.» || ¿Qué le pasa a la tienda de Walt por el problema del estacionamiento?
How long has the theater been closed? | *for eight years | for three years | for eighteen years || «The theater has been closed for eight years.» || ¿Cuánto tiempo lleva cerrado el cine?
What does Ana want to do with the building? | tear it down and sell the land | turn it into a library | *open it again as a small movie theater || «Instead of tearing it down, we could open it again as a small movie theater.» || ¿Qué quiere hacer Ana con el edificio?
What does Ana mean by «I'm not sure about that»? | She doesn't hear Walt. | She agrees with Walt. | *She doesn't agree with Walt. || Es una forma educada de discrepar, con «I see your point, but». || ¿Qué quiere decir Ana con «I'm not sure about that»?
According to Walt, why is a movie theater more expensive than a parking lot? | *It needs a new roof and a new projector. | It needs more workers than a parking lot. | The land for a theater costs more. || «…a movie theater needs a new roof and a new projector.» || Según Walt, ¿por qué un cine es más caro que un estacionamiento?
How did the library save money last year? | It closed on Sundays. | It sold old books. | *Volunteers painted the reading room. || «…the library let volunteers paint the reading room, and it saved a lot.» || ¿Cómo ahorró dinero la biblioteca el año pasado?
What does «Volunteers can't fix a roof» show? | Walt wants more volunteers. | *Walt is not convinced by Ana's idea. | Walt agrees with Ana. || Walt contesta con una objeción, no con acuerdo. || ¿Qué muestra «Volunteers can't fix a roof»?
What is Dan's idea? | *to keep the front and make a small parking area in the back | to tear down the building and build a new store | to leave the old theater closed for now || «…the front could stay… The back could become a small parking area.» || ¿Cuál es la idea de Dan?
Why does Dan want to keep the front? | to save money | to sell it later | *so that the town keeps its history || «…the front could stay so that the town keeps its history.» || ¿Por qué quiere Dan conservar la fachada?
How does Walt react to Dan's idea? | *He says it might work if it is cheap. | He says no. | He leaves the meeting. || «That might work, as long as it doesn't cost too much.» || ¿Cómo reacciona Walt a la idea de Dan?
When will the council vote? | *next Tuesday at seven | tonight at seven | on Saturday || «The council will vote next Tuesday at seven.» || ¿Cuándo votará el consejo?
Why should people arrive early? | The doors close at seven. | *Only sixty people are allowed in the room. | There is a free dinner. || «…only sixty people are allowed in the room, so please arrive early.» || ¿Por qué debe la gente llegar temprano?
What can't people bring into the hall? | small posters | cameras | *large banners || «The fire department doesn't allow large banners in the hall.» || ¿Qué no se puede llevar a la sala?`
	}),
	fill('en_b1_2_word_formation', 'Word formation: -tion, -ment, -ness, -ful, -less, un-, dis-', {
		covers: ['enb12.word-formation'],
		hook: `Con una palabra sabes cuatro: care, careful, careless, carefully. En inglés se crean palabras nuevas con un principio o un final, y muchos se parecen a los del español: -ción es -tion, -dad es -ity.`,
		intro: `Los sufijos cambian el tipo de palabra: de un verbo sale un sustantivo (agree → agreement, educate → education), de un adjetivo, otro sustantivo (kind → kindness, able → ability). Con -ful (con) y -less (sin) se hacen adjetivos: careful, careless. Con -able, el adjetivo «que se puede»: washable. Los prefijos cambian el sentido a lo contrario: un-, dis-, in-, im-: unfair, disagree, incorrect, impossible. Para el hispanohablante es una ventaja: hay muchas palabras parecidas (information = información, possibility = posibilidad, impatient = impaciente).`,
		recall: [`Ya sabes que -er hace personas (teacher) y -ly adverbios (slowly).`, `Hoy: -tion, -ment, -ness, -ity, -ful, -less, -able y los prefijos un-, dis-, in-, im-.`],
		tips: [
			rule(`Sufijos de sustantivo: -tion, -ment, -ness, -ity`, `-tion: educate → education, invite → invitation (en español, -ción). -ment: agree → agreement, improve → improvement (no es -mente). -ness: kind → kindness, happy → happiness (la y pasa a i). -ity: possible → possibility, popular → popularity (en español, -dad). Un -ment en inglés nunca es el adverbio «-mente».`, [[`We sent an invitation to all our neighbors.`, `Mandamos una invitación a todos nuestros vecinos.`, `invitation`], [`Her kindness made everyone feel welcome.`, `Su amabilidad hizo que todos se sintieran bienvenidos.`, `kindness`]], [`There is no ____ that he will win.`, `possibility`, `possibly / possibles`, `Después de no va un sustantivo: possibility.`], { trap: `-ment no es el «-mente» del español: agreement es «acuerdo», no «de acuerdo». Y -ity es -dad: possibility = posibilidad.`, visual: pairs(`español`, `inglés`, [[`-ción`, `-tion: education`], [`-miento`, `-ment: improvement`], [`-dad`, `-ity: popularity`], [`-eza / -ura / -dad`, `-ness: kindness, sadness`]], `Los finales más parecidos.`) }),
			rule(`Sufijos de adjetivo: -ful, -less, -able`, `-ful = con: careful, helpful, colorful. -less = sin: careless, hopeless, tasteless. Son opuestos: careful ≠ careless. -able = que se puede: washable, enjoyable, comfortable. Ojo con -ful: se escribe con una sola l.`, [[`Please be careful with the glasses.`, `Ten cuidado con los vasos, por favor.`, `careful`], [`This jacket is washable, so you can put it in the machine.`, `Esta chaqueta es lavable, así que la puedes meter en la lavadora.`, `washable`]], [`Una persona que da ayuda es…`, `helpful`, `helpless / helping`, `-ful = con: helpful es «que ayuda»; helpless es «sin ayuda».`], { visual: pairs(`con (-ful)`, `sin (-less)`, [[`careful`, `careless`], [`hopeful`, `hopeless`], [`helpful`, `helpless`], [`useful`, `useless`]], `Lo contrario con el mismo nombre.`) }),
			rule(`Prefijos negativos: un-, dis-, in-, im-`, `Dan el sentido contrario. un-: fair → unfair, tidy → untidy. dis-: agree → disagree, like → dislike. in-: correct → incorrect, visible → invisible. im-: va delante de m, p, b: possible → impossible, patient → impatient. Antes de l, il-: legal → illegal. Los prefijos no se pueden intercambiar: no existe «unpossible».`, [[`It's impossible to open the window; it's stuck.`, `Es imposible abrir la ventana; está atascada.`, `impossible`], [`He was so impatient that he gave up after one try.`, `Era tan impaciente que se rindió al primer intento.`, `impatient`]], [`Lo contrario de visible: ____.`, `invisible`, `unvisible / imvisible`, `Delante de v va in-: invisible.`], { visual: { kind: `bracket`, columns: [`prefijo`, `se usa con…`], hot: [0], caption: `Cuál va con qué.`, rows: [{ cells: [`un-`, `fair, tidy, usual, happy`], en: `unfair, untidy` }, { cells: [`dis-`, `agree, like, appear`], en: `disagree, dislike` }, { cells: [`in-`, `correct, visible, formal`], en: `incorrect, invisible` }, { cells: [`im- / il-`, `possible, patient / legal`], en: `impossible, illegal` }] } }),
			rule(`Pequeños cambios al formar la palabra`, `Al añadir un sufijo a veces cambia la base: happy → happiness (y → i), argue → argument (se pierde la e), decide → decision, employ → employment. Aprende la palabra entera, no la regla. Si dudas, el diccionario muestra la familia de palabras.`, [[`We had a long argument about money.`, `Tuvimos una larga discusión sobre dinero.`, `argument`], [`The new law is a big improvement for our city.`, `La nueva ley es una gran mejora para nuestra ciudad.`, `improvement`]], [`Del verbo argue sale el sustantivo…`, `argument`, `arguement / arguing`, `Argue pierde la e: argument.`])
		],
		remember: [`-tion, -ment, -ness, -ity hacen sustantivos; -ful (con), -less (sin), -able (que se puede) hacen adjetivos.`, `Prefijos opuestos: un-, dis-, in-, im- (antes de m, p, b), il- (antes de l).`],
		vocab: `an invitation = invitación
kindness = amabilidad
a possibility = posibilidad
an argument = discusión
an improvement = mejora
an announcement = anuncio
education = educación
tasteless = sin sabor
washable = lavable
impatient = impaciente
illegal = ilegal
untidy = desordenado`,
		table: { columns: [`final o prefijo`, `idea`, `ejemplo`], rows: [[`-tion / -ment`, `acción o resultado`, `education, agreement`], [`-ness / -ity`, `cualidad`, `kindness, popularity`], [`-ful / -less`, `con / sin`, `careful, careless`], [`-able`, `que se puede`, `washable`], [`un- / dis- / in- / im-`, `lo contrario`, `unfair, disagree, incorrect, impossible`]] },
		context: [`Her kindness is unusual. She is always helpful and never careless. When we disagree, we have a short argument, but there is never any unhappiness. It is impossible not to like her.`, `Su amabilidad es poco común. Siempre es servicial y nunca descuidada. Cuando no estamos de acuerdo, tenemos una breve discusión, pero nunca hay tristeza. Es imposible que no te caiga bien.`],
		mistakes: [[`It is unpossible to open the window.`, `It is impossible to open the window.`, `Delante de p va im-: impossible.`], [`She is a very kindly and happiness person.`, `She is a very kind and happy person.`, `Un adjetivo necesita un adjetivo (kind, happy), no un sustantivo (happiness).`]],
		s: `We got an ____ to their wedding in June. (invite) | invitation | invited, inviting, invitement | Nos llegó una invitación a su boda de junio. | Después de an va un sustantivo: invitation (-tion).
We will never forget his ____ when we were sick. (kind) | kindness | kindly, kinder, kinds | Nunca olvidaremos su amabilidad cuando estuvimos enfermos. | Después de his va un sustantivo: kindness (-ness).
It is ____ to drive after drinking too much alcohol. (legal) | illegal | unlegal, inlegal, dislegal | Es ilegal conducir después de beber demasiado alcohol. | Delante de l va il-: illegal.
The soup was ____, so I added some salt. (taste) | tasteless | tasteful, tasty, tasting | La sopa no tenía sabor, así que le puse sal. | -less = sin: tasteless es «sin sabor».
Be ____ on the stairs. The floor is wet. (care) | careful | careless, caring, carefully | Ten cuidado en las escaleras. El piso está mojado. | Después de be va un adjetivo; -ful = con: careful.
The customers were ____ because the line was so slow. (patient) | impatient | unpatient, dispatient, patientless | Los clientes estaban impacientes porque la fila era muy lenta. | Delante de p va im-: impatient.
They had a loud ____ about the bill at the restaurant. (argue) | argument | arguing, arguable, arguement | Tuvieron una discusión fuerte por la cuenta en el restaurante. | Después de a loud va un sustantivo: argument (-ment).
This chair is very ____. I could sit here all day. (comfort) | comfortable | comfortably, comforted, comfortless | Esta silla es muy cómoda. Podría quedarme aquí todo el día. | Después de be va un adjetivo: comfortable (-able).
She has a small ____ of winning the prize. (possible) | possibility | possibly, possibles, possibleness | Tiene una pequeña posibilidad de ganar el premio. | Después de a small va un sustantivo: possibility (-ity).
I'm sorry, but I ____ with you. (agree) | disagree | unagree, inagree, imagree | Lo siento, pero no estoy de acuerdo contigo. | Lo contrario de agree es disagree (dis-).
The new bus lane is a real ____ for drivers. (improve) | improvement | improving, improved, improves | El nuevo carril de autobuses es una verdadera mejora para los conductores. | Después de a real va un sustantivo: improvement (-ment).
With no money and no job, the family felt ____. (hope) | hopeless | hopeful, hoping, hoped | Sin dinero y sin trabajo, la familia se sentía sin esperanza. | Sin dinero ni trabajo: -less = sin: hopeless.
This sweater is ____, so you don't need a dry cleaner. (wash) | washable | washed, washing, washer | Este suéter es lavable, así que no necesitas tintorería. | Un adjetivo con -able = que se puede lavar: washable.
Her ____ grew after the TV show. (popular) | popularity | popularly, popularize, popularness | Su popularidad creció después del programa de televisión. | Después de her va un sustantivo: popularity (-ity).
It is ____ to hear anything in this noisy room. (possible) | impossible | unpossible, dispossible, inpossible | Es imposible oír algo en esta sala tan ruidosa. | Delante de p va im-: impossible.
His answer was ____. The right one is B. (correct) | incorrect | uncorrect, discorrect, imcorrect | Su respuesta fue incorrecta. La buena es la B. | Lo contrario de correct es incorrect (in-).
We read the ____ of the new hotel in the newspaper. (announce) | announcement | announcing, announced, announcer | Leímos el anuncio del nuevo hotel en el periódico. | Después de the va un sustantivo: announcement (-ment).
She had a very good ____ in a small-town school. (educate) | education | educated, educating, educator | Tuvo una muy buena educación en una escuela de un pueblo pequeño. | Después de a very good va un sustantivo: education (-tion).
The room was ____ because nobody had cleaned it for weeks. (tidy) | untidy | distidy, intidy, imtidy | La habitación estaba desordenada porque nadie la limpiaba desde hacía semanas. | Lo contrario de tidy es untidy (un-).
I didn't see the player. He was ____ behind the tall man. (visible) | invisible | unvisible, disvisible, imvisible | No vi al jugador. Era invisible detrás del hombre alto. | Lo contrario de visible es invisible (in-).`
	}),
	fill('en_b1_2_articles', 'Articles: the, or no article', {
		covers: ['enb12.articles'],
		hook: `El español pone el o la casi siempre: «el Lago Michigan», «la vida es corta», «los perros son leales». El inglés muchas veces no pone nada. Y en otros casos exige the: the Mississippi, the United States.`,
		intro: `Ya sabes a, an y the. Ahora el punto difícil: cuándo no va ningún artículo. Se usa the con ríos, océanos y mares (the Mississippi, the Pacific), cordilleras (the Rockies, the Alps), desiertos (the Sahara) y países con nombre en plural o con Republic, States o Kingdom (the Philippines, the Netherlands, the United States). No se usa con la mayoría de los países y las ciudades (Mexico, Chicago), con lagos (Lake Michigan) ni con montañas solas (Mount Hood). Tampoco con lugares usados para su actividad habitual (go to school, go to bed, go to work) ni con generalizaciones (Dogs are loyal, Life is short). El español pone el artículo en muchos de esos casos (el lago Michigan, la vida, los perros). En los huecos escribes el artículo junto con el nombre (the Rockies), o solo el nombre si no lleva artículo (Lake Tahoe): el nombre está entre paréntesis.`,
		recall: [`Ya sabes a / an / the: a book, the book.`, `Hoy: cuándo va the y cuándo va nada (Mexico, Lake Michigan, go to school, dogs).`],
		tips: [
			rule(`The con ríos, océanos y cordilleras`, `The va con ríos (the Mississippi), océanos y mares (the Pacific, the Mediterranean), cordilleras (the Rocky Mountains, the Alps), desiertos (the Sahara) y grupos de islas (the Bahamas). Idea: son cosas largas o grandes que se extienden. Una montaña sola o un lago, no.`, [[`The Mississippi River flows into the Gulf of Mexico.`, `El río Misisipi desemboca en el golfo de México.`, `The Mississippi`], [`We crossed the Sahara by truck.`, `Cruzamos el Sahara en camión.`, `the Sahara`]], [`We crossed ____ by ship. (Atlantic Ocean)`, `the Atlantic Ocean`, `Atlantic Ocean / an Atlantic Ocean`, `Los océanos llevan the: the Atlantic Ocean.`], { visual: pairs(`con the`, `sin the`, [[`the Mississippi`, `Lake Michigan`], [`the Rocky Mountains`, `Mount Hood`], [`the Pacific`, `Mexico`], [`the Sahara`, `Chicago`]], `Ríos y cordilleras, con the; lagos y montañas solas, sin the.`) }),
			rule(`Países, ciudades, lagos y montañas: sin the`, `Con la mayoría de los países, ciudades, lagos y montañas solas no hay artículo: Mexico, France, Chicago, Lake Michigan, Mount Hood. Pero sí the con países de nombre plural o con Republic / States / Kingdom: the United States, the Philippines, the Netherlands, the United Kingdom, the Dominican Republic.`, [[`She was born in Argentina.`, `Nació en Argentina.`, `Argentina`], [`Many tourists visit the United Kingdom every year.`, `Muchos turistas visitan el Reino Unido cada año.`, `the United Kingdom`]], [`He moved to ____ last year. (Dominican Republic)`, `the Dominican Republic`, `Dominican Republic / a Dominican Republic`, `Un país con Republic en el nombre lleva the: the Dominican Republic.`], { trap: `El español dice «el Lago Michigan» y «el Monte Hood»; en inglés es Lake Michigan y Mount Hood, sin the. Y al revés: «los Estados Unidos» sí lleva the.`, visual: pairs(`sin the`, `con the`, [[`Mexico, France, Peru`, `the United States, the Netherlands`], [`Lake Superior`, `the Philippines`], [`Mount Everest`, `the Alps`], [`Chicago, Texas`, `the Pacific Ocean`]], `La mayoría, sin the; los plurales y las uniones, con the.`) }),
			rule(`Go to school, go to bed, go to work`, `Cuando hablamos de la actividad habitual del lugar, no hay artículo: go to school (estudiar), go to bed (dormir), go to work, go to church (rezar). Si hablamos del edificio como un lugar concreto, sí the: I'm going to the school on Maple Street to pick up my kids.`, [[`The kids go to school by bus.`, `Los niños van a la escuela en autobús.`, `go to school`], [`I'm going to the school on Maple Street to pick up my kids.`, `Voy a la escuela de la calle Maple a recoger a mis hijos.`, `the school`]], [`Our family goes to ____ every Sunday to pray. (church)`, `church`, `the church / a church`, `La actividad habitual (rezar): go to church, sin artículo.`]),
			rule(`Generalizaciones: sin the`, `Para hablar de algo en general, plural o incontable, no uses the: Dogs are loyal animals. Life is short. I love music. Con the hablas de algo concreto: Please turn off the music (esa música). En español dices «los perros son leales» y «la vida es corta»: aquí el inglés no pone nada.`, [[`Dogs are very loyal animals.`, `Los perros son animales muy leales.`, `Dogs are`], [`Please turn off the music. I can't sleep.`, `Apaga la música, por favor. No puedo dormir.`, `the music`]], [`I think ____ are very independent. (cats, in general)`, `cats`, `the cats / a cats`, `Una generalización en plural: sin artículo.`], { visual: { kind: `bracket`, columns: [`español`, `inglés`], hot: [1], caption: `Una generalización, sin the.`, rows: [{ cells: [`Los perros son leales.`, `Dogs are loyal.`], en: `en general` }, { cells: [`La vida es corta.`, `Life is short.`], en: `en general` }, { cells: [`Me encanta la música.`, `I love music.`], en: `en general` }, { cells: [`Apaga la música.`, `Turn off the music.`], en: `una música concreta: the` }] } })
		],
		remember: [`The con ríos, océanos, cordilleras, desiertos y países plurales (the US, the Philippines). Sin the: la mayoría de países, ciudades, lagos y montañas solas.`, `Go to school / bed / work, sin the. Generalizaciones, sin the: Dogs are loyal.`],
		vocab: `a river = río
an ocean = océano
a lake = lago
a mountain range = cordillera
a desert = desierto
an island = isla
a gulf = golfo
a church = iglesia
loyal = leal
a tourist = turista
a patient = paciente
a truck = camión`,
		table: { columns: [`con the`, `sin the`, `ejemplo`], rows: [[`ríos y océanos`, `lagos`, `the Mississippi / Lake Michigan`], [`cordilleras`, `montañas solas`, `the Alps / Mount Hood`], [`países plurales o uniones`, `la mayoría de países`, `the Philippines / Mexico`], [`el edificio concreto`, `la actividad habitual`, `the school / go to school`], [`algo concreto`, `en general`, `the music / music`]] },
		context: [`I grew up near Lake Michigan, and I went to school by bus. My uncle lives in the Netherlands, and my sister works in Mexico. On weekends I like walking in the mountains. Life is short, so I try to see the world.`, `Crecí cerca del lago Michigan y iba a la escuela en autobús. Mi tío vive en los Países Bajos y mi hermana trabaja en México. Los fines de semana me gusta caminar por las montañas. La vida es corta, así que intento conocer el mundo.`],
		mistakes: [[`The Mount Hood is in Oregon.`, `Mount Hood is in Oregon.`, `Las montañas solas y los lagos van sin the.`], [`I go to the school every day.`, `I go to school every day.`, `Para la actividad habitual de estudiar, sin artículo.`]],
		s: `We took a ferry across ____ every morning. (Hudson River) | the Hudson River / the Hudson | Hudson River, a Hudson River, the River Hudson | Cruzábamos en ferry el río Hudson todas las mañanas. | Los ríos llevan the: the Hudson River.
We hiked in ____ last summer. (Rockies) | the Rockies | Rockies, a Rockies, the Rocky | El verano pasado hicimos senderismo en las Rocosas. | Las cordilleras llevan the: the Rockies.
Last July we rented a cabin on ____. (Lake Tahoe) | Lake Tahoe | the Lake Tahoe, a Lake Tahoe, the Tahoe Lake | En julio alquilamos una cabaña en el lago Tahoe. | Los lagos van sin artículo: Lake Tahoe.
They climbed ____ last August with a guide. (Mount Hood) | Mount Hood | the Mount Hood, a Mount Hood, the Hood Mount | Escalaron el monte Hood el agosto pasado con un guía. | Una montaña sola va sin artículo: Mount Hood.
My cousin moved to ____ from Peru. (United States) | the United States | United States, a United States, the United State | Mi primo se mudó a Estados Unidos desde Perú. | United States lleva the (los nombres con States o plurales).
We spent two weeks in ____ last winter. (Peru) | Peru | the Peru, a Peru, the Perus | Pasamos dos semanas en Perú el invierno pasado. | La mayoría de países va sin artículo: Peru.
Manila is the capital of ____. (Philippines) | the Philippines | Philippines, a Philippines, the Philippine | Manila es la capital de Filipinas. | Un país con nombre plural lleva the: the Philippines.
We saw tulips and windmills in ____. (Netherlands) | the Netherlands | Netherlands, a Netherlands, the Netherland | Vimos tulipanes y molinos de viento en los Países Bajos. | Un país con nombre plural lleva the: the Netherlands.
Tourists in Hawaii look out over ____ every morning. (Pacific Ocean) | the Pacific Ocean / the Pacific | Pacific Ocean, a Pacific Ocean, the Ocean Pacific | Los turistas en Hawái miran el océano Pacífico cada mañana. | Los océanos llevan the: the Pacific Ocean.
Nomads herd camels across ____. (Gobi Desert) | the Gobi Desert / the Gobi | Gobi Desert, a Gobi Desert, the Desert Gobi | Los nómadas llevan camellos por el desierto de Gobi. | Los desiertos llevan the: the Gobi Desert.
She flew over ____ on her way to Santiago. (Andes) | the Andes | Andes, a Andes, an Andes | Sobrevoló los Andes camino a Santiago. | Las cordilleras llevan the: the Andes.
Many climbers dream of reaching the top of ____. (Mount Everest) | Mount Everest | the Mount Everest, a Mount Everest, the Everest Mount | Muchos alpinistas sueñan con llegar a la cima del monte Everest. | Una montaña sola va sin artículo: Mount Everest.
My dad leaves for ____ before sunrise. (work) | work | the work, a work, works | Mi papá sale al trabajo antes del amanecer. | La actividad habitual: go to work, leave for work, sin artículo.
I'm so tired. I'm going to ____ now. (bed) | bed | the bed, a bed, beds | Estoy muy cansado. Me voy a dormir ahora. | La actividad habitual (dormir): go to bed, sin artículo.
My little brother starts ____ at eight every morning. (school) | school | the school, a school, schools | Mi hermanito entra a la escuela a las ocho todas las mañanas. | La actividad habitual (estudiar): start school, sin artículo.
My son forgot his lunch, so I drove to ____ to bring it to him. (school) | the school | school, a school, schools | Mi hijo olvidó su almuerzo, así que fui en carro a la escuela a llevárselo. | Un edificio concreto (voy a llevarle algo): the school.
I think ____ are very smart. (dolphins, in general) | dolphins | the dolphins, a dolphins, a dolphin | Creo que los delfines son muy inteligentes. | Una generalización en plural: sin artículo.
My grandfather says ____ is more important than money. (health) | health | the health, a health, healths | Mi abuelo dice que la salud es más importante que el dinero. | Una verdad general, incontable: sin artículo.
Could you pass me ____? It's next to you. (salt) | the salt / some salt | salt, a salt, some salts | ¿Me pasas la sal? Está a tu lado. | Es la sal concreta que está a tu lado: the salt (o some salt, un poco de sal).
He sells coffee from ____ to cafés in Seattle. (Colombia) | Colombia | the Colombia, a Colombia, Colombias | Vende café de Colombia a cafés de Seattle. | La mayoría de países va sin artículo: Colombia.`
	}),
	fill('en_b1_2_phrasal', 'Phrasal verbs III: find out, point out, bring up, come up with, put off, give up', {
		match: `find out = averiguar, enterarse
point out = señalar
bring up = sacar (un tema)
come up with = idear, ocurrírsele
put off = posponer
turn out = resultar
give up = dejar de, rendirse
turn down = rechazar`,
		covers: ['enb12.phrasal-3'],
		hook: `El español tiene un verbo para cada idea: descubrir, señalar, plantear, posponer, rendirse. El inglés usa un verbo corto con una partícula: find out, point out, bring up, put off, give up.`,
		intro: `Ya conoces los phrasal verbs (look after, pick up, run out of). Hoy siete muy frecuentes en conversaciones y noticias: find out (enterarse, descubrir), point out (señalar, hacer notar), bring up (sacar un tema; también criar a un hijo), come up with (ocurrírsele, inventar una idea), put off (posponer), turn out (resultar, acabar siendo) y give up (rendirse, dejar de intentarlo). Como ya sabes, algunos se pueden separar (put it off, give it up, bring it up) y otros no (come up with, turn out). Con un pronombre, el objeto va en medio.`,
		recall: [`Ya sabes pick it up, turn it down, look after, run out of.`, `Hoy: find out, point out, bring up, come up with, put off, turn out, give up.`],
		tips: [
			rule(`Find out, point out, bring up`, `Find out = descubrir o enterarse: I'll find out what time it starts. Point out = señalar, hacer notar: She pointed out my mistake. Bring up = sacar un tema en la conversación (también «criar» a un niño): Please don't bring up politics at dinner. She brought up three children alone.`, [[`Let's find out who won.`, `Averigüemos quién ganó.`, `find out`], [`The teacher pointed out my mistake.`, `La profesora señaló mi error.`, `pointed out`]], [`Sacar un tema: Please don't ____ politics with my grandfather.`, `bring up`, `give up / turn out`, `Sacar un tema en la conversación: bring up.`], { visual: pairs(`phrasal verb`, `en español`, [[`find out`, `enterarse, descubrir`], [`point out`, `señalar, hacer notar`], [`bring up`, `sacar un tema; criar`], [`come up with`, `ocurrírsele, inventar`]], `Cuatro verbos de las conversaciones.`) }),
			rule(`Come up with, put off, give up, turn out`, `Come up with = inventar o pensar una idea: We need to come up with a plan. Put off = posponer: Let's put off the meeting. Give up = rendirse, dejar de intentarlo: Don't give up! Turn out = resultar: The picnic turned out great.`, [[`We need to come up with a better plan.`, `Necesitamos idear un plan mejor.`, `come up with`], [`The picnic turned out great.`, `El picnic resultó genial.`, `turned out`]], [`Posponer la reunión: Let's ____ the meeting until Friday.`, `put off`, `find out / point out`, `Posponer algo: put off.`]),
			rule(`Se separan o no`, `Con objeto: put off, give up, bring up y point out se pueden separar: put it off, give it up, bring it up, point it out. Con un pronombre, tiene que ir en medio: «put off it» es un error. Come up with y turn out no se separan; find out casi nunca.`, [[`Don't put it off until tomorrow.`, `No lo pospongas para mañana.`, `put it off`], [`Nobody brought it up at dinner.`, `Nadie lo sacó en la cena.`, `brought it up`]], [`Pospónlo: Let's put ____ until June.`, `it off`, `off it / it up`, `El pronombre va en medio: put it off.`], { visual: { kind: `bracket`, columns: [`se separan`, `no se separan`], hot: [0], caption: `El objeto en medio, o no.`, rows: [{ cells: [`put it off`, `come up with it`], en: `posponer / ocurrírsele` }, { cells: [`give it up`, `find out about it`], en: `rendirse / enterarse` }, { cells: [`bring it up`, `turn out well`], en: `sacar un tema / resultar` }, { cells: [`point it out`, `—`], en: `señalarlo` }] } }),
			rule(`Elige el verbo corto o el verbo largo`, `En una conversación se oye más el phrasal verb (find out, put off); en un texto formal, el verbo largo (discover, postpone). Usa el phrasal verb con amigos y el verbo largo en un informe. No cambies la partícula: give up ≠ give out ni give in.`, [[`She never gave up on her dream.`, `Nunca renunció a su sueño.`, `gave up`], [`Who came up with that name?`, `¿A quién se le ocurrió ese nombre?`, `came up with`]], [`Con amigos, «averiguar» se dice…`, `find out`, `discover out / find on`, `Con amigos se dice find out; discover es más formal y no lleva out.`])
		],
		remember: [`find out = enterarse; point out = señalar; bring up = sacar un tema; come up with = idear; put off = posponer; turn out = resultar; give up = rendirse.`, `Con pronombre se separan: put it off, give it up, bring it up. Come up with y find out no.`],
		vocab: `a mistake = error
a plan = plan
an excuse = excusa
a picnic = picnic
stubborn = terco
a recipe = receta
to postpone = posponer
to discover = descubrir
a tooth = diente
a try = intento
a store = tienda
the weather = el clima`,
		table: { columns: [`phrasal verb`, `significa`, `ejemplo`], rows: [[`find out`, `descubrir`, `find out the answer`], [`point out`, `señalar`, `point it out`], [`bring up`, `sacar un tema`, `bring up money`], [`come up with`, `idear`, `come up with a plan`], [`put off`, `posponer`, `put off the meeting`], [`turn out`, `resultar`, `turned out well`], [`give up`, `rendirse`, `don't give up`]] },
		context: [`We wanted to put off the meeting, but my boss pointed out that we had no time. Then Dan came up with an idea. I found out later that it turned out to be a good one. Nobody gave up.`, `Queríamos posponer la reunión, pero mi jefe hizo notar que no teníamos tiempo. Entonces a Dan se le ocurrió una idea. Más tarde me enteré de que resultó ser buena. Nadie se rindió.`],
		mistakes: [[`Don't put off it.`, `Don't put it off.`, `Con un pronombre, el objeto va en medio: put it off.`], [`She came up it with an idea.`, `She came up with an idea.`, `Come up with no se separa.`]],
		s: `I'll call the airline to ____ when the flight leaves. | find out | look for, give up, turn out | Llamaré a la aerolínea para averiguar cuándo sale el vuelo. | Averiguar un dato: find out.
She pointed ____ that the store was already closed. | out | up, off, on | Hizo notar que la tienda ya estaba cerrada. | Hacer notar: point out.
It's not polite to ____ money at a first dinner. | bring up | put off, find out, turn out | No es de buena educación sacar el tema del dinero en una primera cena. | Sacar un tema en la conversación: bring up.
Can anyone ____ a good name for our team? | come up with | give up, turn out, look after | ¿A alguien se le ocurre un buen nombre para nuestro equipo? | Idear algo: come up with.
I can't ____ paying this bill any longer. It's already late. | put off | find out, turn out, come up with | No puedo seguir posponiendo el pago de esta cuenta. Ya está atrasada. | Posponer algo: put off + -ing.
I was nervous about the interview, but it ____ well. | turned out | gave up, put off, pointed out | Estaba nervioso por la entrevista, pero salió bien. | Resultar: turn out.
I tried to learn the guitar, but I ____ after a month. | gave up | turned out, found out, put off | Intenté aprender guitarra, pero me rendí al mes. | Rendirse: give up.
My grandmother ____ five children on a farm in Iowa. | brought up | gave up, pointed out, came up with | Mi abuela crió a cinco hijos en una granja de Iowa. | Criar a los hijos: bring up.
What did you ____ about the new neighbors? | find out | look after, give up, put off | ¿Qué averiguaste sobre los nuevos vecinos? | Averiguar algo: find out.
Lena made a mistake in the report, so I ____ to her. | pointed it out | - | Lena cometió un error en el informe, así que se lo hice notar. | Con pronombre, el objeto va en medio: pointed it out, no «pointed out it». | tiles: pointed, it, out, up
I need to call the dentist, but I keep ____. My tooth hurts. | putting it off | - | Tengo que llamar al dentista, pero lo sigo posponiendo. Me duele una muela. | Con pronombre, va en medio: putting it off, no «putting off it». | tiles: putting, it, off, on, up
Don't give ____! You're almost there. | up | out, off, on | ¡No te rindas! Ya casi llegas. | Rendirse: give up.
She didn't want to talk about money, so I didn't ____. | bring it up | - | No quería hablar de dinero, así que no saqué el tema. | Sacar un tema: bring it up, con el pronombre en medio, no «bring up it». | tiles: bring, it, up, out, off
He needs to come up ____ an excuse. | with | for, to, on | Tiene que inventar una excusa. | Idear algo: come up with.
The music is too loud. Could you ____? | turn it down | - | La música está muy fuerte. ¿Puedes bajarla? | Con pronombre, va en medio: turn it down, no «turn down it». | tiles: turn, it, down, up
The guide ____ a rare bird in the tree. | pointed out | gave up, put off, came up with | El guía señaló un ave rara en el árbol. | Señalar algo para que lo vean: point out.
He never ____, even after ten failed tries. | gives up | puts off, turns out, finds out | Nunca se rinde, ni siquiera después de diez intentos fallidos. | Rendirse, con he: gives up.
Everybody ____ ideas for the party, and the best one was a picnic. | came up with | gave up, put off, pointed out | A todos se les ocurrieron ideas para la fiesta, y la mejor fue un picnic. | Idear algo: came up with.
The mechanic said I shouldn't put the repair ____ any longer. | off | out, up, in | El mecánico dijo que no debería posponer más la reparación. | Posponer algo: put the repair off.
Her plan to move to Canada ____ to be a great idea. | turned out | pointed out, gave up, found out | Su plan de mudarse a Canadá resultó ser una gran idea. | Resultar ser: turn out to be.`
	}),
	fill('en_b1_2_news', 'The news: headline, article, reporter, source, breaking news, fake', {
		match: `reporter
headline
article
source
breaking news
fake news
newspaper
witness
the mayor`,
		covers: ['enb12.news'],
		hook: `«Las noticias» es plural en español, pero en inglés the news es singular: the news is good. Y entre headline, article, source y reporter hay un vocabulario que usarás cada vez que leas una noticia.`,
		intro: `Este vocabulario sirve para leer, escuchar y comentar las noticias. Un reporter (o journalist) escribe o cuenta la noticia. Un article es el texto completo; el headline es su título, la frase grande de arriba. La source es de dónde sale la información: un testigo, un documento, un amigo. Breaking news son noticias que están pasando ahora; fake news, noticias inventadas. Un podcast es un programa de audio. Con los verbos: to report (contar o informar, dicho de un periódico, un canal o la policía) y to quote (citar las palabras exactas de alguien). Y una trampa: news es incontable, así que no tiene plural: the news is, a piece of news.`,
		recall: [`Ya sabes el reported speech: she said that…, he told me that…`, `Hoy: el vocabulario de las noticias y los verbos report y quote.`],
		tips: [
			rule(`Quién, qué y de dónde`, `Un reporter investiga y cuenta la noticia. Un article es el texto completo, y el headline es su título. La source es de dónde sale la información. Un newspaper está impreso en papel; un podcast se escucha. Un buen reporter confirma cada dato con dos sources.`, [[`The reporter talked to a witness.`, `La reportera habló con un testigo.`, `reporter`], [`The headline was so funny that I read the whole article.`, `El titular era tan gracioso que leí el artículo entero.`, `headline,article`]], [`El título grande de arriba se llama…`, `headline`, `source / podcast`, `El título de una noticia: headline.`], { visual: pairs(`inglés`, `español`, [[`a reporter`, `un reportero`], [`a headline`, `un titular`], [`an article`, `un artículo, una noticia completa`], [`a source`, `una fuente (de información)`]], `Cuatro palabras de cada noticia.`) }),
			rule(`To report y to quote`, `To report = informar o dar la noticia de algo: Police reported that two people were hurt. Con un periódico o un canal también: The newspaper reports that the factory will close. To quote = citar las palabras exactas de alguien: The reporter quoted the mayor: «We will fix the road by May.» Quote también es un sustantivo: una cita.`, [[`Police reported that a bridge was closed.`, `La policía informó de que un puente estaba cerrado.`, `reported that`], [`The newspaper quoted a witness.`, `El periódico citó a un testigo.`, `quoted`]], [`Citar las palabras exactas de alguien: to ____.`, `quote`, `report / source`, `Citar las palabras exactas: quote.`]),
			rule(`News: breaking y fake`, `Breaking news = última hora, algo que está pasando ahora mismo. Fake news = noticias falsas, inventadas para engañar. En inglés se dice fake, no «false news». News es incontable: the news is, a piece of news, no «a news» ni «the news are». El español «las noticias» (plural) es the news (singular).`, [[`The news is on at seven.`, `Las noticias son a las siete.`, `The news is`], [`That is a nice piece of news!`, `¡Qué buena noticia!`, `a nice piece of news`]], [`Las noticias son buenas: The news ____ good.`, `is`, `are / were`, `News es incontable: the news is.`], { trap: `El español dice «las noticias son» y «una noticia». En inglés the news is y a piece of news. Nunca «a news» ni «newses».`, visual: pairs(`español`, `inglés`, [[`las noticias son buenas`, `the news is good`], [`una noticia`, `a piece of news`], [`noticias de última hora`, `breaking news`], [`noticias falsas`, `fake news`]], `News es singular e incontable.`) }),
			rule(`Dónde se sigue la actualidad`, `Se lee la noticia en the newspaper o en un sitio web, se ve en la tele (watch the news) y se oye en un podcast o en la radio. Se dice watch the news, no «look the news». Y en el titular de un periódico se omiten artículos: «Mayor Opens New Bridge».`, [[`My grandparents watch the news every evening.`, `Mis abuelos ven las noticias todas las tardes.`, `watch the news`], [`Mayor Opens New Bridge`, `El alcalde inaugura un nuevo puente`, `Mayor Opens`]], [`Ver las noticias en la tele: ____ the news.`, `watch`, `look / see`, `Ver las noticias se dice watch the news.`])
		],
		remember: [`reporter, article, headline, source, podcast, newspaper. To report = informar; to quote = citar.`, `The news is (singular); a piece of news. Breaking news = última hora; fake news = noticias falsas.`],
		vocab: `a reporter = reportero
a headline = titular
an article = artículo
a source = fuente
breaking news = noticias de última hora
fake news = noticias falsas
a podcast = pódcast
a newspaper = periódico
to report = informar
to quote = citar
a witness = testigo
the mayor = alcalde`,
		table: { columns: [`palabra`, `significa`, `ejemplo`], rows: [[`headline`, `título de la noticia`, `a funny headline`], [`source`, `de dónde sale la información`, `check the source`], [`to report`, `informar`, `police reported that…`], [`to quote`, `citar`, `quoted the mayor`], [`the news`, `singular`, `the news is good`]] },
		context: [`I read the headline on my phone: «Fire Downtown». It was breaking news, so I turned on the TV. A reporter was talking to a witness. The news was serious, but nobody was hurt. Later, the newspaper quoted the fire chief.`, `Leí el titular en el celular: «Incendio en el centro». Eran noticias de última hora, así que prendí la tele. Una reportera hablaba con un testigo. La noticia era seria, pero nadie salió herido. Más tarde, el periódico citó al jefe de bomberos.`],
		mistakes: [[`The news are good today.`, `The news is good today.`, `News es incontable y singular: the news is.`], [`I heard a news about the school.`, `I heard a piece of news about the school.`, `News no lleva a: a piece of news.`]],
		s: `I only read the big ____ at the top, not the text below it. | headline | article, reporter, source | Solo leí el titular grande de arriba, no el texto de abajo. | El título grande de una noticia: headline.
She works as a ____ for a local TV station. She interviews people. | reporter | headline, source, article | Trabaja como reportera para un canal de televisión local. Entrevista a gente. | Quien cuenta la noticia: reporter.
Don't share that story! It's ____ news. Someone invented it. | fake | breaking, local, daily | ¡No compartas esa historia! Son noticias falsas. Alguien la inventó. | Noticias inventadas: fake news.
A good reporter always checks the ____ of a story. | source | headline, podcast, channel | Un buen reportero siempre comprueba la fuente de una noticia. | De dónde sale la información: source.
I listen to a ____ about history on my way to work. | podcast | headline, source, newspaper | Escucho un pódcast de historia camino al trabajo. | Un programa que se escucha: podcast.
The website ____ that the airport will reopen on Friday. | reports | quotes, sources, headlines | El sitio web informa de que el aeropuerto reabrirá el viernes. | Dar una noticia: report + that.
The article ____ a nurse: «We were all very tired.» | quoted | reported, sourced, headlined | El artículo citó a una enfermera: «Todos estábamos muy cansados». | Citar las palabras exactas: quote.
Did you read the ____ about the new library in the Sunday paper? | article | reporter, podcast, source | ¿Leíste el artículo sobre la nueva biblioteca en el periódico del domingo? | El texto completo de una noticia: article.
«Who is your ____ for that story?» – «A friend at city hall.» | source | headline, article, podcast | «¿Cuál es tu fuente para esa noticia?» – «Un amigo en la alcaldía». | De dónde viene la información: source.
Be careful online. Some stories are ____ and were written to fool you. | fake | breaking, daily, short | Ten cuidado en internet. Algunas historias son falsas y las escribieron para engañarte. | Noticias inventadas: fake.
The TV interrupted the show with ____ news: a fire downtown, happening right now. | breaking | fake, old, daily | La tele interrumpió el programa con noticias de última hora: un incendio en el centro, que está pasando ahora mismo. | Algo que pasa ahora: breaking news.
She wants to ____ the president's speech word for word. | quote | source, headline, podcast | Quiere citar textualmente el discurso del presidente. | Citar las palabras exactas: quote.
The fire department ____ that nobody was hurt in the fire. | reported | quoted, headlined, sourced | Los bomberos informaron de que nadie resultó herido en el incendio. | Dar una noticia: reported + that.
I read the news every morning in the ____. It's printed on paper. | newspaper | podcast, headline, source | Leo las noticias todas las mañanas en el periódico. Está impreso en papel. | Impreso en papel: newspaper.
When you ____ someone, you repeat their exact words. | quote | report, edit, break | Cuando citas a alguien, repites sus palabras exactas. | Repetir las palabras exactas: quote.
The reporter asked the mayor three questions and wrote a long ____ about the answers. | article | podcast, source, headline | La reportera hizo tres preguntas al alcalde y escribió un largo artículo sobre las respuestas. | Un texto largo: article.
The news ____ not good today. We should call home. | is | are, were, be | Las noticias no son buenas hoy. Deberíamos llamar a casa. | News es incontable y singular: the news is.
I heard a piece of ____ about the school. They are closing it. | news | a news, newses, newspaper | Oí una noticia sobre la escuela. La van a cerrar. | News es incontable: a piece of news.
I ____ the news on TV every night at six. | watch | look at, listen, read | Veo las noticias en la tele todas las noches a las seis. | Ver las noticias en la tele: watch the news.
Local TV ____ the accident live from the scene. | reported | quoted, headlined, sourced | La televisión local informó del accidente en directo desde el lugar. | Dar una noticia: reported.
The company published a ____ about last year's sales. It was forty pages long. | report | headline, quote, podcast | La empresa publicó un informe sobre las ventas del año pasado. Tenía cuarenta páginas. | Un documento largo: report.`
	}),
	listen('en_b1_2_listen_bulletin', 'The eight o\'clock news', {
		covers: ['enb12.news', 'enb12.passive-tenses', 'enb12.purpose-result'],
		hook: `Tres noticias breves de la radio local: un puente cerrado, una perra que vuelve a casa y una final de fútbol. En las noticias casi todo va en pasiva.`,
		intro: `Un boletín de noticias de una radio local: dos locutores se turnan para leer tres noticias y el tiempo. Escucha una vez para saber de qué trata cada una, y otra para captar los datos: días, horas, nombres, calles y números. Oirás la pasiva en varios tiempos (will be closed, is being checked, was seen, was played), el reported speech (the mayor said that…, the coach said that…) y vocabulario de noticias (top story, breaking, report). En una noticia lo importante es qué pasó, no quién lo hizo, y por eso la pasiva es tan frecuente.`,
		tips: [
			rule(`La pasiva en las noticias`, `En una noticia se usa la pasiva cuando importa lo que pasó, no quién lo hizo: The bridge will be closed (futuro), Drivers are being asked… (presente continuo), Bella was seen (pasado), The final was played last night. Escucha la forma de be y el participio para saber cuándo.`, [[`The old bridge will be closed on Monday.`, `El puente viejo se cerrará el lunes.`, `will be closed`], [`Bella was seen near the train station.`, `Bella fue vista cerca de la estación de tren.`, `was seen`]], [`«Will be closed» habla del…`, `futuro`, `pasado / presente`, `Will be + participio = pasiva en futuro.`], { visual: pairs(`oyes…`, `significa…`, [[`will be closed`, `se cerrará (futuro)`], [`are being asked`, `se les pide ahora (presente continuo)`], [`was seen`, `fue vista (pasado)`], [`is expected`, `se espera (presente)`]], `Cuatro tiempos de la pasiva en el boletín.`) }),
			rule(`Lo que dijo alguien`, `Un boletín también cuenta lo que dijeron otros: The mayor said that the work would take three weeks. El verbo retrocede un paso (will → would, has worked → had worked). Cuando oigas said that, apunta quién habló y qué dijo.`, [[`The mayor said that the work would take three weeks.`, `El alcalde dijo que las obras durarían tres semanas.`, `said that,would take`], [`The coach said that the players had worked hard.`, `El entrenador dijo que los jugadores habían trabajado duro.`, `had worked`]], [`«Would take» cuenta algo que el alcalde…`, `dijo sobre el futuro`, `ya hizo / va a hacer solo`, `Would es el retroceso de will en el reported speech.`]),
			rule(`Días, horas y datos`, `Un boletín da datos que debes apuntar: on Monday (el día), for three weeks (cuánto tiempo), at eight (la hora), after five days (después de cuánto tiempo), two to one (marcador: dos a uno). Escucha la preposición: on con los días, for con la duración, after con el momento.`, [[`The final was played last night, and the home team won two to one.`, `La final se jugó anoche y el equipo local ganó dos a uno.`, `two to one`], [`A parade will be held on Saturday.`, `Se hará un desfile el sábado.`, `on Saturday`]], [`Un marcador «two to one» significa…`, `dos goles contra uno`, `dos horas y una / el segundo uno`, `Two to one = 2–1.`])
		],
		vocab: `a bulletin = boletín
the top story = la noticia principal
a mail carrier = cartero
a vet = veterinario
a coach = entrenador
a final = final
a parade = desfile
a victory = victoria
the home team = el equipo local
repairs = reparaciones
a Labrador = labrador
an umbrella = paraguas`,
		remember: [`En las noticias la pasiva es frecuente: will be closed, was seen, is expected.`, `Said that + retroceso: would, had worked. Apunta día, hora y marcador.`],
		exam: EXAM_LISTEN,
		speakers: { Carol: 'female', Jim: 'male' },
		passageTitle: 'The eight o\'clock news',
		text: `Carol: Good morning, and welcome to the eight o'clock news. I'm Carol Hayes.
Jim: And I'm Jim Ortiz. Our top story: the old bridge on River Road will be closed for repairs starting Monday. The mayor said that the work would take three weeks. Drivers are being asked to use Mill Street instead. That road is longer, so please leave about ten minutes earlier.
Carol: Our second story is a happy one. A lost dog has been found after five days. Bella, a brown Labrador, was seen by a mail carrier near the train station on Tuesday. Her owner told us that she had looked everywhere. "I couldn't believe it," she said. Neighbors had put up posters all over town, and a pet store had offered a free bag of dog food as a reward. Bella is being checked by a vet, and she will be taken home tonight.
Jim: Great news. Now, sports. The high school soccer final was played last night, and the home team won two to one. The coach said that the players had worked hard all season. A victory parade will be held on Saturday.
Carol: And finally, the weather. It will be cloudy this morning, and rain is expected after lunch. The high will be around sixty degrees.
Jim: So don't forget your umbrella.
Carol: That's all for now. More news at nine.`,
		tr: `Carol: Buenos días y bienvenidos al noticiero de las ocho. Soy Carol Hayes.
Jim: Y yo soy Jim Ortiz. Nuestra noticia principal: el puente viejo de River Road se cerrará por reparaciones a partir del lunes. El alcalde dijo que las obras durarían tres semanas. Se pide a los conductores que usen Mill Street. Esa calle es más larga, así que salgan unos diez minutos antes.
Carol: Nuestra segunda noticia es feliz. Una perra perdida ha sido encontrada después de cinco días. Bella, una labradora marrón, fue vista por un cartero cerca de la estación de tren el martes. Su dueña nos dijo que había buscado por todas partes. «No podía creerlo», dijo. Los vecinos habían puesto carteles por todo el pueblo, y una tienda de mascotas había ofrecido una bolsa gratis de comida para perros como recompensa. Un veterinario está revisando a Bella y esta noche la llevarán a casa.
Jim: Qué buena noticia. Ahora, deportes. La final de fútbol de la escuela secundaria se jugó anoche y el equipo local ganó dos a uno. El entrenador dijo que los jugadores habían trabajado duro toda la temporada. El sábado habrá un desfile de la victoria.
Carol: Y por último, el tiempo. Estará nublado esta mañana y se espera lluvia después del almuerzo. La máxima será de unos sesenta grados Fahrenheit.
Jim: Así que no olviden el paraguas.
Carol: Eso es todo por ahora. Más noticias a las nueve.`,
		q: `What time is the news? | *at eight | at nine | at seven || «…welcome to the eight o'clock news.» || ¿A qué hora son las noticias?
Which bridge will be closed? | the bridge on Mill Street | *the old bridge on River Road | the bridge near the station || «…the old bridge on River Road will be closed for repairs…» || ¿Qué puente se cerrará?
When does the closing start? | on Tuesday | *on Monday | tonight || «…will be closed for repairs starting Monday.» || ¿Cuándo empieza el cierre?
How long will the work take, according to the mayor? | *three weeks | three days | three months || «The mayor said that the work would take three weeks.» || Según el alcalde, ¿cuánto durarán las obras?
Which street should drivers use? | River Road | Main Street | *Mill Street || «Drivers are being asked to use Mill Street instead.» || ¿Qué calle deben usar los conductores?
How long was Bella missing? | two days | *five days | five weeks || «A lost dog has been found after five days.» || ¿Cuánto tiempo estuvo perdida Bella?
Who saw Bella? | *a mail carrier | a vet | the owner || «Bella… was seen by a mail carrier…» || ¿Quién vio a Bella?
Where was Bella seen? | at the vet | at home | *near the train station || «…was seen by a mail carrier near the train station on Tuesday.» || ¿Dónde fue vista Bella?
What does the owner mean by «I couldn't believe it»? | She was angry. | *She was very surprised. | She was bored. || Contó que había buscado por todas partes; no esperaba encontrarla. || ¿Qué quiere decir la dueña con «I couldn't believe it»?
Why is Bella with a vet? | *to be checked | to be sold | to be washed || «Bella is being checked by a vet…» || ¿Por qué está Bella con un veterinario?
Who won the soccer final? | the visiting team | nobody | *the home team || «…the home team won two to one.» || ¿Quién ganó la final de fútbol?
What did the coach say? | The final was easy. | *The players had worked hard all season. | He would leave the team. || «The coach said that the players had worked hard all season.» || ¿Qué dijo el entrenador?
When will the victory parade be? | *on Saturday | on Friday | tonight || «A victory parade will be held on Saturday.» || ¿Cuándo será el desfile de la victoria?
What kind of weather is expected after lunch? | sun | snow | *rain || «…rain is expected after lunch.» || ¿Qué tiempo se espera después del almuerzo?
Why does Jim say «Don't forget your umbrella»? | It will be cold. | *Rain is expected later. | It is raining now. || Carol dijo que se espera lluvia después del almuerzo. || ¿Por qué dice Jim «Don't forget your umbrella»?`
	}),
	hunt('en_b1_2_hunt_garage', 'El garaje', 'quest_b1_2_suchbild_garage', spots(`a workbench = banco de trabajo
a garage door = puerta del garaje
a pegboard = tablero perforado para colgar herramientas
a shelf unit = estantería
a ladder = escalera de mano
a lawn mower = cortadora de césped
a bicycle = bicicleta
a wheelbarrow = carretilla
a toolbox = caja de herramientas
a window = ventana
a cobweb = telaraña
a fluorescent light = tubo fluorescente @ fluorescent tube
a hammer = martillo
a saw = serrucho
some pliers = alicates
a screwdriver = destornillador
a vise = tornillo de banco @ vice
a roll of tape = rollo de cinta adhesiva @ tape
a power drill = taladro eléctrico
a flashlight = linterna @ torch
a rope = cuerda
a padlock = candado
a bucket = balde, cubeta
a fire extinguisher = extintor
a bike pump = bomba de aire para bicicleta
a tire = llanta, neumático @ tyre
a skateboard = patineta
a broom = escoba
a garden hose = manguera de jardín
an extension cord = extensión eléctrica @ extension cable
a dustpan = recogedor
a gas can = bidón de gasolina @ jerry can`), {
		covers: ['enb12.vocabulary', 'enb12.purpose-result'],
		hook: `Un garaje con más de treinta cosas: del martillo al extintor. Tócalas todas y aprende cómo las llama un estadounidense.`,
		intro: `Un juego de buscar en un garaje lleno de herramientas, bicicletas y cosas del jardín. La tarjeta dice «Find a hammer.» y tú tocas el martillo en el dibujo. En la siguiente ronda se esconde el artículo y eliges a, an o some. Algunas palabras son distintas en inglés americano y británico: aquí se dice flashlight, tire, vise y gas can. Después puedes explicar para qué sirve cada cosa con to y for + -ing: You use a ladder to reach the top shelf; a saw is for cutting wood. Tocar la pared vacía no cuesta nada.`,
		tips: [
			rule(`a, an o some`, `Se elige por el sonido: an extension cord, an oil can (vocal); a ladder, a hammer (consonante). Las herramientas de dos partes van en plural y con some: some pliers, some scissors. Para contarlas: a pair of pliers.`, [[`an extension cord, a ladder`, `una extensión eléctrica, una escalera`, `an extension cord,a ladder`], [`some pliers`, `unos alicates`, `some pliers`]], [`____ extension cord`, `an`, `a / some`, `Extension empieza con sonido de vocal: an extension cord.`]),
			rule(`Palabras americanas del garaje`, `Americano: flashlight (británico: torch), tire (británico: tyre), vise (británico: vice), gas can (británico: jerry can), cord en vez de cable. Dos nombres juntos: el primero en singular: a power drill, a lawn mower, a bike pump.`, [[`a flashlight, a tire`, `una linterna, una llanta`, `flashlight,tire`], [`a lawn mower`, `una cortadora de césped`, `lawn mower`]], [`Una linterna, en inglés americano, es una…`, `flashlight`, `torch / lantern`, `En Estados Unidos: flashlight; torch es británico.`]),
			rule(`Para qué sirve: to y for + -ing`, `Para decir para qué usas algo: You use a ladder to reach the top shelf (to + verbo base). Para decir para qué sirve una cosa: A saw is for cutting wood (for + -ing). Después de for va -ing, nunca el verbo base: «for cut».`, [[`You use a ladder to reach the top shelf.`, `Se usa una escalera para alcanzar el estante de arriba.`, `to reach`], [`A saw is for cutting wood.`, `Un serrucho sirve para cortar madera.`, `for cutting`]], [`Un destornillador sirve para apretar tornillos: A screwdriver is for ____ screws.`, `tightening`, `tighten / to tighten`, `Después de for va -ing: for tightening.`], { visual: pairs(`quieres decir`, `inglés`, [[`uso una escalera para alcanzar…`, `I use a ladder to reach…`], [`un serrucho sirve para cortar`, `a saw is for cutting`], [`miro el mapa para no perderme`, `I check the map so as not to get lost`], [`una cuerda para atar`, `a rope for tying`]], `To con un verbo; for con -ing.`) })
		],
		remember: [`a + consonante, an + vocal; some pliers (dos partes).`, `Americano: flashlight, tire, vise, gas can. Para qué sirve: to + verbo, for + -ing.`]
	}),
	hunt('en_b1_2_hunt_park', 'El parque', 'quest_b1_2_suchbild_park', spots(`a tree = árbol
a hedge = seto
a pond = estanque
a flower bed = parterre de flores
a bandstand = quiosco de música
a fence = valla
a street lamp = farola
a slide = tobogán
a swing = columpio
a ping-pong table = mesa de ping-pong
a sandbox = arenero, cajón de arena @ sandpit
a merry-go-round = carrusel @ roundabout
a seesaw = sube y baja, balancín
a trampoline = cama elástica
a trash can = bote de basura @ litter bin
a tricycle = triciclo
a ball = pelota
a bench = banca, banco
some ice cream = helado @ ice cream
a stroller = carriola, cochecito de bebé @ pram
a picnic blanket = manta de picnic
a squirrel = ardilla
a fountain = fuente
a swan = cisne
a duck = pato
a rowboat = bote de remos @ rowing boat
an oar = remo
a footbridge = puente peatonal
a kite = cometa, papalote
a bird's nest = nido de pájaro
a birdhouse = casita para pájaros @ bird box
some sunshine = sol, luz del sol @ sun`), {
		covers: ['enb12.vocabulary', 'enb12.articles'],
		hook: `Un parque con más de treinta cosas: del columpio a las ardillas. Tócalas todas y aprende cómo las llama un estadounidense.`,
		intro: `Un juego de buscar en un parque un día de sol: el estanque con patos y cisnes, el parque infantil, los bancos y los que hacen un picnic. La tarjeta dice «Find a swing.» y tú tocas el columpio en el dibujo. En la siguiente ronda se esconde el artículo y eliges a, an o some. Algunas palabras son distintas en inglés americano y británico: sandbox, merry-go-round, stroller, trash can, birdhouse. Después puedes hablar del parque: We go to the park on Sundays. Tocar la pared vacía no cuesta nada.`,
		tips: [
			rule(`a, an o some`, `Se elige por el sonido: an oar, a swan (vocal / consonante). Con lo que no se cuenta se usa some: some ice cream, some sunshine. Para contar el helado: an ice cream cone, o two scoops of ice cream.`, [[`an oar, a swan`, `un remo, un cisne`, `an oar,a swan`], [`some ice cream`, `helado`, `some ice cream`]], [`____ oar`, `an`, `a / some`, `Oar empieza con sonido de vocal: an oar.`]),
			rule(`Palabras americanas del parque`, `Americano: sandbox (británico: sandpit), merry-go-round (británico: roundabout), stroller (británico: pram), trash can (británico: litter bin), birdhouse (británico: bird box), rowboat (británico: rowing boat). Dos nombres juntos: el primero va en singular: a flower bed, a street lamp, a picnic blanket.`, [[`a sandbox, a stroller`, `un arenero, una carriola`, `sandbox,stroller`], [`a picnic blanket`, `una manta de picnic`, `picnic blanket`]], [`En inglés americano, una carriola es una…`, `stroller`, `pram / roundabout`, `En Estados Unidos: stroller; pram es británico.`]),
			rule(`El parque y los artículos`, `Un lugar que todos conocen lleva the: We go to the park on Sundays; the pond, the fountain. Los patos concretos del estanque llevan the (feed the ducks); los patos en general, no: Ducks like water.`, [[`We go to the park on Sundays.`, `Vamos al parque los domingos.`, `the park`], [`Ducks like water, but swans are bigger.`, `A los patos les gusta el agua, pero los cisnes son más grandes.`, `Ducks like`]], [`El parque de siempre: We go to ____ on Sundays. (park)`, `the park`, `a park / park`, `Un lugar que todos conocen lleva the: the park.`], { visual: pairs(`con the`, `sin the`, [[`the park`, `Lake Michigan`], [`the pond`, `Mount Hood`], [`the ducks on the pond`, `ducks (en general)`], [`the sunshine today`, `music (en general)`]], `Lo concreto lleva the; lo general, no.`) })
		],
		remember: [`a + consonante, an + vocal; some ice cream, some sunshine.`, `Americano: sandbox, merry-go-round, stroller, trash can, birdhouse. The park, pero ducks en general.`]
	}),
	fill('en_b1_2_environment', 'The environment: recycle, waste, reusable, renewable, endangered', {
		match: `to recycle
waste
reusable
renewable energy
carbon footprint
endangered
pollution
wind turbine
solar panel`,
		covers: ['enb12.environment', 'enb12.word-formation'],
		hook: `«Contaminación», «residuos», «reciclar»: el vocabulario del medio ambiente se parece al español, pero waste, footprint y endangered tienen su truco.`,
		intro: `El medio ambiente (the environment) es un tema de todos los días en las noticias y en una conversación. Recycle es reciclar, y reusable, que se puede usar otra vez: una bolsa reusable. Waste son los residuos, y también es un verbo: no desperdiciar agua. Plastic, pollution (contaminación) y polluted (contaminado) se parecen al español. Renewable energy es la energía renovable (solar, eólica) y la carbon footprint, la huella de carbono. Endangered species son las especies en peligro de extinción. Muchas de estas palabras vienen de las familias de palabras del nivel: pollute → pollution, use → reusable, danger → endangered.`,
		recall: [`Ya sabes -tion y -able: pollution, reusable.`, `Hoy: recycle, waste, plastic, renewable energy, carbon footprint, endangered, pollution.`],
		tips: [
			rule(`Reciclar y no desperdiciar`, `Recycle = reciclar: We recycle paper, glass and cans. Reusable = que se puede usar de nuevo: a reusable bag. Waste es un sustantivo incontable (food waste, plastic waste) y un verbo (Don't waste water). En Estados Unidos la basura es trash o garbage (en inglés británico: rubbish).`, [[`We recycle paper, glass and cans.`, `Reciclamos papel, vidrio y latas.`, `recycle`], [`Don't waste water. Turn off the faucet.`, `No desperdicies agua. Cierra la llave.`, `waste water`]], [`Una bolsa que puedes usar muchas veces es…`, `reusable`, `renewable / endangered`, `Reusable = que se puede usar otra vez.`], { trap: `El español dice «bolsa reutilizable» y «energía renovable». En inglés es reusable bag y renewable energy: no se pueden cambiar.`, visual: pairs(`inglés`, `español`, [[`to recycle`, `reciclar`], [`a reusable bag`, `una bolsa reutilizable`], [`waste`, `residuos; desperdiciar`], [`plastic`, `plástico`]], `Cuatro palabras de cada día.`) }),
			rule(`Energía y huella de carbono`, `Renewable energy = energía renovable (solar, eólica): nunca se acaba. Save energy = ahorrar energía. Carbon footprint = huella de carbono, lo que contamina cada persona con su vida (volar, manejar). Energy es incontable: no se dice «energies».`, [[`Solar and wind power are renewable energy.`, `La energía solar y la eólica son energía renovable.`, `renewable energy`], [`Flying a lot gives you a big carbon footprint.`, `Volar mucho te da una gran huella de carbono.`, `carbon footprint`]], [`Energía que nunca se acaba:`, `renewable energy`, `reusable energy / endangered energy`, `Renewable = renovable, como el sol y el viento.`], { visual: pairs(`se acaba`, `no se acaba`, [[`coal`, `solar power`], [`oil`, `wind power`], [`gas`, `water power`], [`un recurso limitado`, `renewable energy`]], `Energía que se gasta y energía renovable.`) }),
			rule(`Contaminación y especies en peligro`, `Pollution = contaminación (sustantivo incontable): air pollution. Polluted = contaminado: a polluted river. El verbo es pollute. Endangered species = especies en peligro de extinción: the tiger, the blue whale. Danger = peligro; en- hace el verbo.`, [[`The river is so polluted that fish can't live in it.`, `El río está tan contaminado que los peces no pueden vivir en él.`, `polluted`], [`Tigers are an endangered species.`, `Los tigres son una especie en peligro de extinción.`, `endangered species`]], [`Un río con mucha contaminación es un río…`, `polluted`, `renewable / reusable`, `Polluted = contaminado.`], { visual: { kind: `bracket`, columns: [`verbo o base`, `palabra nueva`], hot: [1], caption: `La familia de palabras.`, rows: [{ cells: [`pollute`, `pollution, polluted`], en: `contaminar, contaminación, contaminado` }, { cells: [`use`, `reusable, useful`], en: `usar, reutilizable, útil` }, { cells: [`danger`, `endangered, dangerous`], en: `peligro, en peligro, peligroso` }, { cells: [`recycle`, `recycling, recycled`], en: `reciclar, reciclaje, reciclado` }] } }),
			rule(`Para qué: to, in order to, because`, `Para hablar de por qué cuidamos el medio ambiente usa lo que ya sabes: finalidad con to / in order to (She walks to work to save gas), causa con because (He rides his bike because it is cheaper) y resultado con as a result. Después de instead of va -ing: instead of buying bottles.`, [[`She walks to work to save gas.`, `Va caminando al trabajo para ahorrar gasolina.`, `to save gas`], [`Instead of throwing away the box, we reused it.`, `En vez de tirar la caja, la reutilizamos.`, `Instead of throwing`]], [`En vez de tirar: Instead of ____ away the box…`, `throwing`, `throw / to throw`, `Después de la preposición of va -ing: throwing.`])
		],
		remember: [`Recycle = reciclar; reusable = que se puede usar otra vez; waste = residuos / desperdiciar.`, `Renewable energy, carbon footprint, endangered species, pollution / polluted. Energy y pollution son incontables.`],
		vocab: `to recycle = reciclar
waste = residuos, desperdicio
plastic = plástico
reusable = reutilizable
renewable energy = energía renovable
a carbon footprint = huella de carbono
endangered = en peligro de extinción
pollution = contaminación
a whale = ballena
a tiger = tigre
a wind turbine = aerogenerador
a solar panel = panel solar`,
		table: { columns: [`palabra`, `significa`, `ejemplo`], rows: [[`recycle`, `reciclar`, `recycle cans`], [`waste`, `residuos; desperdiciar`, `food waste / waste water`], [`reusable`, `que se usa otra vez`, `a reusable bag`], [`renewable energy`, `energía renovable`, `solar and wind power`], [`pollution / polluted`, `contaminación / contaminado`, `air pollution`], [`endangered`, `en peligro`, `an endangered species`]] },
		context: [`I try to reduce my carbon footprint. I take a reusable bag to the store and recycle paper, glass and cans. Instead of driving, I bike to work. Cities need renewable energy and less pollution. Many animals are endangered, so we should protect their forests.`, `Intento reducir mi huella de carbono. Llevo una bolsa reutilizable a la tienda y reciclo papel, vidrio y latas. En vez de manejar, voy al trabajo en bici. Las ciudades necesitan energía renovable y menos contaminación. Muchos animales están en peligro de extinción, así que debemos proteger sus bosques.`],
		mistakes: [[`We use a lot of energies.`, `We use a lot of energy.`, `Energy es incontable: no lleva plural.`], [`Instead of to drive, I bike.`, `Instead of driving, I bike.`, `Después de instead of va -ing.`]],
		s: `Please ____ your bottles and cans. Don't throw them in the trash. | recycle | waste, pollute, ruin | Recicla tus botellas y latas, por favor. No las tires a la basura. | Volver a usar el material de las botellas: recycle.
Americans throw away a lot of food. Reducing food ____ would help. | waste | recycle, plastic, pollution | En Estados Unidos se tira mucha comida. Reducir el desperdicio de comida ayudaría. | Waste = residuos, desperdicio: food waste.
I bring ____ bags to the supermarket, so I don't need plastic ones. | reusable | endangered, renewable, polluted | Llevo bolsas reutilizables al supermercado, así que no necesito las de plástico. | Bolsas que se usan otra vez: reusable.
Many sea animals die because they eat ____. | plastic | pollution, footprint, energy | Muchos animales marinos mueren porque comen plástico. | Se come un material sólido: plastic.
Sunlight is a ____ source of energy: there will always be more tomorrow. | renewable | endangered, reusable, polluted | La luz del sol es una fuente de energía renovable: mañana habrá más. | Energía que nunca se acaba: renewable.
Eating less meat and driving less can shrink your carbon ____. | footprint | step, track, shoe | Comer menos carne y manejar menos puede reducir tu huella de carbono. | La expresión fija es carbon footprint.
Blue whales are ____ animals. There are far fewer than there used to be. | endangered | extinct, reusable, renewable | Las ballenas azules son animales en peligro de extinción. Hay muchas menos que antes. | Quedan pocas, pero todavía hay: endangered.
____ from cars makes the air dirty in big cities. | Pollution | Recycling, Energy, Plastic | La contaminación de los carros ensucia el aire en las grandes ciudades. | Lo que ensucia el aire: pollution.
The air in the city was so ____ that we could hardly breathe. | polluted | endangered, reusable, renewable | El aire de la ciudad estaba tan contaminado que casi no podíamos respirar. | Aire sucio por la contaminación: polluted.
Turn off the lights when you leave. It saves ____ and money. | energy | waste, plastic, pollution | Apaga las luces cuando salgas. Ahorra energía y dinero. | Save energy = ahorrar energía.
Don't ____ food. Put the leftovers in the fridge. | waste | recycle, pollute, produce | No desperdicies comida. Guarda las sobras en el refrigerador. | Waste como verbo = desperdiciar.
Glass, paper and cans can be ____ and made into new things. | recycled | recycling, recycle, to recycle | El vidrio, el papel y las latas se pueden reciclar y convertir en cosas nuevas. | Pasiva con can be + participio: recycled.
Tigers are ____ because people cut down their forests. | endangered | reusable, polluted, renewable | Los tigres están en peligro de extinción porque se talan sus bosques. | Una especie que puede desaparecer: endangered.
Instead of ____ plastic bottles, I use a reusable one. | buying | buy, to buy, bought | En vez de comprar botellas de plástico, uso una reutilizable. | Después de instead of va -ing: buying.
We should use public transportation ____ our carbon footprint. | to reduce / in order to reduce | for reduce, reducing, so reduce | Deberíamos usar el transporte público para reducir nuestra huella de carbono. | Para decir con qué fin: to o in order to + verbo base.
Don't throw that jar away! It's ____: you can use it again. | reusable | endangered, polluted, renewable | ¡No tires ese frasco! Es reutilizable: lo puedes usar otra vez. | Que se puede usar otra vez: reusable.
We turn off the heat at night ____ save energy. | to / in order to | for, so, that | Apagamos la calefacción de noche para ahorrar energía. | Finalidad con el mismo sujeto: to o in order to + verbo base.
She rides her bike to work ____ she wants to reduce pollution. | because | so that, although, therefore | Va al trabajo en bici porque quiere reducir la contaminación. | Una causa unida a la frase: because.
Plastic bags take a very long time to break down. ____, many cities have banned them. | Therefore / As a result | In order to, Although, Despite | Las bolsas de plástico tardan muchísimo en degradarse. Por eso, muchas ciudades las han prohibido. | Una consecuencia, en frase nueva y con coma: therefore o as a result.
____ the city recycles more than before, it still produces a lot of waste. | Although / Even though | Despite, In spite of, However | Aunque la ciudad recicla más que antes, todavía produce mucha basura. | Después hay sujeto y verbo (the city recycles): although o even though.`
	}),
	read('en_b1_2_read_bottle_bill', 'The bottle bill: ten cents to clean a state', {
		covers: ['enb12.environment', 'enb12.contrast', 'enb12.passive-tenses'],
		hook: `Pagas diez centavos por una lata, y te los devuelven si la regresas vacía. Una idea tan simple limpió las carreteras de un estado, y otros estados la copiaron.`,
		intro: `En Estados Unidos hay estados donde pagas un depósito extra por cada botella o lata de bebida, y te lo devuelven cuando la entregas vacía. Todo empezó en Oregón, en 1971. Este texto cuenta cómo nació esa ley, quién se opuso y qué pasó después. Léelo una vez para entender la historia y otra para contestar. Fíjate en la pasiva (was passed), en las palabras de contraste (but, even though, although) y en el vocabulario del medio ambiente (litter, waste, recycle). Algunas preguntas piden entender lo que el texto sugiere sin decirlo.`,
		tips: [
			rule(`Cómo funciona un depósito`, `Un deposit es dinero que pagas de más al comprar y recuperas al devolver el envase: you pay it when you buy a drink, and you get it back when you return the empty bottle or can. Por eso la gente no tira los envases. To return = devolver; a refund = reembolso.`, [[`You pay a deposit when you buy a drink.`, `Pagas un depósito cuando compras una bebida.`, `pay a deposit`], [`You get the money back when you return the empty can.`, `Recuperas el dinero cuando devuelves la lata vacía.`, `return the empty can`]], [`Un depósito es dinero que…`, `se devuelve al regresar el envase`, `se gasta en tiendas / se paga a la ciudad`, `Se paga y se recupera al devolver el envase.`], { visual: { kind: `moves`, caption: `El camino de una lata con depósito.`, moves: [{ label: `Compras`, de: [`pagas la bebida y un depósito`] }, { label: `Bebes`, de: [`la lata queda vacía`] }, { label: `Devuelves`, de: [`la llevas a una tienda o una máquina`] }, { label: `Recuperas`, de: [`te devuelven el depósito`] }] } }),
			rule(`La pasiva y el contraste en el texto`, `El texto cuenta cómo nació una ley, y por eso usa la pasiva (The law was passed in 1971) y palabras de contraste: but, although, even though (aunque). Detrás de a pesar de, busca lo que sí pasó. Cuando veas but, el texto pasa de la objeción a lo que ocurrió de verdad.`, [[`The law was passed in 1971.`, `La ley se aprobó en 1971.`, `was passed`], [`Even though ten cents does not sound like much, it adds up.`, `Aunque diez centavos no parecen mucho, suman.`, `Even though`]], [`«Many companies opposed the idea. But it worked.» El «but» muestra…`, `un contraste`, `una causa / una razón`, `But contrasta la oposición con el resultado.`]),
			rule(`Leer entre líneas`, `Hay datos que el texto no dice directamente. Si dice que otros estados copiaron la ley, puedes deducir que funcionó. Si dice que algunas empresas se opusieron pero hoy diez estados la tienen, la oposición no ganó. Pregúntate qué es lo más lógico según los datos.`, [[`Soon other states copied Oregon.`, `Pronto otros estados copiaron a Oregón.`, `copied Oregon`], [`Some people still say it's a hassle.`, `Algunos todavía dicen que es una molestia.`, `a hassle`]], [`Si otros estados copiaron la ley, probablemente…`, `la ley funcionó`, `la ley fracasó / nadie la conocía`, `Nadie copia algo que fracasa.`])
		],
		vocab: `a bottle bill = ley de envases con depósito
a deposit = depósito
a container = envase
litter = basura en la calle
a mess = desorden
a hassle = molestia
to return = devolver
a machine = máquina
to oppose = oponerse
to add up = sumar
the governor = el gobernador
a habit = hábito`,
		remember: [`Un depósito se paga al comprar y se recupera al devolver el envase.`, `But, although y even though marcan el contraste. La pasiva (was passed) cuenta lo que pasó.`],
		exam: EXAM_READ,
		passageTitle: 'The bottle bill',
		text: `In the 1960s, American roads, parks and beaches were covered with empty bottles and cans. People in Oregon were tired of the mess, and in 1971 the state tried a simple idea: put a deposit on every drink container.

The law, called the Bottle Bill, was passed that year, and Oregon became the first state in the country to have one. It works like this. When you buy a soda, you pay a few extra cents. You get that money back when you return the empty bottle or can to a store or to a machine. Before this, many people simply threw their cans out of the car window or left them on the beach. Now an empty can was worth money.

Many companies opposed the law. They said it would cost too much, and that it would be a hassle for shoppers. But it worked. Litter along the roads dropped, and more bottles and cans were recycled. Soon other states copied Oregon: Vermont passed a similar law in 1972, and about ten states have one today.

Even though the deposit in Oregon is only ten cents today, it adds up: a bag of fifty cans is worth five dollars. Some people still say that returning cans is a hassle. Supporters answer that a small change in price can change a big habit.`,
		tr: `En la década de 1960, las carreteras, los parques y las playas de Estados Unidos estaban cubiertos de botellas y latas vacías. En Oregón la gente estaba harta del desorden, y en 1971 el estado probó una idea simple: poner un depósito a cada envase de bebida.

La ley, llamada Bottle Bill, se aprobó ese año, y Oregón fue el primer estado del país en tener una. Funciona así. Cuando compras un refresco, pagas unos centavos de más. Recuperas ese dinero cuando devuelves la botella o la lata vacía a una tienda o a una máquina. Antes, mucha gente simplemente tiraba las latas por la ventanilla del carro o las dejaba en la playa. Ahora una lata vacía valía dinero.

Muchas empresas se opusieron a la ley. Decían que costaría demasiado y que sería una molestia para los compradores. Pero funcionó. La basura a lo largo de las carreteras disminuyó y se reciclaron más botellas y latas. Pronto otros estados copiaron a Oregón: Vermont aprobó una ley parecida en 1972 y hoy unos diez estados tienen una.

Aunque hoy el depósito en Oregón es de solo diez centavos, suma: una bolsa de cincuenta latas vale cinco dólares. Algunos todavía dicen que devolver latas es una molestia. Los partidarios responden que un pequeño cambio de precio puede cambiar un gran hábito.`,
		q: `What covered American roads and beaches in the 1960s? | *empty bottles and cans | old cars | snow || «…were covered with empty bottles and cans.» || ¿Qué cubría las carreteras y playas de Estados Unidos en los años 60?
What idea did Oregon try in 1971? | to ban all drinks in plastic bottles | to close the beaches in summer | *to put a deposit on every drink container || «…put a deposit on every drink container.» || ¿Qué idea probó Oregón en 1971?
What was Oregon the first state to do? | to ban cars from the beach | to build a recycling plant | *to pass a bottle bill || «Oregon became the first state in the country to have one.» || ¿Qué fue Oregón el primer estado en hacer?
When do you get your deposit back? | *when you return the empty can | when you open the can | when you drink it || «You get that money back when you return the empty bottle or can…» || ¿Cuándo recuperas el depósito?
What did many people do with cans before the law? | They sold them to stores. | They kept them at home. | *They threw them out of the car window. || «…many people simply threw their cans out of the car window or left them on the beach.» || ¿Qué hacía mucha gente con las latas antes de la ley?
Why was an empty can different after the law? | It was bigger. | *It was worth money. | It was lighter. || «Now an empty can was worth money.» || ¿Por qué cambió una lata vacía con la ley?
What did some companies say about the law? | *It would cost too much. | It was too easy. | It would be cheap. || «They said it would cost too much…» || ¿Qué dijeron algunas empresas sobre la ley?
What did the companies say the law would be for shoppers? | a gift | a game | *a hassle || «…it would be a hassle for shoppers.» || ¿Qué decían las empresas que sería la ley para los compradores?
What does «But it worked» show? | The companies were right. | *The companies were wrong. | The law was stopped. || Después de la oposición, el texto dice que litter dropped y se reciclaron más envases. || ¿Qué muestra «But it worked»?
What happened to litter along the roads? | *It dropped. | It grew. | It stayed the same. || «Litter along the roads dropped…» || ¿Qué pasó con la basura a lo largo de las carreteras?
Which state passed a similar law in 1972? | Texas | *Vermont | Florida || «Vermont passed a similar law in 1972…» || ¿Qué estado aprobó una ley parecida en 1972?
What can we guess from «Soon other states copied Oregon»? | Nobody liked the law. | The law was very old. | *The law worked well. || Nadie copia una idea que fracasa. || ¿Qué podemos deducir de «Soon other states copied Oregon»?
How much is a bag of fifty cans worth in Oregon today? | *five dollars | fifty cents | fifty dollars || «…a bag of fifty cans is worth five dollars.» || ¿Cuánto vale hoy en Oregón una bolsa de cincuenta latas?
Why do some people dislike the system? | It costs too much. | It makes more litter. | *Returning cans is a hassle. || «Some people still say that returning cans is a hassle.» || ¿Por qué a algunos no les gusta el sistema?
What do supporters say a small change in price can do? | stop all recycling | *change a big habit | close stores || «…a small change in price can change a big habit.» || ¿Qué dicen los partidarios que puede hacer un pequeño cambio de precio?`
	}),
	fill('en_b1_2_technology', 'Technology: charger, password, update, download, back up, the cloud', {
		match: `charger
password
update
the cloud
to log in
to log out
to back up
to download
file`,
		covers: ['enb12.technology', 'enb12.preposition-ing'],
		hook: `Se te acaba la batería, olvidas la contraseña, el celular pide una actualización. El vocabulario de la tecnología de cada día, casi todo en inglés aunque hables español.`,
		intro: `Casi todo lo que haces con un teléfono o una computadora tiene un verbo en inglés: charge (cargar), download (descargar), update (actualizar), log in y log out (entrar y salir de una cuenta), back up (hacer una copia de seguridad). Y los nombres: a charger, a password, an app, screen time (el tiempo que pasas mirando pantallas) y the cloud (la nube). Dos cosas para fijarte: log in y back up son dos palabras como verbo y una como sustantivo (a login, a backup), y con la nube se dice in the cloud. Aquí también repasas verbos con -ing (regret not backing up) y la finalidad con to.`,
		recall: [`Ya sabes los phrasal verbs: turn on, turn off, pick up, find out.`, `Hoy: log in, log out, back up, y charger, password, update, download, app, screen time, the cloud.`],
		tips: [
			rule(`Cargar, contraseña y cuenta`, `A charger carga la batería: Do you have a charger? To charge = cargar. A password abre tu cuenta. Para entrar en una cuenta se dice log in (to your account); para salir, log out (of your account). Como nombre se escribe junto: a login. En una computadora pública, siempre log out.`, [[`I always carry a charger in my bag.`, `Siempre llevo un cargador en mi mochila.`, `a charger`], [`Log in with your email and your password.`, `Entra con tu correo y tu contraseña.`, `Log in`]], [`Para salir de tu cuenta: ____ of your account.`, `log out`, `log in / download`, `Salir de una cuenta: log out of.`], { visual: pairs(`inglés`, `español`, [[`a charger`, `un cargador`], [`a password`, `una contraseña`], [`log in / log out`, `entrar / salir de una cuenta`], [`an app`, `una aplicación`]], `Cuatro palabras de cada día.`) }),
			rule(`Descargar, actualizar y copiar`, `To download = descargar un archivo o una app: download the file. An update = una actualización (también verbo: update the software). To back up = hacer una copia de seguridad: back up your photos to the cloud. Como sustantivo, un backup. The cloud = la nube: my photos are in the cloud.`, [[`Back up your files before you travel.`, `Haz una copia de tus archivos antes de viajar.`, `Back up`], [`The app needs an update.`, `La aplicación necesita una actualización.`, `an update`]], [`Guardar una copia de tus fotos:`, `back up your photos`, `download your photos / log in your photos`, `Hacer una copia de seguridad: back up.`], { visual: { kind: `bracket`, columns: [`verbo`, `sustantivo`], hot: [0], caption: `Dos palabras como verbo, una como sustantivo.`, rows: [{ cells: [`log in`, `a login`], en: `entrar` }, { cells: [`back up`, `a backup`], en: `hacer una copia` }, { cells: [`update`, `an update`], en: `actualizar` }, { cells: [`download`, `a download`], en: `descargar` }] } }),
			rule(`Screen time y la nube`, `Screen time = el tiempo que pasas delante de una pantalla (teléfono, tablet, tele): Too much screen time is bad for kids. Se cuenta en horas: five hours of screen time. En inglés se dice in the cloud (no «on the cloud»). Y se sube y baja información: upload = subir, download = bajar.`, [[`Our kids have two hours of screen time on weekdays.`, `Nuestros hijos tienen dos horas de pantalla entre semana.`, `screen time`], [`The file is saved in the cloud.`, `El archivo está guardado en la nube.`, `in the cloud`]], [`Mis fotos están en la nube: My photos are ____ the cloud.`, `in`, `on / at`, `Se dice in the cloud.`]),
			rule(`Preposición + -ing y finalidad`, `Con el vocabulario de la tecnología repasa lo del nivel: instead of using (preposición + -ing), regret not backing up (regret + -ing), forget to charge (olvidar hacerlo: to), y para qué: log in to check email (to + verbo).`, [[`Instead of calling, I sent a message.`, `En vez de llamar, mandé un mensaje.`, `Instead of calling`], [`Don't forget to charge your laptop.`, `No olvides cargar tu laptop.`, `forget to charge`]], [`Olvidó cargar la laptop (no la cargó): He forgot ____ his laptop.`, `to charge`, `charging / charge`, `Forget + to = olvidar hacer algo; forget + -ing = olvidar algo hecho.`])
		],
		remember: [`Charger, password, app, update, the cloud. Log in / log out (of), back up, download.`, `Verbo en dos palabras: log in, back up; sustantivo en una: login, backup. In the cloud.`],
		vocab: `a charger = cargador
a password = contraseña
an app = aplicación
an update = actualización
the cloud = la nube
screen time = tiempo de pantalla
to log in = entrar (en una cuenta)
to log out = salir (de una cuenta)
to back up = hacer una copia de seguridad
to download = descargar
a battery = batería
a file = archivo`,
		table: { columns: [`quieres decir`, `inglés`, `ejemplo`], rows: [[`cargar`, `charge`, `charge your phone`], [`entrar / salir de una cuenta`, `log in / log out`, `log in to your account`], [`copia de seguridad`, `back up`, `back up your photos`], [`descargar / actualizar`, `download / update`, `update the app`], [`la nube`, `the cloud`, `in the cloud`]] },
		context: [`My phone was slow, so I did an update. Then I logged in to my account and backed up my photos to the cloud. I forgot to charge it, though! Now I limit my screen time and use a different password for every app.`, `Mi celular estaba lento, así que hice una actualización. Luego entré en mi cuenta e hice una copia de mis fotos en la nube. ¡Pero olvidé cargarlo! Ahora limito el tiempo de pantalla y uso una contraseña distinta para cada aplicación.`],
		mistakes: [[`My photos are on the cloud.`, `My photos are in the cloud.`, `Se dice in the cloud.`], [`Please back up it.`, `Please back it up.`, `Con pronombre, el objeto va en medio: back it up.`]],
		s: `My phone battery is almost dead. Do you have a ____? | charger | password, update, download | A mi celular casi no le queda batería. ¿Tienes un cargador? | Lo que carga la batería: charger.
I forgot my ____, so I couldn't open my email. | password | charger, app, cloud | Olvidé mi contraseña y no pude abrir mi correo. | Lo que abre una cuenta: password.
You need to ____ to your account before you can buy anything. | log in / sign in | log out, back up, download | Tienes que entrar en tu cuenta antes de poder comprar algo. | Entrar en una cuenta: log in.
When you finish on a public computer, don't forget to ____ of your account. | log out | log in, download, update | Cuando termines en una computadora pública, no olvides salir de tu cuenta. | Salir de una cuenta: log out of.
My phone is slow. I think it needs a software ____. | update | charger, password, cloud | Mi celular está lento. Creo que necesita una actualización del software. | Una versión nueva de un programa: update.
I want to ____ this file from my email to my computer. | download | log in, charge, update | Quiero descargar este archivo de mi correo a mi computadora. | Traer un archivo a tu equipo: download.
There's a new ____ for ordering food. Everyone is using it. | app | charger, password, cloud | Hay una aplicación nueva para pedir comida. Todos la usan. | Un programa del celular: app.
Don't lose your photos! ____ your phone to the cloud every week. | Back up | Log in, Update, Download | ¡No pierdas tus fotos! Haz una copia de seguridad del celular en la nube cada semana. | Hacer una copia de seguridad: back up.
All my photos are stored in the ____, so I can see them on any device. | cloud | charger, password, screen | Todas mis fotos están guardadas en la nube, así que las veo en cualquier dispositivo. | Almacenamiento en internet: the cloud.
Too much ____ before bed makes it hard to sleep. | screen time | charger, download, password | Demasiado tiempo de pantalla antes de dormir hace difícil conciliar el sueño. | El tiempo delante de una pantalla: screen time.
I can't ____ the file. There isn't enough space on my phone. | download | log out, charge, type | No puedo descargar el archivo. No hay suficiente espacio en mi celular. | Falta espacio para traer un archivo: download.
My computer asked me to change my ____ because it was too easy to guess. | password | charger, app, cloud | Mi computadora me pidió que cambiara mi contraseña porque era demasiado fácil de adivinar. | Lo fácil o difícil de adivinar: password.
I need to ____ my laptop software. It is out of date. | update | log in, charge, turn on | Tengo que actualizar el software de mi laptop. Está desactualizado. | Poner al día un programa viejo: update.
You can ____ free music from this site. | download | log in, back up, update | Puedes descargar música gratis de este sitio. | Traer archivos a tu equipo: download.
Back ____ your photos before you sell the phone. | up | in, out, off | Haz una copia de tus fotos antes de vender el celular. | Hacer una copia de seguridad: back up.
My phone is dead. I need to ____ it. | charge | download, update, back up | Mi celular está sin batería. Tengo que cargarlo. | Dar batería: charge.
He logged in ____ check his email. | to | for, so, that | Entró en su cuenta para revisar su correo. | Finalidad con el mismo sujeto: to + verbo base.
Instead of ____ the same password everywhere, use a different one. | using | use, to use, used | En vez de usar la misma contraseña en todas partes, usa una distinta. | Después de instead of va -ing: using.
I regret not ____ up my photos. I lost them all when my phone broke. | backing | back, to back, backed | Me arrepiento de no haber hecho una copia de mis fotos. Las perdí todas cuando se rompió el celular. | Regret + -ing: regret not backing up.
She forgot ____ her phone, so it died during the trip. | to charge | charging, charge, charged | Se le olvidó cargar el celular, así que se apagó durante el viaje. | Forget + to = olvidar hacer algo: forgot to charge.`
	}),
	listen('en_b1_2_listen_screen_time', 'Two parents talk about screen time', {
		covers: ['enb12.opinion', 'enb12.contrast', 'enb12.make-let', 'enb12.technology'],
		hook: `Leo tiene doce años y lleva tres horas con la tableta. Sofia cree que es demasiado; Greg dice que está haciendo la tarea. ¿Quién tiene razón?`,
		intro: `Una pareja habla del tiempo de pantalla de su hijo de doce años. No están de acuerdo del todo, pero hablan con calma y al final buscan un acuerdo. Escucha una vez para saber qué piensa cada uno, y otra para captar los datos: horas, normas y motivos. Oirás frases de opinión (in my opinion, I see your point, but…, I'd say), contrastes (although, whereas, even though), let y allowed to, la finalidad (in order to, so that) y vocabulario de tecnología (charger, app, screen time). Algunas preguntas piden entender lo que no se dice del todo.`,
		tips: [
			rule(`Dos opiniones y un acuerdo`, `En un debate de pareja suelen aparecer tres pasos: una opinión (In my opinion, that's too much), una respuesta con respeto (I see your point, but…) y una propuesta (I'd say we need rules). Apunta quién dice cada cosa y cuándo cambian de postura.`, [[`In my opinion, that's too much screen time.`, `En mi opinión, es demasiado tiempo de pantalla.`, `In my opinion`], [`I see your point, but he's doing his homework.`, `Entiendo lo que dices, pero está haciendo la tarea.`, `I see your point, but`]], [`«I'd say we need rules» es…`, `una propuesta`, `una orden / una pregunta`, `I'd say suaviza una opinión o propuesta.`], { visual: pairs(`oyes…`, `significa…`, [[`In my opinion, that's too much`, `Sofia: opina que es demasiado`], [`I see your point, but…`, `Greg: reconoce y discrepa`], [`I'd say we need rules`, `Sofia: propone normas`], [`Fair enough`, `Greg: acepta la crítica`]], `Los pasos del debate de la pareja.`) }),
			rule(`Normas: let, allowed y so that`, `Las normas de una casa se dicen con let (Let him use it for two hours), con be allowed to (I was only allowed to watch one hour) y con una finalidad (no phones in the bedroom in order to sleep better, so that we can do something together). Escucha para qué sirve cada norma.`, [[`I was only allowed to watch one hour a day.`, `Solo me dejaban ver una hora al día.`, `allowed to watch`], [`No phones in the bedroom, in order to sleep better.`, `Nada de celulares en el cuarto, para dormir mejor.`, `in order to sleep`]], [`«So that we can do something together» explica…`, `para qué es la norma`, `quién rompe la norma / qué no se puede hacer`, `So that = para que: la finalidad de la norma.`]),
			rule(`Horas y datos`, `Apunta las cifras: three hours (lo que lleva Leo), twelve (su edad), two hours on school days (la norma), one hour a day (lo que Sofia podía ver de niña), no screens on Sundays. Una cifra suele ir seguida de su motivo.`, [[`He's been on the tablet for three hours.`, `Lleva tres horas con la tableta.`, `for three hours`], [`Let him use it for two hours on school days.`, `Que lo use dos horas los días de escuela.`, `two hours`]], [`«Two hours on school days» es…`, `la nueva norma`, `lo que Leo hace ahora / el tiempo de la tarea`, `Es lo que Sofia propone como límite.`])
		],
		vocab: `a tablet = tableta
screen time = tiempo de pantalla
homework = tarea
a rule = norma
a charger = cargador
an app = aplicación
endless = interminable
to complain = quejarse
to follow = cumplir, seguir
a bedroom = cuarto
upstairs = arriba (en la casa)
fair enough = es justo`,
		remember: [`Opinión, respuesta con respeto (I see your point, but…) y propuesta (I'd say…).`, `Normas: let him, be allowed to; la finalidad: in order to, so that.`],
		exam: EXAM_LISTEN,
		speakers: { Sofia: 'female', Greg: 'male' },
		passageTitle: 'Two parents talk about screen time',
		text: `Sofia: Greg, Leo has been on his tablet for three hours. In my opinion, that's too much screen time.
Greg: I see your point, but he's doing his homework. Half of it is on the school app.
Sofia: Half? He's watching videos, Greg. I just saw it.
Greg: Okay, although he's watching videos now, he finished his math first. He's twelve. When I was twelve, I watched TV all afternoon.
Sofia: Whereas I was only allowed to watch one hour a day. And now there's an endless supply of videos, and the phone is always in his pocket.
Greg: So what do you want to do? Take it away?
Sofia: No. I'd say we need rules. Let him use it for two hours on school days, and no phones in the bedroom at night, in order to sleep better.
Greg: Hmm. He'll hate it. But the charger can stay in the kitchen, so he can't take the phone upstairs.
Sofia: Exactly. And on Sundays, no screens at all, so that we can do something together.
Greg: Even though he'll complain, I think that could work. Let's tell him at dinner.
Sofia: And we should follow the rules too. You're on your phone all evening!
Greg: Fair enough. I'll leave mine in the kitchen as well, and on Sundays we can all play a board game together.`,
		tr: `Sofia: Greg, Leo lleva tres horas con la tableta. En mi opinión, es demasiado tiempo de pantalla.
Greg: Entiendo lo que dices, pero está haciendo la tarea. La mitad es en la aplicación de la escuela.
Sofia: ¿La mitad? Está viendo videos, Greg. Lo acabo de ver.
Greg: Bueno, aunque ahora esté viendo videos, antes terminó matemáticas. Tiene doce años. Cuando yo tenía doce, veía la tele toda la tarde.
Sofia: Mientras que a mí solo me dejaban ver una hora al día. Y ahora hay una oferta interminable de videos, y el celular siempre está en su bolsillo.
Greg: ¿Y qué quieres hacer? ¿Quitárselo?
Sofia: No. Yo diría que necesitamos normas. Que lo use dos horas los días de escuela, y nada de celulares en el cuarto por la noche, para dormir mejor.
Greg: Mmm. Lo va a odiar. Pero el cargador puede quedarse en la cocina, así no puede llevarse el celular arriba.
Sofia: Exacto. Y los domingos, nada de pantallas, para que podamos hacer algo juntos.
Greg: Aunque se queje, creo que podría funcionar. Se lo decimos en la cena.
Sofia: Y nosotros también deberíamos cumplir las normas. ¡Tú estás con el celular toda la tarde!
Greg: Tienes razón. Yo también dejaré el mío en la cocina, y los domingos podemos jugar todos juntos a un juego de mesa.`,
		q: `How long has Leo been on his tablet? | *for three hours | for one hour | for two hours || «Leo has been on his tablet for three hours.» || ¿Cuánto tiempo lleva Leo con la tableta?
What does Sofia think about it? | It is fine. | *It is too much. | It is not enough. || «In my opinion, that's too much screen time.» || ¿Qué piensa Sofia?
Why does Greg say Leo is on the tablet? | to play games | to call friends | *to do his homework || «…he's doing his homework. Half of it is on the school app.» || ¿Por qué dice Greg que Leo está con la tableta?
What does Sofia say she sees? | *Leo is watching videos. | Leo is doing math. | Leo is asleep. || «He's watching videos, Greg. I just saw it.» || ¿Qué dice Sofia que ve?
How old is Leo? | ten | eleven | *twelve || «He's twelve.» || ¿Cuántos años tiene Leo?
How much TV was Sofia allowed to watch as a child? | all afternoon | two hours a day | *one hour a day || «…I was only allowed to watch one hour a day.» || ¿Cuánta tele podía ver Sofia de niña?
What is different now, according to Sofia? | *There are endless videos, and he always has his phone. | There are fewer videos than before. | Videos are better for children now. || «…now there's an endless supply of videos, and the phone is always in his pocket.» || Según Sofia, ¿qué es distinto ahora?
Does Sofia want to take the phone away? | Yes, for a week. | Yes, forever. | *No, she wants rules. || «No. I'd say we need rules.» || ¿Quiere Sofia quitarle el celular?
How long can Leo use the tablet on school days under her rule? | one hour | *two hours | three hours || «Let him use it for two hours on school days…» || ¿Cuánto tiempo puede Leo usar la tableta los días de escuela con su norma?
Why does Sofia want no phones in the bedroom? | *so that he sleeps better | The phones are old. | so that he reads more || «…no phones in the bedroom at night, in order to sleep better.» || ¿Por qué quiere Sofia que no haya celulares en el cuarto?
How will they keep the phone downstairs at night? | They will hide it. | *The charger will stay in the kitchen. | They will lock the door. || «…the charger can stay in the kitchen, so he can't take the phone upstairs.» || ¿Cómo evitarán que el celular suba por la noche?
What is the rule for Sundays? | *no screens at all | two hours | one hour || «And on Sundays, no screens at all…» || ¿Cuál es la norma de los domingos?
What does Greg mean by «Fair enough»? | *He accepts Sofia's criticism. | He disagrees. | He wants to leave. || Sofia dice que él también está con el celular toda la tarde y él acepta. || ¿Qué quiere decir Greg con «Fair enough»?
How does Greg think Leo will react? | He will be happy and say thank you. | *He will complain, but the plan could work. | He will say nothing and agree. || «Even though he'll complain, I think that could work.» || ¿Cómo cree Greg que reaccionará Leo?
When will they tell Leo about the rules? | tomorrow | on Sunday | *at dinner || «Let's tell him at dinner.» || ¿Cuándo le dirán a Leo las normas?`
	}),
	read('en_b1_2_read_daylight', 'Why do the clocks change?', {
		covers: ['enb12.opinion', 'enb12.contrast', 'enb12.articles', 'enb12.purpose-result'],
		hook: `Dos veces al año, millones de personas cambian la hora del reloj. Hawái y casi todo Arizona no lo hacen. ¿Por qué? Y ¿sirve de algo?`,
		intro: `El horario de verano (daylight saving time) es una idea simple: en verano se adelanta el reloj una hora, y hay más luz por la tarde. En Estados Unidos se hace dos veces al año, pero no en todos los lugares. Este texto cuenta de dónde viene la idea, qué lugares no cambian la hora y qué dicen los que están a favor y en contra. Léelo una vez para entender las ideas principales y otra para contestar. Fíjate en las palabras de contraste (but, while, although) y en los nombres de lugares con y sin the. Algunas preguntas piden leer entre líneas.`,
		tips: [
			rule(`Adelantar y atrasar`, `En primavera se adelanta el reloj una hora (forward) y en otoño se atrasa (back). Los estadounidenses lo recuerdan con una frase: «spring forward, fall back». La palabra fall es el otoño en inglés americano (en inglés británico: autumn). Con forward y back se dice move the clocks forward / back.`, [[`In March they move the clocks forward one hour.`, `En marzo adelantan los relojes una hora.`, `forward`], [`Spring forward, fall back.`, `En primavera adelanta, en otoño atrasa.`, `Spring forward,fall back`]], [`En otoño los relojes se…`, `atrasan una hora`, `adelantan una hora / cambian dos horas`, `Fall back = en otoño se atrasa el reloj.`], { visual: pairs(`estación`, `qué se hace con el reloj`, [[`spring (marzo)`, `forward: una hora más temprano`], [`fall (noviembre)`, `back: una hora más tarde`], [`verano`, `más luz por la tarde`], [`invierno`, `más luz por la mañana`]], `El cambio de hora durante el año.`) }),
			rule(`Lugares con y sin the`, `Los nombres del texto siguen las reglas del nivel: Germany, Hawaii y Arizona no llevan artículo (un país y dos estados); the United States y the First World War sí. Y Congress, el Congreso, va sin the.`, [[`Germany was one of the first countries to use it.`, `Alemania fue uno de los primeros países en usarlo.`, `Germany`], [`The United States tried it in 1918.`, `Estados Unidos lo probó en 1918.`, `The United States`]], [`Con United States va…`, `the`, `a / sin artículo`, `United States lleva the.`]),
			rule(`Dos lados y una conclusión`, `El texto presenta a favor (supporters say…) y en contra (critics answer…), y termina con algo en lo que casi todos están de acuerdo. En las preguntas busca primero quién dice cada cosa: supporters, critics o many people. Y lee bien en lo que coinciden.`, [[`Supporters say that light evenings give people more time outside.`, `Los partidarios dicen que las tardes con luz dan más tiempo al aire libre.`, `Supporters say`], [`Critics answer that the savings are small.`, `Los críticos responden que el ahorro es pequeño.`, `Critics answer`]], [`«Critics answer that…» presenta…`, `la opinión de los que están en contra`, `la opinión de los que están a favor / un dato`, `Critics = los que critican, los que están en contra.`])
		],
		vocab: `daylight saving time = horario de verano
a clock = reloj de pared
forward = hacia adelante
back = hacia atrás
fuel = combustible
nationwide = en todo el país
a season = estación del año
an accident = accidente
a supporter = partidario
a critic = crítico
Congress = el Congreso
to approve = aprobar`,
		remember: [`Spring forward, fall back. Fall = otoño en inglés americano.`, `Supporters = a favor; critics = en contra. Germany sin the; the United States con the.`],
		exam: EXAM_READ,
		passageTitle: 'Why do the clocks change?',
		text: `Twice a year, millions of Americans change their clocks. In March they move them forward one hour, and in November they move them back. This is daylight saving time. The idea is simple: in summer the sun rises very early, when many people are still asleep, so we move an hour of light from the morning to the evening. To remember the direction, Americans say, "Spring forward, fall back."

Germany was one of the first countries to use it nationwide, in 1916, during the First World War, in order to save fuel. The United States tried it in 1918, and today most states use it. But not all. Hawaii stays on the same time all year, because the days there are almost the same length in every season, so there is little reason to change. Most of Arizona does not change either, except for the Navajo Nation, which does. Many people in Arizona say that in their hot summers they do not want more sunshine at the end of the day.

Supporters of the change say that long, light evenings give people more time to be outside, and that it may save some energy. Critics answer that the savings are small. Some studies also suggest that people sleep less and have more accidents in the days after the clocks change. Interestingly, many people on both sides agree on one thing: changing the clocks twice a year is the problem. Some want summer time all year, while others prefer winter time. To keep summer time permanently, states would need the approval of Congress.`,
		tr: `Dos veces al año, millones de estadounidenses cambian la hora de sus relojes. En marzo los adelantan una hora y en noviembre los atrasan. Este es el horario de verano. La idea es simple: en verano el sol sale muy temprano, cuando mucha gente todavía duerme, así que pasamos una hora de luz de la mañana a la tarde. Para recordar la dirección, los estadounidenses dicen: «Spring forward, fall back» («en primavera adelanta, en otoño atrasa»).

Alemania fue uno de los primeros países en usarlo en todo el país, en 1916, durante la Primera Guerra Mundial, para ahorrar combustible. Estados Unidos lo probó en 1918 y hoy lo usan casi todos los estados. Pero no todos. Hawái mantiene la misma hora todo el año, porque allí los días duran casi lo mismo en todas las estaciones, así que hay pocas razones para cambiar. Casi todo Arizona tampoco cambia, salvo la Nación Navajo, que sí lo hace. Mucha gente en Arizona dice que, con sus veranos tan calurosos, no quiere más sol al final del día.

Los partidarios del cambio dicen que las tardes largas y con luz dan a la gente más tiempo al aire libre, y que puede ahorrar algo de energía. Los críticos responden que el ahorro es pequeño. Además, algunos estudios sugieren que la gente duerme menos y tiene más accidentes en los días posteriores al cambio de hora. Curiosamente, mucha gente de ambos lados coincide en algo: cambiar la hora dos veces al año es el problema. Algunos quieren el horario de verano todo el año, mientras que otros prefieren el de invierno. Para mantener el horario de verano de forma permanente, los estados necesitarían la aprobación del Congreso.`,
		q: `How often do Americans change their clocks? | *twice a year | once a year | every month || «Twice a year, millions of Americans change their clocks.» || ¿Con qué frecuencia cambian los estadounidenses sus relojes?
What do they do in March? | They move the clocks back. | *They move the clocks forward one hour. | They do not change them. || «In March they move them forward one hour…» || ¿Qué hacen en marzo?
What is the main idea of daylight saving time? | to have shorter days in the summer | to make the sun rise later all year | *to move an hour of light from the morning to the evening || «…we move an hour of light from the morning to the evening.» || ¿Cuál es la idea principal del horario de verano?
What phrase helps Americans remember the direction? | *Spring forward, fall back | Winter back, summer forward | Fall forward, spring back || «To remember the direction, Americans say, "Spring forward, fall back."» || ¿Qué frase ayuda a recordar la dirección?
Where was daylight saving time used nationwide in 1916? | in the United States | in Hawaii | *in Germany || «Germany was one of the first countries to use it nationwide, in 1916…» || ¿Dónde se usó el horario de verano en todo el país en 1916?
Why did Germany use it? | to have more sun | *to save fuel | to sleep more || «…during the First World War, in order to save fuel.» || ¿Por qué lo usó Alemania?
When did the United States first try it? | *in 1918 | in 1916 | in 1966 || «The United States tried it in 1918…» || ¿Cuándo lo probó Estados Unidos por primera vez?
Why does Hawaii not change its clocks? | There is no sun there in winter. | The islands are too small to need it. | *The days are almost the same length all year. || «…the days there are almost the same length in every season…» || ¿Por qué Hawái no cambia la hora?
What is different about the Navajo Nation? | It is in Hawaii. | *It does change its clocks. | It never changes. || «Most of Arizona does not change either, except for the Navajo Nation, which does.» || ¿Qué es distinto en la Nación Navajo?
What do many people in Arizona say? | They want more sunshine in the evening. | They want to move to a cooler state. | *They don't want more sun at the end of a hot day. || «…in their hot summers they do not want more sunshine at the end of the day.» || ¿Qué dice mucha gente en Arizona?
What do supporters say about long, light evenings? | They are bad for sleep. | *They give people more time to be outside. | They cost a lot of money. || «…long, light evenings give people more time to be outside…» || ¿Qué dicen los partidarios sobre las tardes largas y con luz?
What do critics say about the energy savings? | They are huge. | *They are small. | They do not exist at all. || «Critics answer that the savings are small.» || ¿Qué dicen los críticos sobre el ahorro de energía?
What do some studies suggest? | *People sleep less and have more accidents. | People sleep more. | People work less. || «Some studies also suggest that people sleep less and have more accidents…» || ¿Qué sugieren algunos estudios?
What do many people on both sides agree on? | *Changing the clocks twice a year is the problem. | The clocks should change every month. | Everyone should sleep one hour less. || «…many people on both sides agree on one thing: changing the clocks twice a year is the problem.» || ¿En qué coincide mucha gente de ambos lados?
Who must approve keeping summer time all year? | the states alone | *Congress | the schools || «To keep summer time permanently, states would need the approval of Congress.» || ¿Quién debe aprobar mantener el horario de verano todo el año?`
	}),
	cloze('en_b1_2_text_bear', 'A bear in the pool', {
		covers: ['enb12.news', 'enb12.passive-tenses', 'enb12.past-deduction', 'enb12.non-defining', 'enb12.contrast', 'enb12.purpose-result', 'enb12.preposition-ing', 'enb12.make-let', 'enb12.opinion', 'enb12.word-formation', 'enb12.reporting-verbs'],
		hook: `Un oso negro se da un baño en la piscina de una casa. Una noticia local con dieciséis huecos: pasiva, reported speech, deducciones sobre el pasado, contraste y finalidad.`,
		intro: `Una noticia de un periódico local: un oso negro aparece en la piscina del jardín de una familia. En el texto faltan dieciséis palabras o expresiones: la pasiva (was seen, has been closed), el reported speech (said that it had been), una deducción sobre el pasado (must have been, might have come), un relativo con coma (, who), el contraste (although, despite), la finalidad (to ask, so that), preposición + -ing (instead of running), let, una frase de opinión (in my opinion) y una palabra formada con un prefijo (unusual). Cada hueco tiene una pista pequeña; lee la frase entera antes de escribir.`,
		tips: [
			rule(`Pregúntate qué quiere decir la frase`, `Antes de escribir, decide la idea: ¿quién hace la acción? (si no importa: pasiva); ¿lo dijo alguien? (retrocede un paso: said that… had been); ¿es una deducción sobre el pasado? (must have + participio si estás casi seguro; might have si no); ¿para qué? (to / so that). La idea te da la forma.`, [[`The road was closed by the police.`, `La policía cerró la carretera.`, `was closed`], [`That must have been a scary morning.`, `Esa debió de ser una mañana de miedo.`, `must have been`]], [`Una deducción casi segura sobre el pasado: It ____ been hot.`, `must have`, `can't have / should have`, `Casi seguro sobre el pasado: must have + participio.`], { visual: pairs(`quieres decir`, `usa`, [[`no importa quién lo hizo`, `pasiva: was seen`], [`lo dijo alguien`, `said that + retroceso: had been`], [`casi seguro, pasado`, `must have + participio`], [`posible, pasado`, `might have + participio`]], `Cuatro ideas del texto y su forma.`) }),
			rule(`Contraste, finalidad y -ing`, `Although + frase (although the bear looked calm), despite + nombre (despite the excitement). Finalidad: to + verbo (to ask for help), so that + frase (so that nobody would get hurt). Después de una preposición, -ing (instead of running).`, [[`Although it was late, we stayed to watch.`, `Aunque era tarde, nos quedamos a mirar.`, `Although`], [`Instead of going home, they waited by the gate.`, `En vez de irse a casa, esperaron junto a la puerta.`, `Instead of going`]], [`Después de despite va…`, `un nombre`, `una frase con verbo conjugado / siempre un infinitivo`, `Despite + nombre o -ing: despite the excitement.`]),
			rule(`Relativos con coma, let y prefijos`, `Un relativo con coma da un dato extra y nunca lleva that: Karen Ross, who was at work, … Let + persona + verbo base: to let the bear leave. Un prefijo da el contrario: usual → unusual (un-). Y in my opinion introduce una opinión.`, [[`My neighbor, who loves animals, fed the squirrels.`, `Mi vecino, que ama a los animales, alimentó a las ardillas.`, `, who`], [`They opened the door to let the dog out.`, `Abrieron la puerta para dejar salir al perro.`, `let the dog out`]], [`My aunt, ____ lives in Denver, called me.`, `who`, `that / which`, `Después de una coma, para una persona: who, nunca that.`])
		],
		vocab: `a black bear = oso negro
a swimming pool = piscina
a backyard = patio trasero
a neighbor = vecino
a police officer = agente de policía
wildlife = fauna silvestre
a gate = puerta de una cerca
a fence = cerca, valla
fur = pelo (de un animal)
to cool off = refrescarse
calm = tranquilo
a forest = bosque`,
		remember: [`Pasiva (was seen, has been closed), said that + retroceso, must have / might have + participio.`, `Although + frase, despite + nombre; to / so that; instead of + -ing; , who; let + persona + verbo base.`],
		text: `A black bear spent Tuesday morning in a backyard swimming pool in a small mountain town.

The bear [was seen|pasiva en pasado · el oso recibe la acción|saw,was seeing,has seen|El oso no actúa, lo ven: pasiva en pasado, was seen.] by a neighbor at about six o'clock, and he called the police [to ask|finalidad · mismo sujeto|for asking,for ask,so ask|Para decir con qué fin, to + verbo base: to ask for help.] for help. "At first I thought it was a big dog," he said.

An officer said that the bear [had been|reported speech · retroceso de «has been»|has been,was being,would be|Lo que dijo el policía retrocede: has been pasa a had been.] in the water for at least an hour. "It [must have|casi seguro, pasado|can't have,might not have,should have|Casi seguro sobre el pasado: must have + participio.] been very hot last night, so the bear wanted to cool off," he explained. Instead of [running|preposición + -ing · en vez de huir|to run,run,ran|Después de la preposición of va -ing: running.] away when the police arrived, the bear just kept swimming.

[Although|contraste · una palabra con A + frase con verbo|Despite,In spite of,However|Después hay sujeto y verbo (the bear looked): although.] the bear looked calm, the police did not let anyone come near the yard [so that|finalidad · otro sujeto|to,in order to,so as not to|Hay sujeto y would (nobody would get hurt): so that.] nobody would get hurt. Nobody knows where the bear came from, but it [might have|posible, no seguro · pasado · empieza con m|must have,can't have,should have|Nadie lo sabe: solo una posibilidad, might have + participio.] come from the forest behind the houses.

After about two hours, wildlife officers opened the back gate to [let|permitir · let + persona + verbo base|make,allow,force|Después de let va la persona y el verbo base: let the bear leave.] the bear leave on its own. It climbed out, shook the water off its fur and walked slowly back to the forest. [Despite|contraste · un nombre · una sola palabra|Although,Whereas,Even though|Después va un nombre (the excitement): despite.] the excitement, nobody was hurt.

The pool belongs to Karen Ross, [who|relativo con coma · una persona|that,which,whose|Una persona, después de una coma: who, nunca that.] was at work when it happened. She said that she [would|reported speech · will pasa a would|will,did,is|Lo que dijo retrocede: will pasa a would.] call a company to build a higher fence. "[In|frase fija de opinión|On,At,By|La frase fija es in my opinion.] my opinion, the bear just wanted a swim," she joked. The pool has been [closed|pasiva en presente perfecto|close,closing,to close|Pasiva con has been + participio: closed.] until the water is cleaned.

It was an [unusual|lo contrario de usual|inusual,disusual,imusual|Lo contrario de usual es unusual (un-).] story for the town, and it was [reported|pasiva con by|reporting,reports,report|Pasiva con was + participio: was reported by.] by local TV and radio.`,
		tr: `Un oso negro pasó el martes por la mañana en la piscina de un jardín, en un pequeño pueblo de montaña.

Un vecino vio al oso hacia las seis, y llamó a la policía para pedir ayuda. «Al principio pensé que era un perro grande», dijo.

Un agente dijo que el oso llevaba en el agua por lo menos una hora. «Anoche debió de hacer mucho calor, así que el oso quiso refrescarse», explicó. En vez de huir cuando llegó la policía, el oso siguió nadando.

Aunque el oso parecía tranquilo, la policía no dejó que nadie se acercara al jardín, para que nadie saliera herido. Nadie sabe de dónde vino el oso, pero pudo venir del bosque que está detrás de las casas.

Después de unas dos horas, los agentes de fauna silvestre abrieron la puerta trasera para dejar que el oso se fuera solo. Salió, se sacudió el agua del pelo y volvió despacio al bosque. A pesar de la emoción, nadie resultó herido.

La piscina es de Karen Ross, que estaba en el trabajo cuando ocurrió. Dijo que llamaría a una empresa para construir una cerca más alta. «En mi opinión, el oso solo quería darse un baño», bromeó. La piscina ha sido cerrada hasta que limpien el agua.

Fue una historia poco común para el pueblo, y la informaron la televisión y la radio locales.`
	}),
	dictation('en_b1_2_dictation_opinion', 'Opiniones y debates', {
		covers: ['enb12.opinion', 'enb12.contrast', 'enb12.purpose-result', 'enb12.preposition-ing', 'enb12.make-let', 'enb12.news', 'enb12.passive-tenses', 'enb12.past-deduction', 'enb12.environment', 'enb12.technology'],
		hook: `Frases de un debate, de una noticia y de una conversación: en mi opinión, a pesar de, aunque, mientras que. Con las palabras que más se escriben mal: although, whereas, opinion.`,
		intro: `Veinticuatro frases de opiniones, noticias y debates. Escucha cada una cuantas veces quieras y escríbela entera. Las dificultades de este dictado son las palabras largas que se escriben distinto de como suenan (although, whereas, despite, opinion, neighbor), las contracciones (I'm, doesn't, don't, I'd) y las formas -ing después de una preposición (instead of buying, looking forward to hearing). Escribe lo que oyes; si dudas, piensa qué quiere decir la frase y qué palabra encaja.`,
		tips: [
			rule(`Palabras que suenan distinto a como se escriben`, `Although se oye «ol-dóu» (la gh no suena). Whereas se oye «uer-áz». Despite suena «des-páit». Opinion se oye «o-pín-yon» y se escribe con ni. Neighbor se oye «néi-bor» (la gh tampoco suena). Son palabras largas: escríbelas despacio y por sílabas.`, [[`Although the road was icy, we arrived on time.`, `Aunque la carretera estaba helada, llegamos a tiempo.`, `Although`], [`My brother likes tea, whereas I prefer coffee.`, `A mi hermano le gusta el té, mientras que yo prefiero el café.`, `whereas`]], [`Oyes «ol-dóu». Escribes:`, `although`, `altho / allthough`, `Although lleva gh, que no suena.`], { visual: pairs(`se oye…`, `se escribe…`, [[`«ol-dóu»`, `although`], [`«uer-áz»`, `whereas`], [`«des-páit»`, `despite`], [`«néi-bor»`, `neighbor`]], `Cuatro palabras que no se escriben como se oyen.`) }),
			rule(`Contracciones y -ing después de una preposición`, `I'm, doesn't, don't, I'd, let's, that's y aren't se escriben con apóstrofo. Después de una preposición, -ing: instead of buying, looking forward to hearing. En el dictado oirás «of», «to» y «for» muy débiles: son palabras pequeñas, pero hay que escribirlas.`, [[`Instead of waiting, we walked home.`, `En vez de esperar, volvimos a casa a pie.`, `Instead of waiting`], [`I'm looking forward to meeting your family.`, `Tengo ganas de conocer a tu familia.`, `looking forward to meeting`]], [`Después de instead of el verbo va en…`, `-ing`, `infinitivo con to / base`, `Después de una preposición va -ing.`]),
			rule(`Pasiva y reported speech al oído`, `En una noticia oirás «is being built», «had been hurt», «would open». Se escriben así: is being built (tres palabras), had been hurt, the library would open. Cuidado con had y would: casi no se oyen, pero cambian el significado.`, [[`A new school is being built near the park.`, `Se está construyendo una escuela nueva cerca del parque.`, `is being built`], [`The principal said that the school would close early.`, `El director dijo que la escuela cerraría temprano.`, `would close`]], [`Oyes «iz bíing bilt». Escribes:`, `is being built`, `is been built / is building`, `Pasiva en presente continuo: is being + participio.`])
		],
		remember: [`Although, whereas, despite, opinion, neighbor: palabras que no se escriben como suenan.`, `Después de una preposición, -ing. Apóstrofo en I'm, doesn't, let's.`],
		exam: `Anotar con exactitud lo que se oye, con las formas cortas, las palabras largas y los signos de puntuación, es una tarea habitual de los exámenes de escucha y lo que haces al tomar notas de un debate.`,
		s: `In my opinion, the new schedule is too long. | En mi opinión, el nuevo horario es demasiado largo.
I see your point, but I'm not sure about that. | Entiendo lo que dices, pero no estoy seguro de eso.
Despite the rain, hundreds of people came to the park. | A pesar de la lluvia, cientos de personas fueron al parque.
Although he is young, he has a lot of experience. | Aunque es joven, tiene mucha experiencia.
My sister loves cities, whereas I prefer small towns. | A mi hermana le encantan las ciudades, mientras que yo prefiero los pueblos pequeños.
We left early in order to avoid the traffic. | Salimos temprano para evitar el tráfico.
She spoke quietly so as not to wake the baby. | Habló en voz baja para no despertar al bebé.
The mayor said that the library would open in May. | El alcalde dijo que la biblioteca abriría en mayo.
A new bridge is being built over the river. | Se está construyendo un puente nuevo sobre el río.
Police reported that nobody had been hurt. | La policía informó de que nadie había resultado herido.
As far as I'm concerned, children need more time to play. | Por lo que a mí respecta, los niños necesitan más tiempo para jugar.
I agree with you about the price, but not about the color. | Estoy de acuerdo contigo sobre el precio, pero no sobre el color.
Our teacher doesn't let us use phones during tests. | Nuestra profesora no nos deja usar el celular durante los exámenes.
We are not allowed to park in front of the school. | No se nos permite estacionar frente a la escuela.
Instead of buying new things, we can repair old ones. | En vez de comprar cosas nuevas, podemos reparar las viejas.
I'm looking forward to hearing your opinion. | Tengo ganas de oír tu opinión.
It must have been a difficult decision for her. | Debió de ser una decisión difícil para ella.
Many people disagree with the plan, and I understand why. | Mucha gente no está de acuerdo con el plan, y entiendo por qué.
Fake news spreads quickly, so always check the source. | Las noticias falsas se difunden rápido, así que comprueba siempre la fuente.
The company is using renewable energy to reduce its carbon footprint. | La empresa usa energía renovable para reducir su huella de carbono.
Don't forget to back up your photos before the update. | No olvides hacer una copia de tus fotos antes de la actualización.
On the one hand, working from home saves time. On the other hand, it can feel lonely. | Por un lado, trabajar desde casa ahorra tiempo. Por otro lado, puede dar soledad.
Let's agree to disagree and have a coffee. | Dejémoslo en que no estamos de acuerdo y tomemos un café.
That's why I think we should vote tomorrow. | Por eso creo que deberíamos votar mañana.`
	}),
	converse('en_b1_2_speak_conversation', 'Un debate', {
		covers: ['enb12.opinion', 'enb12.contrast', 'enb12.purpose-result', 'enb12.make-let', 'enb12.environment', 'enb12.technology', 'enb12.news'],
		hook: `¿Deben los celulares estar prohibidos en la escuela? ¿Hay que cobrar por las bolsas de plástico? Defiende tu opinión, escucha la contraria y llega a un acuerdo.`,
		intro: `Una conversación de verdad con una IA de tu elección, que propone un tema de debate: los celulares en la escuela, las bolsas de plástico, el trabajo desde casa o la semana de cuatro días. La IA toma una postura y tú tomas la contraria, o la tuya. Das tu opinión con In my opinion, I'd say o As far as I'm concerned, respondes a lo que dice con I see your point, but…, y contrastas con although, despite y whereas. Cuentas por qué con because, so that o in order to. «Slower, please» y «Can you repeat that?» siempre están permitidos. Lo importante es dar razones y escuchar al otro.`,
		tips: [
			rule(`Tu opinión, con razones`, `Empieza con una frase de opinión (In my opinion, I'd say, As far as I'm concerned), da una razón (because, so that, in order to) y un ejemplo. Una opinión con su motivo vale más que «I think yes». Si la IA no te entiende, repite con otras palabras.`, [[`In my opinion, phones should stay in the bag during class.`, `En mi opinión, los celulares deben quedarse en la mochila durante la clase.`, `In my opinion`], [`I'd say it's better, because students pay more attention.`, `Yo diría que es mejor, porque los estudiantes prestan más atención.`, `I'd say,because`]], [`Para dar una razón:`, `because / so that`, `despite / whereas`, `Because da el motivo; so that, la finalidad.`], { visual: { kind: `moves`, caption: `Cómo construir una buena respuesta.`, moves: [{ label: `Opinión`, de: [`In my opinion…`] }, { label: `Razón`, de: [`because / so that…`] }, { label: `Ejemplo`, de: [`For example…`] }, { label: `Y tú`, de: [`What do you think?`] }] } }),
			rule(`Responder con educación`, `Para contestar a la IA: I see your point, but… (veo lo que dices, pero…), That's true, although… (es verdad, aunque…), I'm not sure about that (no estoy seguro de eso), I agree with you about… (estoy de acuerdo contigo en…). Contrasta con whereas o on the other hand.`, [[`I see your point, but I'm not sure about that.`, `Entiendo lo que dices, pero no estoy seguro de eso.`, `I see your point, but`], [`That's true, although it costs more.`, `Eso es verdad, aunque cuesta más.`, `although`]], [`Para estar de acuerdo con alguien:`, `I agree with you.`, `I am agree with you. / I agree to you.`, `Agree es un verbo, y se dice agree with.`]),
			rule(`Para llegar a un acuerdo`, `Al final de un debate se busca un punto medio: Maybe we can agree on… (quizá podamos acordar…), We could try… , Let's agree to disagree (dejémoslo en que no estamos de acuerdo). Cierra con una pregunta de vuelta: What would you do?`, [[`Maybe we can agree on one hour a day.`, `Quizá podamos acordar una hora al día.`, `agree on`], [`Let's agree to disagree.`, `Dejémoslo en que no estamos de acuerdo.`, `agree to disagree`]], [`Para proponer un punto medio:`, `Maybe we can agree on…`, `Maybe we can agree in… / We agree on to…`, `Agree on + nombre o -ing: agree on one hour.`])
		],
		vocab: `a debate = debate
a point = punto, argumento
a reason = razón
an example = ejemplo
a rule = norma
plastic bags = bolsas de plástico
remote work = trabajo remoto
to ban = prohibir
to allow = permitir
a compromise = punto medio, acuerdo
fair = justo
to disagree = no estar de acuerdo`,
		remember: [`In my opinion + razón (because, so that) + ejemplo + pregunta de vuelta.`, `I see your point, but…; agree with; agree to disagree.`],
		exam: `Defender una opinión con razones, responder a otra postura y llegar a un acuerdo es una tarea típica de una prueba oral de nivel intermedio, y lo que haces en cualquier reunión.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 6, minExchanges: 6,
		topic: `Una IA propone un tema de debate (los celulares en la escuela, las bolsas de plástico, el trabajo desde casa o la semana de cuatro días) y defiende una postura. Tú das tu opinión con razones, respondes a sus argumentos con educación, cuentas una experiencia tuya y buscas un punto medio al final.`,
		practisePoints: [`Frases de opinión: In my opinion, I'd say, As far as I'm concerned`, `Responder con I see your point, but… y contrastar con although, despite, whereas`, `Dar razones y finalidades con because, so that, in order to`, `Cerrar con un punto medio o con agree to disagree`],
		scoringCriteria: [`da una opinión clara con al menos una razón`, `responde a lo que dice la IA en vez de repetir su idea`, `usa al menos dos palabras de contraste o de finalidad del nivel`, `usa agree with / disagree con la preposición correcta`],
		targetVocabulary: [`In my opinion`, `I see your point, but`, `although`, `despite`, `whereas`, `so that`, `in order to`, `agree to disagree`],
		priorityErrors: [`I am agree en vez de I agree`, `despite of en vez de despite / in spite of`, `for + verbo en vez de to + verbo`, `before to + verbo en vez de before + -ing`]
	}),
	write('en_b1_2_write_opinion', 'Un texto de opinión', {
		covers: ['enb12.opinion', 'enb12.contrast', 'enb12.purpose-result', 'enb12.preposition-ing', 'enb12.environment', 'enb12.technology'],
		hook: `Elige un tema que divide opiniones y escribe a favor y en contra, con tu propia conclusión. Los conectores hacen que un texto parezca de verdad pensado.`,
		intro: `Escribe en la aplicación un texto de opinión de 120 a 160 palabras sobre un tema que divide: los celulares en clase, las bolsas de plástico, el trabajo desde casa, la semana de cuatro días. Después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. El texto tiene una introducción (Many people think that…), un argumento a favor, uno en contra, y tu conclusión (In my opinion…). Usa conectores de contraste (although, whereas, however, on the other hand), razones (because, so that, in order to) y al menos un -ing después de una preposición.`,
		tips: [
			rule(`La estructura de un texto de opinión`, `1) Presenta el tema: Many people think that… 2) Un argumento a favor: On the one hand, … 3) Un argumento en contra: On the other hand, … 4) Tu conclusión: In my opinion, … Cada párrafo, una idea. Una opinión sin razón no convence.`, [[`Many people think that phones should be banned in schools.`, `Mucha gente piensa que los celulares deberían prohibirse en las escuelas.`, `Many people think that`], [`In my opinion, a short break is better than a ban.`, `En mi opinión, una pausa corta es mejor que una prohibición.`, `In my opinion`]], [`Para empezar a presentar el otro lado:`, `On the other hand, …`, `In the other hand, … / At the other hand, …`, `La frase fija es on the other hand.`], { visual: { kind: `moves`, caption: `Un texto de opinión, en orden.`, moves: [{ label: `Introducción`, de: [`Many people think that…`] }, { label: `A favor`, de: [`On the one hand, …`] }, { label: `En contra`, de: [`On the other hand, …`] }, { label: `Conclusión`, de: [`In my opinion, …`] }] } }),
			rule(`Conectores que dan cohesión`, `Contraste: although + frase, despite + nombre o -ing, whereas, however. Razón y resultado: because, so that, in order to, therefore, as a result. Orden: first, then, finally. Un texto con conectores se lee como un argumento, no como una lista.`, [[`Although phones are useful, they are a distraction in class.`, `Aunque los celulares son útiles, distraen en clase.`, `Although`], [`Students can use books instead of searching online.`, `Los estudiantes pueden usar libros en vez de buscar en internet.`, `instead of searching`]], [`Para añadir un resultado, en frase nueva:`, `Therefore, …`, `Despite, … / In order to, …`, `Therefore abre una frase nueva con coma.`]),
			rule(`Revisa antes de enviar`, `Comprueba que: (1) agree lleva with y no hay «I am agree»; (2) después de despite, in spite of y de las preposiciones va un nombre o -ing; (3) hay to y no for + verbo; (4) The solo con lo concreto (the school), sin the con lo general (phones). Cuenta las palabras: entre 120 y 160.`, [[`I agree with this idea, but not with the whole plan.`, `Estoy de acuerdo con esta idea, pero no con todo el plan.`, `agree with`], [`Phones can help students to learn languages.`, `Los celulares pueden ayudar a los estudiantes a aprender idiomas.`, `to learn`]], [`Estoy de acuerdo con esto:`, `I agree with this.`, `I am agree with this. / I agree to this.`, `Agree es un verbo; se dice agree with.`])
		],
		vocab: `an opinion = opinión
an argument = argumento
a reason = razón
a conclusion = conclusión
a distraction = distracción
on the one hand = por un lado
on the other hand = por otro lado
a ban = prohibición
to ban = prohibir
to allow = permitir
a benefit = ventaja
a problem = problema`,
		remember: [`Introducción, a favor, en contra, conclusión con In my opinion.`, `Although, despite, whereas, however, therefore, in order to. Agree with; to + verbo; -ing después de una preposición.`],
		exam: `Escribir un texto de opinión con ventajas, desventajas y una conclusión, en unas 150 palabras y con conectores, es una tarea habitual de las pruebas de escritura de nivel intermedio.`
	}, {
		topic: `Elige un tema que divide opiniones (los celulares en clase, las bolsas de plástico, el trabajo desde casa o la semana escolar de cuatro días) y escribe un texto de 120 a 160 palabras. Presenta el tema, da un argumento a favor y uno en contra, y termina con tu opinión y por qué. Usa conectores de contraste y de razón, y al menos un -ing después de una preposición.`,
		practisePoints: [`introducción, argumento a favor, argumento en contra y conclusión`, `although, despite, whereas, however, on the other hand`, `because, so that, in order to, therefore`, `agree with y -ing después de una preposición`],
		scoringCriteria: [`tiene introducción, dos lados y una conclusión con In my opinion`, `usa al menos tres conectores del nivel bien colocados`, `usa despite / although / whereas con la estructura correcta`, `tiene entre 120 y 160 palabras y se entiende de principio a fin`],
		targetVocabulary: [`Many people think that`, `On the one hand`, `On the other hand`, `although`, `despite`, `in order to`, `therefore`, `In my opinion`],
		priorityErrors: [`despite of en vez de despite / in spite of`, `I am agree en vez de I agree`, `for + verbo en vez de to + verbo`, `falta una conclusión con la opinión propia`],
		charMin: 650, charMax: 1100
	}),
	write('en_b1_2_write_letter', 'Una carta formal', {
		covers: ['enb12.opinion', 'enb12.passive-tenses', 'enb12.purpose-result', 'enb12.reporting-verbs', 'enb12.technology'],
		hook: `Compraste algo que llegó roto o un servicio que no funcionó. Escribe una carta formal para reclamar y pedir una solución, con educación y con claridad.`,
		intro: `Escribe en la aplicación una carta formal de 120 a 160 palabras: una reclamación a una tienda o a una empresa, por ejemplo porque un producto llegó roto o una reserva se canceló sin avisar. Después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. La carta tiene un saludo (Dear Sir or Madam,), el motivo (I am writing to complain about…), lo que pasó (con pasiva y pasado simple: The package was damaged), lo que pides (I would like a refund) y un cierre (I look forward to hearing from you. Sincerely,). Usa un tono cortés, sin contracciones ni expresiones de chat.`,
		tips: [
			rule(`La estructura de una carta formal`, `1) Dear Sir or Madam, 2) I am writing to complain about… (o to ask about…), 3) lo que pasó, con fechas, 4) lo que pides, 5) I look forward to hearing from you. 6) Sincerely, + tu nombre. Un solo asunto por carta, y las frases completas.`, [[`I am writing to complain about a damaged package.`, `Escribo para quejarme de un paquete dañado.`, `I am writing to complain about`], [`I look forward to hearing from you.`, `Espero tener noticias suyas.`, `look forward to hearing`]], [`Una despedida formal:`, `Sincerely,`, `See you! / Bye bye,`, `Sincerely es el cierre formal.`], { visual: { kind: `moves`, caption: `Una carta de reclamación, en orden.`, moves: [{ label: `Saludo`, de: [`Dear Sir or Madam,`] }, { label: `Motivo`, de: [`I am writing to complain about…`] }, { label: `Lo que pasó`, de: [`The package was damaged…`] }, { label: `Lo que pides`, de: [`I would like a refund.`] }, { label: `Cierre`, de: [`I look forward to hearing from you. Sincerely,`] }] } }),
			rule(`Contar lo que pasó: pasiva y fechas`, `En una reclamación importa lo que pasó, no quién lo hizo: The order was delivered on March 3. The box was damaged. I was not told about the delay. Usa la pasiva y fechas con el mes primero (March 3). Después, lo que pasó con el reported speech: The agent told me that the item would be replaced.`, [[`The package was damaged when it arrived.`, `El paquete estaba dañado cuando llegó.`, `was damaged`], [`The agent told me that the item would be replaced.`, `El empleado me dijo que el artículo sería reemplazado.`, `would be replaced`]], [`Un paquete que llegó roto: The package ____ damaged.`, `was`, `has / did`, `Pasiva en pasado: was + participio.`]),
			rule(`Pedir con cortesía y finalidad`, `Para pedir con educación: I would like a refund (quisiera un reembolso), Could you please send a replacement? (¿podrían enviar un reemplazo?). Para la finalidad: in order to solve the problem, so that I can use the product. No digas «I want» ni «give me»: es demasiado directo.`, [[`I would like a refund, so that I can buy another one.`, `Quisiera un reembolso para poder comprar otro.`, `I would like,so that I can`], [`Could you please send a replacement?`, `¿Podrían enviar un reemplazo, por favor?`, `Could you please`]], [`Un tono cortés para pedir:`, `I would like a refund.`, `I want a refund now. / Give me my money.`, `I would like es la fórmula cortés.`])
		],
		vocab: `a complaint = queja
to complain = quejarse
a refund = reembolso
a replacement = reemplazo
damaged = dañado
an order = pedido
delivery = entrega
a receipt = recibo
Dear Sir or Madam = Estimados señores
Sincerely = Atentamente
to apologize = disculparse
a customer = cliente`,
		remember: [`Dear Sir or Madam, I am writing to complain about… I would like a refund. I look forward to hearing from you. Sincerely,`, `Pasiva para lo que pasó (was damaged); fecha con el mes primero; tono cortés.`],
		exam: `Escribir una carta formal de reclamación, con lo que pasó, lo que pides y un cierre, en unas 150 palabras, es una tarea habitual de las pruebas de escritura de nivel intermedio.`
	}, {
		topic: `Pediste algo por internet (una bicicleta, una lámpara, unos audífonos) y llegó dañado, o un servicio no funcionó como se prometió. Escribe una carta formal de 120 a 160 palabras a la empresa: saluda, di por qué escribes, cuenta lo que pasó (con fechas), explica qué pides y despídete de forma formal. Usa la pasiva al menos una vez.`,
		practisePoints: [`saludo y cierre formales (Dear Sir or Madam, Sincerely)`, `I am writing to complain about…`, `la pasiva para contar lo que pasó (was damaged, was delivered)`, `pedir con cortesía (I would like…, Could you please…)`],
		scoringCriteria: [`tiene saludo, motivo, hechos, petición y cierre`, `usa la pasiva y las fechas correctamente`, `usa un tono cortés y formal, sin contracciones ni chat`, `tiene entre 120 y 160 palabras y se entiende de principio a fin`],
		targetVocabulary: [`Dear Sir or Madam`, `I am writing to complain about`, `was damaged`, `I would like a refund`, `Could you please`, `I look forward to hearing from you`, `Sincerely`],
		priorityErrors: [`I want en vez de I would like`, `falta el saludo o el cierre`, `for + verbo en vez de to + verbo`, `la fecha en orden español (3 March)`],
		charMin: 650, charMax: 1100
	}),
];

export const deck = {
	id: 'en_b1_2_vocabulary',
	extra: `a journalist = periodista
a newscast = noticiero
a front page = primera plana
a rumor = rumor
a poll = encuesta
an interview = entrevista
an editor = editor, jefe de redacción
a broadcast = transmisión
an audience = audiencia
a viewer = televidente
a subscription = suscripción
a majority = mayoría
a minority = minoría
a petition = petición con firmas
a protest = protesta
a campaign = campaña
a landfill = relleno sanitario
compost = composta
a recycling bin = contenedor de reciclaje
global warming = calentamiento global
a drought = sequía
a wildfire = incendio forestal
an electric car = carro eléctrico
a power outage = apagón
a screenshot = captura de pantalla
a notification = notificación
a username = nombre de usuario
a browser = navegador
a wireless network = red inalámbrica
a playground = parque infantil
a trail = sendero
a picnic table = mesa de picnic
a wrench = llave de tuercas
a nail = clavo
a screw = tornillo
a workshop = taller`
};

export const scenes = {
	en_b1_2_read_letters: 'a mother with a coffee mug, a gray-haired man in a cardigan and a teenage girl with a backpack, each sitting at a different window table in a small-town diner, a plain yellow bus with no writing parked on the quiet street outside',
	en_b1_2_listen_town_meeting: 'a crowded community hall with rows of folding chairs, a woman at a long table at the front, a man in work clothes standing to speak, a young woman raising her hand, an old brick movie theater visible through a tall window',
	en_b1_2_listen_bulletin: 'two radio presenters, a woman and a man, wearing headphones and sitting at a table with microphones, a coffee mug between them and a window behind them showing a small town street in the morning',
	en_b1_2_read_bottle_bill: 'a roadside covered with empty cans and bottles in the grass, a boy in a striped shirt carrying a big bag of cans toward a small grocery store where a smiling shopkeeper waits at the open door, a sunny country road behind them',
	en_b1_2_listen_screen_time: 'a living room in the evening, a man and a woman talking quietly at the kitchen counter with a phone charger in the foreground, a twelve-year-old boy lying on the sofa in the background, holding a tablet with its back toward us',
	en_b1_2_read_daylight: 'a woman standing on a kitchen chair and reaching up to a plain round wall clock, a window beside her showing a golden evening sky and the long shadow of a tree on a green lawn, a coffee cup on a wooden table'
};
