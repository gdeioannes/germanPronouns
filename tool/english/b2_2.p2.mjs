// English B2.2 · Ideas and arguments, second half (see BRIEF_B2.md). Compact authoring: lib.mjs.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs } from './lib.mjs';

const EXAM_READ = `Leer un texto largo sobre un hecho real, distinguir hechos de opiniones y contestar preguntas de detalle y de inferencia es una tarea habitual de una prueba de lectura de nivel intermedio alto, y lo que haces al leer un artículo de periódico.`;
const EXAM_LISTEN = `Seguir una conversación o un debate con varias voces, captar las cifras y entender la actitud de cada hablante es una tarea típica de comprensión oral de nivel intermedio alto, y lo que necesitas en la radio o en una reunión.`;

export const quizzes = [
	fill('en_b2_2_discourse', 'Formal connectors', {
		covers: ['enb22.discourse'],
		hook: `En español «además», «sin embargo», «en cuanto a» y «dado que» ordenan un argumento. En inglés cada uno tiene su palabra, y casi todas pertenecen al registro formal: moreover, nevertheless, admittedly, on the whole, as for, given that.`,
		intro: `Estos conectores (discourse markers) no cambian la gramática de la frase, pero sí su sentido: dicen al lector si añades una idea, si la contradices, si concedes un punto o si cambias de tema. Se agrupan en cuatro ideas: añadir (moreover), contrastar (nevertheless), conceder y resumir (admittedly, on the whole) y presentar el tema o la razón (as for, given that). Ya conoces although, however y because of: aquí das un paso más y eliges la palabra que encaja con la intención del escritor. Casi todas van al principio de la frase y llevan coma; la elección depende del significado, no de la forma.`,
		recall: [`Ya sabes however, although, as a result y in my opinion.`, `Hoy: moreover, nevertheless, admittedly, on the whole, as for, given that.`],
		tips: [
			rule(`Moreover y nevertheless: sumar o contradecir`, `Moreover añade un argumento en la misma dirección: es «además» formal, y se usa en ensayos e informes. Nevertheless contradice lo anterior sin negarlo: es «aun así, a pesar de eso». Los dos suelen ir al inicio de la frase, seguidos de coma, o después de un punto y coma. Moreover no se usa para contrastar y nevertheless no se usa para sumar.`, [[`The trail is short. Moreover, it is free.`, `El sendero es corto. Además, es gratuito.`, `Moreover`], [`The trail is steep; nevertheless, many children finish it.`, `El sendero es empinado; aun así, muchos niños lo terminan.`, `nevertheless`]], [`Es caro. ____, lo compré porque lo necesitaba.`, `Nevertheless`, `Moreover / As for`, `Comprarlo contradice «es caro»: aun así, nevertheless.`], { visual: pairs(`quieres decir`, `inglés formal`, [[`además`, `moreover`], [`aun así`, `nevertheless`], [`es verdad que…, pero`, `admittedly`], [`en general`, `on the whole`]], `Cuatro conectores y su idea.`) }),
			rule(`Admittedly y on the whole: conceder y resumir`, `Admittedly introduce algo que reconoces aunque debilita tu argumento: Admittedly, the film is long, but … (siempre espera un «pero» o un «aun así» después). On the whole significa «en general, en conjunto»: resume una valoración después de ver varios aspectos. Es una frase fija: on the whole, no «in the whole».`, [[`Admittedly, the apartment is small, but the rent is low.`, `Es cierto que el apartamento es pequeño, pero la renta es baja.`, `Admittedly`], [`On the whole, the course was useful.`, `En general, el curso fue útil.`, `On the whole`]], [`«Admittedly, it was slow, but…» reconoce un punto…`, `débil de su propio argumento`, `fuerte del otro / nuevo del tema`, `Admittedly concede algo y luego sigue el argumento con but.`]),
			rule(`As for y given that: tema y razón`, `As for + nombre cambia de tema o se refiere a una parte: As for the price, it is fair (en cuanto al precio…). No lleva verbo después, solo un nombre. Given that + sujeto + verbo da una razón y es más formal que since o because: Given that the roads are icy, … (dado que). Si lo que sigue es un nombre y no una frase, se dice given sin that: given the weather.`, [[`As for the staff, they were friendly.`, `En cuanto al personal, fueron amables.`, `As for`], [`Given that tickets are limited, book early.`, `Dado que los boletos son limitados, reserva pronto.`, `Given that`]], [`____ the weather, the picnic is cancelled.`, `Given`, `As for that / Moreover that`, `Given + nombre es razón: given the weather.`], { trap: `El español usa «en cuanto a» y «dado que» casi sin pensar. En inglés as for lleva un nombre y given that una frase completa: no se mezclan.`, visual: { kind: `bracket`, columns: [`conector`, `después va…`, `función`], hot: [0], caption: `Qué sigue a cada conector.`, rows: [{ cells: [`as for`, `un nombre`, `nuevo tema`], en: `As for the price, …` }, { cells: [`given that`, `sujeto + verbo`, `razón`], en: `Given that it is late, …` }, { cells: [`moreover`, `coma + frase`, `añadir`], en: `Moreover, it is cheap.` }] } }),
			rule(`Registro y puntuación`, `Estos conectores son propios del texto escrito y del discurso formal. En una conversación con amigos dirías also, but o still. En un ensayo, un informe o una carta, los conectores formales dan orden y seriedad. Con un conector al inicio de la frase, la coma va después: Nevertheless, she stayed. Con punto y coma, va antes y después: …; nevertheless, she stayed.`, [[`The idea is simple; moreover, it works.`, `La idea es sencilla; además, funciona.`, `moreover`], [`Still, I think we should try.`, `Aun así, creo que deberíamos intentarlo.`, `Still`]], [`En un correo a un amigo diría «Still, …»; en un informe formal diría…`, `Nevertheless, …`, `Admittedly, … / As for, …`, `Still es la versión informal de nevertheless.`])
		],
		remember: [`Moreover suma; nevertheless contradice; admittedly concede (y espera un but); on the whole resume.`, `As for + nombre (nuevo tema); given that + frase (razón); given + nombre.`],
		vocab: `a proposal = propuesta
an argument = argumento
the evidence = la evidencia
a conclusion = conclusión
a claim = afirmación
to reach = llegar a
to support = apoyar, respaldar
to weaken = debilitar
a point = punto, argumento
an essay = ensayo
a report = informe
to agree = estar de acuerdo`,
		table: { columns: [`conector`, `idea`, `ejemplo`], rows: [[`moreover`, `además`, `Moreover, it is cheap.`], [`nevertheless`, `aun así`, `Nevertheless, we went.`], [`admittedly`, `es verdad que…`, `Admittedly, it is late.`], [`on the whole`, `en general`, `On the whole, good.`], [`as for`, `en cuanto a`, `As for lunch, …`], [`given that`, `dado que`, `Given that it rained, …`]] },
		context: [`The report is clear. Moreover, it is honest. Admittedly, it is long; nevertheless, I read it twice. On the whole, it is the best one this year. As for the last chapter, I disagree. Given that the budget is small, the conclusions are fair.`, `El informe es claro. Además, es honesto. Es cierto que es largo, pero aun así lo leí dos veces. En general, es el mejor de este año. En cuanto al último capítulo, no estoy de acuerdo. Dado que el presupuesto es pequeño, las conclusiones son justas.`],
		mistakes: [[`In the whole, the trip was great.`, `On the whole, the trip was great.`, `La expresión fija es on the whole (en general).`], [`As for that the price is high, we paid.`, `As for the price, we paid it.`, `As for lleva un nombre, no una frase con that.`], [`It was cold; moreover, we went out.`, `It was cold; nevertheless, we went out.`, `Salir con frío contradice la idea anterior: nevertheless, no moreover.`]],
		s: `The new library has a large children's section. ____, it offers free classes for adults every evening. | Moreover | Nevertheless, As for, On the whole | La biblioteca tiene una sección infantil grande. Además, ofrece clases gratuitas para adultos cada tarde. | La segunda frase suma una ventaja: moreover.
The forecast was terrible. ____, thousands of fans filled the stadium. | Nevertheless | Moreover, Given that, As for | El pronóstico era terrible. Aun así, miles de aficionados llenaron el estadio. | Llenar el estadio contradice el pronóstico: nevertheless.
____ the rent is so high, many young people are moving to smaller towns. | Given that | Nevertheless, Admittedly, Moreover | Dado que la renta es tan alta, muchos jóvenes se mudan a pueblos más pequeños. | La renta alta es la razón de la mudanza: given that + frase.
____, the museum is small, but it is the best one I have visited. | Admittedly | Moreover, As for, Given that | Es cierto que el museo es pequeño, pero es el mejor que he visitado. | Se reconoce un punto débil antes del but: admittedly.
I read three reviews and tried the app myself. ____, it is easy to use and worth the price. | On the whole | As for, Given that, Nevertheless | Leí tres reseñas y probé la aplicación yo mismo. En general, es fácil de usar y vale lo que cuesta. | Una valoración de conjunto después de varios datos: on the whole.
Maria will present the results. ____ the budget, Tom will explain that tomorrow. | As for | Moreover, Nevertheless, On the whole | María presentará los resultados. En cuanto al presupuesto, Tom lo explicará mañana. | Cambio de tema + nombre (the budget): as for.
Housing is expensive. ____, wages have barely risen in ten years, so the problem keeps growing. | Moreover | Admittedly, As for, Nevertheless | La vivienda es cara. Además, los sueldos casi no han subido en diez años, así que el problema crece. | Se añade otro dato en la misma dirección: moreover.
It is a long, difficult book. ____, I could not stop reading it. | Nevertheless | Moreover, On the whole, Given that | Es un libro largo y difícil. Aun así, no pude dejar de leerlo. | Leerlo sin parar contradice «difícil»: nevertheless.
____ nobody had complained, the manager saw no reason to change the rules. | Given that | Nevertheless, Moreover, As for | Dado que nadie se había quejado, el gerente no vio motivo para cambiar las reglas. | «Nadie se quejó» es la razón de lo que sigue: given that.
Some tourists were rude. ____, the visit was a success, and most locals welcomed us. | On the whole | As for, Given that, Moreover | Algunos turistas fueron groseros. En general, la visita fue un éxito y casi todos los vecinos nos recibieron bien. | Se resume el conjunto pese a un detalle negativo: on the whole.
Please send the invoice by Friday. ____, remember to attach the signed form. | Moreover | Nevertheless, Admittedly, Given that | Envíe la factura antes del viernes. Además, recuerde adjuntar el formulario firmado. | Se suma otra petición, sin contraste: moreover.
The study was small; ____, its results were later confirmed by larger trials. | nevertheless | moreover, as for, given that | El estudio era pequeño; aun así, sus resultados se confirmaron después con pruebas más grandes. | «Pequeño» y «confirmado» chocan: nevertheless, con punto y coma antes.
Everyone passed the written test. ____ the driving test, only half of the group did. | As for | Given that, Moreover, Admittedly | Todos aprobaron el examen escrito. En cuanto al examen de manejo, solo la mitad lo hizo. | Se pasa a otro tema (the driving test): as for + nombre.
____ the whole, the festival was well organized, though the food lines were long. | On | In, At, For | En general, el festival estuvo bien organizado, aunque las filas de comida fueron largas. | La expresión fija es on the whole.
The law is easy to enforce, ____ that most drivers already follow it. | given | thought, taken, giving | La ley es fácil de aplicar, dado que la mayoría de los conductores ya la cumple. | Given that = dado que. Given es el participio fijo en esta expresión.
A: Is the neighborhood safe? B: ____, yes, though I wouldn't walk alone at 3 a.m. | On the whole | Moreover, As for, Nevertheless | A: ¿Es seguro el barrio? B: En general, sí, aunque no caminaría solo a las tres de la mañana. | Una respuesta global con una reserva: on the whole.
Admittedly, the film is too long, ____ it has some wonderful scenes. | but | so, because, therefore | Es cierto que la película es demasiado larga, pero tiene escenas maravillosas. | Admittedly anuncia un contraste: la frase sigue con but.
In a formal essay, «what is more» can be replaced by ____. | moreover | nevertheless, as for, admittedly | En un ensayo formal, «what is more» se puede sustituir por moreover. | «What is more» suma una idea, igual que moreover.
____ the garden, it needs water, but the house is in perfect shape. | As for | Given that, Moreover, Nevertheless | En cuanto al jardín, necesita agua, pero la casa está en perfecto estado. | Se habla de una parte concreta: as for the garden.
Customers' opinions varied, but ____ they were happy with the new menu. | on the whole | as for, given that, moreover | Las opiniones de los clientes variaron, pero en general estaban contentos con el menú nuevo. | Un resumen tras opiniones distintas: on the whole.`
	}),
	fill('en_b2_2_quantifiers', 'Whole, each, every, none, neither', {
		covers: ['enb22.quantifiers-2'],
		hook: `«Todo el día», «cada día», «todos los días» y «ninguno de los dos»: el español reparte estas ideas en pocas palabras, el inglés en muchas. Whole, all, each, every, none y neither no son intercambiables.`,
		intro: `Los cuantificadores dicen cuánto o cuántos. En B1 viste few, little, plenty of y both / either / neither. Ahora afinas: whole y all (el total de algo), each y every (cada uno), none y neither (ninguno) y las cantidades grandes (a great deal of, the majority of). La diferencia casi siempre es de forma: whole va con un singular (the whole city); all, con un plural o un incontable (all the people). Every y each llevan singular; none se usa con tres o más y neither con dos. Los errores típicos de un hispanohablante vienen de traducir «todo» y «cada» sin distinguir.`,
		recall: [`Ya sabes few, a few, little, plenty of, none of y both / either / neither.`, `Hoy: the whole / all the, each / every, none / neither, a great deal of, the majority of.`],
		tips: [
			rule(`Whole y all: el total`, `Whole se pone después de the, a o un posesivo y va con un singular contable: the whole building, a whole week, my whole family. All va delante de the y con plural o incontable: all the buildings, all the money. All day, all week y all night no llevan the. Cuidado: all the building no es natural.`, [[`She slept through the whole movie.`, `Se durmió durante toda la película.`, `the whole movie`], [`All the neighbors came to the party.`, `Todos los vecinos vinieron a la fiesta.`, `All the neighbors`]], [`I waited ____ the afternoon.`, `all`, `whole / every`, `All the afternoon / all afternoon: all va delante de the. Whole va después: the whole afternoon.`], { trap: `En español «toda la ciudad» y «todas las ciudades» son lo mismo. En inglés: the whole city (singular) pero all the cities (plural).`, visual: pairs(`singular contable`, `plural o incontable`, [[`the whole book`, `all the books`], [`a whole day`, `all the time`], [`my whole life`, `all my friends`]], `Whole con singular; all con plural o incontable.`) }),
			rule(`Each y every: cada uno`, `Each mira a los elementos uno por uno, y es posible con dos o más: Each of the twins has a bike. Every los mira como un grupo de tres o más (todos sin excepción): Every student passed. Each of + plural lleva verbo singular. Every no lleva of seguido de un plural: se dice every one of them. Every también marca la frecuencia: every day, every other week.`, [[`Each of the players has a number.`, `Cada uno de los jugadores tiene un número.`, `Each of the players has`], [`The bus comes every ten minutes.`, `El autobús pasa cada diez minutos.`, `every ten minutes`]], [`Ellos van al gimnasio ____ otro día.`, `every`, `each / all`, `Cada dos días: every other day, expresión fija con every.`]),
			rule(`None y neither: ninguno`, `Neither se usa para dos: Neither of the two answers is right. None se usa para tres o más: None of the answers is right. Los dos llevan of + plural (neither of them, none of the students). El verbo puede ir en singular o en plural; el singular suena más formal. Con no + nombre (no time, no answers) se enfatiza la ausencia.`, [[`Neither of my parents speaks English.`, `Ninguno de mis padres habla inglés.`, `Neither of my parents`], [`None of the tickets were sold.`, `No se vendió ninguno de los boletos.`, `None of the tickets`]], [`Tengo dos hermanas y ____ de ellas vive aquí.`, `neither`, `none / either`, `Dos personas: neither. None es para tres o más.`], { visual: { kind: `bracket`, columns: [`cuántos son`, `afirmativo`, `negativo`], hot: [2], caption: `Dos o más de dos.`, rows: [{ cells: [`dos`, `both of them`, `neither of them`], en: `los dos / ninguno de los dos` }, { cells: [`tres o más`, `all of them`, `none of them`], en: `todos / ninguno` }] } }),
			rule(`A great deal of y the majority of`, `A great deal of va con un incontable: a great deal of money, a great deal of work, y significa «mucho», en estilo formal. The majority of va con un plural: the majority of voters (la mayoría de los votantes) y su verbo va en plural. The minority es lo contrario. A great deal of no se dice con contables: no se dice a great deal of people.`, [[`It took a great deal of effort to finish.`, `Hizo falta mucho esfuerzo para terminar.`, `a great deal of effort`], [`The majority of voters supported the plan.`, `La mayoría de los votantes apoyó el plan.`, `The majority of voters`]], [`Con un incontable: «Mucho tiempo» se dice a great ____ of time.`, `deal`, `number / many`, `A great deal of + incontable. A great number of va con plurales.`])
		],
		remember: [`The whole + singular; all the + plural o incontable. Each (uno a uno), every (todos): verbo singular.`, `Neither para dos; none para tres o más. A great deal of + incontable; the majority of + plural.`],
		vocab: `a majority = mayoría
a minority = minoría
a voter = votante
a twin = gemelo
a player = jugador
a neighbor = vecino
effort = esfuerzo
a ticket = boleto
a member = miembro
an answer = respuesta
a candidate = candidato
a mushroom = hongo`,
		table: { columns: [`palabra`, `con…`, `ejemplo`], rows: [[`the whole`, `singular contable`, `the whole day`], [`all the`, `plural o incontable`, `all the water`], [`each of`, `plural + verbo singular`, `each of them is`], [`every`, `singular, grupo de tres o más`, `every student`], [`neither / none`, `dos / tres o más`, `none of the three`], [`a great deal of`, `incontable`, `a great deal of work`]] },
		context: [`I read the whole report. Each chapter has a summary, and every summary is clear. None of the three authors is a scientist, and neither of the editors checked the facts. Still, a great deal of the information is correct, and the majority of readers like it.`, `Leí el informe completo. Cada capítulo tiene un resumen y todos los resúmenes son claros. Ninguno de los tres autores es científico y ninguno de los dos editores comprobó los datos. Aun así, gran parte de la información es correcta y a la mayoría de los lectores les gusta.`],
		mistakes: [[`All the city was without power.`, `The whole city was without power.`, `Con un singular contable se dice the whole city.`], [`Every of the students passed.`, `Every one of the students passed. / Each of the students passed.`, `Every no se une a of + plural: usa every one of o each of.`], [`A great deal of people came.`, `A great number of people came. / A great many people came.`, `A great deal of es solo para incontables.`]],
		s: `We waited a ____ hour for the bus, and it never came. | whole | all, each, every | Esperamos una hora entera el autobús, y nunca llegó. | A whole + singular contable: a whole hour.
She works ____ Saturday, so she never sees her friends. | every | any, whole, none | Trabaja todos los sábados, así que nunca ve a sus amigos. | Una repetición semanal: every Saturday.
I want to hear the ____ story, not only the good parts. | whole | all, each, every | Quiero oír la historia completa, no solo las partes buenas. | The whole + singular: the whole story.
____ of the four seasons has its own festival in this town. | Each | Every, All, Whole | Cada una de las cuatro estaciones tiene su propio festival en este pueblo. | Each of + plural + verbo singular. Every of no existe.
I have two brothers, and ____ of them lives in Texas. | neither | no, nobody, nothing | Tengo dos hermanos y ninguno de ellos vive en Texas. | Dos personas: neither of them.
We interviewed forty applicants, but ____ of them had any experience in the field. | none | neither, nobody, no | Entrevistamos a cuarenta candidatos, pero ninguno tenía experiencia en el área. | Más de dos: none of them.
It takes a great ____ of patience to learn a language. | deal | number, many, few | Hace falta mucha paciencia para aprender un idioma. | A great deal of + incontable (patience).
The majority of ____ at the meeting supported the plan. | people | person, much money, a great deal | La mayoría de los presentes en la reunión apoyó el plan. | The majority of + plural: people.
Most scientists agreed, but a small ____ disagreed. | minority | majority, deal, whole | La mayoría de los científicos estuvo de acuerdo, pero una pequeña minoría no. | «Pero» marca el grupo opuesto a la mayoría: a minority.
Each of the new students ____ a locker in the main hall. | has | have, are, having | Cada uno de los estudiantes nuevos tiene un casillero en el vestíbulo principal. | Each of + plural va con verbo singular: has.
I tried both restaurants. ____ restaurant was open, so we cooked at home. | Neither | No one, Nothing, Each | Probé los dos restaurantes. Ninguno estaba abierto, así que cocinamos en casa. | Son dos restaurantes: neither + singular.
She has read ____ book on the list. Not one is left. | every | whole, none, neither | Ha leído todos los libros de la lista. No queda ninguno. | «Not one is left» indica que no falta ninguno: every + singular.
____ the information on that website is correct, so you can trust it. | All | Each, Every, Neither | Toda la información de ese sitio web es correcta, así que puedes confiar en ella. | All + incontable (the information): all the information.
The vast ____ of the volunteers are retired teachers. | majority | plenty, couple, whole | La gran mayoría de los voluntarios son maestros jubilados. | The vast majority of + plural: la gran mayoría.
I asked every ____ of the staff, and nobody had seen the keys. | member | members, peoples, persons | Pregunté a cada miembro del personal y nadie había visto las llaves. | Every + singular: every member.
____ of the three plans is perfect, so we will combine them. | None | Neither, Every, Whole | Ninguno de los tres planes es perfecto, así que los combinaremos. | Tres planes: none of.
We water the plants every ____ day in summer. | other | next, each, all | En verano regamos las plantas un día sí y otro no. | Every other day = un día sí y otro no.
Not ____ the mushrooms in the forest are safe to eat. | all | every, each, none | No todos los hongos del bosque son seguros para comer. | Not all the + plural: no todos.
We have a great deal of ____ to do before the deadline. | work | tasks, jobs, plans | Tenemos muchísimo trabajo por hacer antes de la fecha límite. | A great deal of + incontable: work.
Almost ____ the people in town came to the funeral. | all | whole, every, each | Casi toda la gente del pueblo vino al funeral. | Almost all the people: all va antes de the y con plural.`
	}),
	read('en_b2_2_read_gideon', 'The man who wrote to the Supreme Court in pencil', {
		covers: ['enb22.law', 'enb22.discourse', 'enb22.vocabulary'],
		hook: `En 1961 un hombre pobre, preso en Florida, escribió a lápiz una carta al Tribunal Supremo de Estados Unidos. Nadie esperaba nada. Dos años después, su carta había cambiado el derecho de todo el país: cualquier acusado tiene derecho a un abogado.`,
		intro: `Un caso real: Gideon contra Wainwright (1963). El texto cuenta qué le pasó a Clarence Gideon, por qué no tuvo abogado en su primer juicio y qué decidió el Tribunal Supremo. Es un buen texto para el vocabulario de la ley (a trial, a jury, guilty, a verdict, to acquit, a sentence) y para seguir un argumento: el autor cuenta los hechos, da la decisión y termina con una duda. Lee una vez para el orden de los hechos y otra para las preguntas, algunas de las cuales piden entender lo que el autor sugiere sin decirlo.`,
		tips: [
			rule(`Los pasos de un caso penal`, `En un caso penal el orden es: la policía arrests (detiene) a alguien; la fiscalía charges (acusa) a esa persona de un delito; hay a trial (juicio); el jurado da el verdict (veredicto): guilty o not guilty; si es culpable, el juez da una sentence (condena). Si el jurado decide que no es culpable, el acusado es acquitted (absuelto). Cada palabra es un paso: no las mezcles.`, [[`The police arrested the man and charged him with theft.`, `La policía detuvo al hombre y lo acusó de robo.`, `arrested,charged`], [`The jury acquitted her after a short trial.`, `El jurado la absolvió después de un juicio corto.`, `acquitted`]], [`El jurado decide que no es culpable: the jury ____ him.`, `acquitted`, `charged / sentenced`, `Absolver = acquit. Charge es acusar; sentence es condenar.`], { visual: { kind: `moves`, caption: `Un caso penal, en orden.`, moves: [{ label: `Arrest`, de: [`the police detain someone`] }, { label: `Charge`, de: [`the state accuses him`] }, { label: `Trial`, de: [`lawyers, witnesses, a jury`] }, { label: `Verdict`, de: [`guilty / not guilty`] }, { label: `Sentence`, de: [`only if guilty`] }] } }),
			rule(`Whose y rights: el derecho a algo`, `El texto usa the right to + sustantivo (the right to a lawyer, a fair trial) o the right to + verbo (the right to remain silent). «Derecho a» es the right to, no «right of» ni «right for». También verás una cláusula con whose o which para dar más información de un caso: a man whose petition was accepted.`, [[`Every citizen has the right to a fair trial.`, `Todo ciudadano tiene derecho a un juicio justo.`, `the right to a fair trial`], [`He is a man whose letter changed the law.`, `Es un hombre cuya carta cambió la ley.`, `whose letter`]], [`Es un hombre cuya carta cambió la ley: He is a man ____ letter changed the law.`, `whose`, `who / which`, `Whose = cuyo: indica posesión, y va seguido de un nombre.`]),
			rule(`El tono de un texto histórico: hechos y matices`, `Un buen texto de historia separa los hechos (the Court decided unanimously) de la valoración del autor (Gideon's case shows how hard it can be…). Fíjate en palabras de matiz: some critics say, however, arguably, nevertheless. Pregúntate: ¿esto es un dato o una opinión? ¿Quién lo dice?`, [[`Some critics say that public defenders have too many cases.`, `Algunos críticos dicen que los defensores públicos tienen demasiados casos.`, `Some critics say`], [`The Court decided unanimously, nine votes to zero.`, `El Tribunal decidió por unanimidad, nueve votos a cero.`, `decided unanimously`]], [`«Some critics say…» introduce…`, `una opinión de otros`, `un dato comprobado / una orden`, `Some critics say marca una crítica que no es un hecho comprobado.`], { visual: pairs(`el texto dice…`, `es…`, [[`decided unanimously, nine to zero`, `un hecho`], [`some critics say`, `la opinión de otros`], [`shows how hard it can be`, `la opinión del autor`], [`sentenced him to five years`, `un hecho`]], `Hechos y opiniones en un texto.`) })
		],
		vocab: `a lawyer = abogado
a trial = juicio
a jury = jurado
a verdict = veredicto
a sentence = condena
a petition = petición, recurso
a burglary = robo con allanamiento
a defendant = acusado
a public defender = defensor público
the Constitution = la Constitución
a justice = magistrado del Tribunal Supremo
to acquit = absolver`,
		remember: [`Arrest → charge → trial → verdict → sentence. Acquit = absolver.`, `The right to + sustantivo o verbo. Some critics say: opinión, no hecho.`],
		exam: EXAM_READ,
		passageTitle: 'Gideon v. Wainwright',
		text: `In June 1961, someone broke into a pool hall in Panama City, Florida. A few days later the police arrested Clarence Earl Gideon, a poor man in his fifties who had been in prison before, and charged him with burglary.

At his trial, Gideon asked the judge to appoint a lawyer, because he had no money to hire one. The judge said no. Under Florida law at that time, the state provided a lawyer only to people accused of crimes that could be punished by death. So Gideon defended himself. He questioned the witnesses and spoke to the jury, but he had no legal training. The jury found him guilty, and he was sentenced to five years in prison.

In prison, Gideon read law books in the library. Then he wrote to the Supreme Court of the United States, in pencil, on prison paper, arguing that the Constitution gave him the right to a lawyer. The Court receives thousands of such petitions every year, and it hears very few of them. Gideon's was one of those it accepted. The justices appointed a well-known Washington lawyer, Abe Fortas, to argue the case for him.

On March 18, 1963, the Court decided unanimously, nine votes to zero, that a state must provide a lawyer to any poor person accused of a serious crime. A fair trial, the justices said, is not possible without one. The decision overruled an earlier case, Betts v. Brady, from 1942.

Gideon got a new trial in Florida. This time he had a lawyer, who questioned the witnesses carefully, and the jury acquitted him after only about an hour. His case changed the country: states had to build systems of public defenders, lawyers paid by the government to defend people who cannot pay. Some critics say, however, that many public defenders have too many cases and too little time. Gideon's story shows what a right is, and how hard it can be to make it real.`,
		tr: `En junio de 1961, alguien entró a robar en un salón de billar de Panama City, Florida. Unos días después la policía detuvo a Clarence Earl Gideon, un hombre pobre de unos cincuenta años que ya había estado en prisión, y lo acusó de robo con allanamiento.

En su juicio, Gideon le pidió al juez que le asignara un abogado, porque no tenía dinero para contratar uno. El juez dijo que no. Según la ley de Florida de aquella época, el estado solo daba abogado a las personas acusadas de delitos que podían castigarse con la muerte. Así que Gideon se defendió solo. Interrogó a los testigos y habló al jurado, pero no tenía formación jurídica. El jurado lo declaró culpable y lo condenaron a cinco años de prisión.

En la cárcel, Gideon leía libros de derecho en la biblioteca. Luego escribió al Tribunal Supremo de Estados Unidos, a lápiz y en papel de la prisión, y sostuvo que la Constitución le daba derecho a un abogado. El Tribunal recibe miles de peticiones así cada año y examina muy pocas. La de Gideon fue una de las que aceptó. Los magistrados nombraron a un conocido abogado de Washington, Abe Fortas, para defender el caso.

El 18 de marzo de 1963, el Tribunal decidió por unanimidad, nueve votos a cero, que un estado debe dar un abogado a toda persona pobre acusada de un delito grave. Según los magistrados, un juicio justo no es posible sin abogado. La decisión anuló un caso anterior, Betts contra Brady, de 1942.

Gideon obtuvo un nuevo juicio en Florida. Esta vez tuvo abogado, que interrogó con cuidado a los testigos, y el jurado lo absolvió después de solo una hora más o menos. Su caso cambió el país: los estados tuvieron que crear sistemas de defensores públicos, abogados pagados por el gobierno para defender a quienes no pueden pagar. Algunos críticos dicen, sin embargo, que muchos defensores públicos tienen demasiados casos y poco tiempo. La historia de Gideon muestra lo que es un derecho y lo difícil que puede ser hacerlo real.`,
		q: `Where did the crime happen? | *at a pool hall in Panama City | at a bank in Miami | at a store in Tallahassee || «…someone broke into a pool hall in Panama City, Florida.» || ¿Dónde ocurrió el delito?
What did Gideon ask the judge for? | a shorter sentence | *a lawyer paid by the state | a different judge || «Gideon asked the judge to appoint a lawyer, because he had no money to hire one.» || ¿Qué le pidió Gideon al juez?
Why did the judge say no? | Gideon already had a lawyer. | The trial was too short. | *Florida gave a free lawyer only in cases that could lead to the death penalty. || «…the state provided a lawyer only to people accused of crimes that could be punished by death.» || ¿Por qué dijo que no el juez?
What was Gideon's sentence after the first trial? | a fine of five thousand dollars | five days in jail | *five years in prison || «…he was sentenced to five years in prison.» || ¿Cuál fue la condena de Gideon después del primer juicio?
Who defended Gideon in the first trial? | *himself | a public defender | Abe Fortas || «So Gideon defended himself.» || ¿Quién defendió a Gideon en el primer juicio?
How did Gideon write to the Supreme Court? | on a typewriter | *in pencil, on prison paper | in a long letter to the president || «…he wrote to the Supreme Court… in pencil, on prison paper…» || ¿Cómo escribió Gideon al Tribunal Supremo?
What does «it hears very few of them» suggest about Gideon's petition? | The Court read all of them. | *Being accepted was unusual, so his case was exceptional. | Most petitions are about lawyers. || Si casi ninguna se acepta, que aceptaran la suya fue algo raro. || ¿Qué sugiere «it hears very few of them» sobre la petición de Gideon?
How did the justices vote? | five to four | seven to two | *nine to zero || «…decided unanimously, nine votes to zero…» || ¿Cómo votaron los magistrados?
What did the Court decide in 1963? | *A state must give a lawyer to a poor person accused of a serious crime. | Only the federal government must give lawyers. | Every defendant must pay for a lawyer. || «…a state must provide a lawyer to any poor person accused of a serious crime.» || ¿Qué decidió el Tribunal en 1963?
What does «A fair trial is not possible without one» show about the Court's view? | Trials are not necessary. | *A person without a lawyer cannot defend himself well against the state. | Lawyers are too expensive. || El Tribunal piensa que sin abogado no hay un juicio justo. || ¿Qué muestra «A fair trial is not possible without one» sobre la opinión del Tribunal?
What happened at the second trial? | He was found guilty again. | The case was dropped. | *The jury acquitted him after about an hour. || «…the jury acquitted him after only about an hour.» || ¿Qué pasó en el segundo juicio?
What did Gideon's case change? | *States had to build systems of public defenders. | Judges were no longer needed. | Juries were abolished. || «…states had to build systems of public defenders…» || ¿Qué cambió el caso de Gideon?
Why does the writer say that the new lawyer «questioned the witnesses carefully»? | Gideon was angry. | *To show how much a lawyer's help matters. | The first lawyer was careless. || El autor contrasta: sin abogado fue condenado; con abogado, absuelto en una hora. || ¿Por qué dice el autor que el nuevo abogado «questioned the witnesses carefully»?
What does the writer suggest in the last sentence? | *A right on paper can be hard to make real in practice. | Public defenders do not work. | Gideon's case was not important. || «…how hard it can be to make it real», después de la crítica de que hay demasiados casos. || ¿Qué sugiere el autor en la última frase?`
	}),
	fill('en_b2_2_law', 'The law', {
		covers: ['enb22.law', 'enb22.vocabulary'],
		hook: `«Sentencia» no es sentence, «demandar» no es demand y «evidencia» no se cuenta en plural. El vocabulario de la ley está lleno de palabras que se parecen al español pero que en inglés significan otra cosa.`,
		intro: `Aquí está el vocabulario básico de un caso en un tribunal estadounidense, en cuatro grupos: las personas (a lawyer o attorney, a judge, a witness, the jury, the defendant), el proceso (a trial, to sue, to charge, the verdict), los castigos (a fine, a sentence, prison) y los derechos (the right to a lawyer, the right to remain silent). Los falsos amigos son lo más difícil: to sue es demandar (to demand es exigir); a sentence es la condena (la sentencia del juez es a ruling o a verdict, según el caso); evidence es incontable. En Estados Unidos, lawyer es el término general y attorney suena un poco más formal.`,
		recall: [`Ya sabes the police, a crime, arrest y police station.`, `Hoy: a lawyer / attorney, a trial, a jury, guilty, a witness, a fine, sue, the verdict, the right to.`],
		tips: [
			rule(`Las personas del tribunal`, `A lawyer y an attorney son el abogado (attorney suena algo más formal en Estados Unidos). The judge dirige el juicio. A witness es alguien que vio algo y lo cuenta. The jury son los ciudadanos que deciden si el acusado es culpable (se trata como un grupo: en inglés americano, the jury has decided). The defendant es la persona acusada. A juror es una persona del jurado.`, [[`The attorney asked the witness a difficult question.`, `La abogada le hizo una pregunta difícil al testigo.`, `attorney,witness`], [`The jury listened to the defendant for two hours.`, `El jurado escuchó al acusado durante dos horas.`, `jury,defendant`]], [`Una persona que forma parte del jurado es a ____.`, `juror`, `witness / defendant`, `Un miembro del jurado: juror. Witness es testigo; defendant es el acusado.`], { visual: pairs(`en español`, `en inglés`, [[`abogado`, `lawyer / attorney`], [`testigo`, `witness`], [`jurado`, `jury`], [`acusado`, `defendant`]], `Cuatro personas de un juicio.`) }),
			rule(`El proceso: trial, sue, charge, verdict`, `A trial es un juicio (no «un trial»: la palabra es trial). Sue es demandar a alguien por dinero en un caso civil: sue the company. Charge es acusar de un delito: charge him with theft. Verdict es el veredicto del jurado (guilty o not guilty). Cuidado: «demand» significa exigir, no demandar en un tribunal.`, [[`They are going to sue the airline for the lost luggage.`, `Van a demandar a la aerolínea por el equipaje perdido.`, `sue`], [`The verdict surprised everyone in the courtroom.`, `El veredicto sorprendió a todos en la sala.`, `verdict`]], [`Exigir una disculpa: to ____ an apology.`, `demand`, `sue / charge`, `Demand = exigir. Para demandar en un tribunal se dice sue; charge es acusar de un delito.`], { trap: `El español dice «demandar» y muchos escriben to demand the company. En inglés se dice to sue; to demand es exigir.` }),
			rule(`Castigos: fine y sentence`, `A fine es una multa: pay a fine. A sentence es la condena que da el juez: a three-year sentence; el verbo es sentence someone to prison. «Sentencia» en el sentido de resolución del tribunal se dice a ruling o a verdict. Evidence (pruebas) es incontable: some evidence, no evidences. Y fine también es un adjetivo («bien»): no lo confundas.`, [[`He paid a fine of two hundred dollars.`, `Pagó una multa de doscientos dólares.`, `a fine`], [`The judge sentenced her to six months in prison.`, `La jueza la condenó a seis meses de prisión.`, `sentenced`]], [`Pagar una multa: to pay a ____.`, `fine`, `sentence / verdict`, `La multa se llama fine; sentence es la condena del juez.`], { visual: pairs(`inglés`, `español`, [[`a fine`, `una multa`], [`a sentence`, `una condena`], [`a verdict`, `un veredicto`], [`evidence (sin plural)`, `pruebas, evidencia`]], `Cuatro palabras que se confunden con «sentencia».`) }),
			rule(`The right to…`, `«Derecho a» es the right to + sustantivo o verbo: the right to a lawyer, the right to vote, the right to remain silent. Y los verbos de la acusación llevan sus preposiciones: be charged with (acusado de), be found guilty of (declarado culpable de), be sentenced to (condenado a).`, [[`Everyone has the right to vote at eighteen.`, `Todos tienen derecho a votar a los dieciocho.`, `the right to vote`], [`He was found guilty of fraud and sentenced to two years.`, `Lo declararon culpable de fraude y lo condenaron a dos años.`, `guilty of,sentenced to`]], [`Lo acusaron de incendio provocado: He was charged ____ arson.`, `with`, `of / for`, `Be charged with + delito.`])
		],
		remember: [`Lawyer / attorney, judge, witness, jury, defendant. Sue = demandar; charge = acusar de un delito.`, `Fine = multa; sentence = condena; evidence sin plural. The right to + sustantivo o verbo.`],
		vocab: `a lawyer = abogado
an attorney = abogado (más formal)
a judge = juez
a witness = testigo
a fine = multa
a courtroom = sala del tribunal
a crime = delito
evidence = pruebas
a lawsuit = demanda
a ruling = resolución del juez
a prison = prisión
a right = derecho`,
		table: { columns: [`palabra`, `significa`, `ejemplo`], rows: [[`sue`, `demandar`, `sue the company`], [`charge`, `acusar de un delito`, `charged with theft`], [`a verdict`, `veredicto`, `a guilty verdict`], [`a sentence`, `condena`, `a five-year sentence`], [`a fine`, `multa`, `pay a fine`], [`the right to`, `derecho a`, `the right to vote`]] },
		context: [`The attorney called a witness to the stand. The defendant was charged with theft, and the jury listened for three days. The verdict was guilty, so the judge gave him a fine and a short sentence. Everyone has the right to a lawyer, and the company that lost the case was also sued.`, `La abogada llamó a un testigo al estrado. El acusado fue acusado de robo y el jurado escuchó durante tres días. El veredicto fue «culpable», así que el juez le impuso una multa y una condena corta. Todos tienen derecho a un abogado, y la empresa que perdió el caso también fue demandada.`],
		mistakes: [[`She wants to demand the company for the damage.`, `She wants to sue the company for the damage.`, `Demandar en un tribunal es sue; demand es exigir.`], [`The police found many evidences.`, `The police found a lot of evidence.`, `Evidence es incontable: no lleva -s ni a.`], [`He was charged of theft.`, `He was charged with theft.`, `Con un delito se usa charged with.`]],
		s: `After the car accident, she decided to ____ the company for a million dollars. | sue | judge, fine, convict | Después del accidente de carro, decidió demandar a la empresa por un millón de dólares. | Demandar a una empresa por dinero: sue.
The twelve citizens of the ____ discussed the case for two days. | jury | verdict, witness, fine | Los doce ciudadanos del jurado discutieron el caso durante dos días. | El grupo de ciudadanos que decide la culpabilidad: the jury.
The jury will announce its ____ tomorrow morning: guilty or not guilty. | verdict | trial, fine, attorney | El jurado anunciará su veredicto mañana en la mañana: culpable o no culpable. | Lo que decide el jurado: el verdict.
A ____ saw the robbery from her window and told the police what she had seen. | witness | lawyer, judge, jury | Una testigo vio el robo desde su ventana y le contó a la policía lo que había visto. | La persona que vio algo y lo cuenta: a witness.
He was ordered to pay a ____ of two hundred dollars for parking in front of a fire hydrant. | fine | sentence, verdict, trial | Le ordenaron pagar una multa de doscientos dólares por estacionarse frente a un hidrante. | La multa se llama a fine.
The judge gave him a ____ of three years in prison. | sentence | verdict, fine, charge | El juez le impuso una condena de tres años de prisión. | Tres años de prisión: a sentence.
The police ____ him with robbery after they found the stolen watch in his car. | charged | sued, judged, fined | La policía lo acusó de robo después de encontrar el reloj robado en su carro. | Acusar de un delito: charge … with.
He pleaded ____ and said he had not been in the city that night. | not guilty | guilty, sentenced, charged | Se declaró inocente y dijo que no había estado en la ciudad esa noche. | Si niega haber estado ahí: pleaded not guilty.
Everyone has the right ____ a lawyer if they cannot afford one. | to | for, of, at | Todos tienen derecho a un abogado si no pueden pagar uno. | El derecho a algo: the right to.
You have the right to remain ____. Anything you say can be used against you. | silent | silence, silently, silenced | Tienes derecho a guardar silencio. Todo lo que digas puede usarse en tu contra. | Después de remain va un adjetivo: silent.
The ____ asked the witness: Where were you at nine o'clock? | lawyer / attorney | jury, fine, verdict | La abogada le preguntó al testigo: ¿Dónde estaba a las nueve? | Quien interroga al testigo es el abogado.
The ____ runs the courtroom and makes sure that everyone follows the rules. | judge | witness, defendant, fine | El juez dirige la sala del tribunal y se asegura de que todos sigan las reglas. | Quien dirige el tribunal: the judge.
The ____ is the person accused of the crime. | defendant | witness, attorney, juror | El acusado es la persona a la que se acusa del delito. | La persona acusada: the defendant.
In the US, the lawyer who works for the government and argues against the defendant is the district ____. | attorney | witness, verdict, fine | En Estados Unidos, el abogado del gobierno que argumenta contra el acusado es el fiscal de distrito. | El fiscal de distrito se dice district attorney.
We could not find enough ____ to prove that he was there. | evidence / proof | proofs, evidences, an evidence | No pudimos encontrar pruebas suficientes para demostrar que estaba ahí. | Evidence y proof son incontables: sin -s ni a.
The case went to ____ in March, and the judge asked both sides to speak. | trial | verdict, fine, sentence | El caso llegó a juicio en marzo y la jueza pidió a las dos partes que hablaran. | Ir a juicio: go to trial.
Because the jury believed the witness, they found the defendant ____. | guilty | sued, fined, judged | Como el jurado creyó al testigo, declaró culpable al acusado. | Se declara a alguien guilty o not guilty.
If you break a contract, the other side can take you to ____. | court | jury, verdict, sentence | Si incumples un contrato, la otra parte puede llevarte a los tribunales. | Llevar a alguien ante la justicia: take someone to court.
The prisoner was ____ after the court found him not guilty. | released / freed | convicted, charged, fined | El preso fue puesto en libertad después de que el tribunal lo declarara no culpable. | No culpable: queda libre, released.
The ____ wore a dark suit and sat next to his lawyer; he looked nervous. | defendant | witness, jury, fine | El acusado llevaba un traje oscuro y se sentó junto a su abogado; parecía nervioso. | Quien se sienta junto a su abogado y es juzgado: the defendant.`
	}),
	listen('en_b2_2_listen_jury', 'After jury duty', {
		covers: ['enb22.law', 'enb22.discourse', 'enb22.quantifiers-2', 'enb22.vocabulary'],
		hook: `En Estados Unidos, una carta oficial puede llegar a tu buzón: estás citado para formar parte de un jurado. Dos amigos se encuentran en una cafetería después de su primer día en el tribunal.`,
		intro: `Una conversación entre Dana y Luis, que acaban de pasar el día en un tribunal como posibles miembros de un jurado (jury duty). Oirás vocabulario de la ley (an attorney, a defendant, a verdict, to dismiss, a juror, guilty) y conectores formales en una charla natural (admittedly, given that, moreover, on the whole, as for). Escucha una vez para saber quién fue elegido y quién no, y otra para entender por qué. Algunas preguntas piden entender lo que los hablantes sugieren sin decirlo.`,
		tips: [
			rule(`Jury duty: cómo se forma un jurado`, `En Estados Unidos se convoca a ciudadanos al azar: son una jury pool. Los abogados les hacen preguntas para saber si pueden ser imparciales (fair, imparcial). Algunos son dismissed (descartados): por ejemplo, si conocen el caso o a alguien implicado. Los elegidos, jurors, deben decidir con los demás y no pueden hablar del caso. Es un servicio cívico y paga muy poco.`, [[`The attorney asked whether any of us could be fair.`, `La abogada preguntó si alguno de nosotros podía ser imparcial.`, `be fair`], [`She was dismissed because she knew the defendant.`, `La descartaron porque conocía al acusado.`, `dismissed`]], [`Una persona descartada del jurado fue ____.`, `dismissed`, `charged / sued`, `Descartar a alguien del jurado: dismiss.`], { visual: { kind: `moves`, caption: `De la carta al jurado.`, moves: [{ label: `Summons`, de: [`a letter arrives`] }, { label: `Pool`, de: [`many people wait`] }, { label: `Questions`, de: [`the attorneys ask`] }, { label: `Selected`, de: [`or dismissed`] }, { label: `Trial`, de: [`jurors decide`] }] } }),
			rule(`Conectores en una conversación`, `En una conversación natural también oyes conectores, pero más suaves: admittedly (es verdad que…), on the whole (en general), as for (en cuanto a), given that (dado que), moreover (y además). Fíjate en su función: ¿añade?, ¿concede?, ¿resume? Eso te dice qué opina el hablante antes de terminar la frase.`, [[`Admittedly, I was bored, but I'm glad I went.`, `Es verdad que me aburrí, pero me alegro de haber ido.`, `Admittedly`], [`As for the money, my boss pays me anyway.`, `En cuanto al dinero, mi jefe me paga igual.`, `As for`]], [`«Admittedly, it was slow, but…» muestra que el hablante…`, `reconoce algo negativo`, `cambia de tema / está de acuerdo con todo`, `Admittedly concede un punto débil antes del but.`]),
			rule(`Todos, cada uno, ninguno: cuántos`, `En el diálogo oirás una cantidad clave: all twelve of us (los doce). Recuerda: neither para dos, none para tres o más; each of + plural lleva verbo singular. Escucha cuántas personas hay para saber si se habla de todos o de algunos.`, [[`All twelve jurors have to agree on the verdict.`, `Los doce miembros del jurado deben ponerse de acuerdo en el veredicto.`, `All twelve jurors`], [`None of the other people in the room knew the defendant.`, `Nadie más en la sala conocía al acusado.`, `None of the other people`]], [`Hay dos abogados y «____ of them» no sabía la respuesta.`, `neither`, `none / each`, `Dos personas: neither of them.`])
		],
		vocab: `jury duty = servicio como jurado
a summons = citación
a juror = miembro del jurado
a courthouse = tribunal (edificio)
to dismiss = descartar, despedir
fair = imparcial, justo
a case = caso
a defendant = acusado
a cousin = primo
a boss = jefe
to discuss = discutir, hablar de
to agree = estar de acuerdo`,
		remember: [`Jury pool → questions → dismissed o selected. Los jurors no pueden hablar del caso.`, `Admittedly concede; on the whole resume; as for cambia de tema; given that da una razón.`],
		exam: EXAM_LISTEN,
		speakers: { Dana: 'female', Luis: 'male' },
		passageTitle: 'After jury duty',
		text: `Dana: So, how was your first day of jury duty?
Luis: Honestly, mostly waiting. Admittedly, I expected more drama. We sat in a big room for three hours before anyone called our names.
Dana: Same here. Then the attorneys started asking questions.
Luis: Right. The defense attorney asked if any of us knew a police officer. Given that my cousin is one, I raised my hand.
Dana: And they sent you home?
Luis: The opposite. The judge asked if I could still be fair, and I said yes. So now I'm juror number seven.
Dana: Well, I was dismissed. I said I had read about the case online, and the attorney thanked me and let me go.
Luis: Lucky. Moreover, you won't lose any money, right?
Dana: As for money, my company pays my full salary for jury duty, so I'm fine. The court pays almost nothing.
Luis: Mine doesn't pay me at all, so I'm worried. Still, I think it matters. On the whole, the system only works if ordinary people take part.
Dana: True. But what if you disagree with the other eleven?
Luis: All twelve of us have to agree on the verdict, so we'll talk until we do. The judge told us not to discuss the case with anyone, not even family.
Dana: Not even whether the defendant looks guilty?
Luis: Not a word! Nice try. Anyway, the trial starts tomorrow at nine, and I have to arrive early.
Dana: Then I'll buy the coffee. You're doing something useful, and I'm just free for the afternoon.
Luis: Thanks. Make it a large one.`,
		tr: `Dana: Entonces, ¿qué tal tu primer día como jurado?
Luis: Sinceramente, casi todo fue esperar. Es verdad que esperaba más acción. Estuvimos en una sala grande tres horas antes de que alguien dijera nuestros nombres.
Dana: A mí me pasó igual. Después los abogados empezaron a hacer preguntas.
Luis: Sí. El abogado de la defensa preguntó si alguno conocía a un policía. Dado que mi primo es policía, levanté la mano.
Dana: ¿Y te mandaron a casa?
Luis: Al contrario. El juez preguntó si aun así podía ser imparcial y dije que sí. Así que ahora soy el jurado número siete.
Dana: Pues a mí me descartaron. Dije que había leído sobre el caso en internet, y el abogado me dio las gracias y me dejó ir.
Luis: Qué suerte. Además, no perderás nada de dinero, ¿verdad?
Dana: En cuanto al dinero, mi empresa me paga el sueldo completo durante el servicio de jurado, así que estoy bien. El tribunal paga casi nada.
Luis: La mía no me paga nada, así que estoy preocupado. Aun así, creo que es importante. En general, el sistema solo funciona si participa la gente común.
Dana: Cierto. ¿Pero y si no estás de acuerdo con los otros once?
Luis: Los doce tenemos que estar de acuerdo en el veredicto, así que hablaremos hasta que lo estemos. El juez nos dijo que no habláramos del caso con nadie, ni siquiera con la familia.
Dana: ¿Ni siquiera si el acusado parece culpable?
Luis: ¡Ni una palabra! Buen intento. En fin, el juicio empieza mañana a las nueve y tengo que llegar temprano.
Dana: Entonces yo invito el café. Tú haces algo útil y yo solo tengo la tarde libre.
Luis: Gracias. Que sea grande.`,
		q: `What did Luis do most of the day? | *He waited. | He spoke in court. | He read a case. || «Honestly, mostly waiting.» || ¿Qué hizo Luis la mayor parte del día?
How long did they wait before anyone called their names? | one hour | *three hours | all day || «We sat in a big room for three hours…» || ¿Cuánto esperaron antes de que llamaran sus nombres?
What did the defense attorney ask? | whether anyone had been to prison | whether anyone was a lawyer | *whether anyone knew a police officer || «The defense attorney asked if any of us knew a police officer.» || ¿Qué preguntó el abogado de la defensa?
Why did Luis raise his hand? | He wanted to leave. | *His cousin is a police officer. | He knew the defendant. || «Given that my cousin is one, I raised my hand.» || ¿Por qué levantó la mano Luis?
What was the result for Luis? | *He was chosen as juror number seven. | He was sent home. | He became the judge. || «So now I'm juror number seven.» || ¿Cuál fue el resultado para Luis?
Why was Dana dismissed? | She was late. | She knew the lawyer. | *She had read about the case online. || «I said I had read about the case online…» || ¿Por qué descartaron a Dana?
What does Luis suggest with «The opposite»? | He wanted to be dismissed. | *Contrary to what Dana thinks, he was not sent home. | He knows the judge. || Dana preguntó si lo mandaron a casa; él responde que pasó lo contrario. || ¿Qué sugiere Luis con «The opposite»?
Why is Dana fine about money? | The court pays her a lot. | She does not work. | *Her company pays her full salary. || «…my company pays my full salary for jury duty…» || ¿Por qué Dana no tiene problema con el dinero?
Why is Luis worried? | His boss is angry. | *His company does not pay him during jury duty. | The court pays too much. || «Mine doesn't pay me at all, so I'm worried.» || ¿Por qué está preocupado Luis?
What does Luis think of jury duty, in general? | It is a waste of time. | *It is important because the system needs ordinary people. | It is only for lawyers. || «On the whole, the system only works if ordinary people take part.» || ¿Qué piensa Luis del servicio como jurado, en general?
How many jurors have to agree on the verdict? | *all twelve | seven | the majority || «All twelve of us have to agree on the verdict…» || ¿Cuántos jurados deben estar de acuerdo en el veredicto?
What did the judge tell the jurors? | to speak to the press | to write down their opinions | *not to discuss the case with anyone || «The judge told us not to discuss the case with anyone, not even family.» || ¿Qué les dijo el juez a los jurados?
What does Luis mean by «Nice try»? | *He knows she wants to learn about the case, and he will not tell her. | He thinks she is a good lawyer. | He wants more coffee. || Dana intenta sacarle información; Luis lo nota y se niega con humor. || ¿Qué quiere decir Luis con «Nice try»?
Why does Dana offer to buy the coffee? | *She thinks his service is more useful than her free afternoon. | She was dismissed from her job. | She lost a bet. || «You're doing something useful, and I'm just free for the afternoon.» || ¿Por qué ofrece Dana pagar el café?`
	}),
	hunt('en_b2_2_hunt_living_room', 'Una casa que ahorra energía', 'quest_b2_2_suchbild', spots(`a radiator = radiador
a bookcase = librería, estante de libros
a dresser = cómoda @ chest of drawers
a desk = escritorio, mesa
a window blind = persiana @ venetian blind
an ironing board = tabla de planchar
a drying rack = tendedero plegable @ clothes airer
an energy-saving bulb = foco ahorrador (bombillo)
a smoke detector = detector de humo
a wind turbine = turbina eólica
a potted plant = planta en maceta
a mason jar = frasco de vidrio con tapa @ preserving jar
a thermometer = termómetro
a watering can = regadera
a wall clock = reloj de pared
a calendar = calendario
a bulletin board = tablero de corcho @ pin board
a tote bag = bolsa de tela @ jute bag
a light switch = interruptor de luz
a piggy bank = alcancía
a candle = vela
an alarm clock = despertador
a throw pillow = cojín @ cushion
a wool blanket = manta de lana
an iron = plancha
a power strip = regleta de enchufes
a laundry basket = canasta de ropa sucia
a fan = ventilador
a doormat = felpudo, tapete de entrada
a vacuum cleaner = aspiradora
a crate of bottles = caja de botellas @ crate of drinks
some old newspapers = periódicos viejos, papel para reciclar @ waste paper`), {
		covers: ['enb22.vocabulary', 'enb22.us-uk'],
		hook: `Un cuarto de estar lleno de cosas para ahorrar energía: un tendedero, un foco ahorrador, hasta una turbina eólica por la ventana. Tócalas todas y aprende cómo las llama un estadounidense, que no siempre dice lo mismo que un inglés.`,
		intro: `Un juego de buscar en una sala de estar de una casa que cuida la energía: la regleta de enchufes, el termómetro, la plancha con su tabla y la ropa secándose al aire. La tarjeta dice «Find a power strip.» y tú tocas la regleta en el dibujo. En la siguiente ronda se esconde el artículo y eliges a, an o some. Varias palabras cambian entre inglés americano y británico: dresser (chest of drawers), window blind (venetian blind), drying rack (clothes airer), bulletin board (pin board), tote bag, throw pillow (cushion). Tocar la pared vacía no cuesta nada.`,
		tips: [
			rule(`a, an o some`, `Se elige por el sonido: an iron, an alarm clock, an energy-saving bulb (vocal); a power strip, a candle, a fan (consonante). Lo que son varias cosas o no se cuenta lleva some: some old newspapers. Para contar el papel se usa a pile of newspapers.`, [[`an iron, a calendar`, `una plancha, un calendario`, `an iron,a calendar`], [`some old newspapers`, `periódicos viejos`, `some old newspapers`]], [`____ alarm clock`, `an`, `a / some`, `Alarm empieza con sonido de vocal: an alarm clock.`]),
			rule(`Palabras americanas de la casa`, `Americano: dresser (en inglés británico se oye más chest of drawers), window blind (venetian blind), drying rack (clothes airer), bulletin board (pin board), tote bag, throw pillow (cushion), mason jar (preserving jar), vacuum cleaner (el aparato se llama también a vacuum). Dos nombres juntos: el primero va en singular: a power strip, a light switch, a wall clock.`, [[`a dresser, a drying rack`, `una cómoda, un tendedero`, `a dresser,a drying rack`], [`a throw pillow`, `un cojín`, `throw pillow`]], [`La cómoda de cajones, en inglés americano, es a…`, `dresser`, `airer / strip`, `En Estados Unidos: dresser; chest of drawers se oye más en inglés británico.`]),
			rule(`Ahorrar energía: frases útiles`, `Para hablar de cómo ahorrar en casa: turn off the light, unplug the charger, save energy, lower the heat. Con la regla del zero conditional: If you leave a charger plugged in, it keeps using electricity. Con given that: Given that bills are high, we air-dry our clothes.`, [[`If you leave the fan on, it uses electricity.`, `Si dejas el ventilador encendido, gasta electricidad.`, `If you leave the fan on`], [`Given that bills are high, we air-dry our clothes.`, `Dado que las cuentas son altas, secamos la ropa al aire.`, `Given that`]], [`Desenchufar el cargador: ____ the charger.`, `unplug`, `unlock / uncook`, `Desenchufar se dice unplug (un- = lo contrario).`], { visual: pairs(`quieres decir`, `inglés`, [[`apagar la luz`, `turn off the light`], [`desenchufar`, `unplug`], [`ahorrar energía`, `save energy`], [`secar la ropa al aire`, `air-dry the clothes`]], `Cuatro formas de ahorrar.`) })
		],
		remember: [`a + consonante, an + vocal; some old newspapers. Americano: dresser, window blind, drying rack, bulletin board, tote bag, throw pillow.`, `Turn off, unplug, save energy, air-dry. Given that + razón.`]
	}),
	fill('en_b2_2_noun_phrases', 'Noun phrases and compound nouns', {
		covers: ['enb22.noun-phrases'],
		hook: `En español dices «una parada de autobús», «un viaje de tres horas» y «conducir de noche es peligroso». En inglés el orden se invierte y la preposición casi desaparece: a bus stop, a three-hour drive, Driving at night is dangerous.`,
		intro: `Un grupo nominal (noun phrase) es un nombre con todo lo que lo acompaña. En inglés se construye de tres maneras que un hispanohablante suele evitar. La primera es juntar dos sustantivos: el segundo es lo principal y el primero lo describe (a coffee shop es una cafetería: el primer nombre dice de qué clase es). La segunda es el sustantivo con número y guion: a ten-page report; ahí el nombre va en singular. La tercera es el gerundio como sujeto: Swimming is good for you. Además, of y 's no se reparten al azar: of para cosas, 's para personas, animales y tiempo. Con esto tus frases suenan menos a traducción.`,
		recall: [`Ya sabes el posesivo 's, a cup of tea y el gerundio después de una preposición.`, `Hoy: a three-hour drive, a bus stop, the roof of the house, Driving at night is …`],
		tips: [
			rule(`Dos sustantivos juntos: a bus stop`, `En inglés puedes poner un sustantivo delante de otro. El último es lo principal y el primero lo describe, y va siempre en singular: a bus stop (una parada de autobús), a coffee shop, a traffic jam. Es el orden contrario al español, que usa «de»: parada de autobús. En una frase así el acento cae en la primera palabra: BUS stop. No se dice a stop of bus, ni a buses stop.`, [[`We met at the train station near the airport.`, `Nos vimos en la estación de tren cerca del aeropuerto.`, `train station,airport`], [`She works in a bookstore on Main Street.`, `Trabaja en una librería de la calle Main.`, `bookstore`]], [`Una caja de cartón se dice a cardboard ____.`, `box`, `boxes / of box`, `El sustantivo principal va al final y en singular: a cardboard box.`], { trap: `El español pone el sustantivo principal primero («parada de autobús»). En inglés va último: a bus stop, nunca a stop bus.`, visual: pairs(`en español`, `en inglés`, [[`una parada de autobús`, `a bus stop`], [`una tienda de café`, `a coffee shop`], [`un embotellamiento`, `a traffic jam`], [`una caja de zapatos`, `a shoe box`]], `El nombre principal va al final.`) }),
			rule(`Número + sustantivo: a three-hour drive`, `Con un número y una medida, el inglés forma un adjetivo con guiones y el nombre va en singular: a three-hour drive (un viaje de tres horas), a ten-page report, a five-year-old boy, a two-week vacation. La forma con plural solo se usa en la otra estructura: The drive takes three hours. Dentro del guion no se pone -s.`, [[`It was a six-hour flight with no meal.`, `Fue un vuelo de seis horas sin comida.`, `six-hour flight`], [`They have a two-year-old daughter.`, `Tienen una hija de dos años.`, `two-year-old`]], [`Una reunión de cuarenta minutos: a forty-____ meeting.`, `minute`, `minutes / of minutes`, `Con número y guion, el nombre va en singular: forty-minute.`], { visual: { kind: `bracket`, columns: [`con guiones`, `sin guiones`], hot: [0], caption: `Un singular con guion; un plural con verbo.`, rows: [{ cells: [`a three-hour drive`, `The drive takes three hours.`], en: `un viaje de tres horas` }, { cells: [`a ten-page report`, `The report has ten pages.`], en: `un informe de diez páginas` }, { cells: [`a five-year-old boy`, `The boy is five years old.`], en: `un niño de cinco años` }] } }),
			rule(`Of o 's: cosas y personas`, `Para cosas se usa of: the roof of the house, the end of the movie, a piece of advice. Para personas y animales, 's: my sister's car, the dog's bowl. El 's también va con el tiempo: today's news, a week's vacation, yesterday's game. Una combinación útil: a friend of mine (un amigo mío), con of + posesivo.`, [[`The roof of the school leaks when it rains.`, `El techo de la escuela gotea cuando llueve.`, `The roof of the school`], [`We read yesterday's newspaper at breakfast.`, `Leímos el periódico de ayer durante el desayuno.`, `yesterday's newspaper`]], [`El teléfono de mi jefa: my ____ phone.`, `boss's`, `boss / bosses`, `Una persona poseedora: 's.`]),
			rule(`El gerundio como sujeto`, `Un verbo en -ing puede ser el sujeto de la frase: Driving at night is tiring; Learning a language takes time. Equivale al infinitivo del español («Conducir de noche es cansado»). Va con verbo singular, aunque haya varias acciones. En inglés no se usa el infinitivo en esa posición con la misma frecuencia: To drive at night is tiring suena formal y poco habitual.`, [[`Swimming every morning keeps me fit.`, `Nadar todas las mañanas me mantiene en forma.`, `Swimming`], [`Eating late makes it hard to sleep.`, `Cenar tarde hace difícil dormir.`, `Eating late makes`]], [`____ is my favorite hobby.`, `Cooking`, `Cook / Cooked`, `El sujeto de la frase es un gerundio: Cooking.`])
		],
		remember: [`Dos sustantivos: el principal va último y en singular (a bus stop). Número + nombre con guion y sin -s (a ten-page report).`, `Of para cosas, 's para personas y tiempo. El gerundio como sujeto lleva verbo singular.`],
		vocab: `a report = informe
a flight = vuelo
a delay = retraso
advice = consejo
a roof = techo
a jam = embotellamiento
a bookstore = librería
a station = estación
a bottle opener = abridor de botellas
a speech = discurso
a vacation = vacaciones
news = noticias`,
		table: { columns: [`estructura`, `ejemplo`, `significa`], rows: [[`sustantivo + sustantivo`, `a bus stop`, `parada de autobús`], [`número-sustantivo`, `a three-hour drive`, `viaje de tres horas`], [`of`, `the end of the story`, `el final de la historia`], [`'s`, `my sister's car`, `el carro de mi hermana`], [`-ing sujeto`, `Driving is tiring.`, `Conducir es cansado.`]] },
		context: [`It was a three-hour drive to the coast, and Driving in the dark is tiring. We stopped at a coffee shop near a bus stop and read yesterday's newspaper. A friend of mine says the end of the road is beautiful.`, `Fue un viaje de tres horas hasta la costa, y conducir en la oscuridad cansa. Paramos en una cafetería cerca de una parada de autobús y leímos el periódico de ayer. Un amigo mío dice que el final del camino es hermoso.`],
		mistakes: [[`It was a three hours drive.`, `It was a three-hour drive.`, `Con número y guion, el nombre va en singular: three-hour.`], [`I waited at the stop of bus.`, `I waited at the bus stop.`, `El sustantivo principal va al final: bus stop.`], [`Drive at night is dangerous.`, `Driving at night is dangerous.`, `El sujeto necesita el gerundio: Driving.`]],
		s: `We took a ____ drive to the coast and arrived in time for lunch. | three-hour | three hours, three-hours, three hour | Hicimos un viaje de tres horas hasta la costa y llegamos a tiempo para el almuerzo. | Número + singular con guion: three-hour.
She wrote a ____ report about the accident for the insurance company. | ten-page | ten pages, ten-pages, tenth page | Escribió un informe de diez páginas sobre el accidente para la aseguradora. | Con guion el nombre queda en singular: ten-page.
Is that your ____ dog in our yard? | neighbor's | neighbor, neighbors, of neighbor | ¿Ese es el perro de tu vecino en nuestro jardín? | Una persona poseedora: 's.
A friend ____ mine told me about the job. | of | from, with, at | Un amigo mío me habló del trabajo. | Un amigo mío: a friend of mine.
____ in a choir twice a week has made her more confident. | Singing | Sing, Sang, Sung | Cantar en un coro dos veces a la semana la ha hecho más segura. | El sujeto es un gerundio: Singing.
____ vegetables every day is good for your health. | Eating | Eat, Eaten, Ate | Comer verduras todos los días es bueno para la salud. | Sujeto con gerundio: Eating.
Smoking ____ not allowed in the building. | is | are, were, being | En el edificio no se permite fumar. | El gerundio como sujeto lleva verbo singular: is.
The roof ____ the building leaks every time it rains. | of | from, at, by | El techo del edificio gotea cada vez que llueve. | Con una cosa se usa of: the roof of the building.
____ news was a surprise to everyone at the meeting. | Today's | Today, Todays', Today of | Las noticias de hoy sorprendieron a todos en la reunión. | Un tiempo + sustantivo: 's, today's news.
We booked a hotel ____ at the beach with two beds and a balcony. | room | rooms, of room, room's | Reservamos una habitación de hotel en la playa con dos camas y un balcón. | El sustantivo principal va último y en singular: hotel room.
Let me give you a ____ of advice: always read the contract first. | piece / bit | pieces, advices, number | Déjame darte un consejo: lee siempre el contrato primero. | Advice es incontable: a piece of advice.
It was ____ at the airport, and we missed our connection. | a three-hour delay | - | Hubo un retraso de tres horas en el aeropuerto y perdimos la conexión. | Número + sustantivo singular con guion: a three-hour delay. | tiles: a, three-hour, delay, hours
He works at ____ downtown. | a coffee shop | - | Trabaja en una cafetería del centro. | El sustantivo principal va al final: a coffee shop. | tiles: a, shop, coffee, of
Please read ____ before you decide. | the end of the story | - | Por favor lee el final de la historia antes de decidir. | Cosa + of + cosa: the end of the story. | tiles: the end, of, the story, from
A ____ is a tool that you use to take the cap off a bottle. | bottle opener | opener bottle, bottle's opener, opener of bottle | Un abridor de botellas es una herramienta que usas para quitar la tapa de una botella. | El nombre principal va último: bottle opener.
Walking alone at night ____ dangerous in some cities. | can be | are, be, being | Caminar solo de noche puede ser peligroso en algunas ciudades. | Gerundio como sujeto + verbo singular: can be.
____ a language takes years of practice. | Learning | Learn, Learned, To learning | Aprender un idioma exige años de práctica. | Como sujeto, un gerundio: Learning.
He gave a ____ speech, and nobody was bored. | five-minute | five-minutes, five minutes, five minute | Dio un discurso de cinco minutos y nadie se aburrió. | Número + singular con guion: five-minute.
She is a ____ girl with a very good memory. | seven-year-old | seven years old, seven-years-old, seven year old | Es una niña de siete años con muy buena memoria. | Antes de un nombre, se usa seven-year-old, con guiones y sin -s.
I need a ____ rest after all this work. | week's | weeks, week, weeks' | Necesito una semana de descanso después de todo este trabajo. | Un tiempo con 's: a week's rest.`
	}),
	fill('en_b2_2_word_formation', 'Word formation: over-, mis-, -ize, -ship', {
		covers: ['enb22.word-formation-2'],
		hook: `Si sabes «subestimar», «malentender» y «liderazgo», ya sabes la mitad de estas palabras: en inglés se forman con el mismo método, solo que con piezas diferentes: under-estimate, mis-understand, leader-ship.`,
		intro: `Una palabra nueva suele ser una vieja con una pieza delante (prefijo) o detrás (sufijo). En B1 viste un-, dis-, im-, -tion, -ment y -ness. Hoy ocho piezas más: over- (demasiado) y under- (muy poco), mis- (mal, por error), re- (otra vez), -ize y -ify (hacer algo: modernize, simplify) y -hood y -ship (el estado o la relación: childhood, friendship). Si reconoces la pieza, adivinas el sentido de palabras que no habías visto, y sabes qué clase de palabra es: un verbo, un sustantivo o un adjetivo. En inglés americano el sufijo es -ize (en inglés británico a veces -ise).`,
		recall: [`Ya sabes unhappy, disagree, impossible, information, development y kindness.`, `Hoy: over-, under-, mis-, re-, -ize, -ify, -hood, -ship.`],
		tips: [
			rule(`Over- y under-: demasiado y muy poco`, `Over- indica demasiado: overcook (cocer de más), overload, overestimate (calcular por encima). Under- indica muy poco: undercook, underpay, underestimate (calcular por debajo). Son verbos, adjetivos o sustantivos según la palabra base: overtired, underpaid. Cuidado: underestimate no es lo mismo que «no estimar»: es creer que algo es menor de lo que es.`, [[`She was overtired and fell asleep at once.`, `Estaba agotada y se durmió enseguida.`, `overtired`], [`The chicken was undercooked, so we sent it back.`, `El pollo estaba crudo por dentro, así que lo devolvimos.`, `undercooked`]], [`Creer que algo es más grande o difícil de lo que es: ____ the problem.`, `overestimate`, `underestimate / reestimate`, `Sobrestimar = overestimate: creer que algo es mayor de lo que es.`], { visual: pairs(`prefijo`, `idea`, [[`over-`, `demasiado (overload)`], [`under-`, `muy poco (underpaid)`], [`mis-`, `mal, por error (misread)`], [`re-`, `otra vez (rebuild)`]], `Cuatro prefijos del nivel.`) }),
			rule(`Mis- y re-: error y repetición`, `Mis- significa que algo se hace mal o por error: misunderstand (malentender), misread, mislead (engañar), misspell. Re- significa otra vez: rebuild (reconstruir), rewrite, reconsider, restart. No siempre se escribe con guion: reread, reopen. Un titular misleading es el que da una idea equivocada.`, [[`I misspelled her name on the invitation.`, `Escribí mal su nombre en la invitación.`, `misspelled`], [`She wants to reread the contract before signing.`, `Quiere releer el contrato antes de firmar.`, `reread`]], [`Pensar otra vez una oferta: ____ the offer.`, `reconsider`, `misconsider / overconsider`, `Re- = otra vez: reconsider.`]),
			rule(`-ize y -ify: hacer algo`, `Los sufijos -ize y -ify forman verbos con el sentido de «convertir en» o «hacer»: modernize (hacer moderno), organize, simplify (hacer simple), clarify (aclarar), identify. Se escribe -ize en inglés americano (en el británico, a menudo -ise). Cambian la clase de palabra: simple es un adjetivo; simplify es un verbo.`, [[`We plan to modernize the old factory.`, `Planeamos modernizar la vieja fábrica.`, `modernize`], [`Can you clarify what you mean?`, `¿Puedes aclarar qué quieres decir?`, `clarify`]], [`Comprobar que un dato es verdad: to ____ a fact.`, `verify`, `verize / vership`, `Verdadero → comprobar: verify, con el sufijo -ify.`], { visual: pairs(`palabra base`, `verbo con el sufijo`, [[`modern`, `modernize`], [`simple`, `simplify`], [`clear`, `clarify (cambia la raíz)`], [`organ`, `organize`]], `Sufijos que forman verbos.`) }),
			rule(`-hood y -ship: estados y relaciones`, `Los sufijos -hood y -ship forman sustantivos. -hood habla de un período o de una condición: childhood (la niñez), adulthood, neighborhood (el barrio). -ship habla de una relación, un estado o una habilidad: friendship (amistad), leadership (liderazgo), membership (afiliación), partnership. No se pueden intercambiar: no se dice friendhood.`, [[`Adulthood brings new responsibilities.`, `La edad adulta trae nuevas responsabilidades.`, `Adulthood`], [`A scholarship paid for her studies.`, `Una beca pagó sus estudios.`, `scholarship`]], [`Una asociación entre dos empresas es a ____.`, `partnership`, `partnerhood / partnerize`, `Una relación o asociación: sufijo -ship, partnership.`])
		],
		remember: [`Over- = demasiado; under- = muy poco; mis- = mal; re- = otra vez.`, `-ize y -ify forman verbos (modernize, simplify); -hood y -ship, sustantivos (childhood, leadership).`],
		vocab: `a factory = fábrica
an invitation = invitación
the rice = el arroz
a headline = titular
the club = el club
a member = miembro
a form = formulario
a village = pueblo
a photo = foto
a package = paquete
a project = proyecto
the data = los datos`,
		table: { columns: [`pieza`, `idea`, `ejemplo`], rows: [[`over-`, `demasiado`, `overcooked`], [`under-`, `muy poco`, `underpaid`], [`mis-`, `mal`, `misunderstand`], [`re-`, `otra vez`, `rebuild`], [`-ize / -ify`, `hacer…`, `modernize, simplify`], [`-hood / -ship`, `estado, relación`, `childhood, friendship`]] },
		context: [`I misread the email and overestimated the time. The company underpaid its staff, so it will reorganize and modernize the office. Her leadership and our friendship started in childhood.`, `Leí mal el correo y calculé de más el tiempo. La empresa pagaba poco a su personal, así que reorganizará y modernizará la oficina. Su liderazgo y nuestra amistad empezaron en la niñez.`],
		mistakes: [[`She underestimated the problem, so she paid too much attention.`, `She underestimated the problem, so she paid too little attention.`, `Underestimate es creer que algo es menor; la consecuencia es poca atención.`], [`Their friendhood lasted fifty years.`, `Their friendship lasted fifty years.`, `La relación entre amigos es friendship (-ship).`], [`We want to simplicize the form.`, `We want to simplify the form.`, `Con simple, el verbo es simplify (-ify).`]],
		s: `I'm sorry, I ____ your message and thought the meeting was on Monday. | misread | unread, overread, misreads | Lo siento, leí mal tu mensaje y pensé que la reunión era el lunes. | Una lectura equivocada: mis- + read.
The soup was ____: the vegetables were soft and mushy. | overcooked | undercooked, uncooked, miscooked | La sopa estaba pasada de cocción: las verduras estaban blandas y deshechas. | Blandas de más: cocidas demasiado, overcooked.
Nurses and teachers are often ____ for the long hours they work. | underpaid | overpaid, repaid, mispaid | Las enfermeras y los maestros suelen cobrar poco por las muchas horas que trabajan. | Pagados de menos: underpaid.
Don't ____ the journey: it is a very long way, and you need to leave early. | underestimate | overestimate, misestimate, reestimate | No subestimes el viaje: es muy largo y tienes que salir temprano. | Creer que es más corto es un error: underestimate.
The city plans to ____ the old bridge after the flood. | rebuild | misbuild, underbuild, unbuild | La ciudad planea reconstruir el viejo puente después de la inundación. | Construir de nuevo: re- + build.
We want to ____ the instructions so that anyone can follow them. | simplify | simplize, simplyfy, simplen | Queremos simplificar las instrucciones para que cualquiera pueda seguirlas. | Simple + -ify = simplify.
The company wants to ____ its offices with new computers and faster internet. | modernize | modernify, modernhood, modernship | La empresa quiere modernizar sus oficinas con computadoras nuevas e internet más rápido. | Modern + -ize = modernize.
His ____ was spent in a small village near the coast. | childhood | childship, childize, childify | Su niñez transcurrió en un pueblo pequeño cerca de la costa. | Un período de la vida: -hood, childhood.
Their ____ lasted more than fifty years, until the end of their lives. | friendship | friendhood, friendize, friendify | Su amistad duró más de cincuenta años, hasta el final de sus vidas. | Una relación: -ship, friendship.
She showed great ____ when the company was in trouble, and everyone followed her. | leadership | leaderhood, leadize, leaderify | Mostró gran liderazgo cuando la empresa tuvo problemas, y todos la siguieron. | Una cualidad de quien guía: -ship, leadership.
The headline was ____: the story said the opposite of what the article explained. | misleading | overleading, underleading, releading | El titular era engañoso: la noticia decía lo contrario de lo que explicaba el artículo. | Que da una idea equivocada: mis- + lead, misleading.
She decided to ____ the email because it sounded rude. | rewrite | unwrite, miswrite, rewritten | Decidió reescribir el correo porque sonaba grosero. | Escribirlo otra vez: re- + write.
The product was ____: it cost far more than it was worth. | overpriced | underpriced, repriced, unpriced | El producto tenía un precio excesivo: costaba mucho más de lo que valía. | Precio demasiado alto: over- + priced.
We need to ____ the problem before we can solve it. | clarify | clarity, clarize, clarifies | Tenemos que aclarar el problema antes de poder resolverlo. | Verbo después de need to: clarify.
After the accident, the whole ____ came together to help the family. | neighborhood | neighborship, neighborhoods, neighborize | Después del accidente, todo el barrio se unió para ayudar a la familia. | Un lugar donde viven vecinos: -hood, neighborhood.
Passengers must not ____ the luggage compartment: the plane has a weight limit. | overload | underload, reload, misload | Los pasajeros no deben sobrecargar el compartimento de equipaje: el avión tiene un límite de peso. | Cargar demasiado: over- + load.
Most of the audience ____ the speaker's joke and did not laugh. | misunderstood | disunderstood, overunderstood, reunderstood | Casi todo el público malentendió la broma del orador y no se rió. | No entender bien: mis- + understand.
The ____ of the club costs thirty dollars a year. | membership | memberhood, memberize, memberify | La afiliación al club cuesta treinta dólares al año. | Ser miembro: -ship, membership.
Can you ____ the man in this photo? | identify | identize, identhood, identship | ¿Puedes identificar al hombre de esta foto? | Un verbo después de can: identify.
They had to ____ the whole project because the first plan was wrong. | restart | unstart, misstart, overstart | Tuvieron que reiniciar todo el proyecto porque el primer plan estaba mal. | Empezar otra vez: re- + start.`
	}),
	read('en_b2_2_read_wolves', 'Wolves back in Yellowstone', {
		covers: ['enb22.hedging', 'enb22.discourse', 'enb22.science', 'enb22.vocabulary'],
		hook: `En 1995 un camión llegó a Yellowstone con unos lobos que habían salido de las montañas de Canadá. Era el regreso de un animal que había desaparecido del parque hacía setenta años. Hoy los científicos todavía discuten qué cambió gracias a ellos.`,
		intro: `Un texto sobre un tema en el que los científicos no están de acuerdo. El autor no toma partido: presenta lo que se sabe, lo que se dice y lo que se discute, con las palabras de matiz del nivel (some scientists say, some studies suggest, arguably, probably, to some extent). Es un buen modelo para leer un artículo de ciencia: busca qué es un hecho y qué es una hipótesis, y qué conectores usa el autor para pasar de un argumento a otro (however, moreover, on the other hand). Varias preguntas piden entender lo que el autor sugiere.`,
		tips: [
			rule(`Hechos y matices en un texto científico`, `Un texto científico serio separa lo seguro (the number of wolves rose) de lo probable (it seems that the trees recovered; some studies suggest). Las palabras de matiz son: some scientists say, it seems, arguably, to some extent, tend to, probably. Si el autor escribe «Wolves changed the rivers», afirma; si escribe «Wolves may have changed…», duda. Lee cada frase y pregúntate cuánta seguridad muestra el autor.`, [[`Some studies suggest that the trees have recovered.`, `Algunos estudios sugieren que los árboles se han recuperado.`, `Some studies suggest`], [`It seems that the effect was smaller than expected.`, `Parece que el efecto fue menor de lo esperado.`, `It seems that`]], [`«Arguably, the effect was small» significa que…`, `se puede defender que fue pequeño`, `es un hecho seguro / nadie lo discute`, `Arguably marca algo defendible, no un hecho comprobado.`], { visual: pairs(`el autor escribe…`, `muestra…`, [[`The number of wolves rose.`, `un hecho`], [`It seems that trees recovered.`, `una impresión, con duda`], [`Arguably, the effect was small.`, `una opinión defendible`], [`Wolves changed everything.`, `una afirmación sin matices`]], `Cuánta seguridad muestra cada frase.`) }),
			rule(`Dos lados de un debate`, `En un texto sobre un tema discutido, el autor pasa de un lado al otro con conectores: however (sin embargo), on the other hand (por otro lado), moreover (además), nevertheless (aun así). Después de «some scientists say…» suele venir «however, others doubt…». Fíjate en el orden: primero el argumento, después la objeción, y al final una conclusión prudente (arguably, to some extent).`, [[`Some scientists praise the plan; however, others doubt it.`, `Algunos científicos elogian el plan; sin embargo, otros dudan.`, `however`], [`The park is popular; on the other hand, it is expensive.`, `El parque es popular; por otro lado, es caro.`, `on the other hand`]], [`Para pasar al lado contrario de un debate dices…`, `however, others doubt it`, `moreover, others agree / given that, others agree`, `However introduce la objeción; moreover añadiría un argumento en el mismo sentido.`]),
			rule(`Causas múltiples: also because of, other factors`, `Cuando un fenómeno tiene varias causas, el texto lo dice con also, other factors, partly y because of: Elk numbers also fell because of harsh winters. Un buen lector no atribuye todo a una sola causa. Cuando veas «the reason was…», pregúntate si el texto dice solo una causa o varias.`, [[`The river dried up partly because of the drought.`, `El río se secó en parte por la sequía.`, `partly because of`], [`Other factors also played a role.`, `Otros factores también influyeron.`, `Other factors`]], [`«Elk fell also because of winters» indica que…`, `hay más de una causa`, `los lobos no importan / hay una sola causa`, `Also añade otra causa a la anterior.`])
		],
		vocab: `a wolf = lobo (plural: wolves)
an elk = alce americano
prey = presa
a rancher = ganadero
livestock = ganado
a willow = sauce
an aspen = álamo temblón
a beaver = castor
a drought = sequía
a predator = depredador
to release = soltar, liberar
to doubt = dudar`,
		remember: [`Hechos y matices: some studies suggest, it seems, arguably, to some extent.`, `However y on the other hand pasan al lado contrario; also marca otra causa.`],
		exam: EXAM_READ,
		passageTitle: 'Wolves back in Yellowstone',
		text: `By the 1920s, wolves had disappeared from Yellowstone National Park. Hunters and government agents had killed them for years, because wolves attacked the cattle and sheep of ranchers. For about seventy years the park had no wolves at all. In January 1995, the government brought fourteen gray wolves from Canada to the park, and seventeen more followed in 1996.

The wolves multiplied quickly, and some scientists say they changed the park. Before the wolves returned, there were very many elk, the wolves' main prey, and the elk ate young willow and aspen trees along the rivers. After the wolves came back, the number of elk in the northern part of the park fell. In some places, willows grew taller again, beavers returned, and some studies report more birds that nest in willows. Popular videos go further and claim that wolves even changed the shape of rivers by protecting the trees.

However, other scientists doubt that story. Elk numbers also fell because of harsh winters, a drought, hunting outside the park and other predators, such as bears and cougars. Moreover, a few studies suggest that the recovery of the trees has been uneven and, in many places, limited. Arguably, the truth lies somewhere between the two views: wolves probably had some effect, but it is hard to say exactly how much.

Not every argument is scientific. Ranchers outside the park worry about their animals, and some wolves have killed cattle and sheep. Hunters complain that there are fewer elk. On the other hand, millions of people visit the park each year, and many of them hope to see a wolf. To some extent, the wolf has become the symbol of Yellowstone.

Whatever the final answer, the story shows that bringing back a single animal rarely has a simple result.`,
		tr: `Hacia la década de 1920, los lobos habían desaparecido del Parque Nacional de Yellowstone. Cazadores y agentes del gobierno los habían matado durante años, porque los lobos atacaban el ganado vacuno y las ovejas de los ganaderos. Durante unos setenta años el parque no tuvo ningún lobo. En enero de 1995, el gobierno trajo catorce lobos grises de Canadá al parque, y diecisiete más llegaron en 1996.

Los lobos se multiplicaron rápido y algunos científicos dicen que cambiaron el parque. Antes de su regreso había muchísimos alces, la presa principal de los lobos, y los alces se comían los sauces y álamos jóvenes a orillas de los ríos. Después de que volvieron los lobos, bajó el número de alces en la parte norte del parque. En algunos lugares los sauces volvieron a crecer, regresaron los castores y algunos estudios informan de más aves que anidan en los sauces. Los videos populares van más lejos y afirman que los lobos incluso cambiaron la forma de los ríos al proteger los árboles.

Sin embargo, otros científicos dudan de esa historia. El número de alces también bajó por inviernos duros, una sequía, la caza fuera del parque y otros depredadores, como los osos y los pumas. Además, unos pocos estudios sugieren que la recuperación de los árboles ha sido desigual y, en muchos lugares, limitada. Se puede argumentar que la verdad está en un punto intermedio: probablemente los lobos tuvieron algún efecto, pero es difícil decir cuánto exactamente.

No todos los argumentos son científicos. Los ganaderos de fuera del parque se preocupan por sus animales, y algunos lobos han matado vacas y ovejas. Los cazadores se quejan de que hay menos alces. Por otro lado, millones de personas visitan el parque cada año, y muchas esperan ver un lobo. En cierta medida, el lobo se ha convertido en el símbolo de Yellowstone.

Sea cual sea la respuesta final, la historia muestra que traer de vuelta a un solo animal rara vez tiene un resultado sencillo.`,
		q: `When had wolves disappeared from Yellowstone? | *by the 1920s | in 1995 | in the 1960s || «By the 1920s, wolves had disappeared from Yellowstone National Park.» || ¿Cuándo habían desaparecido los lobos de Yellowstone?
Why had people killed the wolves? | They attacked tourists. | *They attacked ranchers' cattle and sheep. | They ate all the fish. || «…because wolves attacked the cattle and sheep of ranchers.» || ¿Por qué los habían matado?
How many wolves were brought to the park in 1995? | six | *fourteen | thirty-one || «…the government brought fourteen gray wolves from Canada…» || ¿Cuántos lobos se trajeron al parque en 1995?
Where did the wolves come from? | from a zoo | from Alaska | *from Canada || «…brought fourteen gray wolves from Canada…» || ¿De dónde venían los lobos?
What did the elk do before the wolves returned? | *They ate young willow and aspen trees along the rivers. | They protected the trees. | They left the park. || «…the elk ate young willow and aspen trees along the rivers.» || ¿Qué hacían los alces antes de que volvieran los lobos?
What happened to elk numbers in the northern part of the park? | They rose. | *They fell. | They stayed the same. || «…the number of elk in the northern part of the park fell.» || ¿Qué pasó con el número de alces en el norte del parque?
What happened in some places after the wolves came back? | More hunters came. | Fewer birds nested there. | *Willows grew taller and beavers returned. || «In some places, willows grew taller again, beavers returned…» || ¿Qué pasó en algunos lugares cuando volvieron los lobos?
What does the writer imply about the popular videos? | They are always accurate. | *They repeat an idea that may be exaggerated. | They show the rivers changing. || «Popular videos go further and claim…» sugiere una afirmación que va más allá de lo comprobado. || ¿Qué sugiere el autor sobre los videos populares?
What other factors also reduced the elk? | *harsh winters, drought, hunting outside the park and other predators | only the wolves | tourists and traffic || «Elk numbers also fell because of harsh winters, a drought, hunting outside the park…» || ¿Qué otros factores redujeron también a los alces?
What do a few studies suggest about the trees? | They all recovered completely. | *Their recovery has been uneven and often limited. | They were all cut down. || «…the recovery of the trees has been uneven and, in many places, limited.» || ¿Qué sugieren algunos estudios sobre los árboles?
What does «Arguably, the truth lies between the two views» mean? | *The wolves probably had some effect, but how much is unclear. | The wolves had no effect. | The wolves changed everything. || «…wolves probably had some effect, but it is hard to say exactly how much.» || ¿Qué significa «Arguably, the truth lies between the two views»?
Why do ranchers worry? | They want more elk. | They like the wolves. | *Some wolves have killed cattle and sheep. || «…some wolves have killed cattle and sheep.» || ¿Por qué se preocupan los ganaderos?
What is the writer's attitude to the debate? | Wolves were a mistake. | Wolves saved the park. | *It is more complicated than the popular story says. || El autor presenta los dos lados y concluye con prudencia. || ¿Cuál es la actitud del autor ante el debate?
What does the last sentence suggest? | *Bringing back an animal rarely has a simple result. | Reintroductions never work. | Yellowstone is too big for wolves. || «…bringing back a single animal rarely has a simple result.» || ¿Qué sugiere la última frase?`
	}),
	listen('en_b2_2_listen_debate', 'A library debate: should gas leaf blowers be banned?', {
		covers: ['enb22.discourse', 'enb22.hedging', 'enb22.quantifiers-2', 'enb22.vocabulary'],
		hook: `En muchas ciudades estadounidenses el ruido de un soplador de hojas a gasolina ya es un tema político. En una biblioteca se reúne el vecindario para escuchar dos posturas y votar.`,
		intro: `Un debate público en la biblioteca de un pueblo, moderado por Ellen. Raj defiende prohibir los sopladores de hojas de gasolina y Carla, que tiene una pequeña empresa de jardinería, se opone. Oirás los conectores del nivel (admittedly, moreover, nevertheless, given that, on the whole, as for) y matices (tend to, it seems, arguably, to some extent). Escucha una vez para saber qué piensa cada uno y otra para detectar los conectores. Algunas preguntas piden entender qué sugiere cada hablante sin decirlo directamente.`,
		tips: [
			rule(`Cómo se estructura un debate`, `Un debate tiene un orden: el moderador presenta la pregunta, cada lado expone su postura con razones, el otro lado responde (rebuttal) y al final se vota o se busca un acuerdo (compromise). Cada hablante usa conectores: moreover para añadir razones, nevertheless para seguir pese a una objeción, admittedly para ceder un punto. Escucha esas palabras: te dicen en qué parte del argumento estás.`, [[`Admittedly, battery models cost more, but they are quieter.`, `Es verdad que los modelos de batería cuestan más, pero son más silenciosos.`, `Admittedly`], [`Moreover, gas engines produce exhaust.`, `Además, los motores de gasolina producen gases de escape.`, `Moreover`]], [`Cuando un hablante dice «Admittedly, …», está…`, `cediendo un punto`, `cerrando el debate / cambiando de tema`, `Admittedly reconoce una debilidad antes de defender su postura.`], { visual: { kind: `moves`, caption: `Un debate, paso a paso.`, moves: [{ label: `Question`, de: [`the moderator`] }, { label: `For`, de: [`reasons, examples`] }, { label: `Against`, de: [`reasons, examples`] }, { label: `Replies`, de: [`admittedly… but…`] }, { label: `Vote`, de: [`or a compromise`] }] } }),
			rule(`Matices: tend to, it seems, to some extent`, `En un debate real casi nadie dice «siempre». Se matiza: Battery models tend to cost more (suelen costar más), It seems that residents are tired of the noise (parece que…), To some extent, the noise is part of city life (hasta cierto punto). Estas expresiones suavizan una opinión y la hacen más difícil de refutar. Escucha cuántas veces las usa cada hablante.`, [[`Neighbors tend to complain in the morning.`, `Los vecinos suelen quejarse por la mañana.`, `tend to complain`], [`It seems that most people want a compromise.`, `Parece que la mayoría quiere un acuerdo.`, `It seems that`]], [`«Prices tend to rise» significa que…`, `normalmente suben, pero no siempre`, `siempre suben / nunca suben`, `Tend to = suelen, hay excepciones.`]),
			rule(`Cifras y cantidades de una votación`, `Al final de un debate se vota y se cuentan los resultados: forty-one in favor, thirty-eight against, and five abstentions. La mayoría puede ser narrow (estrecha) o clear (clara). Oirás también «a narrow majority» y «abstentions» (los que no votan ni a favor ni en contra). Apunta las cifras con su significado.`, [[`The majority of the audience voted in favor.`, `La mayoría del público votó a favor.`, `The majority of the audience`], [`None of the speakers changed their minds.`, `Ninguno de los oradores cambió de opinión.`, `None of the speakers`]], [`«Sixty in favor, ten against» es una mayoría…`, `clara`, `estrecha / unánime`, `Cincuenta votos de diferencia: una mayoría clara. Unánime sería todos a favor.`])
		],
		vocab: `a leaf blower = soplador de hojas
a ban = prohibición
a landscaper = jardinero profesional
exhaust = gases de escape
noise = ruido
a battery = batería
a compromise = acuerdo mutuo
in favor = a favor
against = en contra
a moderator = moderador
a resident = vecino, residente
a vote = voto`,
		remember: [`Debate: pregunta → a favor → en contra → respuestas → voto o acuerdo.`, `Tend to, it seems, to some extent matizan. Admittedly cede un punto; moreover suma.`],
		exam: EXAM_LISTEN,
		speakers: { Ellen: 'female', Raj: 'male', Carla: 'female' },
		passageTitle: 'A library debate: should gas leaf blowers be banned?',
		text: `Ellen: Welcome, everyone. Tonight's question: should our town ban gas-powered leaf blowers? Raj, you speak first, and please keep to two minutes each.
Raj: Thank you. The noise is the main problem. Many of my neighbors tell me they cannot even talk in their gardens. Gas blowers are loud enough that you hear them through closed windows. Moreover, the engines produce exhaust, and the workers breathe it all day. Battery models are much quieter.
Ellen: Carla?
Carla: Admittedly, gas blowers are noisy. Nevertheless, a ban would hurt small businesses like mine. Battery blowers tend to cost more, and the batteries run out faster, so I would need extra ones and more time for every job.
Raj: Given that many neighboring towns already have bans, it seems the landscapers there adapted.
Carla: To some extent, yes. But those are big companies. As for me, I have three employees, and every dollar counts.
Ellen: Raj, would you accept a compromise?
Raj: On the whole, I'd prefer a full ban. But I could accept a ban in the summer months, when people keep their windows open, and a few years for businesses to switch.
Carla: That's reasonable. Arguably, the town could also help us buy the new equipment.
Raj: That's fair. A small subsidy would make sense.
Ellen: Thank you both. Let's vote. Who is in favor of the compromise, a summer ban plus help for businesses?
Ellen: Forty-one in favor. Against?
Ellen: Thirty-eight. And five abstentions. A narrow majority, so the proposal passes. Thank you all for such a respectful evening.
Carla: Well, at least we're all still talking.
Raj: And maybe the next debate will be quieter.`,
		tr: `Ellen: Bienvenidos a todos. La pregunta de esta noche: ¿debe nuestro pueblo prohibir los sopladores de hojas a gasolina? Raj, tú hablas primero, y por favor cada uno tiene dos minutos.
Raj: Gracias. El problema principal es el ruido. Muchos de mis vecinos me dicen que ni siquiera pueden conversar en sus jardines. Los sopladores a gasolina son tan ruidosos que se oyen con las ventanas cerradas. Además, los motores producen gases de escape, y los trabajadores los respiran todo el día. Los modelos de batería son mucho más silenciosos.
Ellen: ¿Carla?
Carla: Es verdad que los sopladores a gasolina hacen ruido. Aun así, una prohibición perjudicaría a pequeños negocios como el mío. Los sopladores de batería suelen costar más y las baterías se agotan más rápido, así que necesitaría baterías extra y más tiempo para cada trabajo.
Raj: Dado que muchos pueblos vecinos ya tienen prohibiciones, parece que los jardineros de allá se adaptaron.
Carla: Hasta cierto punto, sí. Pero esas son empresas grandes. En cuanto a mí, tengo tres empleados y cada dólar cuenta.
Ellen: Raj, ¿aceptarías un acuerdo?
Raj: En general, preferiría una prohibición total. Pero podría aceptar una prohibición en los meses de verano, cuando la gente tiene las ventanas abiertas, y unos años para que los negocios cambien de equipo.
Carla: Eso es razonable. Se podría argumentar que el pueblo también podría ayudarnos a comprar el equipo nuevo.
Raj: Es justo. Una pequeña ayuda económica tendría sentido.
Ellen: Gracias a los dos. Votemos. ¿Quién está a favor del acuerdo, una prohibición en verano más ayuda para los negocios?
Ellen: Cuarenta y uno a favor. ¿En contra?
Ellen: Treinta y ocho. Y cinco abstenciones. Una mayoría estrecha, así que la propuesta se aprueba. Gracias a todos por una velada tan respetuosa.
Carla: Bueno, por lo menos seguimos hablando.
Raj: Y quizá el próximo debate sea más tranquilo.`,
		q: `What is tonight's question? | whether to build a new library | *whether to ban gas-powered leaf blowers | whether to lower taxes || «…should our town ban gas-powered leaf blowers?» || ¿Cuál es la pregunta de esta noche?
What is Raj's main complaint? | *the noise | the price | the smell of the leaves || «The noise is the main problem.» || ¿Cuál es la queja principal de Raj?
What does Raj say about the engines? | *They produce exhaust that workers breathe. | They are safe. | They are quiet. || «…the engines produce exhaust, and the workers breathe it all day.» || ¿Qué dice Raj de los motores?
What does Carla do for a living? | She is a teacher. | She works for the town. | *She has a small landscaping business. || «…a ban would hurt small businesses like mine… I have three employees» || ¿A qué se dedica Carla?
Why does a ban worry Carla? | *Battery blowers cost more and the batteries run out faster. | She likes the noise. | The town would close her business. || «Battery blowers tend to cost more, and the batteries run out faster…» || ¿Por qué preocupa a Carla una prohibición?
What does «Admittedly, gas blowers are noisy» show about Carla? | She agrees with Raj completely. | *She accepts one of Raj's points before disagreeing. | She wants more noise. || Admittedly cede un punto; después viene «Nevertheless…». || ¿Qué muestra «Admittedly, gas blowers are noisy» sobre Carla?
What does Raj say about neighboring towns? | They have no ban. | They are angry. | *Many have bans, and landscapers seem to have adapted. || «…many neighboring towns already have bans, it seems the landscapers there adapted.» || ¿Qué dice Raj de los pueblos vecinos?
How does Carla answer him? | She agrees completely. | She says nobody uses blowers there. | *She says that those are big companies, not like hers. || «To some extent, yes. But those are big companies.» || ¿Cómo le responde Carla?
How many employees does Carla have? | one | *three | thirty || «I have three employees…» || ¿Cuántos empleados tiene Carla?
What does «every dollar counts» imply? | *Her business has little money to spare. | She likes counting. | She is rich. || Carla quiere decir que cada gasto pesa mucho en su negocio pequeño. || ¿Qué implica «every dollar counts»?
What compromise does Raj accept? | a ban only in winter | *a summer ban and some time for businesses to switch | no ban at all || «…a ban in the summer months… and a few years for businesses to switch.» || ¿Qué acuerdo acepta Raj?
What does Carla suggest the town could do? | pay for the debate | *help businesses buy new equipment | close the library || «…the town could also help us buy the new equipment.» || ¿Qué sugiere Carla que podría hacer el pueblo?
How did the vote end? | *forty-one for, thirty-eight against | thirty-eight for, forty-one against | forty for, forty against || «Forty-one in favor… Thirty-eight. And five abstentions.» || ¿Cómo terminó la votación?
What does Carla's last remark suggest? | *The two sides disagreed but stayed on good terms. | She is angry about the result. | She wants a new vote. || Dice que al menos todos siguen hablando: el tono sigue siendo amable. || ¿Qué sugiere el último comentario de Carla?
What does Ellen mean by «a narrow majority»? | The room was very small. | Nearly everyone agreed. | *Only a few more people voted yes than no. || Cuarenta y uno contra treinta y ocho: diferencia pequeña. || ¿Qué quiere decir Ellen con «a narrow majority»?`
	}),
	fill('en_b2_2_register', 'Formal and informal', {
		covers: ['enb22.register', 'enb22.vocabulary'],
		hook: `Al escribir a un banco no dirías «¡Ey, necesito ayuda con mi cuenta!», y a un amigo no le mandarías «Le agradecería su asistencia». En inglés pasa igual, y cada palabra tiene su versión formal e informal: purchase y buy, inquire y ask, assist y help.`,
		intro: `El registro es el grado de formalidad de lo que dices o escribes. Depende de a quién te diriges y de la situación: una carta a una empresa o a una autoridad pide registro formal; un mensaje de texto a un amigo, registro informal. Las diferencias se ven en las palabras (purchase / buy), en la gramática (cannot / can't, whom / who) y en los saludos y despedidas (Dear Sir or Madam / Hey; Sincerely / Take care). En español pasa algo parecido con el «tú» y el «usted», pero el inglés no tiene esa marca en el pronombre: la formalidad está en el vocabulario y en el tono. Si mezclas los dos, el texto suena raro o incluso gracioso.`,
		recall: [`Ya sabes please, could you, I would like to y los conectores however y moreover.`, `Hoy: purchase / buy, inquire / ask, assist / help, require / need, commence / start, cannot / can't.`],
		tips: [
			rule(`Palabras formales e informales`, `Muchas palabras tienen dos versiones con el mismo significado. Formal: purchase, inquire, assist, require, commence, regarding, additional. Informal: buy, ask, help, need, start, about, more. Las formales suelen venir del latín (por eso se parecen al español), y las informales son cortas y germánicas. En una carta a un banco, purchase; en un mensaje a tu hermano, buy.`, [[`We purchased the equipment last spring.`, `Compramos el equipo la primavera pasada.`, `purchased`], [`Could you assist me with the form, please?`, `¿Podría ayudarme con el formulario, por favor?`, `assist`]], [`Con un amigo dirías «I need help», no…`, `I require assistance`, `I am in need to help / I assist need`, `I require assistance es la versión formal de I need help.`], { visual: pairs(`formal`, `informal`, [[`purchase`, `buy`], [`inquire`, `ask`], [`assist`, `help`], [`commence`, `start`]], `Cuatro parejas de sinónimos.`) }),
			rule(`Gramática y estilo: contracciones y frases`, `En el registro formal no se usan contracciones (cannot, do not, I would), ni expresiones de chat (gonna, wanna, lol), ni signos de exclamación. Se usan frases más largas y corteses: I would be grateful if you could… En el registro informal es normal contraer (can't, I'm), usar phrasal verbs (find out, get back to you) y frases cortas: Can you help? Thanks!`, [[`I would be grateful if you could confirm the date.`, `Le agradecería que pudiera confirmar la fecha.`, `I would be grateful if you could`], [`Can you check the date? Thanks!`, `¿Puedes revisar la fecha? ¡Gracias!`, `Can you check`]], [`En un correo formal escribes…`, `I do not agree with this decision.`, `I don't agree with this decision. / I'm not agreeing this decision.`, `En registro formal no se usan contracciones: do not.`]),
			rule(`Saludos y despedidas`, `Formal: Dear Sir or Madam, / Dear Ms. Lee, … Sincerely, (en Estados Unidos; Yours faithfully es británico). Informal: Hi Tom, / Hey! … Take care, / Talk soon, / Cheers. Para comenzar una carta formal a una persona que no conoces se usa Dear Sir or Madam; si conoces el nombre, Dear Ms. Lee (con Ms. para una mujer, sin precisar si está casada).`, [[`Dear Ms. Lee, Thank you for your letter. Sincerely, Ana Ruiz`, `Estimada señora Lee: Gracias por su carta. Atentamente, Ana Ruiz`, `Dear Ms. Lee,Sincerely`], [`Hey Tom! See you tomorrow. Take care!`, `¡Hola Tom! Nos vemos mañana. ¡Cuídate!`, `Hey Tom,Take care`]], [`Escribes a la señora Lee y no sabes si está casada: Dear ____ Lee,`, `Ms.`, `Mrs. / Mr.`, `Ms. es el tratamiento neutro: no indica si está casada.`], { visual: { kind: `bracket`, columns: [`situación`, `saludo`, `despedida`], hot: [0], caption: `Dos registros, dos formas de empezar y terminar.`, rows: [{ cells: [`carta a una empresa`, `Dear Sir or Madam,`, `Sincerely,`], en: `formal` }, { cells: [`correo a una profesora`, `Dear Professor Reed,`, `Best regards,`], en: `formal pero cálido` }, { cells: [`mensaje a un amigo`, `Hey Maria!`, `Take care!`], en: `informal` }] } }),
			rule(`Conectores y elección del registro`, `Los conectores también cambian de registro: however (formal) / but (informal), therefore (formal) / so (informal), in addition o furthermore (formal) / also, plus (informal). Para elegir pregunta: ¿quién lo va a leer?, ¿qué relación tienes con esa persona?, ¿es un documento oficial? Y mantén un solo registro en todo el texto.`, [[`The offer is generous; however, the deadline is short.`, `La oferta es generosa; sin embargo, el plazo es corto.`, `however`], [`It's a good deal, but the deadline is short.`, `Es un buen trato, pero el plazo es corto.`, `but`]], [`En un mensaje a un amigo dirías…`, `It's nice, but it's expensive.`, `It is nice; nevertheless, it is expensive. / It is nice; moreover, it is expensive.`, `Con un amigo, but y las contracciones suenan naturales.`])
		],
		remember: [`Formal: purchase, inquire, assist, require, commence, cannot, Dear Sir or Madam, Sincerely.`, `Informal: buy, ask, help, need, start, can't, Hey, Take care. No mezcles los dos registros en un mismo texto.`],
		vocab: `a refund = reembolso
an invoice = factura
an application = solicitud
a deadline = fecha límite
a delivery = entrega
an inconvenience = molestia
a hassle = fastidio
a complaint = queja
a request = petición
a reply = respuesta
a customer = cliente
a text message = mensaje de texto`,
		table: { columns: [`formal`, `informal`, `significa`], rows: [[`purchase`, `buy`, `comprar`], [`inquire`, `ask`, `preguntar`], [`assist`, `help`, `ayudar`], [`require`, `need`, `necesitar`], [`commence`, `start`, `empezar`], [`however`, `but`, `sin embargo / pero`]] },
		context: [`Dear Sir or Madam, I am writing to inquire about my order. I purchased it last week, and I would be grateful if you could assist me. Sincerely, Ana. Hey Tom! I bought a new phone, but it's too big. Can you help me pick a case? Take care!`, `Estimado señor o señora: Escribo para preguntar por mi pedido. Lo compré la semana pasada y le agradecería que pudiera ayudarme. Atentamente, Ana. ¡Hola Tom! Compré un teléfono nuevo, pero es muy grande. ¿Me ayudas a elegir una funda? ¡Cuídate!`],
		mistakes: [[`Hey Sir, I wish to purchase a refund.`, `Dear Sir or Madam, I would like to request a refund.`, `Hey es informal; en una carta formal usa Dear Sir or Madam.`], [`Dear Sir, I can't attend the hearing.`, `Dear Sir, I cannot attend the hearing.`, `En un texto formal se evita la contracción can't.`], [`Hi Tom, I would be grateful if you could assist me.`, `Hi Tom, can you help me?`, `Con un amigo, la frase formal suena exagerada.`]],
		s: `(email to a company) I am writing to ____ about the delivery date of my order. | inquire | wonder, chat, gossip | (correo a una empresa) Escribo para preguntar por la fecha de entrega de mi pedido. | En una carta formal: inquire about.
(text to a friend) Can you ____ me with my homework tonight? | help | assist, aid, accommodate | (mensaje a un amigo) ¿Me ayudas con la tarea esta noche? | Con un amigo, la palabra natural es help.
(email to a company) I would be grateful if you could ____ me with a replacement. | provide | hand, grab, toss | (correo a una empresa) Le agradecería que me proporcionara un reemplazo. | Formal: provide someone with something.
(text to a friend) I'll ____ some snacks on the way. See you soon! | buy | purchase, obtain, acquire | (mensaje a un amigo) Compraré algo para picar en el camino. ¡Nos vemos pronto! | Con un amigo, la versión natural es buy.
(formal notice) The committee will ____ the meeting at nine o'clock sharp. | commence | kick off, get going, fire up | (aviso formal) El comité comenzará la reunión a las nueve en punto. | En un texto formal: commence.
(text to a friend) I ____ more time to finish this, sorry. | need | require, necessitate, demand | (mensaje a un amigo) Necesito más tiempo para terminar esto, perdona. | Con un amigo: need, no require.
(formal report) The product is attractive; ____, it is far too expensive. | however | but, so, plus | (informe formal) El producto es atractivo; sin embargo, es demasiado caro. | Después de punto y coma, en registro formal: however.
(text to a friend) It looks great, ____ it's way too expensive. | but | however, nevertheless, furthermore | (mensaje a un amigo) Se ve genial, pero es carísimo. | En un mensaje informal: but.
(letter to a bank) Thank you for your attention. ____, Ana Ruiz | Sincerely | Cheers, Take care, Love | (carta a un banco) Gracias por su atención. Atentamente, Ana Ruiz. | Despedida formal en Estados Unidos: Sincerely.
(text to a friend) Gotta run, I'll call you later. ____! | Take care | Sincerely, Respectfully, Yours faithfully | (mensaje a un amigo) Tengo que irme, te llamo luego. ¡Cuídate! | Despedida cálida e informal: Take care.
(email to a company) ____ Sir or Madam, I am writing about my account. | Dear | Hey, Hi, Yo | (correo a una empresa) Estimado señor o señora: le escribo en relación con mi cuenta. | Saludo formal: Dear Sir or Madam.
(text to a friend) ____ Maria! Long time no see. | Hey | Dear, Respected, Honorable | (mensaje a una amiga) ¡Hola, María! Hace tiempo que no nos vemos. | Saludo informal: Hey.
(formal letter) I regret that I ____ attend the meeting on Friday. | cannot | can't, ain't, gonna | (carta formal) Lamento no poder asistir a la reunión del viernes. | En registro formal no hay contracción: cannot.
(text to a friend) I'm so ____ about last night! Can you forgive me? | sorry | regretful, remorseful, contrite | (mensaje a un amigo) ¡Lo siento mucho por lo de anoche! ¿Me perdonas? | Con un amigo, la palabra natural es sorry.
(form for a government agency) Please state the address where you currently ____. | reside | crash, hang out, chill | (formulario oficial) Indique la dirección en la que reside actualmente. | En un formulario oficial: reside.
(text to a friend) Where do you ____ these days? | live | reside, dwell, inhabit | (mensaje a un amigo) ¿Dónde vives estos días? | Con un amigo: live.
(email to a customer) We apologize for the ____ and will correct the error today. | inconvenience | hassle, mess, bummer | (correo a un cliente) Pedimos disculpas por la molestia y corregiremos el error hoy. | Un correo formal usa inconvenience.
(text to a friend) Sorry I'm late. The traffic was a ____. | nightmare | inconvenience, difficulty, impediment | (mensaje a un amigo) Perdona el retraso. El tráfico fue una pesadilla. | Informal y expresivo: a nightmare.
(email to a company) Please accept my ____ for the delay in sending my payment. | apologies | oops, my bad, sorries | (correo a una empresa) Por favor acepte mis disculpas por el retraso en el envío de mi pago. | En un correo formal: my apologies.
(text to a friend) Gotta run. ____ you later! | Talk to | Converse with, Communicate with, Correspond with | (mensaje a un amigo) Tengo que irme. ¡Hablamos luego! | Informal: Talk to you later.`
	}),
	read('en_b2_2_read_mono_lake', 'Mono Lake: a lake that Los Angeles drank', {
		covers: ['enb22.science', 'enb22.law', 'enb22.discourse', 'enb22.vocabulary'],
		hook: `Un lago salado en el desierto de California, con torres de piedra blanca y millones de aves, empezó a desaparecer porque una ciudad a más de trescientas millas necesitaba agua. ¿Cómo se salvó?`,
		intro: `Un texto sobre un conflicto real entre una ciudad, el agua y la naturaleza: el lago Mono, en California, y Los Ángeles. Es una historia en tres partes: qué es el lago, qué le hizo la ciudad y cómo lo defendieron los vecinos y los tribunales. Usa vocabulario de ciencia y de ley que ya conoces (a decision, to argue, the court, a target) y conectores formales (however, moreover, nevertheless). Lee una vez para el orden de los hechos y otra para las preguntas. Algunas piden entender qué sugiere el autor, por ejemplo cuando dice que una victoria legal no fue el final.`,
		tips: [
			rule(`Una historia en tres tiempos: causa, conflicto, resolución`, `Un texto sobre un conflicto sigue un orden: primero el lugar y lo que se perdía (the lake); luego la causa (the city began diverting water); luego la reacción (a group took the city to court) y la decisión (the board ordered less water). Los verbos de cada parte cambian: began, dropped, argued, ordered. Subraya las fechas: te ayudan a ordenar la historia sin perderte.`, [[`The company began to divert the river in May.`, `La empresa empezó a desviar el río en mayo.`, `began to divert`], [`The board ordered the farm to reduce its water use.`, `La junta ordenó a la granja reducir su uso de agua.`, `ordered`]], [`En un conflicto, la decisión del tribunal viene…`, `después del reclamo de los vecinos`, `antes de la causa del problema / antes del reclamo`, `Primero la causa, luego el reclamo y después la decisión.`], { visual: { kind: `moves`, caption: `Mono Lake, en orden.`, moves: [{ label: `Before 1941`, de: [`a salty lake, millions of birds`] }, { label: `1941`, de: [`Los Angeles diverts the creeks`] }, { label: `1980s`, de: [`the lake shrinks`] }, { label: `1983`, de: [`court: public trust`] }, { label: `1994`, de: [`order to cut diversions`] }] } }),
			rule(`Public trust: una idea legal`, `El texto menciona the public trust: en Estados Unidos, la ley dice que ciertos recursos naturales, como un lago o un río, pertenecen a todos y que el Estado debe protegerlos, aunque alguien tenga un permiso para usar el agua. Es una idea de derecho: no es una opinión. Lo que la corte dijo en 1983 es un hecho; lo que se discute es cómo aplicarlo.`, [[`The court said the state must protect public resources.`, `El tribunal dijo que el Estado debe proteger los recursos públicos.`, `must protect`], [`A permit to use water is not unlimited.`, `Un permiso para usar el agua no es ilimitado.`, `not unlimited`]], [`«Public trust» quiere decir que un recurso…`, `es de todos y el Estado debe protegerlo`, `es de un solo dueño / se puede vender`, `Public trust = un recurso protegido para todos.`]),
			rule(`Cifras, medidas y metas`, `Un texto científico usa cifras: forty feet, 300 miles, 6,392 feet above sea level. Fíjate en las unidades (feet, miles: no metros) y en lo que miden. A target level (un nivel meta) es una cifra que se quiere alcanzar; si el texto dice que todavía no se alcanzó, no la des por lograda. Pregunta siempre: ¿es lo que ocurrió o lo que se quiere que ocurra?`, [[`The target is a lake level of 6,392 feet.`, `La meta es un nivel del lago de 6.392 pies.`, `The target`], [`The lake has not yet reached the target.`, `El lago todavía no ha alcanzado la meta.`, `has not yet reached`]], [`«Target level» es…`, `el nivel que se quiere alcanzar`, `el nivel actual / el nivel más bajo`, `Target = meta, lo que se quiere lograr.`])
		],
		vocab: `a lake = lago
an aqueduct = acueducto
a stream = arroyo, corriente
a shrimp = camarón
a gull = gaviota
a tufa tower = torre de toba
a court = tribunal
a target = meta, objetivo
public trust = fideicomiso público
a diversion = desvío
salty = salado
to shrink = reducirse`,
		remember: [`Orden: lugar → causa (1941) → reclamo → decisión (1983, 1994). Las fechas ordenan la historia.`, `Public trust = recurso protegido para todos. Target = meta; si no se alcanzó, no la des por lograda.`],
		exam: EXAM_READ,
		passageTitle: 'Mono Lake',
		text: `Mono Lake lies in eastern California, on the dry side of the Sierra Nevada. Its water is salty and strange. Millions of tiny brine shrimp live in it and feed huge numbers of migrating birds. Along the shore stand tufa towers, pale limestone formations that grew underwater and became visible when the lake began to drop.

The lake's trouble began in 1941. Los Angeles, about 300 miles away, already brought water from the Owens Valley. Now its water department extended the aqueduct north and began taking most of the water from the streams that flowed into Mono Lake. With less water coming in, the lake began to shrink. By the early 1980s it had lost about half its volume, its level had dropped by more than forty feet, and it was twice as salty. A land bridge appeared to an island where gulls nested, and coyotes could now walk across to reach the nests.

In 1978 a small group of local people and scientists formed the Mono Lake Committee. With a national conservation group, they took the city to court. They argued that the lake belonged to everyone and that the state had a duty to protect it. In 1983 the California Supreme Court agreed that natural resources such as the lake are protected by a "public trust," even when someone already has the right to use the water.

The decision did not save the lake at once. In 1994 the State Water Board ordered Los Angeles to reduce its diversions so that the lake could rise to a target level of 6,392 feet above sea level.

Los Angeles did not go thirsty. The city made up for the loss with conservation, recycling and water from other sources. Today the lake is higher than at its lowest point but has not yet reached the target, and people still argue about how fast it should rise. Mono Lake is one of the best-known cases in which a big city had to give water back for the sake of nature.`,
		tr: `El lago Mono está en el este de California, en el lado seco de la Sierra Nevada. Su agua es salada y extraña. En él viven millones de diminutos camarones de salmuera que alimentan a enormes cantidades de aves migratorias. En la orilla se alzan torres de toba, pálidas formaciones de piedra caliza que crecieron bajo el agua y quedaron a la vista cuando el lago empezó a bajar.

Los problemas del lago empezaron en 1941. Los Ángeles, a unas 300 millas, ya traía agua desde el valle de Owens. Ahora su departamento de agua prolongó el acueducto hacia el norte y empezó a tomar la mayor parte del agua de los arroyos que desembocaban en el lago Mono. Al llegar menos agua, el lago empezó a reducirse. A principios de los años ochenta había perdido cerca de la mitad de su volumen, su nivel había bajado más de cuarenta pies y estaba dos veces más salado. También apareció un puente de tierra hacia una isla donde anidaban gaviotas, y los coyotes podían cruzar caminando para llegar a los nidos.

En 1978 un pequeño grupo de vecinos y científicos formó el Comité del Lago Mono. Junto con una organización nacional de conservación, llevaron a la ciudad a los tribunales. Sostuvieron que el lago pertenecía a todos y que el Estado tenía el deber de protegerlo. En 1983 la Corte Suprema de California aceptó que los recursos naturales como el lago están protegidos por un «fideicomiso público», incluso cuando alguien ya tiene el derecho de usar el agua.

La decisión no salvó el lago de inmediato. En 1994 la Junta Estatal del Agua ordenó a Los Ángeles reducir sus desvíos para que el lago pudiera subir hasta un nivel meta de 6.392 pies sobre el nivel del mar.

Los Ángeles no se quedó sin agua. La ciudad compensó la pérdida con ahorro, reciclaje y agua de otras fuentes. Hoy el lago está más alto que en su punto más bajo pero aún no ha alcanzado la meta, y la gente sigue discutiendo con qué rapidez debe subir. El lago Mono es uno de los casos más conocidos en que una gran ciudad tuvo que devolver agua por el bien de la naturaleza.`,
		q: `Where is Mono Lake? | *in eastern California | in Nevada | in Oregon || «Mono Lake lies in eastern California…» || ¿Dónde está el lago Mono?
What lives in the lake? | large fish | *tiny brine shrimp | frogs || «Millions of tiny brine shrimp live in it…» || ¿Qué vive en el lago?
What are tufa towers? | man-made towers | old lighthouses | *pale limestone formations that grew underwater || «…pale limestone formations that grew underwater…» || ¿Qué son las torres de toba?
When did the lake's trouble begin? | in 1913 | *in 1941 | in 1983 || «The lake's trouble began in 1941.» || ¿Cuándo empezaron los problemas del lago?
What did Los Angeles do in 1941? | *It extended its aqueduct and took water from the streams that fed the lake. | It bought the lake. | It built a dam on the lake. || «…extended the aqueduct north and began taking most of the water from the streams…» || ¿Qué hizo Los Ángeles en 1941?
What had happened to the lake by the early 1980s? | It had doubled in size. | It had not changed. | *It had lost about half its volume and was saltier. || «…it had lost about half its volume… and it was twice as salty.» || ¿Qué le había pasado al lago a principios de los años ochenta?
Why was the land bridge a problem? | Tourists could drive across it. | *Coyotes could reach the gulls' nests. | It blocked the streams. || «…coyotes could now walk across to reach the nests.» || ¿Por qué era un problema el puente de tierra?
Who formed the Mono Lake Committee in 1978? | Los Angeles | the federal government | *a small group of local people and scientists || «In 1978 a small group of local people and scientists formed the Mono Lake Committee.» || ¿Quién formó el Comité del Lago Mono en 1978?
What did the California Supreme Court agree in 1983? | *Natural resources such as the lake are protected by a public trust. | Los Angeles owns the lake. | The lake should be drained. || «…natural resources such as the lake are protected by a "public trust"…» || ¿Qué aceptó la Corte Suprema de California en 1983?
What does «The decision did not save the lake at once» imply? | *The legal victory was only a first step. | The court was wrong. | The lake was already safe. || Después de 1983 hicieron falta más años hasta la orden de 1994. || ¿Qué implica «The decision did not save the lake at once»?
What did the 1994 order require? | Los Angeles to close its aqueduct | *Los Angeles to reduce its diversions so that the lake could rise | the lake to be drained || «…ordered Los Angeles to reduce its diversions so that the lake could rise…» || ¿Qué exigió la orden de 1994?
What does «Los Angeles did not go thirsty» suggest? | *The city found other ways to meet its water needs. | The city stopped growing. | The city took even more water from Mono Lake. || «The city made up for the loss with conservation, recycling and water from other sources.» || ¿Qué sugiere «Los Angeles did not go thirsty»?
What is true of the lake today? | It reached its target in 1994. | *It is higher than at its lowest point, but has not yet reached the target. | It has dried up. || «…it has not yet reached the target…» || ¿Qué es cierto del lago hoy?
Why does the writer mention the brine shrimp and the migrating birds? | *The lake is an important habitat, so losing it mattered. | They were the cause of the water problem. | Los Angeles needed them as food. || El autor presenta el lago como un hábitat importante antes de contar lo que perdía. || ¿Por qué menciona el autor los camarones de salmuera y las aves migratorias?
How does the writer see Mono Lake as a case? | a failure of the courts | a purely local story | *an important example of a city giving water back to nature || «…one of the best-known cases in which a big city had to give water back for the sake of nature.» || ¿Cómo ve el autor el caso del lago Mono?`
	}),
	listen('en_b2_2_listen_interview', 'A job interview for a research assistant', {
		covers: ['enb22.register', 'enb22.cleft', 'enb22.science', 'enb22.vocabulary'],
		hook: `Una entrevista de trabajo en un laboratorio: la candidata sabe que cada palabra cuenta. El tono es formal, las frases son cuidadas y, de vez en cuando, una oración enfática pone el foco en lo que importa.`,
		intro: `Nina, que acaba de terminar sus estudios de ciencias ambientales, se presenta a un puesto de ayudante de investigación (research assistant) con la doctora Hall. Oirás el registro formal de una entrevista (I would like to know, I look forward to hearing from you) y las cleft sentences que ya conoces: What attracted me was…, It was my professor who…, All I did was… Escucha una vez para saber qué hizo Nina en el pasado y qué quiere la doctora Hall, y otra para captar cómo se destacan las ideas. Algunas preguntas piden entender lo que implica una respuesta.`,
		tips: [
			rule(`El registro de una entrevista`, `En una entrevista de trabajo se usa un registro formal pero natural: frases completas, sin contracciones demasiado informales, con expresiones corteses como I would like to know…, Thank you for inviting me, I look forward to hearing from you. Se evita el lenguaje de chat. No es una conversación con un amigo ni un texto oficial: es un punto medio, y se llama a veces semiformal.`, [[`Thank you for inviting me to the interview.`, `Gracias por invitarme a la entrevista.`, `Thank you for inviting me`], [`I would like to know more about the position.`, `Quisiera saber más sobre el puesto.`, `I would like to know`]], [`Al terminar una entrevista una persona educada dice…`, `Thank you for your time.`, `Okay, see ya! / Whatever, thanks.`, `Thank you for your time es una despedida cortés y formal.`]),
			rule(`Cleft sentences para destacar`, `Las cleft sentences ponen el foco en una idea: What attracted me was the lab's work (lo que me atrajo fue…); It was my professor who taught me (fue mi profesor quien…); All I did was copy numbers (lo único que hice fue…). En una entrevista las usa quien quiere dar énfasis a su motivación o a un logro, sin exagerar. Escucha qué información se destaca en cada una: es la parte que va después de was.`, [[`What I enjoyed most was analyzing the data.`, `Lo que más disfruté fue analizar los datos.`, `What I enjoyed most was`], [`It was the team that solved the problem.`, `Fue el equipo quien resolvió el problema.`, `It was the team that`]], [`La información importante de «What worried me was the deadline» es…`, `the deadline`, `worried / me`, `Después de was va la información destacada: the deadline.`], { visual: pairs(`cleft sentence`, `destaca…`, [[`What attracted me was the lab's work`, `el trabajo del laboratorio`], [`It was my professor who taught me`, `al profesor`], [`All I did was copy numbers`, `lo poco que hacía`], [`What I find hardest is speaking`, `hablar en público`]], `Qué idea pone en primer plano cada frase.`) }),
			rule(`Preguntas de entrevista y respuestas con ejemplos`, `Las preguntas más habituales son: Why did you apply?, Tell me about a project, What are your strengths?, Did anything go wrong? La mejor respuesta usa un ejemplo concreto: una situación, lo que hiciste y lo que aprendiste. Una respuesta que admite un error y muestra qué se aprendió suele dar mejor impresión que una que dice que nunca hubo problemas.`, [[`Once I made a mistake, and I told my supervisor at once.`, `Una vez cometí un error y se lo dije enseguida a mi supervisor.`, `told my supervisor at once`], [`What I learned was to check every number twice.`, `Lo que aprendí fue a revisar cada número dos veces.`, `What I learned was`]], [`Una buena respuesta de entrevista incluye…`, `un ejemplo concreto`, `una queja del jefe anterior / una broma sobre el sueldo`, `Un ejemplo concreto muestra lo que hiciste y lo que aprendiste.`])
		],
		vocab: `an interview = entrevista de trabajo
a research assistant = ayudante de investigación
a résumé = currículum
a position = puesto
a sample = muestra
data = datos
a strength = punto fuerte
a supervisor = supervisor
a draft = borrador
a candidate = candidato
the field = el trabajo de campo
a lab = laboratorio`,
		remember: [`Entrevista = registro formal pero natural: Thank you for your time; I would like to know.`, `What… was, It was… who, All I did was: destacan una idea. Un error con aprendizaje da buena impresión.`],
		exam: EXAM_LISTEN,
		speakers: { Hall: 'female', Nina: 'female' },
		passageTitle: 'A job interview for a research assistant',
		text: `Hall: Good morning, Ms. Torres. Thank you for coming. Please have a seat.
Nina: Good morning, Dr. Hall. Thank you for inviting me.
Hall: I have read your résumé. What I would like to know is why you applied for this position.
Nina: What attracted me was the lab's work on river water quality. I did a similar project as a student, and it was that project that made me want a career in research.
Hall: Tell me about it.
Nina: We tested water samples from a local river every week for a year. It was my professor who taught me to be careful. All I did at first was copy numbers, but I soon learned to check each one twice.
Hall: Did anything go wrong?
Nina: Yes. Once I mislabeled two samples, and the results made no sense. What I did was tell my professor immediately, and we repeated the tests. It was a good lesson.
Hall: How would you describe your strengths?
Nina: I'm organized, and I enjoy working with data. What I find hardest is speaking in public, but I'm practicing.
Hall: The job requires early mornings in the field. Would that be a problem?
Nina: Not at all. It is in the field that I am happiest.
Hall: Good. Do you have any questions?
Nina: Yes. What I would like to know is whether assistants can take part in writing the final report.
Hall: Often, yes. It is the assistants who prepare the first draft of the figures.
Nina: That would be wonderful.
Hall: Thank you. We will contact all candidates by the end of next week.
Nina: Thank you for your time. I look forward to hearing from you.`,
		tr: `Hall: Buenos días, señorita Torres. Gracias por venir. Por favor, tome asiento.
Nina: Buenos días, doctora Hall. Gracias por invitarme.
Hall: He leído su currículum. Lo que me gustaría saber es por qué solicitó este puesto.
Nina: Lo que me atrajo fue el trabajo del laboratorio sobre la calidad del agua de los ríos. Hice un proyecto parecido como estudiante, y fue ese proyecto el que me hizo querer una carrera en la investigación.
Hall: Cuénteme.
Nina: Analizábamos muestras de agua de un río local cada semana durante un año. Fue mi profesor quien me enseñó a ser cuidadosa. Al principio lo único que hacía era copiar números, pero pronto aprendí a revisar cada uno dos veces.
Hall: ¿Salió algo mal?
Nina: Sí. Una vez etiqueté mal dos muestras y los resultados no tenían sentido. Lo que hice fue decírselo a mi profesor de inmediato y repetimos las pruebas. Fue una buena lección.
Hall: ¿Cómo describiría sus puntos fuertes?
Nina: Soy organizada y disfruto trabajando con datos. Lo que más me cuesta es hablar en público, pero lo estoy practicando.
Hall: El puesto exige madrugar para el trabajo de campo. ¿Sería un problema?
Nina: Para nada. Es en el campo donde soy más feliz.
Hall: Bien. ¿Tiene alguna pregunta?
Nina: Sí. Lo que me gustaría saber es si los ayudantes pueden participar en la redacción del informe final.
Hall: A menudo, sí. Son los ayudantes quienes preparan el primer borrador de las figuras.
Nina: Eso sería maravilloso.
Hall: Gracias. Nos pondremos en contacto con todos los candidatos antes de que termine la semana que viene.
Nina: Gracias por su tiempo. Espero tener noticias suyas.`,
		q: `What is the interview for? | *a research assistant position | a teaching job | a bank job || «…why you applied for this position.» y el título de la escucha. || ¿Para qué es la entrevista?
What does Dr. Hall want to know first? | Nina's salary | *why Nina applied | how old Nina is || «What I would like to know is why you applied for this position.» || ¿Qué quiere saber primero la doctora Hall?
What attracted Nina to the lab? | the salary | the location | *its work on river water quality || «What attracted me was the lab's work on river water quality.» || ¿Qué atrajo a Nina del laboratorio?
How long did her student project last? | a month | six months | *a year || «…every week for a year.» || ¿Cuánto duró su proyecto de estudiante?
Who taught Nina to be careful? | a classmate | *her professor | Dr. Hall || «It was my professor who taught me to be careful.» || ¿Quién enseñó a Nina a ser cuidadosa?
What did Nina do at first? | She wrote reports. | She led the team. | *She copied numbers. || «All I did at first was copy numbers…» || ¿Qué hacía Nina al principio?
What went wrong once? | A machine broke. | *She mislabeled two samples. | The river dried up. || «Once I mislabeled two samples…» || ¿Qué salió mal una vez?
What did Nina do when she noticed the mistake? | *She told her professor immediately and they repeated the tests. | She hid it. | She left the lab. || «What I did was tell my professor immediately, and we repeated the tests.» || ¿Qué hizo Nina cuando notó el error?
What does Nina's story about the mistake show about her? | She is careless. | She blames other people. | *She is honest and learns from her mistakes. || Reconoce el error, lo cuenta y dice que fue una lección. || ¿Qué muestra la historia del error sobre Nina?
What does Nina find hardest? | writing reports | *speaking in public | working with data || «What I find hardest is speaking in public…» || ¿Qué le resulta más difícil a Nina?
What does the job require? | *early mornings in the field | night work | only office work || «The job requires early mornings in the field.» || ¿Qué exige el puesto?
What does «Not at all. It is in the field that I am happiest» mean? | She is afraid of fieldwork. | She wants an office job. | *She would be glad to do fieldwork. || Dice que el campo es donde es más feliz: no le importa madrugar. || ¿Qué significa «Not at all. It is in the field that I am happiest»?
What does Nina ask? | about the salary | *whether assistants can take part in writing the report | about vacations || «…whether assistants can take part in writing the final report.» || ¿Qué pregunta Nina?
What does «It is the assistants who prepare the first draft of the figures» imply? | *Assistants have real responsibility in the lab. | The assistants do nothing. | Dr. Hall is lazy. || Los ayudantes preparan las figuras: no solo hacen tareas simples. || ¿Qué implica «It is the assistants who prepare the first draft of the figures»?
What does Dr. Hall's last remark suggest? | Nina got the job. | Nina was rejected. | *The decision will be made later. || «We will contact all candidates by the end of next week.» || ¿Qué sugiere el último comentario de la doctora Hall?`
	}),
	read('en_b2_2_read_galveston', 'Galveston: the city that raised itself', {
		covers: ['enb22.science', 'enb22.discourse', 'enb22.noun-phrases', 'enb22.vocabulary'],
		hook: `En 1900 un huracán destruyó una de las ciudades más ricas de Texas. En lugar de irse, sus habitantes construyeron un muro y subieron la ciudad entera, edificio por edificio, hasta varios pies más arriba.`,
		intro: `Un texto sobre una catástrofe y sobre lo que la gente hizo después: Galveston, Texas, tras el huracán de 1900. Es una historia de ingeniería: el muro del mar (the seawall) y el relleno del terreno (the grade raising). Tiene cifras (alturas, años, número de edificios), vocabulario de ciencia e ingeniería y grupos nominales como a concrete seawall o a storm surge. Lee una vez para la historia y otra para las preguntas. Las cifras de muertos son estimaciones y el texto lo dice: observa cómo lo expresa.`,
		tips: [
			rule(`Estimaciones y rangos: estimates range from…`, `Cuando una cifra no es exacta, el texto lo dice: Estimates range from 6,000 to 12,000; about two thousand buildings; roughly seven feet. Estas palabras marcan que el número no es seguro. Si un texto da un solo número exacto de algo tan difícil de contar, desconfía. En una pregunta de lectura, no confundas un rango con una cifra única.`, [[`Estimates range from 40 to 50 people.`, `Las estimaciones van de 40 a 50 personas.`, `Estimates range from`], [`About two thousand buildings were lifted.`, `Se levantaron unos dos mil edificios.`, `About two thousand`]], [`«About two thousand buildings» significa que el número es…`, `aproximado`, `exacto / el máximo`, `About indica un número aproximado, no exacto.`], { visual: pairs(`el texto dice…`, `entiendes…`, [[`estimates range from 40 to 50`, `no se sabe la cifra exacta`], [`about two thousand buildings`, `un número aproximado`], [`seventeen feet high`, `una medida de diseño`], [`far fewer people died`, `una comparación, sin cifra`]], `Cifras exactas y cifras aproximadas.`) }),
			rule(`Grupos nominales técnicos`, `Un texto de ingeniería usa grupos nominales compactos: a storm surge (una marejada de tormenta), a concrete seawall, a three-mile wall, ground level, a water department. Recuerda: el sustantivo principal va al final y el resto lo describe. Si lees «a twelve-foot wall», el guion y el singular indican una medida que describe el muro.`, [[`The storm surge covered the whole island.`, `La marejada de tormenta cubrió toda la isla.`, `storm surge`], [`They built a concrete seawall.`, `Construyeron un muro de contención de concreto.`, `concrete seawall`]], [`Un muro de contención de concreto, en inglés, es a ____.`, `concrete seawall`, `seawall of concrete / wall concrete sea`, `El sustantivo principal va al final: a concrete seawall.`]),
			rule(`Pasado, causa y consecuencia: lo que se aprendió`, `El texto encadena un desastre, una decisión y un resultado: a flood hit; the town decided to build a dam; later, another flood showed the dam worked. Las palabras clave son after, so, because of, as a result, however. La última parte suele valorar el resultado, a veces con un matiz (yet, however, many historians say). Pregúntate qué lección saca el autor.`, [[`The levee protected the town during the flood.`, `El dique protegió al pueblo durante la inundación.`, `protected`], [`Many experts say that the new rules saved lives.`, `Muchos expertos dicen que las nuevas normas salvaron vidas.`, `Many experts say`]], [`En un relato de desastre, la última parte suele…`, `sacar una lección o valoración`, `repetir la fecha / dar una orden`, `Al final se valora el resultado o se saca una lección.`])
		],
		vocab: `a hurricane = huracán
a storm surge = marejada de tormenta
a seawall = muro de contención
an island = isla
a port = puerto
concrete = concreto
a jack = gato (herramienta)
sand = arena
the ground level = el nivel del suelo
a block = manzana, cuadra
an engineer = ingeniero
to raise = levantar, elevar`,
		remember: [`Estimates range from… = cifra incierta. A concrete seawall: el nombre principal al final.`, `Desastre → decisión → resultado → lección (con matiz: yet, many historians say).`],
		exam: EXAM_READ,
		passageTitle: 'Galveston',
		text: `In 1900 Galveston, Texas, was one of the richest cities in the state and a busy port on the Gulf of Mexico. It stood on a narrow island, and its highest ground was less than nine feet above sea level. Many residents felt safe.

On September 8, 1900, a hurricane pushed a wall of seawater, called a storm surge, across the island. The water covered almost the whole city, and the wind destroyed thousands of buildings. Estimates range from about 6,000 to 12,000 deaths, which makes it the deadliest natural disaster in United States history.

The survivors faced a choice: to leave or to protect the city. They chose to protect it. Engineers designed a concrete seawall seventeen feet high, and construction began in 1902. Later the wall was extended much farther along the shore.

A wall alone was not enough, because the island was so low. So the city also decided to raise the ground itself. Workers lifted about two thousand buildings, including heavy brick churches, on jacks. Then dredges pumped sand and water from the bay into the streets and under the buildings until the ground was several feet higher, in some places as much as seventeen feet. About five hundred city blocks were raised, and the work lasted until 1911. During the project, residents walked on raised wooden walkways above the mud.

In 1915 another strong hurricane hit Galveston. The seawall and the higher ground held, and far fewer people died, although the storm was severe. Yet the city never regained its old importance. Many historians say the disaster helped Houston, farther inland, to become the region's leading port. Galveston lost a great deal, but its story is still a model of how a community can prepare for the next storm.`,
		tr: `En 1900, Galveston, Texas, era una de las ciudades más ricas del estado y un puerto muy activo en el golfo de México. Estaba en una isla angosta y su punto más alto estaba a menos de nueve pies sobre el nivel del mar. Muchos habitantes se sentían seguros.

El 8 de septiembre de 1900, un huracán empujó una pared de agua de mar, llamada marejada de tormenta, a través de la isla. El agua cubrió casi toda la ciudad y el viento destruyó miles de edificios. Las estimaciones van de unos 6.000 a 12.000 muertos, lo que lo convierte en el desastre natural más mortífero de la historia de Estados Unidos.

Los supervivientes tuvieron que elegir: irse o proteger la ciudad. Eligieron protegerla. Los ingenieros diseñaron un muro de contención de concreto de diecisiete pies de alto, y la construcción empezó en 1902. Más tarde el muro se amplió mucho a lo largo de la costa.

Un muro solo no bastaba, porque la isla era muy baja. Así que la ciudad también decidió elevar el propio terreno. Los trabajadores levantaron con gatos unos dos mil edificios, entre ellos pesadas iglesias de ladrillo. Después unas dragas bombearon arena y agua de la bahía hacia las calles y debajo de los edificios hasta que el suelo quedó varios pies más alto, en algunos lugares hasta diecisiete pies. Se elevaron unas quinientas manzanas y el trabajo se prolongó hasta 1911. Durante el proyecto, los vecinos caminaban sobre pasarelas de madera elevadas por encima del barro.

En 1915 otro huracán fuerte azotó Galveston. El muro y el terreno más alto resistieron y murieron muchas menos personas, aunque la tormenta fue severa. Sin embargo, la ciudad nunca recuperó su antigua importancia. Muchos historiadores dicen que el desastre ayudó a que Houston, más al interior, se convirtiera en el principal puerto de la región. Galveston perdió muchísimo, pero su historia sigue siendo un modelo de cómo una comunidad puede prepararse para la próxima tormenta.`,
		q: `What was Galveston like in 1900? | *a rich port city on an island | a small fishing village | a mountain town || «…one of the richest cities in the state and a busy port…» || ¿Cómo era Galveston en 1900?
How high was its highest ground? | thirty feet | *less than nine feet | exactly at sea level || «…less than nine feet above sea level.» || ¿Qué altura tenía su punto más alto?
What does «Many residents felt safe» suggest about the 1900 hurricane? | They were well prepared. | They had left the island. | *They did not expect such a disaster. || La frase prepara el contraste con la catástrofe: no la esperaban. || ¿Qué sugiere «Many residents felt safe» sobre el huracán de 1900?
What happened on September 8, 1900? | *A hurricane pushed seawater across the island. | A fire destroyed the port. | An earthquake shook the city. || «…a hurricane pushed a wall of seawater… across the island.» || ¿Qué pasó el 8 de septiembre de 1900?
How many people probably died? | about sixty | about sixteen hundred | *at least 6,000 || «Estimates range from about 6,000 to 12,000 deaths…» || ¿Cuántas personas murieron, probablemente?
What does «Estimates range from about 6,000 to 12,000» suggest? | Everyone agrees on the number. | *The exact number is not known. | The number was small. || Un rango de cifras indica una cifra incierta. || ¿Qué sugiere «Estimates range from about 6,000 to 12,000»?
What did the survivors choose to do? | *protect the city | leave the island | do nothing || «The survivors faced a choice… They chose to protect it.» || ¿Qué eligieron hacer los supervivientes?
How high was the seawall? | seven feet | *seventeen feet | seventy feet || «…a concrete seawall seventeen feet high…» || ¿Qué altura tenía el muro?
What else did the city decide to do? | build a dam | move the port | *raise the ground itself || «…the city also decided to raise the ground itself.» || ¿Qué más decidió hacer la ciudad?
How was the ground raised? | *Dredges pumped sand and water into the streets and under the buildings. | Trucks carried rocks from the hills. | Volunteers dug the mud away. || «…dredges pumped sand and water from the bay into the streets and under the buildings…» || ¿Cómo se elevó el terreno?
How did residents move around during the work? | by boat | *on raised wooden walkways | by train || «…residents walked on raised wooden walkways above the mud.» || ¿Cómo se movían los vecinos durante la obra?
What does «A wall alone was not enough, because the island was so low» imply? | The wall was badly built. | The city wanted a bigger wall. | *Waves could still reach the city over such low ground. || La isla era tan baja que el muro solo no era una garantía. || ¿Qué implica «A wall alone was not enough, because the island was so low»?
What happened in 1915? | *Another strong hurricane hit, and far fewer people died. | The seawall collapsed. | Houston was flooded. || «…the seawall and the higher ground held, and far fewer people died…» || ¿Qué pasó en 1915?
What does «Yet the city never regained its old importance» suggest? | *Protection saved lives but could not restore the city's earlier role. | The seawall did not work. | Galveston became the richest city. || «Yet…» introduce un contraste: la protección funcionó, pero la ciudad no volvió a ser lo que era. || ¿Qué sugiere «Yet the city never regained its old importance»?
What do many historians say helped Houston? | the seawall | the 1915 hurricane | *the disaster of 1900 || «Many historians say the disaster helped Houston… to become the region's leading port.» || ¿Qué dicen muchos historiadores que ayudó a Houston?`
	}),
	cloze('en_b2_2_text_editorial', 'Teach students to read the news', {
		covers: ['enb22.discourse', 'enb22.quantifiers-2', 'enb22.noun-phrases', 'enb22.word-formation-2', 'enb22.media', 'enb22.vocabulary'],
		hook: `Un editorial de periódico: una voz que defiende una idea y la ordena con conectores. Dieciséis huecos con los conectores, los cuantificadores y la formación de palabras del nivel.`,
		intro: `Un editorial es un texto de opinión de un periódico. Este defiende una idea concreta: enseñar en las escuelas a leer las noticias con ojo crítico. Faltan dieciséis palabras: conectores formales, cuantificadores, un compuesto con número, palabras formadas con prefijos y sufijos y una pareja fija. Cada hueco tiene una pista pequeña: lee la frase entera antes de escribir. El editorial trata de los medios de comunicación, y el vocabulario viene de allí.`,
		tips: [
			rule(`Pregúntate qué hace la frase en el argumento`, `Antes de escribir un conector, mira cómo se relaciona la frase con la anterior: ¿suma una idea? (moreover); ¿la contradice? (nevertheless); ¿concede un punto? (admittedly); ¿da una razón? (given that); ¿cambia de tema? (as for); ¿resume? (on the whole). La función te da la palabra.`, [[`The test was long. Moreover, it was difficult.`, `El examen fue largo. Además, fue difícil.`, `Moreover`], [`Admittedly, the plan is expensive, but it is fair.`, `Es cierto que el plan es caro, pero es justo.`, `Admittedly`]], [`«However, many people disagree» es un conector que…`, `contradice la idea anterior`, `suma una idea / da una razón`, `However = sin embargo: contradice sin negar.`], { visual: pairs(`la frase…`, `usa…`, [[`suma un argumento`, `moreover`], [`contradice el anterior`, `nevertheless`], [`concede un punto débil`, `admittedly`], [`da una razón`, `given that`]], `Función y conector.`) }),
			rule(`Cantidad, número y guion`, `Para un incontable (money, water) se usa a great deal of; para un plural, the majority of o a great number of. Un compuesto con número va en singular y con guion: a three-day trip, no a three-days trip. Estos pequeños detalles de forma se ven en cada hueco: ¿el nombre es contable o incontable? ¿es singular o plural?`, [[`A great deal of money was lost in the crash.`, `Se perdió mucho dinero en la crisis.`, `A great deal of money`], [`It was a two-hour meeting.`, `Fue una reunión de dos horas.`, `two-hour meeting`]], [`Se dice a ten-____ report.`, `page`, `pages / of pages`, `Con número y guion el nombre va en singular: ten-page.`]),
			rule(`Formación de palabras y parejas fijas`, `Pregúntate qué clase de palabra falta: un adjetivo (unreliable: un- + rely + -able), un verbo (organize, rewrite), un sustantivo (friendship: friend + -ship). Y las parejas fijas se aprenden enteras: make a decision, issue a warning. Si no estás seguro, prueba la palabra en la frase y pregúntate si suena natural.`, [[`That claim is unreliable.`, `Esa afirmación no es fiable.`, `unreliable`], [`The committee will make a decision on Monday.`, `El comité tomará una decisión el lunes.`, `make a decision`]], [`Para hacer algo simple: simple + ____.`, `-ify`, `-hood / -ship`, `Adjetivo + -ify forma un verbo: simplify.`])
		],
		vocab: `a headline = titular
a correction = corrección
evidence = pruebas
a lesson = lección
trust = confianza
a source = fuente
a student = estudiante
a school = escuela
a citizen = ciudadano
a teenager = adolescente
a phone = teléfono
a course = curso`,
		remember: [`Conector: ¿suma, contradice, concede, razona, cambia de tema o resume?`, `Un incontable = a great deal of; número con guion = singular; prefijos y sufijos dan la clase de palabra.`],
		text: `Every day our students see [a great deal of|cantidad · information es incontable|a great number of,many,a few|Information es incontable: a great deal of.] information online, and [the majority of|cantidad · readers es plural|a great deal of,the whole of,each of|Con un plural: the majority of readers.] readers never check where it comes from. [Admittedly|conector · concede un punto|Moreover,As for,Given that|Admittedly concede que parte de la información es buena antes del Nevertheless.], some of it is excellent. [Nevertheless|conector · contradice|Moreover,As for,Given that|Nevertheless: aun así, contradice la idea de que casi todo es bueno.], a headline that is [misleading|formación · mis- + lead|mislead,misleaded,unleading|Un adjetivo después de is: misleading.] can travel around the world before the [correction|sustantivo de correct|corrected,correcting,correctness|El sustantivo es correction: una corrección que aparece.] appears. [Given that|conector · da una razón|As for,Moreover,Nevertheless|Given that + frase: dado que.] most teenagers get their news from a phone, schools cannot ignore the problem.

[As for|conector · cambia de tema|Given that,Moreover,On the whole|As for + nombre: en cuanto a la solución.] the solution, it is simpler than it sounds. A one-[hour|compuesto con número|hours,hours',of hours|Con número y guion el nombre va en singular: one-hour.] lesson each week would be enough to teach three questions: who wrote this, what is the [evidence|incontable · pruebas|evidences,proofs,witnesses|Evidence es incontable: the evidence.], and who gains from it? [Moreover|conector · añade un argumento|Nevertheless,As for,Admittedly|Se suma otro argumento: moreover.], schools that [modernize|formación · modern + -ize|modernify,modernhood,modernship|Un verbo con el sufijo -ize: modernize.] their courses in this way will also [rebuild|formación · re- + build|misbuild,underbuild,unbuild|Re- = otra vez: rebuild.] trust in honest reporting. A small change like this can [make|pareja fija · a difference|do,take,pay|La pareja es make a difference.] a real difference to a student's sense of [citizenship|formación · citizen + -ship|citizenhood,citizenize,citizenify|-ship para una condición: citizenship.]. [On the whole|conector · resume|Given that,As for,Admittedly|On the whole resume: en general.], the cost is small and the benefit is large.`,
		tr: `Cada día nuestros estudiantes se encuentran con muchísima información en internet, y la mayoría de los lectores nunca comprueba de dónde viene. Es cierto que parte de ella es excelente. Aun así, un titular engañoso puede dar la vuelta al mundo antes de que aparezca la corrección. Dado que la mayoría de los adolescentes recibe las noticias desde un teléfono, las escuelas no pueden ignorar el problema.

En cuanto a la solución, es más sencilla de lo que parece. Una lección de una hora a la semana bastaría para enseñar tres preguntas: quién escribió esto, cuáles son las pruebas y quién gana con ello. Además, las escuelas que modernicen así sus cursos también reconstruirán la confianza en el periodismo honesto. Un cambio pequeño como este puede marcar una diferencia real en el sentido de ciudadanía de un estudiante. En general, el costo es pequeño y el beneficio, grande.`
	}),
	dictation('en_b2_2_dictation_debate', 'Debates y argumentos', {
		covers: ['enb22.discourse', 'enb22.hedging', 'enb22.quantifiers-2', 'enb22.law', 'enb22.media', 'enb22.vocabulary'],
		hook: `Frases para discutir con orden: conectores, matices, el vocabulario de la ley y de las noticias. Escucha cada una con calma y escríbela entera: las palabras largas y las comas son lo más difícil.`,
		intro: `Veintidós frases con el vocabulario y los conectores del nivel: moreover, nevertheless, admittedly, on the whole, given that, a great deal of, the majority of, neither, tend to, arguably. Escucha cada una cuantas veces quieras y escríbela. Las dificultades de este dictado son las palabras largas que no se escriben como suenan (nevertheless, unanimous, argument, reliable), los signos de puntuación después de un conector y los apóstrofos. Escribe lo que oyes; si dudas, piensa qué quiere decir la frase y qué palabra encaja.`,
		tips: [
			rule(`Palabras largas que se confunden`, `Nevertheless se escribe en una sola palabra (nunca never the less). Argument pierde la e de argue. Unanimous se oye «yunánimes» y lleva una n y una m. Reliable se oye «riláiabl». Judgment se escribe sin e en inglés americano. Aprende estas palabras con la imagen escrita, no solo con el oído.`, [[`Nevertheless, the argument was convincing.`, `Aun así, el argumento fue convincente.`, `Nevertheless,argument`], [`The verdict was unanimous.`, `El veredicto fue unánime.`, `unanimous`]], [`Oyes «argiúment». Escribes:`, `argument`, `arguement / argumment`, `Argument se escribe sin la e de argue.`], { visual: pairs(`se oye…`, `se escribe…`, [[`«nevertheless»`, `nevertheless (una palabra)`], [`«argiúment»`, `argument`], [`«yunánimes»`, `unanimous`], [`«riláiabl»`, `reliable`]], `Cuatro palabras traicioneras.`) }),
			rule(`Puntuación tras un conector`, `Los conectores formales al inicio de la frase llevan coma después: Moreover, the evidence is clear. Si van después de un punto y coma, llevan coma después y punto y coma antes: The plan is cheap; however, it is slow. En el dictado, escribe la coma aunque no se oiga como una pausa.`, [[`On the whole, the committee made a fair decision.`, `En general, el comité tomó una decisión justa.`, `On the whole,`], [`The plan is cheap; however, it is slow.`, `El plan es barato; sin embargo, es lento.`, `; however,`]], [`Después de «Admittedly» se escribe…`, `una coma`, `un punto / dos puntos`, `Un conector al inicio de la frase lleva coma después.`]),
			rule(`Formas largas, apóstrofos y mayúsculas`, `Los apóstrofos marcan contracciones (can't, it's) y posesivos (the judge's decision). Las contracciones se escriben como se oyen (can't, it's); en un texto muy formal se escribe cannot, do not. Las mayúsculas van al inicio de la frase y en nombres propios (Yellowstone, Texas, the Supreme Court).`, [[`The judge's decision surprised nobody.`, `La decisión del juez no sorprendió a nadie.`, `judge's`], [`The Supreme Court heard the case in March.`, `El Tribunal Supremo oyó el caso en marzo.`, `Supreme Court`]], [`El tribunal de más alto rango de Estados Unidos se escribe…`, `the Supreme Court`, `the supreme court / the Supreme court`, `Los nombres propios llevan mayúscula en cada palabra importante.`])
		],
		remember: [`Nevertheless = una sola palabra. Argument sin e. Unanimous, reliable.`, `Coma después de un conector al inicio. Mayúscula en nombres propios.`],
		exam: `Anotar con exactitud frases largas con conectores, cifras y vocabulario especializado es una tarea habitual de las pruebas de escucha de nivel intermedio alto y lo que haces al tomar apuntes en una reunión.`,
		s: `Moreover, the evidence is clear. | Además, la evidencia es clara.
Nevertheless, many people disagree. | Aun así, mucha gente no está de acuerdo.
Admittedly, the argument is not perfect. | Es cierto que el argumento no es perfecto.
On the whole, the committee made a fair decision. | En general, el comité tomó una decisión justa.
As for the budget, we will discuss it tomorrow. | En cuanto al presupuesto, lo discutiremos mañana.
Given that the data is incomplete, we cannot draw a conclusion. | Dado que los datos están incompletos, no podemos sacar una conclusión.
The jury reached a unanimous verdict after two days. | El jurado llegó a un veredicto unánime después de dos días.
The defendant has the right to remain silent. | El acusado tiene derecho a guardar silencio.
A great deal of the information online is misleading. | Gran parte de la información en internet es engañosa.
The majority of scientists agree with the findings. | La mayoría de los científicos está de acuerdo con los resultados.
Neither of the witnesses saw the whole incident. | Ninguno de los dos testigos vio todo el incidente.
It seems that the study was too small to be reliable. | Parece que el estudio era demasiado pequeño para ser fiable.
Arguably, this is the most important decision of the year. | Se puede argumentar que esta es la decisión más importante del año.
We tend to trust headlines that confirm our opinions. | Solemos confiar en los titulares que confirman nuestras opiniones.
Whoever wrote the article should publish a correction. | Quien haya escrito el artículo debería publicar una corrección.
Driving a gas-powered car is no longer cheap. | Conducir un carro de gasolina ya no es barato.
She is the person whose petition changed the law. | Ella es la persona cuya petición cambió la ley.
I would be grateful if you could reply by Friday. | Le agradecería que pudiera responder antes del viernes.
To some extent, both sides have a point. | Hasta cierto punto, los dos lados tienen razón.
The new rule will be reconsidered next spring. | La nueva norma se reconsiderará la próxima primavera.
Leadership requires patience and honesty. | El liderazgo exige paciencia y honestidad.
Not only did the lake shrink, but it also became saltier. | El lago no solo se redujo, sino que además se volvió más salado.`
	}),
	converse('en_b2_2_speak_conversation', 'Un debate largo', {
		covers: ['enb22.discourse', 'enb22.hedging', 'enb22.quantifiers-2', 'enb22.reporting-advanced', 'enb22.vocabulary'],
		hook: `¿Deben las redes sociales ser responsables de la información falsa que circula en ellas? Defiende una postura, escucha las objeciones, responde con argumentos y termina con una conclusión.`,
		intro: `Una conversación larga con una IA de tu elección, que toma la postura contraria. Tú defiendes la tuya con razones y ejemplos, respondes a sus objeciones, concedes lo que sea justo y cierras con una conclusión. Usa los conectores del nivel (moreover, nevertheless, admittedly, on the whole, given that), los matices (tend to, it seems, arguably, to some extent) y los verbos de reporte (she accused them of…, he denied…). «Slower, please» y «Can you repeat that?» siempre están permitidos. Lo importante es argumentar con orden, no hablar sin errores.`,
		tips: [
			rule(`Abrir tu postura y dar razones`, `Una postura clara se abre con una frase y una razón: In my view, platforms should be responsible, because… Después das un ejemplo y un dato. Para ordenar las razones: First, … Moreover, … Finally, … Evita decir solo «I think»: usa expresiones variadas (I would argue that…, It seems to me that…, I'm convinced that…).`, [[`I would argue that platforms should be responsible.`, `Yo sostendría que las plataformas deben ser responsables.`, `I would argue that`], [`First, false stories spread quickly. Moreover, they are hard to correct.`, `Primero, las noticias falsas se difunden rápido. Además, son difíciles de corregir.`, `First,Moreover`]], [`Para abrir tu postura de manera clara:`, `I would argue that…`, `I am thinking that… / It is me who thinks…`, `I would argue that + postura es una fórmula clara y natural.`], { visual: { kind: `moves`, caption: `Un turno de debate, en orden.`, moves: [{ label: `Position`, de: [`I would argue that…`] }, { label: `Reason`, de: [`because / given that…`] }, { label: `Example`, de: [`For instance…`] }, { label: `Concession`, de: [`Admittedly…, but…`] }, { label: `Conclusion`, de: [`On the whole…`] }] } }),
			rule(`Responder a una objeción`, `Cuando el otro dice algo en contra, no repitas tu opinión: responde. Reconoce un punto (That's a fair point, but…), matiza (To some extent, yes, but…) o cuestiona (I'm not sure that's true, because…). Para recoger lo que dijo: You said that…, You suggested that… Luego vuelve a tu argumento con nevertheless.`, [[`That's a fair point, but it doesn't change my view.`, `Es un buen punto, pero no cambia mi opinión.`, `That's a fair point, but`], [`You suggested that users are responsible. To some extent, they are.`, `Sugeriste que los usuarios son responsables. Hasta cierto punto, lo son.`, `You suggested that,To some extent`]], [`Para responder con respeto a una objeción:`, `That's a fair point, but…`, `You are wrong. / That is nonsense.`, `That's a fair point, but… reconoce y responde con educación.`]),
			rule(`Concluir y hablar de lo dicho`, `Al final resume: On the whole, I still think… / To sum up, … / The main point is that… Y para contar lo que el otro afirmó, usa los verbos de reporte: He accused the companies of ignoring the problem, she admitted that it was hard, he insisted on more rules. Una buena conclusión no repite todo: recuerda la idea central.`, [[`To sum up, companies must take more responsibility.`, `En resumen, las empresas deben asumir más responsabilidad.`, `To sum up`], [`She admitted that the problem was difficult.`, `Admitió que el problema era difícil.`, `admitted that`]], [`Para cerrar tu intervención:`, `To sum up, …`, `Finally and not least, therefore, … / Okay, I am done, bye.`, `To sum up resume tu postura de forma natural.`])
		],
		vocab: `a platform = plataforma
false information = información falsa
a source = fuente
to spread = difundirse
to regulate = regular
a responsibility = responsabilidad
freedom of speech = libertad de expresión
an objection = objeción
a fair point = un buen punto
to sum up = resumir
a conclusion = conclusión
for instance = por ejemplo`,
		remember: [`Postura + razón + ejemplo. Reconoce un punto (admittedly, a fair point) y vuelve a tu argumento (nevertheless).`, `Cierra con on the whole o to sum up. Verbos de reporte: accused of, denied, admitted, insisted on.`],
		exam: `Defender una postura con razones y ejemplos, responder a objeciones, conceder lo que sea justo y cerrar con una conclusión es una tarea típica de una prueba oral de nivel intermedio alto.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 10, minExchanges: 8,
		topic: `Una IA defiende la postura contraria en el debate «¿deben las redes sociales ser responsables de la información falsa?» y tú defiendes la tuya. Abres con una postura clara y razones, respondes a las objeciones de la IA, concedes lo que sea justo, cuentas lo que otras personas han dicho o hecho con verbos de reporte y cierras con una conclusión.`,
		practisePoints: [`Abrir una postura con I would argue that… y dar razones con given that, because`, `Conceder con admittedly o That's a fair point, but… y volver a tu argumento con nevertheless`, `Matizar con tend to, it seems, to some extent, arguably`, `Cerrar con on the whole o to sum up`],
		scoringCriteria: [`defiende una postura clara con al menos dos razones y un ejemplo`, `usa al menos tres conectores formales del nivel (moreover, nevertheless, admittedly, on the whole, given that)`, `responde a al menos una objeción de la IA con un matiz (to some extent, it seems, arguably)`, `cierra con una conclusión y mantiene un tono cortés`],
		targetVocabulary: [`I would argue that`, `moreover`, `nevertheless`, `admittedly`, `on the whole`, `to some extent`, `arguably`, `to sum up`],
		priorityErrors: [`I am agree en vez de I agree`, `la información falsa en plural (informations)`, `despite of en vez de despite / in spite of`, `a great deal of con un plural (a great deal of people)`]
	}),
	write('en_b2_2_write_essay', 'Un ensayo argumentativo', {
		covers: ['enb22.discourse', 'enb22.hedging', 'enb22.quantifiers-2', 'enb22.noun-phrases', 'enb22.vocabulary'],
		hook: `¿Debería una ciudad cerrar su centro a los automóviles? Un ensayo argumentativo toma una postura, la defiende con razones y datos, reconoce una objeción y termina con una conclusión.`,
		intro: `Escribe en la aplicación un ensayo argumentativo de 180 a 220 palabras sobre una pregunta con dos lados, por ejemplo: ¿debería una ciudad cerrar su centro a los automóviles? Después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. Un ensayo tiene una introducción con tu postura, dos o tres párrafos con una razón cada uno (con un ejemplo), un párrafo que reconoce una objeción y la responde (admittedly… nevertheless), y una conclusión. Usa conectores formales, matices (tend to, it seems, arguably) y evita las contracciones.`,
		tips: [
			rule(`La estructura de un ensayo`, `1) Introducción: el tema y tu postura (In my view, … / This essay argues that…). 2) Primera razón con ejemplo. 3) Segunda razón con ejemplo, unida con moreover. 4) Objeción y respuesta: Admittedly, …; nevertheless, … 5) Conclusión: On the whole, … Un párrafo, una idea. El orden de los párrafos es lo que hace convincente el texto.`, [[`In my view, the city center should be closed to cars.`, `En mi opinión, el centro de la ciudad debería cerrarse a los carros.`, `In my view`], [`Admittedly, some shops would lose customers; nevertheless, most would gain.`, `Es cierto que algunas tiendas perderían clientes; aun así, la mayoría saldría ganando.`, `Admittedly,nevertheless`]], [`Para introducir tu postura en un ensayo:`, `In my view, …`, `I'm gonna say that… / My opinion is me…`, `In my view es una forma clara y formal.`], { visual: { kind: `moves`, caption: `Un ensayo, en orden.`, moves: [{ label: `Intro`, de: [`topic + position`] }, { label: `Reason 1`, de: [`argument + example`] }, { label: `Reason 2`, de: [`moreover + example`] }, { label: `Objection`, de: [`admittedly… nevertheless…`] }, { label: `Conclusion`, de: [`on the whole…`] }] } }),
			rule(`Matizar y evitar generalizaciones`, `Un buen ensayo no afirma demasiado. En lugar de «Cars cause all the pollution», escribe Cars are arguably the main cause of pollution o Cars tend to produce more pollution than buses. Otras fórmulas: it seems that, to some extent, a great deal of, the majority of, many (not all). Este matiz hace tu argumento más difícil de refutar.`, [[`Cars tend to produce more pollution than buses.`, `Los carros suelen producir más contaminación que los autobuses.`, `tend to produce`], [`The majority of residents seem to support the plan.`, `La mayoría de los vecinos parece apoyar el plan.`, `The majority of residents seem`]], [`Una frase más prudente que «All people hate traffic» es…`, `Most people tend to dislike traffic.`, `People always hate traffic. / Nobody likes traffic never.`, `Most … tend to matiza la generalización.`]),
			rule(`Estilo formal en un ensayo`, `En un ensayo se evita lo informal: sin contracciones (do not, cannot), sin expresiones de chat ni signos de exclamación, con frases completas y conectores. Usa vocabulario preciso (reduce emissions, public transit, a ban) y los grupos nominales del nivel (a ten-minute walk, a three-lane road). Revisa los números: escríbelos con letras hasta el diez.`, [[`A ten-minute walk is easy for most residents.`, `Una caminata de diez minutos es fácil para la mayoría de los vecinos.`, `A ten-minute walk`], [`The city cannot ignore the problem any longer.`, `La ciudad ya no puede ignorar el problema.`, `cannot ignore`]], [`En un ensayo formal escribirías…`, `The city cannot afford this.`, `The city can't afford this! / The city can't afford this, y'know.`, `Un ensayo formal no usa contracciones ni exclamaciones.`])
		],
		vocab: `a position = postura
an argument = argumento
an objection = objeción
a conclusion = conclusión
the city center = el centro de la ciudad
a car-free zone = una zona sin autos
public transit = transporte público
air pollution = contaminación del aire
a benefit = beneficio
a drawback = inconveniente
to reduce = reducir
a resident = vecino, residente`,
		remember: [`Introducción con postura, dos razones con ejemplo, una objeción respondida y una conclusión.`, `Sin contracciones. Matiza: tend to, it seems, arguably, the majority of.`],
		exam: `Escribir un ensayo argumentativo con una postura clara, razones, una objeción respondida y una conclusión, en unas doscientas palabras, es una tarea habitual de las pruebas de escritura de nivel intermedio alto.`
	}, {
		topic: `Escribe un ensayo argumentativo de 180 a 220 palabras sobre una pregunta con dos lados, por ejemplo: «¿debería una ciudad cerrar su centro a los automóviles?». Presenta tu postura, da dos razones con ejemplos, reconoce una objeción con admittedly y respóndela con nevertheless, y termina con una conclusión. Usa al menos tres conectores formales y dos expresiones de matiz (tend to, it seems, arguably).`,
		practisePoints: [`introducción con postura, dos razones con ejemplo, objeción y conclusión`, `conectores formales: moreover, nevertheless, admittedly, on the whole, given that`, `matices: tend to, it seems that, arguably, to some extent`, `cuantificadores: a great deal of, the majority of, none / neither`],
		scoringCriteria: [`tiene introducción, razones con ejemplos, una objeción respondida y una conclusión`, `usa al menos tres conectores formales correctamente`, `usa al menos dos expresiones de matiz y evita las generalizaciones absolutas`, `tiene entre 180 y 220 palabras y se mantiene en registro formal, sin contracciones`],
		targetVocabulary: [`in my view`, `moreover`, `nevertheless`, `admittedly`, `on the whole`, `tend to`, `arguably`, `a great deal of`],
		priorityErrors: [`contracciones en un ensayo formal (don't, can't)`, `a great deal of con un plural (a great deal of cars)`, `in the whole en vez de on the whole`, `la puntuación después del conector (falta la coma)`],
		charMin: 980, charMax: 1500
	}),
	write('en_b2_2_write_letter', 'Una carta formal a una autoridad', {
		covers: ['enb22.register', 'enb22.discourse', 'enb22.law', 'enb22.noun-phrases', 'enb22.word-formation-2', 'enb22.vocabulary'],
		hook: `Un cruce peligroso, un ruido que no cesa, un permiso que nadie responde: a veces hay que escribir a quien decide. Una carta formal a una autoridad pide algo con claridad, con razones y con cortesía.`,
		intro: `Escribe en la aplicación una carta formal de 180 a 220 palabras a una autoridad (la alcaldía, la oficina de transporte, el director de una escuela): una propuesta o una queja. Después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. La carta tiene la dirección y la fecha (mes primero), el saludo (Dear Mayor Rivera,), el motivo (I am writing to propose… / to complain about…), las razones y los hechos, lo que pides con cortesía (I would be grateful if you could…) y el cierre (Sincerely,). El registro es formal: sin contracciones, con conectores y con vocabulario preciso.`,
		tips: [
			rule(`Estructura de una carta formal`, `Arriba, tu dirección y la fecha (December 5, 2026). Después, el saludo con título y apellido: Dear Ms. Alvarez, o Dear Sir or Madam, si no sabes el nombre. Primer párrafo: por qué escribes. Segundo y tercero: razones y hechos. Último: lo que pides y el cierre (I look forward to your reply. Sincerely,). Termina con tu nombre.`, [[`I am writing to propose a new bus route.`, `Escribo para proponer una nueva ruta de autobús.`, `I am writing to propose`], [`I look forward to your reply.`, `Espero su respuesta.`, `I look forward to`]], [`Para empezar una carta formal diciendo por qué escribes:`, `I am writing to…`, `I want to tell you… / Hey, listen up…`, `I am writing to… es la fórmula de apertura formal.`], { visual: { kind: `moves`, caption: `Una carta formal, en orden.`, moves: [{ label: `Address / date`, de: [`December 5, 2026`] }, { label: `Greeting`, de: [`Dear Ms. Alvarez,`] }, { label: `Reason`, de: [`I am writing to…`] }, { label: `Facts`, de: [`arguments, examples`] }, { label: `Request + close`, de: [`I would be grateful… Sincerely,`] }] } }),
			rule(`Pedir con cortesía`, `Una petición formal es indirecta y larga: I would be grateful if you could…, I would appreciate it if the council would consider…, I would like to request that… (con el subjuntivo: that the council review the plan). Evita I want y You must. Si presentas una queja, mantén el tono firme y educado: The noise has been a problem for months; moreover, it affects the whole neighborhood.`, [[`I would be grateful if you could review this proposal.`, `Le agradecería que pudiera revisar esta propuesta.`, `I would be grateful if you could`], [`I would like to request that the council review the plan.`, `Quisiera solicitar que el concejo municipal revise el plan.`, `request that the council review`]], [`Una petición cortés empieza con…`, `I would appreciate it if you could…`, `I want you to… / You must…`, `I would appreciate it if you could… es indirecta y cortés.`]),
			rule(`Vocabulario preciso y grupos nominales`, `Una carta formal gana fuerza con palabras precisas: a proposal, a hazard (un peligro), residents, a petition, to address (abordar), to take action. Los grupos nominales dan datos: a ten-minute wait, a two-lane road, the safety of children. Los prefijos ayudan a decir lo que falta o sobra: an overcrowded bus, an understaffed office.`, [[`The bus is overcrowded in the morning, which is a hazard for children.`, `El autobús va sobrecargado por la mañana, lo cual es un peligro para los niños.`, `overcrowded,hazard`], [`The office is understaffed, so the wait is long.`, `La oficina tiene poco personal, así que la espera es larga.`, `understaffed`]], [`Una oficina con muy poco personal está…`, `understaffed`, `overstaffed / misstaffed`, `Under- = muy poco: understaffed.`])
		],
		vocab: `a proposal = propuesta
a council = concejo municipal, consejo
a resident = vecino
a hazard = peligro
a petition = petición con firmas
an official = funcionario
to address = abordar
to take action = tomar medidas
a bike lane = ciclovía
a crosswalk = paso de peatones
the safety of children = la seguridad de los niños
a reply = respuesta`,
		remember: [`Dirección y fecha, Dear Ms. …, I am writing to…, hechos, I would be grateful if you could…, Sincerely.`, `Sin contracciones. Vocabulario preciso: a hazard, residents, a petition, to take action.`],
		exam: `Escribir una carta formal a una autoridad, con una propuesta o una queja, razones, una petición cortés y un cierre formal, en unas doscientas palabras, es una tarea habitual de las pruebas de escritura de nivel intermedio alto.`
	}, {
		topic: `Escribe una carta formal de 180 a 220 palabras a una autoridad (la alcaldía, la oficina de transporte o el director de una escuela) con una propuesta o una queja, por ejemplo: un cruce peligroso, una ruta de autobús que falta, el ruido de unas obras. Pon la fecha y el saludo, di por qué escribes, da dos razones o hechos con datos, pide algo con cortesía y cierra con una fórmula formal. No uses contracciones.`,
		practisePoints: [`dirección, fecha (mes primero), saludo y cierre formales (Dear Ms. …, Sincerely)`, `I am writing to propose / complain about… y I would be grateful if you could…`, `registro formal: purchase, inquire, assist, however, given that`, `grupos nominales y vocabulario preciso: a hazard, a ten-minute wait, understaffed`],
		scoringCriteria: [`tiene fecha, saludo, motivo, razones o hechos, una petición cortés y un cierre formal`, `mantiene el registro formal sin contracciones ni expresiones de chat`, `usa al menos dos conectores formales y al menos un grupo nominal con número y guion`, `tiene entre 180 y 220 palabras y se entiende de principio a fin`],
		targetVocabulary: [`I am writing to`, `I would be grateful if you could`, `moreover`, `given that`, `a hazard`, `residents`, `I look forward to your reply`, `Sincerely`],
		priorityErrors: [`contracciones en una carta formal (don't, I'd)`, `I want en vez de I would like / I would be grateful if`, `la fecha en orden español (5 December)`, `falta el saludo o el cierre`],
		charMin: 980, charMax: 1500
	}),
];

export const deck = {
	id: 'en_b2_2_vocabulary',
	extra: `a researcher = investigador
a discovery = descubrimiento
a variable = variable
an observation = observación
a measurement = medición
a margin of error = margen de error
a grant = beca de investigación
a graph = gráfico
a journalist = periodista
a columnist = columnista
a newsroom = redacción
a tabloid = periódico sensacionalista
a scandal = escándalo
propaganda = propaganda
a hoax = engaño
a retraction = retractación
a press release = comunicado de prensa
a subscriber = suscriptor
an anonymous source = fuente anónima
misinformation = desinformación
an appeal = apelación
a plaintiff = demandante
a loophole = vacío legal
a statute = ley, estatuto
a warrant = orden judicial
a prosecutor = fiscal
a settlement = acuerdo extrajudicial
perjury = falso testimonio
an amendment = enmienda
a lawmaker = legislador
a veto = veto
copyright = derechos de autor
emissions = emisiones
an ecosystem = ecosistema
biodiversity = biodiversidad
a habitat = hábitat
sustainability = sostenibilidad
a glacier = glaciar
erosion = erosión
a wetland = humedal
an accent = acento
slang = jerga, argot
a dialect = dialecto
a proverb = proverbio
a loanword = préstamo lingüístico
fluency = fluidez
a pun = juego de palabras
jargon = jerga técnica
a native speaker = hablante nativo`
};

export const scenes = {
	en_b2_2_read_gideon: 'a man in a plain prison shirt seen from the side, sitting at a small metal desk in a prison library, writing with a pencil on lined paper, stacks of law books around him, warm light from a high barred window',
	en_b2_2_listen_jury: 'two friends sitting at a small cafe table with coffee cups, one holding a folded official letter, a courthouse with stone columns visible through the window behind them',
	en_b2_2_read_wolves: 'a pack of gray wolves crossing a snowy river valley in a national park, a herd of elk in the distance, willow bushes along the bank, tall mountains in the background',
	en_b2_2_listen_debate: 'a public library meeting room with rows of folding chairs, a woman moderating at a table beside two speakers, a gas leaf blower and a battery leaf blower on the table, residents raising their hands',
	en_b2_2_read_mono_lake: 'tall pale limestone towers rising from calm shallow salt water at sunrise, gulls flying over the lake, snow-capped mountains in the background, dry desert shore in front',
	en_b2_2_listen_interview: 'a bright university office where a woman in a blazer sits across a desk from a woman in a lab coat, a microscope and glass jars of water samples on a shelf behind them',
	en_b2_2_read_galveston: 'a tall curved concrete seawall along a sandy beach, a city street raised high behind it, a few wooden houses lifted on supports with workers and a long dredge pipe, a calm sea under a clearing sky'
};
