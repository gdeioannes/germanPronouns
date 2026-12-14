// English B1.1 · Life stories, second half (see BRIEF_B1.md). Compact authoring: lib.mjs.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs } from './lib.mjs';

const EXAM_READ = `Leer un texto con datos y contestar sobre lo que dice, también entre líneas, es una tarea habitual de una prueba de lectura de nivel intermedio, y lo que haces al leer una noticia o un artículo.`;
const EXAM_LISTEN = `Entender una conversación o un programa con varias voces y captar los datos y las intenciones es una tarea típica de comprensión oral de nivel intermedio, y lo que necesitas en el trabajo o en un viaje.`;

export const quizzes = [
	fill('en_b1_1_question_tags', 'Question tags: isn\'t it? don\'t you?', {
		covers: ['enb11.question-tags'],
		hook: `En español pones «¿verdad?» o «¿no?» al final y siempre es igual. En inglés la colita cambia con el verbo y con el sujeto: isn't it?, don't you?, didn't she?`,
		intro: `Un question tag es una preguntita corta al final de una frase para pedir confirmación: «Hace buen día, ¿verdad?». En español basta con «¿verdad?», «¿no?» o «¿cierto?», que no cambian. En inglés el tag repite el verbo auxiliar de la frase (is, have, can, will…) y el sujeto en forma de pronombre, y casi siempre cambia de signo: frase afirmativa, tag negativo; frase negativa, tag positivo. Si la frase no tiene auxiliar, aparece do, does o did. Esa regla de espejo es lo que debes dominar.`,
		tips: [
			rule(`Se invierte el signo`, `Frase afirmativa → tag negativo: It's cold, isn't it? Frase negativa → tag positivo: You don't smoke, do you? El tag lleva siempre el auxiliar y un pronombre (it, you, she, they…), nunca un nombre propio: Tom is tall, isn't he?`, [[`It's cold, isn't it?`, `Hace frío, ¿verdad?`, `isn't it`], [`You don't smoke, do you?`, `No fumas, ¿verdad?`, `do you`]], [`She is a doctor, ____?`, `isn't she`, `is she / doesn't she`, `Frase afirmativa con is: el tag es negativo, isn't she.`], { trap: `En español «¿verdad?» sirve para todo. En inglés no existe un tag fijo: «It's cold, right?» es coloquial, pero en un texto escrito o formal se espera el tag completo.`, visual: pairs(`la frase…`, `el tag…`, [[`afirmativa: She is late,`, `isn't she?`], [`negativa: She isn't late,`, `is she?`], [`afirmativa: You like it,`, `don't you?`], [`negativa: You don't like it,`, `do you?`]], `Un signo a un lado, el contrario al otro.`) }),
			rule(`El auxiliar de la frase vuelve`, `El tag repite el auxiliar: is → isn't, have → haven't, can → can't, will → won't, was → wasn't. Sin auxiliar (presente o pasado simple) se usa do / does / did: You live here, don't you? She called, didn't she?`, [[`You have finished, haven't you?`, `Has terminado, ¿verdad?`, `haven't you`], [`Tom called you, didn't he?`, `Tom te llamó, ¿verdad?`, `didn't he`]], [`Ana can swim, ____?`, `can't she`, `doesn't she / isn't she`, `El auxiliar es can, así que el tag es can't she.`]),
			rule(`Casos especiales`, `I am → aren't I? (nunca «amn't I»). There is → isn't there? Con will: We'll go, won't we? Con un nombre propio o un nombre, usa el pronombre: The kids are asleep, aren't they?`, [[`I'm right, aren't I?`, `Tengo razón, ¿verdad?`, `aren't I`], [`There's a bank near here, isn't there?`, `Hay un banco cerca, ¿verdad?`, `isn't there`]], [`I'm late, ____?`, `aren't I`, `am I / don't I`, `Con I am el tag es aren't I.`]),
			rule(`La voz: baja o sube`, `Si estás casi seguro y solo buscas que te den la razón, la voz baja al final (↘): «Nice day, isn't it?». Si de verdad no sabes y preguntas, la voz sube (↗): «You're not leaving, are you?». En español ocurre lo mismo con «¿verdad?».`, [[`Nice weather, isn't it? (la voz baja)`, `Buen tiempo, ¿verdad?`, `isn't it`], [`You didn't forget, did you? (la voz sube)`, `No te olvidaste, ¿verdad?`, `did you`]], [`Si preguntas porque no estás seguro, la voz…`, `sube al final`, `baja al final / no cambia`, `Un tag con la voz que sube es una pregunta de verdad.`], { visual: { kind: `moves`, caption: `Dos tonos, dos intenciones.`, moves: [{ label: `Voz que baja ↘`, de: [`Casi seguro: «It's cold, isn't it?»`] }, { label: `Voz que sube ↗`, de: [`No sé: «You're not tired, are you?»`] }] } })
		],
		remember: [`Afirmativa → tag negativo; negativa → tag positivo; auxiliar + pronombre.`, `Sin auxiliar: do / does / did. I am → aren't I?`],
		vocab: `keys = llaves
a pharmacy = farmacia
a coat = abrigo
a movie = película
asleep = dormido
angry = enojado
to forget = olvidar
to smoke = fumar
to swim = nadar
right = correcto, con razón`,
		table: { columns: [`frase`, `auxiliar`, `tag`], rows: [[`It's late,`, `is`, `isn't it?`], [`You live here,`, `(do)`, `don't you?`], [`He didn't call,`, `did`, `did he?`], [`We'll go,`, `will`, `won't we?`], [`I'm early,`, `am`, `aren't I?`]] },
		context: [`Lovely evening, isn't it? You live near here, don't you? – Yes, I do. You aren't from Denver, are you?`, `Linda tarde, ¿verdad? Vives cerca de aquí, ¿no? – Sí. No eres de Denver, ¿verdad?`],
		mistakes: [[`You like coffee, no?`, `You like coffee, don't you?`, `En inglés el tag repite el verbo: don't you.`], [`I'm late, amn't I?`, `I'm late, aren't I?`, `Con I am el tag es aren't I.`]],
		s: `It's a nice day, ____? | isn't it | is it, doesn't it, wasn't it | Hace un buen día, ¿verdad? | Frase afirmativa con is: tag negativo, isn't it.
You live in Denver, ____? | don't you | aren't you, do you, didn't you | Vives en Denver, ¿verdad? | Presente simple afirmativo: tag con don't.
She doesn't eat meat, ____? | does she | doesn't she, is she, did she | Ella no come carne, ¿verdad? | Frase negativa: tag positivo, con does.
They aren't late, ____? | are they | aren't they, do they, were they | No llegan tarde, ¿verdad? | Frase negativa con are: tag positivo, are they.
Greg called you yesterday, ____? | didn't he | doesn't he, wasn't he, did he | Greg te llamó ayer, ¿verdad? | Pasado simple afirmativo: tag con didn't.
You haven't seen my keys, ____? | have you | haven't you, did you, do you | No has visto mis llaves, ¿verdad? | Negativa con haven't: el tag positivo repite have.
We'll meet at six, ____? | won't we | will we, don't we, aren't we | Nos vemos a las seis, ¿verdad? | Con will afirmativo, el tag es won't we.
I'm on time, ____? | aren't I | am I, don't I, isn't I | Llegué a tiempo, ¿verdad? | Con I am el tag es aren't I.
Your brother can drive, ____? | can't he | can he, doesn't he, isn't he | Tu hermano sabe manejar, ¿verdad? | El auxiliar es can: tag can't he.
You were at the party, ____? | weren't you | were you, didn't you, aren't you | Estuviste en la fiesta, ¿verdad? | Pasado de be afirmativo: tag weren't you.
He has been to Chicago twice, ____? | hasn't he | isn't he, doesn't he, didn't he | Ha estado en Chicago dos veces, ¿verdad? | Present perfect: el tag repite has, hasn't he.
You wouldn't tell anyone, ____? | would you | wouldn't you, will you, do you | No se lo dirías a nadie, ¿verdad? | Negativa con wouldn't: tag positivo, would you.
This isn't your coat, ____? | is it | isn't it, does it, is this | Este no es tu abrigo, ¿verdad? | This → it. Negativa: tag positivo, is it.
Your sister works at a bank, ____? | doesn't she | isn't she, does she, didn't she | Tu hermana trabaja en un banco, ¿verdad? | Sujeto she, presente simple afirmativo: doesn't she.
You didn't forget the tickets, ____? | did you | didn't you, do you, have you | No olvidaste los boletos, ¿verdad? | Negativa en pasado: tag positivo, did you.
There's a pharmacy near here, ____? | isn't there | isn't it, doesn't there, is there | Hay una farmacia cerca de aquí, ¿verdad? | There is repite there: isn't there.
The kids are asleep, ____? | aren't they | are they, don't they, weren't they | Los niños están dormidos, ¿verdad? | The kids → they. Afirmativa con are: aren't they.
You should see a doctor, ____? | shouldn't you | should you, don't you, aren't you | Deberías ir al médico, ¿verdad? | Con should afirmativo: shouldn't you.
Mia doesn't have a car, ____? | does she | did she, doesn't she, is she | Mia no tiene carro, ¿verdad? | Negativa con doesn't: tag positivo, does she.
It was a great movie, ____? | wasn't it | was it, didn't it, isn't it | Fue una gran película, ¿verdad? | Pasado de be afirmativo: wasn't it.
You're not angry with me, ____? | are you | aren't you, do you, am I | No estás enojado conmigo, ¿verdad? | Negativa con are: tag positivo, are you.`
	}),
	fill('en_b1_1_quantifiers', 'Few, a few, little, a little, plenty of, hardly any', {
		covers: ['enb11.quantifiers'],
		hook: `En español «pocos» vale para «casi no tengo amigos» y para «tengo algunos amigos». En inglés son dos palabras: few y a few. Una pequeña a cambia el mensaje.`,
		intro: `Los cuantificadores dicen cuánto hay de algo. En inglés hay que fijarse en dos cosas: si el nombre se puede contar (friends, chairs) o no (milk, time, money), y si quieres decir que hay algo («tengo algunos amigos») o que hay muy poco («casi no tengo amigos»). Con nombres contables: few y a few. Con nombres incontables: little y a little. Con a es positivo: hay algo; sin a es negativo: casi nada. Además: plenty of (más que suficiente), hardly any (casi ninguno) y, para dos cosas, both, either y neither.`,
		tips: [
			rule(`Few y a few: nombres contables`, `A few = algunos, unos pocos (suena positivo): I have a few friends here. Few = casi ninguno (suena negativo, un poco formal): Few people know this. Después de few y a few el nombre va en plural. Con only se dice only a few.`, [[`I have a few friends here, so I'm not alone.`, `Tengo algunos amigos aquí, así que no estoy solo.`, `a few friends`], [`Few people live in this village.`, `Muy poca gente vive en este pueblo.`, `Few people`]], [`Tengo algunos libros: I have ____ books.`, `a few`, `a little / little`, `Libros se cuentan y la idea es positiva: a few.`], { trap: `En español «pocos» sirve para las dos ideas. En inglés, few sin a sugiere que es demasiado poco; a few, que es suficiente.`, visual: pairs(`inglés`, `español`, [[`a few friends`, `unos cuantos amigos (positivo)`], [`few friends`, `casi sin amigos (negativo)`], [`a little time`, `algo de tiempo (positivo)`], [`little time`, `casi sin tiempo (negativo)`]], `La a convierte el «casi nada» en «algo».`) }),
			rule(`Little y a little: nombres incontables`, `Con lo que no se cuenta (milk, time, money, snow, traffic) se usa little y a little. A little = un poco, algo: Add a little salt. Little = casi nada: We have little time. Nunca digas a few milk ni a little friends.`, [[`Add a little salt, and it will be perfect.`, `Añade un poco de sal y quedará perfecto.`, `a little salt`], [`There is little milk left.`, `Queda muy poca leche.`, `little milk`]], [`Un poco de azúcar: ____ sugar`, `a little`, `a few / few`, `Azúcar no se cuenta: a little.`]),
			rule(`Plenty of, hardly any, none of`, `Plenty of = más que suficiente: There is plenty of food. Hardly any = casi ninguno / casi nada, y sirve con contables e incontables: hardly any time, hardly any seats. None of + the / my / them = ninguno de: None of my cousins lives here.`, [[`We have plenty of time.`, `Tenemos tiempo de sobra.`, `plenty of`], [`There are hardly any seats left.`, `Casi no quedan asientos.`, `hardly any`]], [`Casi no hay gente: There are ____ people.`, `hardly any`, `plenty of / a little`, `Hardly any = casi ninguno.`]),
			rule(`Both, either, neither: solo para dos`, `Both = los dos: Both of my brothers are nurses. Either = uno u otro, da igual cuál: You can take either road. Neither = ninguno de los dos, y el verbo es afirmativo: Neither of them lives here. Para tres o más cosas, se usa none of: none of my five cousins.`, [[`Both of my brothers are nurses.`, `Mis dos hermanos son enfermeros.`, `Both of`], [`Neither of the hotels was cheap.`, `Ninguno de los dos hoteles era barato.`, `Neither of`]], [`Ninguno de los dos: ____ of them is here.`, `Neither`, `Both / None`, `Dos personas y sentido negativo: neither.`], { visual: pairs(`inglés`, `español`, [[`both`, `los dos, ambos`], [`either`, `uno u otro; cualquiera de los dos`], [`neither`, `ninguno de los dos`], [`none of`, `ninguno (de tres o más)`]], `Neither es para dos; none, para más de dos.`) })
		],
		remember: [`Contable: few / a few; incontable: little / a little. Con a = algo; sin a = casi nada.`, `Both, either, neither: dos cosas. None of: tres o más.`],
		vocab: `a seat = asiento
a cousin = primo, prima
a guest = invitado
traffic = tráfico
snow = nieve
experience = experiencia
a village = pueblo
lonely = solo (triste)
left = que queda
a road = camino, carretera`,
		table: { columns: [`contable`, `incontable`, `idea`], rows: [[`a few friends`, `a little time`, `algo (positivo)`], [`few friends`, `little time`, `casi nada (negativo)`], [`plenty of chairs`, `plenty of food`, `de sobra`], [`hardly any seats`, `hardly any snow`, `casi nada`]] },
		context: [`I have a few friends in this city, but I have little free time. There is plenty of work, and there are hardly any days off. Neither of my two jobs is easy.`, `Tengo algunos amigos en esta ciudad, pero casi no tengo tiempo libre. Hay trabajo de sobra y casi no hay días libres. Ninguno de mis dos trabajos es fácil.`],
		mistakes: [[`I have a little friends here.`, `I have a few friends here.`, `Friends se cuenta: a few, no a little.`], [`None of my two brothers lives here.`, `Neither of my two brothers lives here.`, `Para dos se usa neither; none es para tres o más.`]],
		s: `I have ____ friends in this city, so I feel lonely. | few | a few, a little, little | Tengo muy pocos amigos en esta ciudad, así que me siento solo. | Friends se cuenta y la idea es negativa (solo): few.
I have ____ friends coming tonight, so we can have a small party. | a few | few, a little, little | Tengo unos cuantos amigos que vienen esta noche, así que podemos hacer una fiesta pequeña. | Friends se cuenta y la idea es positiva: a few.
There is ____ milk in the fridge, so I can't make pancakes. | little | few, a few, a little | Queda muy poca leche en el refrigerador, así que no puedo hacer panqueques. | Leche no se cuenta y la idea es negativa: little.
Add ____ salt, and the soup will taste better. | a little | few, a few, little | Añade un poco de sal y la sopa sabrá mejor. | Sal no se cuenta y la idea es positiva: a little.
There is ____ food for everybody. Have more! | plenty of | a little, few, hardly any | Hay comida de sobra para todos. ¡Toma más! | Hay más que suficiente: plenty of.
It's winter, so there are ____ tourists here. | hardly any | a little, little, much | Es invierno, así que casi no hay turistas aquí. | Con tourists (plural) y poca gente: hardly any.
I have five cousins, but ____ of them lives in Texas. | none | both, neither, either | Tengo cinco primos, pero ninguno vive en Texas. | Son cinco: ninguno se dice none of, no neither.
I have two brothers, and ____ of them are nurses at the same hospital. | both | neither, either, none | Tengo dos hermanos y los dos son enfermeros en el mismo hospital. | Dos personas y las dos: both of them.
The theater is almost full: there are hardly ____ tickets left. | any | some, no, a few | El cine está casi lleno: casi no quedan boletos. | Hardly any = casi ninguno: después de hardly va any.
I have ____ time for my friends these days. I work all the time. | little / hardly any | few, a few, many | Estos días casi no tengo tiempo para mis amigos. Trabajo todo el tiempo. | Time no se cuenta y la idea es negativa: little o hardly any.
Don't worry, there are ____ chairs, more than we need. | plenty of | few, hardly any, a little | No te preocupes, hay sillas de sobra, más de las que necesitamos. | Más que suficiente: plenty of.
Only ____ people came to the meeting, so we canceled it. | a few | few, a little, little | Vinieron solo unas pocas personas a la reunión, así que la cancelamos. | Después de only, con nombre contable: a few.
He has ____ experience, so he is a perfect candidate. | plenty of | a few, few, hardly any | Tiene mucha experiencia, así que es un candidato perfecto. | Experience no se cuenta; la idea es mucha y positiva: plenty of.
____ of the guests knew the bride. They were all friends of the groom. | None | Both, Either, Plenty | Ninguno de los invitados conocía a la novia. Todos eran amigos del novio. | Un grupo de invitados y sentido negativo: none of.
You can take ____ road. They both go to the lake. | either | both, neither, none | Puedes tomar cualquiera de los dos caminos. Los dos llevan al lago. | Uno u otro, da igual: either, con el nombre en singular.
Tea or coffee? – I don't mind. ____ is fine. | Either | Both, Neither, None | ¿Té o café? – Me da igual. Cualquiera está bien. | Da igual cuál de los dos: either.
We stayed with friends because ____ of the two hotels was cheap. | neither | both, either, plenty | Nos quedamos con amigos porque ninguno de los dos hoteles era barato. | Dos hoteles y ninguno barato: neither, con el verbo en singular.
We only have ____ time before the movie, but let's get a coffee. | a little | few, a few, little | Solo tenemos un poco de tiempo antes de la película, pero tomemos un café. | Time no se cuenta y la idea es positiva: a little.
She speaks ____ French nor Italian. | neither | either, both, none | No habla ni francés ni italiano. | Neither … nor = ni… ni.
There is ____ traffic at 3 a.m. The roads are empty. | hardly any / little | a few, many, plenty of | A las tres de la mañana casi no hay tráfico. Las calles están vacías. | Traffic no se cuenta y casi no hay: hardly any o little.`
	}),
	read('en_b1_1_read_yard_sale', 'The 127 Yard Sale', {
		covers: ['enb11.quantifiers'],
		hook: `Una sola carretera, cuatro días y miles de mesas con cosas usadas. Cada agosto, el país entero parece vaciar su sótano a lo largo de la misma ruta.`,
		intro: `Un yard sale es lo que en muchos países de habla hispana se llama «venta de garaje»: una familia saca cosas que ya no usa y las vende en el jardín. Este texto cuenta cómo una idea sencilla convirtió una carretera de Estados Unidos en una venta gigante. Léelo una vez para entender la historia y otra para contestar. Fíjate en los cuantificadores que acabas de estudiar (few, a few, plenty of, hardly any) y en las preguntas que hay entre líneas: ¿por qué lo hacen? ¿qué quiere decir el autor?`,
		tips: [
			rule(`Cuantificadores en el texto`, `El texto dice cuánto hay de cada cosa: plenty of cash, a few places, few people, hardly any. Con a hay algo; sin a, casi nada. Antes de contestar, busca la palabra y piensa si es positiva o negativa.`, [[`Few people believed the idea would work.`, `Poca gente creía que la idea funcionaría.`, `Few people`], [`Bring plenty of small bills.`, `Lleva billetes pequeños de sobra.`, `plenty of`]], [`«Few people believed it» quiere decir que…`, `casi nadie lo creía`, `algunos lo creían / todos lo creían`, `Few sin a es casi nada: casi nadie.`]),
			rule(`Leer entre líneas`, `Hay preguntas cuya respuesta no está escrita palabra por palabra. Si el texto dice que a la gente le gusta bromear con que sale a comprar una lámpara y vuelve con una canoa, el texto sugiere que se compra más de lo previsto. Busca la razón en lo que el texto sí dice.`, [[`You go for a lamp and come home with a canoe.`, `Sales por una lámpara y vuelves con una canoa.`, `a lamp`], [`Sellers are ordinary families, not stores.`, `Los vendedores son familias normales, no tiendas.`, `ordinary families`]], [`Una broma sobre «una lámpara y una canoa» sugiere que…`, `se compra más de lo previsto`, `las lámparas son caras / hay pocas canoas`, `Es una exageración divertida: compras más de lo que querías.`], { visual: pairs(`el texto dice…`, `entonces…`, [[`vendedores = familias, no tiendas`, `llevan efectivo, precios flexibles`], [`mucho que ver en cuatro días`, `llegar temprano`], [`la lámpara y la canoa`, `se compra más de lo previsto`]], `De un dato a lo que sugiere.`) }),
			rule(`Las millas`, `La distancia va en millas (mile): una milla son unos 1,6 kilómetros. Seiscientas noventa millas son más de mil kilómetros. En Estados Unidos no se usa el sistema métrico en la vida diaria.`, [[`about 690 miles`, `unas 690 millas`, `690 miles`], [`for four days`, `durante cuatro días`, `four days`]], [`Una milla son aproximadamente…`, `1,6 kilómetros`, `160 metros / 16 kilómetros`, `Una milla equivale a unos 1,6 km.`])
		],
		vocab: `a yard sale = venta de garaje
a highway = carretera
a route = ruta
a quilt = colcha de retazos
a tool = herramienta
a farm field = campo de cultivo
a parking lot = estacionamiento
cash = efectivo
a bill = billete
a canoe = canoa
to set up = montar
a seller = vendedor`,
		remember: [`few = casi nada; a few = algunos. Hardly any = casi ninguno.`, `Hay respuestas que se deducen de lo que el texto sí dice.`],
		exam: EXAM_READ,
		passageTitle: 'The 127 Yard Sale',
		text: `Every August, one of the longest yard sales in the world takes place along a single highway. It is called the 127 Yard Sale, and it follows U.S. Route 127 for about 690 miles, from Michigan in the north to Alabama in the south. For four days, people set up tables in their front yards, in church parking lots and in farm fields along the road.

It began in 1987. A county leader in Tennessee wanted more visitors for the small towns near his home, and he had a simple idea: ask everybody along the road to sell things on the same weekend. Few people believed it would work. But it worked better than anyone expected, and today the sale brings visitors from all over the country.

You can find almost anything: old furniture, quilts, tools, records, toys, dishes, and sometimes a little homemade food. Some buyers drive the whole route and take several days. Others only stop at a few places. Experienced buyers give the same advice: arrive early, because the best things are gone by ten o'clock. Bring plenty of small bills, because the sellers are ordinary families, not stores. And don't be shy: asking for a lower price is normal.

If it rains, many sellers cover their tables with plastic and keep selling. Hardly any of them go home early.

Many travelers say the best part is not the things but the small towns, where somebody always offers a cold drink and a story. There is also an old joke among buyers: you leave home to buy a lamp, and you come back with a canoe.`,
		tr: `Cada agosto, una de las ventas de garaje más largas del mundo tiene lugar a lo largo de una sola carretera. Se llama 127 Yard Sale y sigue la ruta estadounidense 127 durante unas 690 millas, desde Michigan, en el norte, hasta Alabama, en el sur. Durante cuatro días, la gente monta mesas en los jardines de sus casas, en los estacionamientos de las iglesias y en los campos de cultivo junto a la carretera.

Empezó en 1987. Un responsable del condado, en Tennessee, quería más visitantes para los pueblos pequeños cerca de su casa, y tuvo una idea sencilla: pedir a todos los que viven junto a la carretera que vendan cosas el mismo fin de semana. Poca gente creía que funcionaría. Pero funcionó mejor de lo que nadie esperaba, y hoy la venta atrae visitantes de todo el país.

Se puede encontrar casi de todo: muebles viejos, colchas, herramientas, discos, juguetes, vajillas y, a veces, un poco de comida casera. Algunos compradores recorren toda la ruta y tardan varios días. Otros solo paran en unos pocos sitios. Los compradores con experiencia dan el mismo consejo: llega temprano, porque lo mejor ya no está a las diez de la mañana. Lleva billetes pequeños de sobra, porque los vendedores son familias normales, no tiendas. Y no tengas vergüenza: pedir un precio más bajo es normal.

Si llueve, muchos vendedores cubren sus mesas con plástico y siguen vendiendo. Casi ninguno se va a casa antes de tiempo.

Muchos viajeros dicen que lo mejor no son las cosas, sino los pueblos pequeños, donde siempre hay alguien que ofrece una bebida fría y una historia. Entre los compradores hay también un viejo chiste: sales de casa a comprar una lámpara y vuelves con una canoa.`,
		q: `When does the 127 Yard Sale take place? | every spring | *every August | every winter || «Every August, one of the longest yard sales…» || ¿Cuándo se celebra la 127 Yard Sale?
How long is the route? | about 69 miles | about 6,900 miles | *about 690 miles || «…for about 690 miles, from Michigan… to Alabama.» || ¿Cuánto mide la ruta?
Which road does the sale follow? | *U.S. Route 127 | Interstate 10 | Route 66 || «…it follows U.S. Route 127…» || ¿Qué carretera sigue la venta?
How long does the sale last? | one day | *four days | two weeks || «For four days, people set up tables…» || ¿Cuánto dura la venta?
Where do people set up their tables? | in large stores | *in yards, parking lots and fields | only in city parks || «…in their front yards, in church parking lots and in farm fields.» || ¿Dónde montan sus mesas?
When did the sale begin? | in 1957 | in 1997 | *in 1987 || «It began in 1987.» || ¿Cuándo empezó la venta?
Why did the county leader have the idea? | *He wanted more visitors for small towns. | He wanted to sell his old furniture. | He wanted a new highway. || «…wanted more visitors for the small towns near his home.» || ¿Por qué tuvo la idea el responsable del condado?
What does «Few people believed it would work» tell us? | *Almost nobody believed it at first. | Everybody believed it. | Many people helped him. || «Few people believed it would work. But it worked better…» || ¿Qué nos dice «Few people believed it would work»?
What can you find at the sale? | only food | *furniture, tools, toys and more | only new clothes || «You can find almost anything: old furniture, quilts, tools…» || ¿Qué se puede encontrar en la venta?
Some buyers take several days because they… | *drive the whole route | live far away | are looking for a lamp || «Some buyers drive the whole route and take several days.» || Algunos compradores tardan varios días porque…
Why should you arrive early? | The road closes at ten. | *The best things are gone by ten. | The sellers go home early. || «…arrive early, because the best things are gone by ten o'clock.» || ¿Por qué hay que llegar temprano?
Why should you bring small bills? | *The sellers are ordinary families, not stores. | Everything costs one dollar. | Banks are closed. || «Bring plenty of small bills, because the sellers are ordinary families, not stores.» || ¿Por qué hay que llevar billetes pequeños?
What do many sellers do when it rains? | *They cover their tables and keep selling. | They close the sale. | They move to a store. || «If it rains, many sellers cover their tables with plastic and keep selling.» || ¿Qué hacen muchos vendedores cuando llueve?
What does the joke about the lamp and the canoe suggest? | Lamps are cheap. | Canoes are heavy. | *Buyers often buy more than they planned. || «…you leave home to buy a lamp, and you come back with a canoe.» || ¿Qué sugiere el chiste de la lámpara y la canoa?
According to many travelers, what is the best part of the trip? | the price of the things | the speed of the road | *the small towns and the people || «…the best part is not the things but the small towns…» || Según muchos viajeros, ¿qué es lo mejor del viaje?`
	}),
	fill('en_b1_1_comparison', 'Comparing more: as … as, much better, the more … the more', {
		covers: ['enb11.comparison'],
		hook: `«Tan alto como yo» lleva as … as, y «más alto que yo», than. Mezclarlos es el error de siempre. Aquí además: much better, the more … the more, twice as big.`,
		intro: `Ya sabes comparar con -er / more … than. Ahora hay cuatro maneras de comparar con más precisión. Igualdad: as … as (tan … como). Para decir que algo es menos: not as … as (no tan … como). Matices: much, far, a lot (mucho) y a bit, a little (un poco) antes del comparativo. Y las dos más típicas del inglés hablado: the more … the more (cuanto más… más…) y twice as … as (el doble de… que). Un hispanohablante suele poner than donde va as, y viceversa.`,
		tips: [
			rule(`As … as y not as … as`, `Para decir que dos cosas son iguales: as + adjetivo + as. This phone is as expensive as that one. Para decir que una es menos: not as + adjetivo + as. Denver isn't as big as Chicago (= Chicago es más grande). El adjetivo va en forma base, sin -er ni more.`, [[`This phone is as expensive as that one.`, `Este teléfono es tan caro como aquel.`, `as expensive as`], [`Denver isn't as big as Chicago.`, `Denver no es tan grande como Chicago.`, `isn't as big as`]], [`Los dos pesan igual: This box is as ____ as that one.`, `heavy`, `heavier / more heavy`, `Entre as … as el adjetivo va en forma base: heavy.`], { trap: `«Más que» es than; «tan… como» es as … as. Nunca «as … than» ni «more … as».`, visual: pairs(`quieres decir`, `inglés`, [[`tan caro como`, `as expensive as`], [`no tan caro como`, `not as expensive as`], [`más caro que`, `more expensive than`], [`menos caro que`, `cheaper than`]], `As … as es igualdad; than, desigualdad.`) }),
			rule(`Much, far, a lot, a bit, a little`, `Antes de un comparativo puedes graduar la diferencia: much / far / a lot + comparativo = mucho más. A bit / a little / slightly = un poco más. Es much colder, no very colder: very no se usa con comparativos.`, [[`Today is much colder than yesterday.`, `Hoy hace mucho más frío que ayer.`, `much colder`], [`My brother is a bit taller than me.`, `Mi hermano es un poco más alto que yo.`, `a bit taller`]], [`Mucho más alta: She is ____ taller than me.`, `much`, `very / so`, `Con un comparativo se usa much, no very.`]),
			rule(`The more … the more`, `Para decir «cuanto más… más…» se pone the + comparativo en las dos partes: The more I practice, the better I speak. The sooner we leave, the sooner we'll arrive. Las dos partes empiezan por the y no llevan than.`, [[`The more I practice, the better I speak.`, `Cuanto más practico, mejor hablo.`, `The more,the better`], [`The less you sleep, the more tired you feel.`, `Cuanto menos duermes, más cansado te sientes.`, `The less,the more`]], [`Cuanto antes salgamos, antes llegaremos: The ____ we leave, the sooner we arrive.`, `sooner`, `soon / soonest`, `Después de the va un comparativo: the sooner.`], { visual: { kind: `bracket`, columns: [`the + comparativo`, `the + comparativo`], hot: [0], caption: `Dos partes con la misma estructura.`, rows: [{ cells: [`The more I practice,`, `the better I speak.`], en: `Cuanto más practico, mejor hablo.` }, { cells: [`The sooner we leave,`, `the sooner we arrive.`], en: `Cuanto antes salgamos, antes llegaremos.` }, { cells: [`The less you sleep,`, `the more tired you feel.`], en: `Cuanto menos duermes, más cansado te sientes.` }] } }),
			rule(`Twice as … as, half as … as`, `Para multiplicar: twice as … as (el doble), three times as … as (el triple), half as … as (la mitad). Mantiene as … as: This room is twice as big as my old one. No se dice «twice bigger than» en un inglés cuidado.`, [[`Our new apartment is twice as expensive as the old one.`, `Nuestro apartamento nuevo es el doble de caro que el anterior.`, `twice as expensive as`], [`Tickets cost half as much as last year.`, `Los boletos cuestan la mitad que el año pasado.`, `half as much as`]], [`El doble de grande: twice ____ big as mine.`, `as`, `than / more`, `Se dice twice as big as.`])
		],
		remember: [`as … as = igual; not as … as = menos; than = más que.`, `much / far / a lot = mucho más; a bit / a little = un poco más.`, `The more … the more: cuanto más… más…`],
		vocab: `a laptop = computadora portátil
the same = lo mismo, igual
to weigh = pesar
patient = paciente
careful = cuidadoso
a ticket = boleto
rent = alquiler
to earn = ganar (dinero)
to practice = practicar
to spend = gastar`,
		table: { columns: [`quieres decir`, `estructura`, `ejemplo`], rows: [[`igual`, `as + adj. + as`, `as tall as me`], [`menos`, `not as + adj. + as`, `not as tall as me`], [`mucho más`, `much / far + comparativo`, `much taller`], [`cuanto más…`, `the + comp., the + comp.`, `The more, the better`], [`el doble`, `twice as + adj. + as`, `twice as big as`]] },
		context: [`My new job isn't as stressful as the old one, and the salary is a bit higher. The more I work, the more I learn. My boss is much friendlier than my last one.`, `Mi nuevo trabajo no es tan estresante como el anterior, y el sueldo es un poco más alto. Cuanto más trabajo, más aprendo. Mi jefe es mucho más amable que el último.`],
		mistakes: [[`She is taller as me.`, `She is taller than me.`, `Después de un comparativo (-er, more) va than, no as.`], [`Today is very colder than yesterday.`, `Today is much colder than yesterday.`, `Con un comparativo se usa much, a lot o far, no very.`]],
		s: `This laptop is as expensive ____ that one. They cost the same. | as | than, like, that | Esta computadora cuesta tanto como aquella. Cuestan lo mismo. | As … as: tan caro como.
Boise ____ as big as Seattle. Seattle is much bigger. | isn't / is not | doesn't, hasn't, not | Boise no es tan grande como Seattle. Seattle es mucho más grande. | Not as … as: el verbo be en negativa.
Yesterday it was 40°F; today it's 10°F, so it's ____ colder. | much / far / a lot | very, more, as | Ayer hicieron 40 °F; hoy 10 °F, así que hace mucho más frío. | Antes de un comparativo, much, far o a lot; very no.
My sister is ____ taller than me. It's only an inch. | a bit / a little | much, far, very | Mi hermana es un poco más alta que yo. Es solo una pulgada. | Una pulgada es poco: a bit o a little.
He is twice ____ old as his sister. He is 24 and she is 12. | as | than, like, that | Tiene el doble de edad que su hermana. Él tiene 24 y ella 12. | Twice as … as: el doble.
____, the more words I remember. | the more I read | - | Cuanto más leo, más palabras recuerdo. | The more + sujeto + verbo, the more + …: the more I read. | tiles: the, more, I, read, than
The less we spend on food, ____ at the end of the month. | the more we save | - | Cuanto menos gastamos en comida, más ahorramos a fin de mes. | The less …, the more …: cuanto menos, más: the more we save. | tiles: the, more, we, save, most
This box is as ____ as that one. They weigh the same. | heavy | heavier, more heavy, heaviest | Esta caja pesa tanto como aquella. Pesan lo mismo. | Entre as … as el adjetivo va en su forma base: heavy.
My rent is ____ my sister's. I pay $2,000 and she pays $1,000. | twice as high as | - | Mi alquiler es el doble que el de mi hermana. Yo pago 2000 dólares y ella 1000. | Twice as + adjetivo + as, en ese orden: twice as high as. | tiles: twice as, high, as, than
The more money he makes, ____ he spends. | the more | more, the most, most | Cuanto más dinero gana, más gasta. | The more …, the more …: cuanto más, más.
Learning English isn't as difficult ____ I thought. | as | than, like, that | Aprender inglés no es tan difícil como pensaba. | Not as … as: tan difícil como.
Chicago is not as ____ as Miami in January. Miami is warmer. | warm | warmer, warmly, more warm | Chicago no es tan cálido como Miami en enero. Miami es más cálido. | Entre as … as el adjetivo va en su forma base: warm.
Rents in New York are ____ in Ohio. | much higher than | - | Los alquileres en Nueva York son mucho más altos que en Ohio. | Much / far + comparativo + than: much higher than. | tiles: much, higher, than, very, as
My mother is ____ more patient than I am. She never gets angry. | much / far / a lot | very, so, as | Mi mamá es mucho más paciente que yo. Nunca se enoja. | Mucho más: much, far o a lot.
Not as ____ people come to the museum on Mondays as on Saturdays. | many | much, more, few | Los lunes viene menos gente al museo que los sábados. | Not as many … as: people se cuenta.
There isn't as ____ snow here as in Minnesota. | much | many, more, few | Aquí no hay tanta nieve como en Minnesota. | Snow no se cuenta: as much … as.
The fresher the fish, ____ the soup. | the better | better, the best, more good | Cuanto más fresco es el pescado, mejor es la sopa. | The + comparativo, the + comparativo.
He drives as ____ as his father. Both are very careful drivers. | carefully | careful, more careful, carefuller | Maneja tan cuidadosamente como su padre. Los dos son conductores muy cuidadosos. | Con el verbo drives va el adverbio: as carefully as.
The earlier you book, the ____ your flight is. Prices go up every week. | cheaper | cheap, cheapest, more cheap | Cuanto antes reservas, más barato es tu vuelo. Los precios suben cada semana. | The + comparativo, the + comparativo: the cheaper.
Our old car used half ____ much gas as this truck. | as | than, of, like | Nuestro carro viejo gastaba la mitad de gasolina que esta camioneta. | Half as … as: la mitad.`
	}),
	read('en_b1_1_read_portlands', 'Two Portlands', {
		covers: ['enb11.comparison'],
		hook: `Dos ciudades con el mismo nombre en lados opuestos del país. Una moneda lanzada al aire en 1845 decidió cuál se llamaría así, y hoy ninguna se parece a la otra.`,
		intro: `En Estados Unidos hay dos Portland famosas: una en Maine, junto al océano Atlántico, y otra en Oregón, cerca del Pacífico. Este texto cuenta cómo la segunda recibió su nombre y compara las dos ciudades con las estructuras del nivel: as … as, much bigger, the more … Lee una vez para seguir la historia y otra para contestar. Algunas preguntas piden que compares datos del texto; otras, que deduzcas algo que no está escrito tal cual.`,
		tips: [
			rule(`Comparar datos en el texto`, `Cuando dos ciudades se comparan, busca la cifra de cada una y las palabras de la comparación: much bigger, much older, farther from, almost ten times as many. Primero identifica de qué ciudad se habla en cada frase.`, [[`Portland, Oregon is much bigger.`, `Portland, Oregón, es mucho más grande.`, `much bigger`], [`almost ten times as many people`, `casi diez veces más gente`, `ten times as many`]], [`«Much bigger» significa…`, `mucho más grande`, `un poco más grande / igual de grande`, `Much + comparativo = mucho más.`]),
			rule(`Nombres de lugares con coma`, `Un nombre de ciudad se completa con el estado: Portland, Oregon; Portland, Maine. En inglés, la ciudad va primero y el estado después, con una coma. Así se distinguen dos lugares que se llaman igual.`, [[`Portland, Maine`, `Portland, Maine`, `Portland, Maine`], [`Boston, Massachusetts`, `Boston, Massachusetts`, `Boston, Massachusetts`]], [`Para distinguir las dos ciudades se añade…`, `el estado`, `el país / la calle`, `Ciudad + coma + estado: Portland, Oregon.`], { visual: pairs(`Portland, Maine`, `Portland, Oregon`, [[`costa del Atlántico`, `junto a un río, más lejos del mar`], [`unos 68 000 habitantes`, `unos 650 000 habitantes`], [`mucho más antigua`, `fundada en 1845`], [`inviernos fríos y con nieve`, `inviernos lluviosos, casi sin nieve`]], `Las dos ciudades, lado a lado.`) }),
			rule(`Una moneda decide`, `Flip a coin significa echar una moneda al aire para decidir algo cuando hay dos opciones. Heads es cara y tails es cruz. Se usa cuando dos personas no se ponen de acuerdo: Let's flip a coin.`, [[`They decided to flip a coin.`, `Decidieron echar una moneda al aire.`, `flip a coin`], [`Pettygrove won.`, `Ganó Pettygrove.`, `won`]], [`Para decidir con una moneda se dice…`, `flip a coin`, `throw a money / turn a coin`, `Flip a coin = echar una moneda.`])
		],
		vocab: `a coin = moneda
to flip = lanzar al aire
a hometown = ciudad natal
a river = río
a lighthouse = faro
a lobster = langosta de mar
a settler = colono
mild = templado, suave
on a clear day = en un día despejado
to agree = ponerse de acuerdo
the Atlantic = el Atlántico
a museum = museo`,
		remember: [`much / far + comparativo = mucho más; as many as = tantos como.`, `Ciudad, estado: Portland, Maine / Portland, Oregon.`],
		exam: EXAM_READ,
		passageTitle: 'Two Portlands',
		text: `Imagine you buy a plane ticket to Portland. Which Portland? There are two famous ones, on opposite sides of the country, and they share a name because of one coin.

In 1845, two men owned land on the Willamette River, in what is now Oregon. Asa Lovejoy came from Boston, in Massachusetts. Francis Pettygrove came from Portland, in Maine. Each of them wanted to name the new town after his hometown. They could not agree, so they decided to flip a coin. Pettygrove won, and the town became Portland. The old copper coin is still kept in a museum in the city.

Today the two cities are very different. Portland, Oregon is much bigger: about 650,000 people live there, almost ten times as many as in Portland, Maine, which has about 68,000. But the Maine city is much older. English settlers arrived there in the 1630s, more than two hundred years before the coin toss.

The weather is not the same, either. In Oregon the winters are rainy but mild, and snow is rare. In Maine the winters are colder, and snow is common. Portland, Maine sits on the Atlantic Ocean and is famous for the lighthouses nearby and its fresh lobster. Portland, Oregon is farther from the ocean. It lies on a river, and on a clear day you can see Mount Hood in the distance.

So when a friend says, "I'm moving to Portland," the best answer is a question: "Which one?"`,
		tr: `Imagina que compras un boleto de avión a Portland. ¿A cuál Portland? Hay dos famosas, en lados opuestos del país, y comparten nombre por culpa de una moneda.

En 1845, dos hombres eran dueños de unas tierras junto al río Willamette, en lo que hoy es Oregón. Asa Lovejoy venía de Boston, en Massachusetts. Francis Pettygrove venía de Portland, en Maine. Cada uno quería dar a la nueva ciudad el nombre de su ciudad natal. No se pusieron de acuerdo, así que decidieron echar una moneda al aire. Ganó Pettygrove y la ciudad se llamó Portland. La vieja moneda de cobre todavía se guarda en un museo de la ciudad.

Hoy las dos ciudades son muy distintas. Portland, Oregón, es mucho más grande: viven allí unas 650 000 personas, casi diez veces más que en Portland, Maine, que tiene unas 68 000. Pero la ciudad de Maine es mucho más antigua. Los colonos ingleses llegaron allí en la década de 1630, más de doscientos años antes de la moneda.

El clima tampoco es el mismo. En Oregón los inviernos son lluviosos pero suaves, y la nieve es rara. En Maine los inviernos son más fríos y la nieve es común. Portland, Maine, está junto al océano Atlántico y es famosa por los faros cercanos y su langosta fresca. Portland, Oregón, está más lejos del océano. Está junto a un río y, en un día despejado, se ve a lo lejos el monte Hood.

Así que, cuando un amigo dice «Me mudo a Portland», la mejor respuesta es una pregunta: «¿A cuál?»`,
		q: `Where did the two men own land in 1845? | *on the Willamette River | in Maine | in Boston || «…owned land on the Willamette River, in what is now Oregon.» || ¿Dónde tenían tierras los dos hombres en 1845?
Where did Asa Lovejoy come from? | from Portland, Maine | from Oregon | *from Boston || «Asa Lovejoy came from Boston, in Massachusetts.» || ¿De dónde venía Asa Lovejoy?
Where did Francis Pettygrove come from? | from Boston | *from Portland, Maine | from Portland, Oregon || «Francis Pettygrove came from Portland, in Maine.» || ¿De dónde venía Francis Pettygrove?
Why did the men flip a coin? | *They could not agree on a name. | They had no money. | They wanted to play a game. || «They could not agree, so they decided to flip a coin.» || ¿Por qué echaron una moneda?
Who won the coin toss? | Lovejoy | *Pettygrove | nobody || «Pettygrove won, and the town became Portland.» || ¿Quién ganó el lanzamiento de la moneda?
What is still in a museum in the city? | the first house | a map | *the old copper coin || «The old copper coin is still kept in a museum in the city.» || ¿Qué se guarda todavía en un museo de la ciudad?
Which Portland is bigger? | Portland, Maine | they are the same | *Portland, Oregon || «Portland, Oregon is much bigger…» || ¿Qué Portland es más grande?
Compared with Portland, Maine, Portland, Oregon has about… | twice as many people | *ten times as many people | half as many people || «…almost ten times as many as in Portland, Maine.» || Comparado con Portland, Maine, Portland, Oregón, tiene aproximadamente…
Which city is older? | *Portland, Maine | Portland, Oregon | They are the same age. || «…the Maine city is much older. English settlers arrived there in the 1630s.» || ¿Qué ciudad es más antigua?
When did English settlers arrive in Maine? | in 1845 | *in the 1630s | in the 1930s || «English settlers arrived there in the 1630s.» || ¿Cuándo llegaron a Maine los colonos ingleses?
Where is snow common? | in Oregon | in both cities | *in Maine || «In Maine the winters are colder, and snow is common.» || ¿Dónde es común la nieve?
What is Portland, Maine famous for? | skyscrapers | *lighthouses and lobster | its mountains || «…famous for the lighthouses nearby and its fresh lobster.» || ¿Por qué es famosa Portland, Maine?
Someone looks out of the window and sees Mount Hood. Where is he probably? | in Maine | *in Oregon | in Boston || En Oregón, «on a clear day you can see Mount Hood in the distance». || Alguien mira por la ventana y ve el monte Hood. ¿Dónde está probablemente?
Why does the writer suggest the question «Which one?» | *Because two famous cities have the same name. | Because Portland is a small town. | Because the two cities are the same. || El texto abre y cierra con la idea de dos ciudades llamadas igual. || ¿Por qué sugiere el autor la pregunta «Which one?»?
«Portland, Oregon is farther from the ocean» means that… | it is on the coast | *it is not as close to the sea as the Maine city | it has no river || «Portland, Oregon is farther from the ocean. It lies on a river…» || «Portland, Oregon is farther from the ocean» significa que…`
	}),
	fill('en_b1_1_verb_patterns', 'Remember, forget, stop, try, regret: -ing or to', {
		covers: ['enb11.verb-patterns-2'],
		hook: `«Dejé de fumar» y «me paré a fumar» son dos cosas muy distintas, y en inglés se distinguen solo por -ing o to: I stopped smoking / I stopped to smoke.`,
		intro: `Ya sabes que algunos verbos van con -ing (enjoy, finish) y otros con to (want, decide). Cinco verbos aceptan los dos, pero el significado cambia. Con to hablas de una acción que viene después o de un objetivo: remember to lock (acordarse de cerrar), stop to eat (pararse a comer), try to open (intentar abrir). Con -ing hablas de algo ya hecho o de un experimento: remember locking (recordar haber cerrado), stop eating (dejar de comer), try opening (probar a abrir). Un hispanohablante suele elegir por intuición: aquí hay que elegir por significado.`,
		tips: [
			rule(`Remember y forget`, `Remember / forget + to = una tarea que debías hacer: I remembered to lock the door (me acordé de cerrarla). Remember / forget + -ing = un recuerdo de algo ya hecho: I remember locking it (recuerdo haberla cerrado). Con forget -ing se usa casi siempre en frases como I'll never forget seeing…`, [[`Remember to lock the door.`, `Acuérdate de cerrar la puerta.`, `to lock`], [`I'll never forget meeting her.`, `Nunca olvidaré haberla conocido.`, `meeting`]], [`Recuerdo el momento en que cerré la puerta: I remember ____ it.`, `locking`, `to lock / lock`, `Un recuerdo de algo ya hecho lleva -ing.`], { trap: `En español «acordarse de» sirve para los dos casos. En inglés el infinitivo mira al futuro (la tarea) y el -ing mira al pasado (el recuerdo).`, visual: pairs(`+ to + verbo`, `+ -ing`, [[`remember to call (acordarse de llamar)`, `remember calling (recordar haber llamado)`], [`forget to pay (olvidar pagar)`, `forget paying (olvidar haber pagado)`], [`regret to say (lamentar decir)`, `regret saying (arrepentirse de haber dicho)`]], `To mira hacia adelante; -ing, hacia atrás.`) }),
			rule(`Stop: dejar de o pararse a`, `Stop + -ing = dejar de hacer algo: He stopped running (ya no corría). Stop + to + verbo = pararse para hacer otra cosa: He stopped to drink water (paró, y bebió). Es el cambio más claro de los cinco.`, [[`She stopped smoking last year.`, `Dejó de fumar el año pasado.`, `stopped smoking`], [`We stopped to get gas.`, `Nos paramos a poner gasolina.`, `stopped to get`]], [`Dejé de correr porque me dolía la espalda: I stopped ____.`, `running`, `to run / run`, `Dejar de hacer algo: stop + -ing.`], { visual: { kind: `moves`, caption: `Las dos maneras de stop.`, moves: [{ label: `stop + -ing`, de: [`dejar de hacerlo`] }, { label: `stop + to + verbo`, de: [`pararse para hacer algo`] }] } }),
			rule(`Try: intentar o probar`, `Try + to + verbo = intentar, hacer un esfuerzo (y quizá no lo consigues): I tried to open the window, but it was stuck. Try + -ing = probar a hacerlo, como experimento: Try drinking warm milk. It might help you sleep.`, [[`I tried to lift the box, but it was too heavy.`, `Intenté levantar la caja, pero pesaba demasiado.`, `tried to lift`], [`I tried drinking warm milk, and it worked.`, `Probé a beber leche caliente y funcionó.`, `tried drinking`]], [`Intenté abrirla, pero no pude: I tried ____ it.`, `to open`, `opening / open`, `Un esfuerzo que puede fallar: try + to.`]),
			rule(`Regret: lamentar o arrepentirse`, `Regret + to + verbo se usa en avisos formales con decir, informar o anunciar: We regret to tell you… (lamentamos comunicarle). Regret + -ing = arrepentirse de haber hecho algo: I regret spending so much money.`, [[`We regret to inform you that the store is closed.`, `Lamentamos informarle de que la tienda está cerrada.`, `regret to inform`], [`He regrets leaving school so early.`, `Se arrepiente de haber dejado los estudios tan pronto.`, `regrets leaving`]], [`Me arrepiento de haber gastado tanto: I regret ____ so much.`, `spending`, `to spend / spend`, `Arrepentirse de algo hecho: regret + -ing.`])
		],
		remember: [`to = lo que haces o harás; -ing = lo ya hecho o lo que pruebas.`, `stop doing = dejar de; stop to do = pararse para.`],
		vocab: `to lock = cerrar con llave
a wallet = cartera
a back = espalda
gas = gasolina
warm milk = leche caliente
to lift = levantar
to spend = gastar
an order = pedido
a diner = restaurante sencillo de carretera
to pick up = recoger
a tank = depósito
stuck = atascado`,
		table: { columns: [`verbo`, `+ to`, `+ -ing`], rows: [[`remember`, `acordarse de hacer`, `recordar haber hecho`], [`forget`, `olvidar hacer`, `olvidar haber hecho`], [`stop`, `pararse para`, `dejar de`], [`try`, `intentar`, `probar a`], [`regret`, `lamentar (decir)`, `arrepentirse de`]] },
		context: [`I stopped to buy flowers, and I remembered to get milk too. I tried to call you, but your phone was off. I'll never forget seeing the ocean for the first time.`, `Me paré a comprar flores y me acordé de comprar también leche. Intenté llamarte, pero tenías el teléfono apagado. Nunca olvidaré haber visto el océano por primera vez.`],
		mistakes: [[`I stopped to smoke last year.`, `I stopped smoking last year.`, `Dejar de fumar es stop + -ing; stop to smoke es «pararse a fumar».`], [`I remember to lock the door. (recuerdo haberla cerrado)`, `I remember locking the door.`, `Un recuerdo de algo ya hecho lleva -ing.`]],
		s: `I forgot ____ my wallet, so I couldn't pay. | to bring | bringing, bring, brought | Olvidé traer mi cartera, así que no pude pagar. | Olvidar una tarea: forget + to.
I'll never forget ____ my daughter for the first time. | holding | to hold, hold, held | Nunca olvidaré haber cargado a mi hija por primera vez. | Un recuerdo de algo ya vivido: forget + -ing.
I remembered ____ the door before I left, so the house was safe. | to lock | locking, lock, locked | Me acordé de cerrar la puerta con llave antes de salir, así que la casa estaba segura. | Una tarea que se cumple: remember + to.
I remember ____ the door. I can still hear the click. | locking | to lock, lock, locked | Recuerdo haber cerrado la puerta con llave. Todavía oigo el clic. | Un recuerdo de algo ya hecho: remember + -ing.
I stopped ____ every morning because my knee hurt. | running | to run, run, ran | Dejé de correr cada mañana porque me dolía la rodilla. | Dejar de correr: stop + -ing.
We stopped ____ a photo of the lake. It was beautiful. | to take | taking, take, took | Nos paramos a sacar una foto del lago. Era hermoso. | Pararse para hacer algo: stop + to.
I tried hard ____ the jar, but the lid was too tight. | to open | opening, open, opened | Me esforcé por abrir el frasco, pero la tapa estaba muy apretada. | Un esfuerzo que falla: try + to.
I couldn't sleep, so I tried ____ chamomile tea before bed. It worked! | drinking | to drink, drink, drank | No podía dormir, así que probé a tomar té de manzanilla antes de acostarme. ¡Funcionó! | Un experimento que da resultado: try + -ing.
We regret ____ you that the store is closed today. | to tell | telling, tell, told | Lamentamos informarle de que hoy la tienda está cerrada. | Un aviso formal con tell: regret + to.
I regret ____ $300 on a jacket that broke in a week. | spending | to spend, spend, spent | Me arrepiento de haber gastado 300 dólares en una chaqueta que se rompió en una semana. | Arrepentirse de algo hecho: regret + -ing.
Sorry, I forgot ____ your email. I'll reply today. | to answer | answering, answer, answered | Perdona, olvidé contestar tu correo. Te respondo hoy. | Una tarea que no se hizo: forget + to.
Don't forget ____ off the lights when you leave. | to turn | turning, turn, turned | No olvides apagar las luces cuando salgas. | Una tarea pendiente: forget + to.
I remember ____ my grandmother's house when I was little. It smelled of bread. | visiting | to visit, visit, visited | Recuerdo haber visitado la casa de mi abuela cuando era pequeño. Olía a pan. | Un recuerdo de la infancia: remember + -ing.
Please remember ____ the kids at school at three. | to pick up | picking up, pick up, picked up | Acuérdate de recoger a los niños en la escuela a las tres. | Una tarea para el futuro: remember + to.
She stopped ____ to me after the argument, and we still don't speak. | talking | to talk, talk, talked | Dejó de hablarme después de la discusión, y todavía no nos hablamos. | Dejó de hacerlo: stop + -ing.
On the way, we stopped ____ at a small diner. | to eat | eating, eat, ate | Por el camino nos paramos a comer en un restaurante sencillo. | Un alto para hacer algo: stop + to.
He regrets ____ his job without a plan. Now he can't pay his rent. | quitting | to quit, quit, quitted | Se arrepiente de haber renunciado a su trabajo sin un plan. Ahora no puede pagar el alquiler. | Arrepentirse de algo hecho: regret + -ing.
Can you stop ____ that noise? I'm trying to study. | making | to make, make, made | ¿Puedes dejar de hacer ese ruido? Estoy intentando estudiar. | Dejar de hacer algo: stop + -ing.
The Wi-Fi is slow. Try ____ the router and see if that helps. | restarting | to restart, restart, restarted | El wifi está lento. Prueba a reiniciar el router y mira si ayuda. | Probar algo para ver qué pasa: try + -ing.
Did you remember ____ the tickets? – Yes, they're in my bag. | to buy | buying, buy, bought | ¿Te acordaste de comprar los boletos? – Sí, están en mi bolsa. | Una tarea que se cumple: remember + to.`
	}),
	fill('en_b1_1_phrasal', 'Phrasal verbs II: pick it up, look after, run out of', {
		match: `to pick up
to turn down
to put on
to take off
to fill out
to throw away
to figure out
to break down
to get over`,
		covers: ['enb11.phrasal-2'],
		hook: `«Recógelo» es pick it up, pero «cuida a mi hermano» es look after him. En unos phrasal verbs el pronombre va en medio; en otros, siempre detrás.`,
		intro: `Un phrasal verb es un verbo con una partícula (up, down, out, off, after…) que cambia su significado: look = mirar, look after = cuidar. Los separables dejan entrar al objeto entre las dos partes: turn the music down o turn down the music. Pero si el objeto es un pronombre, va obligatoriamente en medio: turn it down, nunca «turn down it». Los inseparables no se parten: look after her, come across it, run out of milk. El español no tiene nada igual, así que no hay atajo: se aprende cada verbo con su patrón.`,
		tips: [
			rule(`Separables: el pronombre va en medio`, `Con un nombre puedes elegir: pick up the pen o pick the pen up. Con un pronombre (it, them, me, him, her, us) solo hay una opción: pick it up, throw them away, turn it down, put them on. Otros separables: take off, fill out, write down, turn on / off.`, [[`Pick the pen up. / Pick up the pen.`, `Recoge el bolígrafo.`, `Pick the pen up`], [`I love these boots, so I put them on every day.`, `Me encantan estas botas, así que me las pongo cada día.`, `put them on`]], [`El teléfono suena: I'll pick ____.`, `it up`, `up it / up`, `Con un pronombre, el pronombre va entre el verbo y la partícula.`], { trap: `En español el objeto va siempre detrás («recógelo»). En inglés, con pronombre, el objeto se mete en el medio: pick it up.`, visual: pairs(`con un nombre`, `con un pronombre`, [[`pick up the phone / pick the phone up`, `pick it up`], [`turn down the music / turn the music down`, `turn it down`], [`throw away the shoes / throw the shoes away`, `throw them away`], [`put on the boots / put the boots on`, `put them on`]], `Con un pronombre, solo una forma.`) }),
			rule(`Inseparables: el objeto va detrás`, `Look after (cuidar), look for (buscar), come across (encontrarse con algo por casualidad), run out of (quedarse sin), get along with (llevarse bien con), get on with (seguir con). Nunca se parten: I look after her, I came across it. Y los de tres palabras siempre llevan el objeto al final.`, [[`I look after my little sister.`, `Cuido a mi hermanita.`, `look after`], [`We ran out of milk.`, `Se nos acabó la leche.`, `ran out of`]], [`Cuido a mi hermana: I look ____.`, `after her`, `her after / after she`, `Look after es inseparable: after her.`]),
			rule(`Up, down, out, off, away`, `La partícula aporta una idea: up = más alto o terminar; down = menos; out = fuera o resolver; off = apagar o salir; away = lejos. Turn it up (más volumen), turn it down (menos), figure it out (resolverlo), throw it away (tirarlo).`, [[`Please turn the music down.`, `Por favor, baja la música.`, `turn the music down`], [`I can't figure out this machine.`, `No logro entender esta máquina.`, `figure out`]], [`Baja el volumen: Turn the radio ____.`, `down`, `up / off`, `Down = menos volumen.`], { visual: { kind: `moves`, caption: `Cuatro partículas, cuatro ideas.`, moves: [{ label: `up`, de: [`turn up: subir`] }, { label: `down`, de: [`turn down: bajar`] }, { label: `out`, de: [`figure out: resolver`] }, { label: `away`, de: [`throw away: tirar`] }] } }),
			rule(`American y británico`, `En Estados Unidos se dice get along with para llevarse bien con alguien, y fill out un formulario. En el inglés británico se oye más get on with y fill in. Get on with también significa seguir con lo que estabas haciendo: Get on with your work!`, [[`I get along with my boss.`, `Me llevo bien con mi jefe.`, `get along with`], [`Get on with your work!`, `¡Sigue con tu trabajo!`, `Get on with`]], [`«Seguir con lo que haces» se dice…`, `get on with`, `get off with / get out with`, `Get on with = seguir con ello.`])
		],
		remember: [`Separables con pronombre: pick it up, put them on.`, `Inseparables: look after her, come across it, run out of milk.`],
		vocab: `to pick up = recoger
to turn down = bajar
to put on = ponerse
to take off = quitarse; despegar
to fill out = rellenar
to throw away = tirar
to figure out = resolver, entender
to break down = averiarse
to get over = recuperarse de
a form = formulario
a tow truck = grúa
a neighbor = vecino`,
		table: { columns: [`tipo`, `ejemplo`, `con pronombre`], rows: [[`separable`, `pick up / pick the pen up`, `pick it up`], [`separable`, `turn down the music`, `turn it down`], [`inseparable`, `look after the baby`, `look after her`], [`inseparable`, `come across a coin`, `come across it`], [`inseparable`, `run out of milk`, `run out of it`]] },
		context: [`I ran out of milk, so I stopped at a store. Then I came across a jacket on sale. I tried it on, but I didn't buy it. I'll look after the kids tonight, so please turn the TV down.`, `Se me acabó la leche, así que paré en una tienda. Entonces me encontré con una chaqueta en oferta. Me la probé, pero no la compré. Esta noche cuido a los niños, así que baja la tele, por favor.`],
		mistakes: [[`Pick up it, please.`, `Pick it up, please.`, `Con un pronombre, el pronombre va en medio.`], [`I look her after.`, `I look after her.`, `Look after es inseparable: el objeto va detrás.`]],
		s: `I can't hear the movie. Please turn it ____. | up | down, off, out | No oigo la película. Súbele, por favor. | Más volumen: turn it up.
It's cold outside. ____ your jacket on. | Put | Take, Pick, Run | Hace frío afuera. Ponte la chaqueta. | Ponerse ropa: put on.
This is a great book. I came ____ it at a yard sale. | across | after, off, with | Este libro es genial. Me lo encontré en una venta de garaje. | Encontrar por casualidad: come across.
We ran ____ of printer paper, so I went to the store. | out | off, up, away | Se nos acabó el papel de la impresora, así que fui a la tienda. | Quedarse sin algo: run out of.
She looks ____ her little brother while their parents work. | after | up, out, over | Ella cuida a su hermanito mientras sus padres trabajan. | Cuidar a alguien: look after.
We don't get ____ with our neighbors. They play loud music at night. | along / on | off, up, out | No nos llevamos bien con los vecinos. Ponen música alta de noche. | Llevarse bien: get along con (get on en inglés británico).
Stop checking your phone and get ____ with your homework! | on | off, out, up | ¡Deja de mirar el teléfono y sigue con tu tarea! | Seguir con algo: get on with.
Please fill ____ this form and sign at the bottom. | out / in | off, up, away | Por favor, rellene este formulario y firme abajo. | Rellenar un formulario: fill out (fill in en inglés británico).
This milk smells bad. Let's ____. | throw it away / throw it out | - | Esta leche huele mal. Vamos a tirarla. | Con un pronombre, va en medio: throw it away (o throw it out). | tiles: throw, it, away, out, on
The baby is asleep. Please turn the music ____, but don't turn it off. | down | up, on, over | El bebé está dormido. Baja la música, por favor, pero no la apagues. | Menos volumen: turn down.
Your keys are on the floor. Please ____. | pick them up | - | Tus llaves están en el suelo. Recógelas, por favor. | Con un pronombre, va en medio: pick them up, no «pick up them». | tiles: pick, them, up, off
It's snowing. Take your gloves and ____. | put them on | - | Está nevando. Toma tus guantes y póntelos. | Con un pronombre, va en medio: put them on. | tiles: put, them, on, away
Your coat is soaking wet. Please ____ before you catch a cold. | take it off | - | Tu abrigo está empapado. Quítatelo, por favor, antes de que te resfríes. | Con un pronombre, va en medio: take it off. | tiles: take, it, off, on
The TV is too loud. Please ____ a little. | turn it down | - | La tele está demasiado fuerte. Bájala un poco, por favor. | Más bajo: turn it down, con el pronombre en medio. | tiles: turn, it, down, up
My grandfather is sick, so my mom looks ____ after work. | after him | him after, after he, up him | Mi abuelo está enfermo, así que mi mamá lo cuida después del trabajo. | Look after es inseparable: after him.
The plane takes ____ at 6:15 a.m. | off | out, up, away | El avión despega a las 6:15 de la mañana. | Despegar: take off.
I can't figure ____ how this app works. Can you help me? | out | up, off, away | No logro entender cómo funciona esta aplicación. ¿Me ayudas? | Entender, resolver: figure out.
Our car broke ____ on the highway, so we called a tow truck. | down | up, out, off | Nuestro carro se averió en la carretera, así que llamamos a una grúa. | Averiarse: break down.
It took me two weeks to get ____ the flu. | over | off, up, away | Tardé dos semanas en recuperarme de la gripe. | Recuperarse de algo: get over.
I'm looking ____ a new apartment. | for | after, at, over | Estoy buscando un apartamento nuevo. | Buscar algo: look for.`
	}),
	fill('en_b1_1_ed_ing', 'Bored o boring, interested o interesting', {
		covers: ['enb11.ed-ing'],
		hook: `«Estoy aburrido» y «soy aburrido» son dos mensajes muy distintos. En inglés lo marca la terminación: I'm bored (me aburro) y I'm boring (aburro a los demás).`,
		intro: `Muchos adjetivos de sentimiento existen en dos formas. La forma en -ed dice cómo se siente la persona: I'm bored, she's interested, we're tired. La forma en -ing dice qué lo causa, la cosa o la persona que provoca ese sentimiento: the movie is boring, the book is interesting, the day was tiring. El español usa una sola palabra («aburrido», «cansado», «emocionante») y el contexto decide; el inglés lo decide con la terminación. Si dices I'm boring a un amigo, le estás diciendo que eres una persona aburrida.`,
		tips: [
			rule(`-ed: cómo se siente la persona`, `La forma en -ed describe el sentimiento de alguien: I'm bored, he was surprised, they're excited, she felt embarrassed. El sujeto casi siempre es una persona (o un animal), y suele ir con be o feel.`, [[`I was bored, so I checked my phone.`, `Me aburrí, así que miré el teléfono.`, `bored`], [`The kids are excited about the trip.`, `Los niños están emocionados con el viaje.`, `excited`]], [`Estoy cansado: I'm ____.`, `tired`, `tiring / tire`, `Un sentimiento de una persona: -ed, tired.`], { trap: `En español «Soy aburrido» y «Estoy aburrido» cambian el verbo; en inglés cambia la terminación: I'm boring (soy aburrido) / I'm bored (estoy aburrido).`, visual: pairs(`-ed: yo me siento`, `-ing: la cosa me provoca`, [[`I'm bored`, `The movie is boring`], [`I'm interested`, `The book is interesting`], [`I'm tired`, `The job is tiring`], [`I'm excited`, `The game is exciting`]], `Una persona siente (-ed); una cosa provoca (-ing).`) }),
			rule(`-ing: lo que provoca el sentimiento`, `La forma en -ing describe lo que causa el sentimiento: a boring movie, an interesting idea, a tiring day, a surprising result, a confusing map. También se usa para personas cuando son la causa: He is so annoying! (nos molesta).`, [[`The movie was boring.`, `La película fue aburrida.`, `boring`], [`It's surprising that the store is still open.`, `Sorprende que la tienda siga abierta.`, `surprising`]], [`Una película que aburre: The movie is ____.`, `boring`, `bored / bore`, `La cosa que provoca el sentimiento: -ing.`]),
			rule(`Parejas frecuentes`, `Aprende las parejas: bored / boring, interested / interesting, excited / exciting, tired / tiring, surprised / surprising, confused / confusing, embarrassed / embarrassing, disappointed / disappointing, annoyed / annoying, relaxed / relaxing. Vienen de verbos (to bore, to interest…): el que siente lleva -ed; el que provoca, -ing.`, [[`I'm annoyed. My neighbor is annoying.`, `Estoy molesto. Mi vecino es molesto.`, `annoyed,annoying`], [`A hot bath is relaxing. I feel relaxed.`, `Un baño caliente es relajante. Me siento relajado.`, `relaxing,relaxed`]], [`Una instrucción que confunde: The instructions are ____.`, `confusing`, `confused / confuse`, `La cosa que provoca confusión: confusing.`], { visual: { kind: `moves`, caption: `Dos preguntas para elegir.`, moves: [{ label: `¿Quién siente?`, de: [`-ed: I'm bored.`] }, { label: `¿Qué lo provoca?`, de: [`-ing: It's boring.`] }] } }),
			rule(`Preposiciones después de -ed`, `Cada adjetivo en -ed suele llevar su preposición: interested in, excited about, bored with (también bored of), surprised at / by, embarrassed about, tired of (hartarse de), disappointed with / in. La preposición no siempre coincide con el español (excited about = emocionado con), así que aprende cada pareja entera.`, [[`She's interested in history.`, `Le interesa la historia.`, `interested in`], [`We're excited about the trip.`, `Estamos emocionados con el viaje.`, `excited about`]], [`Interesado en: I'm interested ____ art.`, `in`, `on / about`, `Interested in es la combinación fija.`])
		],
		remember: [`-ed = cómo me siento; -ing = lo que lo provoca.`, `I'm bored (me aburro) ≠ I'm boring (aburro a los demás).`],
		vocab: `bored = aburrido (siente)
boring = aburrido (provoca)
interested = interesado
interesting = interesante
tired = cansado
tiring = agotador
excited = emocionado
exciting = emocionante
confused = confundido
confusing = confuso
embarrassed = avergonzado
annoying = molesto, fastidioso`,
		table: { columns: [`siento (-ed)`, `provoca (-ing)`], rows: [[`bored`, `boring`], [`interested`, `interesting`], [`tired`, `tiring`], [`excited`, `exciting`], [`surprised`, `surprising`], [`confused`, `confusing`]] },
		context: [`I was bored at the meeting because the speaker was boring. But I'm interested in his idea. It was a tiring day, and now I'm tired.`, `Me aburrí en la reunión porque el ponente era aburrido. Pero me interesa su idea. Fue un día agotador, y ahora estoy cansado.`],
		mistakes: [[`The movie was very bored.`, `The movie was very boring.`, `La película provoca el aburrimiento: boring.`], [`I'm interesting in music.`, `I'm interested in music.`, `Yo siento el interés: interested.`]],
		s: `The movie was so ____ that I fell asleep. | boring | bored, bore, boringly | La película era tan aburrida que me dormí. | La película provoca el aburrimiento: boring.
I was ____ during the long speech, so I looked at my watch. | bored | boring, bore, boredom | Me aburría durante el largo discurso, así que miré mi reloj. | Yo siento el aburrimiento: bored.
My son is very ____ in space. He reads about planets every night. | interested | interesting, interest, interestingly | A mi hijo le interesa mucho el espacio. Lee sobre los planetas cada noche. | Ella siente interés: interested in.
That museum is really ____. You should go. | interesting | interested, interest, interests | Ese museo es muy interesante. Deberías ir. | El museo provoca interés: interesting.
After ten hours on my feet, I felt really ____. | tired | tiring, tire, tiredly | Después de diez horas de pie, me sentí muy cansado. | Yo siento el cansancio: tired.
Working ten hours on your feet is very ____. | tiring | tired, tire, tires | Trabajar diez horas de pie es muy agotador. | El trabajo provoca el cansancio: tiring.
My daughter is so ____ about her birthday party. She can't sleep. | excited | exciting, excite, excitement | Mi hija está muy emocionada con su fiesta de cumpleaños. No puede dormir. | Los niños sienten la emoción: excited.
I'm not interested ____ sports. I never watch the games. | in | on, at, about | No me interesan los deportes. Nunca veo los partidos. | Interested in es la combinación fija. 
I'm ____ by this subway map. Which line goes downtown? | confused | confusing, confuse, confusion | Este mapa del metro me confunde. ¿Qué línea va al centro? | Yo siento la confusión: confused.
This subway map is ____. Nobody can read it. | confusing | confused, confuse, confusingly | Este mapa del metro es confuso. Nadie lo puede leer. | El mapa provoca confusión: confusing.
I was ____ to see my old teacher at the airport. I thought he lived in Spain. | surprised | surprising, surprise, surprisingly | Me sorprendió ver a mi antiguo profesor en el aeropuerto. Pensaba que vivía en España. | Yo siento la sorpresa: surprised.
It's ____ that it snowed in April. | surprising | surprised, surprise, surprisingly | Es sorprendente que haya nevado en abril. | El hecho provoca sorpresa: surprising.
He was ____ when he forgot his lines on stage. | embarrassed | embarrassing, embarrass, embarrassment | Se avergonzó cuando olvidó su texto en el escenario. | Él siente la vergüenza: embarrassed.
Forgetting your lines on stage is ____. | embarrassing | embarrassed, embarrass, embarrassingly | Olvidar tu texto en el escenario da vergüenza. | La situación provoca vergüenza: embarrassing.
I was ____ with my test result. I studied for hours. | disappointed | disappointing, disappoint, disappointment | Me decepcionó el resultado de mi examen. Estudié durante horas. | Yo siento la decepción: disappointed.
The service at that restaurant was ____. We waited an hour. | disappointing | disappointed, disappoint, disappointingly | El servicio de ese restaurante fue decepcionante. Esperamos una hora. | El servicio provoca decepción: disappointing.
My neighbor's dog barks all night. It's so ____! | annoying | annoyed, annoy, annoys | El perro de mi vecino ladra toda la noche. ¡Es muy molesto! | El perro provoca el enojo: annoying.
I'm bored ____ this show. Let's watch something else. | with / of | in, at, on | Estoy aburrido de este programa. Veamos otra cosa. | Bored with (o bored of): la preposición va con el adjetivo en -ed.
A walk by the lake is very ____ after a long day. | relaxing | relaxed, relax, relaxation | Un paseo junto al lago es muy relajante después de un día largo. | El paseo provoca relajación: relaxing.
After the walk, she felt very ____. | relaxed | relaxing, relax, relaxes | Después del paseo, se sintió muy relajada. | Ella siente la relajación: relaxed.`
	}),
	fill('en_b1_1_work', 'Work: apply for, hire, fire, quit, resume, shift', {
		match: `job
interview
résumé
raise
overtime
part-time
day off
manager
paycheck`,
		covers: ['enb11.work'],
		hook: `Un «resume» no es un resumen: es tu currículum. Y quit y fire no son lo mismo: uno se va; al otro lo echan.`,
		intro: `El vocabulario del trabajo que más se necesita para buscar empleo en un país de habla inglesa. Para encontrar trabajo: apply for (solicitar), a job interview (entrevista), a résumé (el currículum; en inglés americano, también se escribe resume). La empresa hire (contrata) o fire (despide). Tú puedes quit (dejar el trabajo por tu cuenta). Para el dinero: salary (sueldo fijo, mensual o anual), wage (pago por hora) y raise (aumento). Y para el día a día: boss, coworker, shift (turno), full-time y part-time. Cuidado: resume (currículum) no es «resumen»; un resumen se dice summary.`,
		tips: [
			rule(`Buscar y conseguir trabajo`, `Apply for a job = solicitar un empleo. Envías tu résumé, vas a una job interview y, si todo sale bien, la empresa te contrata (hire). Observa la preposición: apply for, no «apply to» el puesto (apply to una empresa sí: I applied to three companies).`, [[`I'm going to apply for that job today.`, `Hoy voy a solicitar ese empleo.`, `apply for`], [`The company hired three new people.`, `La empresa contrató a tres personas nuevas.`, `hired`]], [`Solicitar un trabajo: I want to ____ for this job.`, `apply`, `hire / ask`, `Se dice apply for a job.`], { trap: `«Resume» (currículum) no es «resumen». Y en español «aplicar» a un trabajo no se dice así en todos los países; en inglés es apply for.`, visual: { kind: `moves`, caption: `Del anuncio al primer día.`, moves: [{ label: `1`, de: [`see a job ad`] }, { label: `2`, de: [`send your résumé / apply for the job`] }, { label: `3`, de: [`go to the interview`] }, { label: `4`, de: [`the company hires you`] }] } }),
			rule(`Dejar el trabajo: quit y fire`, `Quit = dejar el trabajo tú mismo: I quit last week (pasado igual: quit). Fire = despedir: the boss fired him. Pasiva: He was fired / He got fired. Quit va sin objeto de persona; fire sí: the boss fires you.`, [[`I didn't like my job, so I quit.`, `No me gustaba mi trabajo, así que renuncié.`, `quit`], [`The boss fired him because he was late every day.`, `El jefe lo despidió porque llegaba tarde cada día.`, `fired`]], [`El jefe te echa: The boss ____ you.`, `fires`, `quits / applies`, `Fire = despedir a alguien.`]),
			rule(`El dinero: salary, wage, raise`, `Salary = sueldo fijo, normalmente al mes o al año: a salary of $52,000 a year. Wage = pago por hora: $18 an hour. A raise (en inglés británico, a rise) = un aumento: She got a raise. En inglés americano también se dice paycheck para el cheque de pago.`, [[`She earns a salary of $52,000 a year.`, `Gana un sueldo de 52 000 dólares al año.`, `salary`], [`He gets a wage of $18 an hour.`, `Cobra 18 dólares por hora.`, `wage`]], [`Pago por hora: a ____ of $18 an hour.`, `wage`, `salary / shift`, `El pago por hora se llama wage.`], { visual: pairs(`palabra`, `significa`, [[`salary`, `sueldo fijo (mes o año)`], [`wage`, `pago por hora`], [`raise`, `aumento de sueldo`], [`overtime`, `horas extra`]], `Cuatro palabras de dinero y tiempo.`) }),
			rule(`Personas y horarios`, `Boss = jefe, el que manda; coworker = compañero de trabajo (no «colega»); shift = turno: the night shift. Full-time = jornada completa; part-time = media jornada o menos; overtime = horas extra. A job interview = una entrevista de trabajo.`, [[`My coworker and I eat lunch together.`, `Mi compañero de trabajo y yo almorzamos juntos.`, `coworker`], [`I work the night shift at the hospital.`, `Trabajo el turno de noche en el hospital.`, `night shift`]], [`Quien trabaja a tu lado con el mismo nivel es tu…`, `coworker`, `boss / shift`, `Un compañero de trabajo es un coworker.`])
		],
		remember: [`apply for, hire, fire, quit; resume = currículum.`, `salary = fijo; wage = por hora; shift = turno; coworker = compañero.`],
		vocab: `a job = trabajo, empleo
an interview = entrevista
a résumé = currículum
a raise = aumento de sueldo
overtime = horas extra
part-time = media jornada
full-time = jornada completa
a day off = día libre
a job ad = anuncio de empleo
a company = empresa
a manager = gerente
a paycheck = cheque de pago`,
		table: { columns: [`palabra`, `significado`, `ejemplo`], rows: [[`apply for`, `solicitar`, `I applied for the job.`], [`hire / fire`, `contratar / despedir`, `They hired two people.`], [`quit`, `dejar el trabajo`, `I quit last week.`], [`salary / wage`, `sueldo / pago por hora`, `$52,000 a year / $18 an hour`], [`shift`, `turno`, `the night shift`]] },
		context: [`I applied for a job at a hospital. I sent my résumé, and they called me for an interview. Now I work the night shift, full-time. My coworkers are friendly, and my boss gave me a raise after six months.`, `Solicité un trabajo en un hospital. Envié mi currículum y me llamaron para una entrevista. Ahora trabajo el turno de noche, a tiempo completo. Mis compañeros son simpáticos y mi jefa me dio un aumento a los seis meses.`],
		mistakes: [[`I wrote a resume of the book.`, `I wrote a summary of the book.`, `Resume es el currículum; el resumen de un libro es a summary.`], [`I applied the job.`, `I applied for the job.`, `Apply va con for: apply for a job.`]],
		s: `I saw a job ad for a bakery, so I'll ____ for it tomorrow. | apply | hire, quit, fire | Vi un anuncio de una panadería, así que mañana lo solicitaré. | Solicitar un trabajo: apply for.
The restaurant needs two cooks, so it's going to ____ them next month. | hire | apply, quit, fire | El restaurante necesita dos cocineros, así que los contratará el mes que viene. | La empresa contrata: hire.
The store ____ Mark yesterday because he was rude to customers. | fired | hired, quit, applied | La tienda despidió ayer a Mark porque trataba mal a los clientes. | Despedir en pasado: fired.
My shifts were too long, so I ____ last week. | quit | fired, hired, applied | Mis turnos eran muy largos, así que renuncié la semana pasada. | Dejarlo tú mismo: quit (el pasado es igual).
Send your ____ and a short letter to the manager. | resume / résumé | salary, shift, boss | Envía tu currículum y una carta breve al gerente. | Resume (résumé) es el currículum.
Nurses at this hospital get a yearly ____ of $70,000. | salary | wage, shift, resume | Las enfermeras de este hospital reciben un sueldo anual de 70 000 dólares. | El sueldo fijo anual es el salary.
I work the night ____ at a warehouse, from 11 p.m. to 7 a.m. | shift | boss, wage, resume | Trabajo el turno de noche en un almacén, de 11 p. m. a 7 a. m. | El turno de trabajo es shift.
My ____ decides who works on weekends, and she is very fair. | boss / manager | coworker, wage, shift | Mi jefa decide quién trabaja los fines de semana, y es muy justa. | Quien decide es el boss.
Ana is my ____. We have the same job in the same office. | coworker | boss, wage, resume | Ana es mi compañera de trabajo. Tenemos el mismo puesto en la misma oficina. | Un compañero de trabajo es un coworker.
I want a ____ job, forty hours a week. I don't want part-time. | full-time | part-time, free-time, all-time | Quiero un trabajo de jornada completa, cuarenta horas a la semana. No quiero media jornada. | Cuarenta horas por semana: full-time.
I have a job ____ tomorrow at ten. I'm nervous. | interview | resume, shift, salary | Mañana a las diez tengo una entrevista de trabajo. Estoy nervioso. | Una cita con la empresa es un interview.
She got a ____, so now she earns more money. | raise | shift, resume, boss | Le dieron un aumento, así que ahora gana más dinero. | Un aumento de sueldo: a raise.
Last year they ____ fifty people for the holiday season. | hired | fired, quit, applied | El año pasado contrataron a cincuenta personas para las fiestas. | La empresa contrató: hired.
More than 200 people ____ for the job. Only one got it. | applied | hired, quit, fired | Más de 200 personas solicitaron el puesto. Solo una lo consiguió. | Solicitar: applied for.
I'm tired of my job. I think I'll ____ and find something better. | quit | hire, fire, apply | Estoy harto de mi trabajo. Creo que renunciaré y buscaré algo mejor. | Dejarlo tú mismo, sin objeto: quit.
If you're late again, the boss will ____ you. | fire | hire, quit, apply | Si vuelves a llegar tarde, el jefe te despedirá. | El jefe despide a alguien: fire.
She works ____ at a café, only three days a week. | part-time | full-time, overtime, free-time | Trabaja a tiempo parcial en una cafetería, solo tres días a la semana. | Tres días a la semana: part-time.
She earns $20 an hour. That's a good ____. | wage | salary, shift, raise | Gana 20 dólares por hora. Es un buen sueldo. | Pago por hora: wage.
My ____ starts at six a.m., so I wake up at five. | shift | resume, wage, boss | Mi turno empieza a las seis de la mañana, así que me levanto a las cinco. | El turno es shift.
I worked ____ last week: ten extra hours. | overtime | part-time, full-time, a raise | La semana pasada hice horas extra: diez horas más. | Horas extra: overtime.`
	}),
	listen('en_b1_1_listen_first_day', 'First day at a new job', {
		covers: ['enb11.work', 'enb11.quantifiers', 'enb11.question-tags', 'enb11.ed-ing'],
		hook: `Leo llega a su primer día en una oficina nueva. Su compañera Dana le enseña el café, el escritorio y cuándo conocerá a la jefa.`,
		intro: `Un primer día de trabajo: una compañera enseña a Leo la oficina y le explica el horario, los formularios y el sueldo. Escucha una vez para entender cómo se siente Leo y qué le dice Dana. Escucha otra vez para captar los datos: las horas, los días y lo que tiene que hacer. Oirás vocabulario del trabajo (shift, boss, coworker, salary), cuantificadores (plenty of, hardly any) y un question tag. Algunas preguntas piden entender lo que Dana quiere decir, no solo lo que dice.`,
		tips: [
			rule(`Horas y días`, `Las horas llevan at: at eight, until six (hasta las seis). Los días, on: on Thursdays, on Tuesdays (con -s = todos los jueves). Every other Friday = un viernes sí y otro no. Apunta la hora o el día de cada cosa.`, [[`We start at eight and finish at four.`, `Empezamos a las ocho y terminamos a las cuatro.`, `at eight`], [`On Thursdays there is a late shift.`, `Los jueves hay un turno tardío.`, `On Thursdays`]], [`«Every other Friday» significa…`, `un viernes sí y otro no`, `todos los viernes / el último viernes`, `Every other = uno de cada dos.`]),
			rule(`Cuánto hay`, `Dana usa cuantificadores para decir cuánto hay de algo: plenty of coffee (de sobra), hardly any milk (casi nada). Escucha la palabra y piensa si es mucho o poco antes de contestar.`, [[`There's plenty of coffee.`, `Hay café de sobra.`, `plenty of`], [`There's hardly any milk.`, `Casi no hay leche.`, `hardly any`]], [`«Hardly any milk» quiere decir que hay…`, `casi nada de leche`, `mucha leche / nada de leche`, `Hardly any = casi nada.`], { visual: pairs(`oyes…`, `significa…`, [[`plenty of coffee`, `café de sobra`], [`hardly any milk`, `casi no hay leche`], [`a little nervous`, `algo nervioso`], [`every other Friday`, `un viernes sí, otro no`]], `Cuatro expresiones del diálogo.`) }),
			rule(`Lo que sugiere el tono`, `Hay frases que quieren decir más de lo que dicen. «That sounds terrible» después de contar un trabajo con sesenta horas semanales es una reacción: Dana piensa que ese trabajo era muy malo. Y el tag al final de una frase, como «aren't they?», busca que el otro esté de acuerdo.`, [[`Everybody is nervous, aren't they?`, `Todos se ponen nerviosos, ¿verdad?`, `aren't they`], [`That sounds terrible.`, `Qué mal suena eso.`, `sounds terrible`]], [`«Sounds terrible» muestra que Dana…`, `siente simpatía`, `se ríe de Leo / está enojada`, `Es una reacción de simpatía.`])
		],
		vocab: `a coworker = compañero de trabajo
a boss = jefe
a shift = turno
a desk = escritorio
a form = formulario
payroll = nómina
a salary = sueldo
a password = contraseña
a food truck = camión de comida
a meeting = reunión
a laptop = computadora portátil
to quit = dejar un trabajo`,
		remember: [`at + hora, on + día; every other = uno sí, uno no.`, `plenty of = de sobra; hardly any = casi nada.`],
		exam: EXAM_LISTEN,
		speakers: { Dana: 'female', Leo: 'male' },
		passageTitle: 'First day at a new job',
		text: `Dana: Hi, you must be Leo. I'm Dana. Welcome to the team!
Leo: Thanks, Dana. It's my first day, and I'm a little nervous.
Dana: Everybody is nervous on the first day, aren't they? Don't worry. Let me show you around. This is the kitchen. There's plenty of coffee, but there's hardly any milk on Fridays, so bring your own.
Leo: Good to know.
Dana: And this is your desk, next to mine. I'm your coworker, so ask me anything.
Leo: Great. When do we start?
Dana: At eight, and we finish at four. On Thursdays there's a late shift until six, but you only do it twice a month.
Leo: That's fine. At my last job I worked sixty hours a week. I quit in March. It was too tiring.
Dana: That sounds terrible. You haven't met your boss yet, have you?
Leo: Only at the interview. Ms. Chen, right?
Dana: Right. She's in a meeting until ten. Meanwhile, you have to fill out these forms for payroll. Don't forget your phone number.
Leo: Sure. Is the salary paid every two weeks?
Dana: Every other Friday. And here's your laptop. The password is on the note. Please change it today.
Leo: OK. Where do people eat lunch?
Dana: There's a food truck outside on Tuesdays. The rest of the week most of us bring lunch to the kitchen.
Leo: Thanks, Dana. This is much easier than I thought.
Dana: You'll be fine. In a week you'll feel like you've been here for years.`,
		tr: `Dana: Hola, tú debes de ser Leo. Soy Dana. ¡Bienvenido al equipo!
Leo: Gracias, Dana. Es mi primer día y estoy un poco nervioso.
Dana: Todo el mundo está nervioso el primer día, ¿verdad? No te preocupes. Te enseño todo esto. Esta es la cocina. Hay café de sobra, pero los viernes casi no hay leche, así que trae la tuya.
Leo: Bueno saberlo.
Dana: Y este es tu escritorio, al lado del mío. Soy tu compañera de trabajo, así que pregúntame lo que quieras.
Leo: Genial. ¿A qué hora empezamos?
Dana: A las ocho, y terminamos a las cuatro. Los jueves hay un turno tardío hasta las seis, pero solo lo haces dos veces al mes.
Leo: Está bien. En mi último trabajo trabajaba sesenta horas a la semana. Renuncié en marzo. Era demasiado agotador.
Dana: Qué mal suena eso. Todavía no conoces a tu jefa, ¿verdad?
Leo: Solo en la entrevista. La señora Chen, ¿no?
Dana: Exacto. Está en una reunión hasta las diez. Mientras tanto, tienes que rellenar estos formularios para la nómina. No olvides tu número de teléfono.
Leo: Claro. ¿El sueldo se paga cada dos semanas?
Dana: Un viernes sí y otro no. Y aquí tienes tu computadora portátil. La contraseña está en la nota. Cámbiala hoy, por favor.
Leo: De acuerdo. ¿Dónde come la gente?
Dana: Los martes hay un camión de comida afuera. El resto de la semana, la mayoría traemos el almuerzo a la cocina.
Leo: Gracias, Dana. Esto es mucho más fácil de lo que pensaba.
Dana: Estarás bien. En una semana sentirás que llevas aquí años.`,
		q: `Who is the new person? | Dana | *Leo | Ms. Chen || «You must be Leo… It's my first day.» || ¿Quién es la persona nueva?
How does Leo feel at the start? | bored | angry | *a little nervous || «It's my first day, and I'm a little nervous.» || ¿Cómo se siente Leo al principio?
What is there hardly any of on Fridays? | coffee | *milk | sugar || «There's plenty of coffee, but there's hardly any milk on Fridays.» || ¿De qué casi no hay los viernes?
Where is Leo's desk? | in the kitchen | in the boss's office | *next to Dana's || «This is your desk, next to mine.» || ¿Dónde está el escritorio de Leo?
When does the work day end? | at six | at eight | *at four || «At eight, and we finish at four.» || ¿Cuándo termina la jornada?
When is the late shift? | every day | *on Thursdays | on weekends || «On Thursdays there's a late shift until six.» || ¿Cuándo es el turno tardío?
How often does Leo do the late shift? | every week | never | *twice a month || «…but you only do it twice a month.» || ¿Cada cuánto hace Leo el turno tardío?
Why did Leo quit his last job? | The salary was low. | *He worked too many hours. | His boss was unkind. || «I worked sixty hours a week. I quit in March. It was too tiring.» || ¿Por qué dejó Leo su último trabajo?
What does Dana mean by «That sounds terrible»? | She is angry at Leo. | *She feels sorry for Leo. | She thinks Leo is lazy. || Reacciona con simpatía al horario de sesenta horas. || ¿Qué quiere decir Dana con «That sounds terrible»?
Has Leo met his boss before? | *Yes, at the interview. | No, never. | Yes, last week at the office. || «Only at the interview.» || ¿Ha conocido Leo antes a su jefa?
Why can't Leo meet Ms. Chen now? | She is on vacation. | *She is in a meeting until ten. | She quit. || «She's in a meeting until ten.» || ¿Por qué no puede Leo ver ahora a la señora Chen?
What does Dana say Leo has to do while Ms. Chen is in her meeting? | *fill out forms for payroll | call his old boss | eat lunch || «She's in a meeting until ten. Meanwhile, you have to fill out these forms for payroll.» || ¿Qué dice Dana que Leo tiene que hacer mientras la señora Chen está en su reunión?
How often is the salary paid? | every day | *every other Friday | once a year || «Every other Friday.» || ¿Cada cuánto se paga el sueldo?
What must Leo do with the password? | *change it today | give it to Dana | write it on his desk || «The password is on the note. Please change it today.» || ¿Qué debe hacer Leo con la contraseña?
What does Leo mean by «This is much easier than I thought»? | The work is boring. | *The day is going better than he expected. | He wants to leave. || Esperaba un primer día más difícil. || ¿Qué quiere decir Leo con «This is much easier than I thought»?`
	}),
	hunt('en_b1_1_hunt_office', 'La oficina', 'quest_b1_1_suchbild_buero', spots(`a window blind = persiana @ venetian blind
an air conditioner = aire acondicionado
a wall clock = reloj de pared
a shelf = estante
a whiteboard = pizarra blanca
a bulletin board = tablón de anuncios @ pin board
a water cooler = dispensador de agua
a potted plant = planta en maceta
a filing cabinet = archivador
an office chair = silla de oficina
a desk = escritorio
a low cabinet = mueble bajo @ sideboard
a pile of books = pila de libros
a couch = sofá @ sofa
a wastebasket = papelera @ waste paper basket
a desk lamp = lámpara de escritorio
a monitor = monitor
a keyboard = teclado
a mouse = ratón
a telephone = teléfono
a microphone = micrófono
a cell phone = celular @ mobile phone
a headset = audífonos con micrófono
a calculator = calculadora
a ruler = regla
some scissors = tijeras
a tape dispenser = dispensador de cinta
a notebook = cuaderno
a coffee machine = cafetera
a coffee pot = jarra de café
a printer = impresora
a briefcase = maletín`), {
		covers: ['enb11.vocabulary', 'enb11.work'],
		hook: `Una oficina con más de treinta cosas: del monitor al dispensador de agua. Tócalas todas y aprende cómo las llama un estadounidense.`,
		intro: `Un juego de buscar en una oficina moderna: escritorios, pantallas, archivadores y una zona de café. La tarjeta dice «Find a printer.» y tú tocas la impresora en el dibujo. En la siguiente ronda se esconde el artículo y eliges a, an o some. Algunas palabras son distintas en inglés americano y británico: aquí se dice cell phone, couch y wastebasket. Después puedes practicar frases de trabajo: Could you print this? Where's the stapler? Tocar la pared vacía no cuesta nada.`,
		tips: [
			rule(`a, an o some`, `Se elige por el sonido: an office chair, an air conditioner (vocal); a desk, a printer (consonante). Para las cosas que van siempre en plural, some: some scissors. Una pila se dice a pile of books: el nombre que cuenta es pile.`, [[`an air conditioner, a printer`, `un aire acondicionado, una impresora`, `an air conditioner,a printer`], [`some scissors`, `unas tijeras`, `some scissors`]], [`____ office chair`, `an`, `a / some`, `Office empieza con sonido de vocal: an office chair.`]),
			rule(`Dos nombres juntos y palabras americanas`, `En inglés un nombre describe a otro: a desk lamp, a coffee machine, a water cooler, a filing cabinet. El primero va en singular: two coffee machines. Palabras americanas: cell phone (británico: mobile phone), couch (también sofa), wastebasket (británico: waste paper basket), bulletin board (británico: pin board).`, [[`a desk lamp, a coffee machine`, `una lámpara de escritorio, una cafetera`, `desk lamp,coffee machine`], [`a cell phone`, `un celular`, `cell phone`]], [`El nombre que describe va en singular: two ____ machines.`, `coffee`, `coffees / cup of coffees`, `Solo el último nombre lleva plural: two coffee machines.`]),
			rule(`Pedir algo en la oficina`, `Con Could you…? o Can I borrow…? pides algo con cortesía: Could you print this for me? Can I borrow your ruler? Where is the printer? Where are the scissors? (plural: are).`, [[`Could you print this for me?`, `¿Podrías imprimirme esto?`, `Could you print`], [`Where are the scissors?`, `¿Dónde están las tijeras?`, `Where are`]], [`Pedir prestado: Can I ____ your calculator?`, `borrow`, `lend / loan`, `Borrow = tomar prestado; lend = prestar.`])
		],
		remember: [`a + consonante, an + vocal; some para tijeras y plurales.`, `Americano: cell phone, couch, wastebasket, bulletin board.`]
	}),

	hunt('en_b1_1_hunt_doctor', 'La consulta del médico', 'quest_b1_1_suchbild_arztpraxis', spots(`a window = ventana
a radiator = radiador
a folding screen = biombo @ folding screen
a wheelchair = silla de ruedas
a crutch = muleta
a medicine cabinet = armario de medicinas
an exam light = lámpara de exploración @ examination lamp
a sink = lavabo @ washbasin
a soap dispenser = dispensador de jabón
a towel = toalla
a white coat = bata blanca @ doctor's coat
a stethoscope = estetoscopio
a blood pressure monitor = tensiómetro
a clipboard = portapapeles con pinza
an IV pole = soporte de suero @ drip stand
a side table = mesita auxiliar
an exam table = camilla de exploración @ examination couch
a pillow = almohada
a hot water bottle = bolsa de agua caliente @ hot-water bottle
some disinfectant = desinfectante
a syringe = jeringa
a pill bottle = frasco de pastillas
a box of tissues = caja de pañuelos @ tissue box
a gauze bandage = venda de gasa
a refrigerator = refrigerador @ fridge
a microscope = microscopio
a reflex hammer = martillo de reflejos
a doctor's bag = maletín del médico
a trash can = bote de basura @ bin
a step stool = taburete de un escalón
a rolling stool = banquillo con ruedas @ stool on wheels
a scale = báscula @ scales`), {
		covers: ['enb11.vocabulary'],
		hook: `Una consulta médica con más de treinta cosas: del estetoscopio a la báscula. Tócalas todas y aprende cómo se dicen en Estados Unidos.`,
		intro: `Un juego de buscar en la consulta de un médico: la camilla, el biombo, instrumentos y medicinas. La tarjeta dice «Find a stethoscope.» y tú tocas el estetoscopio en el dibujo. Más adelante se esconde el artículo y eliges a, an o some. Algunas palabras son distintas en inglés americano y británico: exam table, trash can, white coat. Además aprenderás frases útiles para una cita: I have an appointment, I'd like to see a doctor, I have a pain in my back. Tocar la pared vacía no cuesta nada.`,
		tips: [
			rule(`a, an o some`, `Por el sonido: an exam light, an IV pole (vocal; IV empieza con «ai»); a syringe, a scale (consonante). Para lo que no se cuenta, some: some disinfectant. Una caja de pañuelos, a box of tissues.`, [[`an exam light, a syringe`, `una lámpara de exploración, una jeringa`, `an exam light,a syringe`], [`some disinfectant`, `desinfectante`, `some disinfectant`]], [`____ IV pole`, `an`, `a / some`, `IV se dice «ai-vi»: empieza con sonido de vocal.`]),
			rule(`Palabras americanas de la consulta`, `Americano: exam table (británico: examination couch), trash can (británico: bin), refrigerator, white coat. Dos nombres juntos: el primero en singular: a blood pressure monitor, a hot water bottle, a pill bottle.`, [[`an exam table`, `una camilla de exploración`, `exam table`], [`a pill bottle`, `un frasco de pastillas`, `pill bottle`]], [`Tiras los pañuelos usados en un…`, `trash can`, `towel / pillow`, `Trash can = bote de basura.`]),
			rule(`En la cita`, `Frases útiles: I have an appointment at ten (una cita con el médico es appointment, no «date»). I'd like to see a doctor. I have a pain in my back. Es un falso amigo frecuente: date es una cita romántica o una fecha.`, [[`I have an appointment at ten.`, `Tengo una cita a las diez.`, `an appointment`], [`I'd like to see a doctor.`, `Quisiera ver a un médico.`, `see a doctor`]], [`Una cita con el médico: I have an ____.`, `appointment`, `date / meeting`, `Appointment es la cita con un profesional.`])
		],
		remember: [`a + consonante, an + vocal (an IV pole); some disinfectant.`, `Cita médica = appointment; americano: exam table, trash can.`]
	}),
	fill('en_b1_1_collocations', 'Take a break, have fun, catch a cold, keep in touch', {
		match: `take a break = hacer una pausa
take a nap = echar una siesta
have fun = divertirse
catch a cold = resfriarse
keep a secret = guardar un secreto
pay attention = prestar atención
make a mistake = cometer un error
make a decision = tomar una decisión
do the dishes = lavar los platos`,
		covers: ['enb11.collocations'],
		hook: `En español «haces» una pausa, «sacas» una foto y «te da» un resfriado. En inglés cada verbo tiene sus compañeros de siempre: take a break, take a photo, catch a cold.`,
		intro: `Una colocación (collocation) es una pareja de palabras que van juntas porque sí. No se puede traducir verbo por verbo: en español «hacemos» una pausa, en inglés take a break; «pasamos» un buen rato y en inglés have a good time; «mantenemos» el contacto y en inglés keep in touch. Si usas otro verbo, el significado se entiende, pero suena raro. La regla no existe: se aprenden en pareja. Aquí van las más útiles de take, have, catch, keep y pay, y repasamos make y do, que ya conoces.`,
		recall: [`Ya sabes make y do: make a mistake, make a plan, do homework, do the dishes.`, `Hoy: take, have, catch, keep y pay con sus palabras fijas.`],
		tips: [
			rule(`Take: pausas, fotos y tiempo`, `Take a break (una pausa), take a photo, take a shower, take a nap (una siesta), take a deep breath, take a look. También con el transporte, take the bus, take a taxi. Piensa que take da la idea de «tomar algo para uno».`, [[`Let's take a break.`, `Hagamos una pausa.`, `take a break`], [`Can I take a photo of you?`, `¿Puedo sacarte una foto?`, `take a photo`]], [`Una foto: Can I ____ a photo of you?`, `take`, `make / do`, `Una foto se toma: take a photo.`], { trap: `El español dice «hacer una pausa» o «hacer una siesta». En inglés no se usa make ni do: take a break, take a nap, take a photo.`, visual: pairs(`español`, `inglés`, [[`hacer una pausa`, `take a break`], [`sacar una foto`, `take a photo`], [`darse una ducha`, `take a shower`], [`echarse una siesta`, `take a nap`]], `Cuatro cosas que en inglés se dicen con take.`) }),
			rule(`Have: pasarlo bien y comer`, `Have fun, have a good time, have lunch / dinner, have a look, have a drink, have a conversation. Have es el verbo de las experiencias y de las comidas. Have a look = take a look: las dos se aceptan.`, [[`We had a lot of fun at the beach.`, `Nos divertimos mucho en la playa.`, `had a lot of fun`], [`Let's have lunch tomorrow.`, `Almorcemos mañana.`, `have lunch`]], [`Pasarlo bien: Did you ____ a good time?`, `have`, `take / make`, `Se dice have a good time.`]),
			rule(`Catch, keep y pay`, `Catch a bus / a train, catch a cold, catch a ball. Keep in touch, keep a secret, keep a promise. Pay attention, pay a bill, pay a visit. Una colocación con catch suele ser algo que «atrapas» (aunque sea un resfriado); con keep, algo que mantienes.`, [[`Run, or you'll miss the bus. Catch it!`, `Corre, o perderás el autobús. ¡Alcánzalo!`, `Catch it`], [`Let's keep in touch.`, `Mantengámonos en contacto.`, `keep in touch`]], [`Mantener un secreto: ____ a secret.`, `keep`, `take / pay`, `Un secreto se guarda: keep a secret.`], { visual: { kind: `bracket`, columns: [`verbo`, `compañero fijo`], hot: [0], caption: `Un verbo, sus palabras de siempre.`, rows: [{ cells: [`catch`, `a bus, a cold, a ball`], en: `alcanzar, contagiarse, atrapar` }, { cells: [`keep`, `in touch, a secret, a promise`], en: `mantener, guardar, cumplir` }, { cells: [`pay`, `attention, a bill, a visit`], en: `prestar, pagar, hacer una visita` }] } }),
			rule(`Make y do, repaso`, `Make = crear o producir: make a mistake, make a decision, make a phone call, make a plan. Do = hacer una actividad o una tarea: do homework, do the dishes, do someone a favor. Un error se hace con make, y un favor, con do.`, [[`Everybody makes mistakes.`, `Todo el mundo se equivoca.`, `makes mistakes`], [`Can you do me a favor?`, `¿Me haces un favor?`, `do me a favor`]], [`Tomar una decisión: ____ a decision.`, `make`, `do / take`, `Una decisión se hace: make a decision.`])
		],
		remember: [`take a break / a photo / a shower; have fun / lunch / a good time.`, `catch a bus / a cold; keep in touch / a secret; pay attention; make a mistake; do a favor.`],
		vocab: `a break = pausa
a nap = siesta
a deep breath = respiración profunda
a secret = secreto
a promise = promesa
a favor = favor
a mistake = error
a decision = decisión
a cold = resfriado
attention = atención
the dishes = los platos
a bill = factura, cuenta`,
		table: { columns: [`verbo`, `colocaciones`], rows: [[`take`, `a break, a photo, a shower, a nap`], [`have`, `fun, a look, lunch, a good time`], [`catch`, `a bus, a cold, a ball`], [`keep`, `in touch, a secret, a promise`], [`pay`, `attention, a bill`], [`make / do`, `a mistake, a decision / a favor, the dishes`]] },
		context: [`We took a break and had lunch at a café. Then I caught the 3:15 bus. We promised to keep in touch. I made a mistake on the bill, so I paid attention to the numbers the second time.`, `Hicimos una pausa y almorzamos en un café. Luego tomé el autobús de las 3:15. Prometimos mantener el contacto. Me equivoqué en la cuenta, así que la segunda vez presté atención a los números.`],
		mistakes: [[`Can I make a photo of you?`, `Can I take a photo of you?`, `La foto se toma: take a photo.`], [`Let's make a break.`, `Let's take a break.`, `La pausa también es take: take a break.`]],
		s: `We've been studying for two hours. We should ____ a break. | take | make, do, catch | Llevamos dos horas estudiando. Deberíamos hacer una pausa. | Una pausa se toma: take a break.
Smile! I'm going to ____ a photo of the whole family. | take | make, do, keep | ¡Sonrían! Voy a sacar una foto a toda la familia. | Una foto se toma: take a photo.
The kids ____ so much fun at the zoo yesterday. | had | took, made, did | Los niños se divirtieron muchísimo ayer en el zoológico. | Pasarlo bien: have fun (pasado: had).
Can I ____ a look at your new phone? | have / take | make, do, catch | ¿Puedo echar un vistazo a tu teléfono nuevo? | Echar un vistazo: have a look o take a look.
If you run, you can ____ the 8:15 bus. | catch | have, do, keep | Si corres, puedes alcanzar el autobús de las 8:15. | Alcanzar un autobús: catch a bus.
Dress warmly, or you'll ____ a cold. | catch / get | take, make, do | Abrígate bien o te resfriarás. | Resfriarse: catch a cold.
She lives far away, but she and I still ____ in touch every week. | keep / stay | have, make, take | Ella vive lejos, pero seguimos en contacto cada semana. | Mantener el contacto: keep in touch.
Don't tell Dad about the party. We have to ____ it a secret. | keep | take, make, hold | No le digas nada a papá de la fiesta. Tenemos que guardarlo en secreto. | Guardar un secreto: keep a secret.
Please ____ attention. This is important. | pay | make, do, take | Por favor, presten atención. Esto es importante. | Prestar atención: pay attention.
Slow down, or you'll ____ a lot of mistakes. | make | do, take, have | Ve más despacio o cometerás muchos errores. | Equivocarse: make a mistake.
I'm sorry. I ____ a mistake in your order. | made | did, took, had | Lo siento. Me equivoqué en su pedido. | Cometer un error en pasado: made a mistake.
I'd like to ____ a shower before dinner. | take / have | make, do, catch | Quisiera darme una ducha antes de la cena. | Ducharse: take a shower (have a shower en inglés británico).
I hope you ____ a good time at the wedding! | have | take, make, catch | ¡Espero que lo pases bien en la boda! | Pasarlo bien: have a good time.
She ____ a deep breath and opened the door. | took | made, had, caught | Respiró hondo y abrió la puerta. | Respirar hondo: take a deep breath.
I'm so tired. I need to ____ a nap. | take / have | make, catch, keep | Estoy muy cansado. Necesito echarme una siesta. | Echarse una siesta: take a nap.
He ____ his promise and came back in an hour. | kept | made, took, had | Cumplió su promesa y volvió en una hora. | Cumplir una promesa: keep a promise.
Could you ____ me a favor? I need a ride to the airport. | do | make, take, have | ¿Me harías un favor? Necesito que me lleven al aeropuerto. | Hacer un favor: do someone a favor.
I always ____ the dishes after dinner. | do / wash | make, take, have | Siempre lavo los platos después de la cena. | Lavar los platos: do the dishes (o wash the dishes).
It's a big job offer. It's hard to ____ a decision. | make | do, have, catch | Es una oferta de trabajo importante. Es difícil tomar una decisión. | Tomar una decisión: make a decision.
Why don't we ____ lunch on Friday? I know a nice place. | have / eat | take, catch, keep | ¿Por qué no almorzamos el viernes? Conozco un lugar agradable. | Almorzar: have lunch.`
	}),
	fill('en_b1_1_so_such', 'So y such: so tired, such a long day', {
		covers: ['enb11.so-such'],
		hook: `«Tan cansado que no puedo pensar» y «un día tan largo que…» llevan la misma palabra en español: tan. En inglés una es so y la otra, such.`,
		intro: `En español «tan» sirve para todo: tan cansado, un día tan largo. En inglés hay dos palabras y la diferencia es lo que sigue. So va delante de un adjetivo o un adverbio solos: so tired, so fast. Such va delante de un nombre (con o sin adjetivo): such a long day, such nice people, such a surprise. Con nombres, also so many (contables) y so much (incontables). Después puede venir una consecuencia con that: It was so hot that we stayed inside. It was such a hot day that we stayed inside. El error típico es decir «such tired» o «so a long day».`,
		tips: [
			rule(`So + adjetivo o adverbio`, `So va delante de un adjetivo o un adverbio solo, sin nombre: so tired, so nice, so fast, so well. Para la consecuencia usa that: I'm so tired that I can't think. En el habla, that casi no se pronuncia.`, [[`I'm so tired that I can't think.`, `Estoy tan cansado que no puedo pensar.`, `so tired`], [`He talks so fast that I can't understand him.`, `Habla tan rápido que no lo entiendo.`, `so fast`]], [`Un adjetivo solo: The movie was ____ long.`, `so`, `such / very`, `Delante de un adjetivo sin nombre va so.`], { trap: `En español «tan» sirve para todo. En inglés, con un adjetivo solo va so; con un nombre, such. «Such tired» no existe.`, visual: pairs(`lo que sigue`, `se dice`, [[`adjetivo solo`, `so tired`], [`adverbio solo`, `so fast`], [`nombre con adjetivo`, `such a long day`], [`nombre en plural`, `such nice people`]], `Mira qué viene después de la palabra.`) }),
			rule(`Such + nombre`, `Such va delante de un nombre, con adjetivo o sin él. Con un nombre contable en singular lleva a / an: such a good cook, such an interesting book. Con un nombre en plural o incontable, no lleva artículo: such nice shoes, such nice weather.`, [[`She is such a good cook!`, `¡Es una cocinera tan buena!`, `such a good cook`], [`It's such nice weather today.`, `Hace un tiempo tan agradable hoy.`, `such nice weather`]], [`Un libro tan interesante: It was ____ an interesting book.`, `such`, `so / very`, `Con un nombre (book) va such a / such an.`]),
			rule(`So many y so much`, `Con un nombre sin adjetivo delante usas so many (contables en plural) y so much (incontables): so many people, so much traffic. No se dice «such many people». Para el resultado, that: There were so many people that we couldn't see.`, [[`There were so many people that we couldn't see the stage.`, `Había tanta gente que no veíamos el escenario.`, `so many people`], [`There was so much traffic that we missed the plane.`, `Había tanto tráfico que perdimos el avión.`, `so much traffic`]], [`Tanto tráfico: There was ____ much traffic.`, `so`, `such / very`, `Con much y many va so: so much, so many.`], { visual: { kind: `bracket`, columns: [`so / such`, `lo que sigue`, `la consecuencia`], hot: [0], caption: `Tres piezas en orden.`, rows: [{ cells: [`so`, `tired`, `that I can't think`], en: `tan cansado que no puedo pensar` }, { cells: [`such a`, `long day`, `that I fell asleep`], en: `un día tan largo que me dormí` }, { cells: [`so much`, `traffic`, `that we missed the plane`], en: `tanto tráfico que perdimos el avión` }] } }),
			rule(`So y such sin consecuencia`, `También se usan para enfatizar sin una consecuencia: It's so beautiful here! She's such a kind person! En ese caso suenan más fuertes que very. La parte con that (la consecuencia) es opcional: puedes decir solo It's so beautiful here!`, [[`It's so beautiful here!`, `¡Es tan bonito aquí!`, `so beautiful`], [`We had such a good time!`, `¡Lo pasamos tan bien!`, `such a good time`]], [`¿Cuál es correcta?`, `We had such a good time!`, `We had so a good time! / We had such good time!`, `Con un nombre en singular: such a + adjetivo + nombre.`])
		],
		remember: [`so + adjetivo / adverbio; such (a) + nombre; so many / so much.`, `Consecuencia: … that. «Such tired» no existe.`],
		vocab: `a cook = cocinero
a recipe = receta
traffic = tráfico
a stage = escenario
a surprise = sorpresa
fast = rápido
nervous = nervioso
crowded = lleno de gente
weather = tiempo (clima)
homework = tarea
to shake = temblar
a way = camino; manera`,
		table: { columns: [`palabra`, `delante de…`, `ejemplo`], rows: [[`so`, `adjetivo / adverbio`, `so tired, so fast`], [`such a / an`, `nombre singular`, `such a long day`], [`such`, `nombre plural / incontable`, `such nice people`], [`so many`, `contable plural`, `so many books`], [`so much`, `incontable`, `so much traffic`]] },
		context: [`It was such a long day, and I was so tired that I fell asleep on the bus. There was so much traffic, and there were so many people!`, `Fue un día tan largo y yo estaba tan cansado que me dormí en el autobús. ¡Había tanto tráfico y tanta gente!`],
		mistakes: [[`She is such tired.`, `She is so tired.`, `Con un adjetivo solo va so, no such.`], [`It was so a long day.`, `It was such a long day.`, `Con un nombre (day) va such a.`]],
		s: `The coffee was ____ hot that I couldn't drink it. | so | such, very, too | El café estaba tan caliente que no pude beberlo. | Un adjetivo solo (hot): so + that.
It was ____ day that we stayed inside. | such a hot | - | Fue un día tan caluroso que nos quedamos dentro. | Con un nombre (day): such a + adjetivo. | tiles: such, a, hot, so
He is ____ a talented singer that people travel to hear him. | such | so, very, too | Es un cantante tan talentoso que la gente viaja para oírlo. | Con un nombre (cook): such a.
I'm ____ nervous that my hands are shaking. | so | such, very, too | Estoy tan nervioso que me tiemblan las manos. | Un adjetivo solo (nervous): so.
They have ____ many books that they need a bigger shelf. | so | such, very, too | Tienen tantos libros que necesitan un estante más grande. | Con many va so: so many.
There was ____ much snow that the schools closed. | so | such, very, too | Hubo tanta nieve que cerraron las escuelas. | Con much va so: so much.
The view from the mountain is ____ beautiful! I never want to leave. | so | such, much, many | ¡La vista desde la montaña es tan bonita! No quiero irme nunca. | Un adjetivo solo (beautiful): so.
Thanks for dinner! We had ____ a great evening. | such | so, very, too | ¡Gracias por la cena! Pasamos una velada tan buena. | Con un nombre (time): such a.
She walks ____ fast that I can't keep up with her. | so | such, very, too | Camina tan rápido que no puedo seguirle el paso. | Un adverbio solo (fast): so.
It's ____ nice weather that we're going to the beach. | such | so, very, too | Hace un tiempo tan bueno que vamos a la playa. | Un nombre incontable (weather): such, sin a.
I've never seen ____ a big dog! | such | so, very, too | ¡Nunca había visto un perro tan grande! | Con un nombre (dog): such a.
These are ____ nice shoes that I'm going to buy them. | such | so, very, too | Estos zapatos son tan bonitos que voy a comprarlos. | Un nombre plural (shoes): such, sin a.
There were ____ in the pool that we couldn't swim. | so many people | - | Había tanta gente en la alberca que no pudimos nadar. | Con un nombre plural sin adjetivo: so many + nombre. | tiles: so, many, people, such, much
It was ____ story that everybody laughed. | such a funny | - | Fue una historia tan graciosa que todos se rieron. | Con un nombre (story): such a + adjetivo. | tiles: such, a, funny, so
I've never met ____ kind people. | such | so, many, too | Nunca he conocido gente tan amable. | Un nombre plural (people): such.
I have ____ that I can't go out tonight. | so much homework | - | Tengo tanta tarea que no puedo salir esta noche. | Con un nombre incontable sin adjetivo: so much + nombre. | tiles: so, much, homework, many, such
I didn't know it was ____ a long way. | such | so, very, too | No sabía que había un camino tan largo. | Con un nombre (way): such a.
I was ____ surprised that I couldn't speak. | so | such, very, too | Me sorprendí tanto que no pude hablar. | Un adjetivo solo (surprised): so.
It was ____ a crowded subway that we couldn't sit down. | such | so, very, too | Era un metro tan lleno de gente que no pudimos sentarnos. | Con un nombre (subway): such a.
It was ____ a boring book that I stopped reading it. | such | so, very, too | Era un libro tan aburrido que dejé de leerlo. | Con un nombre (book): such a.`
	}),
	read('en_b1_1_read_library', 'The library that lends things', {
		covers: ['enb11.so-such', 'enb11.quantifiers', 'enb11.comparison'],
		hook: `En muchas ciudades de Estados Unidos, la biblioteca no presta solo libros. Puedes llevarte a casa un taladro, una máquina de coser o un telescopio, y devolverlos después.`,
		intro: `Necesitas una escalera una tarde, o un molde para una tarta de cumpleaños. ¿Hay que comprarlo? En un número creciente de bibliotecas públicas de Estados Unidos, no: se piden prestados con el carné, igual que un libro. Se las llama libraries of things, «bibliotecas de cosas». El texto explica cómo funcionan y por qué gustan. Léelo una vez para entender la idea y otra para contestar; practica so, such y los cuantificadores del nivel, y busca las razones que da el autor.`,
		tips: [
			rule(`So y such en un texto`, `Los textos usan so y such para enfatizar: such a simple idea, so many things, so useful. Con un nombre va such (a); con un adjetivo solo, so; con muchos / mucho, so many / so much. Te ayuda a ver qué opina el autor.`, [[`It's such a simple idea.`, `Es una idea tan sencilla.`, `such a simple idea`], [`There are so many things to borrow.`, `Hay tantas cosas que se pueden pedir prestadas.`, `so many things`]], [`«Such a good idea» significa que el autor…`, `piensa que la idea es muy buena`, `no está seguro / piensa que es mala`, `Such a + adjetivo enfatiza: es una idea muy buena.`]),
			rule(`Buscar las razones`, `Cuando el texto dice «First… Second… Third…», cada palabra anuncia una razón. Subraya mentalmente las tres y fíjate en los verbos: saves money, saves space, helps the planet. Las preguntas suelen preguntar por una de ellas.`, [[`First, it saves money.`, `Primero, ahorra dinero.`, `First`], [`Third, it is good for the planet.`, `Tercero, es bueno para el planeta.`, `Third`]], [`«First, … Second, … Third, …» sirven para…`, `enumerar razones en orden`, `comparar dos cosas / dar un ejemplo`, `First, second y third ordenan los argumentos.`], { visual: { kind: `moves`, caption: `Las tres razones del texto.`, moves: [{ label: `First`, de: [`it saves money`] }, { label: `Second`, de: [`it saves space`] }, { label: `Third`, de: [`it is good for the planet`] }] } }),
			rule(`Borrow y lend`, `Borrow = tomar prestado; lend = prestar. Tú borrow algo de la biblioteca, y la biblioteca lends cosas a ti. Se confunden mucho en español porque «prestar» sirve para los dos sentidos: I borrow a drill (me lo prestan), the library lends me a drill (me lo presta).`, [[`You can borrow a drill with your library card.`, `Puedes pedir prestado un taladro con tu carné.`, `borrow`], [`The library lends tools to its members.`, `La biblioteca presta herramientas a sus socios.`, `lends`]], [`La biblioteca me presta un libro: The library ____ me a book.`, `lends`, `borrows / takes`, `Quien da prestado: lend. Quien lo toma: borrow.`])
		],
		vocab: `a library card = carné de biblioteca
a drill = taladro
a saw = sierra
a cake pan = molde para pasteles
a sewing machine = máquina de coser
a telescope = telescopio
a fishing rod = caña de pescar
a safety lesson = lección de seguridad
to borrow = tomar prestado
to lend = prestar
a fee = tarifa
a neighbor = vecino`,
		remember: [`such a + nombre; so + adjetivo; so many / so much.`, `borrow = tomo prestado; lend = presto.`],
		exam: EXAM_READ,
		passageTitle: 'The library that lends things',
		text: `Imagine you need a ladder for one afternoon. Or a cake pan for one birthday. Or a sewing machine, just to fix one pair of pants. Do you have to buy it? In a growing number of American towns, you don't. You borrow it from the library.

It's called a "library of things," and it works like a book library. You show your library card, take the tool home, use it, and bring it back. Some libraries lend tools such as drills and saws. Others lend cake pans, sewing machines, musical instruments, board games or fishing rods. A few even lend telescopes, so you can look at the moon for a weekend.

Why do so many people like the idea? First, it saves money. Most people use a drill only a few times a year, so buying one is not very smart. Second, it saves space. You don't need a garage full of things you rarely use. Third, it is good for the planet, because fewer new things have to be made.

Of course, there are rules. You usually have to return things on time, and for some tools the library asks you to watch a short safety lesson first. If you break something, you may have to pay a small fee.

Many people say the best part is not the things but the neighbors. You come in for a saw, and you leave with advice from someone who knows how to build a bookshelf. It's such a simple idea, and it works.`,
		tr: `Imagina que necesitas una escalera para una tarde. O un molde para el pastel de un cumpleaños. O una máquina de coser, solo para arreglar un pantalón. ¿Tienes que comprarlo? En un número creciente de ciudades estadounidenses, no. Lo pides prestado a la biblioteca.

Se llama «biblioteca de cosas» y funciona como una biblioteca de libros. Enseñas tu carné, te llevas la herramienta a casa, la usas y la devuelves. Algunas bibliotecas prestan herramientas como taladros y sierras. Otras prestan moldes, máquinas de coser, instrumentos musicales, juegos de mesa o cañas de pescar. Unas pocas incluso prestan telescopios, para que puedas mirar la luna durante un fin de semana.

¿Por qué le gusta la idea a tanta gente? Primero, ahorra dinero. La mayoría de la gente usa un taladro solo unas pocas veces al año, así que comprar uno no es muy inteligente. Segundo, ahorra espacio. No necesitas un garaje lleno de cosas que casi no usas. Tercero, es bueno para el planeta, porque hay que fabricar menos cosas nuevas.

Por supuesto, hay normas. Normalmente tienes que devolver las cosas a tiempo y, para algunas herramientas, la biblioteca te pide ver antes una breve lección de seguridad. Si rompes algo, puede que tengas que pagar una pequeña tarifa.

Mucha gente dice que lo mejor no son las cosas, sino los vecinos. Vas por una sierra y te vas con el consejo de alguien que sabe construir una estantería. Es una idea tan sencilla, y funciona.`,
		q: `What does the writer say you could need for one afternoon? | a car | *a ladder | a computer || «Imagine you need a ladder for one afternoon.» || ¿Qué dice el autor que podrías necesitar para una tarde?
What is a «library of things»? | a store that sells tools | a museum of old objects | *a library that lends objects || «…it works like a book library.» || ¿Qué es una «biblioteca de cosas»?
What do you show to take something home? | *your library card | your passport | a fee || «You show your library card, take the tool home…» || ¿Qué enseñas para llevarte algo a casa?
Which of these do some libraries lend? | cars | *cake pans and sewing machines | houses || «Others lend cake pans, sewing machines, musical instruments…» || ¿Cuál de estas cosas prestan algunas bibliotecas?
Why would someone borrow a telescope? | *to look at the moon for a weekend | to sell it | to fix a sewing machine || «A few even lend telescopes, so you can look at the moon for a weekend.» || ¿Para qué pediría alguien un telescopio?
What is the first reason people like the idea? | It is fun. | It saves space. | *It saves money. || «First, it saves money.» || ¿Cuál es la primera razón por la que gusta la idea?
Why is buying a drill «not very smart»? | Drills are dangerous. | *Most people use it only a few times a year. | Drills break easily. || «Most people use a drill only a few times a year, so buying one is not very smart.» || ¿Por qué no es muy inteligente comprar un taladro?
What is the second reason? | *It saves space. | It is good for the planet. | It is free. || «Second, it saves space.» || ¿Cuál es la segunda razón?
Why is the idea good for the planet? | People walk to the library. | *Fewer new things have to be made. | Libraries plant trees. || «…because fewer new things have to be made.» || ¿Por qué es bueno para el planeta?
What do you usually have to do with things you borrow? | keep them | sell them | *return them on time || «You usually have to return things on time.» || ¿Qué tienes que hacer normalmente con lo que pides prestado?
What may the library ask you to do for some tools? | pay a lot of money | bring a friend | *watch a safety lesson || «…the library asks you to watch a short safety lesson first.» || ¿Qué puede pedirte la biblioteca para algunas herramientas?
What happens if you break something? | Nothing happens. | You can't borrow again. | *You may have to pay a small fee. || «If you break something, you may have to pay a small fee.» || ¿Qué pasa si rompes algo?
What do many people say is the best part? | the price | the new tools | *the neighbors you meet || «…the best part is not the things but the neighbors.» || ¿Qué dice mucha gente que es lo mejor?
What does «You leave with advice» show about the library? | *People help each other there. | It is very quiet. | It has no books. || Sales con el consejo de alguien: los vecinos se ayudan. || ¿Qué muestra «You leave with advice» sobre la biblioteca?
What does the writer think of the idea? | It is too difficult. | *It is simple and it works. | It is expensive. || «It's such a simple idea, and it works.» || ¿Qué piensa el autor de la idea?`
	}),
	listen('en_b1_1_listen_golf_balls', 'The man who collects golf balls', {
		covers: ['enb11.work', 'enb11.so-such', 'enb11.quantifiers', 'enb11.ed-ing'],
		hook: `Un trabajo que casi nadie conoce: bucear en los estanques de los campos de golf para recoger las pelotas que los jugadores pierden. Carl lo hace desde hace once años.`,
		intro: `Un programa de radio sobre trabajos curiosos. La presentadora, Nora, entrevista a Carl, un buzo que recoge pelotas de golf del fondo de los estanques. Escucha una vez para entender cómo es el trabajo y por qué le gusta a Carl. Escucha otra vez para captar los datos: cuántos años lleva, qué peligros hay y qué pasa con las pelotas. Oirás el present perfect continuous (I've been doing it for eleven years) y so (so many, so cloudy), plenty of. Algunas preguntas piden deducir lo que Carl quiere decir sin decirlo.`,
		tips: [
			rule(`For y since con el present perfect continuous`, `Para saber cuánto tiempo lleva alguien haciendo algo: «How long have you been doing this?» – «For eleven years» (un periodo) o «Since 2015» (un punto de partida). Escucha el número y la palabra que lo acompaña.`, [[`How long have you been doing that?`, `¿Cuánto tiempo llevas haciendo eso?`, `have you been doing`], [`I've been doing it for eleven years.`, `Llevo once años haciéndolo.`, `I've been doing,for eleven years`]], [`«For eleven years» responde a…`, `¿cuánto tiempo?`, `¿cuándo exactamente? / ¿dónde?`, `For + periodo dice la duración.`]),
			rule(`Peligro y cautela`, `Carl habla de riesgos con frases como: «In Florida there are alligators in many ponds» y «we never dive alone». Una regla de seguridad (never dive alone) suele indicar un peligro real. Escucha el verbo negativo: never, don't, can't.`, [[`We never dive alone.`, `Nunca buceamos solos.`, `never dive alone`], [`I can't see my own hand.`, `No veo ni mi propia mano.`, `can't see`]], [`«We never dive alone» sugiere que…`, `el trabajo tiene riesgos`, `el trabajo es aburrido / es muy fácil`, `Una norma de seguridad indica un peligro.`], { visual: pairs(`lo que dice Carl`, `lo que sugiere`, [[`we never dive alone`, `hay peligro`], [`I work by touch`, `no se ve nada`], [`golfers like used balls`, `son más baratas`], [`I'd be bored in a week`, `le encanta su trabajo`]], `Cuatro frases y lo que sugieren.`) }),
			rule(`Cuando dice más de lo que dice`, `«If I had a desk job, I'd be bored in a week» es un second conditional: Carl imagina un trabajo que no tiene. Sin decirlo, dice que le gusta su trabajo actual. Escucha lo que alguien prefiere o evita para saber qué opina.`, [[`If I had a desk job, I'd be bored in a week.`, `Si tuviera un trabajo de oficina, me aburriría en una semana.`, `If I had,I'd be bored`], [`No boss over my shoulder.`, `Ningún jefe mirando por encima del hombro.`, `No boss`]], [`Carl dice que se aburriría en una oficina. Entonces…`, `le gusta su trabajo`, `quiere dejarlo / odia el agua`, `Se aburriría en otro sitio: le gusta lo que hace.`])
		],
		vocab: `a golf course = campo de golf
a pond = estanque
a golf ball = pelota de golf
an alligator = caimán
mud = barro
cloudy = turbio
by touch = al tacto
a wedding ring = anillo de boda
sunglasses = lentes de sol
a host = presentador
a diver = buzo
used = usado`,
		remember: [`How long have you been …? – For eleven years / Since 2015.`, `Una norma de seguridad = un riesgo; un second conditional = lo que prefiere.`],
		exam: EXAM_LISTEN,
		speakers: { Nora: 'female', Carl: 'male' },
		passageTitle: 'The man who collects golf balls',
		text: `Nora: Welcome to "Odd Jobs." I'm Nora. My guest today has a job most people don't know exists. Carl, what do you do?
Carl: I collect golf balls. From the bottom of ponds on golf courses.
Nora: And how long have you been doing that?
Carl: I've been doing it for eleven years.
Nora: Why do golf courses need that?
Carl: Golfers hit so many balls into the water! Every pond has plenty of them.
Nora: Is it dangerous?
Carl: It can be. In Florida there are alligators in many ponds, so we check first, and we never dive alone. Also, the water is so cloudy that I can't see my own hand. I work by touch.
Nora: Wow. What happens to the balls?
Carl: We clean them, sort them by quality and sell them. Many golfers like used balls because they're much cheaper than new ones.
Nora: And what else do you find down there?
Carl: Plenty of small things: sunglasses, keys, even a phone. But once I found a wedding ring. The owner cried when I gave it back.
Nora: What a story! Is it a tiring job?
Carl: Very tiring, and it's cold in winter. But I'm outside, there's no boss over my shoulder, and every day is different.
Nora: Would you ever change jobs?
Carl: Never. If I had a desk job, I'd be bored in a week.`,
		tr: `Nora: Bienvenidos a «Odd Jobs». Soy Nora. Mi invitado de hoy tiene un trabajo que casi nadie sabe que existe. Carl, ¿a qué te dedicas?
Carl: Recojo pelotas de golf. Del fondo de los estanques de los campos de golf.
Nora: ¿Y cuánto tiempo llevas haciéndolo?
Carl: Llevo once años haciéndolo.
Nora: ¿Por qué necesitan eso los campos de golf?
Carl: ¡Los golfistas lanzan tantas pelotas al agua! Cada estanque tiene muchísimas.
Nora: ¿Es peligroso?
Carl: Puede serlo. En Florida hay caimanes en muchos estanques, así que lo revisamos primero y nunca buceamos solos. Además, el agua está tan turbia que no veo ni mi propia mano. Trabajo al tacto.
Nora: Vaya. ¿Qué pasa con las pelotas?
Carl: Las limpiamos, las clasificamos por calidad y las vendemos. A muchos golfistas les gustan las pelotas usadas porque son mucho más baratas que las nuevas.
Nora: ¿Y qué más encuentras allá abajo?
Carl: Muchas cosas pequeñas: lentes de sol, llaves, hasta un teléfono. Pero una vez encontré un anillo de boda. La dueña lloró cuando se lo devolví.
Nora: ¡Qué historia! ¿Es un trabajo agotador?
Carl: Muy agotador, y en invierno hace frío. Pero estoy al aire libre, no hay ningún jefe encima de mí y cada día es distinto.
Nora: ¿Cambiarías alguna vez de trabajo?
Carl: Nunca. Si tuviera un trabajo de oficina, me aburriría en una semana.`,
		q: `What does Carl collect? | *golf balls | fishing nets | old coins || «I collect golf balls.» || ¿Qué recoge Carl?
Where does he find them? | in the grass | in sand | *at the bottom of ponds || «From the bottom of ponds on golf courses.» || ¿Dónde las encuentra?
How long has Carl been doing this job? | for three years | *for eleven years | for eleven months || «I've been doing it for eleven years.» || ¿Cuánto tiempo lleva Carl en este trabajo?
Why are there so many balls in the ponds? | *Golfers hit many balls into the water. | The courses throw them in. | Children play there. || «Golfers hit so many balls into the water!» || ¿Por qué hay tantas pelotas en los estanques?
What danger does Carl mention in Florida? | snakes in the grass | *alligators in many ponds | sharks || «In Florida there are alligators in many ponds.» || ¿Qué peligro menciona Carl en Florida?
Why do the divers never dive alone? | They are afraid of the dark. | *Working alone could be dangerous. | The balls are heavy. || «…alligators… we never dive alone.» || ¿Por qué los buzos nunca bucean solos?
Why does Carl work by touch? | He has no light. | *The water is too cloudy to see. | He likes it. || «The water is so cloudy that I can't see my own hand.» || ¿Por qué trabaja Carl al tacto?
What do they do with the balls? | *They clean, sort and sell them. | They throw them away. | They keep them. || «We clean them, sort them by quality and sell them.» || ¿Qué hacen con las pelotas?
Why do many golfers like used balls? | They fly farther. | *They are much cheaper than new ones. | They are prettier. || «…they're much cheaper than new ones.» || ¿Por qué a muchos golfistas les gustan las pelotas usadas?
What does Carl usually find, besides balls? | *sunglasses, keys and a phone | gold coins | fish || «Plenty of small things: sunglasses, keys, even a phone.» || ¿Qué encuentra Carl normalmente, además de pelotas?
What was the most special thing he found? | a gold watch | *a wedding ring | a boat || «But once I found a wedding ring.» || ¿Qué fue lo más especial que encontró?
How did the owner of the ring react? | *She cried. | She was angry. | She said nothing. || «The owner cried when I gave it back.» || ¿Cómo reaccionó la dueña del anillo?
Which is NOT a bad point of the job? | It is tiring. | *The boss is always watching. | It is cold in winter. || Carl dice «there's no boss over my shoulder». || ¿Cuál NO es un punto malo del trabajo?
What does «no boss over my shoulder» mean? | Carl has no job. | *Nobody watches him all the time. | His boss is a diver. || Nadie lo vigila continuamente. || ¿Qué significa «no boss over my shoulder»?
What does Carl's last sentence show? | He wants to change jobs. | *He loves his job. | He is afraid of water. || «If I had a desk job, I'd be bored in a week.» || ¿Qué muestra la última frase de Carl?`
	}),
	read('en_b1_1_read_niagara', 'The summer Niagara Falls went quiet', {
		covers: ['enb11.so-such', 'enb11.comparison'],
		hook: `En 1969, los visitantes de las cataratas del Niágara vieron algo que nadie esperaba: una de las cataratas sin agua. Los ingenieros lo hicieron a propósito.`,
		intro: `Las cataratas del Niágara están en la frontera entre el estado de Nueva York, en Estados Unidos, y la provincia de Ontario, en Canadá. Este texto cuenta cómo, en el verano de 1969, unos ingenieros pararon el agua de una de ellas durante varios meses para estudiar la roca. Léelo una vez para seguir la historia y otra para contestar. Fíjate en las razones (por qué lo hicieron), en los tiempos del pasado (had piled up, decided, stopped) y en lo que el autor deja entre líneas.`,
		tips: [
			rule(`Por qué: la razón en el texto`, `Cuando el texto cuenta algo extraño, busca la razón que da el autor: «The engineers did it on purpose. The rock had cracks…». On purpose = a propósito. Las preguntas con why suelen apuntar a la frase siguiente.`, [[`The engineers did it on purpose.`, `Los ingenieros lo hicieron a propósito.`, `on purpose`], [`They wanted to study the rock.`, `Querían estudiar la roca.`, `wanted to study`]], [`«On purpose» significa…`, `a propósito, queriendo`, `por accidente / por casualidad`, `On purpose = a propósito; lo contrario es by accident.`]),
			rule(`Los tiempos del pasado`, `El texto cuenta una historia: usa el pasado simple para los hechos (they built a dam, the water stopped) y el past perfect para lo que ya había pasado antes (rocks had piled up for years). El past perfect es «lo anterior».`, [[`Big rocks had piled up at the bottom.`, `Grandes rocas se habían acumulado abajo.`, `had piled up`], [`They built a temporary dam.`, `Construyeron una presa temporal.`, `built`]], [`«Had piled up» ocurrió…`, `antes de la historia principal`, `después de la historia / mientras la contaban`, `Had + participio: algo anterior a los hechos principales.`], { visual: { kind: `moves`, caption: `El orden de los hechos.`, moves: [{ label: `Antes (past perfect)`, de: [`rocks had piled up`] }, { label: `1969 (pasado simple)`, de: [`they built a dam`] }, { label: `Cinco meses`, de: [`they studied the rock`] }, { label: `Noviembre`, de: [`the water came back`] }] } }),
			rule(`Temporary y temporal`, `Temporary significa temporal, que dura poco tiempo. Es un falso amigo parcial: en español «temporal» también es una tormenta fuerte; en inglés eso se dice storm. A temporary dam = una presa provisional.`, [[`a temporary dam`, `una presa provisional`, `temporary dam`], [`for about five months`, `durante unos cinco meses`, `five months`]], [`«Temporary» significa…`, `que dura poco`, `una tormenta / permanente`, `Temporary = temporal, provisional.`])
		],
		vocab: `a waterfall = cascada, catarata
a border = frontera
an engineer = ingeniero
a dam = presa
a crack = grieta
a rock = roca
the bottom = el fondo, la base
on purpose = a propósito
temporary = provisional
to pour = caer a chorros
bare = desnudo
a visitor = visitante`,
		remember: [`On purpose = queriendo; had + participio = lo anterior.`, `Temporary = provisional (no «temporal»).`],
		exam: EXAM_READ,
		passageTitle: 'The summer Niagara Falls went quiet',
		text: `Niagara Falls is one of the most famous places in North America. It lies on the border between New York State and Ontario, Canada, and millions of people visit it every year. But in the summer of 1969, visitors on the American side saw something very strange: the American Falls had no water.

The engineers did it on purpose. For years, big rocks had piled up at the bottom of the falls, and the rock above them had cracks. The U.S. Army Corps of Engineers wanted to study the rock and decide whether to remove the pile. To do that, they needed to see the wall without any water.

So they built a temporary dam across the river, upstream, with tens of thousands of tons of rock. The dam sent the whole river over the Horseshoe Falls, on the Canadian side, which is bigger anyway. In June the water on the American side slowed down and stopped. The wet, bare rock was an unusual sight, and many people came to take photos of it.

For about five months, workers walked on the dry rock and studied it. In the end, the engineers decided to leave the pile of rocks where it was. In November they removed the dam, and the water came back.

Today the American Falls pours again, so loud and so powerful that it is hard to imagine it silent. But for one summer, it was.`,
		tr: `Las cataratas del Niágara son uno de los lugares más famosos de América del Norte. Están en la frontera entre el estado de Nueva York y Ontario, en Canadá, y millones de personas las visitan cada año. Pero en el verano de 1969, los visitantes del lado estadounidense vieron algo muy extraño: las cataratas americanas no tenían agua.

Los ingenieros lo hicieron a propósito. Durante años, grandes rocas se habían acumulado en la base de la catarata, y la roca de arriba tenía grietas. El Cuerpo de Ingenieros del Ejército de Estados Unidos quería estudiar la roca y decidir si quitaba ese montón. Para hacerlo, necesitaban ver la pared sin agua.

Así que construyeron una presa provisional a lo ancho del río, aguas arriba, con decenas de miles de toneladas de roca. La presa envió todo el río por las cataratas de la Herradura, en el lado canadiense, que de todos modos son más grandes. En junio el agua del lado estadounidense fue más lenta y se detuvo. La roca mojada y desnuda era una imagen inusual, y mucha gente fue a hacerle fotos.

Durante unos cinco meses, los trabajadores caminaron sobre la roca seca y la estudiaron. Al final, los ingenieros decidieron dejar el montón de rocas donde estaba. En noviembre quitaron la presa y el agua volvió.

Hoy las cataratas americanas caen otra vez, tan fuertes y tan potentes que cuesta imaginarlas en silencio. Pero durante un verano, lo estuvieron.`,
		q: `Where is Niagara Falls? | *on the border between New York State and Ontario | in the middle of Texas | between Florida and Georgia || «It lies on the border between New York State and Ontario, Canada.» || ¿Dónde están las cataratas del Niágara?
In which year did the American Falls lose its water? | in 1869 | in 1999 | *in 1969 || «…in the summer of 1969, visitors… saw something very strange.» || ¿En qué año se quedaron sin agua las cataratas americanas?
Was it an accident? | Yes, a storm did it. | Yes, an earthquake did it. | *No, the engineers did it on purpose. || «The engineers did it on purpose.» || ¿Fue un accidente?
What was wrong with the rock above the pile? | *It had cracks. | It was too high. | It was too soft. || «…the rock above them had cracks.» || ¿Qué tenía la roca de arriba?
What did the engineers want to decide? | where to build a bridge | *whether to remove the pile of rocks | how to make more noise || «…decide whether to remove the pile.» || ¿Qué querían decidir los ingenieros?
Why did they need to stop the water? | *They needed to see the wall without water. | The falls were too loud. | Visitors asked them to. || «…they needed to see the wall without any water.» || ¿Por qué necesitaban parar el agua?
What did they build? | a bridge | a hotel | *a temporary dam || «…they built a temporary dam across the river.» || ¿Qué construyeron?
Where did the river water go? | into the sea | *over the Horseshoe Falls | underground || «The dam sent the whole river over the Horseshoe Falls.» || ¿Adónde fue el agua del río?
Which falls are bigger? | the American Falls | they are the same | *the Horseshoe Falls || «…the Horseshoe Falls, on the Canadian side, which is bigger anyway.» || ¿Qué cataratas son más grandes?
What did many people do while the rock was dry? | *They came to take photos. | They went home. | They stopped visiting. || «…many people came to take photos of it.» || ¿Qué hizo mucha gente mientras la roca estaba seca?
How long did the work last? | one week | one year | *about five months || «For about five months, workers walked on the dry rock.» || ¿Cuánto duró el trabajo?
What did the engineers decide in the end? | to remove the rocks | *to leave the pile where it was | to close the falls forever || «…the engineers decided to leave the pile of rocks where it was.» || ¿Qué decidieron los ingenieros al final?
When did the water come back? | in June | in January | *in November || «In November they removed the dam, and the water came back.» || ¿Cuándo volvió el agua?
Why did the author write «it is hard to imagine it silent»? | *Because they are so loud and powerful today. | Because the falls are very small. | Because they never stopped. || «…pours again, so loud and so powerful that it is hard to imagine it silent.» || ¿Por qué escribe el autor «es difícil imaginarlas en silencio»?
What can we guess about the dry falls in 1969? | Nobody was interested. | *It was a rare and surprising sight. | It happened every summer. || «The wet, bare rock was an unusual sight, and many people came.» || ¿Qué podemos deducir de las cataratas secas en 1969?`
	}),
	cloze('en_b1_1_text_grandma', 'A letter from Grandma', {
		covers: ['enb11.would-used-to', 'enb11.wish', 'enb11.past-perfect', 'enb11.reported', 'enb11.question-tags', 'enb11.quantifiers', 'enb11.so-such', 'enb11.ed-ing', 'enb11.verb-patterns-2', 'enb11.phrasal-2', 'enb11.pp-continuous', 'enb11.collocations', 'enb11.work'],
		hook: `Una abuela cuenta su vida a su nieta en una carta: la granja, el primer trabajo, cómo conoció al abuelo. Dieciséis huecos con todo el nivel.`,
		intro: `Emma le ha preguntado a su abuela por su vida, y la abuela le contesta con una carta. En el texto faltan dieciséis palabras o expresiones: una costumbre del pasado (used to), algo que pasó antes que otra cosa (past perfect), un tiempo que continúa hasta hoy (present perfect continuous), un deseo (wish), lo que alguien dijo (reported speech), un question tag, y también cuantificadores, so y such, adjetivos en -ed / -ing, un phrasal verb, un verbo con -ing y colocaciones. Cada hueco tiene una pista pequeña; lee la frase entera antes de escribir.`,
		tips: [
			rule(`Pregúntate cuándo ocurre`, `Antes de escribir, decide el tiempo: ¿algo habitual que ya no pasa (used to)? ¿algo que ocurrió antes de otro momento del pasado (had + participio)? ¿algo que empezó antes y sigue hoy (have been + -ing)? El tiempo te da la forma.`, [[`We used to have a horse.`, `Teníamos un caballo.`, `used to have`], [`We have been living here for fifty years.`, `Llevamos cincuenta años viviendo aquí.`, `have been living`]], [`Algo que ya no pasa, un estado del pasado: We ____ have a horse.`, `used to`, `would / are used to`, `Un estado del pasado que ya no existe: used to.`], { trap: `Would no sirve para un estado (have, be, live): «We would have a horse» está mal. Used to sí.`, visual: pairs(`quieres decir`, `usa`, [[`costumbre o estado que ya no existe`, `used to`], [`algo anterior a otro hecho del pasado`, `had + participio`], [`empezó antes y sigue ahora`, `have been + -ing`], [`un deseo que no es real`, `I wish + pasado`]], `Cuatro ideas del texto y su forma.`) }),
			rule(`Lo que alguien dijo, y los tags`, `Cuando se cuenta lo que alguien dijo, el verbo retrocede un paso: «I will call you» → he said he would call me. Un question tag pide confirmación: lleva el auxiliar de la frase y el signo contrario: You've seen it, haven't you?`, [[`He said he would call me the next day.`, `Dijo que me llamaría al día siguiente.`, `he would call`], [`You've seen his photo, haven't you?`, `Has visto su foto, ¿verdad?`, `haven't you`]], [`«I will call» contado después: He said he ____ call.`, `would`, `will / is`, `Will retrocede a would en el reported speech.`]),
			rule(`Pistas pequeñas: cuantificadores, so y such`, `Hardly any = casi nada: hardly any money. Such a + nombre: such a happy time. So + adjetivo: so happy. Y con los adjetivos de sentimiento: lo que provoca el cansancio es tiring; quien lo siente está tired.`, [[`We had hardly any money.`, `Casi no teníamos dinero.`, `hardly any`], [`It was such a happy time.`, `Fue una época tan feliz.`, `such a happy time`]], [`Un nombre con adjetivo: It was ____ a happy day.`, `such`, `so / very`, `Con un nombre (day): such a.`])
		],
		vocab: `a farm = granja
a horse = caballo
a hospital = hospital
a bus stop = parada de autobús
a piano = piano
money = dinero
to raise = criar
to take care of = cuidar
a night shift = turno de noche
a photo = foto
a memory = recuerdo
a grandchild = nieto`,
		remember: [`used to + estado pasado; had + participio = antes; have been + -ing = hasta hoy.`, `said he would = lo que dijo; tag con el signo contrario.`],
		text: `Dear Emma,

Thank you for your email! You asked about my life, so here is my story.

I grew up on a farm in Ohio. We [used to|costumbre del pasado · ya no ocurre · we ___ have a horse|would,are used to,use to|Un estado que ya no existe: used to + verbo.] have a horse called Duke. Getting up at five was hard, but soon I [got used to|cambio · al principio difícil, luego normal|am used to,used to,would|Un cambio hasta ser normal: get used to.] it. Before I turned eighteen, I [had never been|antes de los 18 · nunca había salido de Ohio|never was,have never been,would never be|Lo anterior a otro momento del pasado: past perfect.] outside Ohio.

In 1972 I moved to Chicago. I [applied|trabajo · pedir un empleo|hired,fired,quit|Solicitar un empleo: applied for.] for a job at a hospital, and they hired me the next week. One evening I was waiting for the bus when I [met|el hecho que interrumpe · pasado simple|was meeting,had met,meeting|Un hecho puntual del relato: pasado simple.] your grandfather. He said he [would|lo que dijo: «I will call you» · retrocede|does,is,has|Will retrocede a would en el reported speech.] call me the next day, and he did!

It was [such a|un nombre con adjetivo · happy time|so,very,such|Con un nombre (time): such a.] happy time, even though we had [hardly any|casi nada · money|few,a few,plenty of|Casi nada de dinero: hardly any.] money. You've seen his photo on my piano, [haven't you|tag · afirmativa con have|don't you,didn't you,have you|Afirmativa con have: tag negativo, haven't you.]? We [have been living|present perfect continuous · live · for almost fifty years|are living,lived,had been living|Empezó antes y sigue hoy: have been + -ing.] in this house for almost fifty years.

Raising three children was [tiring|la tarea provoca el cansancio|tired,tire,tires|La tarea provoca el cansancio: -ing.], and I was never [bored|yo siento · no me aburría|boring,bore,bores|Yo siento el aburrimiento: -ed.]. I [looked after|cuidar · phrasal verb con look|looked for,looked at,looked up|Cuidar de alguien: look after.] your mother and her brothers while he worked the night shift. I remember [holding|recuerdo de algo ya hecho · hold|to hold,hold,held|Un recuerdo de algo hecho: remember + -ing.] your mother for the first time. I wish I [had|wish + pasado · tener|have,would have,was having|Después de wish va el pasado: I had.] more photos of those days.

Please [keep|mantener · in touch|hold,take,make|Mantener el contacto: keep in touch.] in touch, and come visit soon!

With love,
Grandma`,
		tr: `Querida Emma:

¡Gracias por tu correo! Me preguntaste por mi vida, así que aquí está mi historia.

Crecí en una granja de Ohio. Teníamos un caballo que se llamaba Duke. Levantarme a las cinco era duro, pero pronto me acostumbré. Antes de cumplir dieciocho años, nunca había salido de Ohio.

En 1972 me mudé a Chicago. Solicité un trabajo en un hospital y me contrataron la semana siguiente. Una tarde estaba esperando el autobús cuando conocí a tu abuelo. Dijo que me llamaría al día siguiente, ¡y lo hizo!

Fue una época tan feliz, aunque casi no teníamos dinero. Has visto su foto sobre mi piano, ¿verdad? Llevamos casi cincuenta años viviendo en esta casa.

Criar a tres hijos era agotador, y yo nunca me aburría. Cuidé de tu madre y de sus hermanos mientras él trabajaba en el turno de noche. Recuerdo haber tenido a tu madre en brazos por primera vez. Ojalá tuviera más fotos de aquellos días.

Por favor, mantente en contacto y ven a visitarnos pronto.

Con cariño,
la abuela`
	}),
	listen('en_b1_1_listen_delay', 'A delayed flight', {
		covers: ['enb11.question-tags', 'enb11.so-such', 'enb11.pp-continuous', 'enb11.quantifiers', 'enb11.ed-ing'],
		hook: `Dos desconocidos esperan en la puerta de embarque. El vuelo a Denver se retrasa y una de las dos personas tiene que llegar mañana a una graduación.`,
		intro: `En un aeropuerto lleno, Carla se sienta al lado de Tom, que lleva horas esperando el mismo vuelo. Hablan del retraso, del cansancio y de por qué tienen prisa. Escucha una vez para entender la situación y otra para captar los datos: horas, cifras y motivos. Oirás question tags (isn't it?, haven't you?), so y such (so crowded, such a long delay), la pregunta How long have you been waiting? y cuantificadores como hardly any y plenty of. Algunas preguntas piden entender lo que dicen sin decirlo.`,
		tips: [
			rule(`Tags al oído`, `Un question tag es la preguntita de confirmación al final: «It's crowded, isn't it?». Quien lo dice casi siempre está de acuerdo y espera un «Yes». Si la voz sube, es una pregunta de verdad. Escucha el tono para saber si busca acuerdo o información.`, [[`It's a crowded gate, isn't it?`, `La puerta de embarque está llena, ¿verdad?`, `isn't it`], [`You'll make it, won't you?`, `Llegarás a tiempo, ¿no?`, `won't you`]], [`En «It's crowded, isn't it?» Tom espera que Carla…`, `esté de acuerdo`, `diga que no / se vaya`, `Un tag normalmente busca acuerdo.`]),
			rule(`Cuánto tiempo lleva esperando`, `How long have you been waiting? – Since ten this morning. / For almost six hours. Escucha si responde con since (un punto en el tiempo) o for (una duración) y apunta el número.`, [[`How long have you been waiting?`, `¿Cuánto tiempo llevas esperando?`, `have you been waiting`], [`I've been here for almost six hours.`, `Llevo casi seis horas aquí.`, `for almost six hours`]], [`«Since ten this morning» dice…`, `desde cuándo espera`, `cuánto dura el vuelo / cuándo sale`, `Since + hora = el punto de partida.`], { visual: { kind: `moves`, caption: `El día de Tom, en orden.`, moves: [{ label: `10:00`, de: [`first flight canceled`] }, { label: `1:00`, de: [`the Denver flight should leave`] }, { label: `7:00`, de: [`the new departure time`] }] } }),
			rule(`Entre líneas`, `Lo que no se dice también cuenta. «I'm not tired, just bored» dice cómo se siente, y que no es cansancio sino aburrimiento. «If I miss it, she will never forgive me» muestra que la graduación es muy importante para ella.`, [[`I'm not tired, just bored.`, `No estoy cansado, solo aburrido.`, `bored`], [`If I miss it, she will never forgive me.`, `Si me lo pierdo, nunca me lo perdonará.`, `If I miss it`]], [`«She will never forgive me» muestra que…`, `la ocasión es muy importante`, `no le importa / está contenta`, `Una frase tan fuerte indica mucha importancia.`])
		],
		vocab: `a gate = puerta de embarque
a delay = retraso
a flight = vuelo
an agent = empleado de la aerolínea
an outlet = enchufe
a graduation = graduación
crowded = lleno de gente
canceled = cancelado
exhausted = agotado
bored = aburrido
to forgive = perdonar
the whole = todo, entero`,
		remember: [`How long have you been waiting? – For six hours / Since ten.`, `Un tag busca acuerdo; la voz que sube pregunta.`],
		exam: EXAM_LISTEN,
		speakers: { Carla: 'female', Tom: 'male' },
		passageTitle: 'A delayed flight',
		text: `Carla: Excuse me, is this seat taken?
Tom: No, go ahead. It's a crowded gate, isn't it? There are hardly any seats left.
Carla: It's so crowded! Are you waiting for the Denver flight too?
Tom: Yes. It was supposed to leave at one. Now they say seven.
Carla: Seven? That's such a long delay! How long have you been waiting?
Tom: Since ten this morning. My first flight was canceled, so I've been here for almost six hours.
Carla: Six hours! You must be exhausted.
Tom: I'm not tired, just bored. I've read the whole newspaper twice.
Carla: There's a bookstore down the hall. And there are plenty of outlets near the window if you need to charge your phone.
Tom: Good idea. There is a small café by gate twelve, but the line is so long that I gave up. Are you traveling for work?
Carla: No. It's my daughter's graduation tomorrow. If I miss it, she will never forgive me.
Tom: Then you should call the airline, shouldn't you?
Carla: I already did. The agent told me the six o'clock flight was full, so I'm on the waiting list.
Tom: Don't worry. You'll get there on time, won't you?
Carla: I hope so. I'm so nervous!
Tom: Let me buy you a coffee. You can tell me about your daughter.
Carla: That would be great, thank you.`,
		tr: `Carla: Disculpe, ¿está ocupado este asiento?
Tom: No, siéntese. La puerta de embarque está llena, ¿verdad? Casi no quedan asientos.
Carla: ¡Está tan llena! ¿También espera el vuelo a Denver?
Tom: Sí. Tenía que salir a la una. Ahora dicen que a las siete.
Carla: ¿A las siete? ¡Qué retraso tan largo! ¿Cuánto tiempo lleva esperando?
Tom: Desde las diez de la mañana. Cancelaron mi primer vuelo, así que llevo aquí casi seis horas.
Carla: ¡Seis horas! Debe de estar agotado.
Tom: No estoy cansado, solo aburrido. He leído el periódico entero dos veces.
Carla: Hay una librería al final del pasillo. Y hay enchufes de sobra junto a la ventana, si necesita cargar el teléfono.
Tom: Buena idea. Hay una cafetería pequeña junto a la puerta doce, pero la fila es tan larga que me rendí. ¿Viaja por trabajo?
Carla: No. Mañana es la graduación de mi hija. Si me la pierdo, no me lo perdonará nunca.
Tom: Entonces debería llamar a la aerolínea, ¿no?
Carla: Ya lo hice. El empleado me dijo que el vuelo de las seis estaba lleno, así que estoy en lista de espera.
Tom: No se preocupe. Llegará a tiempo, ¿verdad?
Carla: Eso espero. ¡Estoy tan nerviosa!
Tom: Déjeme invitarla a un café. Me puede contar sobre su hija.
Carla: Estaría muy bien, gracias.`,
		q: `Why does Carla talk to Tom? | She knows him. | *She wants to sit in the empty seat. | She works at the airport. || «Excuse me, is this seat taken?» || ¿Por qué habla Carla con Tom?
What is there hardly any of at the gate? | *seats | people | outlets || «There are hardly any seats left.» || ¿De qué casi no hay en la puerta de embarque?
Where are both going? | to Chicago | *to Denver | to Boston || «Are you waiting for the Denver flight too?» || ¿Adónde van los dos?
When was the flight supposed to leave? | *at one | at seven | at ten || «It was supposed to leave at one. Now they say seven.» || ¿A qué hora debía salir el vuelo?
When does the flight leave now? | at one | at six | *at seven || «Now they say seven.» || ¿A qué hora sale ahora?
Since when has Tom been at the airport? | since one | *since ten | since four || «Since ten this morning.» || ¿Desde cuándo está Tom en el aeropuerto?
Why has Tom been there so long? | He missed his flight. | He came too early. | *His first flight was canceled. || «My first flight was canceled…» || ¿Por qué lleva Tom tanto tiempo allí?
How does Tom feel? | *bored | exhausted | angry || «I'm not tired, just bored.» || ¿Cómo se siente Tom?
What has Tom read? | a book | *the whole newspaper | a magazine || «I've read the whole newspaper twice.» || ¿Qué ha leído Tom?
What does Carla say about outlets? | There are none. | *There are plenty near the window. | They are broken. || «…there are plenty of outlets near the window.» || ¿Qué dice Carla sobre los enchufes?
Why is Carla traveling? | *for her daughter's graduation | for work | for a vacation || «It's my daughter's graduation tomorrow.» || ¿Por qué viaja Carla?
What will happen if she misses it? | The airline will pay her. | *Her daughter will never forgive her. | She will go next year. || «If I miss it, she will never forgive me.» || ¿Qué pasará si se la pierde?
What did the agent tell Carla? | The six o'clock flight was empty. | *The six o'clock flight was full. | There was no other flight. || «The agent told me the six o'clock flight was full.» || ¿Qué le dijo el empleado a Carla?
What does Tom mean by «You'll get there on time, won't you?» | *He hopes she'll arrive in time. | He wants her to stay. | He thinks she will be late. || Un tag con won't busca acuerdo y es una frase de ánimo. || ¿Qué quiere decir Tom con «You'll get there on time, won't you?»
What does Tom do at the end? | *He offers Carla a coffee. | He leaves. | He calls the airline. || «Let me buy you a coffee.» || ¿Qué hace Tom al final?`
	}),
	dictation('en_b1_1_dictation_work', 'Mensajes del trabajo', {
		covers: ['enb11.work', 'enb11.question-tags', 'enb11.quantifiers', 'enb11.so-such', 'enb11.comparison', 'enb11.pp-continuous', 'enb11.phrasal-2', 'enb11.verb-patterns-2'],
		hook: `Mensajes de voz, correos y avisos de una oficina: los tags, las contracciones y las palabras del trabajo, tal como se oyen.`,
		intro: `Veintidós frases de la vida de oficina: mensajes de voz, avisos y charlas con compañeros. Escucha cada una cuantas veces quieras y escríbela entera. La dificultad de este dictado son los sonidos que se pegan: haven't you? suena casi como «havntcha», I've been se oye «aiv bin», y el tag al final de la frase va precedido de una coma. También hay palabras que suenan casi igual pero se escriben distinto (resume / résumé, quit / quite). Escribe lo que oyes; si dudas, piensa qué quiere decir la frase.`,
		tips: [
			rule(`Tags: la coma y las dos palabras`, `Un question tag va después de una coma y lleva dos palabras (el auxiliar con n't y el pronombre): isn't it, haven't you, won't they. Al escribir, cuida el apóstrofo en n't y que el pronombre vaya aparte: «isn't it», no «isnit».`, [[`The train leaves at six, doesn't it?`, `El tren sale a las seis, ¿verdad?`, `doesn't it`], [`You haven't met my boss, have you?`, `No conoces a mi jefa, ¿verdad?`, `have you`]], [`Oyes «iz-nit». Escribes:`, `isn't it`, `isnit / is not it`, `El tag lleva el apóstrofo y dos palabras: isn't it.`], { visual: pairs(`se oye…`, `se escribe…`, [[`«aiv bin»`, `I've been`], [`«havntcha»`, `haven't you`], [`«wontchu»`, `won't you`], [`«iznt it»`, `isn't it`]], `Cuatro sonidos pegados.`) }),
			rule(`Contracciones: I've been y we're`, `I've been working suena «aiv bin uérking». I've = I have; we're = we are. Si después hay un participio, la contracción es have; si hay -ing sin been, es are o is.`, [[`I've been waiting for your call since noon.`, `Llevo esperando tu llamada desde el mediodía.`, `I've been waiting`], [`We're so tired that we haven't talked all day.`, `Estamos tan cansados que no hemos hablado en todo el día.`, `We're,haven't talked`]], [`«I've been working» lleva…`, `have`, `has / had`, `I've = I have.`]),
			rule(`Parecidos y trampas`, `Both of y neither of van seguidos de the o my y de un plural: both of my coworkers, neither of the printers. El verbo después de neither of va en singular: works. Quit es igual en presente y en pasado: I quit yesterday. Y recuerda que resume se escribe sin acento en este dictado, aunque en un currículum también se ve résumé.`, [[`Neither of my sisters lives here.`, `Ninguna de mis dos hermanas vive aquí.`, `Neither of`], [`She quit last Friday.`, `Renunció el viernes pasado.`, `quit`]], [`El pasado de quit es…`, `quit`, `quitted / quited`, `Quit no cambia en el pasado.`])
		],
		remember: [`El tag: coma + auxiliar con n't + pronombre.`, `I've = I have; quit es igual en pasado.`],
		exam: `Anotar con exactitud lo que se oye en un mensaje o un aviso de trabajo, con las formas cortas y los signos de puntuación, es una tarea habitual de los exámenes de escucha y lo que haces al tomar un recado.`,
		s: `Hi, this is Dana from the front desk. Please call me back. | Hola, soy Dana, de recepción. Llámame, por favor.
Your interview is on Tuesday at ten thirty. | Tu entrevista es el martes a las diez y media.
Please send your resume before Friday. | Envía tu currículum antes del viernes.
I'm sorry, but I can't work the night shift this week. | Lo siento, pero no puedo hacer el turno de noche esta semana.
The meeting is at nine, isn't it? | La reunión es a las nueve, ¿verdad?
You haven't seen my laptop, have you? | No has visto mi computadora portátil, ¿verdad?
We're so busy that I haven't had lunch yet. | Estamos tan ocupados que todavía no he almorzado.
It was such a long day that I went straight to bed. | Fue un día tan largo que me fui directo a la cama.
Could you fill out this form and send it back? | ¿Podrías rellenar este formulario y devolverlo?
There is plenty of coffee, but hardly any milk. | Hay café de sobra, pero casi no hay leche.
Don't forget to turn off the lights when you leave. | No olvides apagar las luces cuando te vayas.
I've been working on this report since eight o'clock. | Llevo trabajando en este informe desde las ocho.
My boss gave me a raise last month. | Mi jefa me dio un aumento el mes pasado.
Neither of the printers works today. | Hoy no funciona ninguna de las dos impresoras.
Both of my coworkers are on vacation. | Mis dos compañeros están de vacaciones.
The more we practice, the better the presentation will be. | Cuanto más practiquemos, mejor será la presentación.
I'm not as tired as I was yesterday. | No estoy tan cansado como ayer.
Let's take a break and have a coffee. | Hagamos una pausa y tomemos un café.
I'm really interested in the new project. | Me interesa mucho el nuevo proyecto.
I regret to tell you that the position is filled. | Lamento decirte que el puesto ya está cubierto.
Please turn it off before you leave the office. | Apágalo antes de salir de la oficina, por favor.
I quit my old job because it was too tiring. | Dejé mi antiguo trabajo porque era demasiado agotador.`
	}),
	converse('en_b1_1_speak_conversation', '¿Qué harías?', {
		covers: ['enb11.second-conditional', 'enb11.wish', 'enb11.comparison', 'enb11.question-tags', 'enb11.work', 'enb11.so-such'],
		hook: `Si ganaras un millón de dólares, ¿qué harías? ¿Y si pudieras cambiar de trabajo mañana? Cuenta tus ideas, tus deseos y por qué.`,
		intro: `Una conversación de verdad con una IA de tu elección, que te propone situaciones imaginarias: ganar la lotería, vivir en otro país, tener otro trabajo, o un fin de semana sin celular. Tú contestas con If I …, I would … (second conditional), dices qué deseas con I wish …, das tu opinión y comparas con as … as o much better. Las respuestas cortas valen, y «Slower, please» está siempre permitido. Lo importante es contar por qué: una opinión con su motivo vale más que una palabra suelta.`,
		tips: [
			rule(`If I …, I would …`, `Para una situación imaginaria: if + pasado simple, would + verbo base: If I won a million dollars, I would travel. If I were you, I would… (con were para todas las personas). Para una duda: I might / I could (quizá).`, [[`If I won a million dollars, I would travel.`, `Si ganara un millón de dólares, viajaría.`, `If I won,I would travel`], [`If I were you, I would take the job.`, `Yo que tú, aceptaría el trabajo.`, `If I were you`]], [`Si tuviera más tiempo, aprendería francés: If I ____ more time, I would learn French.`, `had`, `would have / have`, `Después de if va el pasado: had, no would have.`], { trap: `En español la parte del «si» va en subjuntivo (si tuviera…, tendría…). En inglés va en pasado simple, sin would: if I had…, I would have…`, visual: { kind: `bracket`, columns: [`if + pasado`, `would + verbo`], hot: [0], caption: `El pasado va con if; would, en la consecuencia.`, rows: [{ cells: [`If I won a million,`, `I would travel.`], en: `Si ganara un millón, viajaría.` }, { cells: [`If I lived in Spain,`, `I would speak Spanish all day.`], en: `Si viviera en España, hablaría español todo el día.` }, { cells: [`If I were you,`, `I would call him.`], en: `Yo que tú, lo llamaría.` }] } }),
			rule(`I wish… y dar tu opinión`, `Para un deseo sobre el presente: I wish I had more free time. I wish I lived closer. Para una opinión: In my opinion…, I think…, I'd say… Para comparar: It's much better than…, It's not as expensive as… Para pedir acuerdo: …, don't you think? / …, isn't it?`, [[`I wish I had more free time.`, `Ojalá tuviera más tiempo libre.`, `I wish I had`], [`It's much better than my old job, isn't it?`, `Es mucho mejor que mi antiguo trabajo, ¿verdad?`, `much better than,isn't it`]], [`Un deseo irreal: I wish I ____ a bigger apartment.`, `had`, `have / would have`, `Después de wish va el pasado: I wish I had.`]),
			rule(`Cuenta el motivo y pregunta de vuelta`, `Una buena respuesta tiene tres partes: lo que harías, por qué (because, so that) y una pregunta de vuelta: What would you do? And you? Si no entiendes: Slower, please. Can you repeat that?`, [[`I would quit my job because it's so tiring.`, `Dejaría mi trabajo porque es muy agotador.`, `I would quit,so tiring`], [`What would you do?`, `¿Qué harías tú?`, `What would you do`]], [`Para pedir que repitan:`, `Can you repeat that?`, `Repeat you? / Again please you`, `Can you repeat that? es la fórmula.`], { visual: { kind: `moves`, caption: `Tres partes de una buena respuesta.`, moves: [{ label: `Qué`, de: [`If I …, I would …`] }, { label: `Por qué`, de: [`because / so …`] }, { label: `Y tú`, de: [`What would you do?`] }] } })
		],
		vocab: `a million = un millón
to win = ganar
the lottery = la lotería
to travel = viajar
free time = tiempo libre
to quit = dejar (un trabajo)
to move = mudarse
to learn = aprender
a dream = un sueño
a boss = jefe
an opinion = opinión
I would = yo haría`,
		remember: [`If + pasado, would + verbo base. If I were you…`, `I wish I had… + motivo + pregunta de vuelta.`],
		exam: `Imaginar situaciones, dar una opinión y explicar los motivos con frases completas es la forma que tiene una prueba oral de nivel intermedio de ver si hablas con soltura.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 6, minExchanges: 6,
		topic: `Una IA te propone situaciones imaginarias: qué harías si ganaras un millón de dólares, si pudieras vivir en otro país o si tuvieras otro trabajo. Cuenta qué harías y por qué, di qué deseas que fuera distinto en tu vida y da tu opinión sobre sus ideas.`,
		practisePoints: [`Situaciones imaginarias con If I …, I would …`, `Deseos con I wish I had / I lived`, `Opiniones y comparaciones: In my opinion…, much better than…, not as … as`, `Una pregunta de vuelta y un question tag`],
		scoringCriteria: [`usa el second conditional con el pasado después de if, y would en la consecuencia`, `usa I wish + pasado al menos una vez`, `da un motivo para cada idea (because, so that)`, `hace al menos una pregunta de vuelta`],
		targetVocabulary: [`If I won…, I would…`, `If I were you…`, `I wish I had…`, `In my opinion…`, `much better than`, `What would you do?`],
		priorityErrors: [`would después de if (If I would win)`, `I wish + will / would en vez del pasado`, `much / very con comparativos (very better)`]
	}),
	write('en_b1_1_write_story', 'Una historia que te pasó', {
		covers: ['enb11.narrative', 'enb11.past-perfect', 'enb11.pp-continuous', 'enb11.would-used-to', 'enb11.so-such', 'enb11.ed-ing'],
		hook: `Cuenta algo que te pasó de verdad: un viaje, un susto, un día raro. Con los tiempos del pasado en su sitio, la historia se lee sola.`,
		intro: `Escribe en la aplicación una historia corta y verdadera, de 120 a 160 palabras: un viaje que salió mal, un día inolvidable, un encuentro curioso. Después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. Usa los tiempos de un relato: el pasado simple para los hechos, el pasado continuo para la escena de fondo y el past perfect para lo que había pasado antes. Añade so o such para dar fuerza, y un adjetivo en -ed o -ing para decir cómo te sentías.`,
		tips: [
			rule(`Los tres pasados de una historia`, `Pasado simple: lo que pasó (I opened the door). Pasado continuo: lo que estaba pasando de fondo (it was raining, I was carrying a box). Past perfect: lo que había pasado antes (I had forgotten my keys). Con los tres, el lector sabe qué ocurrió primero.`, [[`I was walking home when I realized that I had left my keys at work.`, `Volvía a casa andando cuando me di cuenta de que había dejado las llaves en el trabajo.`, `was walking,had left`], [`It was raining, so I called a friend.`, `Llovía, así que llamé a una amiga.`, `was raining`]], [`Algo anterior al momento principal: I ____ my keys at work.`, `had left`, `was leaving / have left`, `Lo anterior a otro hecho del pasado: had + participio.`], { visual: { kind: `moves`, caption: `El orden de una historia.`, moves: [{ label: `Antes (had + participio)`, de: [`I had missed the bus`] }, { label: `Escena (was + -ing)`, de: [`it was raining`] }, { label: `Hecho (pasado simple)`, de: [`a stranger offered me a ride`] }, { label: `Final`, de: [`we became friends`] }] } }),
			rule(`Conectores y orden`, `Organiza la historia con palabras de orden: first, then, after that, suddenly, in the end, by the time. When + hecho corto, while + acción larga: While I was waiting, a man asked me for the time. As soon as, before y after ayudan a mostrar el orden. Una historia sin conectores es una lista.`, [[`Suddenly, a man asked me for the time.`, `De pronto, un hombre me preguntó la hora.`, `Suddenly`], [`In the end, we became friends.`, `Al final, nos hicimos amigos.`, `In the end`]], [`Para empezar el último párrafo:`, `In the end,`, `At the end of / In final`, `In the end = al final (de la historia).`]),
			rule(`Sentimientos y énfasis`, `Cuenta cómo te sentías con adjetivos en -ed (I was embarrassed, I was so tired) y qué era la cosa con -ing (it was an exciting day). Con so y such das fuerza: It was such a strange day! I was so surprised that I couldn't speak.`, [[`I was so surprised that I couldn't speak.`, `Me sorprendí tanto que no pude hablar.`, `so surprised`], [`It was such a strange day!`, `¡Fue un día tan extraño!`, `such a strange day`]], [`Yo siento la sorpresa: I was ____.`, `surprised`, `surprising / surprise`, `Lo que siento: -ed.`])
		],
		vocab: `suddenly = de repente
by the time = para cuando
in the end = al final
at first = al principio
to realize = darse cuenta
to forget = olvidar
a stranger = desconocido
a trip = viaje
lucky = con suerte
scared = asustado
embarrassed = avergonzado
a surprise = sorpresa`,
		remember: [`Pasado simple = hechos; was + -ing = escena; had + participio = antes.`, `Suddenly, then, in the end; so / such para dar fuerza.`],
		exam: `Contar por escrito una experiencia en orden, con los tiempos del pasado y conectores, en unas 150 palabras, es una tarea habitual de las pruebas de escritura de nivel intermedio.`
	}, {
		topic: `Cuenta una historia que te pasó de verdad (o que podría haberte pasado): un viaje, un susto, un día raro o un encuentro curioso. Escribe entre 120 y 160 palabras. Di dónde estabas, qué pasó antes, qué pasó después y cómo terminó. Usa los tiempos del pasado y al menos un so o such.`,
		practisePoints: [`pasado simple para los hechos y pasado continuo para la escena`, `past perfect para lo que había pasado antes`, `conectores de orden: suddenly, then, in the end`, `un adjetivo en -ed o -ing y un so o such`],
		scoringCriteria: [`usa el pasado simple, el pasado continuo y el past perfect en su lugar`, `ordena los hechos con conectores`, `describe cómo se sentía con adjetivos -ed / -ing`, `tiene un principio, un momento central y un final`],
		targetVocabulary: [`suddenly`, `by the time`, `in the end`, `I had forgotten`, `I was walking`, `so … that`, `such a …`],
		priorityErrors: [`pasado simple en lugar de past perfect para lo anterior`, `was + verbo base en vez de -ing`, `bored / boring o tired / tiring confundidos`],
		charMin: 650, charMax: 1100
	}),

	write('en_b1_1_write_job', 'Un correo para pedir un trabajo', {
		covers: ['enb11.work', 'enb11.pp-continuous', 'enb11.quantifiers', 'enb11.so-such', 'enb11.collocations'],
		hook: `Escribe un correo para solicitar un trabajo: quién eres, por qué te interesa el puesto y qué has hecho hasta ahora. Una carta clara abre la puerta de la entrevista.`,
		intro: `Elige un anuncio (en una cafetería, una tienda, una oficina o un hospital) y escribe un correo de 120 a 160 palabras para solicitarlo. Después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. El correo tiene un saludo (Dear Ms. Lee,), el motivo (I am writing to apply for…), tu experiencia (I have been working as… for three years), por qué te interesa, la petición de una entrevista y un cierre (Sincerely,). Recuerda que résumé es el currículum, no el resumen.`,
		tips: [
			rule(`La estructura del correo`, `1) Dear Mr. / Ms. + apellido, 2) I am writing to apply for the position of…, 3) tu experiencia, 4) por qué te interesa, 5) I would be happy to come for an interview, 6) Sincerely, + nombre. Adjunta el résumé: I have attached my résumé.`, [[`I am writing to apply for the position of cashier.`, `Le escribo para solicitar el puesto de cajero.`, `apply for the position`], [`I have attached my résumé.`, `Adjunto mi currículum.`, `attached my résumé`]], [`Para solicitar el puesto:`, `I am writing to apply for…`, `I am writing for apply… / I write to apply the…`, `Apply va con for.`], { visual: { kind: `moves`, caption: `Un correo para un trabajo, en orden.`, moves: [{ label: `Saludo`, de: [`Dear Ms. Lee,`] }, { label: `Motivo`, de: [`I am writing to apply for…`] }, { label: `Experiencia y razones`, de: [`I have been working as… for…`] }, { label: `Cierre`, de: [`I look forward to hearing from you. Sincerely,`] }] } }),
			rule(`Tu experiencia: have been -ing y for / since`, `Para lo que llevas haciendo hasta ahora: I have been working as a waiter for three years. I have been studying English since 2022. For + un periodo; since + un punto de partida. Y para lo que acabó: I worked at a hotel from 2019 to 2021.`, [[`I have been working as a waiter for three years.`, `Llevo tres años trabajando de mesero.`, `have been working,for three years`], [`I worked at a hotel in 2020.`, `Trabajé en un hotel en 2020.`, `worked`]], [`Llevo dos años trabajando: I ____ working for two years.`, `have been`, `am / was`, `Lo que empezó y sigue: have been + -ing.`]),
			rule(`Tono y revisión`, `Frases completas y educadas, sin abreviaturas de chat. En lugar de «I want the job», di I would like to work for your company. Si no tienes experiencia, di qué has aprendido: I have little experience, but I learn quickly. Revisa que no falte el saludo ni el cierre, y que apply lleve for.`, [[`I would like to work for your company.`, `Me gustaría trabajar para su empresa.`, `I would like to work`], [`I have little experience, but I learn quickly.`, `Tengo poca experiencia, pero aprendo rápido.`, `little experience`]], [`Un tono cortés:`, `I would like to work for you.`, `I want work you. / Give me the job.`, `I would like to es la fórmula cortés.`])
		],
		vocab: `a position = puesto
to apply for = solicitar
experience = experiencia
a résumé = currículum
an interview = entrevista
a cashier = cajero
a waiter = mesero
skills = habilidades
to attach = adjuntar
available = disponible
a reference = referencia
hard-working = trabajador`,
		remember: [`I am writing to apply for…; I have been working as… for…; Sincerely.`, `Apply for; for + periodo, since + punto de partida.`],
		exam: `Escribir un correo formal para solicitar un trabajo, con experiencia, motivos y una petición de entrevista, en unas 150 palabras, es una tarea habitual de las pruebas de escritura de nivel intermedio.`
	}, {
		topic: `Has visto un anuncio de trabajo (en una cafetería, una tienda, una oficina o un hospital). Escribe un correo de 120 a 160 palabras para solicitarlo: saluda, di qué puesto quieres, cuenta tu experiencia (qué llevas haciendo y desde cuándo), explica por qué te interesa, pide una entrevista y despídete con una fórmula formal.`,
		practisePoints: [`saludo y cierre formales (Dear…, Sincerely)`, `I am writing to apply for…`, `experiencia con have been + -ing y for / since`, `una petición de entrevista con I would be happy to…`],
		scoringCriteria: [`tiene saludo, motivo, experiencia, razones, petición y cierre`, `apply lleva for y usa un tono cortés`, `usa have been + -ing con for o since`, `no tiene errores de orden ni de tiempos que impidan entender`],
		targetVocabulary: [`Dear`, `I am writing to apply for`, `I have been working as`, `for / since`, `I would be happy to come for an interview`, `Sincerely`],
		priorityErrors: [`apply the job en vez de apply for`, `I am working for three years en vez de have been working`, `falta el saludo o el cierre`],
		charMin: 650, charMax: 1100
	}),
];

export const deck = {
	id: 'en_b1_1_vocabulary',
	extra: `a stapler = grapadora
a paper clip = clip
an envelope = sobre
a deadline = fecha límite
an employee = empleado
an employer = empleador
a client = cliente
a supervisor = supervisor
a department = departamento
a budget = presupuesto
a presentation = presentación
an invoice = factura
a recruiter = reclutador
a trainee = aprendiz
an internship = pasantía
unemployed = desempleado
a pension = pensión
a symptom = síntoma
a check-up = revisión médica
a vaccine = vacuna
a bruise = moretón
a rash = sarpullido
a scar = cicatriz
a baggage claim = reclamo de equipaje
a layover = escala
a carry-on = equipaje de mano
a security line = fila de seguridad
a departure = salida
an arrival = llegada
a window seat = asiento de ventanilla
an aisle seat = asiento de pasillo
turbulence = turbulencia
customs = aduana
a visa = visa
to rebook = cambiar la reserva`
};

export const scenes = {
	en_b1_1_read_yard_sale: 'a long country road in August with folding tables in front yards covered with old lamps, quilts, tools and toys, a family in summer clothes looking at a table, an old truck parked on the grass',
	en_b1_1_read_portlands: 'a coin spinning in the air above the open palm of a man in an old-fashioned 1840s coat, a second man in a hat watching it, a muddy riverbank with tall fir trees and a small wooden cabin behind them',
	en_b1_1_listen_first_day: 'a bright open office where a smiling woman shows a nervous young man his desk with a laptop and a plant, a coffee machine and a few coworkers at their desks in the background',
	en_b1_1_read_library: 'a bright public library room where a librarian hands a young man a cordless drill across the counter, shelves of toolboxes, cake pans and a sewing machine behind them, a boy with a small telescope',
	en_b1_1_listen_golf_balls: 'a diver in a black wetsuit and mask rising from the green water of a golf-course pond holding a mesh bag full of white golf balls, a green fairway and a palm tree behind, a small white boat at the edge of the pond',
	en_b1_1_read_niagara: 'the bare, dry rock cliff of a waterfall with no water falling over it, two small visitors on a wooden viewing platform pointing at it, a second big waterfall still pouring far away under a blue sky',
	en_b1_1_listen_delay: 'a crowded airport gate with rows of blue chairs, a woman with a small suitcase talking to a man holding a paper cup of coffee, a large window showing airplanes on the runway at dusk'
};
