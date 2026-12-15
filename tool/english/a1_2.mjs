// English A1.2 · Every day. Compact authoring: see lib.mjs.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs, words } from './lib.mjs';

const EXAM_READ = "Entender un texto corto de la vida diaria y contestar sobre un detalle es lo que pide una prueba de lectura, y lo que necesitas cada día.";
const EXAM_LISTEN = "Captar horas, lugares y planes en un diálogo corto entre dos personas es una tarea típica de comprensión oral, y lo que necesitas en cualquier llamada.";

export const module = {
	level: 'A1.2',
	title: 'Every day',
	subtitle: 'Tu día a día en inglés',
	canDo: [
		'Decir la hora, los días, los meses y la fecha, y cuándo pasan las cosas',
		'Contar tu rutina y decir con qué frecuencia haces cada cosa',
		'Decir lo que te gusta, lo que quieres, lo que puedes y lo que tienes que hacer',
		'Hablar de lo que haces ahora y de tus planes con going to',
		'Pedir comida, comprar, preguntar el camino y entender anuncios',
		'Comparar dos cosas y unir ideas con and, but, so y because'
	],
	themes: ['La hora, los días y los meses', 'Rutina diaria y frecuencia', 'Gustos, deseos y comida', 'Planes, direcciones y la ciudad', 'Comparar y unir ideas'],
	exam: ['Hablar de tu día, tus planes y tus gustos, y pedir algo en un café, es lo que se espera de ti después del nivel A1 y lo que hace cualquier conversación cotidiana.'],
	structures: [
		['en12.time', "La hora: a.m., p.m., at"],
		['en12.dates', "Días, meses, fechas"],
		['en12.prepositions', "at, on, in con el tiempo"],
		['en12.frequency', "La rutina diaria; always, usually, never"],
		['en12.object-pronouns', "Pronombres de objeto: me, him, them"],
		['en12.can', 'can / can\'t'],
		['en12.like-ing', 'like, love, hate + -ing'],
		['en12.want', 'want, would like'],
		['en12.food', "La comida y cómo pedir"],
		['en12.countable', "Contables e incontables; some / any"],
		['en12.quantity', 'How much / how many; a lot of, a little, a few'],
		['en12.present-continuous', "Presente continuo"],
		['en12.simple-or-continuous', "Presente simple o continuo"],
		['en12.going-to', "going to: planes"],
		['en12.imperative', "El imperativo y las indicaciones"],
		['en12.places', "Lugares de la ciudad y transporte"],
		['en12.have-to', 'have to / don\'t have to'],
		['en12.connectors', 'and, but, or, so, because'],
		['en12.comparatives', "Comparativos: -er than, more than"],
		['en12.vocabulary', "Las palabras del nivel"]
	]
};

export const quizzes = [
	fill('en_a1_2_time', "Decir la hora", {
		match: `noon
midnight
half
quarter
early
late
o'clock
a.m.
p.m.`,
		covers: ['en12.time'],
		hook: "En inglés no existe «son las»: con It's puedes decir todas las horas, de la una a las doce.",
		intro: "Para preguntar la hora dices What time is it? y contestas siempre con It's: It's seven, It's one, It's eleven thirty. No hay plural como en «son las siete», y It no se puede quitar. Puedes decir la hora con números (seven thirty) o con palabras (half past seven, a quarter to eight). En Estados Unidos se usa el reloj de 12 horas, así que añades a.m. (de la mañana) o p.m. (de la tarde y la noche). Para «a las ocho» usas at: at eight.",
		tips: [
			rule("It's seven o'clock", "Siempre It's, también con la una: It's one o'clock. «O'clock» solo se usa con la hora en punto. Para preguntar: What time is it? (no «What hour is it?»).", [["It's one o'clock.", 'Es la una.', "It's"], ["It's seven o'clock.", 'Son las siete.', "It's"]], ["Son las cinco = «____ five o'clock.»", "It's", "They're / There's", "La hora se dice siempre con It's, en singular."], { trap: "No existe «Are five o'clock»: siempre It's + hora, incluso con las dos, las tres…" }),
			rule("Half past, a quarter to", "Hay dos maneras. Con números: seven thirty, seven fifteen. Con palabras: half past seven (y media), a quarter after seven (y cuarto; también se oye past), a quarter to eight (menos cuarto). Tras la media hora usas to y la hora siguiente.", [["It's seven thirty.", 'Son las siete y media.', 'seven thirty'], ["It's half past seven.", 'Son las siete y media.', 'half past'], ["It's a quarter to eight.", 'Son las ocho menos cuarto.', 'a quarter to']], ["7:45 = It's a quarter ____ eight.", 'to', 'after / at', "Antes de la hora que viene se usa to: a quarter to eight."], { visual: { kind: 'clock', faces: [{ time: '7:30', de: "It's half past seven.", digital: '7:30' }, { time: '7:15', de: "It's a quarter after seven.", digital: '7:15' }, { time: '7:45', de: "It's a quarter to eight.", digital: '7:45' }] } }),
			rule("Ten after, ten to", "Hasta la media hora: minutos + after (o past) + la hora que pasó: ten after two. Pasada la media hora: minutos + to + la hora que viene: ten to three. Funciona igual con five, ten, twenty y twenty-five.", [["It's ten after two.", 'Son las dos y diez.', 'ten after'], ["It's ten to three.", 'Son las tres menos diez.', 'ten to']], ["8:50 = It's ten ____ nine.", 'to', 'after / past', "Pasada la media hora se usa to con la hora siguiente: ten to nine."], { visual: pairs('after / past (y)', 'to (menos)', [['2:05 five after two', '2:55 five to three'], ['2:10 ten after two', '2:50 ten to three'], ['2:20 twenty after two', '2:40 twenty to three']], 'Primero la media hora, después la hora siguiente.') }),
			rule("a.m., p.m., noon, at", "El reloj es de 12 horas: 7 a.m. son las siete de la mañana y 7 p.m. las siete de la tarde o de la noche. Mediodía es noon y medianoche es midnight. «A las nueve» = at nine; «¿a qué hora…?» = What time does…?", [["The bank opens at 9 a.m.", 'El banco abre a las 9 de la mañana.', 'at 9 a.m.'], ["The movie starts at 8 p.m.", 'La película empieza a las 8 de la noche.', 'at 8 p.m.']], ["La película es a las nueve de la noche: at nine ____.", 'p.m.', 'a.m. / noon', "De la tarde o de la noche es p.m.; a.m. va de medianoche a mediodía."], { visual: pairs('a.m. (hasta mediodía)', 'p.m. (después)', [['6 a.m.: me levanto', '6 p.m.: cena'], ['9 a.m.: trabajo', '9 p.m.: una película'], ['11 a.m.: antes de comer', '11 p.m.: a dormir']], 'noon = las 12 del día, midnight = las 12 de la noche.') })
		],
		remember: ["Siempre It's + hora: It's seven.", "half past, a quarter after / to, ten after / to.", "a.m. = mañana, p.m. = tarde y noche; at + hora."],
		vocab: `a clock = reloj
a watch = reloj de pulsera
a minute = minuto
an hour = hora (período)
noon = mediodía
midnight = medianoche
half = media, mitad
a quarter = cuarto
early = temprano
late = tarde (hora)
o'clock = en punto
a.m. = de la mañana
p.m. = de la tarde, de la noche`,
		table: { columns: ['Hora', 'En inglés'], rows: [['7:00', "It's seven o'clock."], ['7:15', "It's a quarter after seven."], ['7:30', "It's half past seven."], ['7:45', "It's a quarter to eight."], ['7:10', "It's ten after seven."]] },
		context: ["What time is it? — It's ten to nine. I'm late! The train leaves at nine.", "¿Qué hora es? — Son las nueve menos diez. ¡Llego tarde! El tren sale a las nueve."],
		mistakes: [["Are seven o'clock.", "It's seven o'clock.", "La frase necesita It's; no hay un «son»."], ["It's seven and half.", "It's half past seven.", "«Y media» se dice half past, no «and half»."], ["The bank opens in nine.", "The bank opens at nine.", "La hora exacta lleva at, no in."]],
		s: `____ one o'clock. (1:00) | It's / It is | They're, There's, Are | Es la una. | La hora se dice con It's, también con «la una»: It's one o'clock.
It's ____ o'clock. (4:00) | four | for, fourth, forty | Son las cuatro. | Con o'clock va el número normal: four. Ojo: for suena igual, pero es otra palabra.
It's half ____ six. (6:30) | past | to, at, of | Son las seis y media. | «Y media» se dice half past seguido de la hora.
It's a quarter ____ six. (6:15) | after / past | to, at, in | Son las seis y cuarto. | Un cuarto después de las seis: a quarter after (o past) six.
It's a quarter ____ nine. (8:45) | to | after, at, on | Son las nueve menos cuarto. | Antes de la hora siguiente se usa to: a quarter to nine.
It's ten ____ twelve. (11:50) | to | after, at, in | Son las doce menos diez. | 11:50 son las doce menos diez: ten to twelve.
It's ten ____ two. (2:10) | after / past | to, at, on | Son las dos y diez. | Poco después de la hora: ten after (o past) two.
It's five ____ seven. (7:05) | after / past | to, at, in | Son las siete y cinco. | Cinco minutos después de las siete: five after seven.
What ____ is it? | time | hour, clock, o'clock | ¿Qué hora es? | Para preguntar la hora se dice What time is it?, no «what hour».
What time does the bank open? — It opens ____ nine. | at | in, on, to | ¿A qué hora abre el banco? — Abre a las nueve. | Una hora exacta lleva at: at nine.
The train leaves ____ 7:15 a.m. | at | in, on, to | El tren sale a las 7:15 de la mañana. | Con una hora exacta se usa at.
I get up at 6:00 ____. (de la mañana) | a.m. / am | p.m., noon, midnight | Me levanto a las 6:00 de la mañana. | De la mañana es a.m.
The movie starts at 8:00 ____. (de la noche) | p.m. / pm | a.m., noon, midnight | La película empieza a las 8:00 de la noche. | De la tarde o la noche es p.m.
At 12:00 in the middle of the day, it's ____. | noon | midnight, morning, early | A las 12:00 del día es mediodía. | La hora del mediodía se llama noon.
At 12:00 at night, it's ____. | midnight | noon, morning, afternoon | A las 12:00 de la noche es medianoche. | La hora de medianoche se llama midnight.
Excuse me, what time ____ it? | is | are, does, do | Perdone, ¿qué hora es? | La pregunta lleva is: What time is it?
The store ____ at 9:00 a.m. | opens | open, opening, to open | La tienda abre a las 9:00 de la mañana. | El sujeto The store es singular: la forma lleva -s, opens.
We eat dinner ____ six thirty. | at | in, on, to | Cenamos a las seis y media. | Con una hora exacta se usa at.
It's 3:30 p.m. It's three thirty in the ____. | afternoon | morning, night, midnight | Son las 3:30 de la tarde. | A las 3:30 p.m. es la tarde: in the afternoon.
Shops open at 10 a.m. It's 9:50. It's ten ____ ten. | to | after, at, in | Son las diez menos diez. | Falta tiempo para las diez: ten to ten.`
	}),

	fill('en_a1_2_dates', "Días, meses, fechas", {
		match: `Monday
Tuesday
Wednesday
Thursday
Friday
Saturday
Sunday
the weekend
tomorrow`,
		covers: ['en12.dates'],
		hook: "En inglés, «monday» con minúscula es una falta de ortografía: días y meses siempre van con mayúscula.",
		intro: "Los siete días y los doce meses se escriben siempre con mayúscula: Monday, March. La fecha en Estados Unidos va con el mes primero: March 5th es «el 5 de marzo». Y ojo con las cifras: 3/5 significa 5 de marzo en EE. UU., no 3 de mayo. Para el día del mes se usan números ordinales: first, second, third, fourth… y se escriben 1st, 2nd, 3rd, 4th. Con los días va on (on Monday) y con los meses va in (in July). Para preguntar: What day is it today? What's the date today?",
		tips: [
			rule("Mayúsculas", "Días y meses llevan siempre mayúscula en inglés, y también los países y los idiomas. En español van con minúscula, y ahí está la trampa. La semana empieza en Sunday en los calendarios de EE. UU.", [["Monday, Tuesday, Wednesday", 'lunes, martes, miércoles', 'Monday'], ["I like July and August.", 'Me gustan julio y agosto.', 'July']], ["¿Cuál está bien escrito?", "My birthday is in May.", "My birthday is in may. / my birthday is in May.", "Los meses empiezan con mayúscula, y la frase también."], { visual: pairs('español (minúscula)', 'inglés (mayúscula)', [['lunes', 'Monday'], ['marzo', 'March'], ['inglés', 'English']], 'Lo que en español va con minúscula, en inglés va con mayúscula.') }),
			rule("La fecha: primero el mes", "Primero el mes y después el día, con ordinal: March 5th, que se lee March fifth. Los ordinales terminan en -th, salvo first, second, third. Para la fecha con cifras: 3/5 = March 5 en EE. UU.", [["My birthday is March 5th.", 'Mi cumpleaños es el 5 de marzo.', 'March 5th'], ["Today is July 4th.", 'Hoy es el 4 de julio.', 'July 4th']], ["El 5 de marzo se dice March ____.", 'fifth', 'five / fiveth', "Es un ordinal: fifth (5th)."], { trap: "En EE. UU. 3/5 es el 5 de marzo, no el 3 de mayo: el mes va primero, también en las cifras.", visual: pairs('español', 'inglés (EE. UU.)', [['el 1 de enero', 'January 1st (first)'], ['el 2 de junio', 'June 2nd (second)'], ['el 3 de agosto', 'August 3rd (third)'], ['el 14 de febrero', 'February 14th (fourteenth)'], ['el 25 de diciembre', 'December 25th (twenty-fifth)']]) }),
			rule("on Monday, in July", "Con los días y las fechas va on: on Monday, on March 5th. Con los meses va in: in July. Una costumbre semanal va en plural: on Mondays (todos los lunes). En español basta con «el lunes»; en inglés no puedes quitar on.", [["I work on Mondays.", 'Trabajo los lunes.', 'on Mondays'], ["My class starts in September.", 'Mi clase empieza en septiembre.', 'in September']], ["Tengo clase ____ Tuesday.", 'on', 'in / at', "Con un día de la semana va on."]),
			rule("What day is it?", "Para el día: What day is it today? — It's Monday. Para la fecha: What's the date today? — It's March 5th. Observa que se usa It's, como con la hora. Tomorrow = mañana (el día siguiente); the weekend = el fin de semana.", [["What day is it today?", '¿Qué día es hoy?', 'What day'], ["It's Monday.", 'Es lunes.', "It's Monday"]], ["¿Qué fecha es hoy? — What's the ____ today?", 'date', 'day / hour', "La fecha, con el día del mes, es the date."])
		],
		remember: ["Monday, March: siempre con mayúscula.", "March 5th: el mes va primero. 3/5 = 5 de marzo.", "on Monday, on March 5th; in July."],
		vocab: `Monday = lunes
Tuesday = martes
Wednesday = miércoles
Thursday = jueves
Friday = viernes
Saturday = sábado
Sunday = domingo
a week = semana
a month = mes
the weekend = fin de semana
a birthday = cumpleaños
the date = la fecha
January = enero
February = febrero
March = marzo
April = abril
May = mayo
June = junio
July = julio
August = agosto
September = septiembre
October = octubre
November = noviembre
December = diciembre
tomorrow = mañana (día siguiente)`,
		table: { columns: ['En español', 'En inglés'], rows: [['el lunes', 'on Monday'], ['los lunes', 'on Mondays'], ['en mayo', 'in May'], ['el 5 de mayo', 'on May 5th'], ['¿Qué día es hoy?', 'What day is it today?']] },
		context: ["I have class on Tuesdays and Thursdays. My birthday is on May 3rd. In July we go to the beach.", "Tengo clase los martes y los jueves. Mi cumpleaños es el 3 de mayo. En julio vamos a la playa."],
		mistakes: [["My birthday is the 5 of March.", "My birthday is March 5th.", "En inglés primero va el mes: March 5th."], ["I work in Monday.", "I work on Monday.", "Con los días de la semana va on, no in."], ["tuesday is my day.", "Tuesday is my day.", "Los días llevan siempre mayúscula."]],
		s: `Today is Sunday, so tomorrow is ____. | Monday | Saturday, Friday, Sunday | Hoy es domingo, así que mañana es lunes. | Después de Sunday viene Monday.
After Thursday comes ____. | Friday | Wednesday, Tuesday, Sunday | Después del jueves viene el viernes. | El día siguiente a Thursday es Friday.
The weekend is Saturday and ____. | Sunday | Friday, Monday, Thursday | El fin de semana es sábado y domingo. | Los dos días del fin de semana son Saturday y Sunday.
Thursday comes after ____. | Wednesday | Friday, Tuesday, Saturday | El jueves viene después del miércoles. | El día anterior a Thursday es Wednesday.
My class is ____ Tuesday. | on | in, at, to | Mi clase es el martes. | Con los días de la semana se usa on.
I work ____ Mondays and Wednesdays. | on | in, at, by | Trabajo los lunes y los miércoles. | Una costumbre semanal: on + día en plural.
Her birthday is ____ July. | in | on, at, to | Su cumpleaños es en julio. | Con los meses va in.
School starts ____ September. | in | on, at, to | La escuela empieza en septiembre. | Con los meses va in.
Christmas is in ____. | December | November, January, October | La Navidad es en diciembre. | Navidad cae el 25 de December.
After July comes ____. | August | June, September, May | Después de julio viene agosto. | El mes siguiente a July es August.
The first month of the year is ____. | January | December, February, March | El primer mes del año es enero. | January es el mes uno.
The last month of the year is ____. | December | November, January, September | El último mes del año es diciembre. | December es el mes doce.
A year has twelve ____. | months | days, weeks, hours | Un año tiene doce meses. | De January a December hay doce months.
Independence Day is on July ____. (4) | fourth / 4th | four, forth, fourteenth | El Día de la Independencia es el 4 de julio. | La fecha es un ordinal: fourth (4th). Ojo: no se escribe forth.
My birthday is March ____. (5) | fifth / 5th | five, fiveth, fifteenth | Mi cumpleaños es el 5 de marzo. | Para decir la fecha se usa un ordinal: fifth (5th).
Valentine's Day is on February ____. (14) | fourteenth / 14th | fourth, forty, fourteen | El Día de San Valentín es el 14 de febrero. | El ordinal de 14 es fourteenth (14th).
In the US, 3/9 means ____ 9. | March | September, third, ninth | En EE. UU., 3/9 es el 9 de marzo. | El mes va primero: 3 es March, y 9 es el día.
What ____ is it today? — It's Friday. | day | date, hour, time | ¿Qué día es hoy? — Es viernes. | Para el día de la semana: What day is it today?
What's the ____ today? — It's October 12th. | date | day, hour, week | ¿Cuál es la fecha de hoy? — Es el 12 de octubre. | Para la fecha con el día del mes: What's the date today?`
	}),

	fill('en_a1_2_prepositions', "Preposiciones de tiempo: at, on, in", {
		covers: ['en12.prepositions'],
		hook: "Por la mañana, a las ocho, el lunes, en marzo: cuatro frases españolas con tres palabras inglesas: at, on, in.",
		intro: "En español puedes decir «a las ocho», «el lunes», «en julio» y «por la noche», con palabras distintas. En inglés hay tres: at para un punto exacto (at 8:00, at night, at noon), on para los días y fechas (on Monday, on July 4th) e in para los períodos más largos (in July, in 2026, in the morning). Hay unos casos fijos que debes aprender de memoria: at night, on the weekend, in the morning. Y sin preposición: tomorrow, today, next week, this morning, every day.",
		tips: [
			rule("at: un punto exacto", "At va con la hora (at 7:30), con noon, midnight y con la palabra night. También con at the weekend en inglés británico, pero en EE. UU. se dice on the weekend.", [["I wake up at 6:30.", 'Me despierto a las 6:30.', 'at 6:30'], ["We sleep at night.", 'Dormimos por la noche.', 'at night']], ["Duermo ____ night.", 'at', 'in / on', "Night es la excepción: at night."], { visual: { kind: 'scale', low: 'un punto', high: 'un período largo', points: [{ at: 8, de: 'at 6:30', en: 'a las 6:30' }, { at: 35, de: 'on Monday', en: 'el lunes' }, { at: 62, de: 'in July', en: 'en julio' }, { at: 92, de: 'in 2026', en: 'en 2026' }] } }),
			rule("on: los días", "On va con los días de la semana, con las fechas y con partes de un día concreto: on Monday, on July 4th, on Friday morning, on Saturday night. Si es toda la semana: on Mondays. Y «el fin de semana» en EE. UU. es on the weekend.", [["I work on Mondays.", 'Trabajo los lunes.', 'on Mondays'], ["The party is on Saturday night.", 'La fiesta es el sábado por la noche.', 'on Saturday night']], ["La fiesta es ____ Friday.", 'on', 'at / in', "Con los días va on."], { trap: "En español no se dice nada: «el lunes». En inglés debes poner on delante." }),
			rule("in: meses, años, partes del día", "In va con los meses, años y estaciones (in July, in 2026, in winter) y con las partes del día: in the morning, in the afternoon, in the evening. Excepción: at night, no «in the night».", [["I have class in the morning.", 'Tengo clase por la mañana.', 'in the morning'], ["We travel in July.", 'Viajamos en julio.', 'in July']], ["Estudio ____ the evening.", 'in', 'at / on', "Las partes del día (menos night) llevan in."], { visual: pairs('at', 'in', [['at 8:00', 'in the morning'], ['at noon', 'in the afternoon'], ['at night', 'in the evening']], 'La noche, como at night, va con at.') }),
			rule("Sin preposición", "Delante de tomorrow, today, yesterday, this, next, last y every no se pone preposición: tomorrow morning, next week, this weekend, every day. En español pondrías «por»: «mañana por la mañana». Además, from … to = de … a: from nine to five.", [["I work from nine to five.", 'Trabajo de nueve a cinco.', 'from nine to five'], ["See you next week.", 'Hasta la semana que viene.', 'next week']], ["Voy a París ____ year. (el año que viene)", 'next', 'in next / at next', "Con next no hay preposición: next year."])
		],
		remember: ["at: la hora, noon, midnight, night.", "on: días y fechas. in: meses, años, partes del día.", "Sin preposición: tomorrow, next week, every day, this weekend."],
		vocab: `the morning = la mañana
the afternoon = la tarde
the evening = el atardecer, la tarde-noche
the night = la noche
the weekend = el fin de semana
a season = estación del año
spring = primavera
summer = verano
fall = otoño
winter = invierno
a year = año
every day = todos los días
next week = la semana que viene
this weekend = este fin de semana`,
		table: { columns: ['Preposición', 'Se usa con', 'Ejemplo'], rows: [['at', 'hora, noon, night', 'at 7:00, at night'], ['on', 'días y fechas', 'on Monday, on July 4th'], ['in', 'meses, años, partes del día', 'in July, in 2026, in the morning'], ['(nada)', 'tomorrow, next, this, every', 'next week, every day']] },
		context: ["I work from nine to five, Monday to Friday. In the morning I have meetings. On Saturdays we go out, and on Sunday I sleep. In summer I travel.", "Trabajo de nueve a cinco, de lunes a viernes. Por la mañana tengo reuniones. Los sábados salimos, y el domingo duermo. En verano viajo."],
		mistakes: [["I wake up in 7:00.", "I wake up at 7:00.", "Con una hora exacta se usa at."], ["I work in the night.", "I work at night.", "Night es una excepción: at night."], ["See you in next week.", "See you next week.", "Con next no se pone preposición."]],
		s: `I wake up ____ 6:30. | at | in, on, by | Me despierto a las 6:30. | Con una hora exacta se usa at.
We have dinner ____ 7:00. | at | in, on, of | Cenamos a las 7:00. | Con una hora exacta se usa at.
The bank opens ____ nine. | at | in, on, from | El banco abre a las nueve. | Con una hora exacta se usa at.
I sleep ____ night. | at | in, on, by | Duermo por la noche. | Night es una excepción: at night.
My class is ____ Monday. | on | in, at, by | Mi clase es el lunes. | Con los días de la semana se usa on.
We go to the park ____ Sundays. | on | in, at, by | Vamos al parque los domingos. | Una costumbre semanal: on + día en plural.
My birthday is ____ April 12th. | on | in, at, by | Mi cumpleaños es el 12 de abril. | Con una fecha concreta se usa on.
She works ____ Friday night. | on | in, at, by | Trabaja el viernes por la noche. | Un día + parte del día va con on: on Friday night.
My sister's birthday is ____ October. | in | on, at, by | El cumpleaños de mi hermana es en octubre. | Con los meses se usa in.
It's cold ____ winter. | in | on, at, by | Hace frío en invierno. | Con las estaciones se usa in.
We travel to Mexico ____ August. | in | on, at, by | Viajamos a México en agosto. | Con los meses se usa in.
We go to Spain ____ 2027. | in | on, at, by | Vamos a España en 2027. | Con los años se usa in.
I drink coffee ____ the morning. | in | on, at, by | Tomo café por la mañana. | Con la mañana se usa in: in the morning.
We walk ____ the afternoon. | in | on, at, by | Paseamos por la tarde. | Con la tarde se usa in: in the afternoon.
I study ____ the evening. | in | on, at, by | Estudio por la tarde-noche. | Con the evening se usa in.
See you ____ week. (la semana que viene) | next | in next, at next, on next | Hasta la semana que viene. | Con next no se pone preposición: next week.
We meet ____ Friday at noon. | on | in, at, by | Quedamos el viernes al mediodía. | Con un día de la semana se usa on.
I work ____ nine to five. | from | at, in, on | Trabajo de nueve a cinco. | «De… a…» se dice from … to …
We're closed ____ the weekend. (EE. UU.) | on | in, at, by | Cerramos el fin de semana. | En EE. UU. se dice on the weekend.
The store is open ____ noon. | at | in, on, by | La tienda está abierta al mediodía. | Noon es un punto exacto: at noon.`
	}),

	listen('en_a1_2_listen_appointment', 'A parrot at the vet', {
		covers: ['en12.time', 'en12.dates', 'en12.prepositions'],
		hook: "Carlos llama a la clínica porque su loro no habla. Al final, el loro dice más que él.",
		intro: "Carlos llama a una clínica veterinaria para pedir una cita para su loro Lola. Es una de las llamadas más útiles que puedes aprender: oyes días (Tuesday, Wednesday), horas (three thirty p.m.), horarios (from eight to five) y un apellido deletreado. La conversación es inventada, pero funciona como en cualquier clínica de Estados Unidos. Escúchala una vez para entender el problema y otra para apuntar cada día y cada hora.",
		tips: [
			rule("Pedir una cita", "Por teléfono dices lo que necesitas: I need an appointment (necesito una cita). Ellos ofrecen un hueco: We have an opening on Wednesday. Ojo: «cita» médica es appointment; a date es una fecha o una cita romántica.", [["I need an appointment.", 'Necesito una cita.', 'appointment'], ["We have an opening on Wednesday.", 'Tenemos un hueco el miércoles.', 'an opening']], ["Necesito una cita con el médico: I need an ____.", 'appointment', 'date / meeting', "Una cita médica es an appointment."], { visual: { kind: 'moves', moves: [{ label: 'Ask', de: ['I need an appointment, please.'] }, { label: 'Day and time', de: ['Is Tuesday morning possible?'] }, { label: 'They offer', de: ['We have an opening on Wednesday at 3:30 p.m.'] }, { label: 'Accept', de: ['Wednesday at 3:30 is perfect.'] }] } }),
			rule("Horarios: from … to", "Los horarios se dicen con from … to: from eight to five, Monday to Friday. Open = abierto, closed = cerrado. Until = hasta: open until five. En español dices «de lunes a viernes»; en inglés, Monday to Friday, sin from si quieres.", [["We're open from eight to five.", 'Estamos abiertos de ocho a cinco.', 'from eight to five'], ["We're closed on Sunday.", 'Cerramos el domingo.', 'closed on Sunday']], ["«Cerrado el domingo»: We're ____ on Sunday.", 'closed', 'open / full', "Closed es cerrado; open es abierto."]),
			rule("Deletrea tu nombre", "Al teléfono te piden deletrear el apellido: What's your last name? — Ruiz. R-U-I-Z. Last name = apellido, first name = nombre. Las letras del alfabeto inglés son distintas del español: R se dice «ar», U «iu», I «ai», Z «zi».", [["What's your last name?", '¿Cuál es su apellido?', 'last name'], ["Ruiz. R-U-I-Z.", 'Ruiz. R-U-I-Z.', 'R-U-I-Z']], ["Tu apellido es tu ____ name.", 'last', 'first / long', "El apellido es the last name; el nombre, the first name."])
		],
		remember: ["I need an appointment; an opening = un hueco.", "from eight to five; open / closed.", "last name = apellido: deletréalo letra por letra."],
		exam: EXAM_LISTEN,
		vocab: `an appointment = cita (médica)
an opening = hueco libre
a parrot = loro
a bird = pájaro
a cold = un resfriado
hours = horario
open = abierto
closed = cerrado
full = lleno, completo
a last name = apellido
a first name = nombre
to arrive = llegar
smart = listo, inteligente`,
		speakers: { Receptionist: 'female', Carlos: 'male' },
		passageTitle: 'A parrot at the vet',
		text: `Receptionist: Good morning, Maple Street Animal Clinic.
Carlos: Good morning. I need an appointment for my parrot, please.
Receptionist: A parrot! What's her name?
Carlos: Her name is Lola. She is nine years old, and today she doesn't talk. She usually talks all day.
Receptionist: Does she have a cold?
Carlos: Maybe. Every morning at seven a.m. she says "Good morning, Carlos!" But today, nothing.
Receptionist: Does she eat normally?
Carlos: Yes, she eats a lot of fruit. She loves apples, and she always wants more.
Receptionist: OK. Our hours are Monday to Friday, from eight to five. On Saturday we are open from nine to noon. We're closed on Sunday.
Carlos: Is Tuesday morning possible? I work until noon on Wednesday.
Receptionist: Tuesday is full. We have an opening on Wednesday at three thirty p.m.
Carlos: Wednesday at three thirty is perfect.
Receptionist: What's your last name?
Carlos: Ruiz. R-U-I-Z.
Receptionist: Thank you, Mr. Ruiz. The doctor is Dr. Kim. Please arrive at three fifteen.
Carlos: OK, three fifteen. Oh, wait! Listen! Lola says "Wednesday, three thirty!"
Receptionist: What a smart bird! See you on Wednesday.`,
		tr: `Recepcionista: Buenos días, Clínica Veterinaria Maple Street.
Carlos: Buenos días. Necesito una cita para mi loro, por favor.
Recepcionista: ¡Un loro! ¿Cómo se llama?
Carlos: Se llama Lola. Tiene nueve años y hoy no habla. Normalmente habla todo el día.
Recepcionista: ¿Tiene un resfriado?
Carlos: Quizá. Cada mañana a las siete dice «¡Buenos días, Carlos!». Pero hoy, nada.
Recepcionista: ¿Come con normalidad?
Carlos: Sí, come mucha fruta. Le encantan las manzanas y siempre quiere más.
Recepcionista: Bien. Nuestro horario es de lunes a viernes, de ocho a cinco. El sábado estamos abiertos de nueve a mediodía. Cerramos el domingo.
Carlos: ¿Es posible el martes por la mañana? El miércoles trabajo hasta el mediodía.
Recepcionista: El martes está completo. Tenemos un hueco el miércoles a las tres y media de la tarde.
Carlos: El miércoles a las tres y media es perfecto.
Recepcionista: ¿Cuál es su apellido?
Carlos: Ruiz. R-U-I-Z.
Recepcionista: Gracias, señor Ruiz. El doctor es el doctor Kim. Por favor, llegue a las tres y cuarto.
Carlos: Bien, a las tres y cuarto. ¡Ah, espere! ¡Escuche! Lola dice «¡miércoles, tres y media!».
Recepcionista: ¡Qué pájaro tan listo! Hasta el miércoles.`,
		q: `What does Carlos need? | a haircut | *an appointment for his parrot | a new bird || Dice «I need an appointment for my parrot». || ¿Qué necesita Carlos?
What is the parrot's name? | Lila | Lucy | *Lola || «Her name is Lola.» || ¿Cómo se llama el loro?
How old is Lola? | six | *nine | nineteen || «She is nine years old.» || ¿Cuántos años tiene Lola?
What is different today? | Lola is hungry | Lola sleeps all day | *Lola doesn't talk || «Today she doesn't talk. She usually talks all day.» || ¿Qué es distinto hoy?
What does Lola say every morning at seven a.m.? | Good night | *Good morning, Carlos! | Hello, doctor! || «Every morning at seven a.m. she says "Good morning, Carlos!"» || ¿Qué dice Lola cada mañana a las siete?
What are the clinic's hours from Monday to Friday? | from seven to six | from nine to noon | *from eight to five || «Monday to Friday, from eight to five.» || ¿Cuál es el horario de lunes a viernes?
When is the clinic open on Saturday? | all day | from eight to five | *from nine to noon || «On Saturday we are open from nine to noon.» || ¿Cuándo está abierta la clínica el sábado?
Which day is the clinic closed? | Saturday | Friday | *Sunday || «We're closed on Sunday.» || ¿Qué día está cerrada la clínica?
Why can't Carlos come on Tuesday? | He works all day | *Tuesday is full | The clinic is closed || «Tuesday is full.» || ¿Por qué no puede ir Carlos el martes?
What day is the appointment? | Monday | *Wednesday | Thursday || «An opening on Wednesday.» || ¿Qué día es la cita?
What time is the appointment? | 3:15 p.m. | 5:30 p.m. | *3:30 p.m. || «Wednesday at three thirty p.m.» || ¿A qué hora es la cita?
What is Carlos's last name? | Kim | Maple | *Ruiz || «Ruiz. R-U-I-Z.» || ¿Cuál es el apellido de Carlos?
Who is the doctor? | Dr. Ruiz | *Dr. Kim | Dr. Lola || «The doctor is Dr. Kim.» || ¿Quién es el médico?
What time must Carlos arrive? | at 3:30 | at 3:45 | *at 3:15 || «Please arrive at three fifteen.» || ¿A qué hora debe llegar Carlos?
What is the surprise at the end? | Lola is sick | *Lola talks | Lola goes home || «Lola says "Wednesday, three thirty!"» || ¿Cuál es la sorpresa del final?`
	}),

	fill('en_a1_2_routine', "La rutina diaria y los adverbios de frecuencia", {
		match: `always
usually
often
sometimes
never
to get up
to have breakfast
to have dinner
to go to bed`,
		covers: ['en12.frequency'],
		hook: "En español «siempre» va donde quieras. En inglés always tiene su sitio: antes del verbo, pero después de to be.",
		intro: "Para decir cada cuánto haces algo usas los adverbios de frecuencia: always (siempre), usually (normalmente), often (a menudo), sometimes (a veces) y never (nunca). Van antes del verbo principal (I always drink coffee) y después del verbo to be (She is always late). Con never no usas don't, porque never ya es negativo. Y para la rutina aprende los verbos: get up, take a shower, have breakfast (sin the ni a), go to work, go to bed.",
		tips: [
			rule("How often?", "De siempre a nunca: always, usually, often, sometimes, never. Para preguntar: How often do you …? Puedes añadir every day, once a week, twice a month al final de la frase.", [["I always drink coffee.", 'Siempre tomo café.', 'always'], ["How often do you go to the gym?", '¿Con qué frecuencia vas al gimnasio?', 'How often']], ["Nunca = ____.", 'never', 'always / often', "Never es nunca; always es siempre."], { visual: { kind: 'scale', low: '0 %', high: '100 %', points: [{ at: 4, de: 'never', en: 'nunca' }, { at: 30, de: 'sometimes', en: 'a veces' }, { at: 55, de: 'often', en: 'a menudo' }, { at: 80, de: 'usually', en: 'normalmente' }, { at: 96, de: 'always', en: 'siempre' }] } }),
			rule("Antes del verbo, después de to be", "Con un verbo normal, el adverbio va antes: I usually walk. Con to be, va después: She is usually late. En español puedes decir «siempre llego tarde» o «llego siempre tarde»; en inglés solo hay un lugar.", [["I usually walk to work.", 'Normalmente voy al trabajo andando.', 'usually walk'], ["She is always happy.", 'Ella siempre está contenta.', 'is always']], ["Ella ____ cansada. (siempre)", 'is always', 'always is / always are', "Con to be, el adverbio va detrás: is always."], { visual: pairs('verbo normal: antes', 'verbo to be: después', [['I always eat lunch.', 'I am always hungry.'], ['He never cooks.', 'He is never late.'], ['We often walk.', 'We are often tired.']]) }),
			rule("never ya es negativo", "Never ya significa «no … nunca». No se añade don't: I never eat meat. En español sí puedes decir «no como nunca carne» (doble negación), pero en inglés no: «I don't never eat» es un error.", [["I never eat meat.", 'Nunca como carne.', 'never eat'], ["She never gets up early.", 'Ella nunca se levanta temprano.', 'never gets']], ["Nunca bebo café: I ____ drink coffee.", 'never', "don't never / not never", "Never ya es negativo: no se añade don't."], { trap: "En español «no … nunca» lleva dos negaciones; en inglés solo una: I never drink, no «I don't never drink»." }),
			rule("Los verbos de la rutina", "Se dice get up, take a shower, brush my teeth, have breakfast / lunch / dinner (sin a ni the), go to work, go to bed. Take a shower es americano (en inglés británico: have a shower). Con he, she, it: gets, takes, has, goes.", [["I get up at 6:30.", 'Me levanto a las 6:30.', 'get up'], ["He has breakfast at eight.", 'Él desayuna a las ocho.', 'has breakfast']], ["Desayuno a las ocho: I ____ breakfast at eight.", 'have', 'make / take', "Desayunar es have breakfast, sin artículo."], { visual: { kind: 'moves', moves: [{ label: 'morning', de: ['I get up at 6:30.', 'I take a shower.', 'I have breakfast.'] }, { label: 'day', de: ['I go to work.', 'I have lunch at noon.'] }, { label: 'evening', de: ['I have dinner.', 'I brush my teeth.', 'I go to bed at 10:30.'] }] } })
		],
		remember: ["always, usually, often, sometimes, never.", "Antes del verbo; después de to be.", "never ya es negativo; have breakfast, sin artículo."],
		vocab: `to get up = levantarse
to take a shower = ducharse
to brush = cepillarse
to have breakfast = desayunar
to have lunch = almorzar
to have dinner = cenar
to go to work = ir al trabajo
to go to bed = irse a la cama
to wake up = despertarse
always = siempre
usually = normalmente
often = a menudo
sometimes = a veces
never = nunca
every day = todos los días
a week = semana`,
		table: { columns: ['Adverbio', 'Significa', 'Ejemplo'], rows: [['always', 'siempre', 'I always drink water.'], ['usually', 'normalmente', 'I usually walk.'], ['often', 'a menudo', 'We often eat out.'], ['sometimes', 'a veces', 'I sometimes cook.'], ['never', 'nunca', 'He never cooks.']] },
		context: ["I usually get up at six thirty. I always have coffee, but I never have breakfast at home. I sometimes walk to work. On Sundays I am never up before nine.", "Normalmente me levanto a las seis y media. Siempre tomo café, pero nunca desayuno en casa. A veces voy al trabajo andando. Los domingos nunca estoy levantado antes de las nueve."],
		mistakes: [["I go always to work by bus.", "I always go to work by bus.", "El adverbio de frecuencia va antes del verbo principal."], ["She always is late.", "She is always late.", "Con to be, el adverbio va después."], ["I don't never eat fish.", "I never eat fish.", "Never ya es negativo: no se añade don't."]],
		s: `I ____ drink coffee in the morning. (7 days a week) | always | never, sometimes, often | Siempre tomo café por la mañana. (siete días a la semana) | Siete días de siete: always.
My brother ____ eats breakfast. (0 days a week) | never | always, usually, often | Mi hermano nunca desayuna. (cero días) | Cero días: never.
We ____ go to the movies on Saturday. (once or twice a month) | sometimes | always, never, usually | A veces vamos al cine el sábado. | Una o dos veces al mes: sometimes.
I ____ get up at six. (six days out of seven) | usually | never, always, sometimes | Normalmente me levanto a las seis. | Seis de siete días: usually.
She ____ late for work. (always · to be) | is always | always is, are always, always are | Ella siempre llega tarde al trabajo. | Con to be (is), el adverbio va después: is always.
They ____ at home on Sunday. (usually · to be) | are usually | usually are, is usually, usually is | Normalmente están en casa los domingos. | Con they se usa are, y el adverbio va después: are usually.
I ____ eat meat. (nunca) | never | don't never, not never, doesn't never | Nunca como carne. | Never ya es negativo: no se añade don't.
How ____ do you go to the gym? | often | much, long, many | ¿Con qué frecuencia vas al gimnasio? | Para preguntar la frecuencia: How often?
I ____ at 7:30 every day. (get up) | get up | gets up, getting up, am get up | Me levanto a las 7:30 todos los días. | Con I, el verbo no lleva -s: get up.
He ____ breakfast at eight. (have) | has | have, haves, is have | Él desayuna a las ocho. | Con he, have se convierte en has.
She ____ her teeth twice a day. (brush) | brushes | brush, brushs, brushing | Ella se cepilla los dientes dos veces al día. | Con she hay -es tras -sh: brushes.
My sister ____ to work by train. (go) | goes | go, gos, going | Mi hermana va al trabajo en tren. | Con she, go se convierte en goes.
I take ____ shower in the morning. | a | an, some, many | Me ducho por la mañana. | Take a shower: lleva el artículo a.
I go to bed ____ ten thirty. | at | in, on, by | Me acuesto a las diez y media. | Con una hora exacta se usa at.
What time do you ____ up? | get | gets, getting, to get | ¿A qué hora te levantas? | Tras do, el verbo va sin -s: get.
My dad ____ up late on Sunday. (sometimes · get) | sometimes gets | gets sometimes, sometimes get, get sometimes | Mi padre a veces se levanta tarde el domingo. | Antes del verbo, y con -s para he: sometimes gets.
He is ____ on time. (0 % of the days) | never | always, usually, often | Él nunca llega a tiempo. | Cero por ciento: never.
We ____ lunch at noon. (have) | have | has, having, are have | Almorzamos al mediodía. | Con we: have, sin artículo ni -s.
I ____ walk to school. (twice a month) | sometimes | never, always, usually | A veces voy a la escuela andando. | A veces: sometimes.
Tom and Lisa ____ on time. (always · to be) | are always | always are, is always, always is | Tom y Lisa siempre llegan a tiempo. | Con Tom and Lisa se usa are, y el adverbio va después: are always.`
	}),


	read('en_a1_2_read_mule_mail', 'The mail goes by mule', {
		covers: ['en12.time', 'en12.frequency', 'en12.prepositions'],
		hook: "En un pueblo del fondo del Gran Cañón no hay carros ni carreteras. El correo llega a lomos de mula.",
		intro: "Supai es un pueblo en el fondo del Gran Cañón, en Arizona, y no tiene carretera: es el único lugar de Estados Unidos donde el correo se lleva en mula. Ray, el protagonista, es inventado, pero su camino, sus ocho millas y su trabajo son reales. Lee el texto una vez para seguir el día de Ray y una segunda vez para apuntar las horas y las palabras de frecuencia: always, usually, often, never.",
		tips: [
			rule("Sigue el reloj", "En un texto sobre un día, las horas ordenan la historia. Apunta cada hora: four thirty, six o'clock, ten o'clock. Con la hora van las preposiciones: at four thirty, from … to, in the afternoon.", [["Ray gets up at four thirty.", 'Ray se levanta a las cuatro y media.', 'at four thirty'], ["He arrives at about ten o'clock.", 'Llega hacia las diez.', 'at about']], ["¿Qué quiere decir «at about ten»?", 'hacia las diez', 'a las diez en punto / a los diez minutos', "About = aproximadamente: hacia las diez."], { visual: { kind: 'moves', moves: [{ label: '4:30 a.m.', de: ['Ray gets up.'] }, { label: '6:00 a.m.', de: ['He leaves with the mules.'] }, { label: '10:00 a.m.', de: ['He arrives in Supai.'] }, { label: 'afternoon', de: ['He rests in the village.'] }] } }),
			rule("Palabras que puedes adivinar", "Mail es el correo en papel; el correo electrónico es email. A package es un paquete. A trail es un sendero. To carry es llevar o cargar (un peso). Y mule es mula. Muchas palabras se parecen al español: canyon, village.", [["The mules carry the mail.", 'Las mulas llevan el correo.', 'carry'], ["The trail is hot.", 'El sendero está caluroso.', 'trail']], ["El mail del texto es…", 'el correo', 'un email / una cita', "Mail aquí es el correo postal; email es el correo electrónico."]),
			rule("always, usually, never", "El texto está lleno de adverbios de frecuencia. Mira dónde van: Ray always takes water; Ray never shouts; Biscuit often stops. Antes del verbo, y tras is. Te dicen cómo es la rutina de Ray.", [["Ray never shouts.", 'Ray nunca grita.', 'never shouts'], ["Biscuit often stops.", 'Biscuit se para a menudo.', 'often stops']], ["Ray ____ shouts. (nunca)", 'never', 'always / often', "Never es nunca."], { kind: 'mnemonic' })
		],
		remember: ["Apunta las horas en orden.", "mail = correo; a package = paquete.", "always, usually, often, never: frecuencia."],
		exam: EXAM_READ,
		vocab: `a mule = mula
the mail = el correo
a package = paquete
a trail = sendero
a village = pueblo pequeño
a canyon = cañón
a road = carretera
to carry = llevar, cargar
to rest = descansar
stubborn = terco
strong = fuerte
hot = caluroso
a mile = milla (1,6 km)`,
		passageTitle: 'The mail goes by mule',
		text: `Ray gets up at four thirty every morning. He drinks a big cup of coffee, and then he drives to Hualapai Hilltop, at the edge of the Grand Canyon in Arizona. There is no road below this point. The village of Supai is at the bottom of the canyon, about eight miles away, and the mail goes there by mule. It is the only place in the United States where this happens.

Ray usually leaves at six o'clock with eight mules. The trail is long, the sun is strong, and he always takes a lot of water. The mules carry letters, packages, and sometimes food for the store in the village. On the way they pass red rocks and a river, and Ray never hurries.

One mule, Biscuit, is stubborn. He often stops at the same rock, and he doesn't want to walk. Ray never shouts. He gives Biscuit an apple, and then the mule walks again.

At about ten o'clock Ray arrives in Supai. The children wait for their packages, and the people at the post office say, "Good morning!" In the afternoon Ray rests in the village. At night he goes to bed early, because tomorrow he gets up at four thirty again.`,
		tr: `Ray se levanta a las cuatro y media cada mañana. Toma una taza grande de café y después conduce hasta Hualapai Hilltop, al borde del Gran Cañón, en Arizona. Por debajo de ese punto no hay carretera. El pueblo de Supai está en el fondo del cañón, a unas ocho millas, y el correo va allí en mula. Es el único lugar de Estados Unidos donde ocurre esto.

Normalmente Ray sale a las seis con ocho mulas. El sendero es largo, el sol es fuerte y él siempre lleva mucha agua. Las mulas llevan cartas, paquetes y a veces comida para la tienda del pueblo. En el camino pasan por rocas rojas y un río, y Ray nunca se apresura.

Una mula, Biscuit, es terca. A menudo se para en la misma roca y no quiere caminar. Ray nunca grita. Le da una manzana a Biscuit, y entonces la mula vuelve a caminar.

Hacia las diez Ray llega a Supai. Los niños esperan sus paquetes y la gente de la oficina de correos dice: «¡Buenos días!». Por la tarde Ray descansa en el pueblo. Por la noche se acuesta temprano, porque mañana se levanta otra vez a las cuatro y media.`,
		q: `What time does Ray get up? | at six o'clock | *at four thirty | at ten o'clock || «Ray gets up at four thirty every morning.» || ¿A qué hora se levanta Ray?
Where does Ray drive after his coffee? | to the airport | to the river | *to Hualapai Hilltop || «Then he drives to Hualapai Hilltop.» || ¿Adónde conduce Ray después del café?
How far away is Supai? | about eighty miles | *about eight miles | about eighteen miles || «At the bottom of the canyon, about eight miles away.» || ¿A qué distancia está Supai?
How does the mail go to Supai? | by truck | by train | *by mule || «The mail goes there by mule.» || ¿Cómo llega el correo a Supai?
Why is the mail by mule special? | There are many mules | *It is the only place in the US with this | Mules are fast || «It is the only place in the United States where this happens.» || ¿Por qué es especial el correo en mula?
How many mules does Ray usually take? | five | *eight | eighteen || «Ray usually leaves at six o'clock with eight mules.» || ¿Cuántas mulas lleva Ray normalmente?
What time does Ray usually leave? | at four thirty | at ten o'clock | *at six o'clock || «Ray usually leaves at six o'clock.» || ¿A qué hora sale Ray normalmente?
What does Ray always take? | an apple | *a lot of water | a map || «He always takes a lot of water.» || ¿Qué lleva Ray siempre?
What do the mules carry? | only apples | people | *letters, packages, and sometimes food || «The mules carry letters, packages, and sometimes food.» || ¿Qué llevan las mulas?
What is Biscuit like? | tired | *stubborn | fast || «One mule, Biscuit, is stubborn.» || ¿Cómo es Biscuit?
Where does Biscuit often stop? | at the river | *at the same rock | at the village || «He often stops at the same rock.» || ¿Dónde se para Biscuit a menudo?
What does Ray do when Biscuit stops? | He shouts | He goes home | *He gives Biscuit an apple || «Ray never shouts. He gives Biscuit an apple.» || ¿Qué hace Ray cuando Biscuit se para?
What time does Ray arrive in Supai? | at six | *at about ten | at four || «At about ten o'clock Ray arrives in Supai.» || ¿A qué hora llega Ray a Supai?
Who waits for the packages? | the mules | Ray | *the children || «The children wait for their packages.» || ¿Quién espera los paquetes?
Why does Ray go to bed early? | He is sick | There is no TV | *He gets up at four thirty again tomorrow || «Because tomorrow he gets up at four thirty again.» || ¿Por qué se acuesta temprano Ray?`
	}),

	fill('en_a1_2_object_pronouns', "Pronombres de objeto", {
		match: `I = me
he = him
she = her
it = it
we = us
they = them
you = you`,
		covers: ['en12.object-pronouns'],
		hook: "En español «la quiero» pone el pronombre delante del verbo. En inglés va detrás: I love her.",
		intro: "Los pronombres de sujeto (I, you, he, she, it, we, they) hacen la acción. Los pronombres de objeto (me, you, him, her, it, us, them) la reciben, y van después del verbo: She calls me, I love him, we see them. Es lo contrario del español, donde «la veo» o «nos llama» llevan el pronombre antes. También van después de una preposición: with me, for you, to them. Y en inglés no se puede omitir: «Do you like it? — Yes, I like it», nunca «Yes, I like».",
		tips: [
			rule("I → me, he → him, they → them", "Cada pronombre de sujeto tiene su forma de objeto: I → me, you → you, he → him, she → her, it → it, we → us, they → them. You e it no cambian. Usa la de objeto cuando alguien recibe la acción.", [["She loves me.", 'Ella me quiere.', 'me'], ["I see them.", 'Los veo.', 'them']], ["Ana ve a Tom: Ana sees ____.", 'him', 'he / his', "Tom recibe la acción: him."], { visual: people({ 'sujeto': 'I you he_/_she_/_it we you they', 'objeto': 'me you him_/_her_/_it us you them' }, [0]) }),
			rule("Después del verbo, no antes", "En español: «Lo veo», «Las conozco», «Nos llama» (antes del verbo). En inglés: I see him, I know them, He calls us (después). Nunca «I him see». Y it no se puede omitir: Do you like it? — Yes, I like it.", [["I see him.", 'Lo veo.', 'see him'], ["He calls us.", 'Nos llama.', 'calls us']], ["«La conozco» = I know ____.", 'her', 'she / hers', "Después del verbo va el pronombre de objeto: her."], { trap: "En español el objeto va antes del verbo («la quiero») o se omite («sí, me gusta»). En inglés va después del verbo y no se omite.", visual: pairs('español', 'inglés', [['Lo veo.', 'I see him.'], ['Las conozco.', 'I know them.'], ['Nos llama.', 'He calls us.'], ['¿Te gusta? Sí, me gusta.', 'Do you like it? Yes, I like it.']], 'Detrás del verbo, y sin omitirlo.') }),
			rule("Después de una preposición", "También después de with, for, to, about, from se usa el pronombre de objeto: with me, for you, to him, about them. Nunca «with I» ni «for he».", [["Come with me.", 'Ven conmigo.', 'with me'], ["This gift is for her.", 'Este regalo es para ella.', 'for her']], ["El regalo es para nosotros: It's for ____.", 'us', 'we / our', "Tras for va el pronombre de objeto: us."]),
			rule("¿Sujeto u objeto?", "Antes del verbo va el sujeto: She calls him. Después, el objeto: He calls her. Pregúntate quién hace la acción: el que la hace es el sujeto; el que la recibe, el objeto. Con it y them se habla de cosas y de varias personas.", [["He calls her. She calls him.", 'Él la llama. Ella lo llama.', 'He,her,She,him'], ["We like it. They like us.", 'Nos gusta. Les gustamos.', 'We,it,They,us']], ["____ calls me every day. (mi hermana)", 'She', 'Her / Hers', "Antes del verbo va el sujeto: She."])
		],
		remember: ["I → me, he → him, she → her, we → us, they → them; you e it igual.", "Después del verbo y después de una preposición.", "No se omite: Yes, I like it."],
		vocab: `a gift = regalo
a boss = jefe, jefa
a neighbor = vecino, vecina
a friend = amigo, amiga
a teacher = profesor, profesora
a key = llave
a hat = sombrero, gorra
to call = llamar
to see = ver
to know = conocer, saber
to love = querer, amar
to help = ayudar
to visit = visitar
to trust = confiar en`,
		table: { columns: ['Sujeto', 'Objeto', 'Ejemplo'], rows: [['I', 'me', 'She calls me.'], ['you', 'you', 'I see you.'], ['he', 'him', 'We know him.'], ['she', 'her', 'I love her.'], ['it', 'it', 'They like it.'], ['we', 'us', 'He helps us.'], ['they', 'them', 'I visit them.']] },
		context: ["My neighbors are nice. I like them. Ana is my friend, and I call her every Sunday. She has a dog, and everybody loves it.", "Mis vecinos son simpáticos. Me caen bien. Ana es mi amiga y la llamo todos los domingos. Tiene un perro y todos lo quieren."],
		mistakes: [["I her love.", "I love her.", "El pronombre va después del verbo."], ["Do you like it? Yes, I like.", "Do you like it? Yes, I like it.", "En inglés no se omite it."], ["This is for I.", "This is for me.", "Después de una preposición va me, no I."]],
		s: `I love my sister. I love ____. | her | she, hers, he | Quiero a mi hermana. La quiero. | Tras el verbo va el pronombre de objeto: her.
Tom is my friend. I like ____. | him | he, his, her | Tom es mi amigo. Me cae bien. | Tras el verbo va el pronombre de objeto: him.
We have a new car. We love ____. | it | he, them, her | Tenemos un carro nuevo. Nos encanta. | Una cosa en singular: it.
Ana and Joe are here. I see ____. | them | they, their, him | Ana y Joe están aquí. Los veo. | Dos personas, tras el verbo: them.
Maria and I are friends. She calls ____ every day. | me | I, my, mine | María y yo somos amigas. Me llama todos los días. | Tras el verbo va el pronombre de objeto: me.
Do you know Ben? I work with ____. | him | he, his, her | ¿Conoces a Ben? Trabajo con él. | Tras with va el pronombre de objeto: him.
This gift is for you. — For ____? Thank you! | me | I, my, mine | Este regalo es para ti. — ¿Para mí? ¡Gracias! | Tras for va el pronombre de objeto: me.
My parents live in Miami. I visit ____ on Sunday. | them | they, their, him | Mis padres viven en Miami. Los visito el domingo. | Varias personas, tras el verbo: them.
Look at that car! I want ____. | it | them, him, its | ¡Mira ese carro! Lo quiero. | Una cosa en singular, tras el verbo: it.
Ana and I are late. Please wait for ____. | us | we, our, them | Ana y yo llegamos tarde. Por favor, espéranos. | Tras for va el pronombre de objeto: us.
My brother loves pizza. He eats ____ every day. | it | them, him, she | A mi hermano le encanta la pizza. La come todos los días. | La pizza es una cosa en singular: it.
She is my boss. I work for ____. | her | she, hers, his | Ella es mi jefa. Trabajo para ella. | Tras for va el pronombre de objeto: her.
We love our teachers. We like ____ a lot. | them | they, their, him | Queremos a nuestros profesores. Nos gustan mucho. | Varias personas, tras el verbo: them.
You are my best friend. I trust ____. | you | your, yours, he | Eres mi mejor amigo. Confío en ti. | You es igual como sujeto y como objeto: you.
I don't see my keys. Do you see ____? | them | they, their, it | No veo mis llaves. ¿Las ves tú? | Varias cosas, tras el verbo: them.
The kids are loud. I hear ____. | them | they, their, it | Los niños hacen ruido. Los oigo. | Varias personas, tras el verbo: them.
I'm at home. Please call ____ at five. | me | I, my, mine | Estoy en casa. Por favor, llámame a las cinco. | Tras el verbo va el pronombre de objeto: me.
Ana speaks English. I talk to ____ in English. | her | she, hers, his | Ana habla inglés. Hablo con ella en inglés. | Tras to va el pronombre de objeto: her.
Do you like my hat? — Yes, I love ____. | it | them, him, its | ¿Te gusta mi gorra? — Sí, me encanta. | Una cosa en singular, y no se omite: it.
Who is that man? I don't know ____. | him | he, his, her | ¿Quién es ese hombre? No lo conozco. | Tras el verbo va el pronombre de objeto: him.
My sister is nice. ____ helps me a lot. | She | Her, Hers, Him | Mi hermana es simpática. Me ayuda mucho. | Antes del verbo va el sujeto: She.`
	}),

	fill('en_a1_2_can', "Can y can't", {
		covers: ['en12.can'],
		hook: "«Sé nadar» y «puedo entrar» se dicen igual en inglés: I can swim, I can come in.",
		intro: "Can sirve para dos ideas que en español usan dos verbos: saber hacer algo (I can swim: sé nadar) y poder o tener permiso (Can I sit here?). Es un verbo especial: no lleva -s con he, she o it, y el verbo que viene detrás va sin to: She can swim, no «She cans to swim». El negativo es can't (o cannot, nunca «can not»). Para preguntar se invierte: Can you help me? — Yes, I can. / No, I can't.",
		tips: [
			rule("can = saber y poder", "Can es «puedo» y también «sé» cuando hablas de habilidad. I can swim = sé nadar. I can come = puedo venir. Con he, she o it, can no cambia: He can swim. En inglés no se dice «I know swim».", [["I can swim.", 'Sé nadar.', 'can swim'], ["She can drive a truck.", 'Ella sabe conducir un camión.', 'can drive']], ["Ella sabe nadar: She ____ swim.", 'can', 'cans / can to', "Can no lleva -s ni to: She can swim."], { visual: people({ can: 'can can can can can can', "can't": "can't can't can't can't can't can't" }, [2]) }),
			rule("Pedir algo", "Can I …? pide permiso: Can I sit here? Can you …? pide un favor: Can you help me? Para responder: Yes, I can. / No, I can't. En una tienda: Can I have a coffee, please? Si no entiendes: Can you repeat that?", [["Can I sit here?", '¿Puedo sentarme aquí?', 'Can I'], ["Can you help me, please?", '¿Puedes ayudarme, por favor?', 'Can you']], ["¿Puedes abrir la ventana? ____ you open the window?", 'Can', 'Do / Are', "Para pedir algo se invierte: Can you …?"], { visual: pairs('¿Qué pides?', 'En inglés', [['permiso', 'Can I sit here?'], ['un favor', 'Can you help me?'], ['repetir', 'Can you repeat that?'], ['hablar más despacio', 'Can you speak slowly?']]) }),
			rule("can't and cannot", "El negativo es can't (hablado) o cannot (escrito, una palabra): I can't hear you. Nunca «can not» separado ni «don't can». Pronunciación: can es débil («kən»), can't es fuerte y más largo («kant»). En una frase, oye la vocal.", [["I can't hear you.", 'No te oigo.', "can't hear"], ["He cannot drive.", 'Él no sabe conducir.', 'cannot drive']], ["No sé nadar: I ____ swim.", "can't", "don't can / not can", "El negativo es can't, sin do."], { trap: "En español «no sé» se dice con un verbo propio; en inglés es I can't + verbo, sin don't." }),
			rule("No -s, no to", "Detrás de can siempre va el verbo en forma simple, sin -s y sin to: She can speak English. Can he speak English? En las preguntas el verbo tampoco cambia: Can she cook? Si añades -s o to, es un error.", [["She can speak English.", 'Ella sabe hablar inglés.', 'can speak'], ["Can he play the guitar?", '¿Sabe él tocar la guitarra?', 'Can he play']], ["Él sabe cantar: He can ____.", 'sing', 'sings / to sing', "Tras can va el verbo simple: sing."])
		],
		remember: ["can = saber y poder; sin -s.", "can + verbo simple, sin to.", "can't / cannot; Can I …? Can you …?"],
		vocab: `to swim = nadar
to drive = conducir
to ride a bike = montar en bici
to cook = cocinar
to sing = cantar
to speak = hablar
to hear = oír
to open = abrir
to repeat = repetir
to park = estacionar
a guitar = guitarra
a language = idioma
a window = ventana
a phone = teléfono`,
		table: { columns: ['', 'Afirmativo', 'Negativo', 'Pregunta'], rows: [['I', 'I can swim.', "I can't swim.", 'Can I swim?'], ['you', 'You can swim.', "You can't swim.", 'Can you swim?'], ['he / she / it', 'She can swim.', "She can't swim.", 'Can she swim?'], ['we / they', 'They can swim.', "They can't swim.", 'Can they swim?']] },
		context: ["Can you cook? — Yes, I can. I can cook pasta and soup, but I can't make bread. Can you help me with the dinner?", "¿Sabes cocinar? — Sí. Sé cocinar pasta y sopa, pero no sé hacer pan. ¿Puedes ayudarme con la cena?"],
		mistakes: [["She cans swim.", "She can swim.", "Can no lleva -s con she."], ["I can to swim.", "I can swim.", "Después de can no va to."], ["I don't can swim.", "I can't swim.", "El negativo es can't, sin do."]],
		s: `I ____ speak English a little. | can | cans, can to, am can | Hablo un poco de inglés. | Can + verbo simple: I can speak.
She ____ swim very well. | can | cans, can to, is can | Ella nada muy bien. | Can no lleva -s con she: She can swim.
Birds ____ fly, but fish can't. | can | cans, can to, are | Los pájaros pueden volar, pero los peces no. | Tras el sujeto plural: can + verbo simple.
My brother ____ drive. He is only ten. | can't / cannot | can, don't can, isn't can | Mi hermano no puede conducir. Tiene solo diez años. | La edad es una razón negativa: can't drive.
____ I sit here, please? | Can | Do, Am, Does | ¿Puedo sentarme aquí, por favor? | Para pedir permiso se usa Can I …?
____ you help me, please? | Can | Do, Are, Does | ¿Puedes ayudarme, por favor? | Para pedir un favor se usa Can you …?
We ____ play tennis today. It's too cold. | can't / cannot | can, cans, don't can | Hoy no podemos jugar al tenis. Hace demasiado frío. | La razón es negativa: can't play.
Can he ____ English? (speak) | speak | speaks, to speak, speaking | ¿Habla inglés? | Tras Can he va el verbo simple: speak.
Can you cook? — Yes, I ____. | can | do, am, can't | ¿Sabes cocinar? — Sí. | La respuesta corta repite can: Yes, I can.
Can you swim? — No, I ____. | can't / cannot | can, don't, am not | ¿Sabes nadar? — No. | La respuesta corta negativa: No, I can't.
He can ____ three languages. (speak) | speak | speaks, to speak, speaking | Él sabe hablar tres idiomas. | Tras can va el verbo simple: speak.
I ____ hear you. The music is too loud. | can't / cannot | can, don't, not can | No te oigo. La música está demasiado alta. | La razón es negativa: can't hear.
I ____ see the board. It's too far. | can't / cannot | can, cans, don't can | No veo la pizarra. Está demasiado lejos. | La razón es negativa: can't see.
____ you open the window, please? It's hot. | Can | Do, Are, Does | ¿Puedes abrir la ventana, por favor? Hace calor. | Para pedir un favor: Can you …?
Excuse me, ____ you tell me the time? | can | do, are, does | Perdone, ¿puede decirme la hora? | Para pedir un favor: can you …?
Dogs ____ climb trees, but cats can. | can't / cannot | can, cans, doesn't | Los perros no pueden trepar a los árboles, pero los gatos sí. | La frase contrasta con cats can: can't climb.
I ____ ride a bike, but I can't drive a car. | can | cans, am can, can to | Sé montar en bici, pero no sé conducir un carro. | Un contraste con can't: I can ride.
Ana can ____ a bike. | ride | rides, to ride, riding | Ana sabe montar en bici. | Tras can va el verbo simple: ride.
You ____ park here. It's not allowed. | can't / cannot | can, cans, don't | No puedes estacionar aquí. No está permitido. | Una prohibición: can't park.
Can I ____ your phone, please? | use | uses, to use, using | ¿Puedo usar tu teléfono, por favor? | Tras Can I va el verbo simple: use.
What ____ you do? — I can paint. | can | do, are, does | ¿Qué sabes hacer? — Sé pintar. | Para preguntar por habilidades: What can you do?`
	}),

	fill('en_a1_2_like_ing', 'Like, love, hate + -ing', {
		covers: ['en12.like-ing'],
		hook: "«Me gusta cocinar» en inglés no tiene «me»: I like cooking. La persona es el sujeto.",
		intro: "En español «me gusta cocinar» empieza por «me». En inglés la persona que siente es el sujeto: I like cooking. Para hablar de gustos usa like, love y hate seguidos de la forma en -ing del verbo (cooking, swimming, reading). También puedes decir I like to cook, pero con -ing suena más natural. Con he, she o it, el verbo like lleva -s: She likes dancing. Y ojo con la ortografía del -ing: make → making, swim → swimming.",
		tips: [
			rule("I like cooking", "La persona que siente es el sujeto: I like pizza, I like cooking. Después de like, love y hate, un verbo va en -ing. En español dices «me gusta el cine» (el sujeto es el cine); en inglés, I like movies. Con he/she/it: likes.", [["I like cooking.", 'Me gusta cocinar.', 'like cooking'], ["She loves dancing.", 'A ella le encanta bailar.', 'loves dancing']], ["Me gusta bailar: I like ____.", 'dancing', 'dance / to dances', "Like + verbo en -ing: dancing."], { visual: { kind: 'scale', low: 'no me gusta', high: 'me encanta', points: [{ at: 8, de: 'I hate', en: 'odio' }, { at: 33, de: "I don't like", en: 'no me gusta' }, { at: 66, de: 'I like', en: 'me gusta' }, { at: 94, de: 'I love', en: 'me encanta' }] } }),
			rule("Cómo se escribe -ing", "Normalmente se añade -ing: cook → cooking, play → playing. Si el verbo acaba en -e, se quita: make → making, dance → dancing. Si es una sílaba corta con vocal + consonante, se duplica la consonante: swim → swimming, run → running, get → getting. Con w, x, y no se duplica: fix → fixing, play → playing.", [["I like making cakes.", 'Me gusta hacer pasteles.', 'making'], ["He loves swimming.", 'Le encanta nadar.', 'swimming']], ["run → ____", 'running', 'runing / runeing', "Una sílaba corta con vocal + consonante duplica la consonante: running."], { visual: pairs('verbo', 'con -ing', [['cook, play, walk', 'cooking, playing, walking'], ['make, dance, write', 'making, dancing, writing'], ['swim, run, sit', 'swimming, running, sitting']], 'Normal · quita la -e · duplica la consonante.') }),
			rule("Preguntas y negativas", "Pregunta: Do you like cooking? — Yes, I do. / No, I don't. Negativo: I don't like running. Con he/she/it se usa does / doesn't: Does she like dancing? No es «She no likes» ni «Do she like».", [["Do you like swimming?", '¿Te gusta nadar?', 'Do you like'], ["She doesn't like cooking.", 'A ella no le gusta cocinar.', "doesn't like"]], ["A él no le gusta correr: He ____ like running.", "doesn't", "don't / isn't", "Con he se usa doesn't: He doesn't like running."]),
			rule("¿like o love? like + sustantivo", "Love es más fuerte que like. I love you es amor; I like him es «me cae bien». También sirve para cosas: I like pizza, I love this song. Puedes decir like + nombre sin -ing: I like soccer. O like + -ing: I like playing soccer.", [["I love pizza.", 'Me encanta la pizza.', 'love'], ["I like playing soccer.", 'Me gusta jugar al fútbol.', 'like playing']], ["Me gusta el fútbol: I like ____ soccer.", 'playing', 'play of / to playing', "Like + -ing: I like playing soccer."])
		],
		remember: ["I like cooking: la persona es el sujeto.", "make → making, swim → swimming, play → playing.", "Do you like …? Yes, I do. / He doesn't like …"],
		vocab: `to cook = cocinar
to dance = bailar
to swim = nadar
to run = correr
to read = leer
to write = escribir
to sit = sentarse
to drive = conducir
to walk = caminar
to watch = mirar
to listen = escuchar
to like = gustar, caer bien
to love = encantar, amar
to hate = odiar
soccer = fútbol`,
		table: { columns: ['Verbo', '+ -ing', 'Regla'], rows: [['cook', 'cooking', 'se añade -ing'], ['make', 'making', 'se quita la -e'], ['swim', 'swimming', 'se duplica la consonante'], ['play', 'playing', 'con y no se duplica'], ['write', 'writing', 'se quita la -e']] },
		context: ["I love cooking, but I hate washing the dishes. My brother likes running. He doesn't like swimming. Do you like dancing?", "Me encanta cocinar, pero odio lavar los platos. A mi hermano le gusta correr. No le gusta nadar. ¿Te gusta bailar?"],
		mistakes: [["Me like pizza.", "I like pizza.", "La persona que siente es el sujeto: I like."], ["I like runing.", "I like running.", "Se duplica la consonante: running."], ["She no likes dancing.", "She doesn't like dancing.", "El negativo lleva doesn't + like, sin -s."]],
s: `I love ____ cakes. (make) | making / to make | makeing, makking, to making | Me encanta hacer pasteles. | Make acaba en -e: se quita y se añade -ing, making.
He likes ____ at night. (swim) | swimming / to swim | swiming, swimeing, swimmeing | A él le gusta nadar de noche. | Vocal corta + consonante: se duplica la m, swimming.
They hate ____ in the rain. (run) | running / to run | runing, runeing, runnning | Odian correr bajo la lluvia. | Vocal corta + consonante: se duplica la n, running.
She loves ____. (dance) | dancing / to dance | danceing, danceng, dancening | A ella le encanta bailar. | Dance acaba en -e: se quita, dancing.
We like ____ cards. (play) | playing / to play | plaiing, playying, playeing | Nos gusta jugar a las cartas. | Con y no se duplica nada: playing.
I hate ____ up early. (get) | getting / to get | geting, gettting, geteing | Odio levantarme temprano. | Vocal corta + consonante: se duplica la t, getting.
Do you like ____ emails? (write) | writing / to write | writeing, writting, writening | ¿Te gusta escribir correos? | Write acaba en -e: se quita, writing.
I like ____ for dinner. (cook) | cooking / to cook | cookeing, cookng, cookking | Me gusta cocinar la cena. | Normal: cook + ing, cooking.
My dad loves ____ in the sun. (sit) | sitting / to sit | siting, siteing, sittting | A mi padre le encanta sentarse al sol. | Vocal corta + consonante: se duplica la t, sitting.
She doesn't like ____ at night. (drive) | driving / to drive | driveing, driviing, drivving | A ella no le gusta conducir de noche. | Drive acaba en -e: se quita, driving.
I like ____ along the river. (walk) | walking / to walk | walkking, walkeing, wallking | Me gusta caminar junto al río. | Normal: walk + ing, walking.
I like ____ soccer. | playing / to play | play, plays, played | Me gusta jugar al fútbol. | Like + verbo en -ing (o to + verbo): playing soccer.
Do you like ____ to music? | listening / to listen | listen, listens, listened | ¿Te gusta escuchar música? | Like + verbo en -ing: listening.
I ____ getting up early. I'm always tired in the morning. | hate | love, like, likes | Odio levantarme temprano. Siempre estoy cansado por la mañana. | Estar cansado por la mañana indica que no le gusta: hate.
She ____ swimming. She never goes to the pool. | hates | hate, loves, likes | Ella odia nadar. Nunca va a la piscina. | Nunca va a la piscina: no le gusta. Con she, hate lleva -s: hates.
Does she like ____? (dance) | dancing / to dance | dance, dances, danced | ¿Le gusta bailar? | Like + verbo en -ing: dancing.
My brother ____ like running. He never runs. | doesn't | don't, isn't, not | A mi hermano no le gusta correr. Nunca corre. | Con he en negativo: doesn't like.
They like ____ movies on Friday. (watch) | watching / to watch | watch, watchs, to watching | Les gusta ver películas los viernes. | Like + verbo en -ing: watching.
I don't like ____ the dishes. (wash) | washing / to wash | wash, washs, washes | No me gusta lavar los platos. | Like + verbo en -ing: washing.
____ you like swimming? | Do | Does, Are, Is | ¿Te gusta nadar? | Con you, la pregunta lleva do.`
	}),

	listen('en_a1_2_listen_free_time', 'Typewriters and roller skates', {
		covers: ['en12.can', 'en12.like-ing', 'en12.object-pronouns', 'en12.frequency'],
		hook: "Un hombre tiene doce máquinas de escribir en el garaje. Su compañera patina a toda velocidad. Se invitan mutuamente.",
		intro: "Mia y Ben son compañeros de trabajo y comen juntos un lunes. Hablan de lo que hacen en su tiempo libre: él arregla máquinas de escribir antiguas y ella juega al roller derby, un deporte sobre patines que existe de verdad en Estados Unidos. En el diálogo oirás love, like y hate con -ing, can y can't, los pronombres me, them y it, y palabras de frecuencia como usually, always y sometimes. Escucha primero para ver quién hace qué, y después busca las horas y los días.",
		tips: [
			rule("What do you do for fun?", "Para preguntar por el tiempo libre: What do you do for fun? / What do you do on weekends? Se contesta con la rutina (I usually sleep late) y con los gustos (I love fixing typewriters). For fun = por diversión.", [["What do you do for fun?", '¿Qué haces por diversión?', 'for fun'], ["I love fixing old typewriters.", 'Me encanta arreglar máquinas de escribir antiguas.', 'love fixing']], ["¿Qué haces por diversión? What do you do ____ fun?", 'for', 'in / at', "Se dice for fun, con for."], { visual: pairs('pregunta', 'respuesta', [['What do you do on weekends?', 'I usually sleep late.'], ['What do you do for fun?', 'I love playing soccer.'], ['Do you like cooking?', 'Yes, I do. / No, I hate it.']], 'Una pregunta, una respuesta con like, love o hate + -ing.') }),
			rule("Reacciones cortas", "En una conversación reaccionamos con frases cortas: Really? (¿de verdad?), That sounds fun / dangerous (suena divertido / peligroso), Sure! (¡claro!), No problem (no hay problema). Con ellas el diálogo suena natural.", [["Really? Do you like them?", '¿De verdad? ¿Te gustan?', 'Really'], ["That sounds dangerous.", 'Eso suena peligroso.', 'sounds dangerous']], ["Alguien te invita y tú dices «¡claro!»:", 'Sure!', 'Never! / Sorry', "Sure es «¡claro!», aceptar con ganas."]),
			rule("can y can't en el diálogo", "Ben dice I can come, pero I can't skate. Can I bring my laptop? Presta atención a can y can't: no se oyen igual. Can es corto («kən»); can't es más largo y fuerte («kant»), con una a clara.", [["I can come on Thursday.", 'Puedo venir el jueves.', 'can come'], ["But I can't skate.", 'Pero no sé patinar.', "can't skate"]], ["Ben no sabe patinar: Ben ____ skate.", "can't", 'can / cans', "No sabe patinar: can't skate."], { kind: 'warning' })
		],
		remember: ["What do you do for fun? — I love / like / hate + -ing.", "Really? Sure! That sounds fun.", "can es débil, can't es fuerte."],
		exam: EXAM_LISTEN,
		vocab: `a typewriter = máquina de escribir
a garage = garaje
roller derby = roller derby (deporte sobre patines)
roller skates = patines
a sport = deporte
a grandmother = abuela
handwriting = letra (escritura a mano)
a laptop = portátil, computadora portátil
terrible = terrible, malísimo
dangerous = peligroso
favorite = favorito
for fun = por diversión
to fix = arreglar
to fall = caerse`,
		speakers: { Mia: 'female', Ben: 'male' },
		passageTitle: 'Typewriters and roller skates',
		text: `Mia: Hi, Ben. What do you do on weekends?
Ben: On Saturdays I usually sleep late. Then I go to my garage. I love fixing old typewriters.
Mia: Typewriters? Really? Do you like them?
Ben: I love them! I have twelve at home. This is my favorite. It's from 1952, and it still works.
Mia: Can you write a letter on it?
Ben: Of course I can. I write a letter to my grandmother every month. She loves getting them.
Mia: That's nice. I like writing emails, but I hate writing letters. My handwriting is terrible.
Ben: And what do you do for fun?
Mia: I play roller derby on Thursday nights. It's a sport on roller skates. We skate very fast, and we sometimes fall.
Ben: Roller derby? That sounds dangerous.
Mia: It is, but I love it. Can you come and watch? We play at 7:30 p.m.
Ben: Sure! I can come on Thursday. But I can't skate. I always fall.
Mia: No problem. You only watch.
Ben: Great. And on Saturday you can come to my garage and see the typewriters!
Mia: Deal. Can I bring my laptop?
Ben: No way. Only typewriters.`,
		tr: `Mia: Hola, Ben. ¿Qué haces los fines de semana?
Ben: Los sábados normalmente duermo hasta tarde. Luego voy a mi garaje. Me encanta arreglar máquinas de escribir antiguas.
Mia: ¿Máquinas de escribir? ¿De verdad? ¿Te gustan?
Ben: ¡Me encantan! Tengo doce en casa. Esta es mi favorita. Es de 1952 y todavía funciona.
Mia: ¿Puedes escribir una carta con ella?
Ben: Claro que sí. Escribo una carta a mi abuela cada mes. A ella le encanta recibirlas.
Mia: Qué bonito. A mí me gusta escribir correos, pero odio escribir cartas. Mi letra es malísima.
Ben: ¿Y tú qué haces por diversión?
Mia: Juego al roller derby los jueves por la noche. Es un deporte sobre patines. Patinamos muy rápido y a veces nos caemos.
Ben: ¿Roller derby? Suena peligroso.
Mia: Lo es, pero me encanta. ¿Puedes venir a vernos? Jugamos a las 7:30 de la tarde.
Ben: ¡Claro! Puedo ir el jueves. Pero no sé patinar. Siempre me caigo.
Mia: No hay problema. Tú solo miras.
Ben: Estupendo. Y el sábado puedes venir a mi garaje y ver las máquinas de escribir.
Mia: Trato hecho. ¿Puedo llevar mi portátil?
Ben: Ni hablar. Solo máquinas de escribir.`,
		q: `What does Ben usually do on Saturdays? | He plays sports | *He sleeps late | He works || «On Saturdays I usually sleep late.» || ¿Qué hace Ben normalmente los sábados?
What does Ben love fixing? | computers | bicycles | *old typewriters || «I love fixing old typewriters.» || ¿Qué le encanta arreglar a Ben?
How many typewriters does Ben have? | two | *twelve | twenty || «I have twelve at home.» || ¿Cuántas máquinas de escribir tiene Ben?
How old is Ben's favorite typewriter? | It is new | It is from 1925 | *It is from 1952 || «It's from 1952, and it still works.» || ¿De cuándo es la máquina favorita de Ben?
Who does Ben write a letter to every month? | to Mia | *to his grandmother | to a friend || «I write a letter to my grandmother every month.» || ¿A quién escribe Ben una carta cada mes?
What does Mia hate? | writing emails | *writing letters | playing sports || «I hate writing letters. My handwriting is terrible.» || ¿Qué odia Mia?
Why does Mia hate writing letters? | She has no time | *Her handwriting is terrible | She hates stamps || «My handwriting is terrible.» || ¿Por qué odia Mia escribir cartas?
When does Mia play roller derby? | on Saturday mornings | on Tuesday evenings | *on Thursday nights || «I play roller derby on Thursday nights.» || ¿Cuándo juega Mia al roller derby?
What is roller derby? | a dance | *a sport on roller skates | a game with cards || «It's a sport on roller skates.» || ¿Qué es el roller derby?
What does Mia sometimes do in roller derby? | win | *fall | sleep || «We skate very fast, and we sometimes fall.» || ¿Qué hace Mia a veces en el roller derby?
What does Ben think about roller derby? | It sounds easy | *It sounds dangerous | It sounds boring || «That sounds dangerous.» || ¿Qué piensa Ben del roller derby?
What time do they play? | at 7:00 p.m. | at 8:30 p.m. | *at 7:30 p.m. || «We play at 7:30 p.m.» || ¿A qué hora juegan?
Why can't Ben skate with Mia's team? | He is too tired | *He can't skate | He works on Thursday || «I can't skate. I always fall.» || ¿Por qué no puede Ben patinar con el equipo de Mia?
What does Ben do on Thursday? | He skates | *He watches | He sleeps || «You only watch.» || ¿Qué hace Ben el jueves?
Why does Ben say "No way" at the end? | He doesn't like Mia | He has no garage | *He only wants typewriters, no laptops || «Can I bring my laptop? — No way. Only typewriters.» || ¿Por qué dice Ben «No way» al final?`
	}),

	fill('en_a1_2_want', "Want y would like", {
		covers: ['en12.want'],
		hook: "«Quiero un café» suena brusco en inglés. «I'd like a coffee, please» es lo que dice todo el mundo.",
		intro: "Want es «querer»: I want a coffee, She wants to go. Es correcto, pero en una tienda o un restaurante suena directo. Para pedir con educación se usa would like, casi siempre en la forma corta I'd like (quisiera). Para ofrecer algo se pregunta Would you like …? (¿quieres / le gustaría…?). Cuidado con el verbo que sigue: tras want va to + verbo (I want to go), y tras would like también (I'd like to order). Con he, she, it: wants.",
		tips: [
			rule("want + sustantivo, want to + verbo", "Want va seguido de un nombre (I want a coffee) o de to + verbo (I want to sleep). Con he, she, it lleva -s: She wants a car. Negativo: I don't want to go. Pregunta: Do you want a coffee? Muy importante: con want siempre hay to, a diferencia de can.", [["I want a coffee.", 'Quiero un café.', 'want a coffee'], ["She wants to sleep.", 'Ella quiere dormir.', 'wants to sleep']], ["Quiero ir: I want ____ go.", 'to', 'for / —', "Tras want va to + verbo."], { visual: pairs('can + verbo (sin to)', 'want + to + verbo', [['I can swim.', 'I want to swim.'], ['She can cook.', 'She wants to cook.'], ['We can go.', 'We want to go.']], 'Tras can no hay to; tras want sí.') }),
			rule("I'd like: la forma cortés", "I'd like = I would like = «quisiera». Es más amable que I want y es lo que oirás en un restaurante o una tienda. Se dice igual para todos: I'd like, you'd like, she'd like. Después va un nombre o to + verbo. Añade please.", [["I'd like a coffee, please.", 'Quisiera un café, por favor.', "I'd like"], ["I'd like to order.", 'Quisiera pedir.', "I'd like to order"]], ["En una cafetería dices: «I ____ a coffee, please.»", "'d like", 'want to / am like', "I'd like es la forma amable de pedir."], { visual: { kind: 'scale', low: 'directo', high: 'amable', points: [{ at: 25, de: 'I want a coffee.', en: 'Quiero un café.' }, { at: 60, de: "I'd like a coffee.", en: 'Quisiera un café.' }, { at: 92, de: "I'd like a coffee, please.", en: 'Quisiera un café, por favor.' }] } }),
			rule("Would you like …?", "Para ofrecer algo: Would you like a coffee? Para invitar: Would you like to come? La respuesta amable: Yes, please. / No, thank you. Para preguntar qué prefiere: What would you like?", [["Would you like a coffee?", '¿Quieres un café?', 'Would you like'], ["Yes, please. / No, thank you.", 'Sí, por favor. / No, gracias.', 'Yes, please']], ["¿Quieres un té? ____ you like a tea?", 'Would', 'Do / Are', "Para ofrecer se usa Would you like …?"]),
			rule("want or would like?", "Con amigos y en casa, want va bien: What do you want for dinner? En una tienda, un restaurante o con un desconocido, usa would like. Una duda: «Do you want» es una pregunta; «Would you like» es una oferta amable. Las dos son correctas.", [["What do you want for dinner?", '¿Qué quieres para cenar?', 'do you want'], ["What would you like to drink?", '¿Qué desea beber?', 'would you like']], ["A un desconocido: «What ____ you like?»", 'would', 'do / does', "Con un desconocido o en un restaurante: would you like."])
		],
		remember: ["want + nombre / want to + verbo; he wants.", "I'd like = quisiera; para pedir con educación.", "Would you like …? ofrece algo; Yes, please / No, thank you."],
		vocab: `to want = querer
would like = quisiera, desearía
a cup of tea = taza de té
a ride = trayecto en carro
a phone = teléfono
a car = carro
a table = mesa
a seat = asiento
a window = ventana
to order = pedir
to wait = esperar
to learn = aprender
please = por favor
thank you = gracias`,
		table: { columns: ['Quieres decir…', 'Dices'], rows: [['Quiero un café.', 'I want a coffee.'], ['Quisiera un café, por favor.', "I'd like a coffee, please."], ['¿Quieres un café?', 'Do you want a coffee?'], ['¿Le gustaría un café?', 'Would you like a coffee?'], ['No quiero ir.', "I don't want to go."]] },
		context: ["Would you like a coffee? — Yes, please. I'd like a coffee with milk. And what do you want to do after lunch? — I want to walk in the park.", "¿Quieres un café? — Sí, por favor. Quisiera un café con leche. ¿Y qué quieres hacer después de comer? — Quiero pasear por el parque."],
		mistakes: [["I want go home.", "I want to go home.", "Tras want va to + verbo."], ["She want a car.", "She wants a car.", "Con she, want lleva -s: wants."], ["Give me a coffee.", "I'd like a coffee, please.", "Give me (dame) es brusco; para pedir con educación: I'd like … please."]],
		s: `I'd ____ a cup of tea, please. | like | want, wish, am | Quisiera una taza de té, por favor. | I'd like es la forma amable de pedir: I'd like a cup of tea.
____ you like a coffee? | Would | Are, Does, Is | ¿Quieres un café? | Para ofrecer algo se usa Would you like …?
Do you want ____ go home? | to | for, at, of | ¿Quieres irte a casa? | Tras want va to + verbo: Do you want to go?
She wants ____ a new phone. (buy) | to buy | buy, buys, buying | Ella quiere comprar un teléfono nuevo. | Tras want va to + verbo: to buy.
My brother ____ a dog. He loves animals. | wants | want, wanting, to want | Mi hermano quiere un perro. Le encantan los animales. | Con he, want lleva -s: wants.
They ____ to go to the beach. | want | wants, wanting, are want | Quieren ir a la playa. | Con they, want no lleva -s.
I don't want ____ go to the party. | to | for, at, of | No quiero ir a la fiesta. | Tras want va to + verbo.
We don't ____ to wait. | want | wants, wanting, would | No queremos esperar. | Tras don't va el verbo simple: want.
Would you like to ____ with us? (venir) | come | comes, coming, to come | ¿Te gustaría venir con nosotros? | Would you like to + verbo simple: to come.
What would you ____ for dinner? | like | want, wish, to like | ¿Qué te gustaría para cenar? | What would you like? es la pregunta amable.
Would you like dessert? — Yes, ____. | please | never, sorry, no | ¿Quieres postre? — Sí, por favor. | Para aceptar una oferta se dice Yes, please.
Would you like some help? — No, ____. | thank you | please, never, hello | ¿Quieres ayuda? — No, gracias. | Para rechazar con educación: No, thank you.
I'd like ____ order, please. | to | for, at, of | Quisiera pedir, por favor. | I'd like to + verbo: I'd like to order.
She'd ____ a window seat, please. | like | want, wants, likes | Ella quisiera un asiento junto a la ventana, por favor. | She'd like: would like es igual para todos, sin -s.
I want to ____ English better. (aprender) | learn | learns, learning, to learn | Quiero aprender mejor el inglés. | Tras want to va el verbo simple: learn.
What do you want to ____? (comer) | eat | eats, eating, to eat | ¿Qué quieres comer? | Tras want to va el verbo simple: eat.
He doesn't ____ to go. He is tired. | want | wants, wanting, would | Él no quiere ir. Está cansado. | Tras doesn't va el verbo simple: want.
Do you ____ a cup of coffee? | want | wants, wanting, to want | ¿Quieres una taza de café? | Tras do you va el verbo simple: want.
I ____ like a table for two, please. | would / 'd | want, wish, am | Quisiera una mesa para dos, por favor. | Para pedir con educación: I would like (I'd like).
We ____ to see the movie. (queremos) | want | wants, wanting, would | Queremos ver la película. | Con we, want no lleva -s: want to see.
Where do you ____ to go on vacation? | want | wants, wanting, would | ¿Adónde quieres ir de vacaciones? | Tras do you va el verbo simple: want.`
	}),

	fill('en_a1_2_food', "La comida y cómo pedir", {
		match: `menu
the check
tip
dessert
fork
knife
spoon
napkin
to go`,
		covers: ['en12.food'],
		hook: "En un restaurante estadounidense, el «entrée» no es la entrada: es el plato principal.",
		intro: "En Estados Unidos hay palabras de restaurante que engañan. Entrée es el plato principal, no la entrada (que es el appetizer). Fries son las papas fritas, soda es el refresco, y the check es la cuenta. La mesera o el mesero se llama server, y se le deja un tip (propina) de entre el 15 y el 20 por ciento. Al pedir se dice I'll have the burger o I'd like…, y para llevarte la comida te preguntan: For here or to go?",
		tips: [
			rule("Palabras del menú americano", "Appetizer = entrante, entrée = plato principal, side = guarnición, dessert = postre, drink = bebida. En inglés británico: starter, main, pudding. Ojo: entrée no es la «entrada» española. Para beber: soda, juice, water, coffee; fries, burger, salad.", [["For an appetizer, I'd like soup.", 'De entrante, quisiera sopa.', 'appetizer'], ["The entrée is chicken with rice.", 'El plato principal es pollo con arroz.', 'entrée']], ["En EE. UU., el plato principal es the ____.", 'entrée', 'appetizer / dessert', "Entrée es el plato principal, no la entrada."], { trap: "Entrée no es la «entrada»: la entrada de la carta es el appetizer.", visual: { kind: 'moves', moves: [{ label: 'appetizer', de: ['A salad.', 'Chicken wings.'] }, { label: 'entrée', de: ['A burger with fries.', 'Grilled salmon.'] }, { label: 'dessert', de: ['Apple pie.', 'Ice cream.'] }, { label: 'the check', de: ['Can I have the check, please?'] }] } }),
			rule("Cómo pedir", "Dices lo que quieres con I'll have … (tomaré), I'd like … o Can I get …? (¿me das…?). Todo con please. El mesero pregunta: Are you ready to order? What would you like? Anything to drink? Cuando acabas: Can I have the check, please?", [["I'll have the burger, please.", 'Tomaré la hamburguesa, por favor.', "I'll have"], ["Can I get a soda?", '¿Me pone un refresco?', 'Can I get']], ["Quiero la cuenta: Can I have the ____, please?", 'check', 'tip / menu', "La cuenta es the check."], { visual: pairs('el mesero', 'tú', [['Are you ready to order?', "I'll have the burger."], ['Anything to drink?', "A soda, please."], ['For here or to go?', 'For here, please.'], ['Anything else?', 'No, thank you. The check, please.']], 'Una pregunta, una respuesta.') }),
			rule("For here or to go?", "En un local de comida rápida te preguntan For here or to go? (¿para tomar aquí o para llevar?). To go = para llevar. En el restaurante, la propina (tip) es normal: entre el 15 y el 20 por ciento de la cuenta. Un server gana poco sin propinas.", [["For here or to go?", '¿Para tomar aquí o para llevar?', 'to go'], ["I leave a 20 percent tip.", 'Dejo una propina del 20 por ciento.', 'tip']], ["Para llevar: I'd like it ____ go.", 'to', 'for / in', "Para llevar se dice to go."]),
			rule("a glass of, a slice of", "Para pedir una cantidad: a glass of water, a cup of coffee, a slice of pizza, a bottle of juice. Siempre of. Lo que no se cuenta no lleva a: se pide a glass of water o some water. En EE. UU. el agua suele llevar hielo (ice).", [["A glass of water, please.", 'Un vaso de agua, por favor.', 'A glass of'], ["I'd like a slice of pizza.", 'Quisiera un trozo de pizza.', 'a slice of']], ["Un trozo de tarta: a ____ of cake.", 'slice', 'glass / cup', "Un trozo se dice slice."])
		],
		remember: ["entrée = plato principal; appetizer = entrante.", "I'll have …, I'd like …, Can I get …? + please.", "the check; a tip del 15–20 %; for here or to go."],
		vocab: `an appetizer = entrante
an entrée = plato principal
a dessert = postre
a menu = carta
a server = mesero, mesera
the check = la cuenta
a tip = propina
a napkin = servilleta
a fork = tenedor
a knife = cuchillo
a spoon = cuchara
a glass = vaso
a cup = taza
a slice = trozo, rebanada
fries = papas fritas
a burger = hamburguesa
a soda = refresco
to go = para llevar`,
		table: { columns: ['En EE. UU.', 'Significa'], rows: [['appetizer', 'entrante'], ['entrée', 'plato principal'], ['fries', 'papas fritas'], ['soda', 'refresco'], ['the check', 'la cuenta'], ['a tip', 'propina']] },
		context: ["I'll have the burger and fries, please. — Anything to drink? — A soda, please. — For here or to go? — For here. Can I have the check, please?", "Tomaré la hamburguesa con papas fritas, por favor. — ¿Algo de beber? — Un refresco, por favor. — ¿Para tomar aquí o para llevar? — Para tomar aquí. ¿Me trae la cuenta, por favor?"],
		mistakes: [["The entrée is the first dish.", "The appetizer is the first dish.", "En EE. UU. entrée es el plato principal."], ["I want a soda, please.", "I'd like a soda, please.", "Para pedir con educación: I'd like o I'll have."], ["A water, please.", "A glass of water, please.", "Para el agua, a glass of …"]],
		s: `Waiter: For here or ____ go? | to | at, on, for | Mesero: ¿Para tomar aquí o para llevar? | «Para llevar» se dice to go.
Can I have the ____, please? (la cuenta) | check | tip, menu, napkin | ¿Me trae la cuenta, por favor? | En EE. UU. la cuenta del restaurante es the check.
In the US, you usually leave a ____ of 15 to 20 percent. | tip | check, menu, fork | En EE. UU. se suele dejar una propina del 15 al 20 por ciento. | La propina es the tip.
Here is the ____. What would you like? | menu | check, tip, napkin | Aquí tiene la carta. ¿Qué desea? | La carta del restaurante es the menu.
I'd like a ____ of orange juice. (vaso) | glass | slice, plate, fork | Quisiera un vaso de jugo de naranja. | Un vaso de bebida: a glass of.
I'd like a ____ of pizza, please. | slice | glass, cup, bottle | Quisiera un trozo de pizza, por favor. | Un trozo de pizza: a slice of pizza.
A ____ of coffee, please. | cup | slice, plate, fork | Una taza de café, por favor. | Una taza de café: a cup of coffee.
I'll ____ the steak, please. | have | has, having, to have | Tomaré el filete, por favor. | I'll have + plato es la forma habitual de pedir.
What would you like to ____? (bebida) | drink | drinks, drinking, to drink | ¿Qué le gustaría beber? | Would you like to + verbo simple: to drink.
I'd like a burger and ____. (papas fritas) | fries | fry, fried, fires | Quisiera una hamburguesa con papas fritas. | Papas fritas en EE. UU.: fries (plural).
In the US, the main dish is the ____. | entrée | appetizer, dessert, check | En EE. UU., el plato principal es el entrée. | Entrée es el plato principal, no la entrada.
After the main course, we have ____. | dessert | an appetizer, a napkin, a fork | Después del plato principal tomamos postre. | Lo que va después del plato principal es dessert.
Do you want a ____? It's for your hands. | napkin | fork, menu, tip | ¿Quieres una servilleta? Es para las manos. | Una servilleta es a napkin.
In the US, a cold drink with bubbles is a ____. | soda | fries, napkin, check | En EE. UU., una bebida fría con burbujas es un refresco (soda). | Refresco en EE. UU.: soda.
In the US, we often say ____ for waiter or waitress. | server | tip, check, chef | En EE. UU. se suele decir server para mesero o mesera. | Server sirve para los dos géneros.
Excuse me, where is the ____? (aseo) | restroom | kitchen, check, menu | Perdone, ¿dónde está el aseo? | Aseo en EE. UU.: restroom.
I'd like a ____ for two, please. | table | menu, check, tip | Quisiera una mesa para dos, por favor. | Para reservar sitio: a table for two.
The check is $24.50. I'll leave a $5 ____. | tip | menu, napkin, fork | La cuenta es de 24,50 dólares. Dejaré 5 de propina. | La propina que se deja es a tip.
Do you have ____ reservation? | a | the, an, some | ¿Tiene reserva? | Reservation empieza con consonante y es contable: a reservation.
We have a reservation ____ 7:30. | at | in, on, by | Tenemos una reserva a las 7:30. | Con una hora exacta se usa at.`
	}),

	listen('en_a1_2_listen_diner', 'Breakfast at midnight', {
		covers: ['en12.food', 'en12.want', 'en12.can'],
		hook: "Son casi las doce de la noche y Tom quiere panqueques. En este restaurante el desayuno no tiene horario.",
		intro: "Tom conduce de noche hacia el Gran Cañón y entra en un diner de carretera, un restaurante americano sencillo que a menudo abre las veinticuatro horas. Allí oirás las frases de siempre: Table for one?, What would you like?, For here or to go?, the check, keep the change. La escena es inventada, pero el menú, los refills gratis y la propina son típicos. Escucha una vez para saber qué pide Tom y otra vez para sumar el dinero.",
		tips: [
			rule("El diner y sus costumbres", "Un diner es un restaurante informal de carretera. Muchos sirven desayuno todo el día (breakfast all day) y los refills (rellenos) del café son gratis. El server te trae una carta (menu) y más tarde the check.", [["Breakfast all day.", 'Desayuno todo el día.', 'all day'], ["Free refills.", 'Rellenos gratis.', 'refills']], ["Free refills significa…", 'puedes volver a llenar la taza gratis', 'solo vale a medianoche / es una taza pequeña', "Free refills = puedes volver a llenar la taza sin pagar."]),
			rule("Di el precio", "Los precios se leen con los dos números: $14.50 = fourteen fifty (catorce con cincuenta). $5 = five dollars. $20 = twenty dollars o a twenty. La propina (tip) es lo que dejas de más: si pagas $20 por una cuenta de $14.50, dejas $5.50.", [["It's fourteen fifty.", 'Son catorce con cincuenta.', 'fourteen fifty'], ["Here's a twenty.", 'Aquí tiene un billete de veinte.', 'a twenty']], ["$14.50 se lee fourteen ____.", 'fifty', 'five / fifteen', "Los centavos se leen como un número: fourteen fifty."], { visual: pairs('precio', 'se lee', [['$5', 'five dollars'], ['$14.50', 'fourteen fifty'], ['$20', 'twenty dollars, a twenty']], 'Dos números seguidos: dólares y centavos.') }),
			rule("Frases útiles", "Here you go = tome, aquí tiene. Keep the change = quédese con el cambio. For here or to go? = ¿para tomar aquí o para llevar? Safe trip = buen viaje. Son frases hechas: apréndelas enteras.", [["Here you go.", 'Aquí tiene.', 'Here you go'], ["Keep the change.", 'Quédese con el cambio.', 'Keep the change']], ["Para decir «quédese con el cambio»:", 'Keep the change.', 'Give the change. / Change the keep.', "La frase hecha es Keep the change."])
		],
		remember: ["Breakfast all day; free refills.", "$14.50 = fourteen fifty; la propina es lo que dejas de más.", "Here you go; Keep the change; For here or to go?"],
		exam: EXAM_LISTEN,
		vocab: `a diner = restaurante informal de carretera
a refill = rellenado
a pancake = tortita
bacon = tocino, beicon
a side = guarnición
ketchup = ketchup
the check = la cuenta
change = cambio (monedas)
a tip = propina
free = gratis
all night = toda la noche
tired = cansado
hungry = hambriento
large = grande`,
		speakers: { Jo: 'female', Tom: 'male' },
		passageTitle: 'Breakfast at midnight',
		text: `Jo: Good evening! Welcome to the Route 9 Diner. Table for one?
Tom: Yes, please. I'm tired and hungry.
Jo: Sit anywhere. Here's the menu. What would you like to drink?
Tom: A coffee, please. And a glass of water.
Jo: Sure. The coffee comes with free refills, so you can drink it all night.
Tom: Great! It's almost midnight, but I'd like breakfast. Can I order pancakes?
Jo: Of course. We have breakfast all day. What would you like with them?
Tom: Two eggs and bacon, please. And a side of fries.
Jo: Fries with pancakes? Interesting.
Tom: I love fries with everything.
Jo: Then you are my favorite customer. For here or to go?
Tom: For here, please.
Jo: Here you go. Do you want ketchup?
Tom: Yes, please. It looks great!
Tom: Can I have the check, please?
Jo: Here you are. It's fourteen fifty.
Tom: Here's a twenty. Keep the change.
Jo: Thank you very much! That's a big tip. Where are you going?
Tom: To the Grand Canyon. I drive all night.
Jo: Then you need another coffee. Would you like it to go?
Tom: Yes, please. A large one.
Jo: It's free too. Safe trip!`,
		tr: `Jo: ¡Buenas noches! Bienvenido al Route 9 Diner. ¿Mesa para uno?
Tom: Sí, por favor. Estoy cansado y hambriento.
Jo: Siéntese donde quiera. Aquí tiene la carta. ¿Qué le gustaría beber?
Tom: Un café, por favor. Y un vaso de agua.
Jo: Claro. El café incluye rellenos gratis, así que puede beberlo toda la noche.
Tom: ¡Estupendo! Es casi medianoche, pero quisiera desayunar. ¿Puedo pedir panqueques?
Jo: Por supuesto. Tenemos desayuno todo el día. ¿Qué le gustaría con ellos?
Tom: Dos huevos y tocino, por favor. Y una guarnición de papas fritas.
Jo: ¿Papas fritas con panqueques? Interesante.
Tom: Me encantan las papas fritas con todo.
Jo: Entonces es mi cliente favorito. ¿Para tomar aquí o para llevar?
Tom: Para tomar aquí, por favor.
Jo: Aquí tiene. ¿Quiere ketchup?
Tom: Sí, por favor. ¡Tiene una pinta estupenda!
Tom: ¿Me trae la cuenta, por favor?
Jo: Aquí está. Son catorce con cincuenta.
Tom: Aquí tiene un billete de veinte. Quédese con el cambio.
Jo: ¡Muchísimas gracias! Es una buena propina. ¿Adónde va?
Tom: Al Gran Cañón. Conduzco toda la noche.
Jo: Entonces necesita otro café. ¿Le gustaría para llevar?
Tom: Sí, por favor. Uno grande.
Jo: También es gratis. ¡Buen viaje!`,
		q: `What time is it in the diner? | six p.m. | noon | *almost midnight || «It's almost midnight.» || ¿Qué hora es en el diner?
What does Tom order to drink? | tea and juice | *coffee and water | soda || «A coffee, please. And a glass of water.» || ¿Qué pide Tom para beber?
What is special about the coffee? | It is cold | It is expensive | *It has free refills || «The coffee comes with free refills.» || ¿Qué tiene de especial el café?
What does Tom want to eat? | a burger | a salad | *pancakes || «I'd like breakfast. Can I order pancakes?» || ¿Qué quiere comer Tom?
Why can Tom order breakfast at midnight? | The cook is his friend | *They have breakfast all day | It is a special day || «We have breakfast all day.» || ¿Por qué puede Tom pedir desayuno a medianoche?
What does Tom want with his pancakes? | *two eggs, bacon, and fries | soup and bread | only syrup || «Two eggs and bacon, please. And a side of fries.» || ¿Qué quiere Tom con los panqueques?
What does Jo say about fries with pancakes? | It is wrong | It is delicious | *It is interesting || «Fries with pancakes? Interesting.» || ¿Qué dice Jo de las papas fritas con panqueques?
What does Tom love? | pancakes | *fries with everything | the menu || «I love fries with everything.» || ¿Qué le encanta a Tom?
Is the food for here or to go? | to go | *for here | both || «For here, please.» || ¿La comida es para tomar aquí o para llevar?
What does Tom want with his food? | salt | *ketchup | napkins || «Do you want ketchup? — Yes, please.» || ¿Qué quiere Tom con su comida?
How much is the check? | $4.50 | $40 | *$14.50 || «It's fourteen fifty.» || ¿Cuánto es la cuenta?
How much money does Tom give Jo? | *a twenty | a ten | fourteen fifty || «Here's a twenty. Keep the change.» || ¿Cuánto dinero da Tom a Jo?
How much is Tom's tip? | $2.50 | *$5.50 | $20 || Tom da 20 dólares por una cuenta de 14,50 y no quiere el cambio: la propina es 5,50. || ¿Cuánto es la propina de Tom?
Where is Tom going? | to Seattle | to the airport | *to the Grand Canyon || «To the Grand Canyon. I drive all night.» || ¿Adónde va Tom?
What does Jo offer at the end? | a pancake | a table | *a free coffee to go || «Would you like it to go? … It's free too.» || ¿Qué le ofrece Jo al final?`
	}),

	hunt('en_a1_2_hunt_kitchen', "La cocina", 'quest_a1_2_suchbild_kueche', spots(`a door = puerta
a window = ventana
a refrigerator = refrigerador, nevera @ fridge
a washing machine = lavadora
a stove = estufa, cocina @ cooker
a cabinet = armario de cocina @ cupboard
a lamp = lámpara
a table = mesa
a chair = silla
a clock = reloj
a broom = escoba
a trash can = cubo de la basura @ rubbish bin
a microwave = microondas
a coffee maker = cafetera @ coffee machine
a kettle = hervidor, pava eléctrica
a sink = fregadero
a faucet = grifo, llave @ tap
a pot = olla
a frying pan = sartén
a spoon = cuchara
a whisk = batidor
an oven mitt = guante de cocina @ oven glove
a radio = radio
a towel = toalla
a cutting board = tabla de cortar @ chopping board
some bread = pan
a knife = cuchillo
an egg = huevo
a bowl = cuenco, tazón
an apple = manzana
a cup = taza
a bottle = botella`), {
		covers: ['en12.vocabulary', 'en12.food'],
		hook: "Una cocina familiar con treinta y dos cosas: del faucet al refrigerator, con las palabras de Estados Unidos.",
		intro: "Una búsqueda en una cocina llena de cosas que usarás en este nivel: aparatos, utensilios y comida. La pregunta dice «Find a faucet.» y tú tocas el objeto en el dibujo. Cada acierto deja una marca. Cuando aciertas una ronda, desaparece el artículo y eliges tú a, an o some. Tocar la pared no cuesta nada, y tocar un objeto equivocado te dice qué has tocado. Ojo con las palabras americanas: faucet, trash can, stove, cabinet.",
		tips: [
			rule("Palabras de la cocina americana", "En EE. UU. se dice faucet (en inglés británico: tap), trash can (rubbish bin), stove (cooker), cabinet (cupboard), refrigerator o fridge, oven mitt (oven glove) y cutting board (chopping board). No mezcles: elige las americanas.", [["The faucet is over the sink.", 'El grifo está sobre el fregadero.', 'faucet'], ["The trash can is under the sink.", 'El cubo de la basura está debajo del fregadero.', 'trash can']], ["El grifo, en EE. UU., es the ____.", 'faucet', 'tap / pipe', "En EE. UU. el grifo se llama faucet."], { visual: pairs('inglés americano', 'inglés británico', [['faucet', 'tap'], ['trash can', 'rubbish bin'], ['stove', 'cooker'], ['cabinet', 'cupboard'], ['cutting board', 'chopping board']], 'Aprende solo la columna de la izquierda.') }),
			rule("a, an or some?", "Una cosa que se cuenta lleva a (sonido de consonante) o an (sonido de vocal): a table, an egg, an oven mitt. Lo que no se cuenta lleva some: some bread. No digas «a bread».", [["There is a table and an egg.", 'Hay una mesa y un huevo.', 'a table,an egg'], ["There is some bread.", 'Hay pan.', 'some bread']], ["____ oven mitt", 'an', 'a / some', "Oven empieza con sonido de vocal: an oven mitt."]),
			rule("Where is it?", "Para describir el dibujo: The cup is on the table. The pot is next to the stove. The towel is under the sink. On = sobre, in = en, under = debajo, next to = al lado de, behind = detrás.", [["The pot is next to the stove.", 'La olla está al lado de la estufa.', 'next to'], ["The cup is on the table.", 'La taza está sobre la mesa.', 'on the table']], ["La taza está sobre el estante: The cup is ____ the shelf.", 'on', 'in / at', "Sobre una superficie se dice on."])
		],
		remember: ["faucet, trash can, stove, cabinet: americano.", "a / an por el sonido; some bread.", "on, in, under, next to."]
	}),

	fill('en_a1_2_countable', "Contables e incontables: some y any", {
		covers: ['en12.countable'],
		hook: "En español «un pan» está bien. En inglés a bread es un error: bread no se cuenta.",
		intro: "Algunas cosas se cuentan (an apple, two apples) y otras no (rice, water, bread, money, information). Las contables tienen plural y llevan a o an en singular. Las incontables no tienen plural, no llevan a ni an y no se cuentan directamente con un número. Para una cantidad no concreta usa some en afirmativas y en ofrecimientos (I have some rice, Would you like some tea?) y any en negativas y preguntas (I don't have any milk, Do you have any eggs?).",
		tips: [
			rule("¿Contable o incontable?", "Contables: an apple, two apples, a friend, three friends. Incontables: rice, water, bread, milk, money, information, advice, homework, news. Con las incontables no hay plural: «informations», «advices» y «homeworks» son errores. En español muchas sí se cuentan: «noticias», «consejos», «deberes».", [["I have two apples.", 'Tengo dos manzanas.', 'two apples'], ["I need some information.", 'Necesito información.', 'some information']], ["Información es ____.", 'information', 'informations / an information', "Information no tiene plural ni a/an."], { visual: pairs('contable (se cuenta)', 'incontable (no se cuenta)', [['an apple, two apples', 'rice'], ['a friend, three friends', 'water, milk, bread'], ['an egg, six eggs', 'money, information'], ['a tomato, tomatoes', 'advice, homework, news']], 'Las incontables nunca llevan a ni -s.') }),
			rule("a / an y some", "A / an solo con contables en singular: a book. Some con contables en plural (some eggs) y con incontables (some rice, some water). Some significa «un poco de» o «unos»; en español suele omitirse, en inglés es habitual ponerlo.", [["I have an egg and some rice.", 'Tengo un huevo y un poco de arroz.', 'an egg,some rice'], ["She has some friends in Miami.", 'Ella tiene amigos en Miami.', 'some friends']], ["Quiero arroz: I want ____ rice.", 'some', 'a / an', "Rice es incontable: some rice."]),
			rule("any: negativas y preguntas", "En negativas y preguntas se usa any: I don't have any milk. Do you have any eggs? There isn't any bread. En ofrecimientos y peticiones se usa some: Would you like some tea? Can I have some water? Any no va en una afirmativa simple.", [["I don't have any milk.", 'No tengo leche.', "don't have any"], ["Do you have any eggs?", '¿Tienes huevos?', 'any eggs']], ["No tengo dinero: I don't have ____ money.", 'any', 'some / a', "En una negativa se usa any."], { visual: pairs('some', 'any', [['I have some rice.', "I don't have any rice."], ['There is some milk.', 'Is there any milk?'], ['Would you like some tea?', "There aren't any eggs."]], 'Afirmativa: some. Negativa o pregunta: any.') }),
			rule("Medir lo incontable", "Para contar una incontable, usa un recipiente o una medida y of: a glass of water, a cup of coffee, a slice of bread, a piece of advice, a bottle of milk. Entonces sí puedes decir two glasses of water.", [["A glass of water, please.", 'Un vaso de agua, por favor.', 'A glass of'], ["I need a piece of advice.", 'Necesito un consejo.', 'a piece of']], ["Un consejo = a ____ of advice.", 'piece', 'part / slice', "Para información y consejos: a piece of."])
		],
		remember: ["Contables: a/an y plural. Incontables: rice, water, bread, money, information, advice, homework, news.", "some en afirmativas y ofrecimientos; any en negativas y preguntas.", "a glass of water, a piece of advice."],
		vocab: `rice = arroz
water = agua
milk = leche
bread = pan
money = dinero
information = información
advice = consejos
homework = deberes
news = noticias
an apple = manzana
an egg = huevo
a banana = plátano
a cookie = galleta
a tomato = tomate
a friend = amigo`,
		table: { columns: ['', 'Afirmativa', 'Negativa', 'Pregunta'], rows: [['contable singular', 'I have an apple.', "I don't have an apple.", 'Do you have an apple?'], ['contable plural', 'I have some apples.', "I don't have any apples.", 'Do you have any apples?'], ['incontable', 'I have some rice.', "I don't have any rice.", 'Do you have any rice?']] },
		context: ["I need some milk and some eggs. Do you have any rice? No, I don't have any rice, but I have some bread. We need to buy some more.", "Necesito leche y huevos. ¿Tienes arroz? No, no tengo arroz, pero tengo pan. Tenemos que comprar más."],
		mistakes: [["I need an information.", "I need some information.", "Information es incontable: no lleva an."], ["She gives me many advices.", "She gives me a lot of advice.", "Advice no tiene plural."], ["I don't have some money.", "I don't have any money.", "En una negativa se usa any."]],
		s: `I have ____ apple. | an | a, two, any | Tengo una manzana. | Apple empieza con sonido de vocal: an apple.
She wants ____ rice. | some | a, an, one | Ella quiere arroz. | Rice es incontable: some rice.
There isn't ____ milk. | any | some, a, an | No hay leche. | En una negativa se usa any.
Do you have ____ eggs? | any | a, an, one | ¿Tienes huevos? | En una pregunta con plural se usa any.
I need ____ information. | some | a, an, two | Necesito información. | Information es incontable: some information.
We have ____ bananas. | some | a, an, one | Tenemos plátanos. | Plural afirmativo: some bananas.
She doesn't have ____ money. | any | some, a, an | Ella no tiene dinero. | En una negativa se usa any.
Would you like ____ cookies? | some | a, an, one | ¿Quieres galletas? | En un ofrecimiento se usa some.
He has ____ umbrella. (one) | an | a, two, any | Él tiene un paraguas. | Umbrella empieza con sonido de vocal: an umbrella.
I don't have ____ brothers. | any | some, a, an | No tengo hermanos. | En una negativa se usa any.
There is ____ water in the bottle. | some | a, an, many | Hay agua en la botella. | Water es incontable y la frase es afirmativa: some water.
Is there ____ milk in the fridge? | any | a, an, one | ¿Hay leche en el refrigerador? | En una pregunta se usa any.
I buy ____ bread every day. | some | a, an, many | Compro pan todos los días. | Bread es incontable: some bread.
Can I have ____ water, please? | some | a, an, many | ¿Puedo tomar agua, por favor? | En una petición se usa some.
I don't need ____ help. | any | some, a, an | No necesito ayuda. | En una negativa se usa any.
They don't have ____ children. | any | some, a, an | No tienen hijos. | En una negativa se usa any.
Is there ____ apple in the bag? (one) | an | a, two, any | ¿Hay una manzana en la bolsa? | Apple empieza con sonido de vocal: an apple.
She gives me good ____. | advice | advices, advises, an advice | Ella me da buenos consejos. | Advice es incontable: no lleva -s ni an.
I have a lot of ____. (deberes) | homework | homeworks, a homework, homeworking | Tengo mucha tarea. | Homework es incontable: no lleva -s.
I have good ____. (noticias) | news | new, newses, a news | Tengo buenas noticias. | News es incontable aunque acabe en -s.
There are ____ tomatoes on the table. | some | a, an, any | Hay tomates sobre la mesa. | Plural afirmativo: some tomatoes.`
	}),

	fill('en_a1_2_quantity', 'How much, how many, a lot of, a little, a few', {
		covers: ['en12.quantity'],
		hook: "«Cuánto» y «cuántos» tienen dos palabras en inglés: how much para lo incontable y how many para lo contable.",
		intro: "En español «cuánto» y «cuántos» cambian según el género y el número. En inglés la diferencia está en lo que cuentas: how many con cosas que se cuentan en plural (How many eggs?) y how much con las que no se cuentan (How much water?). How much también pregunta el precio: How much is it? Para decir «mucho», en afirmativas se usa a lot of con las dos; en negativas y preguntas, much y many. Para «un poco» se usa a little con incontables y a few con contables.",
		tips: [
			rule("How many, how much", "How many + plural contable: How many eggs? How many people? How much + incontable: How much milk? How much time? How much también pregunta el precio: How much is this shirt? (singular), How much are the shoes? (plural).", [["How many eggs do you want?", '¿Cuántos huevos quieres?', 'How many'], ["How much is this shirt?", '¿Cuánto cuesta esta camisa?', 'How much']], ["¿Cuánta agua bebes? How ____ water do you drink?", 'much', 'many / long', "Water es incontable: how much."], { visual: pairs('how many (se cuenta)', 'how much (no se cuenta)', [['How many eggs?', 'How much milk?'], ['How many people?', 'How much time?'], ['How many books?', 'How much money?'], ['How many days?', 'How much is it? (precio)']], 'Plural contable · incontable o precio.') }),
			rule("a lot of, much, many", "En afirmativas usa a lot of con contables e incontables: I have a lot of friends, I drink a lot of water. En negativas y preguntas, usa many con contables y much con incontables: I don't have many friends. Do you drink much water? No se dice «I have much friends».", [["I have a lot of friends.", 'Tengo muchos amigos.', 'a lot of'], ["I don't have much time.", 'No tengo mucho tiempo.', 'much time']], ["Hay mucha gente: There are ____ people.", 'a lot of', 'much / a much', "En una afirmativa se usa a lot of."], { trap: "No se dice «I have much money» en afirmativas: I have a lot of money." }),
			rule("a little, a few", "A little + incontable (un poco de): a little sugar, a little time. A few + plural contable (unos pocos): a few eggs, a few friends. Si quitas el a (little, few) significa «casi nada, casi ninguno». Con a es algo positivo.", [["I want a little sugar.", 'Quiero un poco de azúcar.', 'a little sugar'], ["I have a few friends here.", 'Tengo unos pocos amigos aquí.', 'a few friends']], ["Unos pocos huevos: a ____ eggs.", 'few', 'little / much', "Eggs es plural contable: a few."], { visual: { kind: 'scale', low: 'nada', high: 'mucho', points: [{ at: 6, de: 'none', en: 'ninguno' }, { at: 30, de: 'a little / a few', en: 'un poco / unos pocos' }, { at: 60, de: 'some', en: 'algo, unos' }, { at: 92, de: 'a lot of', en: 'mucho, muchos' }] } }),
			rule("Not much, not many", "Para «no mucho» en una negativa: I don't have much time. I don't eat many cookies. Para «ninguno»: I don't have any. Y en la respuesta a How many …? basta con el número: How many do you want? — Three.", [["I don't eat many cookies.", 'No como muchas galletas.', "don't eat many"], ["How many do you want? — Three.", '¿Cuántos quieres? — Tres.', 'How many']], ["No tengo mucho tiempo: I don't have ____ time.", 'much', 'many / a few', "Time es incontable: much time."])
		],
		remember: ["how many + plural; how much + incontable o precio.", "a lot of en afirmativas; much / many en negativas y preguntas.", "a little + incontable; a few + contable."],
		vocab: `how much = cuánto
how many = cuántos
a lot of = mucho, muchos
a little = un poco
a few = unos pocos
time = tiempo
sugar = azúcar
people = gente
a friend = amigo
a book = libro
a shirt = camisa
a shoe = zapato
a cookie = galleta
a family = familia`,
		table: { columns: ['Cantidad', 'Con contables', 'Con incontables'], rows: [['pregunta', 'How many eggs?', 'How much milk?'], ['mucho (afirm.)', 'a lot of eggs', 'a lot of milk'], ['mucho (neg./preg.)', "I don't have many eggs.", "I don't have much milk."], ['un poco', 'a few eggs', 'a little milk']] },
		context: ["How many eggs do you need? — A few. How much milk? — Just a little. We don't have much time, so please buy a lot of fruit and a few eggs.", "¿Cuántos huevos necesitas? — Unos pocos. ¿Cuánta leche? — Solo un poco. No tenemos mucho tiempo, así que compra mucha fruta y unos pocos huevos."],
		mistakes: [["How much eggs do you want?", "How many eggs do you want?", "Eggs es contable en plural: how many."], ["I have much friends.", "I have a lot of friends.", "En afirmativas se usa a lot of, no much."], ["I want a few sugar.", "I want a little sugar.", "Sugar es incontable: a little."]],
		s: `How ____ eggs do you want? | many | much, some, any | ¿Cuántos huevos quieres? | Eggs es contable en plural: how many.
How ____ water do you drink? | much | many, some, any | ¿Cuánta agua bebes? | Water es incontable: how much.
I have ____ friends in Chicago. (muchos) | a lot of | much, a little, any | Tengo muchos amigos en Chicago. | En una afirmativa con plural se usa a lot of.
I drink ____ coffee. (100 cups a week) | a lot of | many, a few, any | Bebo mucho café. (cien tazas a la semana) | En una afirmativa con incontable se usa a lot of.
I have ____ friends in Miami. (only two or three) | a few | a little, much, any | Tengo unos pocos amigos en Miami. | Friends es contable en plural: a few.
Add ____ sugar, please. (un poco) | a little | a few, many, any | Añade un poco de azúcar, por favor. | Sugar es incontable: a little.
We don't have ____ time. | much | many, a few, a | No tenemos mucho tiempo. | En una negativa con incontable se usa much.
Do you have ____ brothers or sisters? | many | much, a little, a | ¿Tienes muchos hermanos? | En una pregunta con plural contable: many.
How ____ is this shirt? It's $20. | much | many, long, old | ¿Cuánto cuesta esta camisa? Son 20 dólares. | Para preguntar el precio: How much is it?
How ____ people are in your family? | many | much, some, any | ¿Cuántas personas hay en tu familia? | People es plural contable: how many.
There are ____ people at the party. (muchísima) | a lot of | much, a little, a | Hay mucha gente en la fiesta. | En una afirmativa se usa a lot of.
There is ____ milk in the fridge. (just a bit) | a little | a few, many, a lot | Hay un poco de leche en el refrigerador. | Milk es incontable: a little.
I have ____ questions. (two or three) | a few | a little, much, a | Tengo unas pocas preguntas. | Questions es contable en plural: a few.
She doesn't eat ____ meat. | much | many, a few, a | Ella no come mucha carne. | En una negativa con incontable se usa much.
He doesn't have ____ friends here. | many | much, a little, a | Él no tiene muchos amigos aquí. | En una negativa con plural contable se usa many.
How ____ does it cost? | much | many, long, far | ¿Cuánto cuesta? | Para preguntar el precio: How much …?
There are ____ apples on the table. (three or four) | a few | a little, much, a | Hay unas pocas manzanas sobre la mesa. | Apples es contable en plural: a few.
I have ____ money. (just a little) | a little | a few, many, a lot | Tengo un poco de dinero. | Money es incontable: a little.
We eat ____ rice. (mucho) | a lot of | many, a few, a | Comemos mucho arroz. | En una afirmativa con incontable se usa a lot of.
Do you drink ____ water? | much | many, a few, a | ¿Bebes mucha agua? | En una pregunta con incontable se usa much.
How ____ days are in a week? | many | much, a little, any | ¿Cuántos días hay en una semana? | Days es contable en plural: how many.`
	}),

	hunt('en_a1_2_hunt_supermarket', "El supermercado", 'quest_a1_2_suchbild_supermarkt', spots(`a shelf = estante
a freezer = congelador @ chest freezer
a conveyor belt = cinta transportadora
a shopping cart = carrito de la compra @ shopping trolley
a bucket = cubo
a bunch of flowers = ramo de flores
a shopping basket = cesta de la compra
a cash register = caja registradora @ till
a paper bag = bolsa de papel
some chocolate = chocolate
a scale = báscula @ scales
a cake = pastel, tarta
a croissant = cruasán
some wine = vino
some milk = leche
some juice = zumo, jugo
an egg carton = cartón de huevos @ egg box
some toilet paper = papel higiénico
a roast chicken = pollo asado
a sausage = salchicha
some cheese = queso
a present = regalo
some ice cream = helado
a steak = filete
some fish = pescado
a pineapple = piña
a banana = plátano, banana
a pumpkin = calabaza
a tomato = tomate
a melon = melón
a cucumber = pepino
some lettuce = lechuga`), {
		covers: ['en12.vocabulary', 'en12.countable', 'en12.quantity'],
		hook: "Un supermercado lleno de comida: encuentra el pollo asado, la caja y la piña.",
		intro: "Una búsqueda en un supermercado concurrido, con la comida que pides y compras en este nivel y las palabras de la tienda: shopping cart, cash register, scale. La pregunta dice «Find some cheese.» y tú tocas el objeto en el dibujo. Cada acierto deja una marca. Cuando aciertas una ronda, desaparece el artículo y eliges a, an o some tú mismo. Fíjate en lo que se cuenta (a tomato) y en lo que no (some milk, some cheese).",
		tips: [
			rule("a tomato, some milk", "Las cosas que se cuentan llevan a o an: a tomato, a banana, a pineapple. Lo que no se cuenta lleva some: some milk, some cheese, some fish, some wine. Para contar lo incontable, usa un recipiente: a bottle of wine, a carton of milk, a piece of cheese.", [["I want a tomato and some cheese.", 'Quiero un tomate y queso.', 'a tomato,some cheese'], ["Two bottles of wine, please.", 'Dos botellas de vino, por favor.', 'bottles of wine']], ["____ milk", 'some', 'a / an', "Milk es incontable: some milk."]),
			rule("Palabras de la tienda", "En EE. UU. se dice shopping cart (en inglés británico: trolley), cash register o checkout (till) y scale (scales). Pones la comida en el cart, la pesas en la scale y pagas en el checkout.", [["I put the apples in the cart.", 'Pongo las manzanas en el carrito.', 'cart'], ["I pay at the checkout.", 'Pago en la caja.', 'checkout']], ["Pago en el ____. (caja)", 'checkout', 'shelf / bucket', "Se paga en el checkout o cash register."], { visual: pairs('inglés americano', 'inglés británico', [['shopping cart', 'trolley'], ['cash register', 'till'], ['scale', 'scales'], ['paper bag', 'carrier bag']], 'En este curso: la columna de la izquierda.') }),
			rule("How much is it?", "Para el precio: How much is it? (una cosa), How much are they? (varias). Respuestas: It's two dollars. They're three dollars. Si preguntas la cantidad: How many do you want? — Six. How much do you want? — A little.", [["How much are the tomatoes?", '¿Cuánto cuestan los tomates?', 'How much are'], ["They're three dollars.", 'Cuestan tres dólares.', "They're three dollars"]], ["¿Cuánto cuestan las manzanas? How much ____ the apples?", 'are', 'is / does', "Apples es plural: how much are."])
		],
		remember: ["a tomato, a banana; some milk, some cheese.", "shopping cart, cash register, scale.", "How much is it? How much are they?"]
	}),

	read('en_a1_2_read_market', 'A market under the trains', {
		covers: ['en12.countable', 'en12.quantity', 'en12.food'],
		hook: "En Filadelfia hay un mercado debajo de una vieja estación de tren. Los trenes se fueron; los puestos siguen ahí.",
		intro: "Reading Terminal Market, en Filadelfia, tiene más de cien años y está debajo de una antigua estación: los trenes llegaban al piso de arriba. Hoy hay unos ochenta puestos, entre ellos los de familias amish que venden huevos, mantequilla y pretzels calientes. Todo lo que cuenta el texto es verdad, y alrededor hay un visitante inventado, Dan, con poco tiempo y mucha hambre. Lee primero para ver qué se vende y después para apuntar las cantidades: a lot of, a few, much, many.",
		tips: [
			rule("Palabras del mercado", "A stall es un puesto del mercado; a line, la fila de gente que espera; fresh, fresco; a pie, una tarta con masa; a pretzel, un pan en forma de lazo. Muchas palabras te recuerdan al español: market, station, family, technology. Y ojo: sell es vender, no «sellar».", [["They sell eggs, butter, and pies.", 'Venden huevos, mantequilla y tartas.', 'sell'], ["There is a long line at every stall.", 'Hay una fila larga en cada puesto.', 'a long line']], ["A long line es…", 'una fila larga', 'una línea de tren / un puesto grande', "Aquí line es la fila de gente que espera."]),
			rule("Cantidades", "More than a hundred years old = más de cien años. About eighty stalls = unos ochenta puestos. A lot of visitors = muchos visitantes. Much va con lo que no se cuenta (much time) y a few con lo que sí (a few pretzels). Lee las cantidades con calma: son la mitad de la historia.", [["It is more than a hundred years old.", 'Tiene más de cien años.', 'more than a hundred'], ["He wants a few pretzels.", 'Quiere unos pocos pretzels.', 'a few']], ["About eighty stalls = ____ ochenta puestos.", 'unos', 'más de / solo', "About delante de un número = unos, más o menos."], { visual: { kind: 'scale', low: 'pocos', high: 'muchísimos', points: [{ at: 10, de: 'a few', en: 'unos pocos' }, { at: 40, de: 'some', en: 'algunos' }, { at: 70, de: 'a lot of', en: 'muchos' }, { at: 95, de: 'thousands of', en: 'miles de' }] } }),
			rule("There is, there are, there aren't", "El texto dice There is a long line y There are about eighty stalls. There is para uno o para algo incontable; there are para varios. En negativo, con any: There aren't any trains. Para describir un lugar, es lo primero que se usa.", [["There are about eighty stalls.", 'Hay unos ochenta puestos.', 'There are'], ["There aren't any trains.", 'No hay ningún tren.', "There aren't any"]], ["Hay muchos puestos: ____ many stalls.", 'There are', 'There is / It is', "Stalls es plural: There are."])
		],
		remember: ["a stall, a line, to sell, a pie, a pretzel.", "more than a hundred, about eighty, a lot of, a few.", "There is + uno; there are + varios; there aren't any."],
		exam: EXAM_READ,
		vocab: `a market = mercado
a stall = puesto
a visitor = visitante
fresh = fresco
a pretzel = pretzel (pan en forma de lazo)
a pie = tarta, pay
butter = mantequilla
honey = miel
a line = fila, cola
the country = el campo
to sell = vender
to belong to = pertenecer a
to miss a train = perder un tren
in the past = antes, en el pasado
still = todavía`,
		passageTitle: 'A market under the trains',
		text: `Reading Terminal Market is in Philadelphia, and it is more than a hundred years old. The market is under an old train station: in the past, trains arrived on the floor above the stalls. Today there aren't any trains, but there are about eighty stalls and a lot of hungry visitors.

You can buy fresh bread, cheese, fish, flowers, honey, and a lot of sandwiches. Some stalls belong to Amish families from the country. They sell eggs, butter, pies, and warm pretzels. At home these families don't use much technology, and their stalls are always closed on Sundays.

One ice cream stand is very special. It is from the first days of the market, and the same family still sells ice cream there.

Dan is a visitor from Texas. He doesn't have much time: his train leaves in an hour. He wants a few pretzels and some ice cream, but there is a long line at every stall. "How many pretzels?" the girl at the Amish stall asks. "Six, please," Dan says. Then he looks at the pies. "And how much is an apple pie?"

Dan misses his train, but he isn't sad. There is another train in an hour, and he has a lot of pie.`,
		tr: `Reading Terminal Market está en Filadelfia y tiene más de cien años. El mercado está debajo de una vieja estación de tren: antes, los trenes llegaban al piso de arriba de los puestos. Hoy no hay ningún tren, pero hay unos ochenta puestos y muchos visitantes con hambre.

Puedes comprar pan fresco, queso, pescado, flores, miel y muchos sándwiches. Algunos puestos pertenecen a familias amish del campo. Venden huevos, mantequilla, tartas y pretzels calientes. En casa, estas familias no usan mucha tecnología, y sus puestos siempre están cerrados los domingos.

Un puesto de helados es muy especial. Es de los primeros días del mercado, y la misma familia todavía vende helado allí.

Dan es un visitante de Texas. No tiene mucho tiempo: su tren sale en una hora. Quiere unos pocos pretzels y un poco de helado, pero hay una fila larga en cada puesto. «¿Cuántos pretzels?», pregunta la chica del puesto amish. «Seis, por favor», dice Dan. Luego mira las tartas. «¿Y cuánto cuesta una tarta de manzana?»

Dan pierde su tren, pero no está triste. Hay otro tren en una hora, y tiene mucha tarta.`,
		q: `Where is Reading Terminal Market? | in Texas | in Chicago | *in Philadelphia || «Reading Terminal Market is in Philadelphia.» || ¿Dónde está Reading Terminal Market?
How old is the market? | thirty years old | *more than a hundred years old | ten years old || «It is more than a hundred years old.» || ¿Cuántos años tiene el mercado?
Where is the market? | *under an old train station | next to an airport | in a park || «The market is under an old train station.» || ¿Dónde está el mercado?
Are there any trains above the market today? | Yes, a lot | Yes, a few | *No, there aren't any || «Today there aren't any trains.» || ¿Hay trenes encima del mercado hoy?
How many stalls are there? | about eight | *about eighty | about eight hundred || «There are about eighty stalls.» || ¿Cuántos puestos hay?
What can you buy at the market? | only fish | *bread, cheese, fish, flowers, and honey | only flowers || «You can buy fresh bread, cheese, fish, flowers, honey…» || ¿Qué puedes comprar en el mercado?
Where are the Amish families from? | from Texas | from the city | *from the country || «Amish families from the country.» || ¿De dónde son las familias amish?
What do the Amish stalls sell? | fish and flowers | *eggs, butter, pies, and pretzels | ice cream || «They sell eggs, butter, pies, and warm pretzels.» || ¿Qué venden los puestos amish?
When are the Amish stalls closed? | on Saturdays | in the morning | *on Sundays || «Their stalls are always closed on Sundays.» || ¿Cuándo están cerrados los puestos amish?
Why is one ice cream stand special? | It is free | *It is from the first days of the market | It is very big || «It is from the first days of the market.» || ¿Por qué es especial un puesto de helados?
How much time does Dan have? | a lot of time | two days | *not much: an hour || «He doesn't have much time: his train leaves in an hour.» || ¿Cuánto tiempo tiene Dan?
What does Dan want at first? | a salmon | *a few pretzels and some ice cream | a lot of cheese || «He wants a few pretzels and some ice cream.» || ¿Qué quiere Dan al principio?
What is the problem? | The stalls are closed | Dan has no money | *There is a long line at every stall || «There is a long line at every stall.» || ¿Cuál es el problema?
How many pretzels does Dan buy? | two | *six | sixteen || «"Six, please," Dan says.» || ¿Cuántos pretzels compra Dan?
Why isn't Dan sad at the end? | He doesn't like trains | He is at home | *There is another train, and he has a lot of pie || «There is another train in an hour, and he has a lot of pie.» || ¿Por qué no está triste Dan al final?`
	}),

	fill('en_a1_2_present_continuous', "Presente continuo", {
		covers: ['en12.present-continuous'],
		hook: "«¿Qué haces?» puede ser dos preguntas en inglés: What do you do? es tu trabajo; What are you doing? es lo que haces ahora.",
		intro: "Para hablar de lo que ocurre ahora mismo, el inglés usa el presente continuo: am, is o are + el verbo en -ing. I am reading, she is cooking, they are playing. Las palabras que lo acompañan son now, right now, at the moment, y Look! o Listen! En español dices «leo» o «estoy leyendo» y se entienden igual; en inglés I read es una costumbre y I'm reading es ahora. El negativo es isn't o aren't + -ing; la pregunta pone to be primero: Are you working?",
		tips: [
			rule("am / is / are + -ing", "Se forma con to be y el verbo en -ing: I am working, you are working, she is working. En la lengua hablada: I'm working, she's working, they're working. Con el -ing se aplican las reglas de ortografía que ya conoces: make → making, run → running.", [["I'm reading a book.", 'Estoy leyendo un libro.', "I'm reading"], ["She is cooking now.", 'Ella está cocinando ahora.', 'is cooking']], ["Ella está cocinando: She ____ now.", 'is cooking', 'cooks / is cook', "Ahora mismo: is + verbo en -ing."], { visual: people({ 'to be': 'am are is are are are', '+ verbo -ing': 'working working working working working working' }, [2]) }),
			rule("Palabras de tiempo", "El presente continuo se usa con now, right now, at the moment, today (solo hoy) y con Look! y Listen! Si la acción es una costumbre (every day, always), se usa el presente simple. Cuando oyes now o Look!, piensa en -ing.", [["Look! It's raining.", '¡Mira! Está lloviendo.', "It's raining"], ["They are playing right now.", 'Ellos están jugando ahora mismo.', 'right now']], ["¡Escucha! Alguien ____ en la puerta. (knock)", 'is knocking', 'knocks / knocking', "Listen! indica ahora: is knocking."], { visual: { kind: 'timeline', axis: { start: 'before', end: 'after', now: 'now' }, marks: [{ at: -1.8, label: 'every day', de: 'I read.' }, { at: 0, label: 'right now', de: "I'm reading." }, { at: 1.8, label: 'every day', de: 'I read.' }] } }),
			rule("Negativas y preguntas", "Para negar: I'm not working, she isn't working, they aren't working. Para preguntar, to be va primero: Are you working? Is she cooking? What are you doing? Respuestas cortas: Yes, I am. / No, she isn't. Nunca con do.", [["She isn't working today.", 'Ella no trabaja hoy.', "isn't working"], ["Are you listening to me?", '¿Me estás escuchando?', 'Are you listening']], ["¿Está durmiendo? ____ he sleeping?", 'Is', 'Does / Do', "Se pregunta con to be: Is he sleeping?"]),
			rule("What are you doing?", "What do you do? pregunta por tu trabajo: ¿a qué te dedicas? What are you doing? pregunta por lo que haces ahora mismo. Los hispanohablantes confunden las dos, porque en español «¿qué haces?» sirve para las dos.", [["What do you do? — I'm a nurse.", '¿A qué te dedicas? — Soy enfermera.', 'What do you do'], ["What are you doing? — I'm cooking.", '¿Qué haces? — Estoy cocinando.', 'What are you doing']], ["Al teléfono: «What ____ you doing?»", 'are', 'do / does', "Lo que haces ahora: What are you doing?"], { trap: "What do you do? es «¿a qué te dedicas?». Si quieres saber qué haces ahora, di What are you doing?" })
		],
		remember: ["am / is / are + verbo en -ing: now, right now, Look!", "I'm not working. Are you working? Yes, I am.", "What do you do? = trabajo. What are you doing? = ahora."],
		vocab: `now = ahora
right now = ahora mismo
at the moment = en este momento
to rain = llover
to snow = nevar
to sleep = dormir
to listen = escuchar
to knock = llamar a la puerta
to wash = lavar
to brush = cepillar
to sit = estar sentado
a baby = bebé
a letter = carta
a bench = banco (del parque)`,
		table: { columns: ['', 'Afirmativo', 'Negativo', 'Pregunta'], rows: [['I', "I'm working", "I'm not working", 'Am I working?'], ['you / we / they', "They're working", "They aren't working", 'Are they working?'], ['he / she / it', "She's working", "She isn't working", 'Is she working?']] },
		context: ["Hi, Ana! What are you doing? — I'm cooking dinner. My brother is watching TV, and the dogs are sleeping. Listen! It's raining.", "¡Hola, Ana! ¿Qué estás haciendo? — Estoy cocinando. Mi hermano está viendo la tele y los perros están durmiendo. ¡Escucha! Está lloviendo."],
		mistakes: [["I reading a book now.", "I'm reading a book now.", "Falta to be: am / is / are + -ing."], ["Do you listening to me?", "Are you listening to me?", "El presente continuo se pregunta con to be, no con do."], ["She is makeing dinner.", "She is making dinner.", "Make acaba en -e: se quita, making."]],
		s: `I ____ a book right now. (read) | am reading / 'm reading | read, reads, am read | Estoy leyendo un libro ahora mismo. | Right now pide presente continuo: am reading.
She ____ dinner now. (cook) | is cooking / 's cooking | cooks, is cook, cooking | Ella está preparando la cena ahora. | Now pide presente continuo: is cooking.
They ____ soccer in the park now. (play) | are playing / 're playing | play, plays, is playing | Ellos están jugando al fútbol en el parque ahora. | Con they se usa are: are playing.
We ____ to music right now. (listen) | are listening / 're listening | listen, is listening, listens | Estamos escuchando música ahora mismo. | Con we se usa are: are listening.
He ____ his car at the moment. (wash) | is washing / 's washing | washes, washing, is wash | Él está lavando su carro en este momento. | At the moment pide presente continuo: is washing.
Look! It ____ outside. (rain) | is raining / 's raining | rains, is rain, raining | ¡Mira! Está lloviendo fuera. | Look! indica ahora: is raining.
The kids ____ now. They are very quiet. (sleep) | are sleeping / 're sleeping | sleeps, sleep, is sleeping | Los niños están durmiendo ahora. Están muy callados. | Con the kids (they) se usa are: are sleeping.
I ____ TV right now. I'm busy. (not watch) | am not watching / 'm not watching | don't watch, not watching, isn't watching | No estoy viendo la tele ahora mismo. Estoy ocupado. | El negativo del continuo: am not watching.
My brother ____ now. He is on vacation. (not work) | isn't working / is not working / 's not working | doesn't work, not working, isn't work | Mi hermano no trabaja ahora. Está de vacaciones. | El negativo del continuo con he: isn't working.
____ you listening to me? | Are | Do, Is, Does | ¿Me estás escuchando? | El continuo se pregunta con to be: Are you listening?
____ she working today? | Is | Does, Are, Do | ¿Está trabajando hoy? | Con she se usa Is: Is she working?
What ____ you doing right now? | are | do, is, does | ¿Qué estás haciendo ahora mismo? | Right now pide to be: What are you doing?
Where ____ they going? | are | do, is, does | ¿Adónde van? | Con they se usa are: Where are they going?
Is he sleeping? — No, he ____. | isn't / is not / 's not | doesn't, not, aren't | ¿Está durmiendo? — No. | La respuesta corta con to be: No, he isn't.
Are you studying? — Yes, I ____. | am | do, is, are | ¿Estás estudiando? — Sí. | La respuesta corta con I: Yes, I am.
____ the dog barking? | Is | Are, Do, Does | ¿Está ladrando el perro? | The dog es it: Is the dog barking?
We ____ dinner right now. (have) | are having / 're having | have, has, is having | Estamos cenando ahora mismo. | Have acaba en -e: se quita, having.
She ____ a letter now. (write) | is writing / 's writing | writes, is write, is writting | Ella está escribiendo una carta ahora. | Write acaba en -e: se quita, writing.
They ____ on the bench now. (sit) | are sitting / 're sitting | sit, are siting, sits | Ellos están sentados en el banco ahora. | Vocal corta + consonante: se duplica la t, sitting.
I ____ my teeth at the moment. (brush) | am brushing / 'm brushing | brush, brushes, am brush | Me estoy cepillando los dientes en este momento. | At the moment pide continuo: am brushing.`
	}),

	fill('en_a1_2_simple_or_continuous', "¿Presente simple o continuo?", {
		covers: ['en12.simple-or-continuous'],
		hook: "«Trabajo en un banco» y «trabajo en un banco ahora mismo» son la misma frase en español. En inglés son dos.",
		intro: "Los dos presentes tienen trabajos distintos. El simple habla de costumbres y hechos: I drink coffee every day, she lives in Miami. El continuo habla de lo que pasa ahora o en este momento: I'm drinking coffee right now. Las palabras de tiempo deciden: every day, always, on Mondays piden el simple; now, right now, at the moment, Look! piden el continuo. Y hay verbos de estado (know, like, love, want, need, have) que casi nunca van en continuo: «I'm knowing» es un error.",
		tips: [
			rule("¿Costumbre o ahora?", "Si es una costumbre o un hecho que siempre es verdad: presente simple (I get up at 7:00. She lives in Miami). Si pasa en este momento: presente continuo (I'm getting up now. She's cooking). Con every day y on Mondays piensa en simple; con now y Look!, en continuo.", [["I drink coffee every day.", 'Tomo café todos los días.', 'drink coffee every day'], ["I'm drinking coffee now.", 'Estoy tomando café ahora.', "I'm drinking"]], ["Cada mañana: I ____ coffee every morning.", 'drink', 'am drinking / drinking', "Every morning es una costumbre: presente simple."], { visual: pairs('presente simple (costumbre)', 'presente continuo (ahora)', [['I work every day.', "I'm working now."], ['She cooks on Sundays.', "She's cooking right now."], ['They play on Fridays.', "They're playing at the moment."]], 'Una costumbre · lo que pasa ahora.') }),
			rule("Verbos de estado", "Verbos de estado: know, like, love, hate, want, need, have (tener), understand, believe. Casi nunca van en continuo, ni siquiera con now: I know the answer, I want a coffee, I like pizza. «I'm knowing» y «I'm wanting» son errores.", [["I know the answer.", 'Sé la respuesta.', 'know'], ["She wants a coffee now.", 'Ella quiere un café ahora.', 'wants']], ["Quiero un café ahora: I ____ a coffee now.", 'want', "am wanting / wanting", "Want es un verbo de estado: nunca en continuo."], { trap: "Aunque diga now, con know, like, want, need y love no se usa -ing: I want, never «I'm wanting»." }),
			rule("What do you do? / What are you doing?", "What do you do? = ¿a qué te dedicas? (trabajo; es una situación fija). What are you doing? = ¿qué estás haciendo ahora? Las respuestas también cambian: I'm a teacher / I work in a bank frente a I'm cooking.", [["What do you do? — I work in a bank.", '¿A qué te dedicas? — Trabajo en un banco.', 'What do you do'], ["What are you doing? — I'm cooking.", '¿Qué haces? — Estoy cocinando.', 'What are you doing']], ["Ahora: What ____ you doing?", 'are', 'do / does', "Lo que haces ahora mismo: What are you doing?"]),
			rule("Palabras que deciden", "Simple: every day, always, usually, often, sometimes, never, on Mondays, in the morning. Continuo: now, right now, at the moment, Look!, Listen!, today (solo hoy), these days. Estas palabras son la pista: léelas antes de elegir.", [["She always walks to work.", 'Ella siempre va andando al trabajo.', 'always walks'], ["Look! She is walking now.", '¡Mira! Ella está caminando ahora.', 'is walking']], ["Todos los lunes: He ____ on Mondays.", 'works', 'is working / work', "On Mondays es una costumbre: presente simple."], { visual: pairs('palabra de tiempo', 'tiempo verbal', [['every day, always, usually', 'presente simple'], ['on Mondays, in the morning', 'presente simple'], ['now, right now, at the moment', 'presente continuo'], ['Look! Listen!', 'presente continuo']]) })
		],
		remember: ["Costumbre → simple (every day, always). Ahora → continuo (now, Look!).", "know, like, love, want, need, have: sin -ing.", "What do you do? = trabajo. What are you doing? = ahora."],
		vocab: `every day = todos los días
always = siempre
usually = normalmente
now = ahora
right now = ahora mismo
at the moment = en este momento
on Mondays = los lunes
to know = saber, conocer
to need = necesitar
to understand = entender
a nurse = enfermero
a bank = banco
a teacher = profesor`,
		table: { columns: ['Presente simple', 'Presente continuo'], rows: [['I work every day.', "I'm working now."], ['She cooks on Sundays.', "She's cooking right now."], ['We always eat at 7:00.', "We're eating at the moment."], ['I know the answer. (estado)', "(nunca «I'm knowing»)"]] },
		context: ["I usually work at home, but today I'm working at the office. What do you do? — I teach English. What are you doing now? — I'm reading. I know this book, and I like it.", "Normalmente trabajo en casa, pero hoy trabajo en la oficina. ¿A qué te dedicas? — Doy clases de inglés. ¿Qué haces ahora? — Estoy leyendo. Conozco este libro y me gusta."],
		mistakes: [["I'm wanting a coffee.", "I want a coffee.", "Want es un verbo de estado: no lleva -ing."], ["She is going to work every day by bus.", "She goes to work every day by bus.", "Every day es una costumbre: presente simple."], ["He works now at home.", "He's working at home now.", "Now pide presente continuo."]],
		s: `I ____ coffee every morning. (drink) | drink | am drinking, drinks, drinking | Tomo café todas las mañanas. | Every morning es una costumbre: presente simple.
I ____ coffee right now. (drink) | am drinking / 'm drinking | drink, drinks, drinking | Estoy tomando café ahora mismo. | Right now pide presente continuo.
She ____ to work by bus every day. (go) | goes | is going, go, going | Ella va al trabajo en autobús todos los días. | Every day es una costumbre: goes.
She ____ to the bus stop now. (walk) | is walking / 's walking | walks, walk, walking | Ella camina hacia la parada ahora. | Now pide presente continuo: is walking.
My father ____ the news every night. (watch) | watches | is watching, watch, watching | Mi padre ve las noticias todas las noches. | Every night es una costumbre: watches.
Shh! The baby ____. (sleep) | is sleeping / 's sleeping | sleeps, sleep, sleeping | ¡Chis! El bebé está durmiendo. | Shh! indica ahora: is sleeping.
Do you ____ this man? (know) | know | knowing, knows, are knowing | ¿Conoces a este hombre? | Know es un verbo de estado: Do you know …?
We ____ English on Tuesdays. (study) | study | are studying, studies, studing | Estudiamos inglés los martes. | On Tuesdays es una costumbre: study.
We ____ English right now. (study) | are studying / 're studying | study, studies, studying | Estamos estudiando inglés ahora mismo. | Right now pide presente continuo.
He ____ tea, not coffee. (like) | likes | is liking, like, liking | A él le gusta el té, no el café. | Like es un verbo de estado: likes.
Look! They ____. (dance) | are dancing / 're dancing | dance, dances, dancing | ¡Mira! Están bailando. | Look! indica ahora: are dancing.
He usually ____ at 7:00. (get up) | gets up | is getting up, get up, getting up | Normalmente se levanta a las 7:00. | Usually indica una costumbre: gets up.
I ____ a new phone. (want) | want | am wanting, wants, wanting | Quiero un teléfono nuevo. | Want es un verbo de estado: I want.
Where is Ana? — She ____ a shower right now. (take) | is taking / 's taking | takes, take, taking | ¿Dónde está Ana? — Se está duchando ahora mismo. | Right now pide presente continuo: is taking.
What do you ____? — I'm a nurse. | do | are doing, does, doing | ¿A qué te dedicas? — Soy enfermera. | Para preguntar la profesión: What do you do?
What are you doing? — I ____ lunch. (make) | am making / 'm making | make, makes, making | ¿Qué haces? — Estoy preparando el almuerzo. | La pregunta es por ahora: am making.
My sister ____ in London. She is from there. (live) | lives | live, living, is live | Mi hermana vive en Londres. Es de allí. | Un hecho permanente: lives.
He ____ a lot of coffee every day. (drink) | drinks | is drinking, drink, drinking | Él bebe mucho café todos los días. | Every day es una costumbre: drinks.
Listen! Someone ____ at the door. (knock) | is knocking / 's knocking | knocks, knock, knocking | ¡Escucha! Alguien llama a la puerta. | Listen! indica ahora: is knocking.
I ____ the answer. (know) | know | am knowing, knows, knowing | Sé la respuesta. | Know es un verbo de estado: I know.`
	}),

	listen('en_a1_2_listen_phone', 'What are you doing?', {
		covers: ['en12.present-continuous', 'en12.simple-or-continuous'],
		hook: "Sara llama a su hermano para preguntar qué hace. Él cocina, el perro come pan y ella está bajo la lluvia.",
		intro: "Sara llama por teléfono a su hermano Dan un sábado por la tarde. En una llamada lo primero que se pregunta es What are you doing? y se contesta con el presente continuo: I'm cooking, he's sitting, she's waiting. Oirás muchos verbos acabados en -ing y la palabra now. La conversación es inventada. Escúchala una vez para saber qué hace cada uno y una segunda vez para descubrir dónde está Sara de verdad.",
		tips: [
			rule("Una llamada", "Al teléfono se dice Hi, it's Sara (no «I am Sara») y se pregunta What are you doing? Si la otra persona está ocupada: Are you busy? Para despedirte: Talk to you later. Y para identificarte siempre It's + nombre.", [["Hi, it's Sara.", 'Hola, soy Sara.', "it's Sara"], ["What are you doing?", '¿Qué estás haciendo?', 'What are you doing']], ["Al teléfono: «Hi, ____ Sara.»", "it's", "I am / is", "Al teléfono te presentas con it's + nombre."], { trap: "Al teléfono no se dice «I am Sara» sino It's Sara." }),
			rule("What is happening?", "En la llamada oirás una serie de verbos en -ing que describen lo que pasa: I'm cooking, the sauce is boiling, the dog is eating. Apúntalos: cada uno dice quién hace qué. Con they usarás are, con he/she/it, is, con I, am.", [["The dog is eating my bread.", 'El perro está comiendo mi pan.', 'is eating'], ["I'm waiting outside.", 'Estoy esperando fuera.', "I'm waiting"]], ["El perro está ____ mi pan. (comer)", 'eating', 'eats / eat', "Is + verbo en -ing: is eating."], { visual: { kind: 'moves', moves: [{ label: 'Dan', de: ["I'm cooking dinner.", "I'm making spaghetti."] }, { label: 'the dog', de: ["He's sitting under the table.", "He's looking at me."] }, { label: 'Sara', de: ["I'm standing outside.", "It's raining. I'm waiting."] }] } }),
			rule("Reaccionar por teléfono", "Se reacciona con frases cortas: Really? (¿de verdad?), Are you joking? (¿estás bromeando?), Wait! (¡espera!), I'm coming! (¡ya voy!), Too late (demasiado tarde). Al teléfono ayudan mucho porque no ves la cara de la otra persona.", [["Are you joking?", '¿Estás bromeando?', 'Are you joking'], ["I'm coming!", '¡Ya voy!', "I'm coming"]], ["«¡Ya voy!» se dice…", "I'm coming!", "I come! / I'm go!", "Ya voy = I'm coming, en presente continuo."])
		],
		remember: ["Hi, it's Sara. What are you doing?", "I'm cooking; he's sitting; they're waiting: -ing.", "Really? Are you joking? I'm coming!"],
		exam: EXAM_LISTEN,
		vocab: `a brother = hermano
dinner = cena
spaghetti = espaguetis
a sauce = salsa
a dog = perro
a mess = desorden
a gift = regalo
a building = edificio
to boil = hervir
to wait = esperar
to joke = bromear
to hurry = darse prisa
wet = mojado
ready = listo
too late = demasiado tarde`,
		speakers: { Sara: 'female', Dan: 'male' },
		passageTitle: 'What are you doing?',
		text: `Sara: Hi, Dan! It's Sara. What are you doing?
Dan: Hi! I'm cooking dinner. I'm making spaghetti.
Sara: Spaghetti? You never cook!
Dan: I know. But today is special. My friend Lucy is coming tonight.
Sara: Oh, nice. Is she helping you?
Dan: No, she isn't here yet. I'm working alone, and the kitchen is a mess. The sauce is boiling, and the dog is eating my bread!
Sara: And what are you making for dessert?
Dan: Dessert? Lucy is bringing an apple pie.
Sara: Ha! What is the dog doing now?
Dan: He's sitting under the table, and he's looking at me.
Sara: Listen, Dan. I'm standing outside your building. Can you open the door?
Dan: What? Are you joking?
Sara: No. It's raining, and I'm waiting. I have a gift for you.
Sara: Dan, I'm getting wet! Are you opening the door or not?
Dan: Wait! I'm coming! I'm running to the door, but the dog is running too!
Sara: And please, no spaghetti for me. I'm not hungry.
Dan: Too late. It's ready.`,
		tr: `Sara: ¡Hola, Dan! Soy Sara. ¿Qué estás haciendo?
Dan: ¡Hola! Estoy preparando la cena. Estoy haciendo espaguetis.
Sara: ¿Espaguetis? ¡Tú nunca cocinas!
Dan: Ya lo sé. Pero hoy es un día especial. Mi amiga Lucy viene esta noche.
Sara: Qué bien. ¿Te está ayudando?
Dan: No, todavía no está aquí. Trabajo solo y la cocina es un desastre. La salsa está hirviendo y el perro se está comiendo mi pan.
Sara: ¿Y qué estás preparando de postre?
Dan: ¿Postre? Lucy trae una tarta de manzana.
Sara: ¡Ja! ¿Y qué está haciendo el perro ahora?
Dan: Está sentado bajo la mesa y me está mirando.
Sara: Escucha, Dan. Estoy de pie fuera de tu edificio. ¿Puedes abrir la puerta?
Dan: ¿Qué? ¿Estás bromeando?
Sara: No. Está lloviendo y estoy esperando. Tengo un regalo para ti.
Sara: ¡Dan, me estoy mojando! ¿Vas a abrir la puerta o no?
Dan: ¡Espera! ¡Ya voy! Estoy corriendo hacia la puerta, ¡pero el perro también está corriendo!
Sara: Y por favor, nada de espaguetis para mí. No tengo hambre.
Dan: Demasiado tarde. Ya está listo.`,
		q: `Who is calling? | Lucy | *Sara | the dog || «Hi, Dan! It's Sara.» || ¿Quién llama?
What is Dan doing? | sleeping | watching TV | *cooking dinner || «I'm cooking dinner.» || ¿Qué está haciendo Dan?
What is Dan making? | pizza | soup | *spaghetti || «I'm making spaghetti.» || ¿Qué está preparando Dan?
Why is Sara surprised? | Dan is sleeping | *Dan never cooks | Dan has no kitchen || «You never cook!» || ¿Por qué se sorprende Sara?
Who is coming tonight? | Sara | *Lucy | Dan's mother || «My friend Lucy is coming tonight.» || ¿Quién viene esta noche?
Is Lucy helping Dan now? | Yes, she is | *No, she isn't here yet | Yes, with the bread || «No, she isn't here yet.» || ¿Está ayudando Lucy a Dan ahora?
What is the sauce doing? | burning | *boiling | cooling || «The sauce is boiling.» || ¿Qué está haciendo la salsa?
What is the dog doing? | barking | running | *eating the bread || «The dog is eating my bread!» || ¿Qué está haciendo el perro?
Where is the dog now? | on the sofa | outside | *under the table || «He's sitting under the table.» || ¿Dónde está el perro ahora?
Where is Sara? | at home | in a restaurant | *outside Dan's building || «I'm standing outside your building.» || ¿Dónde está Sara?
What is the weather like? | sunny | snowy | *rainy || «It's raining, and I'm waiting.» || ¿Qué tiempo hace?
What does Sara have for Dan? | a dog | spaghetti | *a gift || «I have a gift for you.» || ¿Qué tiene Sara para Dan?
What does Dan say when he hears Sara? | He is angry | *Wait! I'm coming! | Go away! || «Wait! I'm coming!» || ¿Qué dice Dan cuando oye a Sara?
Why does Sara say "no spaghetti for me"? | She is allergic | *She isn't hungry | She hates pasta || «I'm not hungry.» || ¿Por qué dice Sara «no spaghetti for me»?
What does Dan say at the end? | The spaghetti is bad | Come tomorrow | *Too late. It's ready. || «Too late. It's ready.» || ¿Qué dice Dan al final?`
	}),

	fill('en_a1_2_going_to', "Going to: planes", {
		covers: ['en12.going-to'],
		hook: "«Voy a viajar» y «I'm going to travel» se construyen igual. El inglés copia casi palabra por palabra el «voy a».",
		intro: "Para hablar de planes usa am / is / are + going to + el verbo: I'm going to visit my grandmother, she's going to study, they're going to travel. Es igual que el «voy a + infinitivo» del español. Se usa con palabras de futuro: tomorrow, tonight, next week, this weekend, in two days. Para negar, pon not tras to be (I'm not going to go); para preguntar, to be va primero (Are you going to come?). Y fíjate: going to es un plan; el mismo going también puede ser un lugar (I'm going to Miami).",
		tips: [
			rule("am / is / are + going to + verbo", "Se forma con to be + going to + verbo simple: I'm going to cook, she's going to cook, they're going to cook. En español: voy a cocinar. El orden es el mismo. El verbo que sigue no lleva -s ni -ing.", [["I'm going to visit my grandmother.", 'Voy a visitar a mi abuela.', "I'm going to visit"], ["She is going to study tonight.", 'Ella va a estudiar esta noche.', 'is going to study']], ["Ellos van a viajar: They ____ to travel.", 'are going', 'is going / go', "Con they se usa are: are going to travel."], { visual: { kind: 'timeline', axis: { start: 'now', end: 'later', now: 'now' }, marks: [{ at: 0, label: 'now', de: "I'm working." }, { at: 1.2, label: 'tonight', de: "I'm going to cook." }, { at: 2.4, label: 'next week', de: "I'm going to travel." }] } }),
			rule("Palabras de tiempo para planes", "Los planes van con palabras que miran hacia delante: tomorrow, tonight, next week, next year, this weekend, in two days, soon. Sin preposición: next week (no «in next week»). Con in + tiempo se dice cuánto falta: in two days.", [["We're going to eat out tonight.", 'Vamos a comer fuera esta noche.', 'tonight'], ["He's going to start in two days.", 'Va a empezar dentro de dos días.', 'in two days']], ["El año que viene: I'm going to learn English ____ year.", 'next', 'in next / at next', "Con next no se pone preposición: next year."]),
			rule("Negativa y preguntas", "Negativo: I'm not going to go, she isn't going to cook, we aren't going to be late. Pregunta: Are you going to come? Is he going to call? What are you going to do? Respuestas: Yes, I am. / No, I'm not. Nunca con do.", [["We aren't going to be late.", 'No vamos a llegar tarde.', "aren't going to"], ["Are you going to come?", '¿Vas a venir?', 'Are you going to']], ["¿Va a llover? ____ it going to rain?", 'Is', 'Does / Are', "It es singular: Is it going to rain?"]),
			rule("going to + lugar o going to + verbo", "I'm going to the store = voy a la tienda (un lugar). I'm going to buy milk = voy a comprar leche (un plan). Si detrás hay un nombre (the store, Miami), es movimiento; si hay un verbo, es un plan. En la conversación oirás gonna: «I'm gonna cook», pero no lo escribas.", [["I'm going to the store.", 'Voy a la tienda.', "going to the store"], ["I'm going to buy milk.", 'Voy a comprar leche.', 'going to buy']], ["Voy a comprar: I'm going ____ buy milk.", 'to', 'for / at', "Plan: going to + verbo simple."], { trap: "Detrás de going to puede ir un lugar (to Miami) o un verbo (to buy). En español también: «voy a Miami», «voy a comprar»." })
		],
		remember: ["am / is / are + going to + verbo: igual que el «voy a».", "tomorrow, tonight, next week, in two days.", "I'm not going to go. Are you going to come?"],
		vocab: `tomorrow = mañana (día siguiente)
tonight = esta noche
next week = la semana que viene
next year = el año que viene
this weekend = este fin de semana
in two days = dentro de dos días
soon = pronto
to travel = viajar
to visit = visitar
to start = empezar
to rain = llover
to snow = nevar
to be late = llegar tarde
a plan = plan`,
		table: { columns: ['', 'Afirmativo', 'Negativo', 'Pregunta'], rows: [['I', "I'm going to cook", "I'm not going to cook", 'Am I going to cook?'], ['you / we / they', "We're going to cook", "We aren't going to cook", 'Are you going to cook?'], ['he / she / it', "She's going to cook", "She isn't going to cook", 'Is she going to cook?']] },
		context: ["Tomorrow I'm going to visit my grandmother. Next week we're going to travel to Chicago. It's cloudy: it's going to rain. What are you going to do this weekend?", "Mañana voy a visitar a mi abuela. La semana que viene vamos a viajar a Chicago. Está nublado: va a llover. ¿Qué vas a hacer este fin de semana?"],
		mistakes: [["I going to visit her.", "I'm going to visit her.", "Falta to be: am / is / are + going to."], ["She is going to cooks.", "She is going to cook.", "Después de going to va el verbo simple."], ["Do you going to come?", "Are you going to come?", "Se pregunta con to be, no con do."]],
		s: `Tomorrow I ____ visit my grandmother. | am going to / 'm going to | go to, am going, going to | Mañana voy a visitar a mi abuela. | Tomorrow indica un plan: am going to + verbo.
She ____ study tonight. | is going to / 's going to | going to, are going to, goes to | Ella va a estudiar esta noche. | Tonight indica un plan: is going to + verbo.
They ____ travel next week. | are going to / 're going to | is going to, going to, go to | Ellos van a viajar la semana que viene. | Con they se usa are: are going to + verbo.
We ____ eat out on Saturday. | are going to / 're going to | is going to, going to, go to | Vamos a comer fuera el sábado. | Con we se usa are: are going to + verbo.
What ____ you going to do tomorrow? | are | do, is, does | ¿Qué vas a hacer mañana? | Con you se usa are: What are you going to do?
____ he going to call you? | Is | Does, Are, Do | ¿Te va a llamar? | Con he se usa Is: Is he going to call you?
I'm not ____ to work tomorrow. | going | go, goes, to go | Mañana no voy a trabajar. | I'm not going to + verbo: going.
We ____ going to be late. (not) | aren't / are not / 're not | don't, isn't, not | No vamos a llegar tarde. | El negativo con we: aren't going to.
It's cloudy. It's going to ____. (rain) | rain | rains, raining, to rain | Está nublado. Va a llover. | Después de going to va el verbo simple: rain.
He is going to ____ a new job. (get) | get | gets, getting, to get | Él va a conseguir un nuevo trabajo. | Después de going to va el verbo simple: get.
In two days, she ____ fly to Miami. | is going to / 's going to | is going, goes to, going to | Dentro de dos días ella va a volar a Miami. | In two days indica un plan: is going to fly.
Are you going to come with us? — Yes, I ____. | am | do, going, go | ¿Vas a venir con nosotros? — Sí. | La respuesta corta con I: Yes, I am.
Is it going to snow? — No, it ____. | isn't / is not / 's not | doesn't, aren't, not | ¿Va a nevar? — No. | La respuesta corta con it: No, it isn't.
I'm going to ____ a pizza for dinner. (order) | order | orders, ordering, to order | Voy a pedir una pizza para cenar. | Después de going to va el verbo simple: order.
This weekend we're ____ to clean the house. | going | go, goes, to go | Este fin de semana vamos a limpiar la casa. | We're going to + verbo.
When ____ they going to arrive? | are | do, is, does | ¿Cuándo van a llegar? | Con they se usa are: When are they going to arrive?
She ____ going to cook tonight. She is tired. (not) | isn't / is not / 's not | doesn't, aren't, not | Ella no va a cocinar esta noche. Está cansada. | El negativo con she: isn't going to.
I'm going to ____ my homework after dinner. | do | does, doing, to do | Voy a hacer mi tarea después de cenar. | Después de going to va el verbo simple: do.
Look at those clouds! It is ____ rain. | going to | go to, goes to, going | ¡Mira esas nubes! Va a llover. | Un plan o una predicción: is going to + verbo.
My parents ____ buy a new car next month. | are going to / 're going to | is going to, going to, go to | Mis padres van a comprar un carro nuevo el mes que viene. | Con my parents (they) se usa are: are going to + verbo.`
	}),

	read('en_a1_2_read_road_trip', 'Lena and the long road', {
		covers: ['en12.going-to', 'en12.dates', 'en12.prepositions'],
		hook: "Lena va a conducir ocho estados en dos semanas. Su hermano no va a ir, pero va a recibir una llamada desde cada uno.",
		intro: "La Ruta 66 es una de las carreteras más famosas de Estados Unidos: va de Chicago a Santa Mónica, cruza ocho estados y mide unas 2.400 millas. Lena, el personaje del texto, es inventada y hace planes para recorrerla; los lugares y los datos son reales. Lee el texto una vez para seguir el viaje y busca después los planes con going to y las palabras que ordenan el viaje: next month, first, then, at the end.",
		tips: [
			rule("Planes en un texto", "Cuando alguien cuenta un viaje con going to, cada frase es un plan. Fíjate en quién (she, he, they), en qué hará (verbo simple) y cuándo (next month, first, then). El orden: first, then, after that, at the end.", [["First, she is going to visit St. Louis.", 'Primero va a visitar St. Louis.', 'is going to visit'], ["Then she is going to drive to Texas.", 'Luego va a conducir hasta Texas.', 'is going to drive']], ["«Después» en una lista de planes: First, …; ____, …", 'then', 'before / now', "Then = luego: el paso siguiente."], { visual: { kind: 'moves', moves: [{ label: 'first', de: ['Chicago: the start.'] }, { label: 'then', de: ['Texas: ten old cars.'] }, { label: 'next', de: ['Arizona and California.'] }, { label: 'at the end', de: ['Santa Monica: the beach.'] }] } }),
			rule("Números y distancias", "Los números cuentan la historia: 2,400 miles, eight states, two weeks, thirteen miles. Una milla son 1,6 kilómetros. 2,400 miles son unos 3,900 kilómetros. Se escribe 2,400 con coma para los miles.", [["It is about 2,400 miles long.", 'Mide unas 2.400 millas.', '2,400 miles'], ["It crosses eight states.", 'Cruza ocho estados.', 'eight states']], ["Una milla son unos…", '1,6 km', '0,6 km / 16 km', "Una milla es aproximadamente 1,6 kilómetros."]),
			rule("Palabras del texto", "A state es un estado; a field, un campo; spray paint, pintura en espray; a pier, un muelle; to cross, atravesar; alone, solo.", [["The road crosses eight states.", 'La carretera atraviesa ocho estados.', 'crosses'], ["She is going to drive alone.", 'Va a conducir sola.', 'alone']], ["Alone significa…", 'solo, sin compañía', 'a lo largo / a la vez', "Alone es solo, sin compañía."])
		],
		remember: ["Cada going to es un plan: quién, qué y cuándo.", "2,400 miles, eight states; una milla = 1,6 km.", "first, then, next, at the end."],
		exam: EXAM_READ,
		vocab: `a road = carretera
a state = estado
a mile = milla
a field = campo
a pier = muelle
spray paint = pintura en espray
a beach = playa
to cross = atravesar
to drive = conducir
alone = solo, sola
famous = famoso
nose-down = con el morro hacia abajo
only = solo
to call = llamar`,
		passageTitle: 'Lena and the long road',
		text: `Lena is going to drive Route 66 next month. The road starts in Chicago and ends in Santa Monica, California. It is about 2,400 miles long, and it crosses eight states. Lena is going to take two weeks. She isn't going to hurry.

First, she is going to visit St. Louis. Then she is going to drive across Oklahoma. In Texas she is going to stop at a field with ten old cars. The cars stand nose-down in the ground, and visitors paint them with spray paint every day. They are never the same color.

In Kansas she is going to drive only thirteen miles, because Route 66 is very short there. In New Mexico and Arizona she is going to see red rocks and old gas stations.

At the end, she is going to eat an ice cream at the Santa Monica Pier. Her brother Max isn't going to come, because he works in an office. But she is going to call him from every state, and each time she is going to say, "Guess where I am!"`,
		tr: `Lena va a conducir por la Ruta 66 el mes que viene. La carretera empieza en Chicago y termina en Santa Mónica, California. Mide unas 2.400 millas y atraviesa ocho estados. Lena va a tardar dos semanas. No va a darse prisa.

Primero va a visitar St. Louis. Luego va a conducir por Oklahoma. En Texas va a parar en un campo con diez carros viejos. Los carros están clavados en el suelo con el morro hacia abajo y los visitantes los pintan con pintura en espray todos los días. Nunca tienen el mismo color.

En Kansas va a conducir solo trece millas, porque la Ruta 66 es muy corta allí. En Arizona y Nuevo México va a ver rocas rojas y gasolineras antiguas.

Al final, va a tomar un helado en el muelle de Santa Mónica. Su hermano Max no va a venir, porque trabaja en una oficina. Pero ella va a llamarlo desde cada estado y cada vez va a decir: «¡Adivina dónde estoy!».`,
		q: `When is Lena going to drive Route 66? | this weekend | *next month | next year || «Lena is going to drive Route 66 next month.» || ¿Cuándo va a recorrer Lena la Ruta 66?
Where does the road start? | in Texas | in Santa Monica | *in Chicago || «The road starts in Chicago.» || ¿Dónde empieza la carretera?
Where does it end? | in St. Louis | *in Santa Monica | in Kansas || «And ends in Santa Monica, California.» || ¿Dónde termina?
How long is the road? | about 240 miles | about 24,000 miles | *about 2,400 miles || «It is about 2,400 miles long.» || ¿Cuánto mide la carretera?
How many states does the road cross? | four | *eight | eighteen || «It crosses eight states.» || ¿Cuántos estados atraviesa?
How long is Lena going to take? | two days | *two weeks | two months || «Lena is going to take two weeks.» || ¿Cuánto va a tardar Lena?
What is the first city Lena is going to visit? | Chicago | Santa Monica | *St. Louis || «First, she is going to visit St. Louis.» || ¿Cuál es la primera ciudad que visitará Lena?
What is in the field in Texas? | *ten old cars | a big lake | red rocks || «A field with ten old cars.» || ¿Qué hay en el campo de Texas?
How do visitors change the cars? | They clean them | *They paint them | They sell them || «Visitors paint them with spray paint every day.» || ¿Cómo cambian los visitantes los carros?
How far is Lena going to drive in Kansas? | about thirty miles | about three miles | *only thirteen miles || «In Kansas she is going to drive only thirteen miles.» || ¿Cuánto va a conducir Lena en Kansas?
Why is Lena going to drive only thirteen miles in Kansas? | The road is closed | *Route 66 is very short there | She is tired || «Route 66 is very short there.» || ¿Por qué va a conducir Lena solo trece millas en Kansas?
What is she going to see in New Mexico and Arizona? | big cities | the ocean | *red rocks and old gas stations || «She is going to see red rocks and old gas stations.» || ¿Qué va a ver en Nuevo México y Arizona?
What is she going to eat at the Santa Monica Pier? | pizza | *an ice cream | fish || «She is going to eat an ice cream.» || ¿Qué va a comer en el muelle de Santa Mónica?
Why isn't Max going to come? | He doesn't like cars | *He works in an office | He is in Texas || «Because he works in an office.» || ¿Por qué no va a ir Max?
What is Lena going to say on every call? | See you soon! | I'm tired! | *Guess where I am! || «Each time she is going to say, "Guess where I am!"» || ¿Qué va a decir Lena en cada llamada?`
	}),

	fill('en_a1_2_imperative', "El imperativo y las indicaciones", {
		covers: ['en12.imperative'],
		hook: "En español dices «gira» a un amigo y «gire» a un desconocido. En inglés: Turn left, para todos.",
		intro: "Para dar una orden o una indicación, el inglés usa el verbo en su forma simple, sin sujeto: Turn left. Go straight. Stop here. No hay forma de tú y de usted, ni -s ni -ing: es la misma para todos. Para decir «no» se añade Don't: Don't run. Don't forget. Con please suena más amable. Es la forma que necesitas para dar direcciones por la calle: turn left, turn right, go straight, cross the street. Y recuerda: una cuadra se dice a block.",
		tips: [
			rule("Solo el verbo", "El imperativo es el verbo simple: Come here. Open the door. Sit down. No lleva sujeto (no «You come»), ni -s, ni -ing. Con please al principio o al final: Please sit down. Don't + verbo para el negativo: Don't touch that.", [["Open the door, please.", 'Abre la puerta, por favor.', 'Open'], ["Don't run!", '¡No corras!', "Don't run"]], ["«¡No corras!» = ____ run!", "Don't", 'Not / No', "El negativo del imperativo es Don't + verbo."], { visual: pairs('afirmativo', 'negativo', [['Come here.', "Don't come here."], ['Turn left.', "Don't turn left."], ['Be careful.', "Don't be late."]], 'Verbo simple · Don\'t + verbo simple.'), trap: "En español hay «tú» y «usted» (gira, gire). En inglés es una sola forma: Turn." }),
			rule("Indicaciones", "Turn left / turn right = gira a la izquierda / derecha. Go straight = sigue recto (no «go direct»). Cross the street = cruza la calle. Stop = para. After two blocks = después de dos cuadras. At the corner = en la esquina. At the traffic light = en el semáforo.", [["Go straight for two blocks.", 'Sigue recto dos cuadras.', 'Go straight'], ["Turn right at the corner.", 'Gira a la derecha en la esquina.', 'Turn right']], ["«Sigue recto» se dice Go ____.", 'straight', 'direct / straightly', "Sigue recto: go straight."], { visual: { kind: 'moves', moves: [{ label: '1', de: ['Go straight for two blocks.'] }, { label: '2', de: ['Turn left at the traffic light.'] }, { label: '3', de: ['Cross the street.'] }, { label: 'arrival', de: ['The bank is on the right.'] }] } }),
			rule("Block: la cuadra", "En EE. UU., a block es una cuadra: el tramo de calle entre dos esquinas. Two blocks = dos cuadras. Ojo: block no es «bloque»; para un edificio de pisos se dice apartment building. En España se dice «manzana».", [["The bank is two blocks from here.", 'El banco está a dos cuadras de aquí.', 'two blocks'], ["It's one block away.", 'Está a una cuadra.', 'one block']], ["Una cuadra se dice a ____.", 'block', 'bloque / side', "Una cuadra es a block."]),
			rule("Where is it?", "Para decir dónde está: on the corner of Main and 5th (en la esquina de), across from the bank (enfrente), next to the bank (al lado), between the bank and the school (entre), on your left / on your right (a tu izquierda / derecha).", [["The café is across from the bank.", 'El café está enfrente del banco.', 'across from'], ["It's on your left.", 'Está a tu izquierda.', 'on your left']], ["Enfrente del banco: ____ from the bank.", 'across', 'in front / next', "Enfrente de se dice across from."])
		],
		remember: ["Verbo simple, sin sujeto: Turn left. Don't run.", "go straight, turn left / right, cross the street.", "a block = una cuadra; across from; next to; on your left."],
		vocab: `to turn = girar
to go straight = ir recto
to cross = cruzar
to stop = parar
a block = cuadra
a corner = esquina
a traffic light = semáforo
a street = calle
an avenue = avenida
left = izquierda
right = derecha
across from = enfrente de
next to = al lado de
between = entre
careful = cuidadoso`,
		table: { columns: ['En español', 'En inglés'], rows: [['Gira a la izquierda.', 'Turn left.'], ['Sigue recto.', 'Go straight.'], ['Cruza la calle.', 'Cross the street.'], ['No corras.', "Don't run."], ['Está a una cuadra.', "It's one block away."]] },
		context: ["Excuse me, where is the bank? — Go straight for two blocks and turn left at the traffic light. It's across from the pharmacy. Don't cross the street here: use the crosswalk.", "Perdone, ¿dónde está el banco? — Siga recto dos cuadras y gire a la izquierda en el semáforo. Está enfrente de la farmacia. No cruce la calle aquí: use el paso de peatones."],
		mistakes: [["You turn left.", "Turn left.", "El imperativo no lleva sujeto."], ["No run!", "Don't run!", "Para negar se usa Don't + verbo."], ["Go direct for two blocks.", "Go straight for two blocks.", "Sigue recto se dice go straight."]],
		s: `____ left at the corner. | Turn | Turns, Turning, To turn | Gira a la izquierda en la esquina. | El imperativo es el verbo simple: Turn.
____ run in the library. | Don't | Not, No, Doesn't | No corras en la biblioteca. | El negativo del imperativo es Don't + verbo.
Go ____ for two blocks. | straight | straightly, strait, straighten | Sigue recto dos cuadras. | Sigue recto se dice go straight.
____ the street at the crosswalk. | Cross | Crosses, Crossing, To cross | Cruza la calle por el paso de peatones. | El imperativo es el verbo simple: Cross.
The bank is two ____ from here. | blocks | blockes, block, blocs | El banco está a dos cuadras de aquí. | Two es plural: two blocks.
____ careful! The floor is wet. | Be | Are, Is, Do | ¡Ten cuidado! El suelo está mojado. | Con be el imperativo es Be.
____ forget your keys. | Don't | Not, No, Doesn't | No olvides las llaves. | El negativo del imperativo es Don't + verbo.
____ to the corner and turn right. | Go | Goes, Going, To go | Ve hasta la esquina y gira a la derecha. | El imperativo es el verbo simple: Go.
The pharmacy is on the ____ of Main Street and 5th Avenue. | corner | angle, edge, side | La farmacia está en la esquina de Main Street con la Quinta Avenida. | Una esquina de calles es a corner.
The post office is ____ from the bank. (enfrente) | across | next, between, behind | El correo está enfrente del banco. | Enfrente de se dice across from.
The store is ____ the bank and the school. (entre) | between | of, to, from | La tienda está entre el banco y la escuela. | Entre dos cosas: between … and …
The café is ____ the library. (al lado) | next to | next of, in next, at next | La cafetería está al lado de la biblioteca. | Al lado de se dice next to.
Turn ____ at the traffic light. (a la derecha) | right | rights, rite, righted | Gira a la derecha en el semáforo. | A la derecha: right.
Excuse me, ____ is the station? | where | what, who, when | Perdone, ¿dónde está la estación? | Para preguntar un lugar: Where is …?
Walk two blocks, and the park is on your ____. (izquierda) | left | leave, lift, rest | Camina dos cuadras y el parque está a tu izquierda. | A tu izquierda: on your left.
____ talk on the phone while you drive. | Don't | Not, No, Doesn't | No hables por teléfono mientras conduces. | El negativo del imperativo es Don't + verbo.
Please ____ the door. | close | closes, closing, to close | Por favor, cierra la puerta. | Please + verbo simple: close.
____ here. The restaurant is on the right. | Stop | Stops, Stopping, To stop | Para aquí. El restaurante está a la derecha. | El imperativo es el verbo simple: Stop.
Turn right, and then ____ straight. | go | goes, going, to go | Gira a la derecha y luego sigue recto. | El imperativo es el verbo simple: go.
Don't ____ late! | be | are, is, being | ¡No llegues tarde! | Don't be + adjetivo: Don't be late.`
	}),

	fill('en_a1_2_places', "Lugares de la ciudad y transporte", {
		match: `bank
post office
pharmacy
library
gas station
parking lot
the subway
sidewalk
downtown`,
		covers: ['en12.places'],
		hook: "En inglés americano el metro es the subway, la acera es the sidewalk y la gasolinera es the gas station.",
		intro: "Esta lección junta lo que necesitas para moverte por una ciudad: los lugares (the bank, the pharmacy, the library, the gas station) y los medios de transporte. Para viajar usas by + medio sin artículo: by bus, by car, by train, by plane; a pie es on foot. Con take sí hay artículo: take the bus, take the subway. Y llegar a un lugar se dice get to, go to o arrive in. Con home, work y school no se usa the: go home, go to work, go to school.",
		tips: [
			rule("Lugares y go to", "Vas a un lugar con go to: go to the bank, go to the library, go to the supermarket. Con the, porque es un lugar concreto. Y para los lugares de rutina, sin the: go to work, go to school, go to bed, go home (sin to).", [["I go to the bank on Fridays.", 'Voy al banco los viernes.', 'go to the bank'], ["I go home at six.", 'Voy a casa a las seis.', 'go home']], ["Voy a casa: I go ____.", 'home', 'to home / to the home', "Home no lleva to ni the: go home."], { trap: "Con home no hay to: go home. Con work y school, sí hay to, pero no hay the: go to work, go to school." }),
			rule("By bus, on foot", "Para el medio de transporte usa by + medio, sin artículo: by bus, by car, by train, by plane, by bike, by subway. A pie es on foot. Con un verbo concreto sí hay artículo: take the bus, take a taxi, drive my car.", [["I go to work by bus.", 'Voy al trabajo en autobús.', 'by bus'], ["She goes to school on foot.", 'Ella va a la escuela a pie.', 'on foot']], ["Voy en tren: I go ____ train.", 'by', 'in / on', "El transporte, sin artículo: by train."], { visual: pairs('by + medio (sin the)', 'con el verbo (con the)', [['by bus', 'take the bus'], ['by subway', 'take the subway'], ['by car', 'drive my car'], ['on foot', 'walk']], 'by bus = take the bus.') }),
			rule("Get to, arrive in", "How do I get to the station? = ¿cómo llego a la estación? Get to y arrive in / at se usan para llegar: I get to work at nine. The train arrives in Chicago at noon. Con una ciudad, arrive in; con un lugar pequeño, arrive at.", [["How do I get to the station?", '¿Cómo llego a la estación?', 'get to'], ["The train arrives in Chicago at noon.", 'El tren llega a Chicago al mediodía.', 'arrives in']], ["¿Cómo llego al aeropuerto? How do I ____ to the airport?", 'get', 'arrive / reach', "Para preguntar cómo llegar: get to."]),
			rule("Palabras americanas", "En EE. UU.: subway (en inglés británico: underground), sidewalk (pavement), gas station (petrol station), parking lot (car park), downtown (town centre), crosswalk, highway, intersection. Gas es la gasolina (no el gas de la cocina).", [["The gas station is downtown.", 'La gasolinera está en el centro.', 'gas station'], ["Walk on the sidewalk.", 'Camina por la acera.', 'sidewalk']], ["La acera, en EE. UU., es the ____.", 'sidewalk', 'pavement / highway', "En EE. UU. la acera es the sidewalk."], { visual: pairs('inglés americano', 'inglés británico', [['subway', 'underground'], ['sidewalk', 'pavement'], ['gas station', 'petrol station'], ['parking lot', 'car park'], ['downtown', 'town centre']], 'En este curso: la columna de la izquierda.') })
		],
		remember: ["go to the bank; go home; go to work.", "by bus, by car, on foot; take the bus.", "get to; subway, sidewalk, gas station, downtown."],
		vocab: `a bank = banco
a post office = oficina de correos
a pharmacy = farmacia
a library = biblioteca
a hospital = hospital
a supermarket = supermercado
a gas station = gasolinera
a parking lot = estacionamiento
the subway = el metro
a sidewalk = acera
a crosswalk = paso de peatones
a highway = autopista
downtown = el centro de la ciudad
a taxi = taxi
a bus stop = parada de autobús`,
		table: { columns: ['Quieres decir…', 'Dices'], rows: [['en autobús', 'by bus'], ['a pie', 'on foot'], ['tomo el metro', 'I take the subway'], ['voy a casa', 'I go home'], ['¿cómo llego a …?', 'How do I get to …?']] },
		context: ["I go to work by bus, but on Fridays I go on foot. I take the subway to the library, and then I go home. How do I get to the gas station from here?", "Voy al trabajo en autobús, pero los viernes voy a pie. Tomo el metro hasta la biblioteca y luego voy a casa. ¿Cómo llego a la gasolinera desde aquí?"],
		mistakes: [["I go to home at six.", "I go home at six.", "Home no lleva to: go home."], ["I go by the bus.", "I go by bus.", "Con by, el transporte va sin artículo."], ["I go in foot.", "I go on foot.", "A pie se dice on foot."]],
		s: `I go to work ____ bus. | by | in, on, with | Voy al trabajo en autobús. | El transporte, sin artículo: by bus.
She goes to school ____ foot. | on | by, in, with | Ella va a la escuela a pie. | A pie se dice on foot.
We travel to Miami ____ plane. | by | in, on, with | Viajamos a Miami en avión. | El transporte, sin artículo: by plane.
I take the ____ to work. (metro) | subway | underground, sidewalk, highway | Tomo el metro para ir al trabajo. | El metro en EE. UU. es the subway.
Walk on the ____, not in the street. | sidewalk | highway, parking lot, gas station | Camina por la acera, no por la calle. | La acera es the sidewalk.
I put gas in my car at the ____ station. | gas | train, bus, police | Pongo gasolina en el carro en la gasolinera. | La gasolinera es the gas station.
We park the car in the ____ lot. | parking | gas, bus, school | Estacionamos el carro en el estacionamiento. | El estacionamiento es the parking lot.
Excuse me, how do I ____ to the airport? | get | arrive, reach, make | Perdone, ¿cómo llego al aeropuerto? | Para preguntar cómo llegar: get to.
The train arrives ____ Chicago at 6:30. | in | to, on, by | El tren llega a Chicago a las 6:30. | Con una ciudad se usa arrive in.
I go ____ at six p.m. (a casa) | home | to home, at home, to the home | Voy a casa a las seis de la tarde. | Home no lleva to: go home.
I go ____ work at eight. | to | at, in, on | Voy al trabajo a las ocho. | Con work se usa go to work.
I'm at the ____. I need cash. | bank | library, hospital, school | Estoy en el banco. Necesito dinero en efectivo. | El dinero se saca en the bank.
I buy medicine at the ____. | pharmacy | library, bank, park | Compro medicinas en la farmacia. | Las medicinas se compran en the pharmacy.
Books are in the ____. | library | pharmacy, bank, gas station | Los libros están en la biblioteca. | Los libros prestados están en the library.
The ____ is for sick people. | hospital | library, supermarket, park | El hospital es para gente enferma. | La gente enferma va al hospital.
We go to the ____ on Saturday for food. | supermarket | hospital, library, bank | Vamos al supermercado el sábado a comprar comida. | La comida se compra en el supermarket.
____ is the center of a city. | Downtown | Sidewalk, Highway, Crosswalk | Downtown es el centro de una ciudad. | El centro de la ciudad en EE. UU. es downtown.
My dad goes to work ____ car. | by | in, on, with | Mi padre va al trabajo en carro. | El transporte, sin artículo: by car.
She takes the ____ to the airport. (el tren) | train | bus, by train, a train | Ella toma el tren hasta el aeropuerto. | Con take, el transporte lleva the: the train.
We go downtown ____ bike. | by | in, on, with | Vamos al centro en bici. | El transporte, sin artículo: by bike.`
	}),

	listen('en_a1_2_listen_way', 'Two lions on Fifth Avenue', {
		covers: ['en12.imperative', 'en12.places'],
		hook: "Elena busca una biblioteca en Nueva York. Para reconocerla solo necesita dos leones de piedra.",
		intro: "Elena es una turista que acaba de llegar a la estación Grand Central, en Nueva York, y pregunta por el camino a la Biblioteca Pública. Es una de las situaciones más útiles que puedes practicar: oyes Go straight, turn left, three blocks, on your left, y una pista para reconocer el edificio: dos leones de piedra, Patience y Fortitude, que existen de verdad. Escucha primero para ver el camino y después para contar las cuadras.",
		tips: [
			rule("Preguntar el camino", "Se empieza con Excuse me y se pregunta: How do I get to …? o Where is …? El otro responde con imperativos: Go straight, turn left, cross the street. Al final puedes añadir How long does it take? (¿cuánto se tarda?).", [["Excuse me. How do I get to the library?", 'Perdone. ¿Cómo llego a la biblioteca?', 'How do I get to'], ["How long does it take?", '¿Cuánto se tarda?', 'How long']], ["¿Cuánto se tarda? How ____ does it take?", 'long', 'much / many', "Para preguntar el tiempo: How long …?"], { visual: { kind: 'moves', moves: [{ label: 'Ask', de: ['Excuse me. How do I get to the library?'] }, { label: 'Directions', de: ['Walk west on 42nd Street.', 'Go straight for three blocks.'] }, { label: 'Landmark', de: ['Look for two big stone lions.'] }, { label: 'Time', de: ['It takes about ten minutes.'] }] } }),
			rule("Cuenta las cuadras", "Las cuadras se cuentan en voz alta: one block, two blocks, three blocks. En las ciudades de EE. UU. las calles tienen número (42nd Street) y las avenidas, también (Fifth Avenue). El oeste se dice west y el este east: walk west = camina hacia el oeste.", [["Go straight for three blocks.", 'Sigue recto tres cuadras.', 'three blocks'], ["Walk west on 42nd Street.", 'Camina hacia el oeste por la calle 42.', 'west']], ["Tres cuadras = three ____.", 'blocks', 'blocs / block', "Tres es plural: three blocks."]),
			rule("Puntos de referencia", "Para reconocer un lugar, se dan pistas: Look for … (busca…), on your left (a tu izquierda), in front of (delante de). En el diálogo la pista son dos leones de piedra, Patience y Fortitude (Paciencia y Fortaleza), a la entrada de la biblioteca.", [["Look for two big stone lions.", 'Busca dos leones grandes de piedra.', 'Look for'], ["It's on your left.", 'Está a tu izquierda.', 'on your left']], ["«Busca la tienda»: ____ for the store.", 'Look', 'See / Watch', "Para buscar con la vista: Look for."])
		],
		remember: ["Excuse me. How do I get to …? How long does it take?", "Go straight for three blocks; walk west.", "Look for …; on your left."],
		exam: EXAM_LISTEN,
		vocab: `a library = biblioteca
a lion = león
stone = piedra
a taxi = taxi
traffic = tráfico
terrible = terrible
west = oeste
a block = cuadra
a station = estación
a photo = foto
a name = nombre
easy = fácil
about = aproximadamente
to pass = pasar`,
		speakers: { Elena: 'female', 'Mr. Brooks': 'male' },
		passageTitle: 'Two lions on Fifth Avenue',
		text: `Elena: Excuse me, sir. How do I get to the New York Public Library?
Mr. Brooks: Sure. Are you on foot?
Elena: Yes. I'm at Grand Central Terminal.
Mr. Brooks: That's easy. Go out on 42nd Street and walk west. Go straight for three blocks.
Elena: Three blocks. OK.
Mr. Brooks: You pass Madison Avenue, and then you arrive at Fifth Avenue. The library is on your left.
Elena: How long does it take?
Mr. Brooks: About five minutes on foot. Don't take a taxi. The traffic is terrible.
Elena: And how do I know it's the library?
Mr. Brooks: Look for two big stone lions in front of it.
Elena: Lions? Really?
Mr. Brooks: Yes! They have names: Patience and Fortitude. People take photos with them every day.
Elena: Patience and Fortitude! That's great. One more question. Which lion is Patience?
Mr. Brooks: I don't know. Ask the lions!
Elena: Is there a café near the library?
Mr. Brooks: Yes, there is a nice café in the park behind it. You can have a coffee there.
Elena: Thank you very much. You are very kind.
Mr. Brooks: You're welcome. Have a nice day!`,
		tr: `Elena: Perdone, señor. ¿Cómo llego a la Biblioteca Pública de Nueva York?
Sr. Brooks: Claro. ¿Va a pie?
Elena: Sí. Estoy en la estación Grand Central.
Sr. Brooks: Es fácil. Salga a la calle 42 y camine hacia el oeste. Siga recto tres cuadras.
Elena: Tres cuadras. Bien.
Sr. Brooks: Pasa por Madison Avenue y luego llega a la Quinta Avenida. La biblioteca está a su izquierda.
Elena: ¿Cuánto se tarda?
Sr. Brooks: Unos cinco minutos a pie. No tome un taxi. El tráfico es terrible.
Elena: ¿Y cómo sé que es la biblioteca?
Sr. Brooks: Busque dos grandes leones de piedra delante.
Elena: ¿Leones? ¿De verdad?
Sr. Brooks: ¡Sí! Tienen nombres: Paciencia y Fortaleza. La gente se hace fotos con ellos todos los días.
Elena: ¡Paciencia y Fortaleza! Qué bien. Una pregunta más. ¿Cuál es Paciencia?
Sr. Brooks: No lo sé. ¡Pregúnteselo a los leones!
Elena: ¿Hay una cafetería cerca de la biblioteca?
Sr. Brooks: Sí, hay una cafetería agradable en el parque que hay detrás. Puede tomar un café allí.
Elena: Muchas gracias. Es usted muy amable.
Sr. Brooks: De nada. ¡Que tenga un buen día!`,
		q: `Where is Elena? | at the library | in a taxi | *at Grand Central Terminal || «I'm at Grand Central Terminal.» || ¿Dónde está Elena?
Where does she want to go? | to a hotel | *to the New York Public Library | to a museum || «How do I get to the New York Public Library?» || ¿Adónde quiere ir Elena?
How is Elena traveling? | by taxi | by subway | *on foot || «Are you on foot? — Yes.» || ¿Cómo viaja Elena?
Which direction does she walk? | east | north | *west || «Go out on 42nd Street and walk west.» || ¿En qué dirección camina?
How many blocks does she go straight? | two | *three | thirteen || «Go straight for three blocks.» || ¿Cuántas cuadras sigue recto?
Which avenue is the library on? | Madison Avenue | Park Avenue | *Fifth Avenue || «Then you arrive at Fifth Avenue.» || ¿En qué avenida está la biblioteca?
Where is the library, on her walk? | on her right | straight ahead | *on her left || «The library is on your left.» || ¿Dónde está la biblioteca durante el paseo?
How long does the walk take? | about one minute | about an hour | *about five minutes || «About five minutes on foot.» || ¿Cuánto dura el paseo?
Why doesn't Mr. Brooks say "take a taxi"? | Taxis are expensive | *The traffic is terrible | There are no taxis || «Don't take a taxi. The traffic is terrible.» || ¿Por qué no dice Mr. Brooks que tome un taxi?
How does Elena know the library? | by a big sign | by a red door | *by two big stone lions || «Look for two big stone lions in front of it.» || ¿Cómo reconoce Elena la biblioteca?
What are the lions' names? | Lion and Tiger | *Patience and Fortitude | Max and Leo || «They have names: Patience and Fortitude.» || ¿Cómo se llaman los leones?
What do people do with the lions every day? | They paint them | They feed them | *They take photos || «People take photos with them every day.» || ¿Qué hace la gente con los leones cada día?
What is Elena's last question? | Where is Fifth Avenue? | *Which lion is Patience? | How much is a taxi? || «Which lion is Patience?» || ¿Cuál es la última pregunta de Elena?
How does Mr. Brooks answer? | The one on the left | He doesn't answer | *"I don't know. Ask the lions!" || «I don't know. Ask the lions!» || ¿Cómo contesta Mr. Brooks?`
	}),

	read('en_a1_2_read_town', 'The street with eight turns', {
		covers: ['en12.imperative', 'en12.places'],
		hook: "Una sola cuadra de calle que lleva a los carros a dar ocho curvas cerradas en cinco millas por hora.",
		intro: "Lombard Street, en San Francisco, es una calle real y muy famosa: su tramo más conocido tiene solo una cuadra, pero baja una colina tan empinada que sus ocho curvas parecen un tobogán. Los carros la recorren muy despacio, y los vecinos viven junto a ella. Todos los datos del texto son verdaderos. Lee primero para imaginar la calle y luego busca los imperativos del final: take, get off, walk.",
		tips: [
			rule("Números grandes", "Eight sharp turns (ocho curvas cerradas), one block (una cuadra), five miles per hour (cinco millas por hora, unos ocho km/h). El número es la pista de lo curioso: lee las cifras con cuidado y compáralas.", [["The street has eight turns.", 'La calle tiene ocho curvas.', 'eight turns'], ["The speed limit is five miles per hour.", 'El límite de velocidad es cinco millas por hora.', 'five miles per hour']], ["Five miles per hour es…", 'muy despacio', 'muy rápido / una autopista', "Cinco millas por hora es caminar despacio."], { visual: { kind: 'scale', low: 'despacio', high: 'rápido', points: [{ at: 8, de: '5 mph (Lombard Street)', en: 'un paseo lento' }, { at: 35, de: '25 mph (a street)', en: 'una calle de ciudad' }, { at: 70, de: '55 mph (a road)', en: 'una carretera' }, { at: 94, de: '70 mph (a highway)', en: 'una autopista' }] } }),
			rule("Imperativos al final", "Cuando una guía te dice cómo visitar un sitio, usa imperativos: Take the cable car. Get off at the top. Walk down the stairs. Don't drive. Cada orden es un verbo simple, sin sujeto.", [["Take the cable car.", 'Toma el tranvía.', 'Take'], ["Don't drive.", 'No vayas en carro.', "Don't drive"]], ["«Baja del tranvía» = ____ off the cable car.", 'Get', 'Gets / Getting', "El imperativo es el verbo simple: Get off."]),
			rule("Palabras del texto", "A hill es una colina; steep, empinado; a turn, una curva; bricks, ladrillos; a cable car, un tranvía de cable; the view, la vista. Los vecinos (residents) viven allí todo el año; los visitors vienen de paso.", [["The street is on a steep hill.", 'La calle está en una colina empinada.', 'steep hill'], ["The residents like the view.", 'A los vecinos les gusta la vista.', 'residents']], ["Steep significa…", 'empinado', 'estrecho / largo', "Steep es muy inclinado, empinado."])
		],
		remember: ["Las cifras son la pista: eight turns, one block, five mph.", "Imperativos: Take, Get off, Walk, Don't drive.", "steep, a turn, bricks, a cable car."],
		exam: EXAM_READ,
		vocab: `a hill = colina
steep = empinado
a turn = curva
a brick = ladrillo
a cable car = tranvía de cable
the view = la vista
a resident = vecino, residente
a visitor = visitante
a line = fila
stairs = escaleras
a house = casa
slowly = despacio
only = solo
one-way = de sentido único`,
		passageTitle: 'The street with eight turns',
		text: `Lombard Street in San Francisco is a long street, but one block of it is famous around the world. This block is on a very steep hill, and it has eight sharp turns. The speed limit is five miles per hour, so cars drive very slowly. They go in only one direction: down the hill.

The street is made of red bricks, and there are flowers on both sides. There are stairs on both sides too, for people on foot. Many residents live in the houses along the street. They like the view of the city and the bay, but on sunny weekends there is a long line of cars at the top, and the residents are not always happy.

If you want to visit Lombard Street, don't drive. Take the cable car and get off near the top. Then walk down the stairs, and take a lot of photos. At the bottom, look back: the view is great from there, and you can see all eight turns.`,
		tr: `Lombard Street, en San Francisco, es una calle larga, pero una de sus cuadras es famosa en todo el mundo. Esta cuadra está en una colina muy empinada y tiene ocho curvas cerradas. El límite de velocidad es de cinco millas por hora, así que los carros van muy despacio. Van en una sola dirección: colina abajo.

La calle es de ladrillos rojos y hay flores a ambos lados. También hay escaleras a ambos lados, para la gente que va a pie. Muchos vecinos viven en las casas de la calle. Les gusta la vista de la ciudad y de la bahía, pero los fines de semana soleados hay una larga fila de carros arriba y los vecinos no siempre están contentos.

Si quieres visitar Lombard Street, no conduzcas. Toma el tranvía de cable y bájate cerca de la parte alta. Después baja a pie por las escaleras y haz muchas fotos. Abajo, mira hacia atrás: desde allí la vista es estupenda y se ven las ocho curvas.`,
		q: `In which city is Lombard Street? | in Seattle | in New York | *in San Francisco || «Lombard Street in San Francisco.» || ¿En qué ciudad está Lombard Street?
How long is the famous part of the street? | ten blocks | *one block | one mile || «One block of it is famous around the world.» || ¿Cuánto mide la parte famosa de la calle?
How many turns does it have? | four | *eight | eighteen || «The street has eight sharp turns.» || ¿Cuántas curvas tiene?
Where is the street? | on a flat plain | next to a river | *on a very steep hill || «It is on a very steep hill.» || ¿Dónde está la calle?
What is the speed limit? | fifty-five miles per hour | *five miles per hour | fifteen miles per hour || «The speed limit is five miles per hour.» || ¿Cuál es el límite de velocidad?
Which direction do cars go? | up the hill | in both directions | *down the hill || «They go in only one direction: down the hill.» || ¿En qué dirección van los carros?
What is the street made of? | stone | *red bricks | wood || «The street is made of red bricks.» || ¿De qué es la calle?
What is on both sides of the street? | trees only | cars | *flowers and stairs || «Flowers on both sides… stairs on both sides too.» || ¿Qué hay a ambos lados de la calle?
Who lives along the street? | only tourists | no one | *many residents || «Many residents live in the houses along the street.» || ¿Quién vive junto a la calle?
What do the residents like? | the traffic | the line of cars | *the view of the city and the bay || «They like the view of the city and the bay.» || ¿Qué les gusta a los vecinos?
When are the residents not happy? | in the rain | at night | *on sunny weekends, with a long line of cars || «On sunny weekends there is a long line of cars.» || ¿Cuándo no están contentos los vecinos?
How does the text say you should visit? | by car | *by cable car and on foot | by bike || «Don't drive. Take the cable car… Then walk down.» || ¿Cómo dice el texto que debes visitar la calle?
What do you do at the bottom? | go home | buy flowers | *look back and see all eight turns || «At the bottom, look back.» || ¿Qué haces abajo?
Why should you look back at the bottom? | There are no cars | *You can see all eight turns | It is cleaner || «You can see all eight turns.» || ¿Por qué conviene mirar atrás al llegar abajo?
What is the text's main idea? | Lombard Street is far from the city | *A short, steep street with eight turns is famous | Cars are not allowed on it || Todo el texto describe una calle corta, empinada y famosa. || ¿Cuál es la idea principal del texto?`
	}),

	fill('en_a1_2_have_to', "Have to y don't have to", {
		covers: ['en12.have-to'],
		hook: "«No tienes que pagar» y «no puedes estacionar» son dos cosas muy distintas. En inglés se dicen de forma distinta.",
		intro: "Have to expresa obligación, como «tener que»: I have to work, she has to study. Con he, she, it se usa has to. Para preguntar usas do o does: Do you have to go? El negativo es don't have to (no tienes que), y aquí hay una trampa que cuesta a muchos hispanohablantes: don't have to no significa «está prohibido», sino «no es necesario». Para decir que algo está prohibido se usa can't: You can't park here. Después de have to va el verbo simple, sin -s.",
		tips: [
			rule("have to = tener que", "I have to work = tengo que trabajar. She has to study = ella tiene que estudiar. Con I, you, we y they, have to; con he, she y it, has to. El verbo que sigue no lleva -s ni to: She has to work, no «She has to works».", [["I have to get up at six.", 'Tengo que levantarme a las seis.', 'have to get up'], ["She has to study tonight.", 'Ella tiene que estudiar esta noche.', 'has to study']], ["Él tiene que trabajar: He ____ work.", 'has to', 'have to / have', "Con he se usa has to."], { visual: people({ 'have to': 'have_to have_to has_to have_to have_to have_to', "don't have to": "don't_have_to don't_have_to doesn't_have_to don't_have_to don't_have_to don't_have_to" }, [2]) }),
			rule("don't have to ≠ can't", "Don't have to es «no hace falta»: You don't have to pay (puedes, pero no es necesario). Can't es «no se puede»: You can't park here (está prohibido). Los hispanohablantes dicen «You don't have to park here» y quieren decir «no puedes estacionar». Es lo contrario.", [["You don't have to pay. It's free.", 'No tienes que pagar. Es gratis.', "don't have to pay"], ["You can't park here.", 'No puedes estacionar aquí.', "can't park"]], ["Está prohibido fumar: You ____ smoke here.", "can't", "don't have to / have to", "Prohibido = can't, no don't have to."], { trap: "«You don't have to park here» = no es necesario estacionar aquí. Para prohibir: You can't park here.", visual: pairs('tienes que', 'no hace falta', [['You have to pay.', "You don't have to pay."], ['She has to work.', "She doesn't have to work."]], 'Y para «prohibido»: You can\'t …') }),
			rule("Preguntas y respuestas", "Pregunta con do / does: Do you have to go? Does she have to work? Respuesta: Yes, I do. / No, I don't. / Yes, she does. / No, she doesn't. No uses «Have you to»: es un error.", [["Do you have to wear a uniform?", '¿Tienes que llevar uniforme?', 'Do you have to'], ["Does she have to work tomorrow?", '¿Tiene que trabajar mañana?', 'Does she have to']], ["¿Tiene que ir? ____ he have to go?", 'Does', 'Do / Has', "Con he se usa Does: Does he have to go?"]),
			rule("Normas y salidas corteses", "Have to sirve para reglas (Children have to go to school), para razones (I have to go) y para despedirte con educación: I have to go now. See you! Para quitar la obligación: You don't have to bring anything. Es una forma amable de decir «no hace falta».", [["Passengers have to show a ticket.", 'Los pasajeros tienen que mostrar un billete.', 'have to show'], ["You don't have to bring anything.", 'No hace falta que traigas nada.', "don't have to bring"]], ["Debo irme: I ____ go now.", 'have to', 'has to / must', "Con I se usa have to."])
		],
		remember: ["I have to; she has to; Do you have to …?", "don't have to = no hace falta. can't = prohibido.", "Detrás de have to, verbo simple."],
		vocab: `a rule = regla
a uniform = uniforme
a ticket = billete, boleto
a passenger = pasajero
a law = ley
an exam = examen
to pay = pagar
to park = estacionar
to wear = llevar puesto
to bring = traer
to show = mostrar
to smoke = fumar
free = gratis
forbidden = prohibido`,
		table: { columns: ['', 'Obligación', 'No hace falta', 'Prohibido'], rows: [['I / you / we / they', 'I have to go.', "I don't have to go.", "I can't go."], ['he / she / it', 'She has to go.', "She doesn't have to go.", "She can't go."]] },
		context: ["I have to work on Saturday, but I don't have to get up early. My sister doesn't have to work. She can sleep late. You can't park here: it's forbidden.", "Tengo que trabajar el sábado, pero no tengo que madrugar. Mi hermana no tiene que trabajar. Puede dormir hasta tarde. No se puede estacionar aquí: está prohibido."],
		mistakes: [["She has to works.", "She has to work.", "Detrás de has to va el verbo simple."], ["You don't have to park here. (prohibido)", "You can't park here.", "Para prohibir se usa can't, no don't have to."], ["Have you to go?", "Do you have to go?", "Have to se pregunta con do / does."]],
		s: `I ____ get up at six on weekdays. (work starts at seven) | have to | has to, must to, haves to | Entre semana tengo que levantarme a las seis. | Una obligación con I: have to.
She ____ work on Sunday. (her free day) | doesn't have to | don't have to, hasn't to, can't | Ella no tiene que trabajar el domingo. | No es obligatorio, con she: doesn't have to.
You ____ park here. It's forbidden. | can't | don't have to, doesn't have to, have to | No puedes estacionar aquí. Está prohibido. | Prohibido es can't, no don't have to.
We ____ pay. It's free. | don't have to | can't, doesn't have to, have to | No tenemos que pagar. Es gratis. | No hace falta con we: don't have to.
____ I have to wear a uniform? | Do | Does, Am, Are | ¿Tengo que llevar uniforme? | Have to se pregunta con do: Do I have to?
____ she have to work tomorrow? | Does | Do, Is, Has | ¿Tiene que trabajar mañana? | Con she se usa Does: Does she have to?
My brother ____ study tonight. He has an exam. | has to | have to, must to, haves to | Mi hermano tiene que estudiar esta noche. Tiene un examen. | Con he se usa has to.
Do you have to ____ early? (get up) | get up | gets up, getting up, to get up | ¿Tienes que levantarte temprano? | Después de have to va el verbo simple: get up.
I ____ go now. I'm late. | have to | has to, haves to, am to | Tengo que irme ya. Llego tarde. | Una obligación con I: have to.
Children ____ go to school. It's the law. | have to | has to, doesn't have to, haves to | Los niños tienen que ir a la escuela. Es la ley. | Una obligación con children (they): have to.
You ____ bring food. We have a lot. | don't have to | can't, have to, doesn't have to | No tienes que traer comida. Tenemos mucha. | No hace falta con you: don't have to.
He ____ wear a tie. He works at home. | doesn't have to | has to, can't, don't have to | Él no tiene que llevar corbata. Trabaja en casa. | No es necesario, con he: doesn't have to.
In a hospital you ____ be quiet. It's a rule. | have to | don't have to, doesn't have to, can't | En un hospital tienes que estar callado. Es una regla. | Una obligación con you: have to.
Do I have to pay? — No, you ____. | don't | doesn't, can't, haven't | ¿Tengo que pagar? — No. | La respuesta corta negativa: No, you don't.
Does he have to go? — Yes, he ____. | does | do, has, is | ¿Tiene que ir? — Sí. | La respuesta corta afirmativa: Yes, he does.
Passengers ____ show a ticket. | have to | has to, doesn't have to, haves to | Los pasajeros tienen que mostrar un billete. | Una obligación con passengers (they): have to.
We ____ be on time. The class starts at nine. | have to | has to, don't have to, are to | Tenemos que llegar a tiempo. La clase empieza a las nueve. | Una obligación con we: have to.
You ____ cook. I have dinner ready. | don't have to | have to, can't, doesn't have to | No tienes que cocinar. Tengo la cena lista. | No hace falta con you: don't have to.
I ____ stay. I can leave now. | don't have to | have to, can't, has to | No tengo que quedarme. Puedo irme ya. | No es necesario, con I: don't have to.
She ____ call me. I have her number. | doesn't have to | don't have to, can't, has to | Ella no tiene que llamarme. Tengo su número. | No es necesario, con she: doesn't have to.`
	}),

	fill('en_a1_2_connectors', 'and, but, or, so, because', {
		covers: ['en12.connectors'],
		hook: "Cinco palabritas unen casi todas tus frases: and (y), but (pero), or (o), so (así que) y because (porque).",
		intro: "And suma (tea and coffee), or da a elegir (tea or coffee), but contrasta (I like tea, but I don't like coffee), so cuenta el resultado (I'm tired, so I'm going to bed) y because da la razón (I'm going to bed because I'm tired). Las dos últimas dicen lo mismo en orden contrario: primero la razón con because, o primero el resultado con so. Ante but y so se suele poner una coma. Y no confundas because (porque) con why (por qué).",
		tips: [
			rule("and, or", "And suma cosas: I like tea and coffee. Or da a elegir: Do you want tea or coffee? En una lista de tres, la coma y and van antes del último: tea, coffee, and juice. En español «y» → and, «o» → or.", [["I like tea and coffee.", 'Me gustan el té y el café.', 'tea and coffee'], ["Do you want tea or coffee?", '¿Quieres té o café?', 'tea or coffee']], ["¿Quieres leche o azúcar? Do you want milk ____ sugar?", 'or', 'and / but', "Para elegir se usa or."]),
			rule("but: contraste", "But une dos ideas que se oponen: I like tea, but I don't like coffee. Delante de but se pone coma. En español «pero» → but; «sino» también suele ser but.", [["I like pizza, but I don't like pasta.", 'Me gusta la pizza, pero no la pasta.', 'but'], ["He is rich, but he isn't happy.", 'Es rico, pero no es feliz.', 'but']], ["Quiero ir, pero no puedo: I want to go, ____ I can't.", 'but', 'so / because', "Dos ideas que chocan: but."], { visual: pairs('misma dirección', 'dirección contraria', [['I like tea and coffee.', 'I like tea, but not coffee.'], ['She is smart and funny.', 'She is smart, but lazy.']], 'and suma · but contrasta.') }),
			rule("so y because", "So da el resultado: It's raining, so I'm taking an umbrella. Because da la razón: I'm taking an umbrella because it's raining. Dicen lo mismo con las dos ideas en orden contrario. Para contestar a Why? usa Because + frase: Why are you late? — Because the bus is late.", [["It's cold, so I'm wearing a coat.", 'Hace frío, así que llevo abrigo.', 'so'], ["I'm wearing a coat because it's cold.", 'Llevo abrigo porque hace frío.', 'because']], ["Estoy cansado, así que me voy a dormir: I'm tired, ____ I'm going to bed.", 'so', 'because / but', "El resultado va después de so."], { visual: { kind: 'moves', moves: [{ label: 'reason → so → result', de: ["I'm tired, so I'm going to bed."] }, { label: 'result ← because ← reason', de: ["I'm going to bed because I'm tired."] }] } }),
			rule("because no es why", "Why? pregunta «¿por qué?»; because responde «porque». En español «por qué» se escribe separado para preguntar y junto para responder; en inglés son dos palabras distintas. Y because of va con un nombre: because of the rain (a causa de).", [["Why are you late? — Because the bus is late.", '¿Por qué llegas tarde? — Porque el autobús llega tarde.', 'Because'], ["We are not going out because of the rain.", 'No salimos a causa de la lluvia.', 'because of']], ["¿Por qué? ____ are you here?", 'Why', 'Because / So', "La pregunta «¿por qué?» es Why."])
		],
		remember: ["and suma, or elige, but contrasta.", "so = resultado; because = razón.", "Why? → Because …"],
		vocab: `and = y
or = o
but = pero
so = así que
because = porque
why = por qué
tea = té
coffee = café
rich = rico
lazy = perezoso
smart = listo
an umbrella = paraguas
a coat = abrigo
tired = cansado
funny = gracioso`,
		table: { columns: ['Palabra', 'Uso', 'Ejemplo'], rows: [['and', 'sumar', 'I like tea and coffee.'], ['or', 'elegir', 'Tea or coffee?'], ['but', 'contrastar', "I like tea, but I don't like coffee."], ['so', 'resultado', "It's cold, so I'm wearing a coat."], ['because', 'razón', "I'm wearing a coat because it's cold."]] },
		context: ["I'm tired because I work a lot, so I go to bed early. I like coffee, but I drink tea at night. Do you want tea or coffee?", "Estoy cansado porque trabajo mucho, así que me acuesto temprano. Me gusta el café, pero bebo té por la noche. ¿Quieres té o café?"],
		mistakes: [["I'm tired because so I sleep.", "I'm tired, so I sleep.", "No se juntan dos conectores: elige so o because."], ["Because are you late?", "Why are you late?", "Para preguntar «¿por qué?» se usa Why."], ["I like tea and I don't like coffee.", "I like tea, but I don't like coffee.", "Dos ideas que chocan: but."]],
		s: `I like tea ____ coffee. Both are good. | and | but, or, so | Me gustan el té y el café. Los dos son buenos. | Se suman dos cosas: and.
Do you want tea ____ coffee? | or | and, but, so | ¿Quieres té o café? | Para elegir entre dos: or.
I like pizza, ____ I don't like pasta. | but | and, or, because | Me gusta la pizza, pero no la pasta. | Dos ideas que chocan: but.
It's raining, ____ I'm taking an umbrella. | so | but, or, because | Está lloviendo, así que llevo paraguas. | Resultado de la lluvia: so.
I'm taking an umbrella ____ it's raining. | because | so, but, or | Llevo paraguas porque llueve. | Razón de llevar paraguas: because.
She is tired ____ she works a lot. | because | so, but, or | Ella está cansada porque trabaja mucho. | Razón del cansancio: because.
She works a lot, ____ she is tired. | so | because, but, or | Ella trabaja mucho, así que está cansada. | Resultado de trabajar: so.
He is rich, ____ he isn't happy. | but | so, because, or | Es rico, pero no es feliz. | Dos ideas que chocan: but.
We can go to the park ____ stay home. | or | and, but, so | Podemos ir al parque o quedarnos en casa. | Para elegir entre dos opciones: or.
I'm hungry, ____ I'm eating a sandwich. | so | because, but, or | Tengo hambre, así que como un sándwich. | Resultado del hambre: so.
I'm eating a sandwich ____ I'm hungry. | because | so, but, or | Como un sándwich porque tengo hambre. | Razón de comer: because.
She speaks English ____ Spanish. | and | but, so, because | Ella habla inglés y español. | Se suman dos idiomas: and.
I want to go, ____ I can't. I have to work. | but | so, because, or | Quiero ir, pero no puedo. Tengo que trabajar. | Dos ideas que chocan: but.
Why are you late? — ____ my bus is late. | Because | So, But, Or | ¿Por qué llegas tarde? — Porque mi autobús llega tarde. | La respuesta a Why? es Because.
It's cold, ____ I'm wearing a coat. | so | because, but, or | Hace frío, así que llevo abrigo. | Resultado del frío: so.
I'm not going out ____ it's cold. | because | so, but, or | No salgo porque hace frío. | Razón de no salir: because.
My brother is smart, ____ he is lazy. | but | so, because, or | Mi hermano es listo, pero es perezoso. | Dos ideas que chocan: but.
You can have fries ____ salad. (uno u otro) | or | and, but, so | Puedes tomar papas fritas o ensalada. | Para elegir entre dos: or.
I'm tired, ____ I'm going to bed. | so | because, but, or | Estoy cansado, así que me voy a la cama. | Resultado del cansancio: so.
I go to bed early ____ I'm tired. | because | so, but, or | Me acuesto temprano porque estoy cansado. | Razón de acostarse: because.`
	}),

	fill('en_a1_2_comparatives', "Comparativos: -er than, more than", {
		covers: ['en12.comparatives'],
		hook: "En español «más grande que» se hace con dos palabras. En inglés basta una: bigger than. Pero no mezcles: «more bigger» no existe.",
		intro: "Para comparar dos cosas el inglés tiene dos caminos. Los adjetivos cortos añaden -er y than: bigger than, older than, cheaper than. Los adjetivos largos usan more y than: more expensive than, more interesting than. Hay dos irregulares que debes aprender: good → better, bad → worse. Y hay una trampa muy común: no se dice «more bigger» (dos veces la comparación) ni «bigger that». Después de than puedes usar un pronombre de objeto: taller than me.",
		tips: [
			rule("Adjetivos cortos: -er than", "Con un adjetivo de una sílaba se añade -er: old → older, tall → taller, cheap → cheaper. Si acaba en -e, solo -r: nice → nicer. Si acaba en consonante tras una vocal corta, se duplica: big → bigger, hot → hotter. Con -y se cambia por -ier: happy → happier, easy → easier.", [["My sister is taller than me.", 'Mi hermana es más alta que yo.', 'taller than'], ["Summer is hotter than spring.", 'El verano es más caluroso que la primavera.', 'hotter than']], ["Grande → ____ (than).", 'bigger', 'biger / more big', "Se duplica la g: bigger."], { visual: pairs('adjetivo', 'comparativo', [['old, tall, cheap', 'older, taller, cheaper'], ['nice, large', 'nicer, larger'], ['big, hot', 'bigger, hotter'], ['happy, easy', 'happier, easier']], 'Se añade -er · -r · se duplica · -y → -ier.') }),
			rule("Adjetivos largos: more … than", "Con adjetivos largos (dos o más sílabas) se pone more delante y no se cambia el adjetivo: expensive → more expensive, interesting → more interesting, difficult → more difficult. En español también hay dos palabras: más caro que → more expensive than.", [["This phone is more expensive than that one.", 'Este teléfono es más caro que ese.', 'more expensive than'], ["The movie is more interesting than the book.", 'La película es más interesante que el libro.', 'more interesting than']], ["Más caro que: ____ expensive than.", 'more', 'most / -er', "Un adjetivo largo usa more: more expensive."]),
			rule("Irregulares: better y worse", "Good y bad no siguen la regla: good → better, bad → worse. Better = mejor (que), worse = peor (que). No se dice «gooder» ni «more good».", [["Your pizza is better than mine.", 'Tu pizza es mejor que la mía.', 'better than'], ["Today the weather is worse than on Monday.", 'Hoy el tiempo es peor que el lunes.', 'worse than']], ["Peor que: ____ than.", 'worse', 'badder / more bad', "Bad es irregular: worse."]),
			rule("Traps: than and no double", "«Más que» se dice than, no that: older than me. No se mezclan los dos caminos: «more bigger», «more better» son errores; es bigger o more expensive. Después de than se usa me, him, her, us, them: taller than him. Y no hay «de»: «bigger of a dog» es un error.", [["He is older than her.", 'Él es mayor que ella.', 'older than her'], ["It is bigger than that car.", 'Es más grande que ese carro.', 'bigger than']], ["Más viejo que yo: older ____ me.", 'than', 'that / of', "La comparación usa than."], { trap: "No existe «more bigger»: o se añade -er (bigger) o se pone more (more expensive), nunca los dos." })
		],
		remember: ["Corto: -er than (bigger, older). Largo: more … than.", "good → better, bad → worse.", "than, no that. Nunca «more bigger»."],
		vocab: `big = grande
small = pequeño
old = viejo
young = joven
tall = alto
cheap = barato
expensive = caro
hot = caluroso
cold = frío
fast = rápido
easy = fácil
difficult = difícil
interesting = interesante
good = bueno
bad = malo
a phone = teléfono
a movie = película`,
		table: { columns: ['Adjetivo', 'Comparativo', 'Regla'], rows: [['old', 'older than', '+ -er'], ['big', 'bigger than', 'duplica la consonante'], ['happy', 'happier than', 'y → ier'], ['expensive', 'more expensive than', 'more + adjetivo'], ['good', 'better than', 'irregular'], ['bad', 'worse than', 'irregular']] },
		context: ["My sister is older than me, but I'm taller than her. Her phone is more expensive than mine, but my camera is better. Today the weather is worse than Monday.", "Mi hermana es mayor que yo, pero yo soy más alto que ella. Su teléfono es más caro que el mío, pero mi cámara es mejor. Hoy el tiempo es peor que el lunes."],
		mistakes: [["He is more tall than me.", "He is taller than me.", "Con adjetivos cortos se añade -er."], ["It is more bigger than that.", "It is bigger than that.", "No se usa more con -er."], ["She is older that me.", "She is older than me.", "Para comparar se usa than."]],
		s: `A car is ____ than a bike. (fast) | faster | more fast, fastest, fast | Un carro es más rápido que una bici. | Adjetivo corto: fast + -er.
This book is ____ than that one. (old) | older | more old, oldest, old | Este libro es más viejo que ese. | Adjetivo corto: old + -er.
My sister is ____ than me. (tall) | taller | more tall, tallest, tall | Mi hermana es más alta que yo. | Adjetivo corto: tall + -er.
Summer is ____ than spring. (hot) | hotter | more hot, hoter, hottest | El verano es más caluroso que la primavera. | Vocal corta + consonante: se duplica la t, hotter.
This phone is ____ than that one. (expensive) | more expensive | expensiver, expensive, most expensive | Este teléfono es más caro que ese. | Adjetivo largo: more expensive.
English is ____ than math. (easy) | easier | more easy, easyer, easiest | El inglés es más fácil que las matemáticas. | Termina en -y: y → ier, easier.
This movie is ____ than the book. (interesting) | more interesting | interestinger, most interesting, more interest | Esta película es más interesante que el libro. | Adjetivo largo: more interesting.
Your pizza is ____ than mine. (good) | better | gooder, more good, best | Tu pizza es mejor que la mía. | Good es irregular: better.
Today the weather is ____ than on Monday. (bad) | worse | badder, more bad, worst | Hoy el tiempo es peor que el lunes. | Bad es irregular: worse.
A bus is ____ than a taxi. (cheap) | cheaper | more cheap, cheapest, cheapper | Un autobús es más barato que un taxi. | Adjetivo corto: cheap + -er.
Chicago is ____ than my town. (big) | bigger | biger, more big, biggest | Chicago es más grande que mi pueblo. | Vocal corta + consonante: se duplica la g, bigger.
My brother is ____ than me. (young) | younger | more young, youngest, youngger | Mi hermano es más joven que yo. | Adjetivo corto: young + -er.
A cat is ____ a dog. (small) | smaller than | smaller that, more small than, small than | Un gato es más pequeño que un perro. | Comparativo + than: smaller than.
I'm ____ than my brother. (happy) | happier | happyer, happiest, happy | Soy más feliz que mi hermano. | Termina en -y: y → ier, happier.
Today is ____ than yesterday. (cold) | colder | more cold, coldest, coldder | Hoy hace más frío que ayer. | Adjetivo corto: cold + -er.
This exercise is ____ than the last one. (difficult) | more difficult | difficulter, most difficult, more difficulter | Este ejercicio es más difícil que el último. | Adjetivo largo: more difficult.
My car is ____ than your car. (new) | newer | more new, newest, new | Mi carro es más nuevo que el tuyo. | Adjetivo corto: new + -er.
New York is ____ than Chicago. (famous) | more famous | famouser, most famous, famous | Nueva York es más famosa que Chicago. | Adjetivo largo: more famous.
A diamond is ____ than a stone. (expensive) | more expensive | expensiver, most expensive, expensive | Un diamante es más caro que una piedra. | Adjetivo largo: more expensive.
He is older than ____. (yo) | me | I, my, mine | Él es mayor que yo. | Después de than va el pronombre de objeto: me.`
	}),

	read('en_a1_2_read_compare', 'Alaska and Texas', {
		covers: ['en12.comparatives', 'en12.quantity'],
		hook: "Puedes poner dos Texas dentro de Alaska y todavía sobra sitio. Pero en Texas viven cuarenta veces más personas.",
		intro: "Alaska y Texas son los dos estados más grandes de Estados Unidos, pero casi no se parecen. Este texto los compara con datos verdaderos: tamaño, población, tiempo y hasta horas de sol. Fíjate en los comparativos: bigger than, warmer than, more people than. Lee primero para saber cuál es más grande y cuál más poblado, y después busca las cifras: thirty million, 730,000, minus forty degrees.",
		tips: [
			rule("Comparativos en un texto", "En un texto de comparación, cada than separa las dos cosas: Alaska is bigger than Texas. Primero está lo que se describe y después con lo que se compara. Apunta dos columnas: Alaska y Texas. Cada comparativo te dice cuál tiene más.", [["Alaska is bigger than Texas.", 'Alaska es más grande que Texas.', 'bigger than'], ["Texas has more people than Alaska.", 'Texas tiene más gente que Alaska.', 'more people than']], ["«Texas has more people than Alaska» significa…", 'Texas tiene más gente', 'Alaska tiene más gente / Tienen la misma gente', "More … than: Texas tiene más personas."], { visual: pairs('Alaska', 'Texas', [['bigger (más grande)', 'smaller (más pequeño)'], ['fewer people: 730,000', 'more people: 30 million'], ['colder in winter', 'warmer in winter'], ['longer days in June', 'shorter days in June']], 'Cada fila compara una cosa.') }),
			rule("Números grandes", "Thirty million = 30.000.000; 730,000 = setecientos treinta mil; minus forty = menos cuarenta (grados). La coma separa los miles en inglés: 730,000. Y las millas son millas: no las conviertas con prisa, una milla son 1,6 km.", [["About 30 million people live in Texas.", 'Unos 30 millones de personas viven en Texas.', '30 million'], ["It is colder than minus forty degrees.", 'Hace más frío que cuarenta bajo cero.', 'minus forty']], ["730,000 se lee…", 'seven hundred thirty thousand', 'seventy-three thousand / seven thousand thirty', "730,000 = seven hundred thirty thousand."]),
			rule("Palabras del texto", "A state es un estado; a capital, una capital; the weather, el tiempo atmosférico; a boat, un barco; sunlight, luz del sol; to arrive, llegar. Capital (la ciudad) también se llama capital en español: Juneau es la capital de Alaska.", [["Juneau is the capital of Alaska.", 'Juneau es la capital de Alaska.', 'capital'], ["You arrive by plane or by boat.", 'Se llega en avión o en barco.', 'by plane or by boat']], ["The weather es…", 'el tiempo atmosférico', 'el tiempo (horas) / el clima político', "The weather = el tiempo que hace."])
		],
		remember: ["than separa lo comparado: bigger than, more people than.", "30 million, 730,000, minus forty.", "the capital, the weather, by boat."],
		exam: EXAM_READ,
		vocab: `a state = estado
a capital = capital
a city = ciudad
the weather = el tiempo atmosférico
a boat = barco
sunlight = luz del sol
a road = carretera
a mile = milla
million = millón
thousand = mil
different = distinto
colder = más frío
warmer = más cálido
longer = más largo`,
		passageTitle: 'Alaska and Texas',
		text: `Alaska and Texas are the two biggest states in the United States, but they are very different. Alaska is much bigger than Texas: you can put two Texases inside Alaska, and there is still space.

But Texas has many more people than Alaska. About thirty million people live in Texas, and only about 730,000 live in Alaska. Houston, the biggest city in Texas, is much bigger than Anchorage, the biggest city in Alaska.

The weather is very different too. In summer Dallas is hot, and in winter it is warmer than Fairbanks, Alaska. Some winter days in Fairbanks are colder than minus forty degrees. But in June the days in Fairbanks are longer than the days in Dallas: the sun stays up for almost twenty-two hours.

The capital of Alaska, Juneau, has no road to the rest of the state. You arrive by plane or by boat. In Texas it is easier: the capital, Austin, has highways in every direction.

So which state is better? Texans say Texas, Alaskans say Alaska, and both are happy at home.`,
		tr: `Alaska y Texas son los dos estados más grandes de Estados Unidos, pero son muy distintos. Alaska es mucho más grande que Texas: puedes meter dos Texas dentro de Alaska y todavía sobra espacio.

Pero Texas tiene muchas más personas que Alaska. En Texas viven unos treinta millones de personas y en Alaska solo unas 730.000. Houston, la ciudad más grande de Texas, es mucho más grande que Anchorage, la ciudad más grande de Alaska.

El tiempo también es muy distinto. En verano Dallas es calurosa y en invierno es más cálida que Fairbanks, en Alaska. Algunos días de invierno en Fairbanks hace más de cuarenta grados bajo cero. Pero en junio los días en Fairbanks son más largos que en Dallas: el sol está en el cielo casi veintidós horas.

La capital de Alaska, Juneau, no tiene carretera al resto del estado. Se llega en avión o en barco. En Texas es más fácil: la capital, Austin, tiene autopistas en todas las direcciones.

Entonces, ¿qué estado es mejor? Los tejanos dicen que Texas, los alaskeños dicen que Alaska, y los dos son felices en casa.`,
		q: `Which state is bigger? | Texas | They are the same | *Alaska || «Alaska is much bigger than Texas.» || ¿Qué estado es más grande?
How many Texases fit inside Alaska? | one | *two | ten || «You can put two Texases inside Alaska.» || ¿Cuántos Texas caben dentro de Alaska?
Which state has more people? | Alaska | They have the same | *Texas || «Texas has many more people than Alaska.» || ¿Qué estado tiene más gente?
About how many people live in Texas? | three million | *thirty million | 730,000 || «About thirty million people live in Texas.» || ¿Cuántas personas viven en Texas aproximadamente?
About how many people live in Alaska? | thirty million | *730,000 | seven million || «Only about 730,000 live in Alaska.» || ¿Cuántas personas viven en Alaska aproximadamente?
Which city is bigger? | Anchorage | They are the same | *Houston || «Houston is much bigger than Anchorage.» || ¿Qué ciudad es más grande?
How is Dallas in winter? | colder than Fairbanks | *warmer than Fairbanks | the same as Fairbanks || «In winter it is warmer than Fairbanks.» || ¿Cómo es Dallas en invierno?
How cold are some winter days in Fairbanks? | colder than zero | warmer than zero | *colder than minus forty degrees || «Some winter days in Fairbanks are colder than minus forty degrees.» || ¿Qué frío hace algunos días de invierno en Fairbanks?
How long does the sun stay up in Fairbanks in June? | six hours | twelve hours | *almost twenty-two hours || «The sun stays up for almost twenty-two hours.» || ¿Cuánto tiempo está el sol en el cielo en Fairbanks en junio?
Which days are longer in June? | in Dallas | the same | *in Fairbanks || «The days in Fairbanks are longer than the days in Dallas.» || ¿Qué días son más largos en junio?
What is the capital of Alaska? | Anchorage | Austin | *Juneau || «The capital of Alaska, Juneau.» || ¿Cuál es la capital de Alaska?
How do you arrive in Juneau? | by car | by train | *by plane or by boat || «It has no road to the rest of the state. You arrive by plane or by boat.» || ¿Cómo se llega a Juneau?
What is the capital of Texas? | Houston | Dallas | *Austin || «The capital, Austin.» || ¿Cuál es la capital de Texas?
How does the text end? | Texas is better | Alaska is better | *Both are happy at home || «Both are happy at home.» || ¿Cómo termina el texto?`
	}),

	listen('en_a1_2_listen_signs', 'Announcements', {
		covers: ['en12.time', 'en12.imperative', 'en12.quantity'],
		hook: "Tres anuncios, tres lugares y un viajero: una tienda que cierra, un andén y una puerta de embarque.",
		intro: "En una tienda, una estación y un aeropuerto se oyen los anuncios con el mismo tipo de frases: Attention, shoppers; The train leaves at 6:15; Flight 482 is now boarding; Please do not leave your bags alone. Escucharás horas, números de andén y de puerta, un precio y varios imperativos con please. El viajero, Tim, comenta lo que oye. Escucha una vez para saber en qué lugar estás y otra para apuntar cada número.",
		tips: [
			rule("Los avisos empiezan con una señal", "Cada anuncio empieza con una palabra de aviso: Attention, shoppers / passengers / ladies and gentlemen. Después va el mensaje y, a menudo, una orden con please: Please bring your things to the checkout. Detecta primero quién habla (tienda, estación o aeropuerto).", [["Attention, passengers.", 'Atención, pasajeros.', 'Attention'], ["Please do not leave your bags alone.", 'Por favor, no deje sus maletas solas.', 'Please do not']], ["«Atención, pasajeros» se dice ____, passengers.", 'Attention', 'Listen / Hello', "Los anuncios empiezan con Attention."], { visual: { kind: 'moves', moves: [{ label: 'Store', de: ['Attention, shoppers.', 'The store closes in ten minutes.'] }, { label: 'Station', de: ['The train leaves from Track 4 at 6:15 p.m.'] }, { label: 'Airport', de: ['Flight 482 is now boarding at Gate 12.'] }] } }),
			rule("Números que hay que cazar", "Los números importantes de un anuncio: la hora (6:15 p.m.), el andén (Track 4), la puerta (Gate 12), el vuelo (Flight 482), las filas (rows 20 to 30) y un precio (fifty cents a pound). Escríbelos mientras oyes, uno por uno.", [["Flight 482 is boarding at Gate 12.", 'El vuelo 482 embarca por la puerta 12.', 'Flight 482,Gate 12'], ["Bananas are fifty cents a pound.", 'Los plátanos cuestan cincuenta centavos la libra.', 'fifty cents a pound']], ["«Puerta 12» se dice ____ 12.", 'Gate', 'Door / Port', "La puerta de embarque se llama gate."]),
			rule("Órdenes con please", "Los anuncios usan el imperativo con please: Please stand behind the yellow line. Please come to Gate 12. Para prohibir: Please do not leave your bags alone. Es el mismo imperativo que ya conoces: verbo simple, sin sujeto.", [["Please stand behind the yellow line.", 'Por favor, permanezca detrás de la línea amarilla.', 'Please stand'], ["Please come to Gate 12 now.", 'Por favor, acuda a la puerta 12 ahora.', 'Please come']], ["«No deje sus maletas»: Please ____ leave your bags.", 'do not', 'not / no', "El negativo del imperativo es do not (o don't) + verbo."])
		],
		remember: ["Attention, shoppers / passengers …", "Track 4, Gate 12, Flight 482, 6:15 p.m.", "Please + verbo simple; Please do not + verbo."],
		exam: EXAM_LISTEN,
		vocab: `a shopper = comprador
a passenger = pasajero
a checkout = caja
on sale = en oferta
a pound = libra (unos 450 g)
a track = andén, vía
a gate = puerta de embarque
a flight = vuelo
a row = fila
a bag = bolsa, maleta
an ID = documento de identidad
a boarding pass = tarjeta de embarque
a yellow line = línea amarilla
alone = solo
to board = embarcar
the last call = última llamada`,
		speakers: { Announcer: 'female', Tim: 'male' },
		passageTitle: 'Announcements',
		text: `Announcer: Attention, shoppers. Fresh Market closes in ten minutes, at 5:00 p.m. Please bring your things to the checkout. Bananas are on sale today: fifty cents a pound.
Tim: Fifty cents a pound! I need a sandwich and some water for the trip.
Announcer: Attention, passengers. The train to the airport leaves from Track 4 at 6:15 p.m. Please do not leave your bags alone.
Tim: Track 4. Where is Track 4? Oh, there it is.
Announcer: The train is now boarding. Please stand behind the yellow line.
Announcer: Good evening. Flight 482 to Denver is on time. Please have your boarding pass and your ID ready.
Tim: Boarding pass, ID... where are they? Here they are!
Announcer: Flight 482 to Denver is now boarding at Gate 12. Passengers in rows 20 to 30, please board now.
Tim: Row 24. That's me!
Announcer: This is the last call for Flight 482 to Denver. Please come to Gate 12 now.
Tim: Wait for me! I'm running!
Announcer: The gate closes in two minutes.`,
		tr: `Locutora: Atención, clientes. Fresh Market cierra en diez minutos, a las 5:00 de la tarde. Por favor, lleven sus cosas a la caja. Hoy los plátanos están en oferta: cincuenta centavos la libra.
Tim: ¡Cincuenta centavos la libra! Necesito un sándwich y agua para el viaje.
Locutora: Atención, pasajeros. El tren al aeropuerto sale de la vía 4 a las 6:15 de la tarde. Por favor, no dejen sus maletas solas.
Tim: Vía 4. ¿Dónde está la vía 4? ¡Ah, allí está!
Locutora: El tren está embarcando. Por favor, permanezcan detrás de la línea amarilla.
Locutora: Buenas noches. El vuelo 482 a Denver sale a la hora. Por favor, tengan a mano su tarjeta de embarque y su documento de identidad.
Tim: Tarjeta de embarque, documento... ¿dónde están? ¡Aquí están!
Locutora: El vuelo 482 a Denver está embarcando ahora por la puerta 12. Los pasajeros de las filas 20 a 30, embarquen ahora, por favor.
Tim: Fila 24. ¡Soy yo!
Locutora: Esta es la última llamada para el vuelo 482 a Denver. Por favor, acuda a la puerta 12 ahora.
Tim: ¡Esperen! ¡Estoy corriendo!
Locutora: La puerta cierra en dos minutos.`,
		q: `What is the first announcement about? | a train | a flight | *a store || «Attention, shoppers. Fresh Market closes in ten minutes.» || ¿De qué trata el primer anuncio?
What time does the store close? | at 6:15 p.m. | at 9:00 p.m. | *at 5:00 p.m. || «Closes in ten minutes, at 5:00 p.m.» || ¿A qué hora cierra la tienda?
What is on sale today? | bread | *bananas | sandwiches || «Bananas are on sale today.» || ¿Qué está en oferta hoy?
How much are the bananas? | five dollars a pound | *fifty cents a pound | fifteen cents a pound || «Fifty cents a pound.» || ¿Cuánto cuestan los plátanos?
What does Tim need for the trip? | a coat | a map | *a sandwich and some water || «I need a sandwich and some water for the trip.» || ¿Qué necesita Tim para el viaje?
Where does the train to the airport leave from? | Gate 12 | Track 14 | *Track 4 || «The train to the airport leaves from Track 4.» || ¿De dónde sale el tren al aeropuerto?
What time does the train leave? | at 5:00 p.m. | at 7:15 p.m. | *at 6:15 p.m. || «At 6:15 p.m.» || ¿A qué hora sale el tren?
What can't passengers do with their bags? | carry them | *leave them alone | open them || «Please do not leave your bags alone.» || ¿Qué no pueden hacer los pasajeros con sus maletas?
Where must passengers stand? | on the train | in line at the gate | *behind the yellow line || «Please stand behind the yellow line.» || ¿Dónde deben ponerse los pasajeros?
Where is Flight 482 going? | to Dallas | to Chicago | *to Denver || «Flight 482 to Denver.» || ¿Adónde va el vuelo 482?
Which gate is it? | Gate 2 | Gate 21 | *Gate 12 || «Now boarding at Gate 12.» || ¿Cuál es la puerta?
Which rows board first? | rows 2 to 3 | rows 1 to 10 | *rows 20 to 30 || «Passengers in rows 20 to 30, please board now.» || ¿Qué filas embarcan primero?
What is Tim's row? | row 4 | row 42 | *row 24 || «Row 24. That's me!» || ¿Cuál es la fila de Tim?
What happens at the end? | Tim loses his bag | *Tim runs to the gate | The flight is cancelled || «Wait for me! I'm running!» || ¿Qué pasa al final?`
	}),

	cloze('en_a1_2_cloze_baker', "A baker's day", {
		covers: ['en12.simple-or-continuous', 'en12.present-continuous', 'en12.going-to', 'en12.have-to', 'en12.comparatives', 'en12.connectors', 'en12.can', 'en12.countable', 'en12.object-pronouns', 'en12.like-ing'],
		hook: "Una panadera de un pueblo de Vermont, catorce huecos y todo el nivel: presente, ahora, plan, obligación y comparación.",
		intro: "Nora hornea pan en un pueblo pequeño de Vermont y faltan catorce palabras de su día. Necesitas casi todo lo que has visto en este nivel: el presente simple de las costumbres, el continuo de ahora, going to para el plan de mañana, have to, un comparativo, un pronombre de objeto, any, y los conectores. Cada hueco lleva una pista con el verbo o el significado. Lee el texto entero antes de escribir y busca las palabras de tiempo: every day, right now, tomorrow.",
		tips: [
			rule("Busca la palabra clave", "Las palabras de tiempo te dicen el tiempo verbal: every day, always → presente simple; right now, Look! → presente continuo; tomorrow, next week → going to. Cuando veas una de ellas en el texto, ya sabes qué escribir.", [["She gets up every day at 3:30.", 'Ella se levanta todos los días a las 3:30.', 'gets up every day'], ["Right now she is making bread.", 'Ahora mismo está haciendo pan.', 'is making'], ["Tomorrow she is going to bake a cake.", 'Mañana va a hornear un pastel.', 'is going to bake']], ["Mañana ella ____ hornear un pastel.", 'is going to', 'bakes / is baking to', "Tomorrow indica un plan: is going to + verbo."], { visual: pairs('palabra clave', 'qué escribir', [['every day, always, usually', 'presente simple (gets)'], ['right now, Look!', 'am / is / are + -ing'], ['tomorrow, next week', 'am / is / are going to + verbo'], ['has an exam, has a rule', 'has to + verbo']]) }),
			rule("¿Quién lo hace?", "Antes de escribir un verbo, pregunta quién lo hace: she y it llevan -s o is (gets, opens, is making); I, you, we y they no (get, are making). Después de can, to y going to, el verbo va simple, sin -s.", [["She gets up early. They get up early.", 'Ella se levanta temprano. Ellos se levantan temprano.', 'gets,get'], ["The bakery opens at six.", 'La panadería abre a las seis.', 'opens']], ["La tienda ____ a las seis. (open)", 'opens', 'open / is open', "The bakery es it: opens."]),
			rule("Causas y resultados", "Because da la razón y so, el resultado. Si el hueco está entre dos ideas, mira qué relación tienen: Nora is tired because she gets up early; she gets up early, so she is tired. Con but, la segunda idea es contraria.", [["She is tired because she gets up early.", 'Está cansada porque se levanta temprano.', 'because'], ["She gets up early, so she is tired.", 'Se levanta temprano, así que está cansada.', 'so']], ["Está cansada, ____ se acuesta temprano.", 'so', 'because / but', "El resultado va después de so."])
		],
		remember: ["Clave de tiempo: every day → simple; right now → -ing; tomorrow → going to.", "¿Quién lo hace? -s para he / she / it.", "because = razón; so = resultado."],
		vocab: `a baker = panadero
a bakery = panadería
a loaf = barra de pan
bread = pan
a customer = cliente
a recipe = receta
a secret = secreto
a wedding = boda
a cake = pastel
to bake = hornear
to make = hacer
to get up = levantarse
tired = cansado
free time = tiempo libre`,
		text: `Nora is a baker in a small town in Vermont. She [gets up|get up · every day|get up,is getting up,getting up|Every day es una costumbre: con she, gets up.] at 3:30 a.m. because the bakery [opens|open · at 6:00|open,is opening,opening|Es una costumbre, con the bakery (it): opens.] at six, and she [has to|have to · obligación|have to,doesn't have to,can|Con she la obligación es has to.] make a lot of bread before that.

Right now she [is making|make · right now|makes,make,is make|Right now pide presente continuo: is making.] forty loaves. Nora loves [baking|bake · love + -ing|bake,to baking,bakes|Tras love va un verbo en -ing: baking.], and she never eats bread from the supermarket because her bread is [better|good|gooder,more good,best|Good es irregular: better.] than that. Her customers love [it|el pan|them,him,her|Bread es una cosa en singular: it.], and a lot of people [come|come · every morning|are coming,comes,coming|Es una costumbre, con a lot of people (they): come.] to the bakery before work.

Nora is very tired in the evening, [so|resultado|because,but,or|El resultado del cansancio va después de so.] she goes to bed at 7:00 p.m. She doesn't have [any|negativa|some,a,an|En una negativa se usa any.] free time, but she is happy.

Today a tourist [is asking|ask · now|asks,ask,is ask|Now pide presente continuo: is asking.] for a recipe, but Nora [doesn't|negativa|don't,isn't,can't|Con she, el negativo del simple: doesn't.] give recipes. "It's a secret!" she says. Tomorrow she [is going to|plan|goes to,is go to,going to|Tomorrow indica un plan: is going to + verbo.] bake a very big cake for a wedding, so she [can't|can · negativo|can,don't,cans|El negativo de can es can't, sin do.] sleep late.`,
		tr: `Nora es panadera en un pueblo pequeño de Vermont. Se levanta todos los días a las 3:30 de la mañana porque la panadería abre a las seis, y tiene que hacer mucho pan antes.

Ahora mismo está haciendo cuarenta barras. A Nora le encanta hornear y nunca come pan del supermercado porque su pan es mejor que ese. Sus clientes lo adoran, y mucha gente viene a la panadería antes de ir a trabajar.

Por la tarde Nora está muy cansada, así que se acuesta a las 7:00 de la tarde. No tiene tiempo libre, pero es feliz.

Hoy una turista está pidiendo una receta, pero Nora no da recetas. «¡Es un secreto!», dice. Mañana va a hornear un pastel muy grande para una boda, así que no puede dormir hasta tarde.`
	}),

	read('en_a1_2_read_review', 'Lunch in the skyway', {
		covers: ['en12.simple-or-continuous', 'en12.present-continuous', 'en12.going-to', 'en12.have-to', 'en12.comparatives', 'en12.connectors'],
		hook: "Hace quince grados bajo cero, pero Ben no lleva abrigo: toda la ciudad está unida por pasillos de cristal.",
		intro: "Minneapolis tiene inviernos muy fríos y una solución curiosa: el skyway, una red de puentes de cristal de casi diez millas que une edificios, oficinas, cafés y tiendas. Allí la gente va a trabajar sin salir a la calle. Ben y su hermana Ana, personajes inventados, comen juntos en una cafetería de la red. El texto mezcla todo lo del nivel: costumbres, lo que pasa ahora, planes, obligaciones y comparaciones. Lee una vez entero y otra para apuntar quién hace qué.",
		tips: [
			rule("Costumbres y ahora", "En el texto se mezclan costumbres (Ben takes the bus every morning) y acciones de ahora (Ana is drinking hot chocolate). Pregúntate en cada verbo: ¿es una costumbre o es algo que pasa ahora? Te lo dicen every, usually y now, today, right now.", [["Ben takes the bus every morning.", 'Ben toma el autobús cada mañana.', 'takes'], ["Ana is drinking hot chocolate.", 'Ana está tomando chocolate caliente.', 'is drinking']], ["«Cada mañana» pide…", 'presente simple', 'presente continuo / going to', "Every morning es una costumbre: presente simple."], { visual: pairs('costumbre', 'ahora', [['Ben takes the bus every morning.', 'Ana is drinking hot chocolate.'], ['They always meet here.', 'She is reading the menu.']], 'Cada verbo tiene su palabra de tiempo.') }),
			rule("Planes y normas", "Going to cuenta los planes (Ana is going to walk to a bookstore). Have to cuenta las obligaciones (Ben has to go back to the office). Y don't have to dice que algo no hace falta. Apunta los dos para saber qué hace cada uno después de comer.", [["Ana is going to walk to a bookstore.", 'Ana va a caminar hasta una librería.', 'is going to walk'], ["Ben has to go back to the office.", 'Ben tiene que volver a la oficina.', 'has to go']], ["«Tiene que volver» = He ____ go back.", 'has to', 'is going / have to', "Con he, la obligación es has to."]),
			rule("Comparar y conectar", "El texto compara (the skyway is warmer than the street) y une ideas con because y so. Para entender cada frase, busca el than y el because: lo que va antes y después te dice la comparación y la razón.", [["The skyway is warmer than the street.", 'El skyway es más cálido que la calle.', 'warmer than'], ["It's cold, so I'd like something hot.", 'Hace frío, así que quiero algo caliente.', 'so']], ["Warmer than the street = ____ la calle.", 'más cálido que', 'tan cálido como / menos cálido que', "Warmer than = más cálido que."])
		],
		remember: ["every day → simple; now → continuo.", "going to = plan; has to = obligación.", "than compara; because da la razón; so da el resultado."],
		exam: EXAM_READ,
		vocab: `downtown = el centro
a skyway = pasillo elevado
a bridge = puente
glass = cristal
an office = oficina
a bookstore = librería
hot chocolate = chocolate caliente
a menu = carta
a coat = abrigo
a degree = grado
a sister = hermana
comfortable = cómodo
already = ya
careful = cuidadoso`,
		passageTitle: 'Lunch in the skyway',
		text: `Ben works downtown in Minneapolis, a city in Minnesota with very cold winters. Every morning he takes the bus to his office at eight. Today it's minus fifteen degrees Fahrenheit outside, but Ben isn't wearing a big coat. He is in the skyway.

The skyway is a system of glass bridges between buildings. It is almost ten miles long, and it connects a lot of offices, stores, and cafés. In winter thousands of people use it every day, so they never have to go outside. It is warmer than the street, and it is more comfortable.

At noon Ben has lunch with his sister Ana. They always meet at the same café on the second floor of a building. Ana is already there. She is drinking a hot chocolate and reading the menu.

"What are you going to eat?" she asks.
"I want some soup," Ben says. "It's cold, so I'd like something hot."
Ana wants a sandwich because she isn't very hungry.

After lunch Ben has to go back to the office, but Ana is going to walk to a bookstore. "Be careful outside!" Ben says. "Don't worry," Ana answers. "I'm not going outside. The bookstore is in the skyway too!"`,
		tr: `Ben trabaja en el centro de Minneapolis, una ciudad de Minnesota con inviernos muy fríos. Cada mañana toma el autobús hasta su oficina a las ocho. Hoy hace quince grados Fahrenheit bajo cero afuera, pero Ben no lleva un abrigo grande. Está en el skyway.

El skyway es un sistema de puentes de cristal entre edificios. Mide casi diez millas y conecta muchas oficinas, tiendas y cafeterías. En invierno miles de personas lo usan cada día, así que nunca tienen que salir a la calle. Es más cálido que la calle y más cómodo.

Al mediodía Ben almuerza con su hermana Ana. Siempre se encuentran en la misma cafetería, en el segundo piso de un edificio. Ana ya está allí. Está tomando un chocolate caliente y leyendo la carta.

—¿Qué vas a comer? —pregunta.
—Quiero una sopa —dice Ben—. Hace frío, así que me apetece algo caliente.
Ana quiere un sándwich porque no tiene mucha hambre.

Después de comer, Ben tiene que volver a la oficina, pero Ana va a caminar hasta una librería. —¡Ten cuidado afuera! —dice Ben. —No te preocupes —contesta Ana—. No voy a salir. ¡La librería también está en el skyway!`,
		q: `In which city does Ben work? | in Chicago | in Seattle | *in Minneapolis || «Ben works downtown in Minneapolis.» || ¿En qué ciudad trabaja Ben?
How does Ben go to work every morning? | on foot | *by bus | by subway || «Every morning he takes the bus.» || ¿Cómo va Ben al trabajo cada mañana?
How cold is it today? | minus fifty | zero | *minus fifteen degrees || «Today it's minus fifteen degrees Fahrenheit.» || ¿Qué frío hace hoy?
Why isn't Ben wearing a big coat? | He is warm | He doesn't have one | *He is in the skyway || «Ben isn't wearing a big coat. He is in the skyway.» || ¿Por qué no lleva Ben un abrigo grande?
What is the skyway? | a type of bus | a train | *a system of glass bridges between buildings || «A system of glass bridges between buildings.» || ¿Qué es el skyway?
How long is the skyway? | about one mile | *almost ten miles | about a hundred miles || «It is almost ten miles long.» || ¿Cuánto mide el skyway?
Why do people use the skyway in winter? | It is cheaper | It is faster | *They never have to go outside || «They never have to go outside.» || ¿Por qué usa la gente el skyway en invierno?
How is the skyway compared with the street? | colder | the same | *warmer and more comfortable || «It is warmer than the street, and it is more comfortable.» || ¿Cómo es el skyway comparado con la calle?
Who does Ben meet at noon? | his boss | a friend | *his sister Ana || «Ben has lunch with his sister Ana.» || ¿Con quién queda Ben al mediodía?
Where do they meet? | at the office | at a bookstore | *at the same café on the second floor || «They always meet at the same café on the second floor.» || ¿Dónde quedan?
What is Ana doing when Ben arrives? | sleeping | eating soup | *drinking a hot chocolate and reading the menu || «She is drinking a hot chocolate and reading the menu.» || ¿Qué está haciendo Ana cuando llega Ben?
What does Ben want to eat? | a sandwich | a salad | *soup || «I want some soup.» || ¿Qué quiere comer Ben?
Why does Ana want a sandwich? | It is hot | It is cheap | *She isn't very hungry || «Because she isn't very hungry.» || ¿Por qué quiere Ana un sándwich?
What is Ana going to do after lunch? | go to the office | go home | *walk to a bookstore || «Ana is going to walk to a bookstore.» || ¿Qué va a hacer Ana después de comer?
Why isn't Ana worried about the cold outside? | She has a big coat | She likes the cold | *The bookstore is in the skyway too || «I'm not going outside. The bookstore is in the skyway too!» || ¿Por qué no se preocupa Ana por el frío de afuera?`
	}),

	listen('en_a1_2_listen_review', 'Tacos for twelve', {
		covers: ['en12.going-to', 'en12.have-to', 'en12.quantity', 'en12.comparatives', 'en12.can', 'en12.countable'],
		hook: "Rosa va a preparar tacos para doce personas, con poco dinero. Jack tiene un plan, pero nunca llega a tiempo.",
		intro: "Rosa prepara una fiesta para el sábado y llama a su amigo Jack para pedir consejo. En la conversación oirás casi todo el nivel: planes con going to, obligaciones con have to, cantidades (how many, a lot of, any), comparaciones (cheaper than, better), can, horas y la rutina de Jack. La historia es inventada. Escucha una vez para saber qué van a hacer, y otra para apuntar cada hora, cada número y cada cosa de la lista.",
		tips: [
			rule("Planes y números", "En esta llamada los planes llevan going to (I'm going to make tacos) y los números cuentan la historia: twelve people, eight dollars, seven thirty, eight a.m. Cuando oigas un número, anota qué cuenta: personas, dinero u hora.", [["I'm going to make tacos.", 'Voy a hacer tacos.', "I'm going to make"], ["About twelve people are coming.", 'Vienen unas doce personas.', 'twelve people']], ["Rosa va a cocinar: Rosa ____ to cook.", 'is going', 'goes / is go', "Un plan: is going to + verbo."], { visual: { kind: 'moves', moves: [{ label: 'List', de: ['tomatoes, onions, cheese, chicken, rice'] }, { label: 'Place', de: ['The farmers market: cheaper and better.'] }, { label: 'Time', de: ['Open from 8 a.m. to 1 p.m. Meet at 7:30.'] }, { label: 'People', de: ['About twelve people at the party.'] }] } }),
			rule("Cantidades en una lista", "En una lista de compra se usan cantidades: a lot of cheese, a few onions, some chicken, any rice (en preguntas y negativas), not much money. Apunta qué cosas tiene Rosa y cuáles necesita comprar. No hace falta entender cada palabra.", [["I need a lot of cheese.", 'Necesito mucho queso.', 'a lot of'], ["I don't have much money.", 'No tengo mucho dinero.', "don't have much"]], ["Mucho queso: a ____ of cheese.", 'lot', 'many / much', "Mucho en afirmativa: a lot of."]),
			rule("Comparar y proponer", "Jack compara (The market is cheaper than the supermarket; the tomatoes are better) y sugiere con imperativos: Go to the farmers market. Bring a big bag. Para ofrecerse: I can bring the drinks. Son frases cortas muy útiles.", [["It's cheaper than the supermarket.", 'Es más barato que el supermercado.', 'cheaper than'], ["Bring a big bag.", 'Trae una bolsa grande.', 'Bring']], ["Más barato que: ____ than the supermarket.", 'cheaper', 'more cheap / cheap', "Adjetivo corto: cheaper than."])
		],
		remember: ["going to = plan; have to = obligación.", "a lot of, much, any; numbers: personas, dinero y hora.", "cheaper than; imperativos: go, bring, don't be late."],
		exam: EXAM_LISTEN,
		vocab: `a list = lista
a party = fiesta
a taco = taco
a tomato = tomate
an onion = cebolla
a farmers market = mercado de productores
a pound = libra
a bag = bolsa
the drinks = las bebidas
cheap = barato
careful = cuidadoso
early = temprano
late = tarde
to bring = traer`,
		speakers: { Jack: 'male', Rosa: 'female' },
		passageTitle: 'Tacos for twelve',
		text: `Jack: Hi, Rosa. It's Jack. What are you doing?
Rosa: Hi, Jack. I'm making a list. I have to buy food for the party on Saturday.
Jack: Great idea. Are you going to cook?
Rosa: Yes, I'm going to make tacos. I need tomatoes, onions, cheese, and some chicken.
Jack: Do you have any rice?
Rosa: No, I don't have any. And I don't have much money, so I have to be careful.
Jack: Then go to the farmers market. It's cheaper than the supermarket, and the tomatoes are better.
Rosa: Really? When does it open?
Jack: On Saturdays it opens at eight a.m., and it closes at one p.m.
Rosa: I'd like to go early. Can you come with me?
Jack: Sure! I usually sleep late on Saturdays, but I can get up at seven.
Rosa: Perfect. Meet me at the bus stop at seven thirty. Bring a big bag.
Jack: OK. How many people are coming to the party?
Rosa: About twelve. My brother is bringing his friends, and they eat a lot!
Jack: Twelve? Then buy a lot of cheese. How much is the chicken?
Rosa: About eight dollars a pound.
Jack: Don't worry. I can bring the drinks.
Rosa: You're the best. Don't be late!
Jack: I'm never late.
Rosa: Jack, you're always late!`,
		tr: `Jack: Hola, Rosa. Soy Jack. ¿Qué estás haciendo?
Rosa: Hola, Jack. Estoy haciendo una lista. Tengo que comprar comida para la fiesta del sábado.
Jack: Buena idea. ¿Vas a cocinar?
Rosa: Sí, voy a hacer tacos. Necesito tomates, cebollas, queso y un poco de pollo.
Jack: ¿Tienes arroz?
Rosa: No, no tengo. Y no tengo mucho dinero, así que tengo que tener cuidado.
Jack: Entonces ve al mercado de productores. Es más barato que el supermercado y los tomates son mejores.
Rosa: ¿De verdad? ¿Cuándo abre?
Jack: Los sábados abre a las ocho de la mañana y cierra a la una de la tarde.
Rosa: Me gustaría ir temprano. ¿Puedes venir conmigo?
Jack: ¡Claro! Normalmente duermo hasta tarde los sábados, pero puedo levantarme a las siete.
Rosa: Perfecto. Encuéntrame en la parada del autobús a las siete y media. Trae una bolsa grande.
Jack: Vale. ¿Cuánta gente viene a la fiesta?
Rosa: Unas doce. Mi hermano trae a sus amigos, ¡y comen mucho!
Jack: ¿Doce? Entonces compra mucho queso. ¿Cuánto cuesta el pollo?
Rosa: Unos ocho dólares la libra.
Jack: No te preocupes. Yo puedo traer las bebidas.
Rosa: Eres el mejor. ¡No llegues tarde!
Jack: Yo nunca llego tarde.
Rosa: ¡Jack, tú siempre llegas tarde!`,
		q: `Why is Rosa making a list? | for a trip | *for a party | for a class || «I have to buy food for the party on Saturday.» || ¿Para qué hace Rosa una lista?
What is Rosa going to cook? | pizza | pasta | *tacos || «I'm going to make tacos.» || ¿Qué va a cocinar Rosa?
What doesn't Rosa have? | tomatoes | cheese | *rice || «Do you have any rice? — No, I don't have any.» || ¿Qué no tiene Rosa?
Why does Rosa have to be careful? | She is tired | She is late | *She doesn't have much money || «I don't have much money, so I have to be careful.» || ¿Por qué tiene Rosa que tener cuidado?
Where does Jack say to go? | to the supermarket | to the store | *to the farmers market || «Go to the farmers market.» || ¿Adónde dice Jack que vaya?
Why is the farmers market better? | It is closer | It is bigger | *It is cheaper and the tomatoes are better || «It's cheaper than the supermarket, and the tomatoes are better.» || ¿Por qué es mejor el mercado?
What time does the market open on Saturdays? | at seven a.m. | at one p.m. | *at eight a.m. || «On Saturdays it opens at eight a.m.» || ¿A qué hora abre el mercado los sábados?
What time does it close? | at eight p.m. | at noon | *at one p.m. || «It closes at one p.m.» || ¿A qué hora cierra?
What does Jack usually do on Saturdays? | He gets up at seven | He works | *He sleeps late || «I usually sleep late on Saturdays.» || ¿Qué suele hacer Jack los sábados?
Where do they meet? | at the market | at Rosa's house | *at the bus stop || «Meet me at the bus stop at seven thirty.» || ¿Dónde quedan?
What time do they meet? | at 7:00 | at 8:00 | *at 7:30 || «At seven thirty.» || ¿A qué hora quedan?
How many people are coming to the party? | about two | about twenty | *about twelve || «About twelve.» || ¿Cuánta gente viene a la fiesta?
How much is the chicken? | $18 a pound | *$8 a pound | $80 a pound || «About eight dollars a pound.» || ¿Cuánto cuesta el pollo?
What is Jack going to bring? | the chicken | the cheese | *the drinks || «I can bring the drinks.» || ¿Qué va a traer Jack?
What does Rosa say at the end? | Jack is never late | *Jack is always late | Jack is a good cook || «Jack, you're always late!» || ¿Qué dice Rosa al final?`
	}),

	dictation('en_a1_2_dictation', "Mi día", {
		covers: ['en12.time', 'en12.dates', 'en12.frequency', 'en12.can', 'en12.food', 'en12.going-to', 'en12.have-to', 'en12.comparatives'],
		hook: "Escribe lo que oyes: el apóstrofo en it's y don't, y las palabras que suenan igual pero se escriben distinto.",
		intro: "Veinticuatro frases sobre un día normal: la hora, una cita, una comida, un plan y una dirección. Escucha cada frase todas las veces que quieras y luego escríbela. Dos cosas piden cuidado en inglés. Una son las contracciones con apóstrofo (it's, don't, I'm, can't). La otra, las palabras que suenan igual pero se escriben distinto, como to, too y two o their, there y they're. En el modo relajado un apóstrofo que falta no cuenta como error, pero lee la corrección y retenla.",
		tips: [
			rule("El apóstrofo", "El apóstrofo reemplaza una letra: it's = it is, I'm = I am, don't = do not, can't = cannot. No lo olvides: «its» sin apóstrofo significa «su» (de una cosa): The dog loves its bone. Escúchalo en la frase: si hay un verbo (is), lleva apóstrofo.", [["It's half past seven.", 'Son las siete y media.', "It's"], ["I don't have to work.", 'No tengo que trabajar.', "don't"]], ["«Es tarde» se escribe ____ late.", "It's", "Its / Is", "It's = it is, con apóstrofo."], { visual: pairs('con apóstrofo', 'significa', [["it's", 'it is (es)'], ["I'm", 'I am (soy, estoy)'], ["don't", 'do not (no)'], ["can't", 'cannot (no puedo)']], 'El apóstrofo tapa una letra.') }),
			rule("Mismo sonido, distinta palabra", "En inglés hay palabras que suenan igual: to, too, two (a, también, dos); there, their, they're (allí, su, ellos están); no, know (no, saber); hear, here (oír, aquí). El contexto de la frase te dice cuál escribir.", [["Their house is over there.", 'Su casa está allí.', 'Their,there'], ["I want to go too.", 'Yo también quiero ir.', 'to go too']], ["«Ellos están» = ____ here.", "They're", 'Their / There', "They're = they are."]),
			rule("Números y horas", "La hora lleva dos puntos y a.m. o p.m.: 6:15 p.m. La fecha lleva ordinal: March 5th. El dinero lleva $: $14.50. En el dictado, escribe como en la frase: si oyes «six fifteen», escribe 6:15. Los días y meses, con mayúscula.", [["The train leaves at 6:15 p.m.", 'El tren sale a las 6:15 de la tarde.', '6:15 p.m.'], ["My birthday is on March 5th.", 'Mi cumpleaños es el 5 de marzo.', 'March 5th']], ["«El cinco de marzo» se escribe ____ 5th.", 'March', 'march / Marzo', "Los meses llevan mayúscula inicial: March."])
		],
		remember: ["it's, I'm, don't, can't: el apóstrofo.", "to / too / two, there / their / they're.", "6:15 p.m., March 5th, $14.50."],
		exam: "Escribir lo que oyes, con la hora, un precio o un nombre correctos, es una tarea clásica de comprensión y escritura, y lo que haces en cada llamada o en un recado.",
		s: `What time is it? | ¿Qué hora es?
It's a quarter to eight. | Son las ocho menos cuarto.
The bank opens at nine a.m. | El banco abre a las nueve de la mañana.
My birthday is on March 5th. | Mi cumpleaños es el 5 de marzo.
I usually get up at six thirty. | Normalmente me levanto a las seis y media.
She never eats breakfast. | Ella nunca desayuna.
I love her, but I don't like him. | La quiero a ella, pero él no me cae bien.
Can you help me, please? | ¿Puedes ayudarme, por favor?
I can't hear you. | No te oigo.
They like swimming in the lake. | Les gusta nadar en el lago.
I'd like a cup of coffee, please. | Quisiera una taza de café, por favor.
Can I have the check, please? | ¿Me trae la cuenta, por favor?
Do you have any milk? | ¿Tienes leche?
How many eggs do you need? | ¿Cuántos huevos necesitas?
We're watching a movie right now. | Estamos viendo una película ahora mismo.
What are you going to do tomorrow? | ¿Qué vas a hacer mañana?
Turn left at the corner. | Gira a la izquierda en la esquina.
We go to work by bus. | Vamos al trabajo en autobús.
I don't have to work on Sunday. | No tengo que trabajar el domingo.
It's cold, so I'm wearing a coat. | Hace frío, así que llevo abrigo.
My brother is older than me. | Mi hermano es mayor que yo.
This phone is more expensive than that one. | Este teléfono es más caro que ese.
The train leaves from Track 4 at 6:15 p.m. | El tren sale de la vía 4 a las 6:15 de la tarde.
Their house is over there, and they're at home. | Su casa está allí y ellos están en casa.`
	}),
	dictation('en_a1_2_dictation_plans', "Planes y comida", {
		covers: ['en12.time', 'en12.going-to', 'en12.want', 'en12.can', 'en12.present-continuous'],
		hook: `Horas, planes y pedidos: lo que se oye en un restaurante y por teléfono.`,
		intro: `Veinte frases para escribir lo que oyes: alguien pide en un restaurante, queda con un amigo y cuenta sus planes. Las dificultades del nivel están todas: gonna no existe en la escritura (se escribe going to), I'd like suena casi como I like, y can y can't se distinguen sobre todo por la fuerza de la voz. Escucha cada frase las veces que quieras.`,
		tips: [
			rule(`Can o can't`, `Can se dice corto y sin fuerza: I can SWIM. Can't se dice fuerte y largo: I CAN'T swim. La t final casi no se oye: escucha la fuerza, no la letra.`, [[`I can come on Friday.`, `Puedo ir el viernes.`, `can`], [`I can't come on Saturday.`, `No puedo ir el sábado.`, `can't`]], [`Oyes «I CAN'T hear you», con fuerza en la segunda palabra:`, `can't`, `can / cannot be`, `La forma negativa lleva la fuerza.`], { visual: pairs(`suena`, `se escribe`, [[`corto, sin fuerza`, `can`], [`fuerte y largo`, `can't`], [`«aid laik»`, `I'd like`], [`«góna»`, `going to`]], `Cuatro sonidos del dictado.`) }),
			rule(`I'd like no es I like`, `I'd like (quisiera) lleva una d muy corta entre I y like. Si después viene un pedido (a coffee, to order), es I'd like. Si habla de gustos en general, es I like.`, [[`I'd like a table for two.`, `Quisiera una mesa para dos.`, `I'd like`], [`I like Italian food.`, `Me gusta la comida italiana.`, `I like`]], [`En un restaurante: «____ the soup, please.»`, `I'd like`, `I like / I'm like`, `Un pedido: I'd like.`]),
			rule(`Going to, escrito entero`, `Al hablar rápido, going to suena «góna». En el dictado se escribe siempre going to, con am, is o are delante: I'm going to call you.`, [[`We're going to have dinner at eight.`, `Vamos a cenar a las ocho.`, `going to`], [`She's going to bring a cake.`, `Ella va a traer un pastel.`, `going to`]], [`Oyes «I'm góna be late». Escribes:`, `I'm going to be late.`, `I'm gonna be late. / I going to be late.`, `Se escribe going to, con am delante.`])
		],
		remember: [`Can: corto. Can't: fuerte.`, `I'd like para pedir; going to, escrito entero.`],
		exam: `Anotar una hora, un pedido o un plan que oyes por teléfono es una tarea típica de un nivel inicial, y lo que haces cada vez que quedas con alguien.`,
		s: `What time is it? – It's half past seven. | ¿Qué hora es? – Son las siete y media.
The movie starts at a quarter to nine. | La película empieza a las nueve menos cuarto.
I'd like a table for two, please. | Quisiera una mesa para dos, por favor.
Can I have the check, please? | ¿Me trae la cuenta, por favor?
I can't come on Saturday. | No puedo ir el sábado.
She can cook, but she can't drive. | Ella sabe cocinar, pero no sabe manejar.
We're going to have dinner at eight. | Vamos a cenar a las ocho.
Are you going to call him tonight? | ¿Vas a llamarlo esta noche?
I'm making dinner right now. | Estoy preparando la cena ahora mismo.
What are you doing this weekend? | ¿Qué haces este fin de semana?
Would you like some water? | ¿Quieres un poco de agua?
There isn't any milk in the fridge. | No hay leche en el refrigerador.
How many eggs do we need? | ¿Cuántos huevos necesitamos?
I usually get up at six thirty. | Normalmente me levanto a las seis y media.
He never eats breakfast on weekdays. | Él nunca desayuna entre semana.
Turn left at the corner. | Dobla a la izquierda en la esquina.
You don't have to bring anything. | No tienes que traer nada.
This restaurant is cheaper than that one. | Este restaurante es más barato que aquel.
I like cooking, but I hate doing the dishes. | Me gusta cocinar, pero odio lavar los platos.
See you on Friday at noon! | ¡Nos vemos el viernes al mediodía!`
	}),

	repeat('en_a1_2_speaking_repeat', "Cada día", {
		covers: ['en12.like-ing', 'en12.can', 'en12.want', 'en12.present-continuous'],
		hook: "En «What are you doing?» no pronuncias cuatro palabras: las unes en una sola melodía.",
		intro: "Quince frases que dirás cada día en inglés: la hora, un gusto, un plan, un pedido. Escucha cada una y repítela entera, con el mismo ritmo, sin pararte entre palabras. Cuatro cosas ayudan. La terminación -ing suena nasal, casi «in». Can es débil y can't es fuerte. Las palabras se unen: Would you suena «wuyu». Y una palabra que en español empieza con e (escuela, español) no la lleva en inglés: school, Spanish, sin vocal delante de la s.",
		tips: [
			rule("-ing al final", "La terminación -ing se pronuncia con una n nasal, casi «in»: cooking suena «CU-kin», going suena «GO-in». No digas «i-ng» con una g clara como en español. Practica: reading, working, swimming.", [["What are you doing?", 'uat ar iu DU-in', 'doing'], ["I'm reading a book.", 'aim RI-din a buk', 'reading']], ["How do you say -ing?", 'with a nasal n sound', 'with a hard g / like «in-gue»', "El -ing es una n nasal, no una g clara."]),
			rule("can y can't", "Can suena débil y corto («kn»): I can swim. Can't suena fuerte y más largo («kant»): I can't swim. En una frase, la fuerza de la vocal te dice la diferencia. Dilo despacio, con la a de can't clara.", [["I can swim, but I can't dance.", 'ai kn suim, bat ai KANT dans', "can't dance"], ["She can't come on Friday.", 'shi KANT kam on FRAI-dei', "can't come"]], ["Which one is strong?", "can't", 'can / both', "Can't es fuerte y largo; can es débil."], { visual: pairs('débil (corto)', 'fuerte (largo)', [['I can swim.', "I can't swim."], ['She can cook.', "She can't cook."], ['We can go.', "We can't go."]], "can: una sílaba débil. can't: clara y larga.") }),
			rule("Une las palabras", "En inglés las palabras se unen al hablar: Would you like… suena «wuyulaik», What are you doing? suena «uatarya DU-in». No pares entre palabras: di la frase como una sola cosa, con el acento en las palabras importantes.", [["Would you like a coffee?", 'wuyu LAIK a KO-fi', 'Would you'], ["What would you like?", 'uat wuyu LAIK', 'would you']], ["«Would you» suena…", 'unido: wuyu', 'separado: wud-iu / vould you', "Las dos palabras se juntan: wuyu."], { kind: 'mnemonic' }),
			rule("S + consonante", "En español nadie empieza una palabra con s + consonante: escuela, español. Por eso añadimos una e delante. En inglés se empieza con la s directa: school, Spanish, street, station. Di «sss-kul», no «es-kul».", [["She speaks Spanish at school.", 'shi SPIKS SPA-nish at SKUL', 'Spanish,school'], ["Stop at the station.", 'STOP at de STEI-shn', 'Stop,station']], ["«School» se dice…", 'sskul (sin e)', 'es-kul / eskuel', "Sin vocal delante de la s: school."])
		],
		remember: ["-ing: una n nasal, «in».", "can débil, can't fuerte y largo.", "Would you: «wuyu». school, Spanish: sin e delante."],
		exam: "Decir con claridad la hora, un pedido y un plan es lo que se espera en una conversación elemental, y repetir con el ritmo correcto es lo que mejor entrena.",
		s: `What are you doing? | ¿Qué estás haciendo?
I'm reading a book. | Estoy leyendo un libro.
I can swim, but I can't dance. | Sé nadar, pero no sé bailar.
She can't come on Friday. | Ella no puede venir el viernes.
Would you like a coffee? | ¿Quieres un café?
What would you like? | ¿Qué te gustaría?
I'd like a table for two. | Quisiera una mesa para dos.
Do you like cooking? | ¿Te gusta cocinar?
I'm going to visit my sister. | Voy a visitar a mi hermana.
Turn left at the school. | Gira a la izquierda en la escuela.
Can you repeat that, please? | ¿Puedes repetirlo, por favor?
Slower, please. | Más despacio, por favor.
She speaks Spanish at school. | Ella habla español en la escuela.
Stop at the station. | Para en la estación.
It's half past seven. | Son las siete y media.`
	}),

	converse('en_a1_2_speaking_check', "Tu día y tus planes", {
		covers: ['en12.time', 'en12.frequency', 'en12.like-ing', 'en12.going-to'],
		hook: "Cinco minutos con tu propia IA: di a qué hora haces las cosas y qué vas a hacer, con frases completas.",
		intro: "Un breve punto de control de la primera mitad del nivel, hecho en tu propio asistente de IA con la voz activada: copia el ejercicio, activa la voz y di Hello. Tu interlocutor te pregunta por tu día y por tu fin de semana. Contestas con horas (at seven thirty), frecuencia (I usually …), gustos (I like cooking) y planes con going to. Las frases completas cuentan, porque la puntuación está en las palabras pequeñas, que solo aparecen en una frase. Slower, please y Can you repeat that? siempre están permitidos.",
		tips: [
			rule("Di la hora en una frase", "Una hora no es una respuesta: di una frase entera. I get up at seven thirty. My class is in the morning. I work from nine to five. Las palabritas at, in y from … to son justo lo que se puntúa.", [["I get up at seven thirty.", 'Me levanto a las siete y media.', 'at seven thirty'], ["I work from nine to five.", 'Trabajo de nueve a cinco.', 'from nine to five']], ["«A las ocho de la mañana»:", 'at eight a.m.', 'in eight a.m. / on eight', "Una hora exacta lleva at."], { visual: { kind: 'clock', faces: [{ time: '7:30', de: "It's seven thirty.", digital: '7:30' }, { time: '2:15', de: "It's a quarter after two.", digital: '2:15' }, { time: '8:45', de: "It's a quarter to nine.", digital: '8:45' }] } }),
			rule("Planes con going to", "Para hablar del fin de semana usa going to y un día: On Saturday I'm going to visit my sister. Tomorrow we're going to eat out. Y pregunta de vuelta: And you? What are you going to do?", [["On Saturday I'm going to visit my sister.", 'El sábado voy a visitar a mi hermana.', "I'm going to visit"], ["What are you going to do?", '¿Qué vas a hacer tú?', 'going to do']], ["Mañana nosotros ____ going to eat out.", 'are', 'is / am', "Con we se usa are: we are going to."]),
			rule("Añade un detalle más", "Después de contestar, añade un detalle: I like cooking, especially pasta. I usually walk to work, but today I'm taking the bus. Un detalle te hace hablar más y facilita la siguiente pregunta. Si no entiendes, pide: Can you repeat that? o Slower, please.", [["I like cooking, especially pasta.", 'Me gusta cocinar, sobre todo la pasta.', 'I like cooking'], ["Can you repeat that, please?", '¿Puedes repetirlo, por favor?', 'Can you repeat that']], ["Para pedir que hablen más despacio:", 'Slower, please.', 'Faster, please. / Later, please.', "Slower es más despacio."], { kind: 'mnemonic' })
		],
		remember: ["Contesta con una frase: at seven thirty, from nine to five.", "Planes: On Saturday I'm going to + verbo.", "Añade un detalle; Slower, please. Can you repeat that?"],
		vocab: `a plan = plan
the weekend = fin de semana
a movie = película
a restaurant = restaurante
a friend = amigo
usually = normalmente
sometimes = a veces
never = nunca
always = siempre
slowly = despacio
to repeat = repetir
to visit = visitar`,
		exam: "Contar a qué hora haces las cosas y qué vas a hacer, con frases completas, es lo que se pide en una primera prueba de expresión oral."
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 4, minExchanges: 5,
		topic: 'Una charla corta con un compañero de trabajo angloparlante: a qué hora me levanto y empiezo a trabajar, qué hago por la tarde, qué me gusta hacer y un plan para el fin de semana con un día y una hora.',
		practisePoints: ['La hora dentro de una frase: at seven thirty, from nine to five', 'La frecuencia: I usually …, I never …, I always …', 'Gustos y planes: I like cooking; On Saturday I\'m going to …'],
		scoringCriteria: ['la hora se dice bien (it\'s …, at …, from … to …)', 'los adverbios de frecuencia en su sitio (antes del verbo, después de to be)', 'frases completas con going to para los planes, no palabras sueltas'],
		targetVocabulary: ['at seven thirty', 'from nine to five', 'I usually', 'I never', 'I like cooking', "I'm going to", 'on Saturday'],
		priorityErrors: ['olvidar el sujeto o el verbo to be', 'poner el adverbio de frecuencia en mal sitio (I go always)', "olvidar to be en I'm going to", 'at / in / on confundidos con la hora y los días']
	}),

	converse('en_a1_2_speaking_diner', "En el diner y hacer planes", {
		covers: ['en12.food', 'en12.want', 'en12.can', 'en12.going-to'],
		hook: "Un amigo te invita a comer. Pide algo, decide un plan para el fin de semana y paga la cuenta.",
		intro: "Una conversación de verdad con la IA que tú elijas como interlocutora: copias un prompt ya preparado, hablas en voz alta y vuelves con la puntuación. La situación es sencilla. Estás en un diner con un amigo angloparlante: pides de comer con I'd like, hablas de lo que te gusta, propones un plan para el sábado con una hora y pides la cuenta y dejas propina. Las respuestas cortas valen. Slower, please y Can you repeat that? siempre están permitidos, y también I don't know.",
		tips: [
			rule("Pedir con un amigo", "Para pedir: I'd like a burger and fries, please. Can I get a soda? Para preguntar al amigo: What are you going to have? Para pagar: Can we have the check, please? Con please y con I'd like suenas amable.", [["I'd like a burger and fries, please.", 'Quisiera una hamburguesa con papas fritas, por favor.', "I'd like"], ["Can we have the check, please?", '¿Nos trae la cuenta, por favor?', 'the check']], ["La forma amable de pedir:", "I'd like a burger, please.", 'Give me a burger. / I want burger.', "I'd like … please es amable."]),
			rule("Proponer y aceptar", "Para proponer un plan: Are you free on Saturday? Do you want to go to the movies? We can meet at seven. Para aceptar: Sure! / That sounds great. Para decir que no: Sorry, I can't. I have to work.", [["Do you want to go to the movies?", '¿Quieres ir al cine?', 'Do you want to'], ["Sorry, I can't. I have to work.", 'Lo siento, no puedo. Tengo que trabajar.', "I can't"]], ["Para aceptar un plan con ganas:", 'That sounds great!', "I don't. / No, thanks?", "That sounds great = suena genial."], { visual: { kind: 'moves', moves: [{ label: 'Order', de: ["I'd like a burger and fries, please.", 'Can I get a soda?'] }, { label: 'Talk', de: ['I like cooking. And you?', 'What are you doing on Saturday?'] }, { label: 'Suggest', de: ['Do you want to go to the movies?', 'We can meet at seven.'] }, { label: 'Pay', de: ['Can we have the check, please?', 'Keep the change.'] }] } }),
			rule("Que no se corte", "Contesta, añade un detalle y pregunta de vuelta: I love fries. And you? Es lo que hace una conversación. Si no entiendes, pide ayuda: Can you repeat that? o Slower, please. Nadie entiende todo la primera vez.", [["I love fries. And you?", 'Me encantan las papas fritas. ¿Y a ti?', 'And you'], ["Slower, please.", 'Más despacio, por favor.', 'Slower']], ["Para pedir que repitan:", 'Can you repeat that?', "Do you repeat? / You repeat it.", "Can you repeat that? es la petición habitual."], { kind: 'mnemonic' })
		],
		remember: ["I'd like …, please; Can I get …? Can we have the check?", "Are you free on Saturday? We can meet at seven.", "Contesta, añade un detalle, pregunta de vuelta."],
		vocab: `a burger = hamburguesa
fries = papas fritas
a soda = refresco
the check = la cuenta
a tip = propina
a movie = película
free = libre
to meet = quedar, encontrarse
to suggest = proponer
great = estupendo
sorry = lo siento
slowly = despacio`,
		exam: "Pedir una comida, proponer un plan y acordar una hora con otra persona es la base de una conversación elemental."
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 5,
		topic: 'Una comida en un diner con un amigo angloparlante: pedir comida y bebida con educación, hablar de lo que me gusta, proponer un plan para el sábado con un día y una hora, y pedir la cuenta.',
		practisePoints: ["Pedir con educación: I'd like …, Can I get …?", 'Gustos con -ing: I like / love / hate + -ing', 'Proponer y aceptar un plan: Do you want to …? We can meet at …', 'Pagar: Can we have the check, please?'],
		scoringCriteria: ["pide con I'd like o Can I get, no con una orden", 'like / love / hate seguidos de un verbo en -ing', 'propone un plan con un día y una hora', 'contesta a lo que se pregunta y pregunta de vuelta'],
		targetVocabulary: ["I'd like", 'Can I get', 'I like cooking', 'Do you want to', 'we can meet at', 'the check', 'sounds great'],
		priorityErrors: ['I want sin please al pedir', 'olvidar el -ing tras like / love', "olvidar to tras want (I want go)", 'confundir at / on / in con la hora y los días']
	}),

	write('en_a1_2_write_message', "Un mensaje para verse", {
		covers: ['en12.going-to', 'en12.time', 'en12.dates', 'en12.have-to'],
		hook: "Escribe un mensaje a un amigo: dónde se ven, cuándo y qué vais a hacer juntos.",
		intro: "Vas a escribir un mensaje de texto a un amigo angloparlante para verse el fin de semana. Di qué vas a hacer, qué día y a qué hora, dónde se ven, qué te gusta y qué tienes que hacer antes. Escribe seis o siete frases en la aplicación; después un prompt ya preparado lleva tu texto a una IA de tu elección, que lo corrige y te da una puntuación. Usa las frases que has practicado y cambia solo las palabras.",
		tips: [
			rule("Un mensaje en cinco pasos", "Saludo, plan, hora y lugar, razón y pregunta: Hi, Sam! On Saturday I'm going to see a movie. Do you want to come? Let's meet at seven. I have to work in the afternoon. What do you think?", [["On Saturday I'm going to see a movie.", 'El sábado voy a ver una película.', "I'm going to see"], ["Do you want to come?", '¿Quieres venir?', 'Do you want to']], ["«A las ocho y media»:", 'at eight thirty', 'in eight thirty / on 8:30', "Con una hora exacta se usa at."]),
			rule("Revisa tres cosas", "Antes de enviar mira tres cosas: going to con un verbo, at / on / in con la hora, el día y el mes, y los días y meses con mayúscula (Saturday, March). También que cada frase tenga su sujeto (I, we) y su verbo.", [["We're going to meet on Saturday at seven.", 'Vamos a vernos el sábado a las siete.', "We're going to meet"], ["I have to work on Friday.", 'Tengo que trabajar el viernes.', 'have to work']], ["¿Cuál es correcta?", 'On Saturday at seven.', 'In Saturday at seven. / On saturday on seven.', "Con el día, on; con la hora, at."], { kind: 'warning' }),
			rule("Saludar y despedirse", "Un mensaje amable empieza con Hi, Sam! y termina con una despedida corta: See you on Saturday! o Talk to you soon. Una pregunta final, como What do you think?, invita a contestar y sigue la conversación.", [["Hi, Sam! How are you?", '¡Hola, Sam! ¿Cómo estás?', 'Hi, Sam'], ["See you on Saturday!", '¡Nos vemos el sábado!', 'See you']], ["¿Qué despedida es amable?", 'See you on Saturday!', 'Goodbye, mister. / Sincerely yours', "See you on Saturday! es cercana y natural."], { visual: { kind: 'moves', moves: [{ label: 'Greet', de: ['Hi, Sam!', 'How are you?'] }, { label: 'Plan', de: ["On Saturday I'm going to see a movie."] }, { label: 'Time and place', de: ["Let's meet at seven at the theater."] }, { label: 'Reason', de: ['I have to work in the afternoon.'] }, { label: 'Question and close', de: ['What do you think?', 'See you!'] }] } })
		],
		remember: ["Usa una frase que conoces y cambia una palabra.", "going to + verbo; at + hora; on + día.", "Saludo, plan, hora y lugar, razón, pregunta."],
		vocab: `a message = mensaje
a plan = plan
a movie theater = cine
a movie = película
a friend = amigo
the weekend = fin de semana
Saturday = sábado
Sunday = domingo
early = temprano
late = tarde
free = libre
to meet = quedar
to see = ver`,
		exam: "Un mensaje corto a un amigo sobre un plan, con un día, una hora y un lugar, es una tarea típica de una primera prueba de escritura."
	}, {
		topic: "Escribe un mensaje de texto a un amigo angloparlante para verse el fin de semana: qué vas a hacer, qué día y a qué hora, dónde se ven, algo que te gusta y algo que tienes que hacer antes. Haz una pregunta a tu amigo al final.",
		practisePoints: ['plan con going to + verbo', 'día y hora: on Saturday, at seven', 'like / love + -ing', 'have to + verbo'],
		scoringCriteria: ['al menos cinco de las informaciones pedidas', 'cada información es una frase completa', 'el día y la hora se dicen bien (on Saturday, at seven)', 'going to y have to llevan verbo en forma simple'],
		targetVocabulary: ["I'm going to", 'on Saturday', 'at seven', "let's meet", 'I like', 'I have to', 'what do you think?'],
		priorityErrors: ["olvidar to be en I'm going to", 'at / on / in con la hora y los días', 'olvidar el -ing tras like', 'minúscula en los días y los meses'],
		charMin: 120, charMax: 450
	}),
	write('en_a1_2_write_day', "Mi día", {
		covers: ['en12.time', 'en12.frequency', 'en12.prepositions', 'en12.like-ing', 'en12.connectors'],
		hook: `Seis frases sobre un día normal: a qué hora te levantas, qué haces siempre y qué no haces nunca.`,
		intro: `Tu compañero de intercambio quiere saber cómo es un día normal para ti. Escribe seis o siete frases en la aplicación; después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. Di a qué hora haces las cosas (at seven), qué días (on Mondays), con qué frecuencia (always, usually, never) y algo que te gusta hacer (I like cooking). Une dos frases con and, but o because para que el texto no parezca una lista.`,
		tips: [
			rule(`At, on, in con el tiempo`, `At con la hora (at seven, at noon), on con los días (on Mondays, on the weekend) e in con las partes del día (in the morning, in the evening). Una excepción: at night.`, [[`I get up at six thirty.`, `Me levanto a las seis y media.`, `at`], [`On Saturdays I play soccer in the afternoon.`, `Los sábados juego fútbol por la tarde.`, `On,in`]], [`I work ____ the morning.`, `in`, `at / on`, `Las partes del día llevan in.`], { visual: pairs(`palabra`, `con qué`, [[`at`, `seven, noon, night`], [`on`, `Monday, the weekend`], [`in`, `the morning, July`]], `At, on, in.`) }),
			rule(`Always, usually, never: antes del verbo`, `El adverbio de frecuencia va antes del verbo (I usually have breakfast at home), pero después de to be (I am never late). En español lo puedes mover; en inglés tiene un sitio fijo.`, [[`I always drink coffee in the morning.`, `Siempre tomo café por la mañana.`, `always`], [`I am usually tired at night.`, `Normalmente estoy cansado por la noche.`, `usually`]], [`«Nunca desayuno»:`, `I never have breakfast.`, `I have never breakfast. / Never I have breakfast.`, `El adverbio va antes del verbo.`], { kind: `warning` }),
			rule(`Une las frases`, `And añade, but contrasta, because da la razón, so da el resultado. Con una de ellas, dos frases cortas se vuelven una frase natural.`, [[`I like cooking, but I don't like doing the dishes.`, `Me gusta cocinar, pero no me gusta lavar los platos.`, `but`], [`I go to bed early because I get up at five.`, `Me acuesto temprano porque me levanto a las cinco.`, `because`]], [`I'm tired, ____ I go to bed early.`, `so`, `because / but`, `El resultado se introduce con so.`])
		],
		vocab: `to get up = levantarse
to have breakfast = desayunar
to go to work = ir al trabajo
to have lunch = almorzar
to get home = llegar a casa
to go to bed = acostarse
early = temprano
late = tarde
always = siempre
usually = normalmente
sometimes = a veces
never = nunca`,
		remember: [`At + hora, on + día, in + parte del día.`, `Always, usually, never: antes del verbo, después de to be.`],
		exam: `Describir tu rutina es una tarea clásica de escritura de un nivel inicial: frases cortas, en presente simple y en orden.`
	}, {
		topic: `Describe un día normal de tu semana: a qué hora te levantas, qué desayunas, cuándo trabajas o estudias, qué haces por la tarde y por la noche, algo que haces siempre y algo que no haces nunca. Di también qué te gusta hacer cuando tienes tiempo libre.`,
		practisePoints: [`la hora con at`, `días con on y partes del día con in`, `always, usually, sometimes, never en su sitio`, `like + -ing`, `and, but, because o so`],
		scoringCriteria: [`aparecen al menos cinco momentos del día`, `cada momento lleva una hora o una parte del día`, `hay al menos dos adverbios de frecuencia bien colocados`, `hay al menos un conector`],
		targetVocabulary: [`I get up at`, `I usually`, `in the morning`, `on Saturdays`, `I like … -ing`, `because`, `I never`],
		priorityErrors: [`adverbio de frecuencia mal colocado`, `in / on / at confundidos`, `like + verbo sin -ing ni to`],
		charMin: 120, charMax: 450
	}),
];

export const deck = {
	id: 'en_a1_2_vocabulary',
	extra: `a coworker = compañero de trabajo
a schedule = horario
a meeting = reunión
a movie theater = cine
a vegetable = verdura
a fruit = fruta
a lemon = limón
an orange = naranja
a strawberry = fresa
honey = miel
butter = mantequilla
salt = sal
pepper = pimienta
oil = aceite
a plate = plato
an airport = aeropuerto
a train station = estación de tren
a traffic jam = atasco
a vacation = vacaciones
a suitcase = maleta
a hotel = hotel
a reservation = reserva
a map = mapa
a bicycle = bicicleta
a headache = dolor de cabeza
a doctor = médico
sunny = soleado
cloudy = nublado
windy = ventoso
snowy = nevado
busy = ocupado
quiet = tranquilo
noisy = ruidoso
crowded = abarrotado
delicious = delicioso
healthy = saludable
to relax = relajarse
to meet = encontrarse
to invite = invitar
to forget = olvidar`
};

// The pictures of the new readings and listenings.
export const scenes = {
	en_a1_2_listen_appointment: 'a friendly receptionist behind the desk of a bright veterinary clinic holding a telephone, a large green parrot on a perch beside the desk and a wall calendar without numbers',
	en_a1_2_read_mule_mail: 'a man in a baseball cap, a plaid shirt and jeans leading a line of mules loaded with bags and packages along a red rock trail at the bottom of a deep canyon at sunrise',
	en_a1_2_listen_free_time: 'two coworkers at a lunch table, a man holding an old black typewriter and a woman wearing roller skates and a helmet, laughing',
	en_a1_2_listen_diner: 'a waitress with a coffee pot at a night diner counter with a round clock showing nearly midnight, a tired man at a booth with a stack of pancakes and a plate of fries',
	en_a1_2_read_market: 'a busy indoor market hall under a high iron roof, a young woman in a plain dress and white bonnet selling warm pretzels and pies at a wooden stall, a long line of visitors, a man with a travel bag looking at an apple pie',
	en_a1_2_listen_phone: 'a young man in a messy kitchen with a pot of boiling sauce, a big dog sitting under the table near a loaf of bread, and a woman in a raincoat standing outside the window holding a gift and a phone',
	en_a1_2_read_road_trip: 'a woman in sunglasses driving an open convertible on a long straight desert road, an old map on the passenger seat, red rocks and a row of old cars standing nose-down in a field in the distance',
	en_a1_2_listen_way: 'a tourist woman holding a paper map on a busy city street corner asking an older man in a coat for directions, two big stone lion statues on the steps of a grand library in the background',
	en_a1_2_read_town: 'a very steep brick street with eight sharp turns lined with flowers and houses, a few cars driving slowly down, people walking on the stairs along the sides',
	en_a1_2_read_compare: 'a split picture of a cold snowy forest with a moose on one side and a hot dry plain with a cowboy hat on a fence post on the other side',
	en_a1_2_listen_signs: 'a busy airport gate with travelers carrying bags looking up at a loudspeaker, a man in a blue jacket running toward the gate with a sandwich in his hand',
	en_a1_2_read_review: 'a man and a woman with long hair having lunch at a small café table beside a glass bridge walkway over a snowy city street, one with a bowl of soup and one with a hot chocolate',
	en_a1_2_listen_review: 'a young woman at a kitchen table writing a long shopping list with a pencil, a laptop and a phone beside her, tomatoes and onions in a basket'
};
