// English B2.2 · Ideas and arguments, first half. See BRIEF.md, BRIEF_B1.md and BRIEF_B2.md.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs } from './lib.mjs';

const EXAM_READ = `Leer un texto largo sobre un hecho o un tema de actualidad, entender la idea principal y lo que el autor da a entender sin decirlo es una tarea habitual de las pruebas de lectura de nivel intermedio alto.`;
const EXAM_LISTEN = `Seguir una conversación natural, captar los datos y entender la actitud y la intención de quien habla es una tarea típica de comprensión oral de nivel intermedio alto.`;

export const quizzes = [
	fill('en_b2_2_cleft', 'Cleft sentences', {
		covers: ['enb22.cleft'],
		hook: `«Lo que necesito es un descanso» y «Fue Ana quien llamó»: el español pone el énfasis con «lo que…» y «fue… quien…». El inglés hace lo mismo, pero con una estructura fija que hay que conocer.`,
		intro: `Una cleft sentence («oración hendida») divide una frase en dos partes para destacar una de ellas. Se usa mucho al hablar y al escribir cuando quieres corregir algo, dar una sorpresa o poner el foco en un dato. Hay tres formas principales: la que empieza con what (What I need is a break), la que empieza con it (It was Ana who called) y las que usan all, the reason, the place, the thing (All I did was ask). En español suenan casi igual, pero en inglés el verbo to be es obligatorio y el orden es rígido.`,
		tips: [
			rule(`What + sujeto + verbo + is / was`, `Lo que quieres destacar va al final, después de is o was. What I need is a break (lo que necesito es un descanso). El what equivale a «lo que» y no se puede omitir ni cambiar por that. El verbo to be tiene que estar siempre: «What I need a break» está mal. Si destacas un verbo, va en infinitivo: What she did was call the police.`, [[`What I want is a quiet weekend.`, `Lo que quiero es un fin de semana tranquilo.`, `What I want is`], [`What surprised me was the silence.`, `Lo que me sorprendió fue el silencio.`, `What surprised me was`]], [`«Lo que quiero es silencio»: ____ I want is silence.`, `What`, `That / Which`, `«Lo que» se dice what en un cleft.`], { trap: `Después de What happened was normalmente va that: What happened was that the bus broke down. No pongas «What happened it was».`, visual: pairs(`frase normal`, `con énfasis`, [[`I need a break.`, `What I need is a break.`], [`The heat bothers me.`, `What bothers me is the heat.`], [`She wanted peace.`, `What she wanted was peace.`]], `El dato importante va al final.`) }),
			rule(`It + is / was + dato + who / that`, `Con it puedes destacar casi cualquier parte: una persona, un lugar, un tiempo, una razón. It was Ana who called (fue Ana quien llamó). It was in 1962 that the town built its first library. Para personas usas who o that; para cosas y tiempos, that (o which para cosas). Sirve para corregir: It wasn't the cold that made us leave; it was the rain.`, [[`It was Marco who drove us home.`, `Fue Marco quien nos llevó a casa.`, `It was Marco who`], [`It was at the airport that we met.`, `Fue en el aeropuerto donde nos conocimos.`, `It was at the airport that`]], [`«Fue en mayo cuando nos conocimos»: It was in May ____ we met.`, `that`, `who / what`, `Después de un tiempo o un lugar va that.`], { visual: { kind: `moves`, caption: `It + to be + el dato + that / who + el resto.`, moves: [{ label: `It was`, de: [`It was …`] }, { label: `el dato`, de: [`Ana`, `in 1935`, `the boss`] }, { label: `who / that`, de: [`who / that …`] }, { label: `el resto`, de: [`called me`, `the company opened`] }] } }),
			rule(`All, the reason, the place, the thing`, `All I did was ask destaca lo poco que hiciste: «lo único que hice fue preguntar»; después de was va el verbo, con o sin to. The reason why / that + sujeto + verbo + is / was (that)…: The reason we moved was the schools. The place where, the thing that, the person who funcionan igual: The thing that worried her was the deadline.`, [[`All he did was nod and smile.`, `Lo único que hizo fue asentir y sonreír.`, `All he did was`], [`The place where we met is now a bank.`, `El lugar donde nos conocimos es ahora un banco.`, `The place where we met is`]], [`«Lo único que hice fue sonreír»: All I ____ was smile.`, `did`, `do / was`, `All I did was + verbo: did en un relato del pasado.`]),
			rule(`Para qué sirve y cuándo no usarlo`, `Un cleft añade peso: úsalo para corregir (It was Nora who lost it, not Leo), para dar énfasis (What I really want is to sleep) o para presentar una sorpresa (What happened next was incredible). Si lo usas en todas las frases, suena exagerado. En la conversación, la voz sube en la palabra que destacas.`, [[`Don't blame Leo. It was Nora who lost the key.`, `No culpes a Leo. Fue Nora quien perdió la llave.`, `It was Nora who`], [`What I really want is to sleep.`, `Lo que de verdad quiero es dormir.`, `What I really want is`]], [`Para corregir un dato: «No fue la lluvia, fue el viento»: It ____ the rain; it was the wind.`, `wasn't`, `didn't / hasn't`, `Para corregir: It wasn't X; it was Y.`], { visual: pairs(`quieres destacar…`, `empieza con…`, [[`una acción o una cosa`, `What …`], [`una persona, un lugar, un tiempo`, `It was … who / that`], [`lo poco que hiciste`, `All I did was …`], [`una causa`, `The reason … was …`]], `Cuatro formas de dar énfasis.`) })
		],
		recall: [`The man who called is my boss. (A2: relativos)`, `What I need is a break. It was Ana who called. (hoy: cleft)`],
		remember: [`What + sujeto + verbo + is / was + dato; el verbo to be nunca falta.`, `It was + dato + that / who: para corregir o destacar una persona, un lugar o un tiempo.`, `All I did was + verbo: lo único que hice.`],
		vocab: `a break = descanso, pausa
a mistake = error
a commute = trayecto al trabajo
noise = ruido
a shrug = encogimiento de hombros
to blame = culpar
to notice = notar
the first store = la primera tienda
at all = en absoluto
by mistake = por error
to surprise = sorprender
peace and quiet = paz y tranquilidad`,
		table: { columns: [`forma`, `idea`, `ejemplo`], rows: [[`What + sujeto + verbo + is / was`, `lo que…`, `What I need is a break.`], [`It was + dato + who / that`, `fue… quien / cuando`, `It was Ana who called.`], [`All + sujeto + did + was + verbo`, `lo único que hice`, `All I did was ask.`], [`The reason / place / thing…`, `la razón / el lugar / lo que`, `The reason I left was the commute.`]] },
		context: [`I didn't plan to leave my job. What I wanted was a short break. All I did was ask for two weeks of vacation. But it was my boss who suggested a different idea: what the company needed was someone to open a new office, and the reason she asked me was that I speak Spanish.`, `No planeaba dejar mi trabajo. Lo que quería era un descanso corto. Lo único que hice fue pedir dos semanas de vacaciones. Pero fue mi jefa quien sugirió otra idea: lo que la empresa necesitaba era alguien que abriera una oficina nueva, y la razón por la que me lo pidió fue que hablo español.`],
		mistakes: [[`What I need it's a break.`, `What I need is a break.`, `Después de la parte con what va is, sin it ni otro sujeto.`], [`It was in 1962 who the town built its library.`, `It was in 1962 that the town built its library.`, `Who es solo para personas: para un tiempo va that.`], [`The reason is because I was tired.`, `The reason is that I was tired.`, `Después de the reason va that, no because.`]],
		s: `____ I need right now is a long vacation. | What | That, Which, It | Lo que necesito ahora son unas vacaciones largas. | «Lo que» al inicio de un cleft se dice what.
It was Ana ____ found the mistake in the report. | who / that | whom, whose, what | Fue Ana quien encontró el error del informe. | Persona sujeto en un it-cleft: who (o that); whom y whose no encajan.
Yesterday all I ____ was send one short email. | did | do, was, had | Ayer lo único que hice fue mandar un correo corto. | All I did was + verbo: en pasado, did.
The reason ____ he left the company was the long commute. | why / that | what, whose, whom | La razón por la que dejó la empresa fue el largo trayecto. | The reason why / that + sujeto + verbo.
What happened ____ that the power went out in the middle of the test. | was | were, did, has | Lo que pasó fue que se fue la luz en medio del examen. | What happened was that…: el verbo es was.
It was in 1935 ____ the company opened its first store. | that | who, what, whose | Fue en 1935 cuando la empresa abrió su primera tienda. | Con un tiempo, el it-cleft lleva that.
What annoys me most ____. | is the noise | - | Lo que más me molesta es el ruido. | What + verbo + is + dato. | tiles: is, the, noise, are, be
It was the manager ____. | who called me / that called me | - | Fue la gerente quien me llamó. | Persona: who o that + verbo. | tiles: who, that, called, me, call
Where we spent the summer ____. | was a tiny island | - | El lugar donde pasamos el verano era una islita. | Where + sujeto + verbo + was + dato. | tiles: was, a, tiny, island, were
It was last winter ____. | that we moved | - | Fue el invierno pasado cuando nos mudamos. | Con un tiempo: that + sujeto + verbo. | tiles: that, we, moved, who, move
Everybody blamed Mark, but it ____ Lucy who broke the window. | was | were, did, has | Todos culparon a Mark, pero fue Lucy quien rompió la ventana. | It was + persona + who, en pasado: was.
The thing ____ surprised me most was the price. | that / which | what, who, whose | Lo que más me sorprendió fue el precio. | The thing + that / which + verbo.
The place ____ I felt safest was my grandmother's kitchen. | where | who, what, whose | El lugar donde me sentía más seguro era la cocina de mi abuela. | The place where + sujeto + verbo.
It was only after the lights went out ____ we noticed the noise. | that | which, what, who | Solo después de que se apagaron las luces notamos el ruido. | It was only after + tiempo + that.
It wasn't the salary ____ made her leave; it was the boss. | that / which | who, whose, where | No fue el sueldo lo que la hizo irse; fue el jefe. | Una cosa sujeto en un cleft: that (o which).
Don't blame Tom. ____ was Sara who forgot to lock the door. | It | What, That, This | No culpes a Tom. Fue Sara quien olvidó cerrar la puerta con llave. | It was + persona + who: empieza con it.
All she did ____ shrug and walk away. | was | were, has, had | Lo único que hizo fue encogerse de hombros e irse. | All she did was + verbo.
The one thing I regret ____ not saying goodbye. | is | are, does, has | Lo único que lamento es no haberme despedido. | The one thing + sujeto + verbo + is.
What the town needs ____ a new library, not another parking lot. | is | are, does, have | Lo que el pueblo necesita es una biblioteca nueva, no otro estacionamiento. | What + sujeto + verbo + is + dato.
It is the quiet ____ I like about this town. | that / which | what, who, whom | Lo que me gusta de este pueblo es la tranquilidad. | It is + cosa + that / which + sujeto + verbo.`
	}),
	fill('en_b2_2_inversion', 'Inversion for emphasis', {
		covers: ['enb22.inversion'],
		hook: `«Nunca he visto un amanecer así»: en español cambias el orden si quieres sonar solemne. En inglés, después de never, hardly o only then, el verbo auxiliar pasa delante del sujeto: Never have I seen…`,
		intro: `La inversión es un recurso de énfasis formal, típico de la escritura, los discursos y las historias dramáticas. Cuando una frase empieza con una expresión negativa o restrictiva (never, rarely, not only, hardly, no sooner, only then, under no circumstances), el auxiliar va ANTES del sujeto, como en una pregunta, pero la frase no es una pregunta: Never have I seen such a sunrise. Si no hay auxiliar, entra do, does o did. Un error muy común en hispanohablantes es dejar el orden normal: «Never I have seen».`,
		tips: [
			rule(`Never, rarely, seldom, little`, `Con estos adverbios al principio, el auxiliar va delante del sujeto: Never have I seen… (I have never seen), Rarely does he complain, Little did she know… Si el verbo está en present simple o past simple, entra do / does / did y el verbo vuelve a la forma base: Seldom does he leave the house.`, [[`Never have I felt so tired.`, `Nunca me he sentido tan cansado.`, `Never have I felt`], [`Rarely does she ask for help.`, `Rara vez pide ayuda.`, `Rarely does she ask`]], [`«Nunca he visto algo igual»: Never ____ seen anything like it.`, `have I`, `I have / I did`, `Con never al principio, el auxiliar va antes del sujeto.`], { trap: `Después de never al principio no se dice «Never I have seen» ni «Never saw I»: es Never have I seen.`, visual: pairs(`orden normal`, `con inversión`, [[`I have never seen it.`, `Never have I seen it.`], [`She rarely asks for help.`, `Rarely does she ask for help.`], [`He didn't know what was coming.`, `Little did he know what was coming.`]], `El auxiliar pasa delante del sujeto.`) }),
			rule(`Not only … but also; hardly … when; no sooner … than`, `Not only did the train arrive late, but it also skipped my station. Hardly had she opened the door when the dog ran out; No sooner had the film started than the power failed. Hardly y no sooner van con el past perfect (had + participio): hardly … when, no sooner … than; no se mezclan. En español los dos son «apenas… cuando».`, [[`Not only did he lie, but he also hid the evidence.`, `No solo mintió, sino que también escondió las pruebas.`, `Not only did he lie`], [`No sooner had the film started than the power failed.`, `Apenas había empezado la película cuando se fue la luz.`, `No sooner had the film started than`]], [`«Apenas había abierto la puerta cuando el perro salió»: Hardly had she opened the door ____ the dog ran out.`, `when`, `than / that`, `Hardly va con when; no sooner va con than.`], { visual: pairs(`empieza con…`, `se completa con…`, [[`Hardly + had + sujeto + participio`, `when`], [`No sooner + had + sujeto + participio`, `than`], [`Not only + auxiliar + sujeto`, `but … also`]], `Cada expresión pide su pareja.`) }),
			rule(`Only then, only after, not until, under no circumstances`, `Only then did she realize… (solo entonces…); Only after the storm passed did the ferry leave; Not until the film ended did we speak. Under no circumstances should you share your password (bajo ninguna circunstancia); At no time was the manager told. La inversión va en la segunda parte, tras la expresión: Only then DID she realize.`, [[`Only then did he open the letter.`, `Solo entonces abrió la carta.`, `Only then did he open`], [`Under no circumstances should you share your password.`, `Bajo ninguna circunstancia debes compartir tu contraseña.`, `Under no circumstances should you share`]], [`«Solo entonces entendí»: Only then ____ I understand.`, `did`, `do / was`, `Pasado simple: entra did y el verbo vuelve a la base.`]),
			rule(`Had I known, Should you need, Were I you`, `En un registro formal, if puede desaparecer del condicional si inviertes el orden: Had I known you were coming, I would have cooked (= If I had known). Should you have any questions, ask the front desk (= If you have). Were I in your position, I would sign (= If I were). Se oye en cartas, contratos y discursos.`, [[`Had I known, I would have called.`, `De haberlo sabido, habría llamado.`, `Had I known`], [`Should you change your mind, let us know.`, `Si cambia de opinión, avísenos.`, `Should you change`]], [`«De haberlo sabido»: ____ I known, I would have called.`, `Had`, `Have / Did`, `If + had + participio se convierte en Had + sujeto + participio.`])
		],
		recall: [`I have never seen it. She rarely asks for help. (B1: adverbios de frecuencia)`, `Never have I seen it. Rarely does she ask for help. (hoy: inversión)`],
		remember: [`Expresión negativa al principio + auxiliar + sujeto: Never have I…, Not only did she…`, `Hardly had … when; no sooner had … than; only then did…; under no circumstances should…`],
		vocab: `a sunrise = amanecer
to complain = quejarse
evidence = prueba
a delay = retraso
a result = resultado
to realize = darse cuenta
an envelope = sobre
to forget = olvidar
tired = cansado
to sit down = sentarse
the whole trip = todo el viaje
a speech = discurso`,
		table: { columns: [`al principio`, `orden`, `ejemplo`], rows: [[`Never, rarely, seldom, little`, `auxiliar + sujeto + verbo`, `Never have I felt so tired.`], [`Not only`, `auxiliar + sujeto + verbo, but … also`, `Not only did he lie, but he also hid it.`], [`Hardly / No sooner`, `had + sujeto + participio + when / than`, `No sooner had we sat down than…`], [`Only then / Not until / Under no circumstances`, `auxiliar + sujeto + verbo`, `Only then did she realize.`]] },
		context: [`I arrived at the lab at dawn. Never had I seen the building so quiet. No sooner had I opened the door than the alarm went off. Only then did I notice the open window. Not only was the equipment gone, but the files had disappeared too.`, `Llegué al laboratorio al amanecer. Nunca había visto el edificio tan silencioso. Apenas había abierto la puerta cuando sonó la alarma. Solo entonces vi la ventana abierta. No solo faltaba el equipo, sino que también habían desaparecido los archivos.`],
		mistakes: [[`Never I have seen such a mess.`, `Never have I seen such a mess.`, `Después de never al principio, el auxiliar va antes del sujeto.`], [`Not only the train arrived late, but it also skipped my station.`, `Not only did the train arrive late, but it also skipped my station.`, `Con not only al principio, entra did y el verbo vuelve a la base.`], [`Hardly she had opened the door than the dog ran out.`, `Hardly had she opened the door when the dog ran out.`, `Hardly va con when e inversión: Hardly had we left.`]],
		s: `Never ____ such a beautiful sunrise. | have I seen | - | Nunca he visto un amanecer tan hermoso. | Never al principio: auxiliar antes del sujeto. | tiles: have, I, seen, saw, did
Not only ____, but she also forgot the documents. | did she arrive late | - | No solo llegó tarde, sino que también olvidó los documentos. | Not only al principio: did + sujeto + verbo base. | tiles: did, she, arrive, late, arrived, does
No sooner ____ than the phone rang. | had we sat down | - | Apenas nos habíamos sentado cuando sonó el teléfono. | No sooner + had + sujeto + participio, y después than. | tiles: had, we, sat, down, have, sit
Hardly ____ when it began to rain. | had we left | - | Apenas habíamos salido cuando empezó a llover. | Hardly + had + sujeto + participio, y después when. | tiles: had, we, left, did, leave
Only then ____ what had happened. | did she realize | - | Solo entonces se dio cuenta de lo que había pasado. | Only then + did + sujeto + verbo base. | tiles: did, she, realize, realized, had
Under no circumstances ____ the door. | should you open | - | Bajo ninguna circunstancia debes abrir la puerta. | Under no circumstances + auxiliar + sujeto + verbo base. | tiles: should, you, open, opened, to
Not until she opened the envelope ____ what the prize was. | did she understand | - | Hasta que no abrió el sobre no entendió cuál era el premio. | Not until + cláusula + did + sujeto + verbo base. | tiles: did, she, understand, understood, had
Only by working together ____ this problem. | can we solve | - | Solo trabajando juntos podemos resolver este problema. | Only by + -ing + auxiliar + sujeto + verbo. | tiles: can, we, solve, solves
Rarely ____ a politician admit a mistake these days. | does | do, did, is | Hoy en día rara vez un político admite un error. | Rarely + does + sujeto singular + verbo base (these days: presente).
Little ____ she know that the letter would change her life. | did | does, was, has | Poco sabía ella que la carta le cambiaría la vida. | Little + did + sujeto + verbo base, en pasado.
Now that he is ill, seldom ____ the old man leave his house. | does | do, is, has | Ahora que está enfermo, el anciano casi nunca sale de su casa. | Seldom + does + sujeto + verbo base, en presente.
She told me nothing. At no point ____ she mention the job. | did | does, had, was | No me dijo nada. En ningún momento mencionó el trabajo. | At no point + did + sujeto + verbo base: pasado.
____ had the meeting started when the fire alarm went off. | Hardly | No sooner, Not only, Seldom | La reunión apenas había empezado cuando sonó la alarma de incendios. | Hardly va con when; no sooner pediría than.
____ had they arrived than the party ended. | No sooner | Hardly, Only then, Not until | Apenas habían llegado cuando terminó la fiesta. | No sooner va con than; hardly pediría when.
Only after the test results arrived ____ the doctor change the treatment. | did | does, had, was | Solo después de que llegaron los resultados cambió la doctora el tratamiento. | Only after + cláusula + did + sujeto + verbo base.
No longer ____ people send letters as often as they used to. | do | does, are, have | Ya no se mandan cartas tan a menudo como antes. | No longer + auxiliar + sujeto: do con people plural.
At no time ____ the workers told about the danger, and later many of them got ill. | were | did, are, do | En ningún momento se informó a los trabajadores del peligro, y después muchos se enfermaron. | At no time + were + sujeto + participio: pasivo en pasado.
Not once during the whole trip ____ she complain. | did | does, is, had | Ni una vez durante todo el viaje se quejó. | Not once + did + sujeto + verbo base.
____ I known about the delay, I would have taken another train. | Had | Have, Did, Would | De haber sabido del retraso, habría tomado otro tren. | Had + sujeto + participio = if + had + participio.
____ you need any help, please call me. | Should | Would, Did, Were | Si necesita ayuda, llámeme, por favor. | Should + sujeto + verbo = if + presente, en registro formal.`
	}),
	listen('en_b2_2_listen_lab', 'The weekend the freezer failed', {
		covers: ['enb22.cleft', 'enb22.inversion'],
		hook: `Tres años de trabajo en un congelador, una tormenta un viernes por la noche y una alarma que nunca sonó. Una científica cuenta el peor fin de semana de su carrera, y cómo salvó algo de él.`,
		intro: `En un pódcast, una microbióloga cuenta el momento en que un experimento salió mal. Es un relato dramático, y por eso oirás las dos formas de énfasis de esta primera parte del nivel: las cleft sentences (What happened was that…, It was Dev who…, All I could do was…) y la inversión (No sooner had I…, Only on Monday did I…, Little did we know…). Escucha primero para entender qué pasó y luego busca los datos. Algunas preguntas piden entender lo que siente o piensa la científica sin que lo diga con esas palabras.`,
		tips: [
			rule(`Cleft sentences al oído`, `En una cleft sentence, el dato importante llega DESPUÉS de is o was. Cuando oyes What happened was… o It was Dev who…, la información clave viene justo a continuación: escucha más atento. Es un aviso de la voz: «ahora viene lo importante».`, [[`What happened was that I lost three years of work.`, `Lo que pasó fue que perdí tres años de trabajo.`, `What happened was that`], [`It was my student who stayed calm.`, `Fue mi estudiante quien mantuvo la calma.`, `It was my student who`]], [`Si oyes «What he suggested was…», lo importante viene…`, `después de was`, `antes de what / en la pregunta`, `El dato clave se dice después de is o was.`], { visual: pairs(`la voz dice…`, `lo importante es…`, [[`What happened was…`, `el hecho`], [`It was Dev who…`, `la persona`], [`All I could do was…`, `lo único que podía hacer`], [`The reason we published was…`, `la causa`]], `Después de was viene el dato.`) }),
			rule(`La inversión marca el drama`, `Never have I…, No sooner had I… than, Only on Monday did I…, Little did we know… son formas dramáticas: la narradora quiere que sientas la sorpresa. Fíjate en el orden: auxiliar + sujeto. Si oyes had I, did we, have I al principio de una frase, esa frase cuenta un momento fuerte de la historia.`, [[`No sooner had I left than a storm cut the power.`, `Apenas me había ido cuando una tormenta cortó la luz.`, `No sooner had I left than`], [`Little did we know what we had.`, `Poco sabíamos lo que teníamos.`, `Little did we know`]], [`Una frase que empieza con «Never have I…» suele expresar…`, `una emoción fuerte`, `un dato sin importancia / una pregunta`, `La inversión se usa para dar énfasis y drama.`]),
			rule(`Entre líneas: lo que quiere decir`, `La científica dice I wouldn't go that far (no llegaría a tanto): no está de acuerdo del todo con la idea de que el desastre fue un regalo. Y I still wish it hadn't happened muestra que lo lamenta aunque aprendió algo. Cuando alguien suaviza o corrige una frase, pregúntate qué opina de verdad.`, [[`I wouldn't go that far.`, `No llegaría a tanto.`, `wouldn't go that far`], [`I still wish it hadn't happened.`, `Todavía deseo que no hubiera pasado.`, `I still wish`]], [`«I wouldn't go that far» significa…`, `que no está del todo de acuerdo`, `que está totalmente de acuerdo / que no entiende`, `Suaviza la idea del otro: no tanto.`])
		],
		vocab: `a freezer = congelador
a sample = muestra
a bacterium = bacteria
a storm = tormenta
a power cut = corte de luz
an alarm = alarma
a tray = bandeja
to thaw = descongelarse
a lab stool = banco de laboratorio
to stay calm = mantener la calma
pointless = inútil
a backup generator = generador de respaldo`,
		remember: [`What happened was… / It was … who…: el dato importante viene después de was.`, `Never have I…, No sooner had I…, Only on Monday did I…, Little did we know…: la inversión marca los momentos fuertes.`],
		exam: EXAM_LISTEN,
		speakers: { Host: 'male', Alvarez: 'female' },
		passageTitle: 'The weekend the freezer failed',
		text: `Host: Today's guest is a microbiologist, and she's here to talk about the worst week of her career. Dr. Alvarez, what happened?
Alvarez: What happened was that I lost three years of work in one weekend. We were studying how a soil bacterium survives in the cold, and we kept hundreds of samples in a freezer at minus eighty degrees.
Host: And the freezer failed?
Alvarez: It was the power that failed. No sooner had I left the building on Friday evening than a storm cut the electricity. Not only did the freezer warm up, but the alarm that was supposed to call my phone never rang.
Host: When did you find out?
Alvarez: Only on Monday morning did I find out. Never have I felt so sick as when I opened that door and saw water on the floor.
Host: So everything was lost?
Alvarez: That's what I thought. All I could do was sit down on a lab stool and stare at the wall. It was my student, Dev, who stayed calm. What he suggested was that we test the samples anyway.
Host: Even though they had thawed?
Alvarez: I told him it was pointless. Hardly had I said it when he'd already pulled out the first tray.
Host: And?
Alvarez: Almost everything was dead. But one tray was alive. Little did we know that those survivors would be the most interesting part of the whole study. They had resisted the cold and the thaw.
Host: So the disaster was a gift?
Alvarez: I wouldn't go that far. I still wish it hadn't happened. But the reason we published the paper was that ruined weekend. And now we have a backup generator, and a rule: under no circumstances does anyone leave on a Friday without testing the alarm.`,
		tr: `Host: Nuestra invitada de hoy es microbióloga y viene a hablar de la peor semana de su carrera. Doctora Alvarez, ¿qué pasó?
Alvarez: Lo que pasó fue que perdí tres años de trabajo en un fin de semana. Estudiábamos cómo sobrevive una bacteria del suelo en el frío y guardábamos cientos de muestras en un congelador a ochenta grados bajo cero.
Host: ¿Y falló el congelador?
Alvarez: Lo que falló fue la electricidad. Apenas había salido del edificio el viernes por la tarde cuando una tormenta cortó la luz. No solo se calentó el congelador, sino que la alarma, que debía llamar a mi teléfono, nunca sonó.
Host: ¿Cuándo se enteró?
Alvarez: Solo el lunes por la mañana me enteré. Nunca me he sentido tan mal como cuando abrí esa puerta y vi agua en el suelo.
Host: ¿Entonces se perdió todo?
Alvarez: Eso pensé. Lo único que pude hacer fue sentarme en un banco del laboratorio y mirar la pared. Fue mi estudiante, Dev, quien mantuvo la calma. Lo que propuso fue que probáramos las muestras de todos modos.
Host: ¿Aunque se hubieran descongelado?
Alvarez: Le dije que era inútil. Apenas lo había dicho cuando él ya había sacado la primera bandeja.
Host: ¿Y?
Alvarez: Casi todo estaba muerto. Pero una bandeja estaba viva. Poco sabíamos que esos sobrevivientes serían la parte más interesante de todo el estudio. Habían resistido el frío y el deshielo.
Host: Entonces, ¿el desastre fue un regalo?
Alvarez: No llegaría a tanto. Todavía desearía que no hubiera pasado. Pero la razón por la que publicamos el artículo fue ese fin de semana arruinado. Y ahora tenemos un generador de respaldo y una regla: bajo ninguna circunstancia se va nadie un viernes sin probar la alarma.`,
		q: `What were the scientists studying? | *how a bacterium survives in the cold | how plants grow in the dark | how freezers work || «how a soil bacterium survives in the cold». || ¿Qué estudiaban los científicos?
How cold was the freezer supposed to be? | minus eight degrees | minus eighteen degrees | *minus eighty degrees || «at minus eighty degrees». || ¿Qué temperatura debía tener el congelador?
What caused the problem? | *A storm cut the electricity. | A student turned it off. | The door was open. || «a storm cut the electricity». || ¿Qué causó el problema?
What does the end of the story suggest about the lab before that weekend? | It had too many students. | *It had no plan for a power cut. | It tested the alarm every day. || Ahora tienen generador y una regla sobre la alarma: antes no tenían ni lo uno ni lo otro. || ¿Qué sugiere el final sobre el laboratorio antes de ese fin de semana?
When did Dr. Alvarez find out about the problem? | on Friday evening | on Sunday night | *on Monday morning || «Only on Monday morning did I find out». || ¿Cuándo se enteró la doctora Alvarez del problema?
What did she see when she opened the freezer room door? | broken glass | *water on the floor | her student || «saw water on the floor». || ¿Qué vio al abrir la puerta?
What does «Never have I felt so sick» show? | *She felt shocked and very upset. | She had a cold. | She was surprised by the food. || Es una frase dramática: expresa el golpe de ver todo perdido. || ¿Qué muestra «Nunca me he sentido tan mal»?
Who stayed calm? | the host | *her student, Dev | the doctor herself || «It was my student, Dev, who stayed calm.» || ¿Quién mantuvo la calma?
What did Dev suggest? | calling the police | buying a new freezer | *testing the samples anyway || «What he suggested was that we test the samples anyway.» || ¿Qué propuso Dev?
What did Dr. Alvarez think of the idea at first? | *She thought it was pointless. | She loved it. | She had already tried it. || «I told him it was pointless.» || ¿Qué pensó al principio de la idea?
What happened to the samples in the end? | They were all fine. | They were all dead. | *Almost all were dead, but one tray was alive. || «Almost everything was dead. But one tray was alive.» || ¿Qué pasó finalmente con las muestras?
Why were the survivors so interesting? | They were the oldest. | *They had resisted both the cold and the thaw. | They were the biggest. || «They had resisted the cold and the thaw.» || ¿Por qué eran tan interesantes los sobrevivientes?
What does «I wouldn't go that far» mean? | She agrees completely. | *She does not fully agree that it was a gift. | She does not understand the question. || Corrige suavemente la idea del conductor del programa. || ¿Qué quiere decir «No llegaría a tanto»?
What can we understand about how she feels now? | She is glad it happened. | *She learned something but still regrets it. | She wants to leave science. || «I still wish it hadn't happened», pero habla de la publicación y de las nuevas reglas. || ¿Qué se entiende sobre cómo se siente ahora?
What is the new rule in the lab? | Nobody works on Fridays. | *Nobody leaves on a Friday without testing the alarm. | Nobody opens the freezer. || «under no circumstances does anyone leave on a Friday without testing the alarm». || ¿Cuál es la nueva regla del laboratorio?`
	}),
	read('en_b2_2_read_tacoma_bridge', 'Galloping Gertie', {
		covers: ['enb22.cleft', 'enb22.inversion', 'enb22.science'],
		hook: `Un puente nuevo, abierto en julio, se retorció como una cinta en noviembre. Una película de aquel día se sigue mostrando a los estudiantes de ingeniería. ¿Qué falló, si el viento no era ni una tormenta?`,
		intro: `El puente de Tacoma Narrows, en el estado de Washington, es uno de los fracasos más famosos de la ingeniería. Es un texto técnico pero sencillo: causas, cifras y una lección final. Lee primero entero para entender qué pasó y por qué, y luego busca los datos. Verás pasados con matices y algunas formas del nivel (What happened next was…). Las preguntas finales piden leer entre líneas: qué quiere decir el autor con una frase corta y qué se aprendió de verdad.`,
		tips: [
			rule(`Causa y consecuencia en un texto técnico`, `Los textos de ciencia y de ingeniería explican por qué ocurrió algo. Busca las palabras de causa: because, so, caused, as a result, which meant, that is why. Y fíjate en las frases que corrigen una idea: it was not the strength of the wind, but the way…: el autor descarta una explicación para dar la buena.`, [[`The deck was solid, so the wind could not pass through.`, `El tablero era sólido, así que el viento no podía pasar.`, `so the wind`], [`It was not the wind itself, but the design that failed.`, `No fue el viento en sí, sino el diseño lo que falló.`, `It was not the wind itself, but the design`]], [`«It was not X, but Y» sirve para…`, `descartar una causa y dar otra`, `añadir dos causas iguales / hacer una pregunta`, `Descarta X y da Y como la causa verdadera.`], { visual: { kind: `timeline`, axis: { start: `1940`, end: `1950`, now: `hoy` }, marks: [{ at: -2.8, label: `July 1940`, de: `The bridge opens.` }, { at: -2.4, label: `Nov. 7, 1940`, de: `It twists and falls.` }, { at: -0.8, label: `1950`, de: `A new bridge opens.` }] } }),
			rule(`Cifras y unidades de EE. UU.`, `El texto usa pies (feet) y millas por hora (mph). Un pie son unos 30 cm: 2,800 feet son unos 850 metros. Una milla son unos 1,6 km: 40 miles per hour son unos 64 km/h. No los conviertas siempre: fíjate en la idea (largo, estrecho, no muy fuerte).`, [[`The main span was 2,800 feet long.`, `El tramo principal medía 2.800 pies.`, `2,800 feet`], [`The wind was blowing at about 40 miles per hour.`, `El viento soplaba a unas 40 millas por hora.`, `40 miles per hour`]], [`40 millas por hora son más o menos…`, `64 km/h`, `40 km/h / 400 km/h`, `Una milla son unos 1,6 km.`]),
			rule(`Inferir lo que no se dice`, `El autor escribe «That was not a storm». No dice «el diseño falló», pero lo da a entender: si el viento no era fuerte, la causa debe ser otra. Cuando una frase es corta y rotunda, pregunta: ¿qué quiere que deduzca el lector? Y si hay un contraste (but, however, yet), lo importante suele venir después.`, [[`That was not a storm, and the bridge had been built for stronger winds.`, `No era una tormenta, y el puente estaba construido para vientos más fuertes.`, `That was not a storm`], [`What happened next was different.`, `Lo que pasó después fue distinto.`, `What happened next was`]], [`«That was not a storm» da a entender que…`, `el viento no explica el desastre`, `hubo una tormenta fuerte / nadie estaba mirando`, `Si el viento no era fuerte, la causa es otra.`])
		],
		vocab: `a bridge = puente
a suspension bridge = puente colgante
a span = tramo, vano
a deck = tablero (del puente)
a lane = carril
a wind tunnel = túnel de viento
to twist = retorcerse
to vibrate = vibrar
a cable = cable
a frame = armazón
a lesson = lección
to survive = resistir, sobrevivir`,
		remember: [`Because / so / as a result marcan la causa; «not X, but Y» descarta una explicación.`, `Un pie = 30 cm; una milla = 1,6 km: 2,800 feet ≈ 850 m; 40 mph ≈ 64 km/h.`],
		exam: EXAM_READ,
		passageTitle: 'Galloping Gertie',
		text: `On the morning of November 7, 1940, a bridge in Washington State began to twist like a ribbon. The Tacoma Narrows Bridge had opened to traffic only four months earlier, in July. Its main span was 2,800 feet long, the third longest of any suspension bridge in the world at the time, and it was unusually narrow, with just two lanes.

Engineers had designed it to be light and slender, partly to save money. Instead of deep, open steel frames, the deck had solid steel sides, and they caught the wind like a sail. Workers noticed the problem even before the opening: on windy days the deck rose and fell in waves, and they nicknamed the bridge "Galloping Gertie." Some drivers crossed it just for the thrill. Engineers tried to fix the movement with cables and hydraulic devices, but nothing worked.

On the day of the collapse, the wind was blowing at about 40 miles per hour. That was not a storm, and the bridge had been built to resist much stronger winds. What happened next was different. The deck began to twist from side to side, one edge rising while the other fell, and the movement grew for about an hour, until large pieces of the road broke away and dropped into the water. No person died. The only victim was a dog, called Tubby, that had been left in a car.

Investigators found that it was not the strength of the wind that destroyed the bridge, but the way a steady wind and a flexible deck acted together. The wind made the deck vibrate harder and harder, an effect engineers call flutter. After the disaster, engineers began to test models of bridges in wind tunnels before building them. A new bridge opened on the same site in 1950, with open steel frames that let the wind pass through. Today it is the old film of the collapse, not the bridge, that most students remember, and it is still shown in engineering classes.`,
		tr: `En la mañana del 7 de noviembre de 1940, un puente del estado de Washington empezó a retorcerse como una cinta. El puente de Tacoma Narrows se había abierto al tráfico solo cuatro meses antes, en julio. Su tramo principal medía 2.800 pies, el tercero más largo de cualquier puente colgante del mundo en esa época, y era inusualmente angosto, con solo dos carriles.

Los ingenieros lo habían diseñado ligero y esbelto, en parte para ahorrar dinero. En lugar de armazones de acero profundos y abiertos, el tablero tenía costados de acero sólidos, y estos atrapaban el viento como una vela. Los obreros notaron el problema incluso antes de la inauguración: los días de viento el tablero subía y bajaba en olas, y le pusieron al puente el apodo de «Galloping Gertie» (Gertie la galopante). Algunos conductores lo cruzaban solo por la emoción. Los ingenieros intentaron arreglar el movimiento con cables y dispositivos hidráulicos, pero nada funcionó.

El día del derrumbe, el viento soplaba a unas 40 millas por hora. No era una tormenta, y el puente estaba construido para resistir vientos mucho más fuertes. Lo que pasó después fue distinto. El tablero empezó a retorcerse de lado a lado, con un borde subiendo mientras el otro bajaba, y el movimiento creció durante una hora, hasta que grandes trozos de la calzada se soltaron y cayeron al agua. No murió ninguna persona. La única víctima fue un perro, llamado Tubby, que se había quedado en un automóvil.

Los investigadores descubrieron que no fue la fuerza del viento lo que destruyó el puente, sino la forma en que un viento constante y un tablero flexible actuaron juntos. El viento hacía vibrar el tablero cada vez más fuerte, un efecto que los ingenieros llaman flutter (aleteo). Después del desastre, los ingenieros empezaron a probar modelos de puentes en túneles de viento antes de construirlos. En 1950 se abrió un puente nuevo en el mismo lugar, con armazones de acero abiertos que dejaban pasar el viento. Hoy es la vieja película del derrumbe, y no el puente, lo que más recuerdan los estudiantes, y todavía se muestra en las clases de ingeniería.`,
		q: `How long after it opened did the bridge fall? | about four years | *about four months | about four days || «had opened … only four months earlier». || ¿Cuánto tiempo después de abrirse cayó el puente?
Why was the bridge unusual? | *It was very long but narrow, with two lanes. | It was very short and wide. | It was made of wood. || «unusually narrow, with just two lanes». || ¿Por qué era inusual el puente?
Why did the engineers make it light and slender? | for safety | for beauty only | *partly to save money || «partly to save money». || ¿Por qué lo hicieron ligero y esbelto?
What was the problem with the solid sides of the deck? | They were too heavy. | They were painted. | *They caught the wind like a sail. || «they caught the wind like a sail». || ¿Qué problema tenían los costados sólidos del tablero?
What was the nickname of the bridge? | *Galloping Gertie | Tacoma Tom | The Ribbon || «nicknamed the bridge Galloping Gertie». || ¿Cuál era el apodo del puente?
What does it suggest that some drivers crossed the bridge «just for the thrill»? | *Its movement was strange and well known. | The bridge was free. | Drivers were not afraid of wind. || Si cruzaban por la emoción, el movimiento ya era llamativo y conocido. || ¿Qué sugiere que algunos conductores cruzaran «solo por la emoción»?
Did the engineers' first fixes work? | *No, nothing worked. | Yes, completely. | Yes, but only in summer. || «but nothing worked». || ¿Funcionaron los primeros arreglos de los ingenieros?
How strong was the wind on the day of the collapse? | about 4 miles per hour | about 140 miles per hour | *about 40 miles per hour || «at about 40 miles per hour». || ¿Qué fuerza tenía el viento el día del derrumbe?
Why does the author write «That was not a storm»? | *to show that the wind alone cannot explain the disaster | to say the day was calm | to make the story longer || Si el viento no era una tormenta, la causa estaba en el diseño. || ¿Por qué escribe el autor «No era una tormenta»?
What did the deck do that morning? | It stayed still. | It slid into the water at once. | *It twisted from side to side for about an hour. || «The deck began to twist from side to side… for about an hour». || ¿Qué hizo el tablero esa mañana?
Who died in the collapse? | the drivers | two workers | *only a dog | no one and nothing || «No person died. The only victim was a dog». || ¿Quién murió en el derrumbe?
What do engineers call the effect that destroyed the bridge? | *flutter | gallop | a storm || «an effect engineers call flutter». || ¿Cómo llaman los ingenieros al efecto que destruyó el puente?
What did engineers start doing after the disaster? | They stopped building bridges. | *They tested models in wind tunnels first. | They built only short bridges. || «began to test models of bridges in wind tunnels». || ¿Qué empezaron a hacer los ingenieros después del desastre?
What can we conclude about the original designers? | They had tested everything carefully. | *They did not understand how wind could act on a light, flexible deck. | They wanted the bridge to fall. || El texto dice que el tablero era ligero y flexible y que el viento lo hizo vibrar. || ¿Qué podemos concluir sobre los diseñadores originales?
Why is the film still shown in engineering classes? | *It teaches a clear lesson about design and wind. | It is a funny movie. | It is the only film about bridges. || «it is still shown in engineering classes»: enseña una lección clara. || ¿Por qué se sigue mostrando la película en las clases de ingeniería?`
	}),
	fill('en_b2_2_emphasis', 'Emphasis: do, the very, at all', {
		covers: ['enb22.emphasis'],
		hook: `«¡Sí que cerré la puerta!» y «¿Qué demonios haces ahí?»: en español subes la voz o añades «sí que», «demonios». En inglés el énfasis se hace con palabras concretas: I DID lock it, what on earth, the very thing.`,
		intro: `Además de las cleft sentences y la inversión, el inglés tiene pequeñas palabras de énfasis muy usadas. Con do / does / did antes del verbo (I did lock it) contradices a alguien o confirmas con fuerza. The very sirve para decir «justo» (the very thing I wanted). At all y whatsoever refuerzan una negación (not at all). On earth y whatever for añaden sorpresa o enojo a una pregunta, y los pronombres con -self (myself, herself) subrayan quién hizo algo. Casi todas se marcan con la voz: en la escritura, a veces con letra cursiva o mayúscula.`,
		tips: [
			rule(`Do / does / did enfático`, `Se pone do, does o did antes del verbo base, y se acentúa: I DID lock the door (¡sí que cerré la puerta!). Sirve para contradecir (You didn't call. – I DID call!), para confirmar (She does look tired) y para ser más cortés o insistente con una orden: Do call me; Do be careful. El verbo después de do va siempre en base: no «I did locked».`, [[`He says he is busy, but he does find time for golf.`, `Dice que está ocupado, pero sí encuentra tiempo para el golf.`, `does find`], [`Do call me if you need anything.`, `Llámame, por favor, si necesitas algo.`, `Do call`]], [`«Sí me gustó»: I ____ like it.`, `did`, `do / was`, `Pasado: did + verbo base, con acento en did.`], { trap: `Después de do / does / did enfático el verbo va en base: «I did locked it» y «she does loves» están mal.`, visual: pairs(`sin énfasis`, `con énfasis`, [[`I locked the door.`, `I DID lock the door.`], [`She looks tired.`, `She DOES look tired.`], [`Come in.`, `Do come in.`]], `El auxiliar sube la voz.`) }),
			rule(`The very, the same, such`, `The very + nombre = «justo ese»: the very thing I needed, the very last day, the very same day, the very moment (en ese preciso momento). Además, such + (a) + nombre da énfasis a un sustantivo (such a mess); so se usa con adjetivos y adverbios (so tired). Con the very no puedes poner a: «a very thing» no existe.`, [[`That is the very thing I needed.`, `Eso es justo lo que necesitaba.`, `the very thing`], [`It was such a long meeting!`, `¡Fue una reunión tan larga!`, `such a long meeting`]], [`«Ese mismo día»: on the ____ same day.`, `very`, `such / so`, `The very same = ese mismo.`], { visual: pairs(`expresión`, `significa…`, [[`the very last day`, `precisamente el último día`], [`the very same day`, `ese mismo día`], [`the very moment`, `en ese preciso momento`], [`such a mess`, `semejante desorden`]], `Cuatro usos habituales.`) }),
			rule(`At all, whatsoever, not a single`, `At all refuerza una negación o una pregunta: I don't like it at all; Do you have any questions at all? Whatsoever va tras un nombre negativo y es más fuerte: There is no doubt whatsoever. Not a single + nombre es «ni uno solo»: not a single shop opened. Para responder a «¿le importa si…?», Not at all significa «en absoluto» (no me importa).`, [[`There is no sign of damage whatsoever.`, `No hay ninguna señal de daño.`, `whatsoever`], [`Not a single shop was open.`, `Ni una sola tienda estaba abierta.`, `Not a single shop`]], [`«No me gusta nada»: I don't like it ____ all.`, `at`, `in / by`, `At all refuerza la negación.`]),
			rule(`On earth, whatever for, y -self`, `En una pregunta, on earth o ever añaden sorpresa o enojo: Where on earth have you been? How on earth did you find me? Whatever for? es «¿para qué demonios?». Los pronombres con -self subrayan quién: I fixed it myself (yo mismo, sin ayuda); The mayor herself opened the shop (ella en persona).`, [[`How on earth did you find my house?`, `¿Cómo demonios encontraste mi casa?`, `How on earth`], [`I fixed the bike myself.`, `Arreglé la bicicleta yo mismo.`, `myself`]], [`«Pintamos la casa nosotros mismos»: We painted the house ____.`, `ourselves`, `us / ours`, `Para subrayar quién lo hizo: ourselves (we).`], { visual: pairs(`quieres decir…`, `dices…`, [[`¿qué demonios…?`, `What on earth…?`], [`¿para qué…?`, `Whatever for?`], [`yo mismo`, `myself`], [`ni uno solo`, `not a single`]], `Cuatro fórmulas con carácter.`) })
		],
		recall: [`I locked the door. I don't like it. (A2: pasado y negación)`, `I DID lock the door. I don't like it at all. (hoy: énfasis)`],
		remember: [`do / does / did + verbo base, con acento: I DID lock it, Do come in.`, `the very thing, not at all, no … whatsoever, what on earth, I did it myself.`],
		vocab: `a roof = techo, azotea
a ladder = escalera de mano
evidence = prueba
a meeting = reunión
a mess = desorden
to look for = buscar
a director = directora
whatsoever = en absoluto
to help yourself = servirse
to fix = arreglar
to contradict = contradecir
a single person = una sola persona`,
		table: { columns: [`expresión`, `uso`, `ejemplo`], rows: [[`do / does / did + base`, `contradecir o confirmar`, `I did lock it.`], [`the very + nombre`, `justo ese`, `the very thing I needed`], [`at all / whatsoever`, `refuerza una negación`, `Not at all. No proof whatsoever.`], [`on earth / whatever for`, `sorpresa en una pregunta`, `What on earth…? Whatever for?`], [`myself, herself…`, `subrayar quién`, `I did it myself.`]] },
		context: [`I did lock the door, I swear. That is the very thing I told the police. There is no sign of a break-in whatsoever, and nothing is missing at all. What on earth happened? My neighbor says she saw nobody. Not a single car passed.`, `Sí cerré la puerta con llave, lo juro. Eso es justo lo que le dije a la policía. No hay señal de robo en absoluto y no falta nada. ¿Qué demonios pasó? Mi vecina dice que no vio a nadie. Ni un solo carro pasó por la calle.`],
		mistakes: [[`I did locked the door.`, `I did lock the door.`, `Después de did enfático va el verbo base, sin -ed.`], [`I don't have no money at all.`, `I don't have any money at all.`, `En inglés estándar no se acumulan dos negaciones: don't have any.`], [`That was a very thing I needed.`, `That was the very thing I needed.`, `The very lleva siempre the; no se dice a very thing.`]],
		s: `You say you didn't lock it. – I ____ lock it! I remember turning the key. | did | do, was, have | Dices que no la cerraste con llave. – ¡Sí la cerré! Recuerdo haber girado la llave. | Contradecir en pasado: did + verbo base.
She says she doesn't care for jazz, but she ____ love this song when you played it yesterday. | did | does, do, was | Dice que el jazz no le gusta, pero ayer, cuando pusiste esta canción, sí le encantó. | Yesterday pide pasado: did enfático + verbo base.
Please ____ come in and sit down. | do | does, did, be | Por favor, pase y siéntese. | Una invitación con más fuerza: do + verbo base.
That's the ____ thing I was looking for! | very | more, much, quite | ¡Eso es justo lo que buscaba! | The very + nombre = justo ese.
She started to cry at the very ____ of the movie, before anything sad had happened. | start / beginning | end, middle, top | Se puso a llorar justo al principio de la película, antes de que pasara algo triste. | Antes de que pasara algo triste: the very start.
Do you mind if I open the window? – Not ____ all. | at | in, by, for | ¿Le importa si abro la ventana? – En absoluto. | Not at all = en absoluto.
There is no evidence ____ that the water is unsafe. | whatsoever | everywhere, however, nowhere | No hay ninguna prueba de que el agua no sea segura. | No evidence whatsoever = ninguna prueba.
What ____ earth are you doing on the roof? | on | in, at, to | ¿Qué demonios haces en el techo? | What on earth…? expresa sorpresa.
He wants to buy a third ladder. – Whatever ____? He already has two. | for | with, of, to | Quiere comprar una tercera escalera. – ¿Para qué demonios? Ya tiene dos. | Whatever for? = ¿para qué?
Nobody helped me carry the table. I did it ____. | myself | me, mine, itself | Nadie me ayudó a cargar la mesa. Lo hice yo mismo. | Subraya quién lo hizo: myself.
The director ____ called to apologize, not her assistant. | herself | himself, itself, her | La directora misma llamó para disculparse, no su asistente. | Para subrayar quién llamó: the director herself.
It was ____ a long meeting that half of us fell asleep. | such | so, very, too | Fue una reunión tan larga que la mitad se durmió. | such + a + nombre; so iría con un adjetivo solo.
I know he says he's not interested, but he ____ keep asking about you. | does | do, did, is | Sé que dice que no le interesa, pero sí sigue preguntando por ti. | Presente, tercera persona: does + verbo base.
Honestly, I ____ want to help you right now, but I have no time today. | do | did, am, can | La verdad, sí quiero ayudarte ahora, pero hoy no tengo tiempo. | Presente con yo: do + verbo base.
Not a ____ person came to the meeting. | single | only, alone, each | Ni una sola persona vino a la reunión. | Not a single + nombre = ni uno solo.
The very ____ of living without a phone makes her nervous. | idea / thought | quickly, yesterday, lazy | La sola idea de vivir sin teléfono la pone nerviosa. | The very idea = la sola idea.
Do ____ yourself to more soup! There's plenty. | help | to help, helped, helping | ¡Sírvete más sopa! Hay de sobra. | Do + verbo base: do help yourself.
This is the ____ first time I've seen snow. | very | much, most, quite | Esta es la primerísima vez que veo nieve. | The very first = la primerísima.
You say she forgot, but she ____ the letter on Monday. | did send | - | Dices que se olvidó, pero ella sí mandó la carta el lunes. | Énfasis en pasado: did + verbo base. | tiles: did, send, does, do
Look at the two of them together: he ____ look like his father! | does | do, did, is | Míralos juntos: ¡sí se parece a su padre! | Presente, tercera persona: does + verbo base.`
	}),
	fill('en_b2_2_relative_advanced', 'Whom, whose, in which, whatever', {
		covers: ['enb22.relative-advanced'],
		hook: `«La persona con quien hablé» y «la casa en la que crecí»: en español la preposición va delante de «quien» o «la que». En inglés formal también: the person with whom I spoke, the house in which I grew up.`,
		intro: `Ya conoces who, which, that y whose en cláusulas simples. En un registro más formal, la preposición puede ir delante del relativo (to whom, in which) y el objeto de una persona se dice whom. Además, whatever, whoever, wherever, whenever y however significan «cualquier cosa que», «quien sea que», «dondequiera que» y se usan para generalizar. En la conversación casi siempre se dice The person I spoke to; la forma con preposición delante es formal y escrita. Aquí practicas las dos y aprendes cuándo usar cada una.`,
		tips: [
			rule(`Whom y whose`, `Whom es la forma formal del objeto de una persona: The woman whom I met was a lawyer (en conversación: The woman I met). Después de una preposición, whom es obligatorio en el estilo formal: the teacher with whom I studied. Whose indica posesión de personas y también de cosas: The student whose essay won the prize is my cousin.`, [[`The teacher with whom I studied retired last year.`, `La profesora con quien estudié se jubiló el año pasado.`, `with whom`], [`The student whose essay won the prize is my cousin.`, `El estudiante cuyo ensayo ganó el premio es mi primo.`, `whose essay won the prize`]], [`«El médico con quien hablé»: The doctor to ____ I spoke.`, `whom`, `who / which`, `Tras una preposición, con personas: whom.`], { trap: `Después de una preposición nunca va who: to whom, with whom, for whom, no «to who».`, visual: pairs(`conversación`, `formal`, [[`The friend I spoke to.`, `The friend to whom I spoke.`], [`The street she lives on.`, `The street on which she lives.`], [`The town he comes from.`, `The town from which he comes.`]], `La preposición pasa delante del relativo.`) }),
			rule(`Preposición + which / whom`, `Con cosas va which: in which, at which, for which, by which. La preposición ya no va al final: The town in which she lives is small (= The town she lives in is small). Con of puede ir después de un cuantificador: some of whom, many of which: He has four cousins, three of whom study law.`, [[`The school at which he teaches is private.`, `La escuela en la que enseña es privada.`, `at which`], [`He has four cousins, three of whom study law.`, `Tiene cuatro primos, tres de los cuales estudian derecho.`, `three of whom`]], [`«El tema sobre el que hablamos»: The topic about ____ we talked.`, `which`, `that / what`, `Tras una preposición, con cosas: which.`]),
			rule(`Whatever, whoever, wherever, whenever`, `Se forman con el relativo + ever y significan «cualquiera que»: Whatever you choose, I'll be happy (elijas lo que elijas); Whoever left the lights on must turn them off (quien haya dejado las luces); Wherever he travels, he takes a notebook (dondequiera que viaje); Whenever you're ready (cuando quieras). Sirven para decir «no importa cuál».`, [[`Whatever you choose, I'll be happy.`, `Elijas lo que elijas, yo estaré contenta.`, `Whatever you choose`], [`Wherever he travels, he takes a notebook.`, `Dondequiera que viaja, lleva un cuaderno.`, `Wherever he travels`]], [`«Cuando quieras»: ____ you are ready, call me.`, `Whenever`, `Whatever / Wherever`, `Un momento, no importa cuál: whenever.`], { visual: pairs(`palabra`, `significa…`, [[`whatever`, `lo que sea, cualquier cosa que`], [`whoever`, `quien sea, cualquiera que`], [`wherever`, `dondequiera que`], [`whenever`, `siempre que, cuando sea`]], `Relativo + ever = no importa cuál.`) }),
			rule(`Elegir entre las formas`, `Pregunta: ¿persona o cosa?, ¿sujeto u objeto?, ¿hay preposición? Persona objeto o tras preposición: whom (formal). Persona posesiva: whose. Cosa tras preposición: which. «No importa»: whatever / whoever / wherever. En la conversación, la frase suena natural con la preposición al final y sin whom.`, [[`The man you met yesterday is my uncle.`, `El hombre que conociste ayer es mi tío.`, `you met`], [`The man whom you met yesterday is my uncle.`, `El hombre a quien conociste ayer es mi tío.`, `whom you met`]], [`En un correo formal: The client ____ I spoke yesterday…`, `with whom`, `who with / that with`, `Formal: preposición + whom.`])
		],
		recall: [`The man who called is my boss. The book that I read… (A2: who, which, that)`, `The man to whom I wrote. Whatever you decide. (hoy: formal y generalizar)`],
		remember: [`Persona: who (sujeto), whom (objeto o tras preposición); cosa: which; de quién: whose.`, `Whatever, whoever, wherever, whenever = no importa qué, quién, dónde, cuándo.`],
		vocab: `a colleague = colega
a lawyer = abogado
a client = cliente
a tenant = inquilino
a stranger = desconocido
a neighbor = vecino
the reason = la razón
to support = apoyar
to share = compartir
tidy = ordenado
a message = mensaje
to grow up = crecer`,
		table: { columns: [`forma`, `se usa con…`, `ejemplo`], rows: [[`whom`, `persona (objeto / tras preposición)`, `the man to whom I wrote`], [`whose`, `posesión`, `the woman whose car…`], [`in / at / for which`, `cosa tras preposición`, `the house in which…`], [`whatever / whoever`, `no importa cuál`, `Whatever you decide…`], [`some / many of whom`, `de los cuales`, `two of whom live abroad`]] },
		context: [`The company for which I work has offices in six countries. The manager with whom I share a project, whose English is perfect, told me I could work wherever I like. Whenever I need advice, I ask her. Whatever happens, she always stays calm.`, `La empresa para la que trabajo tiene oficinas en seis países. La gerente con quien comparto un proyecto, cuyo inglés es perfecto, me dijo que puedo trabajar donde quiera. Siempre que necesito un consejo, se lo pido a ella. Pase lo que pase, siempre conserva la calma.`],
		mistakes: [[`The lawyer to who I wrote didn't answer.`, `The lawyer to whom I wrote didn't answer.`, `Tras una preposición, con personas, va whom, no who.`], [`The room in that we met is now an office.`, `The room in which we met is now an office.`, `Tras una preposición no puede ir that: in which.`], [`Whatever called you, you must answer.`, `Whoever called you, you must answer.`, `Para una persona desconocida se dice whoever, no whatever.`]],
		s: `The colleague with ____ I share an office is very tidy. | whom | who, which, whose | La colega con quien comparto oficina es muy ordenada. | Persona tras una preposición, en estilo formal: whom.
The woman ____ car was stolen called the police. | whose | who, whom, which | La mujer a quien le robaron el carro llamó a la policía. | Posesión: whose + nombre.
The house in ____ she grew up is now a museum. | which | that, where, whom | La casa en la que creció es ahora un museo. | Cosa tras una preposición: in which.
She has three sisters, two of ____ live abroad. | whom | who, which, them | Tiene tres hermanas, dos de las cuales viven en el extranjero. | Persona tras of: two of whom.
____ you decide, I will support you. | Whatever | Whoever, Wherever, Whenever | Decidas lo que decidas, te apoyaré. | Una cosa, no importa cuál: whatever.
____ called you didn't leave a message. | Whoever | Whatever, Wherever, Whenever | Quien te haya llamado no dejó mensaje. | Una persona desconocida: whoever.
____ you go in this city, you find a café on every corner. | Wherever | Whatever, Whoever, Whenever | Adondequiera que vayas en esta ciudad, encuentras un café en cada esquina. | Un lugar, no importa cuál: wherever.
The client to ____ I wrote last week has not answered. | whom | who, which, whose | El cliente al que escribí la semana pasada no ha respondido. | Persona tras to: whom.
There is a strange rule, but nobody knows the reason for ____ it exists. | which | whom, what, that | Hay una regla extraña, pero nadie sabe la razón por la que existe. | Cosa tras for: for which.
The neighbors, ____ dog barks all night, are very friendly. | whose | who, whom, which | Los vecinos, cuyo perro ladra toda la noche, son muy simpáticos. | Posesión: whose dog.
Take ____ you need from the shelf. | whatever | whoever, wherever, whenever | Toma de la repisa lo que necesites. | Cualquier cosa que: whatever.
The senator, for ____ the new law was named, attended the ceremony. | whom | who, which, whose | El senador, en cuyo honor se nombró la nueva ley, asistió a la ceremonia. | Persona tras for: for whom.
Call me ____ you need help; I'm always available. | whenever | wherever, whoever, whatever | Llámame cuando necesites ayuda; siempre estoy disponible. | Un momento, no importa cuál: whenever.
This is the town in ____ my grandfather was born. | which | whom, whose, what | Este es el pueblo en el que nació mi abuelo. | Cosa tras una preposición: in which.
The people with ____ she travels all speak three languages. | whom | who, which, whose | Las personas con quienes viaja hablan tres idiomas. | Personas tras with: with whom.
She is so talented that, ____ she moves to, a company will hire her. | wherever | whatever, whoever, whenever | Es tan talentosa que, a donde sea que se mude, una empresa la contratará. | to + lugar, no importa cuál: wherever.
The study, the results of ____ were published in May, surprised many experts. | which | whom, whose, that | El estudio, cuyos resultados se publicaron en mayo, sorprendió a muchos expertos. | Cosa tras of: the results of which.
____ you say to her, she won't change her mind. | Whatever | Whoever, Wherever, Whenever | Digas lo que digas, no cambiará de opinión. | No importa qué cosa: whatever.
____ wins the race will get a free ticket. | Whoever | Whatever, Wherever, Whenever | Quien gane la carrera recibirá un boleto gratis. | Una persona, no importa cuál: whoever.
The engineer ____ you met at the conference is my cousin. | whom / who / that | whose, which, where | El ingeniero que conociste en el congreso es mi primo. | Objeto de persona: whom, who o that (whom en estilo formal).`
	}),
	hunt('en_b2_2_hunt_lab', 'El laboratorio', 'quest_b2_2_suchbild_labor', spots(`a fume hood = campana extractora de gases
a fridge = refrigerador, nevera
a lab table = mesa de laboratorio
a window = ventana
a sink = lavabo, pileta
a gas cylinder = cilindro de gas
a chain = cadena
a lab coat = bata de laboratorio
a fire extinguisher = extintor
a stool = banco, taburete
a battery = batería, pila
a molecule model = modelo de molécula
a fossil = fósil
an aquarium = acuario, pecera
a first-aid kit = botiquín @ first-aid box
a telescope = telescopio
a Bunsen burner = mechero Bunsen
a faucet = grifo, llave del agua @ tap
a centrifuge = centrífuga
an Erlenmeyer flask = matraz Erlenmeyer
a retort stand = soporte universal
a funnel = embudo
a balance = balanza
a clipboard = tablilla con sujetapapeles
a test-tube rack = gradilla de tubos de ensayo
a beaker = vaso de precipitados
a petri dish = caja de Petri
a magnifying glass = lupa
some tweezers = pinzas
a magnet = imán
a mortar = mortero
a dropper bottle = frasco con gotero`), {
		covers: ['enb22.science', 'enb22.us-uk', 'enb22.vocabulary'],
		hook: `Un laboratorio un poco desordenado con treinta y dos cosas escondidas: del telescopio a las pinzas y del fósil a la centrífuga. Tócalas todas y aprende cómo las llama un estadounidense.`,
		intro: `Una búsqueda en el dibujo de un pequeño laboratorio de ciencias: una bata, un cilindro de gas con su cadena, una campana extractora, un modelo de molécula colgado del techo y una mesa llena de cristalería. La tarjeta dice «Find a beaker.» y tú tocas el vaso en el dibujo. En la siguiente ronda se esconde el artículo y eliges a, an o some. Hay palabras que cambian entre el inglés americano y el británico: faucet (tap), first-aid kit (first-aid box), fridge o refrigerator. Y verás nombres que se escriben igual que en español, pero se pronuncian distinto: centrifuge, fossil, aquarium.`,
		tips: [
			rule(`a, an o some`, `Se elige por el sonido: an aquarium, an Erlenmeyer flask (vocal); a beaker, a faucet (consonante). Lo que va siempre en plural, como las pinzas, lleva some: some tweezers (y para contarlas, a pair of tweezers). Los nombres propios que llevan mayúscula, como Bunsen burner, siguen la regla del sonido: a Bunsen burner.`, [[`an aquarium, an Erlenmeyer flask`, `un acuario, un matraz`, `an aquarium,an Erlenmeyer flask`], [`some tweezers, a beaker`, `unas pinzas, un vaso`, `some tweezers,a beaker`]], [`____ Erlenmeyer flask`, `an`, `a / some`, `Erlenmeyer empieza con sonido de vocal: an.`]),
			rule(`Palabras americanas del laboratorio`, `Americano: faucet (británico: tap), first-aid kit (first-aid box), sink, fridge o refrigerator, trash can para la basura. Dos nombres juntos: el primero va en singular: a lab coat, a test-tube rack, a gas cylinder. El grifo de un laboratorio se dice faucet, igual que el de una cocina.`, [[`a faucet, a first-aid kit`, `un grifo, un botiquín`, `a faucet,a first-aid kit`], [`a lab coat, a test-tube rack`, `una bata, una gradilla`, `a lab coat,a test-tube rack`]], [`En inglés americano, el grifo se dice…`, `faucet`, `tap / tube`, `En Estados Unidos: faucet; tap es británico.`], { visual: pairs(`inglés americano`, `inglés británico`, [[`faucet`, `tap`], [`first-aid kit`, `first-aid box`], [`trash can`, `bin`]], `Tres palabras que cambian.`) }),
			rule(`Palabras de ciencia que ya conoces`, `Muchos nombres de laboratorio vienen del latín o del griego y se parecen al español: fossil, magnet, molecule, telescope, aquarium. Fíjate en la pronunciación: el acento cambia (MOLecule, TELescope, FOSsil) y la u de centrifuge suena «iu». Un microscopio, una lupa y unas pinzas son las herramientas del que mira de cerca.`, [[`a fossil, a magnet, a telescope`, `un fósil, un imán, un telescopio`, `a fossil,a magnet,a telescope`], [`a magnifying glass`, `una lupa`, `a magnifying glass`]], [`La lupa se dice en inglés…`, `a magnifying glass`, `a mirror / a microscope`, `Una lupa: a magnifying glass.`])
		],
		remember: [`a + consonante, an + vocal, some tweezers. Americano: faucet, first-aid kit, trash can.`, `Acento en inglés: MOLecule, TELescope, FOSsil; centrifuge suena «sentrifiuch».`]
	}),
	fill('en_b2_2_science', 'Science and discovery', {
		covers: ['enb22.science'],
		hook: `«Hicieron una investigación» y «las pruebas son claras»: en español «investigación» es contable y «pruebas» va en plural; en inglés research no lleva plural, y evidence tampoco. Y una «teoría» científica no es una simple idea.`,
		intro: `El vocabulario de la ciencia aparece en las noticias, en los artículos y en cualquier debate sobre salud o tecnología. Aquí aprendes las palabras más útiles: research, evidence, a study, data, a theory, a hypothesis, an experiment, to prove, to test, a breakthrough, peer review. Verás dos cosas que confunden al hispanohablante: research y evidence son incontables (no «researches»), y prove es una palabra muy fuerte: los científicos prefieren decir que los resultados suggest o support una idea. Aprenderás también que data se usa con is o con are.`,
		tips: [
			rule(`Research, evidence, data: incontables`, `Research (investigación) y evidence (pruebas) no llevan plural ni a: some research, a lot of evidence, more data. Para contar, usa a study (un estudio), a piece of research, a piece of evidence. Data es en rigor el plural de datum; en el uso americano normal se dice the data is… y en un texto académico, the data are / were…, pero nunca «datas».`, [[`The team did a lot of research before publishing.`, `El equipo hizo mucha investigación antes de publicar.`, `a lot of research`], [`We need more evidence, not opinions.`, `Necesitamos más pruebas, no opiniones.`, `more evidence`]], [`«Leímos tres investigaciones» (tres estudios): We read three ____.`, `studies`, `researches / researchs`, `Para contar, a study: three studies; research no lleva plural.`], { trap: `«Researches» y «evidences» son errores muy comunes: se dice research, evidence, y para contar, a study o a piece of evidence.`, visual: pairs(`incontable`, `para contar`, [[`research`, `a study / a piece of research`], [`evidence`, `a piece of evidence`], [`data`, `a figure / a data point`], [`equipment`, `a piece of equipment`]], `Nombres sin plural.`) }),
			rule(`Theory, hypothesis, prove, test`, `Una hypothesis es una predicción que se puede comprobar; una theory científica es una explicación bien probada (no una simple idea: la teoría de la gravedad, la de la evolución). To test es poner a prueba; to prove es demostrar del todo, y los científicos casi nunca lo dicen de un solo experimento: prefieren suggest, support, show, indicate. To disprove es demostrar que algo es falso.`, [[`The results support the theory, but they don't prove it.`, `Los resultados respaldan la teoría, pero no la demuestran.`, `support the theory,don't prove it`], [`A single experiment cannot disprove a well-tested theory.`, `Un solo experimento no puede refutar una teoría bien probada.`, `cannot disprove`]], [`«Poner a prueba una idea» es…`, `to test`, `to prove / to publish`, `To test = someter a prueba.`], { visual: pairs(`palabra`, `significa…`, [[`a hypothesis`, `una predicción que se puede comprobar`], [`a theory`, `una explicación bien probada`], [`to test`, `poner a prueba`], [`to prove`, `demostrar del todo`]], `No todo es «teoría».`) }),
			rule(`Experiment, study, breakthrough, finding`, `An experiment es una prueba controlada; a study es una investigación (puede ser sin experimento: una encuesta); a finding es lo que se descubre; a breakthrough es un avance importante que abre camino. Con experiment, el verbo es carry out, run o do: «make an experiment» está mal. Los resultados se publish en una revista y pasan por peer review (revisión por otros expertos).`, [[`The team carried out an experiment on sleep.`, `El equipo hizo un experimento sobre el sueño.`, `carried out an experiment`], [`Peer review means other experts check the study before it is published.`, `La revisión por pares significa que otros expertos revisan el estudio antes de publicarlo.`, `Peer review`]], [`Un avance importante en ciencia: a ____.`, `breakthrough`, `breakdown / backup`, `Breakthrough = avance decisivo.`]),
			rule(`Fiable o no: reliable, accurate, sample, control group`, `A sample es un grupo pequeño que representa a uno grande; si es too small, los resultados pueden no ser fiables. A control group no recibe el tratamiento, y así se compara. Los resultados son reliable si otro laboratorio los repite y obtiene lo mismo (to replicate, to repeat); una medida es accurate si es exacta. A link o a correlation entre dos cosas no prueba que una cause la otra.`, [[`The control group did not receive the new drug.`, `El grupo de control no recibió el nuevo medicamento.`, `control group`], [`Other labs must be able to replicate the results.`, `Otros laboratorios deben poder reproducir los resultados.`, `replicate the results`]], [`Una muestra demasiado pequeña da resultados poco…`, `reliable`, `famous / recent`, `Con pocos datos, los resultados no son fiables (reliable).`])
		],
		recall: [`The results show that… (B1: reported speech y news)`, `The evidence suggests that… The results support the theory. (hoy: vocabulario de ciencia)`],
		remember: [`Research, evidence, data: incontables; para contar, a study, a piece of evidence.`, `Test = poner a prueba; prove = demostrar; los científicos dicen suggest, support, show.`],
		vocab: `research = investigación
evidence = pruebas, evidencia
a study = estudio
data = datos
a theory = teoría
a hypothesis = hipótesis
an experiment = experimento
a breakthrough = avance decisivo
peer review = revisión por pares
a finding = hallazgo
a sample = muestra
a control group = grupo de control
reliable = fiable
accurate = exacto
to prove = demostrar
to test = poner a prueba`,
		table: { columns: [`palabra`, `significa`, `ejemplo`], rows: [[`research / evidence`, `investigación / pruebas (incontables)`, `a lot of research`], [`a study / a finding`, `un estudio / un hallazgo`, `a study of 2,000 people`], [`a hypothesis / a theory`, `predicción / explicación probada`, `test a hypothesis`], [`to prove / to test`, `demostrar / poner a prueba`, `test a drug`], [`peer review`, `revisión de otros expertos`, `before publication`], [`reliable / accurate`, `fiable / exacto`, `reliable results`]] },
		context: [`Last year, a team of researchers published a study on sleep and memory. They carried out an experiment with a control group and a sample of 2,000 students. The data suggest that sleep helps memory, but the authors are careful: they say the evidence supports the theory, not that it proves it. Other labs are now trying to repeat the experiment.`, `El año pasado, un equipo de investigadores publicó un estudio sobre el sueño y la memoria. Hicieron un experimento con un grupo de control y una muestra de 2.000 estudiantes. Los datos sugieren que el sueño ayuda a la memoria, pero los autores son prudentes: dicen que las pruebas respaldan la teoría, no que la demuestran. Otros laboratorios intentan ahora repetir el experimento.`],
		mistakes: [[`We need more researches on this topic.`, `We need more research on this topic.`, `Research es incontable: no lleva plural.`], [`The scientists made an experiment.`, `The scientists carried out an experiment.`, `Con experiment el verbo es carry out, run o do, no make.`], [`This study proves that coffee is good for you.`, `This study suggests that coffee may be good for you.`, `Un solo estudio rara vez demuestra algo: suggests es más prudente.`]],
		s: `Scientists need more ____ before they can say the drug is safe. | evidence | evidences, an evidence, a evidence | Los científicos necesitan más pruebas antes de poder decir que el medicamento es seguro. | Evidence es incontable: no lleva plural ni a.
The team plans to ____ out an experiment on sleep and memory next month. | carry | make, take, bring | El equipo planea llevar a cabo un experimento sobre el sueño y la memoria el próximo mes. | Con experiment: carry out.
A ____ of 2,000 students found that most of them slept less than six hours. | study | theory, breakthrough, hypothesis | Un estudio de 2.000 estudiantes encontró que la mayoría dormía menos de seis horas. | Un trabajo con 2.000 estudiantes es a study.
The ____ were collected over five years in three different cities. | data | datas, dates, a data | Los datos se recogieron durante cinco años en tres ciudades distintas. | Data no lleva -s: the data were.
Before the experiment, she wrote down her ____: plants will grow faster in blue light. | hypothesis | breakthrough, sample, review | Antes del experimento, anotó su hipótesis: las plantas crecerán más rápido con luz azul. | Una predicción que se puede comprobar: a hypothesis.
One experiment cannot ____ a theory; it can only support it. | prove | publish, review, invent | Un experimento no puede demostrar una teoría; solo puede respaldarla. | Prove = demostrar del todo; el experimento solo apoya.
The scientists will ____ the new vaccine on a small group first. | test | prove, discover, review | Los científicos probarán primero la nueva vacuna en un grupo pequeño. | Test = poner a prueba, antes de probar nada.
For the first time, doctors could see inside a living cell. It was a major ____. | breakthrough / finding | sample, review, graph | Por primera vez, los médicos podían ver dentro de una célula viva. Fue un avance importante. | Un avance que abre un camino: a breakthrough.
Before a study is published, other experts read it and check the methods. This is called peer ____. | review | proof, test, sample | Antes de publicar un estudio, otros expertos lo leen y revisan los métodos. A eso se llama revisión por pares. | Peer review = revisión por pares.
A ____ group does not get the treatment, so scientists can compare the results. | control | peer, theory, data | Un grupo de control no recibe el tratamiento, y así los científicos pueden comparar los resultados. | A control group es el que sirve de comparación.
Other labs must be able to ____ the experiment and get the same results. | repeat / replicate | invent, prove, award | Otros laboratorios deben poder repetir el experimento y obtener los mismos resultados. | Un resultado fiable se puede repetir: repeat o replicate.
The results are not ____: when the lab tried again, they got different numbers. | reliable | recent, famous, original | Los resultados no son fiables: cuando el laboratorio lo repitió, obtuvo números distintos. | Si cambian al repetirlos, no son reliable.
Because the sample was too ____, the results may not represent the whole population. | small | clean, heavy, loud | Como la muestra era demasiado pequeña, los resultados quizá no representen a toda la población. | Una muestra pequeña no representa a muchos: too small.
The study found a ____ between smoking and heart disease, but it did not show that one causes the other. | link / connection / correlation | cause, prediction, bottle | El estudio encontró un vínculo entre fumar y las enfermedades del corazón, pero no demostró que una cosa cause la otra. | Una relación sin causa probada: a link.
The lab ____ its findings in a journal last week. | published | proved, tested, conducted | El laboratorio publicó sus hallazgos en una revista la semana pasada. | Last week + una revista: published.
The new scale is very ____: it can measure a tenth of a gram. | accurate | careless, silly, heavy | La nueva balanza es muy exacta: puede medir una décima de gramo. | Medir con precisión: accurate.
A good scientist is always ready to ____ their mind when new evidence appears. | change | prove, publish, sample | Un buen científico siempre está dispuesto a cambiar de opinión cuando aparecen pruebas nuevas. | Ante nuevas pruebas, se cambia de opinión: change.
The results of the study ____ last year. | were published | - | Los resultados del estudio se publicaron el año pasado. | Sujeto plural + pasivo en pasado: were published. | tiles: were, published, was, publish, publishing
What the experts want is more ____ before anyone makes a decision. | research | researches, a research, researchs | Lo que los expertos quieren es más investigación antes de que alguien decida. | Research es incontable: sin -s ni a.
The ____ was so surprising that the journal asked three experts to check it. | finding / result / discovery | holiday, ticket, poster | El hallazgo fue tan sorprendente que la revista pidió a tres expertos que lo revisaran. | Lo que se descubre en un estudio: a finding.`
	}),
	read('en_b2_2_read_moon_hoax', 'The Great Moon Hoax', {
		covers: ['enb22.hedging', 'enb22.reporting-advanced', 'enb22.media'],
		hook: `En 1835, un periódico de Nueva York contó que un famoso astrónomo había visto en la Luna bosques, animales y criaturas con alas. Miles de personas lo creyeron. Nada de eso existía.`,
		intro: `El gran engaño de la Luna es una historia verdadera sobre cómo una noticia falsa pudo parecer real. Es un texto de historia con muchas formas prudentes: supposedly, apparently, is believed to, according to some accounts. Son las palabras con las que un autor serio marca lo que no es seguro. Lee primero entero para entender qué pasó y luego busca los datos. Algunas preguntas piden leer entre líneas: por qué la gente lo creyó y qué quiere decir el autor con una palabra de prudencia.`,
		tips: [
			rule(`Las palabras de prudencia (hedging)`, `Un buen autor de historia no afirma lo que no es seguro. Usa supposedly (según se decía, aunque no es verdad), apparently (al parecer), is believed to / is generally thought to (se cree que), it seems that, according to some accounts (según algunos relatos), may / might. Cada palabra dice cuánto cree el autor lo que cuenta.`, [[`The discoveries were supposedly made by a famous astronomer.`, `Los descubrimientos los había hecho supuestamente un famoso astrónomo.`, `supposedly`], [`The author is generally believed to be a reporter.`, `Se cree en general que el autor fue un reportero.`, `is generally believed to be`]], [`«Supposedly» da a entender que…`, `el autor no cree que sea verdad`, `el autor está totalmente seguro / el autor no sabe leer`, `Supposedly marca algo que se dice, pero que es dudoso.`], { visual: { kind: `scale`, low: `dudoso`, high: `seguro`, caption: `Cuánto cree el autor lo que cuenta.`, points: [{ at: 95, de: `it is known that`, en: `se sabe que` }, { at: 70, de: `is generally believed to`, en: `se cree en general` }, { at: 45, de: `apparently / it seems`, en: `al parecer` }, { at: 12, de: `supposedly`, en: `supuestamente, aunque dudoso` }] } }),
			rule(`Cuando las fuentes no coinciden`, `Con una historia antigua, a veces los relatos dicen cosas distintas. El autor lo marca: According to some accounts…, other sources say…, nobody is sure whether… Es honesto, y a ti te sirve: si dos frases se contradicen, lo normal es que el autor te avise con una de estas fórmulas.`, [[`According to some accounts, the paper admitted the hoax.`, `Según algunos relatos, el periódico admitió el engaño.`, `According to some accounts`], [`Other sources stress that it never printed a retraction.`, `Otras fuentes subrayan que nunca publicó una rectificación.`, `Other sources stress`]], [`«According to some accounts» sirve para…`, `avisar de que las fuentes no coinciden`, `dar una orden / hacer una pregunta`, `Indica que es la versión de algunos relatos, no un hecho seguro.`]),
			rule(`Por qué la gente lo creyó`, `Un engaño bien hecho une tres cosas: un nombre famoso, mucho detalle técnico y un lugar lejano donde nadie puede comprobar. Si buscas la causa de algo que un texto no dice con todas las letras, une los datos: el autor da los tres elementos, y de ahí sale la respuesta.`, [[`Herschel was a real, respected scientist.`, `Herschel era un científico real y respetado.`, `a real, respected scientist`], [`South Africa was weeks away by ship.`, `Sudáfrica quedaba a semanas de viaje en barco.`, `weeks away by ship`]], [`Un lugar lejano ayudó al engaño porque…`, `nadie podía comprobarlo pronto`, `era más barato / era más famoso`, `Con la distancia, comprobar un dato tardaba semanas.`])
		],
		vocab: `a hoax = engaño, bulo
an astronomer = astrónomo
a telescope = telescopio
a creature = criatura
a bat = murciélago
a penny paper = periódico barato
sales = ventas
a reporter = reportero
satire = sátira
supposedly = supuestamente
apparently = al parecer
an account = relato, versión`,
		remember: [`Supposedly, apparently, is believed to, according to some accounts: marcan cuánto cree el autor lo que cuenta.`, `Un engaño une un nombre famoso, mucho detalle y un lugar donde nadie puede comprobar.`],
		exam: EXAM_READ,
		passageTitle: 'The Great Moon Hoax',
		text: `In late August 1835, readers of a New York newspaper called the Sun found a remarkable story on the front page. A famous British astronomer, Sir John Herschel, had supposedly built a giant telescope at the Cape of Good Hope, in South Africa, and looked at the Moon more closely than anyone before him.

Over six days, the paper described what he had apparently seen: forests, lakes, strange animals and, in the last articles, winged creatures that looked like humans with the wings of bats. The articles claimed to come from a scientific journal and quoted a certain Dr. Andrew Grant, said to be Herschel's assistant. In fact, no such person existed, and the journal had stopped publication years earlier.

People believed it. The Sun was one of the new "penny papers," cheap newspapers written for ordinary readers, and its sales rose, although historians say the legend of a huge jump is exaggerated. It seems that many New Yorkers talked about nothing else. Even some educated readers took the story seriously, partly because it was full of technical detail, partly because Herschel was a real, respected scientist who really was in South Africa. A ship took weeks to cross the ocean, so nobody could check the facts quickly.

The author is generally believed to be Richard Adams Locke, a reporter at the Sun. He later said he had meant it as a satire. Did the paper admit the truth? According to some accounts, it admitted in mid-September that the story was a hoax. Other sources stress that it never printed a formal retraction. Most accounts agree that readers were more amused than angry, and the paper's sales did not suffer.

Today, the story is remembered as a lesson about the media. A famous name, a lot of technical detail and a distant place were enough to make an invention sound like news, and they still are.`,
		tr: `A fines de agosto de 1835, los lectores de un periódico de Nueva York llamado Sun encontraron en la primera plana una noticia extraordinaria. Un famoso astrónomo británico, sir John Herschel, había construido supuestamente un telescopio gigante en el Cabo de Buena Esperanza, en Sudáfrica, y había mirado la Luna más de cerca que nadie antes que él.

Durante seis días, el periódico describió lo que al parecer había visto: bosques, lagos, animales extraños y, en los últimos artículos, criaturas con alas que parecían humanos con alas de murciélago. Los artículos decían provenir de una revista científica y citaban a un tal doctor Andrew Grant, supuestamente asistente de Herschel. En realidad, esa persona no existía y la revista había dejado de publicarse años antes.

La gente lo creyó. El Sun era uno de los nuevos «penny papers», periódicos baratos escritos para lectores comunes, y sus ventas subieron, aunque los historiadores dicen que la leyenda de un gran salto está exagerada. Parece que muchos neoyorquinos hablaban de poco más. Incluso algunos lectores cultos tomaron la historia en serio, en parte porque estaba llena de detalles técnicos y en parte porque Herschel era un científico real y respetado que de verdad estaba en Sudáfrica. Un barco tardaba semanas en cruzar el océano, así que nadie podía comprobar los hechos rápidamente.

Se cree en general que el autor fue Richard Adams Locke, un reportero del Sun. Más tarde dijo que lo había pensado como una sátira. ¿Admitió el periódico la verdad? Según algunos relatos, admitió a mediados de septiembre que la historia era un engaño. Otras fuentes subrayan que nunca publicó una rectificación formal. La mayoría de los relatos coincide en que los lectores estaban más divertidos que enojados, y las ventas del periódico no se resintieron.

Hoy la historia se recuerda como una lección sobre los medios. Un nombre famoso, muchos detalles técnicos y un lugar lejano bastaron para que una invención pareciera una noticia, y todavía bastan.`,
		q: `When did the story begin in the Sun? | in January 1835 | *in late August 1835 | in 1935 || «In late August 1835». || ¿Cuándo empezó la historia en el Sun?
Who was the astronomer in the story? | *Sir John Herschel | Dr. Andrew Grant | Richard Adams Locke || «A famous British astronomer, Sir John Herschel». || ¿Quién era el astrónomo de la historia?
Where was the telescope supposed to be? | in New York | in London | *in South Africa || «at the Cape of Good Hope, in South Africa». || ¿Dónde estaba supuestamente el telescopio?
What did the last articles describe? | cities with roads | *winged creatures like bats | a large river || «winged creatures that looked like humans with the wings of bats». || ¿Qué describían los últimos artículos?
What does the text say about Dr. Andrew Grant? | He was a famous scientist. | He wrote for the Sun. | *He did not exist. || «no such person existed». || ¿Qué dice el texto sobre el doctor Andrew Grant?
What was a «penny paper»? | a paper for scientists | *a cheap newspaper for ordinary readers | a paper made of copper || «cheap newspapers written for ordinary readers». || ¿Qué era un «penny paper»?
What happened to the Sun's sales? | They fell. | They stayed the same. | *They rose. || «its sales rose». || ¿Qué pasó con las ventas del Sun?
Why did some educated people believe the story? | They were friends of the author. | They had seen the Moon creatures. | *It had technical detail and a real scientist's name. || «full of technical detail… Herschel was a real, respected scientist». || ¿Por qué creyeron la historia algunas personas cultas?
Why was it hard to check the facts in 1835? | The telescope was secret. | *South Africa was weeks away by ship. | Newspapers were not allowed to be checked. || «A ship took weeks to cross the ocean». || ¿Por qué era difícil comprobar los hechos en 1835?
Who is the author believed to be? | Sir John Herschel | *Richard Adams Locke | Andrew Grant || «generally believed to be Richard Adams Locke». || ¿Quién se cree que fue el autor?
Why does the text say «is generally believed to be» instead of «was»? | The author did not read the articles. | It is a long time ago. | *The author is not completely sure. || Se usa una forma prudente porque no es del todo seguro. || ¿Por qué dice el texto «se cree en general que fue» y no «fue»?
What do the sources say about the paper and the truth? | They all say it was closed. | They all say Locke confessed in court. | *Some say it admitted the hoax; others stress it never retracted. || «According to some accounts… Other sources stress…». || ¿Qué dicen las fuentes sobre el periódico y la verdad?
How did readers react in the end? | They stopped reading the Sun. | They went to court. | *They were more amused than angry. || «readers were more amused than angry». || ¿Cómo reaccionaron los lectores al final?
What does «supposedly» show in the first paragraph? | The author is sure the telescope existed. | *The author doubts that the telescope existed. | The author likes the story. || Supposedly marca algo que se dice, pero que es dudoso. || ¿Qué muestra «supposedly» en el primer párrafo?
What lesson does the author draw from the story? | *A famous name, much detail and distance can make a lie sound true. | Newspapers should not exist. | Astronomers should not speak to reporters. || «A famous name, a lot of technical detail and a distant place were enough to make an invention sound like news». || ¿Qué lección saca el autor de la historia?`
	}),
	fill('en_b2_2_reporting_advanced', 'Reporting verbs: accuse, deny, admit, warn', {
		covers: ['enb22.reporting-advanced'],
		hook: `«La acusó de mentir», «negó haberlo hecho», «nos advirtió que no nadáramos»: en español estas frases llevan «de», un infinitivo o «que». En inglés cada verbo tiene su preposición y su forma: accused her OF lying, denied taking, warned us AGAINST swimming.`,
		intro: `En B1 aprendiste los reporting verbs básicos (told me to, suggested, offered). Ahora necesitas los que cuentan con precisión lo que alguien hizo con sus palabras: acusar (accuse), negar (deny), admitir (admit), advertir (warn), insistir (insist), culpar (blame), felicitar (congratulate). Lo difícil es que cada uno pide su propio patrón: preposición + -ing (accused him of lying), -ing sin preposición (denied taking), que + cláusula (admitted that…). En español usamos casi siempre «de» o un infinitivo; aquí aprendes qué va con cada verbo.`,
		tips: [
			rule(`Verbo + persona + preposición + -ing`, `Accuse someone of + -ing; blame someone for + -ing; congratulate someone on + -ing; warn someone against + -ing; thank / apologize for + -ing. La preposición depende del verbo y después de ella siempre va -ing, nunca el infinitivo: accused him of lying, no «accused him to lie».`, [[`She accused him of reading her mail.`, `Lo acusó de leer su correo.`, `accused him of reading`], [`They congratulated us on finishing early.`, `Nos felicitaron por terminar temprano.`, `congratulated us on finishing`]], [`«Le agradeció por ayudar»: She thanked me ____ helping.`, `for`, `on / of`, `Thank someone for + -ing.`], { trap: `«Accused him to steal» está mal y «congratulated her for winning» es poco habitual: se dice accused him of stealing y congratulated her on winning.`, visual: pairs(`verbo`, `preposición + -ing`, [[`accuse someone`, `of + -ing`], [`blame someone`, `for + -ing`], [`congratulate someone`, `on + -ing`], [`warn someone`, `against + -ing`], [`apologize`, `for + -ing`]], `Cada verbo, su preposición.`) }),
			rule(`Deny, admit y suggest: -ing o that`, `Después de deny y admit va -ing (denied taking the money, admitted making a mistake) o that + cláusula (denied that he took it; admitted that he had made a mistake). Para algo anterior, el -ing puede ir en forma perfecta: He denied having seen her. Con deny no se usa el infinitivo: «denied to take» está mal.`, [[`She denied reading the letter.`, `Negó haber leído la carta.`, `denied reading`], [`He admitted that he had forgotten.`, `Admitió que se le había olvidado.`, `admitted that he had forgotten`]], [`«Negó haberlo visto»: He denied ____ him.`, `seeing`, `to steal / steal`, `Después de deny va -ing, no infinitivo.`]),
			rule(`Insist on, warn y blame`, `Insist on + -ing es «empeñarse en» (She insisted on helping); insist that + cláusula en inglés formal: He insisted that she stay. Warn tiene dos patrones: warn someone not to + verbo (warned him not to drive at night) o warn someone against + -ing (warned us against driving at night). Blame se usa de dos modos: blame the neighbor for the noise = blame the noise on the neighbor.`, [[`She insisted on driving us home.`, `Se empeñó en llevarnos a casa.`, `insisted on driving`], [`They blamed the mistake on a new employee.`, `Culparon del error a un empleado nuevo.`, `blamed the mistake on`]], [`«Nos advirtió que no entráramos»: He warned us ____ to enter.`, `not`, `no / don't`, `Warn someone not to + verbo.`], { visual: pairs(`patrón`, `ejemplo`, [[`blame A for B`, `They blamed the neighbor for the noise.`], [`blame B on A`, `They blamed the noise on the neighbor.`], [`warn someone not to + verbo`, `He warned me not to go.`], [`warn someone against + -ing`, `He warned me against going.`]], `Dos formas con blame y con warn.`) }),
			rule(`Elegir el verbo por el sentido`, `Para contar lo que alguien dijo, elige el verbo por la intención: accuse (dice que otro hizo algo malo), deny (dice que no lo hizo), admit (reconoce que sí), warn (avisa de un peligro), insist (no acepta otra cosa), blame (dice quién tiene la culpa), congratulate (felicita). El verbo ya lleva la idea: no necesitas said that.`, [[`He admitted that he had been late.`, `Admitió que había llegado tarde.`, `admitted that he had been late`], [`She warned her son not to touch it.`, `Le advirtió a su hijo que no lo tocara.`, `warned her son not to touch`]], [`«Reconoció que mintió»: He ____ that he had lied.`, `admitted`, `denied / warned`, `Reconocer: admitted.`])
		],
		recall: [`She told me to wait. He suggested going. (B1: reporting verbs)`, `She accused him of lying. He denied taking it. (hoy: reporting verbs con preposición)`],
		remember: [`accuse of, blame for, congratulate on, warn against, insist on, apologize for + -ing.`, `Deny y admit + -ing o that; warn someone not to + verbo.`],
		vocab: `to accuse = acusar
to deny = negar
to admit = admitir
to warn = advertir
to insist = insistir
to blame = culpar
to congratulate = felicitar
to apologize = disculparse
a theft = robo
a lie = mentira
a fault = culpa
a danger = peligro`,
		table: { columns: [`verbo`, `patrón`, `ejemplo`], rows: [[`accuse`, `someone of + -ing`, `accused him of lying`], [`deny / admit`, `-ing o that`, `denied taking it`], [`warn`, `against + -ing o not to + verbo`, `warned us against swimming`], [`insist`, `on + -ing`, `insisted on paying`], [`blame`, `for + -ing o on`, `blamed her for the delay`], [`congratulate`, `on + -ing`, `congratulated us on winning`]] },
		context: [`When the vase broke, my brother accused the cat. I warned him not to blame an animal, and finally he admitted breaking it himself. He apologized for lying and insisted on buying a new one. My mother congratulated him on telling the truth.`, `Cuando se rompió el jarrón, mi hermano acusó al gato. Le advertí que no culpara a un animal y por fin admitió que lo había roto él. Se disculpó por mentir y se empeñó en comprar uno nuevo. Mi madre lo felicitó por decir la verdad.`],
		mistakes: [[`She accused him to steal her bag.`, `She accused him of stealing her bag.`, `Después de accuse someone va of + -ing.`], [`He denied to take the money.`, `He denied taking the money.`, `Después de deny va -ing, no infinitivo.`], [`They congratulated her for winning.`, `They congratulated her on winning.`, `Congratulate va con on.`]],
		s: `The manager accused the clerk ____ the money. | of stealing | for stealing, to steal, from stealing | La gerente acusó al empleado de robar el dinero. | Accuse someone of + -ing.
He denied ____ the window, even though everyone saw him. | breaking | to break, break, for breaking | Negó haber roto la ventana, aunque todos lo vieron. | Después de deny va -ing.
She admitted ____ a mistake in the report. | making / to making | to make, make, for making | Admitió haber cometido un error en el informe. | Después de admit va -ing (con to es posible).
The guide warned us ____ swimming in the river. | against / about | to, from, at | El guía nos advirtió que no nadáramos en el río. | Warn someone against + -ing.
She insisted ____ paying for the dinner. | on | to, for, at | Se empeñó en pagar la cena. | Insist on + -ing.
They blamed the delay ____ the bad weather. | on | for, to, at | Culparon del retraso al mal tiempo. | Blame (cosa) on (causa).
They blamed the driver ____ the accident. | for | on, of, to | Culparon al conductor del accidente. | Blame (persona) for (algo).
We congratulated her ____ passing the exam. | on | to, at, with | La felicitamos por aprobar el examen. | Congratulate someone on + -ing.
The doctor warned him ____ to drink so much coffee. | not | no, don't, none | El médico le advirtió que no tomara tanto café. | Warn someone not to + verbo.
He ____ taking the money, even though the video showed him. | denied | admitted, insisted, apologized | Negó haber tomado el dinero, aunque el video lo mostraba. | Negar algo evidente: denied.
Yes, I did it. I broke the vase. – She ____ breaking the vase. | admitted | denied, accused, warned | Sí, lo hice. Rompí el jarrón. – Admitió haber roto el jarrón. | Reconocer: admitted.
You stole my idea! – She ____ him of stealing her idea. | accused | blamed, denied, warned | ¡Me robaste la idea! – Lo acusó de robarle la idea. | Accuse + persona + of.
It's your fault the car broke down. – He ____ me for the breakdown. | blamed | accused, congratulated, admitted | Es tu culpa que el carro se haya descompuesto. – Me culpó de la avería. | Blame + persona + for.
Don't go out alone at night; it's dangerous. – Her father ____ her against going out alone. | warned | insisted, denied, congratulated | No salgas sola de noche; es peligroso. – Su padre le advirtió que no saliera sola. | Advertir de un peligro: warn against.
I'll pay, and I won't take no for an answer! – He ____ on paying the bill. | insisted | admitted, denied, accused | ¡Pago yo, y no acepto un no por respuesta! – Se empeñó en pagar la cuenta. | No aceptar otra cosa: insisted on.
Well done on winning the race! – They ____ her on winning the race. | congratulated | admitted, blamed, accused | ¡Felicidades por ganar la carrera! – La felicitaron por ganar la carrera. | Felicitar: congratulate.
I'm so sorry I forgot your birthday. – He apologized ____ forgetting my birthday. | for | of, to, at | Lamento haber olvidado tu cumpleaños. – Se disculpó por olvidar mi cumpleaños. | Apologize for + -ing.
The company denied ____. | having broken the law | - | La empresa negó haber infringido la ley. | Deny + having + participio. | tiles: having, broken, the, law, break, of
She accused ____. | him of lying | - | Lo acusó de mentir. | Accuse + persona + of + -ing. | tiles: him, of, lying, to, lie
He told the police he knew nothing, but he was ____ of lying. | accused | blamed, denied, warned | Le dijo a la policía que no sabía nada, pero lo acusaron de mentir. | Be accused of + -ing.`
	}),
	fill('en_b2_2_hedging', 'Hedging: tend to, it seems, arguably', {
		covers: ['enb22.hedging'],
		hook: `«Los jóvenes no leen» suena a verdad absoluta, y en inglés académico casi nunca se dice así. Se escribe Young people tend to read less: una frase prudente, que nadie puede desmentir con un solo ejemplo.`,
		intro: `Hedging significa «suavizar una afirmación» para no exagerar. En inglés es una habilidad clave para escribir ensayos, informes y comentarios, y también para hablar con educación: casi nunca se afirma sin matices lo que no se ha comprobado. Los recursos principales son tend to, seem / appear, may / might / could, apparently, arguably, to some extent, as far as I know y according to + fuente. Un hispanohablante suele afirmar de más («es obvio que…»); aquí aprendes a dosificar cuánto afirmas.`,
		tips: [
			rule(`Tend to y los verbos modales`, `Tend to + verbo base describe una tendencia general, no una regla sin excepciones: Bears tend to avoid people. May, might y could expresan posibilidad: The meeting may start late. Con estas formas dices algo cierto casi siempre, sin prometer que lo es siempre. Compara: Tourists visit in summer (todos) / tend to visit in summer (la mayoría).`, [[`Buses tend to run late in the snow.`, `Los autobuses suelen retrasarse con nieve.`, `tend to run late`], [`The meeting might start late.`, `La reunión podría empezar tarde.`, `might start`]], [`«Los niños suelen cansarse pronto»: Children ____ to get tired quickly.`, `tend`, `tends / tending`, `Tend to + verbo base; children es plural, sin -s.`], { visual: pairs(`afirmación absoluta`, `con matiz`, [[`Tourists visit in summer.`, `Tourists tend to visit in summer.`], [`The plan will fail.`, `The plan may fail.`], [`This is the best novel.`, `This is arguably the best novel.`]], `Menos riesgo de equivocarse.`) }),
			rule(`Seem, appear y apparently`, `It seems / appears that + cláusula, o sujeto + seems / appears + to + verbo: It seems that she is tired; She seems to be tired. Apparently significa «al parecer» o «según dicen»: informa de algo que has oído, sin haberlo comprobado: Apparently, the shop is closing. No lo uses para algo que ves tú mismo con claridad.`, [[`It appears that the plan has changed.`, `Parece que el plan ha cambiado.`, `It appears that`], [`Apparently, the shop is closing.`, `Al parecer, la tienda va a cerrar.`, `Apparently,`]], [`«Según dicen, nevará mañana»: ____, it will snow tomorrow.`, `Apparently`, `Obviously / Certainly`, `Apparently marca una información de oídas.`]),
			rule(`According to, as far as I know, in my opinion`, `According to + fuente indica de dónde viene el dato: according to the report, according to experts. No se usa con la propia opinión: «according to me» suena raro; di in my opinion, I'd say o as far as I know (hasta donde sé). Estas fórmulas te protegen: dices lo que sabes sin afirmar de más.`, [[`According to the schedule, the bus leaves at six.`, `Según el horario, el autobús sale a las seis.`, `According to the schedule`], [`As far as I know, the road is open.`, `Hasta donde sé, la carretera está abierta.`, `As far as I know`]], [`Para tu propia opinión:`, `In my opinion, …`, `According to me, … / According my opinion, …`, `La opinión propia se dice in my opinion.`], { trap: `«According to me» suena raro (a veces se dice en broma): se dice in my opinion, to me o I think.` }),
			rule(`Arguably, to some extent, up to a point`, `Arguably + superlativo: arguably the best (se puede argumentar que es el mejor; otros no están de acuerdo). To some extent, to a certain extent, up to a point = «hasta cierto punto». También in some ways, more or less, generally. Son matices de grado para decir «en parte sí, en parte no».`, [[`She is arguably the best player in the team.`, `Se podría decir que es la mejor jugadora del equipo.`, `arguably the best`], [`I agree with him up to a point.`, `Estoy de acuerdo con él hasta cierto punto.`, `up to a point`]], [`«Estoy de acuerdo hasta cierto punto»: I agree up to a ____.`, `point`, `place / level`, `Up to a point = hasta cierto punto.`], { visual: { kind: `scale`, low: `dudoso`, high: `seguro`, caption: `Cuánto afirmas.`, points: [{ at: 95, de: `It is obvious that`, en: `es evidente que` }, { at: 70, de: `tend to / generally`, en: `suele` }, { at: 45, de: `arguably / to some extent`, en: `se podría decir / en parte` }, { at: 20, de: `may / might / apparently`, en: `quizá / al parecer` }] } })
		],
		recall: [`I think… It's probably… (A2–B1: opiniones)`, `Young people tend to… It seems that… Arguably… (hoy: hedging)`],
		remember: [`tend to, may / might, seem / appear: afirman menos para no equivocarse.`, `According to + fuente; in my opinion, no «according to me». Arguably + superlativo.`],
		vocab: `a tendency = tendencia
a source = fuente
an expert = experto
a claim = afirmación
a trend = tendencia
generally = en general
more or less = más o menos
in some ways = en algunos aspectos
up to a point = hasta cierto punto
as far as I know = hasta donde sé
reliable = fiable
to exaggerate = exagerar`,
		table: { columns: [`recurso`, `matiz`, `ejemplo`], rows: [[`tend to`, `suele`, `Bears tend to avoid people.`], [`seem / appear`, `parece`, `It seems that she is tired.`], [`apparently`, `al parecer`, `Apparently, it was canceled.`], [`arguably`, `se puede argumentar`, `arguably the best`], [`to some extent`, `hasta cierto punto`, `I agree to some extent.`], [`according to`, `según una fuente`, `according to the report`]] },
		context: [`According to the report, young people tend to read fewer books than before. It seems that screens are one reason, but the evidence is arguably weak. Apparently, the biggest change happened in the last ten years. To some extent, the study confirms what many teachers already believed.`, `Según el informe, los jóvenes suelen leer menos libros que antes. Parece que las pantallas son una razón, pero las pruebas son, se podría decir, débiles. Al parecer, el mayor cambio ocurrió en los últimos diez años. Hasta cierto punto, el estudio confirma lo que muchos maestros ya creían.`],
		mistakes: [[`According to me, the plan is bad.`, `In my opinion, the plan is bad.`, `Con tu propia opinión se dice in my opinion, no according to me.`], [`Tourists tends to come in summer.`, `Tourists tend to come in summer.`, `Tourists es plural: tend, sin -s.`], [`It seems that she to be tired.`, `It seems that she is tired.`, `Con it seems that va una cláusula completa; con seems to va el infinitivo.`]],
		s: `Teenagers ____ to sleep later than adults, according to several studies. | tend | tends, tending, to tend | Los adolescentes suelen dormir más tarde que los adultos, según varios estudios. | Teenagers es plural: tend + to + verbo base.
____ to the report, the number of visitors doubled last year. | According | Following, Depending, Believing | Según el informe, el número de visitantes se duplicó el año pasado. | Para citar una fuente: according to.
It ____ that the company is losing money, although nobody will confirm it. | seems / appears | looks, shows, thinks | Parece que la empresa está perdiendo dinero, aunque nadie lo confirma. | It seems / appears that + cláusula.
____, the festival was canceled because of the weather, but I haven't seen the announcement. | Apparently | Obviously, Definitely, Certainly | Al parecer, el festival se canceló por el clima, pero no he visto el anuncio. | No lo he visto yo: información de oídas, apparently.
He is arguably the ____ important writer of his generation. | most | more, much, many | Se podría decir que es el escritor más importante de su generación. | Arguably + superlativo: the most important.
I agree with the plan to some ____, but I have doubts. | extent / degree | size, part, kind | Estoy de acuerdo con el plan hasta cierto punto, pero tengo dudas. | To some extent = hasta cierto punto.
The results are not final; they ____ change as more data comes in. | may / might / could | are, have, been | Los resultados no son definitivos; pueden cambiar cuando lleguen más datos. | Posibilidad, no certeza: may / might / could.
The new bridge is ____ the safest in the country, although some engineers disagree. | arguably | definitely, obviously, never | El nuevo puente es posiblemente el más seguro del país, aunque algunos ingenieros no están de acuerdo. | Hay desacuerdo: arguably, no definitely.
I don't know the details, but ____ the director is leaving next month. | apparently | definitely, certainly, obviously | No sé los detalles, pero al parecer la directora se va el mes que viene. | No sabe los detalles: apparently.
According to ____, the museum closes at five. | the website | me, I, myself | Según el sitio web, el museo cierra a las cinco. | According to + una fuente, no la propia persona.
The ice on the lake is thin, so it ____ not be safe to walk on. | may | do, is, has | El hielo del lago es delgado, así que quizá no sea seguro caminar sobre él. | Posibilidad: may + not + verbo base.
She ____ to be very tired; she didn't say a word all evening. | seemed / appeared | tended, arguably, apparently | Parecía estar muy cansada; no dijo una palabra en toda la tarde. | Seemed / appeared + to + verbo.
Studies suggest that moderate exercise ____ reduce stress. | can | tends, seems, appears | Los estudios sugieren que el ejercicio moderado puede reducir el estrés. | Después de that + sujeto va un modal: can + verbo base.
Doctors are careful: the new drug ____ help some patients, but they cannot promise it. | may / might / could | does, will, must | Los médicos son prudentes: el nuevo medicamento podría ayudar a algunos pacientes, pero no lo pueden prometer. | Posibilidad sin promesa: may / might / could.
The author's claim is true to a ____ extent, but it ignores several facts. | certain / limited | sure, secure, special | La afirmación del autor es cierta hasta cierto punto, pero ignora varios hechos. | To a certain extent = hasta cierto punto.
____ as I know, the store opens at nine, but call to check. | As far | As long, As soon, As well | Hasta donde sé, la tienda abre a las nueve, pero llama para confirmarlo. | As far as I know = hasta donde sé.
The evidence ____ that the old dam was already weak, although the engineers say they cannot be certain. | suggests | proves, promises, orders | Las pruebas sugieren que la presa antigua ya era débil, aunque los ingenieros dicen que no pueden estar seguros. | Cannot be certain: suggests, no proves.
Cats ____ to be more independent than dogs. | tend | tends, tending, to tend | Los gatos suelen ser más independientes que los perros. | Cats es plural: tend + to + verbo base.
Arguably, ____ in the world. | it is the best restaurant | - | Se podría decir que es el mejor restaurante del mundo. | Arguably + frase con superlativo. | tiles: it, is, the, best, restaurant, be
Prices ____ in winter. | tend to rise | - | Los precios suelen subir en invierno. | Tend + to + verbo base. | tiles: tend, to, rise, tends, rising`
	}),
	listen('en_b2_2_listen_fact_check', 'Check it before you publish it', {
		covers: ['enb22.hedging', 'enb22.reporting-advanced', 'enb22.media'],
		hook: `Una noticia sobre un puente se ha compartido cuarenta mil veces desde la mañana. Dos periodistas tienen que decidir si es verdad antes de publicar nada. Lo difícil: la foto es real, la historia no.`,
		intro: `Dana y Luis trabajan en un periódico local. Una publicación viral dice que el puente de Maple Street cerrará un año y presenta un «memorando filtrado». En su conversación oirás las formas prudentes del nivel (apparently, it seems, appears to, according to) y los reporting verbs de esta primera parte (denied, insisted on, accused). Escucha primero para entender qué comprueban y qué descubren; luego busca los datos. Algunas preguntas piden entender lo que no dicen en voz alta: por qué no quieren titular «memo falso» todavía.`,
		tips: [
			rule(`Titular con prudencia`, `Un periodista serio solo afirma lo que sabe. Para lo que no está comprobado usa formas prudentes: appears to be, seems to be, according to the city, reportedly. Compara: «The memo is fake» (lo afirmas) / «The memo appears to be false, according to the city» (dices qué sabes y de dónde viene).`, [[`The memo appears to be false.`, `El memorando parece ser falso.`, `appears to be false`], [`According to the city, no memo exists.`, `Según la ciudad, no existe ningún memorando.`, `According to the city`]], [`Si no sabes quién escribió algo, es más prudente decir…`, `appears to be false`, `is definitely fake / is absolutely certain`, `Appears to be: afirma menos de lo que sabes.`], { visual: pairs(`afirmas`, `con prudencia`, [[`The memo is fake.`, `The memo appears to be false.`], [`The city is lying.`, `The city denied it.`], [`Everybody knows it.`, `Apparently, many people believe it.`]], `Di solo lo que sabes.`) }),
			rule(`Quién dice qué: denied, insisted, accused`, `En un texto de noticias, cada verbo cuenta cómo se dijo algo: the spokesperson denied that a memo exists; she insisted on sending the notice; a woman accused the city of hiding the truth. Si oyes uno de estos verbos, la frase no es un dato del periodista, sino lo que dice otra persona.`, [[`The spokesperson denied that any memo exists.`, `La vocera negó que exista un memorando.`, `denied that`], [`She insisted on sending the official notice.`, `Se empeñó en mandar el aviso oficial.`, `insisted on sending`]], [`«Denied that…» cuenta…`, `lo que dice alguien, no un hecho`, `un hecho comprobado / una pregunta`, `El verbo atribuye lo dicho a una persona.`]),
			rule(`Entre líneas: la foto es real, la historia no`, `Dana dice: «the picture is real, but the story around it isn't». Quiere decir que la foto existe de verdad, pero se usa en un contexto falso. Es una técnica habitual de los bulos: una imagen real con una historia inventada. Y That settles one thing indica que un dato (la fecha imposible) resuelve una duda, pero no todas.`, [[`The same photo appeared on a news site in 2019.`, `La misma foto apareció en un sitio de noticias en 2019.`, `The same photo appeared`], [`That settles one thing.`, `Eso aclara una cosa.`, `That settles one thing`]], [`«La foto es real, pero la historia no» significa…`, `que se usa una imagen verdadera en un contexto falso`, `que la foto es falsa / que la historia es real`, `La foto existe, pero no es de esa historia.`])
		],
		vocab: `a bridge = puente
a memo = memorando
a leak = filtración
a spokesperson = vocero, vocera
a headline = titular
to share = compartir
to check = comprobar
a rumor = rumor
an image search = búsqueda de imágenes
a correction = corrección
a signature = firma
an account = cuenta (en una red)`,
		remember: [`appears to be, seems to be, according to, apparently: dices qué sabes y de dónde viene.`, `denied, insisted on, accused of: lo dicho por otra persona, no un dato del periodista.`],
		exam: EXAM_LISTEN,
		speakers: { Dana: 'female', Luis: 'male' },
		passageTitle: 'Check it before you publish it',
		text: `Dana: Luis, have you seen the post about the Maple Street bridge? It's been shared forty thousand times since this morning.
Luis: I have. Apparently, the city will close the bridge for a whole year. The post says it comes from a leaked memo.
Dana: Leaked by whom?
Luis: That's the problem. The account that posted it has no name and no history. And it seems to have been created last week.
Dana: What's on the memo itself?
Luis: A date, a signature and a lot of official-looking words. But the date says "March 32."
Dana: Ha! Well, that settles one thing. Still, I wouldn't call it fake yet. Have you called the city?
Luis: I did. The spokesperson denied that any memo exists. She said the bridge will be closed for only two weekends, and she insisted on sending me the official notice by email.
Dana: Good. What about the photo that goes with it?
Luis: It shows an empty bridge with a big crane. I ran it through an image search. The same photo appeared on a news site in 2019. It's a bridge in another state.
Dana: So the picture is real, but the story around it isn't.
Luis: Exactly. And what bothers me is that people share first and check later. One woman even accused the city of hiding the truth.
Dana: Then our headline shouldn't say "Fake memo." We don't know who wrote it. Let's say the memo appears to be false, according to the city, and that the photo comes from another state, years ago.
Luis: Not only is the claim unproven, but the picture is old.
Dana: Never have I seen a rumor spread so fast. Publish it, but add a correction line if the city changes anything.
Luis: Will do.`,
		tr: `Dana: Luis, ¿viste la publicación sobre el puente de Maple Street? La han compartido cuarenta mil veces desde esta mañana.
Luis: Sí. Al parecer, la ciudad cerrará el puente durante un año entero. La publicación dice que viene de un memorando filtrado.
Dana: ¿Filtrado por quién?
Luis: Ese es el problema. La cuenta que lo publicó no tiene nombre ni historial. Y parece que la crearon la semana pasada.
Dana: ¿Qué hay en el memorando?
Luis: Una fecha, una firma y muchas palabras de aspecto oficial. Pero la fecha dice «32 de marzo».
Dana: ¡Ja! Bueno, eso aclara una cosa. Aun así, yo no lo llamaría falso todavía. ¿Llamaste a la ciudad?
Luis: Sí. La vocera negó que exista un memorando. Dijo que el puente solo estará cerrado dos fines de semana y se empeñó en mandarme el aviso oficial por correo.
Dana: Bien. ¿Y la foto que lo acompaña?
Luis: Muestra un puente vacío con una grúa grande. La pasé por una búsqueda de imágenes. La misma foto apareció en un sitio de noticias en 2019. Es un puente de otro estado.
Dana: O sea que la imagen es real, pero la historia que la rodea no.
Luis: Exacto. Y lo que me molesta es que la gente comparte primero y comprueba después. Hasta una mujer acusó a la ciudad de ocultar la verdad.
Dana: Entonces nuestro titular no debería decir «Memorando falso». No sabemos quién lo escribió. Digamos que el memorando parece ser falso, según la ciudad, y que la foto viene de otro estado, de hace años.
Luis: No solo la afirmación no está comprobada, sino que la imagen es vieja.
Dana: Nunca había visto un rumor correr tan rápido. Publícalo, pero añade una línea de corrección si la ciudad cambia algo.
Luis: Hecho.`,
		q: `What is the viral post about? | *the closing of a bridge | a new bridge opening | a city election || «the city will close the bridge for a whole year». || ¿De qué trata la publicación viral?
How many times has the post been shared? | four thousand | four hundred thousand | *forty thousand || «shared forty thousand times». || ¿Cuántas veces se ha compartido la publicación?
Why is the account suspicious? | *It has no name or history and seems to be new. | It posts too many photos. | It belongs to the mayor. || «has no name and no history… created last week». || ¿Por qué es sospechosa la cuenta?
What is strange about the memo? | It has no signature. | *The date says «March 32». | It is too short. || «the date says "March 32."». || ¿Qué tiene de extraño el memorando?
Why does Dana still not call the memo fake? | *She wants to check with the city first. | She likes the memo. | She is tired. || «I wouldn't call it fake yet. Have you called the city?» || ¿Por qué Dana todavía no llama falso al memorando?
What did the spokesperson deny? | that the bridge exists | *that any memo exists | that Luis called || «denied that any memo exists». || ¿Qué negó la vocera?
How long will the bridge really be closed? | a year | two weeks | *two weekends || «closed for only two weekends». || ¿Cuánto tiempo estará realmente cerrado el puente?
What did the spokesperson insist on? | *sending the official notice by email | speaking on the radio | closing the bridge || «insisted on sending me the official notice by email». || ¿En qué insistió la vocera?
What did the image search show? | The photo was new. | The photo was from the city. | *The same photo appeared in 2019 in another state. || «appeared on a news site in 2019… in another state». || ¿Qué mostró la búsqueda de imágenes?
What does «the picture is real, but the story around it isn't» mean? | *A true photo is used in a false story. | The photo is false. | The story is true. || La foto existe, pero no pertenece a esa historia. || ¿Qué quiere decir «la imagen es real, pero la historia que la rodea no»?
What bothers Luis? | the weather | *People share first and check later. | the length of the memo || «people share first and check later». || ¿Qué le molesta a Luis?
What did one woman do? | She called the police. | She wrote the memo. | *She accused the city of hiding the truth. || «accused the city of hiding the truth». || ¿Qué hizo una mujer?
Why doesn't Dana want the headline «Fake memo»? | *They do not know who wrote it, so they should be careful. | Fake memo is a bad title. | The editor forbids it. || «We don't know who wrote it». Un titular prudente solo afirma lo que sabe. || ¿Por qué Dana no quiere el titular «Memorando falso»?
What will the headline say? | The city is lying. | *The memo appears to be false, according to the city. | The bridge will close for a year. || «the memo appears to be false, according to the city». || ¿Qué dirá el titular?
What does Dana's last request show about her? | She wants to publish quickly at any cost. | She does not trust Luis. | *She cares about being accurate and correcting mistakes. || «add a correction line if the city changes anything». || ¿Qué muestra de ella su última petición?`
	}),
	fill('en_b2_2_media', 'The media: headline, source, bias', {
		covers: ['enb22.media'],
		hook: `«Una editorial» en español puede ser una empresa o un artículo de opinión; en inglés son dos cosas distintas. Y cuando una noticia «se hace viral», en inglés hay otra palabra y otra expresión.`,
		intro: `Las noticias llegan hoy por el móvil, y saber hablar de ellas es parte del inglés de un adulto. Este vocabulario sirve para leer un periódico, comentar una noticia con un colega y desconfiar con criterio: a headline (el titular), an article, an editorial (un artículo de opinión del periódico), a source (la fuente), bias (sesgo), clickbait, a correction, to go viral, misleading. Ya conocías news, a reporter y fake de B1; ahora aprendes a distinguir entre un hecho, una opinión y un titular que engaña.`,
		tips: [
			rule(`Headline, article, editorial, column`, `A headline es el titular (la frase grande); an article es el texto completo; an editorial es la opinión del propio periódico; a column es el artículo de opinión de un autor fijo. Cuidado: «una editorial» (empresa) se dice a publisher o a publishing company; editor es la persona que decide qué se publica, no «un editor de texto» ni «un publicador».`, [[`The headline was bigger than the article.`, `El titular era más grande que el artículo.`, `headline`], [`The newspaper's editorial supports the new law.`, `El editorial del periódico apoya la nueva ley.`, `editorial`]], [`El texto completo, no el titular, se dice…`, `the article`, `the publisher / the bias`, `Headline = titular; article = el texto completo.`], { trap: `«Editor» no es la empresa: es la persona que decide qué se publica. La empresa es a publisher.`, visual: pairs(`inglés`, `español`, [[`a headline`, `un titular`], [`an editorial`, `un editorial (opinión del periódico)`], [`a publisher`, `una editorial (empresa)`], [`an editor`, `un editor / redactor jefe`]], `Falsos amigos de los medios.`) }),
			rule(`Source, bias, reliable`, `A source es de donde viene la información. Una fuente es reliable (fiable) o unreliable; anonymous si no quiere dar su nombre. Bias es el sesgo: un artículo biased muestra solo un lado. Antes de compartir, un lector atento pregunta: ¿quién lo dice?, ¿cómo lo sabe?, ¿hay otras fuentes?`, [[`A reliable source checks its facts.`, `Una fuente fiable comprueba sus datos.`, `A reliable source`], [`The article shows only one side: it is biased.`, `El artículo muestra solo un lado: está sesgado.`, `biased`]], [`Una fuente que no da su nombre es…`, `anonymous`, `reliable / viral`, `Anonymous = sin nombre.`]),
			rule(`Clickbait, viral, misleading`, `Clickbait es un título hecho para que hagas clic, con una promesa exagerada: You won't believe what happened next! Una publicación que se comparte muy rápido va viral: to go viral. Misleading significa que engaña, aunque no diga una mentira directa: un gráfico con una escala extraña o un titular que dice más que el texto. El verbo es to mislead.`, [[`The post went viral overnight.`, `La publicación se hizo viral de la noche a la mañana.`, `went viral`], [`The headline is misleading: the story says something different.`, `El titular engaña: la historia dice otra cosa.`, `misleading`]], [`Un título hecho solo para que hagas clic es…`, `clickbait`, `a correction / an editorial`, `Clickbait = señuelo para el clic.`], { visual: pairs(`tipo`, `qué hace`, [[`clickbait`, `promete más de lo que da`], [`a misleading headline`, `da una idea falsa`], [`bias`, `muestra solo un lado`], [`a correction`, `arregla un error ya publicado`]], `Cuatro problemas de las noticias.`) }),
			rule(`Corregir y comprobar`, `Un periódico serio publica a correction cuando se equivoca, y puede retract (retirar) una historia entera. Un fact-checker comprueba los datos antes de publicar. Para ti: check the source, no te quedes solo con el titular y desconfía de lo que te hace sentir mucha rabia o mucha prisa por compartir.`, [[`The paper printed a correction the next day.`, `El periódico publicó una corrección al día siguiente.`, `a correction`], [`A fact-checker verifies each claim.`, `Un verificador de datos comprueba cada afirmación.`, `A fact-checker`]], [`«Retirar una historia» se dice…`, `retract a story`, `repeat a story / return a story`, `Retract = retirar lo publicado.`])
		],
		recall: [`news, a reporter, a headline, fake (B1: the news)`, `a source, bias, clickbait, a correction, go viral, misleading (hoy)`],
		remember: [`headline = titular; editorial = opinión del periódico; publisher = empresa que publica.`, `Reliable / biased / misleading: una fuente o un texto; to go viral, clickbait, a correction.`],
		vocab: `a headline = titular
an editorial = editorial (artículo)
a publisher = editorial (empresa)
an editor = editor, redactor jefe
a source = fuente
bias = sesgo
biased = sesgado
clickbait = señuelo para el clic
a correction = corrección
to go viral = hacerse viral
misleading = engañoso
to retract = retirar
a fact-checker = verificador de datos`,
		table: { columns: [`palabra`, `significa`, `ejemplo`], rows: [[`a headline`, `titular`, `a big headline on the front page`], [`an editorial`, `opinión del periódico`, `The editorial supports the law.`], [`a source`, `de dónde viene el dato`, `a reliable source`], [`bias / biased`, `sesgo / sesgado`, `a biased article`], [`clickbait`, `título señuelo`, `You won't believe it!`], [`a correction`, `arreglo de un error`, `printed the next day`], [`misleading`, `engañoso`, `a misleading graph`]] },
		context: [`The headline was clickbait: it said the mayor had resigned, but the article only said she might. The post went viral, and by evening the newspaper had to print a correction. The editor said that the source, who asked not to be named, was not reliable. A fact-checker had warned them, but nobody listened.`, `El titular era un señuelo para el clic: decía que la alcaldesa había renunciado, pero el artículo solo decía que quizá lo hiciera. La publicación se hizo viral y, por la tarde, el periódico tuvo que publicar una corrección. El editor dijo que la fuente, que pidió no ser nombrada, no era fiable. Una verificadora de datos los había advertido, pero nadie escuchó.`],
		mistakes: [[`My brother works for a big editorial.`, `My brother works for a big publisher.`, `La empresa se dice publisher; editorial en inglés es un artículo de opinión.`], [`The new is on the front page.`, `The news is on the front page.`, `News es incontable y lleva -s: the news is.`], [`This chart is very misleading me.`, `This chart is very misleading.`, `Misleading es un adjetivo: no lleva objeto.`]],
		s: `A newspaper ____ gives the opinion of the paper, not just the facts. | editorial | headline, correction, source | Un editorial de periódico da la opinión del periódico, no solo los hechos. | La opinión del propio periódico es an editorial.
The ____ said «Factory to Close», but the story inside only said it might. | headline | editorial, source, bias | El titular decía «La fábrica cerrará», pero la nota solo decía que quizá lo hiciera. | El texto grande de la portada es the headline.
The paper printed a ____ the next day: the name in the story was wrong. | correction | headline, bias, source | El periódico publicó una corrección al día siguiente: el nombre de la nota estaba mal. | Un error ya publicado se arregla con a correction.
A video that spreads very fast on social media is said to go ____. | viral | virus, virtual, vital | Se dice que un video que se difunde muy rápido en las redes se hace viral. | To go viral = hacerse viral.
«You won't believe what this celebrity did!» is a typical example of ____: a title that promises more than the story gives. | clickbait | bias, editorial, source | «¡No vas a creer lo que hizo esta famosa!» es un ejemplo típico de señuelo para el clic: un título que promete más de lo que da la nota. | Un título para provocar clics: clickbait.
A good reporter always tells readers where the information comes from: the ____. | source | bias, headline, clickbait | Un buen reportero siempre dice de dónde viene la información: la fuente. | De dónde viene el dato: the source.
The article is ____: it shows only one side and ignores the other. | biased | viral, accurate, anonymous | El artículo está sesgado: muestra un solo lado e ignora el otro. | Un solo lado: biased.
The graph is ____: it starts at 50 instead of 0, so small differences look huge. | misleading | reliable, accurate, honest | El gráfico engaña: empieza en 50 y no en 0, y así las diferencias pequeñas parecen enormes. | Da una idea falsa: misleading.
A ____ source is one you can trust because it has been right before. | reliable | viral, anonymous, misleading | Una fuente fiable es una en la que puedes confiar porque ya ha acertado antes. | Que se puede confiar: reliable.
The reporter's source asked not to be named, so the article calls him an ____ source. | anonymous | official, famous, public | La fuente del reportero pidió que no se diera su nombre, así que el artículo habla de una fuente anónima. | Sin nombre: anonymous.
Many people read only the ____ and never open the article. | headline | editorial, correction, source | Mucha gente lee solo el titular y nunca abre el artículo. | El texto que se lee primero: the headline.
The newspaper had to ____ the story after it learned the photo was fake. | retract / withdraw | publish, share, copy | El periódico tuvo que retirar la nota después de saber que la foto era falsa. | Retirar lo publicado: retract.
A ____ checks a claim to see whether it is true. | fact-checker | spokesperson, reader, headline | Un verificador de datos comprueba una afirmación para ver si es cierta. | Quien comprueba datos: a fact-checker.
Don't ____ everything you read online; check the source first. | believe | mislead, publish, retract | No creas todo lo que lees en internet; comprueba primero la fuente. | Check the source first: no lo creas todavía.
The story is not just wrong; it was designed to ____ readers into thinking the factory had closed. | mislead | inform, publish, correct | La nota no solo es falsa; está hecha para engañar a los lectores y que crean que la fábrica cerró. | Hacer creer algo falso: mislead.
In English, a company that publishes books is called a ____. | publisher | editor, editorial, journalist | En inglés, una empresa que publica libros se llama publisher. | La empresa es a publisher; editorial es otra cosa.
The ____ asked the reporter to check the story twice before printing it. | editor | headline, correction, bias | El editor le pidió al reportero que revisara la nota dos veces antes de imprimirla. | Quien decide qué se imprime: the editor.
The editorial argued that the city should build a new library. It gave an ____, not a fact. | opinion | answer, example, advertisement | El editorial sostenía que la ciudad debía construir una biblioteca nueva. Daba una opinión, no un hecho. | Un editorial da una opinión.
The post ____ last night. | went viral | - | La publicación se hizo viral anoche. | To go viral, en pasado: went viral. | tiles: went, viral, go, going
She ____ before she shared it. | checked the source | - | Revisó la fuente antes de compartirlo. | Antes de compartir: checked the source. | tiles: checked, the, source, check`
	}),
	read('en_b2_2_read_webster', 'Why Americans write color', {
		covers: ['enb22.us-uk', 'enb22.hedging'],
		hook: `Los estadounidenses escriben color y center; los británicos, colour y centre. Un maestro de Connecticut quiso que la nueva nación tuviera también su propia ortografía, y un diccionario de 1828 lo cambió todo, o casi.`,
		intro: `Este texto cuenta por qué el inglés americano y el británico se escriben de forma distinta. Es una historia con fechas, cifras y un autor prudente que no atribuye todo a un solo hombre. Lee primero entero para entender la idea principal y luego busca los datos. Verás formas de prudencia del nivel (it seems, arguably, would be wrong to say) y las diferencias de ortografía que encontrarás en cualquier texto en inglés. Algunas preguntas piden entender lo que el autor insinúa con sus palabras.`,
		tips: [
			rule(`Cuatro diferencias de ortografía`, `Americano -or, británico -our (color / colour, favorite / favourite); americano -er, británico -re (center / centre, theater / theatre); americano -ize o -ise según el diccionario (organize; el británico admite organise); americano una sola l (traveled / travelled, canceled / cancelled). En esta lección y en toda la plataforma usamos la forma americana; la británica la entenderás igual.`, [[`color, center, traveled`, `color, centro, viajó (americano)`, `color,center,traveled`], [`colour, centre, travelled`, `color, centro, viajó (británico)`, `colour,centre,travelled`]], [`«Centro» en ortografía americana:`, `center`, `centre / centar`, `Americano: -er; británico: -re.`], { visual: pairs(`americano`, `británico`, [[`color`, `colour`], [`center`, `centre`], [`traveled`, `travelled`], [`defense`, `defence`]], `Cuatro diferencias frecuentes.`) }),
			rule(`No atribuir todo a una causa`, `El autor escribe «It would be wrong to say that one man changed a whole language». Es una frase prudente: reconoce que Webster fue importante, pero que también influyeron los impresores, las escuelas y los periódicos. Cuando una explicación de un texto de historia parece demasiado simple, el autor suele añadir ese tipo de frase. Busca palabras como also, partly, however, but.`, [[`The differences also grew because of printers and schools.`, `Las diferencias crecieron también por los impresores y las escuelas.`, `also grew because of`], [`It would be wrong to say that one man changed a language.`, `Sería un error decir que un solo hombre cambió un idioma.`, `It would be wrong to say`]], [`«It would be wrong to say that one man…» indica que…`, `hubo más causas`, `fue solo un hombre / nadie lo hizo`, `Matiza una explicación demasiado simple.`]),
			rule(`Las cifras de una historia`, `Fíjate en los números del texto: 1783, 1828, 70,000, 12,000, 2,500. Sirven para responder rápido: cuánta gente, cuántas palabras, cuántas copias. En inglés, las comas separan miles (70,000) y los años se leen en dos pares: eighteen twenty-eight (1828). Un total de «12,000 of them were new» da a entender una proporción: unos 17 %.`, [[`The dictionary had about 70,000 entries.`, `El diccionario tenía unas 70.000 entradas.`, `70,000 entries`], [`Only about 2,500 copies were printed.`, `Solo se imprimieron unas 2.500 copias.`, `2,500 copies`]], [`El año 1828 se lee…`, `eighteen twenty-eight`, `one thousand eight twenty-eight / eight twenty-eighteen`, `Los años se leen en dos pares: eighteen twenty-eight.`])
		],
		vocab: `a dictionary = diccionario
an entry = entrada
a copy = ejemplar
a spelling book = libro de ortografía
a printer = impresor
a schoolteacher = maestro
independent = independiente
simple = sencillo
a standard = norma
a legacy = legado
to recommend = recomendar
spelling = ortografía`,
		remember: [`-or / -our, -er / -re, traveled / travelled, defense / defence: usamos el americano.`, `Una frase como «it would be wrong to say» avisa de que la causa no es una sola.`],
		exam: EXAM_READ,
		passageTitle: 'Why Americans write color',
		text: `Why do Americans write color and center when the British write colour and centre? The answer begins with a schoolteacher from Connecticut, Noah Webster, who lived from 1758 to 1843. After the American Revolution, Webster believed that the new country needed its own language habits as well as its own government. In his view, American English should be simpler and more independent of British authority.

In 1783 he published a spelling book for schoolchildren, and it sold in huge numbers for decades. Then he spent many years on a much bigger project. In 1828 he finally published An American Dictionary of the English Language, in two volumes. It had about 70,000 entries, and some 12,000 of them had never appeared in a dictionary before. Only about 2,500 copies were printed in the first edition, and at first it sold slowly.

Webster's dictionary recommended shorter spellings: color instead of colour, center instead of centre, wagon instead of waggon. Some of his other ideas never caught on, and some of the changes had already been in use before he wrote. Even so, his book gave American readers a standard that was clearly different from London's. Each change looked small, but readers could see it on every page.

It would be wrong, however, to say that one man changed a whole language. The differences also grew because printers, schools and newspapers copied what they found in the books. It seems that even Webster did not expect how far his choices would travel. What is striking is that they became the standard in one country but not in the other.

Today, a British reader sees color as American, and an American reader sees colour as British. That small difference is arguably Webster's best-known legacy.`,
		tr: `¿Por qué los estadounidenses escriben color y center cuando los británicos escriben colour y centre? La respuesta empieza con un maestro de Connecticut, Noah Webster, que vivió de 1758 a 1843. Después de la Revolución estadounidense, Webster creía que el nuevo país necesitaba sus propios hábitos de lenguaje además de su propio gobierno. En su opinión, el inglés americano debía ser más sencillo y más independiente de la autoridad británica.

En 1783 publicó un libro de ortografía para escolares, que se vendió en cantidades enormes durante décadas. Después dedicó muchos años a un proyecto mucho más grande. En 1828 publicó por fin An American Dictionary of the English Language, en dos volúmenes. Tenía unas 70.000 entradas y unas 12.000 no habían aparecido nunca antes en un diccionario. Solo se imprimieron unos 2.500 ejemplares de la primera edición y al principio se vendió despacio.

El diccionario de Webster recomendaba ortografías más cortas: color en lugar de colour, center en lugar de centre, wagon en lugar de waggon. Algunas de sus otras ideas nunca se impusieron y algunos de los cambios ya se usaban antes de que él escribiera. Aun así, su libro dio a los lectores estadounidenses una norma claramente distinta de la de Londres. Cada cambio parecía pequeño, pero los lectores lo veían en todas las páginas.

Sin embargo, sería un error decir que un solo hombre cambió todo un idioma. Las diferencias también crecieron porque los impresores, las escuelas y los periódicos copiaron lo que encontraron en los libros. Parece que ni siquiera Webster esperaba hasta dónde llegarían sus decisiones. Lo llamativo es que se convirtieron en la norma en un país pero no en el otro.

Hoy, un lector británico ve color como algo americano y un lector estadounidense ve colour como algo británico. Esa pequeña diferencia es posiblemente el legado más conocido de Webster.`,
		q: `Where was Noah Webster from? | Boston | London | *Connecticut || «a schoolteacher from Connecticut». || ¿De dónde era Noah Webster?
What did Webster believe after the Revolution? | *The new country needed its own language habits. | English should be abandoned. | British spelling was perfect. || «needed its own language habits as well as its own government». || ¿Qué creía Webster después de la Revolución?
What did he publish in 1783? | a dictionary | a newspaper | *a spelling book for schoolchildren || «a spelling book for schoolchildren». || ¿Qué publicó en 1783?
When did he publish his American dictionary? | in 1783 | in 1843 | *in 1828 || «In 1828». || ¿Cuándo publicó su diccionario americano?
About how many entries did the dictionary have? | *70,000 | 7,000 | 700,000 || «about 70,000 entries». || ¿Cuántas entradas tenía aproximadamente el diccionario?
How many of them were completely new? | 2,500 | *12,000 | 70,000 || «some 12,000 of them had never appeared in a dictionary before». || ¿Cuántas eran completamente nuevas?
How many copies were printed in the first edition? | about 25,000 | about 250 | *about 2,500 || «Only about 2,500 copies». || ¿Cuántos ejemplares se imprimieron en la primera edición?
How did the dictionary sell at first? | very fast | not at all | *slowly || «at first it sold slowly». || ¿Cómo se vendió el diccionario al principio?
Which spelling did Webster recommend? | *wagon | colour | centre || «wagon instead of waggon». || ¿Qué ortografía recomendó Webster?
Why does the author say that some changes «had already been in use»? | *to avoid giving Webster all the credit | to criticize Webster | to say the dictionary was useless || Es una forma de ser exacto: algunas formas ya existían. || ¿Por qué dice el autor que algunos cambios ya se usaban?
What does «It would be wrong to say that one man changed a whole language» suggest? | Webster did nothing. | *Other things helped spread the changes. | Language never changes. || Menciona después a los impresores, las escuelas y los periódicos. || ¿Qué sugiere la frase «sería un error decir que un solo hombre cambió todo un idioma»?
What helped to spread the differences? | the telephone | *printers, schools and newspapers | the British king || «printers, schools and newspapers copied what they found in the books». || ¿Qué ayudó a difundir las diferencias?
What does «It seems that even Webster did not expect…» show? | *The author is not sure what Webster expected. | The author knows exactly what he thought. | Webster wrote about it. || Seems es una forma prudente: no hay prueba de lo que esperaba. || ¿Qué muestra «parece que ni siquiera Webster esperaba…»?
What is «striking» about the result, according to the text? | *His choices became the standard in one country but not in the other. | Everyone uses the same spelling now. | The British adopted his dictionary. || «they became the standard in one country but not in the other». || ¿Qué es «llamativo» del resultado según el texto?
Why does the author write «arguably Webster's best-known legacy»? | It is a known fact. | *It is an opinion that others might discuss. | Webster has no other legacy. || Arguably indica que no todos estarían de acuerdo. || ¿Por qué escribe el autor «posiblemente el legado más conocido de Webster»?`
	}),
	fill('en_b2_2_us_uk', 'American and British English', {
		covers: ['enb22.us-uk'],
		hook: `Un colega de Londres te dice «lift», «flat» y «petrol»; uno de Texas, «elevator», «apartment» y «gas». Los dos hablan inglés correcto. Lo importante es saber qué esperan de ti y elegir una variante.`,
		intro: `Las diferencias entre el inglés americano y el británico son pequeñas, pero aparecen en todas partes: palabras (apartment / flat), ortografía (color / colour), fechas (3/9 es el 9 de marzo en EE. UU.) y algunas formas gramaticales (have gotten / have got). Ninguna variante es mejor. En este curso enseñamos la americana, y la británica se muestra para que la reconozcas. Si escribes un texto, elige una y mantenla hasta el final: mezclar colour y center en el mismo párrafo se nota. Cada frase de esta lección empieza con (US): decide qué diría un estadounidense.`,
		tips: [
			rule(`Palabras que cambian`, `Americano / británico: apartment / flat, elevator / lift, sidewalk / pavement, gas / petrol, fall / autumn, trash / rubbish, cookie / biscuit, vacation / holiday, truck / lorry, check / bill, restroom / toilet, drugstore / chemist. La mayoría se entiende en las dos variantes, pero conviene usar una sola. Cuidado con biscuit: en EE. UU. es un panecillo salado, no una galleta.`, [[`In the fall, we visit my cousins.`, `En otoño visitamos a mis primos.`, `fall`], [`In London we rented a flat near the lift.`, `En Londres alquilamos un piso cerca del ascensor.`, `flat,lift`]], [`«Dónde dejas el carro» en inglés americano: a parking ____.`, `lot`, `park / yard`, `Americano: parking lot; británico: car park.`], { visual: pairs(`americano`, `británico`, [[`apartment`, `flat`], [`elevator`, `lift`], [`sidewalk`, `pavement`], [`gas`, `petrol`], [`fall`, `autumn`], [`trash`, `rubbish`], [`vacation`, `holiday`], [`truck`, `lorry`]], `Ocho palabras de uso diario.`) }),
			rule(`Ortografía y fechas`, `Ortografía americana: color, center, traveled, defense, organize (la británica: colour, centre, travelled, defence, organise u organize). Fechas: en EE. UU. el mes va primero: 3/9/2026 es March 9, 2026; en el Reino Unido, 3/9/2026 es 3 September 2026. Para no equivocarte en un texto internacional, escribe el mes con letras: March 9.`, [[`Her favorite sport is soccer.`, `Su deporte favorito es el fútbol.`, `favorite`], [`The meeting is on 4/7/2026, which means April 7.`, `La reunión es el 4/7/2026, es decir, el 7 de abril.`, `4/7/2026`]], [`En EE. UU., 5/2 significa…`, `May 2`, `5 February / 2 February`, `En EE. UU. el mes va primero: May 2.`]),
			rule(`Gramática: gotten, the team is, on the weekend`, `Gotten es el participio americano de get cuando significa «obtener» o «llegar a ser»: It has gotten colder (británico: has got colder). Have got para posesión se usa en las dos variantes: I've got two sisters. Con un grupo, el americano usa el singular: The team is playing well (el británico admite are). On the weekend (americano) / at the weekend (británico); Monday through Friday (americano) / Monday to Friday.`, [[`It has gotten colder since Monday.`, `Ha hecho más frío desde el lunes.`, `has gotten colder`], [`The team is playing very well.`, `El equipo está jugando muy bien.`, `The team is playing`]], [`«Se ha puesto más caro» en inglés americano: It has ____ more expensive.`, `gotten`, `gotted / got up`, `Americano: has gotten; británico: has got.`], { visual: pairs(`americano`, `británico`, [[`has gotten colder`, `has got colder`], [`on the weekend`, `at the weekend`], [`Monday through Friday`, `Monday to Friday`], [`different from / than`, `different from / to`]], `Cuatro detalles de gramática.`) }),
			rule(`Qué espera un lector estadounidense`, `Si escribes a una empresa de EE. UU., usa la forma americana: color, apartment, vacation, el mes primero. Si hablas con un británico, tampoco pasa nada si dices apartment: te entenderá. Lo que más se nota es la mezcla en un mismo texto. Y si no sabes qué variante usar, elige la que sale en tu ejercicio o en tu libro y sé consistente.`, [[`My cousin is in town on the weekend.`, `Mi primo está en la ciudad el fin de semana.`, `on the weekend`], [`She is on holiday and has bought a flat.`, `Está de vacaciones y ha comprado un piso. (inglés británico)`, `holiday,flat`]], [`Para un lector de EE. UU., «entrega: el 9 de marzo»:`, `Due March 9`, `Due 9 March / Due 9/3`, `Para EE. UU., el mes va primero: March 9.`])
		],
		recall: [`color, center, apartment, elevator (A2–B1: palabras americanas)`, `gotten, sidewalk, on the weekend, the team is, Monday through Friday (hoy)`],
		remember: [`Americano: apartment, elevator, sidewalk, gas, fall, trash, vacation; color, center; el mes primero.`, `have gotten, the team is, on the weekend, Monday through Friday. No mezcles las dos variantes en un mismo texto.`],
		vocab: `an apartment = departamento, apartamento
an elevator = ascensor
a sidewalk = banqueta, vereda, acera
gas = gasolina
fall = otoño
trash = basura
a cookie = galleta
a vacation = vacaciones
a truck = camión, camioneta
a check = cuenta (en un restaurante)
a restroom = baño público
a drugstore = farmacia`,
		table: { columns: [`americano`, `británico`, `significa`], rows: [[`apartment`, `flat`, `departamento`], [`elevator`, `lift`, `ascensor`], [`sidewalk`, `pavement`, `acera`], [`gas`, `petrol`, `gasolina`], [`vacation`, `holiday`, `vacaciones`], [`color`, `colour`, `color`], [`has gotten`, `has got`, `se ha vuelto`]] },
		context: [`I just moved to Chicago. My apartment is on the fifth floor, so I take the elevator every day. In the fall, I walk on the sidewalk to the drugstore and buy a cookie for my coffee. Next week I'm on vacation, and I'll call you on the weekend.`, `Acabo de mudarme a Chicago. Mi departamento está en el quinto piso, así que tomo el ascensor todos los días. En otoño camino por la banqueta hasta la farmacia y compro una galleta para mi café. La próxima semana estoy de vacaciones y te llamaré el fin de semana.`],
		mistakes: [[`I traveled to the centre of the city. (en un texto americano)`, `I traveled to the center of the city.`, `Dentro de una variante, la ortografía no se mezcla: traveled y center son americanas.`], [`I'll see you at the weekend. (en EE. UU.)`, `I'll see you on the weekend.`, `Americano: on the weekend; at the weekend es británico.`], [`The weather has got much colder. (en EE. UU.)`, `The weather has gotten much colder.`, `En EE. UU., con el sentido de «volverse», se dice has gotten.`]],
		s: `(US) We live in an ____ on the third floor. | apartment | flat, appartment, house | (EE. UU.) Vivimos en un departamento en el tercer piso. | Americano: apartment; flat es británico.
(US) You take the ____ to go up to the fifth floor. | elevator | lift, elevate, ladder | (EE. UU.) Se toma el ascensor para subir al quinto piso. | Americano: elevator; lift es británico.
(US) Please walk on the ____, not in the street. | sidewalk | pavement, road, lane | (EE. UU.) Camina por la banqueta, por favor, no por la calle. | Americano: sidewalk; pavement es británico.
(US) We need to fill up the car with ____ before the trip. | gas / gasoline | petrol, paraffin, benzin | (EE. UU.) Hay que llenar el carro de gasolina antes del viaje. | Americano: gas o gasoline; petrol es británico.
(US) Take out the ____, please; the can is full. | trash / garbage | rubbish, bin, trap | (EE. UU.) Saca la basura, por favor; el bote está lleno. | Americano: trash o garbage; rubbish es británico.
(US) The kids want a chocolate chip ____ with their milk. | cookie | biscuit, tart, crisp | (EE. UU.) Los niños quieren una galleta con chispas de chocolate con su leche. | Americano: cookie; biscuit es británico (y en EE. UU. es otra cosa).
(US) We're going on ____ to Florida next week. | vacation | holiday, holidays, vacations | (EE. UU.) La semana próxima nos vamos de vacaciones a Florida. | Americano: on vacation; on holiday es británico.
(US) The delivery ____ is blocking the driveway. | truck | lorry, track, wheel | (EE. UU.) El camión de reparto bloquea la entrada de la cochera. | Americano: truck; lorry es británico.
(US) Ask the waiter for the ____ when you want to pay. | check | receipt, ticket, menu | (EE. UU.) Pídele la cuenta al mesero cuando quieras pagar. | En un restaurante de EE. UU., la cuenta se pide como the check.
In the US, 3/9 means ____. | March 9 | September 3, March 3, September 9 | En EE. UU., 3/9 es el 9 de marzo. | El mes va primero: 3 es marzo.
(US) Our office is open Monday ____ Friday, including Friday. | through | by, among, over | (EE. UU.) Nuestra oficina abre de lunes a viernes, incluido el viernes. | Americano: Monday through Friday (incluye el viernes).
(US) Is your apartment on the first ____? | floor | storey, row, deck | (EE. UU.) ¿Tu departamento está en el primer piso? | Americano: floor; storey es británico.
(US) We ordered two burgers and French ____. | fries | chips, crisps, sticks | (EE. UU.) Pedimos dos hamburguesas y papas fritas. | Americano: fries; en inglés británico, chips.
(US) I'll call you ____ the weekend. | on | at, to, with | (EE. UU.) Te llamaré el fin de semana. | Americano: on the weekend; at the weekend es británico.
(US) This job is different ____ my old one. | from / than | to, with, by | (EE. UU.) Este trabajo es distinto de mi trabajo anterior. | Americano: different from o different than; different to es británico.
(US) I need to wash my hands: where is the ____? | restroom / bathroom | loo, WC, cloakroom | (EE. UU.) Necesito lavarme las manos: ¿dónde está el baño? | Americano: restroom o bathroom; loo es británico.
(US) I'm going to the ____ to buy some medicine. | drugstore / pharmacy | chemist, dispensary, apothecary | (EE. UU.) Voy a la farmacia a comprar medicina. | Americano: drugstore o pharmacy; chemist es británico.
(US) Where can I leave my car? Is there a parking ____ near here? | lot | park, yard, field | (EE. UU.) ¿Dónde puedo dejar el carro? ¿Hay un estacionamiento cerca? | Americano: parking lot; en inglés británico, car park.
(US) We traveled to the ____ of the city by bus. | center | centre, senter, centar | (EE. UU.) Viajamos al centro de la ciudad en autobús. | Ortografía americana: center, con -er.
(US) My favorite ____ is blue. | color | colour, colur, collor | (EE. UU.) Mi color favorito es el azul. | Ortografía americana: color, sin u.
(US) We ____ to the top. | took the elevator | - | (EE. UU.) Subimos en el ascensor hasta arriba. | Americano: elevator; lift es británico. | tiles: took, the, elevator, lift, take`
	}),
	dictation('en_b2_2_dictation', 'Ciencia y noticias', {
		covers: ['enb22.cleft', 'enb22.inversion', 'enb22.emphasis', 'enb22.relative-advanced', 'enb22.reporting-advanced', 'enb22.hedging', 'enb22.science', 'enb22.media', 'enb22.us-uk'],
		hook: `Escucha y escribe: las frases de esta lección son largas y llevan la voz en una sola palabra. Se oye «did» con fuerza, un auxiliar delante del sujeto y una pausa antes del dato importante.`,
		intro: `Veintidós frases con la gramática de esta primera mitad del nivel: las cleft sentences, la inversión, el énfasis con do y the very, los relativos formales, los reporting verbs, las formas prudentes y el vocabulario de la ciencia, los medios y el inglés americano. Lo difícil de oír está en los auxiliares débiles (had, did, have) y en el orden: tras Never, Only then o No sooner el auxiliar va antes del sujeto. Escucha cada frase todas las veces que quieras, escríbela entera y compara después, palabra por palabra.`,
		tips: [
			rule(`El auxiliar antes del sujeto`, `Cuando una frase empieza con Never, Not only, Only then, No sooner o Hardly, oirás el auxiliar justo antes del sujeto: «had she», «did we», «have I». Suena débil y rápido, pero hay que escribirlo: Never have I seen it, no «Never I have seen». Si oyes una pausa tras la expresión inicial, ahí empieza la inversión.`, [[`Only then did we realize the problem.`, `Solo entonces nos dimos cuenta del problema.`, `Only then did we realize`], [`No sooner had she left than it rained.`, `Apenas se había ido cuando llovió.`, `No sooner had she left than`]], [`Oyes «nevər həv ai sin». Escribes:`, `Never have I seen`, `Never I have seen / Never saw I`, `Después de never al principio, el auxiliar va antes del sujeto.`], { trap: `«Never I have seen» es un error muy común: el orden correcto es Never have I seen.`, visual: pairs(`suena…`, `se escribe…`, [[`«hədʃi lɛft»`, `had she left`], [`«didwi riəlaiz»`, `did we realize`], [`«həv ai sin»`, `have I seen`], [`«ʃʊd ju oupən»`, `should you open`]], `Auxiliares débiles al oído.`) }),
			rule(`Is, was y la información clave`, `En una cleft sentence, la información importante llega tras is o was, y la voz la destaca: What I need is more evidence; It was my student who found the mistake. Si oyes una pausa tras is / was, el dato viene después. Escribe is / was aunque suene débil («wəz»).`, [[`It was my student who found the mistake.`, `Fue mi estudiante quien encontró el error.`, `It was my student who`], [`All I did was repeat the experiment.`, `Lo único que hice fue repetir el experimento.`, `All I did was`]], [`Oyes «wəz». Escribes:`, `was`, `has / does`, `Wəz es la forma débil de was.`]),
			rule(`Ortografía americana y cifras`, `En esta lección el texto usa ortografía americana: color, center, traveled. Escribe los años con cifras (1828) y los números pequeños con letra (four months). Un porcentaje se escribe 40 percent o 40%, y el signo del dólar va delante de la cifra ($70).`, [[`The dictionary recommended color instead of colour.`, `El diccionario recomendaba color en lugar de colour.`, `color instead of colour`], [`The bridge collapsed four months after it opened.`, `El puente se derrumbó cuatro meses después de abrirse.`, `four months`]], [`En ortografía americana se escribe…`, `center`, `centre / centar`, `Americano: -er.`])
		],
		recall: [`I'll call you. She's tired. (A2: contracciones)`, `Never have I… Only then did she… What I need is… (hoy: énfasis)`],
		remember: [`Tras Never, Only then, No sooner, el auxiliar va antes del sujeto: had she, did we, have I.`, `Tras is / was viene el dato destacado; ortografía americana y los años con cifras.`],
		exam: `Escribir con exactitud lo que se oye, incluido el orden inusual de las frases enfáticas, es una tarea habitual de las pruebas de escucha de nivel intermedio alto.`,
		s: `What I need is more evidence, not more opinions. | Lo que necesito son más pruebas, no más opiniones.
It was my student who found the mistake in the data. | Fue mi estudiante quien encontró el error en los datos.
All I did was repeat the experiment. | Lo único que hice fue repetir el experimento.
Never have I seen such a clear result. | Nunca he visto un resultado tan claro.
Not only did the freezer fail, but the alarm never rang. | No solo falló el congelador, sino que la alarma nunca sonó.
No sooner had she published the study than other labs challenged it. | Apenas había publicado el estudio cuando otros laboratorios lo cuestionaron.
Only then did we realize the sample was too small. | Solo entonces nos dimos cuenta de que la muestra era demasiado pequeña.
Under no circumstances should you share a story you haven't checked. | Bajo ninguna circunstancia debes compartir una nota que no hayas comprobado.
I did check the source, and it seems to be reliable. | Sí revisé la fuente y parece ser fiable.
The researchers with whom I spoke were very careful. | Los investigadores con quienes hablé fueron muy cuidadosos.
Whatever the data show, we must report it honestly. | Digan lo que digan los datos, debemos informarlo con honestidad.
The mayor denied signing the memo, and the paper corrected the headline. | La alcaldesa negó haber firmado el memorando y el periódico corrigió el titular.
The reporter accused the company of hiding the results. | El reportero acusó a la empresa de ocultar los resultados.
According to the report, teenagers tend to sleep later than adults. | Según el informe, los adolescentes suelen dormir más tarde que los adultos.
Apparently, the post went viral overnight. | Al parecer, la publicación se hizo viral de la noche a la mañana.
The evidence arguably supports the theory to some extent. | Las pruebas respaldan la teoría, posiblemente hasta cierto punto.
A misleading headline can travel faster than a correction. | Un titular engañoso puede viajar más rápido que una corrección.
Webster's dictionary recommended color instead of colour. | El diccionario de Webster recomendaba color en lugar de colour.
In the US, we say elevator, sidewalk and vacation. | En EE. UU. decimos elevator, sidewalk y vacation.
The Tacoma Narrows Bridge collapsed four months after it opened. | El puente de Tacoma Narrows se derrumbó cuatro meses después de abrirse.
Hardly had the experiment started when the power went out. | Apenas había empezado el experimento cuando se fue la luz.
Had I known the source was anonymous, I wouldn't have trusted it. | De haber sabido que la fuente era anónima, no habría confiado en ella.`
	}),
	repeat('en_b2_2_speak_inversion', 'El ritmo de las frases enfáticas', {
		covers: ['enb22.cleft', 'enb22.inversion', 'enb22.emphasis', 'enb22.hedging'],
		hook: `En una frase enfática, la voz sube justo en la palabra que importa: I DID tell you, What I mean IS…, Never HAVE I seen… Cambiar el acento cambia lo que dices.`,
		intro: `En español el énfasis se hace con palabras («sí que», «lo que pasa es que»); en inglés se hace sobre todo con la voz. En las frases de esta lección hay una palabra fuerte, larga y más alta, y el resto se comprime. Dieciséis frases para practicar los tres casos: el do enfático (I DID tell you), las cleft sentences (It was ANA who called) y la inversión (Never have I SEEN…). Escucha cada frase, repítela entera, sin separar las palabras, y fíjate en una pausa muy breve antes del dato importante.`,
		tips: [
			rule(`El do enfático`, `Cuando dices I DID tell you, la fuerza cae en did, no en el verbo. Did sube y se alarga; tell baja. En la frase sin énfasis (I told you) ese auxiliar ni existe. Para el énfasis, di did con la boca abierta y con fuerza: «I DID tell you!»`, [[`I DID tell you about the meeting.`, `Sí te hablé de la reunión.`, `I DID tell you`], [`She DOES look tired.`, `Sí que se ve cansada.`, `She DOES look`]], [`Para contradecir con «I did tell you» pones la fuerza en…`, `did`, `tell / you`, `En el do enfático, la fuerza va en el auxiliar.`], { visual: pairs(`sin énfasis`, `con énfasis`, [[`I told you.`, `I DID tell you.`], [`She looks tired.`, `She DOES look tired.`], [`I like it.`, `I DO like it.`]], `La fuerza se mueve al auxiliar.`) }),
			rule(`Cleft sentences: la voz en el dato`, `En It was ANA who called, la palabra fuerte es el dato destacado (Ana). Lo que va antes (It was) es rápido y débil, y lo que va después (who called) baja. En What I need is more TIME, la fuerza va en time; is es débil y suena «z».`, [[`It was ANA who called, not Tom.`, `Fue Ana quien llamó, no Tom.`, `It was ANA`], [`What I mean is, we need more TIME.`, `Lo que quiero decir es que necesitamos más tiempo.`, `What I mean is`]], [`En «It was ANA who called», la fuerza va en…`, `Ana`, `was / called`, `El dato destacado lleva la fuerza.`]),
			rule(`La inversión: pausa y énfasis`, `En Never have I SEEN such a mess, la fuerza cae en el verbo final y la expresión inicial se dice con una pausa muy corta detrás: Never, (pausa) have I seen… La voz baja al final. Si la dices plana, como una frase normal, pierdes el efecto dramático.`, [[`Never have I SEEN such a mess.`, `Nunca he visto semejante desorden.`, `Never have I SEEN`], [`Only THEN did I realize.`, `Solo entonces me di cuenta.`, `Only THEN`]], [`La inversión se dice con…`, `una pausa breve tras la expresión inicial`, `la voz plana sin pausas / un susurro`, `La pausa y la fuerza crean el efecto dramático.`], { visual: pairs(`escrito`, `suena…`, [[`Never have I seen`, `«NEVər həv ai SEEN»`], [`Not only did she`, `«NOT ounli did ʃi»`], [`No sooner had we`, `«NOU suːnər həd wi»`]], `El auxiliar es débil y breve.`) })
		],
		recall: [`I'll call you. It's ten o'clock. (A2: acento de frase)`, `I DID tell you. It was ANA who called. Never have I SEEN it. (hoy)`],
		remember: [`El énfasis se hace con la voz: la fuerza va en la palabra que importa.`, `I DID, It was ANA, Never have I SEEN: un auxiliar débil y una palabra fuerte.`],
		exam: `Pronunciar con ritmo natural, destacando con la voz la información importante, es lo que se valora en una prueba oral de nivel intermedio alto.`,
		s: `I DID tell you about the meeting. | Sí te hablé de la reunión.
What I mean is, we need more TIME. | Lo que quiero decir es que necesitamos más tiempo.
It was ANA who called, not Tom. | Fue Ana quien llamó, no Tom.
Never have I SEEN such a mess. | Nunca he visto semejante desorden.
Not only did she ARRIVE late, but she also forgot the PAPERS. | No solo llegó tarde, sino que olvidó los papeles.
No sooner had we SAT down than the phone RANG. | Apenas nos habíamos sentado cuando sonó el teléfono.
All I did was ASK a question. | Lo único que hice fue hacer una pregunta.
The very IDEA makes me nervous. | La sola idea me pone nerviosa.
What on EARTH are you doing? | ¿Qué demonios estás haciendo?
I don't like it at ALL. | No me gusta en absoluto.
It SEEMS that the plan has changed. | Parece que el plan ha cambiado.
Under no circumstances should you OPEN it. | Bajo ninguna circunstancia debes abrirlo.
Only THEN did I realize. | Solo entonces me di cuenta.
He TENDS to arrive late. | Suele llegar tarde.
She's ARGUABLY the best in the team. | Posiblemente es la mejor del equipo.
I wouldn't go that FAR. | No llegaría a tanto.`
	}),
	converse('en_b2_2_speak_check', '¿Cómo sabes que una noticia es verdad?', {
		covers: ['enb22.hedging', 'enb22.reporting-advanced', 'enb22.media', 'enb22.emphasis'],
		hook: `Te llega una noticia sorprendente por mensaje y ya la han compartido miles de personas. ¿Cómo sabes si es verdad antes de reenviarla? Defiende tu método con razones y ejemplos.`,
		intro: `Una comprobación corta de la primera mitad del nivel. Una IA que tú elijas hace de una amiga que te manda una noticia dudosa y te pregunta cómo la comprobarías: qué miras primero, en qué fuentes confías y cuándo no la compartirías. Responde con frases completas y razones, y usa la prudencia que has aprendido: It seems that…, apparently, according to…, the headline is misleading, I tend to…, What I always do is… Copias el mensaje, hablas en voz alta y vuelves con la puntuación. «Slower, please» y «Can you repeat that?» están siempre permitidos.`,
		tips: [
			rule(`Explicar tu método`, `Para explicar cómo compruebas una noticia, usa un cleft sentence para destacar lo importante: What I always do is check the source; The first thing I look at is the date; It is the headline that worries me. Y ordena con First, Then, Finally. Un método con pasos suena claro y convence.`, [[`What I always do is check the source first.`, `Lo que siempre hago es comprobar primero la fuente.`, `What I always do is`], [`The first thing I look at is the date.`, `Lo primero que miro es la fecha.`, `The first thing I look at is`]], [`«Lo que hago es…»: ____ I do is check the source.`, `What`, `That / Which`, `Para destacar una acción: What I do is…`], { visual: { kind: `moves`, caption: `Un método en pasos.`, moves: [{ label: `Primero`, de: [`The first thing I look at is the source.`] }, { label: `Después`, de: [`Then I search for the same story elsewhere.`] }, { label: `Si dudas`, de: [`If I'm not sure, I don't share it.`] }] } }),
			rule(`Hablar con prudencia`, `No afirmes más de lo que sabes: It seems that the photo is old; Apparently, the post is false; According to the city, no memo exists; I tend to trust only two or three websites. Y para opinar con matiz: To some extent, I agree; It is arguably more important to wait than to be first.`, [[`It seems that the photo is old.`, `Parece que la foto es vieja.`, `It seems that`], [`I tend to trust only a few websites.`, `Suelo confiar solo en unas pocas páginas.`, `I tend to trust`]], [`Para afirmar con prudencia:`, `It seems that the story is false.`, `It is certain that the story is false. / Everyone knows that the story is false.`, `It seems that = parece que, sin afirmar de más.`]),
			rule(`Defender y matizar tu postura`, `Cuando alguien no está de acuerdo, no repitas: da una razón y un ejemplo. I understand your point, but… Not only is it risky to share, but it can also hurt someone. Under no circumstances would I share a story about a person without checking. La inversión da fuerza a tu respuesta, sin gritar.`, [[`Not only is it risky, but it can also hurt people.`, `No solo es arriesgado, sino que también puede hacer daño.`, `Not only is it risky`], [`Under no circumstances would I share it.`, `Bajo ninguna circunstancia lo compartiría.`, `Under no circumstances would I`]], [`«Nunca lo compartiría»: Under no circumstances ____ I share it.`, `would`, `I would / I do`, `Tras Under no circumstances, el auxiliar va antes del sujeto.`])
		],
		vocab: `a rumor = rumor
to share = compartir
to check = comprobar
a source = fuente
reliable = fiable
misleading = engañoso
viral = viral
a headline = titular
to spread = difundirse
to believe = creer
a correction = corrección
to be careful = tener cuidado`,
		remember: [`What I always do is… / The first thing I look at is…: un método con pasos.`, `It seems that…, apparently, according to…, I tend to…: prudencia al hablar.`],
		exam: `Contar cómo comprobarías algo y defender tu opinión con razones y ejemplos, durante varios minutos, es lo que se pide en una prueba oral de nivel intermedio alto.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 6, minExchanges: 8,
		topic: `Una amiga te manda una noticia sorprendente que ya se ha compartido miles de veces. Explícale cómo compruebas que una noticia es verdad antes de reenviarla: qué miras primero, en qué fuentes confías y cuándo no la compartirías. Defiende tu método con razones y ejemplos, matiza lo que no sabes (it seems that…, apparently…, according to…) y responde a sus dudas. Usa al menos una cleft sentence (What I always do is…) y una forma de inversión (Under no circumstances would I…).`,
		practisePoints: [`Explicar un método con una cleft sentence: What I always do is…, The first thing I look at is…`, `Matizar con prudencia: it seems that, apparently, according to, I tend to`, `Dar fuerza a una respuesta con inversión o con do enfático: Under no circumstances…, I DO check`],
		scoringCriteria: [`explica un método con al menos una cleft sentence bien formada`, `usa al menos dos formas prudentes (it seems, apparently, according to, tend to, may)`, `usa una inversión o un do enfático correctamente`, `da razones y ejemplos, mantiene la conversación durante al menos ocho intercambios y sus respuestas son completas`],
		targetVocabulary: [`What I always do is …`, `The first thing I look at is …`, `It seems that …`, `Apparently, …`, `According to …`, `I tend to …`, `Under no circumstances would I …`, `misleading`],
		priorityErrors: [`olvidar el verbo to be en el cleft («What I do check the source»)`, `no invertir tras Never / Under no circumstances («Never I share it»)`, `afirmar de más en vez de matizar («It is obvious that…»)`, `«according to me» en vez de in my opinion`]
	}),
	write('en_b2_2_write_report', 'Un informe breve', {
		covers: ['enb22.science', 'enb22.hedging', 'enb22.media', 'enb22.cleft', 'enb22.reporting-advanced'],
		hook: `Tu escuela, tu empresa o tu club quiere saber cómo se informa la gente. Escribe un informe breve con títulos, hallazgos y una recomendación, en un tono claro, formal y prudente.`,
		intro: `Escribe en la aplicación un informe breve de 180 a 220 palabras sobre cómo se informan las personas de tu entorno (por ejemplo, tus compañeros de curso o de trabajo). Después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. Un informe tiene títulos cortos (Introduction, Findings, Recommendation), frases directas y prudentes (the data suggest, most people tend to), y termina con una recomendación clara. Puedes inventar datos razonables; lo que se evalúa es tu inglés, no la encuesta.`,
		tips: [
			rule(`La estructura de un informe`, `1) Introduction: para qué escribes y qué hiciste (This report looks at…). 2) Findings: lo que descubriste, con datos y prudencia (Most people tend to…, 40 percent said…). 3) Recommendation: qué proponer (I recommend that…, It would be useful to…). Usa títulos cortos y párrafos breves, sin contracciones.`, [[`This report looks at how students get their news.`, `Este informe examina cómo se informan los estudiantes.`, `This report looks at`], [`I recommend that the school offer a workshop.`, `Recomiendo que la escuela ofrezca un taller.`, `I recommend that`]], [`Para empezar un informe:`, `This report looks at…`, `Hey, so I wanted to say… / Dear friend, listen…`, `Un informe empieza con su propósito, de forma directa.`], { visual: { kind: `moves`, caption: `Un informe breve, en orden.`, moves: [{ label: `Introduction`, de: [`This report looks at …`] }, { label: `Findings`, de: [`Most people tend to …`, `According to the survey, …`] }, { label: `Recommendation`, de: [`I recommend that …`] }] } }),
			rule(`Datos con prudencia`, `En un informe presentas datos y los interpretas con cuidado: According to the survey, 60 percent of students read the news on their phones. This suggests that…; It seems that…; Only a few people said they check the source. Evita exagerar: no escribas «everybody» si no es cierto. Usa most, many, a few, the majority of.`, [[`According to the survey, 60 percent read the news on their phones.`, `Según la encuesta, el 60 % lee las noticias en el celular.`, `According to the survey`], [`This suggests that many students trust headlines too much.`, `Esto sugiere que muchos estudiantes confían demasiado en los titulares.`, `This suggests that`]], [`Para interpretar un dato con prudencia:`, `This suggests that…`, `This proves that… / This is obvious that…`, `Suggests deja espacio a la duda; proves es demasiado fuerte.`]),
			rule(`La recomendación`, `Termina con una recomendación concreta y razonada: I recommend that the school organize a short workshop on checking sources. What students need is a simple method, not more warnings. Puedes usar el cleft sentence para destacar la idea principal y un conector (therefore, as a result). Una buena recomendación es realista y específica.`, [[`I recommend that the school organize a short workshop.`, `Recomiendo que la escuela organice un taller corto.`, `I recommend that the school organize`], [`What students need is a simple method for checking sources.`, `Lo que los estudiantes necesitan es un método sencillo para comprobar las fuentes.`, `What students need is`]], [`«Lo que se necesita es…»:`, `What is needed is…`, `That is needed is… / Which is needed is…`, `Un cleft con what: What is needed is…`])
		],
		vocab: `a report = informe
a survey = encuesta
a finding = hallazgo
a recommendation = recomendación
the majority of = la mayoría de
a few = unos pocos
percent = por ciento
to suggest = sugerir
to recommend = recomendar
a workshop = taller
therefore = por lo tanto
as a result = como resultado`,
		remember: [`Introduction, Findings, Recommendation; títulos cortos, frases directas, sin contracciones.`, `Datos con prudencia (according to, this suggests, most people tend to) y una recomendación concreta.`],
		exam: `Escribir un informe breve con títulos, datos interpretados con prudencia y una recomendación clara, en unas 200 palabras, es una tarea habitual de las pruebas de escritura de nivel intermedio alto.`
	}, {
		topic: `Escribe un informe breve (180 a 220 palabras) sobre cómo se informan las personas de tu entorno (compañeros de curso, de trabajo o de tu club). Usa tres títulos (Introduction, Findings, Recommendation). En los hallazgos, presenta dos o tres datos inventados pero razonables y matiza con prudencia (according to the survey, most people tend to, this suggests that). Termina con una recomendación concreta (I recommend that…). Usa un registro formal y al menos dos estructuras del nivel (un cleft sentence, un reporting verb, una forma prudente).`,
		practisePoints: [`tres títulos: Introduction, Findings, Recommendation`, `datos con prudencia: according to, tend to, this suggests that, only a few`, `un cleft sentence o un reporting verb del nivel`, `registro formal, sin contracciones, y una recomendación concreta`],
		scoringCriteria: [`tiene los tres títulos y una recomendación concreta`, `presenta al menos dos datos y los interpreta con prudencia`, `usa al menos dos estructuras del nivel con la forma correcta`, `tiene entre 180 y 220 palabras y un registro formal coherente`],
		targetVocabulary: [`This report looks at`, `According to the survey`, `Most people tend to`, `This suggests that`, `Only a few`, `What is needed is`, `I recommend that`, `reliable source`],
		priorityErrors: [`afirmar de más («everybody always…», «this proves»)`, `contracciones en un texto formal («don't», «it's»)`, `«according to me» en vez de in my opinion`, `«researches» o «evidences» en plural`],
		charMin: 950, charMax: 1500
	})
];

export const scenes = {
	en_b2_2_listen_lab: 'a woman scientist in a white lab coat sitting on a lab stool in a small cluttered laboratory, staring at an open freezer door with a puddle of water on the floor, a young man in a sweater standing behind her holding a tray of small tubes, early morning light through a high window',
	en_b2_2_read_tacoma_bridge: 'an old photograph style scene of a long suspension bridge over a wide stretch of water in 1940, the road deck twisting in a big wave with a few cars far in the distance, tall towers, steel cables, gray clouds and wind on the water, a small crowd watching from the shore',
	en_b2_2_read_moon_hoax: 'a busy New York street in 1835, a boy in a cap selling newspapers from a bundle, men in top hats reading and arguing around him, a big telescope drawing on a poster behind them, horse carriages and brick buildings, a pale full moon in the evening sky',
	en_b2_2_listen_fact_check: 'two journalists in a small newsroom at a shared desk, a woman pointing at a laptop screen, a man holding a phone to his ear and a notebook, a coffee cup and a stack of newspapers, a window with an old bridge in the distance',
	en_b2_2_read_webster: 'a man in a dark coat and white cravat from 1828 writing at a wooden desk covered with huge books and paper, a quill pen and ink, shelves full of heavy volumes, a candle and a window with soft daylight, a globe in the corner'
};
