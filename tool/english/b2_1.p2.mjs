// English B2.1 · Turning points, second half (see BRIEF_B2.md). Compact authoring: lib.mjs.
import { fill, read, listen, cloze, dictation, repeat, converse, write, hunt, spots, rule, people, pairs } from './lib.mjs';

const EXAM_READ = `Leer un texto largo sobre un hecho histórico, entender lo que se dice entre líneas y contestar preguntas de detalle y de inferencia es una tarea habitual de una prueba de lectura de nivel intermedio alto, y lo que haces al leer un artículo de revista.`;
const EXAM_LISTEN = `Seguir una conversación natural con varias voces, captar las cifras y entender la actitud de cada hablante es una tarea típica de comprensión oral de nivel intermedio alto, y lo que necesitas en una llamada o en la radio.`;

export const quizzes = [
	fill('en_b2_1_money', 'Money and the bank', {
		covers: ['enb21.money'],
		hook: `En español «no me alcanza» no tiene una traducción palabra por palabra, y «deber» sirve para una deuda y para una obligación. En inglés cada idea del dinero tiene su palabra: I can't afford it, I owe you, I must go.`,
		intro: `Este vocabulario sirve para hablar de la vida real: pedir un préstamo, entender una hipoteca, hacer un presupuesto. Las palabras se ordenan en cinco ideas: lo que gastas (afford, a budget, rent), lo que te prestan o debes (a loan, a mortgage, a debt, interest, owe), lo que ahorras (save up), lo que ganas y pagas al gobierno (a raise, taxes) y la diferencia entre borrow y lend. Ya conoces el unreal present (it's time we…, I'd rather…): aquí lo ves donde más se usa, en una conversación sobre dinero.`,
		recall: [`Ya sabes salary, wage, rent y I'd rather we saved.`, `Hoy: afford, a loan, a mortgage, a debt, interest, owe, save up, a raise, taxes, a budget.`],
		tips: [
			rule(`Afford, loan, mortgage, debt`, `Afford significa «poder pagar»: va siempre con can, can't o could, y después un nombre o to + verbo: I can't afford a new car; we can't afford to travel. Nunca «I don't afford». A loan es un préstamo del banco; a mortgage, la hipoteca (un préstamo largo para comprar casa); a debt, la deuda, y se pronuncia /det/: la b no suena.`, [[`She took out a loan to start her bakery.`, `Pidió un préstamo para abrir su panadería.`, `took out a loan`], [`They can't afford to buy a house, so they rent.`, `No les alcanza para comprar una casa, así que alquilan.`, `can't afford to buy`]], [`We can't ____ a bigger apartment on one salary.`, `afford`, `spend / earn`, `Afford va con can't: poder pagar algo.`], { trap: `El español dice «no me alcanza» y muchos escriben «I don't reach» o «it doesn't reach me». En inglés: I can't afford it.`, visual: pairs(`en español`, `en inglés`, [[`no me alcanza`, `I can't afford it`], [`un préstamo`, `a loan`], [`una hipoteca`, `a mortgage`], [`una deuda`, `a debt (la b no suena)`]], `Cuatro palabras del banco.`) }),
			rule(`Interest, owe, save up`, `Interest es el interés: lo que pagas por un préstamo o ganas con tus ahorros. En este sentido no lleva plural: pay interest, earn interest. Owe significa «deber» dinero: She owes the bank money. No lo confundas con own (ser dueño) ni con must (la obligación de hacer algo). Save up es ahorrar para algo concreto: save up for a trip, save up to buy a car.`, [[`You earn a little interest when you keep money in a savings account.`, `Ganas un poco de interés cuando guardas dinero en una cuenta de ahorros.`, `earn a little interest`], [`She owes the bank twenty thousand dollars.`, `Le debe veinte mil dólares al banco.`, `owes`]], [`Mi hermano me debe cien dólares: My brother ____ me a hundred dollars.`, `owes`, `owns / must`, `Deber dinero se dice owe; own es ser dueño y must es una obligación.`], { visual: pairs(`quieres decir`, `inglés`, [[`debo dinero a Ana`, `I owe Ana money`], [`soy dueño de una casa`, `I own a house`], [`debo irme`, `I must go`], [`ahorro para un viaje`, `I'm saving up for a trip`]], `Tres «deber» y un «ahorrar».`) }),
			rule(`A raise, salary, taxes, a budget`, `A raise es un aumento de sueldo (en inglés británico: a pay rise). Salary es el sueldo fijo; wage, el pago por hora. Taxes (casi siempre en plural) son los impuestos: pay taxes, income taxes. A budget es el presupuesto: make a budget, stay within budget; on a tight budget es «con poco dinero para gastar».`, [[`She asked her boss for a raise after two years.`, `Pidió un aumento de sueldo a su jefe después de dos años.`, `a raise`], [`Every spring, Americans have to file their income taxes.`, `Cada primavera, los estadounidenses tienen que presentar su declaración de impuestos.`, `income taxes`]], [`She works hard and hopes to get a ____ next year.`, `raise`, `rent / tax`, `A raise = un aumento de sueldo; rent es el alquiler y tax, un impuesto.`], { visual: pairs(`inglés`, `español`, [[`a raise`, `un aumento de sueldo`], [`a salary`, `un sueldo fijo anual`], [`a wage`, `un pago por hora`], [`taxes`, `impuestos (plural)`]], `Lo que ganas y lo que pagas al gobierno.`) }),
			rule(`Rent o mortgage`, `Si vives en una casa que no es tuya, pagas rent al landlord (en México, «renta»; en otros países, «alquiler»). Si la compraste con un préstamo, pagas un mortgage al banco, y cada pago te acerca a ser el dueño. El primer pago grande es el down payment (el enganche o pago inicial). Y recuerda: tú borrow (pides prestado) y la otra persona lend (presta).`, [[`Renters send their payment to the landlord; owners send theirs to the bank.`, `Los inquilinos mandan su pago al casero; los dueños, al banco.`, `landlord`], [`She had to save a down payment of ten thousand dollars first.`, `Primero tuvo que ahorrar un enganche de diez mil dólares.`, `down payment`]], [`Mi vecino quiere pedirme dinero prestado: My neighbor wants to ____ money from me.`, `borrow`, `lend / owe`, `Pedir prestado = borrow; la persona que presta usa lend.`], { visual: { kind: `bracket`, columns: [`idea`, `rent`, `mortgage`], hot: [1, 2], caption: `Dos formas de tener dónde vivir.`, rows: [{ cells: [`pagas a`, `the landlord`, `the bank`], en: `al casero / al banco` }, { cells: [`la casa es`, `de otra persona`, `tuya, poco a poco`], en: `de quién es` }, { cells: [`el primer pago`, `a deposit`, `a down payment`], en: `depósito / enganche` }] } })
		],
		remember: [`Afford va con can / can't: I can't afford it. Owe = deber dinero; own = ser dueño.`, `Rent al casero, mortgage al banco. Borrow = pedir prestado; lend = prestar. Interest y taxes: sin «a».`],
		vocab: `a loan = préstamo
a mortgage = hipoteca
a debt = deuda
interest = interés
a budget = presupuesto
a raise = aumento de sueldo
taxes = impuestos
a landlord = casero, dueño de la casa
a down payment = enganche, pago inicial
an expense = gasto
to owe = deber (dinero)
to borrow = pedir prestado`,
		table: { columns: [`palabra`, `significa`, `ejemplo`], rows: [[`afford`, `poder pagar`, `I can't afford a car.`], [`a loan / a mortgage`, `préstamo / hipoteca`, `a thirty-year mortgage`], [`owe`, `deber dinero`, `I owe you ten dollars.`], [`save up`, `ahorrar para algo`, `save up for a trip`], [`a raise`, `aumento de sueldo`, `I got a raise.`], [`borrow / lend`, `pedir prestado / prestar`, `Can you lend me ten dollars?`]] },
		context: [`We can't afford a bigger place on one salary, so we made a budget. We pay rent to our landlord, and we are saving up for a down payment. I owe my brother some money, but I'll pay him back when I get a raise.`, `No nos alcanza para un lugar más grande con un solo sueldo, así que hicimos un presupuesto. Pagamos renta a nuestro casero y estamos ahorrando para un enganche. Le debo dinero a mi hermano, pero se lo devolveré cuando me den un aumento.`],
		mistakes: [[`I don't afford a new phone.`, `I can't afford a new phone.`, `Afford va con can / can't / could, no con do / don't.`], [`The interests are very high.`, `The interest is very high.`, `En este sentido interest no lleva plural: the interest is high.`], [`I have a debt with my brother.`, `I owe my brother money.`, `«Tengo una deuda con» se dice I owe… o I'm in debt to…`]],
		s: `Rents downtown are so high that most nurses can't ____ to live there. | afford | spend, cost, earn | Los alquileres del centro son tan altos que la mayoría de las enfermeras no puede permitirse vivir ahí. | Can't ____ to + verbo: afford. Spend, cost y earn no se usan así.
He took out a student ____ to pay for college, and he will repay it over ten years. | loan | budget, raise, salary | Pidió un préstamo estudiantil para pagar la universidad y lo devolverá en diez años. | Lo que pides al banco y devuelves poco a poco: a loan.
The bank charges five percent ____ on the loan, so you repay more than you borrowed. | interest | rent, budget, raise | El banco cobra un cinco por ciento de interés por el préstamo, así que devuelves más de lo que pediste. | El dinero extra que pagas por un préstamo: interest.
We bought our house with a thirty-year ____, and we still owe the bank a lot. | mortgage | raise, budget, receipt | Compramos la casa con una hipoteca a treinta años y todavía le debemos mucho al banco. | Un préstamo largo para comprar una casa: a mortgage.
I ____ my sister fifty dollars for the concert tickets, so I'll pay her back on Friday. | owe | own, lend, borrow | Le debo cincuenta dólares a mi hermana por los boletos del concierto, así que se los devuelvo el viernes. | «Pagar de vuelta» indica una deuda: owe + persona + dinero.
Marcus is ____ for a used motorcycle. He puts away fifty dollars every week. | saving up | giving up, putting off, spending out | Marcus está ahorrando para una moto usada. Aparta cincuenta dólares cada semana. | Apartar dinero para algo concreto: save up for.
My boss said I'll get a ____ in January, so my salary will go up. | raise | tax, loan, bill | Mi jefe dijo que recibiré un aumento en enero, así que subirá mi sueldo. | Un aumento de sueldo: a raise.
Everyone has to pay ____ on what they earn, and the money pays for roads and schools. | taxes | tips, loans, bills | Todos tienen que pagar impuestos por lo que ganan, y ese dinero paga carreteras y escuelas. | Lo que se paga al gobierno: taxes.
We are on a tight ____, so we eat out only once a month. | budget | mortgage, salary, interest | Tenemos un presupuesto muy ajustado, así que comemos fuera solo una vez al mes. | On a tight budget = con poco dinero para gastar.
I don't own my apartment. Every month I pay twelve hundred dollars in ____ to my landlord. | rent | mortgage, tax, interest | No soy dueño de mi apartamento. Cada mes pago mil doscientos dólares de renta a mi casero. | Al landlord se le paga rent; al banco, mortgage.
Our ____ is selling the building where we rent, so we may have to move. | landlord | tenant, lender, coworker | Nuestro casero vende el edificio donde alquilamos, así que quizá tengamos que mudarnos. | El dueño de la casa que alquilas: landlord.
She is still paying off a credit card ____ of almost five thousand dollars. | debt | tax, raise, budget | Todavía está pagando una deuda de tarjeta de crédito de casi cinco mil dólares. | Lo que debes: a debt (la b no se pronuncia).
He earns a good ____ as an engineer: more than ninety thousand dollars a year. | salary | rent, tax, loan | Gana un buen sueldo como ingeniero: más de noventa mil dólares al año. | Lo que ganas al año por tu trabajo: a salary.
To buy the house, they first had to pay twenty percent of its price as a ____. | down payment | interest, receipt, rent | Para comprar la casa, primero tuvieron que pagar el veinte por ciento de su precio como enganche. | El primer pago al comprar una casa: a down payment.
I'm trying to ____ money by cooking at home instead of ordering takeout. | save | spend, owe, borrow | Intento ahorrar dinero cocinando en casa en lugar de pedir comida para llevar. | Guardar dinero en vez de gastarlo: save.
He lost his job last year, so he had to ____ money from his parents to pay the rent. | borrow | lend, owe, earn | Perdió su trabajo el año pasado y tuvo que pedir dinero prestado a sus padres para pagar la renta. | «From his parents» indica quién presta: él es quien lo borrow.
I can ____ you ten dollars until Friday, but please pay me back. | lend | borrow, owe, rent | Te puedo prestar diez dólares hasta el viernes, pero devuélvemelos, por favor. | Tú das el dinero: lend. El que lo recibe: borrow.
The restaurant added a twenty percent ____ to the bill, and that money goes to the server. | tip | tax, loan, budget | El restaurante añadió una propina del veinte por ciento a la cuenta, y ese dinero va al mesero. | El dinero por el servicio: a tip.
Rent, food and gas are my biggest monthly ____. | expenses | incomes, savings, wages | La renta, la comida y la gasolina son mis mayores gastos mensuales. | Lo que gastas cada mes: expenses.
After paying all my bills, I have almost nothing ____ at the end of the month. | left | rest, other, free | Después de pagar todas mis cuentas, casi no me queda nada a fin de mes. | Lo que queda: nothing left.`
	}),
	fill('en_b2_1_health', 'Health and the body', {
		covers: ['enb21.health'],
		hook: `En español «tengo un resfriado» y «tengo frío» llevan el mismo verbo, pero en inglés no: I have a cold es un resfriado, I'm cold es «tengo frío». Y la «receta» del médico es una prescription, no una recipe.`,
		intro: `Aquí está el vocabulario de una visita al médico, del primer síntoma al seguro. Las palabras se agrupan en cuatro ideas: lo que sientes (symptoms, a fever, a cough, dizzy), lo que te dan (a prescription, medication, side effects, a shot), el sistema (an appointment, a check-up, insurance, the ER) y las lesiones (a sprain, a cast, stitches). Cuidado con los falsos amigos: appointment es una cita médica, no una cita romántica; blood pressure es la presión arterial, no «tension». En Estados Unidos urgencias se dice the ER (the emergency room).`,
		recall: [`Ya sabes have a headache, take medicine y the doctor.`, `Hoy: symptoms, a prescription, side effects, recover, a check-up, insurance, a sprain, allergic to, the ER.`],
		tips: [
			rule(`Síntomas: have, no «be»`, `Para decir que algo te duele o que estás enfermo, el inglés usa have: I have a headache, a sore throat, a fever, a cough. Para sentir algo se usa feel: I feel dizzy (mareado). Cuidado: I have a cold es «tengo un resfriado», pero I'm cold es «tengo frío». Todo lo que notas es un symptom.`, [[`She has a fever and a bad cough.`, `Tiene fiebre y una tos fuerte.`, `has a fever`], [`He felt weak after two days in bed.`, `Se sintió débil después de dos días en cama.`, `felt weak`]], [`Tengo un resfriado: I ____ a cold.`, `have`, `am / feel`, `Un resfriado se tiene: I have a cold. I'm cold es «tengo frío».`], { trap: `El español dice «estoy resfriado» y «tengo frío». En inglés I have a cold (enfermedad) frente a I'm cold (temperatura): son distintos.`, visual: pairs(`español`, `inglés`, [[`me duele la cabeza`, `I have a headache`], [`tengo un resfriado`, `I have a cold`], [`tengo frío`, `I'm cold`], [`me siento mareado`, `I feel dizzy`]], `Cuatro formas de decir cómo estás.`) }),
			rule(`Tratamiento: prescription, side effects, recover`, `La receta médica es a prescription (a recipe es la receta de cocina). Los medicamentos son medication o medicine (incontable). Side effects son los efectos secundarios, no «secondary effects». Y recover from significa recuperarse de una enfermedad. En Estados Unidos la farmacia es a pharmacy o a drugstore.`, [[`The pharmacist asked for my prescription.`, `La farmacéutica me pidió la receta.`, `prescription`], [`It took him a month to recover from the surgery.`, `Le tomó un mes recuperarse de la cirugía.`, `recover from`]], [`La receta del médico es la ____.`, `prescription`, `recipe / receipt`, `Una receta médica: prescription. Recipe es de cocina; receipt, el recibo.`], { visual: pairs(`en español`, `en inglés`, [[`la receta del médico`, `a prescription`], [`la receta de cocina`, `a recipe`], [`el recibo`, `a receipt`], [`los efectos secundarios`, `side effects`]], `Tres palabras que se parecen.`) }),
			rule(`El sistema: appointment, check-up, insurance, ER`, `Una cita con el médico es an appointment (a date es una cita romántica). Una revisión de rutina es a check-up. Insurance es el seguro médico, y casi todos los estadounidenses lo pagan con su trabajo. The ER (emergency room) es urgencias: se va por un accidente o un dolor fuerte, no por un resfriado.`, [[`I have an appointment with the dentist at ten.`, `Tengo cita con el dentista a las diez.`, `an appointment`], [`Her insurance doesn't cover dental work.`, `Su seguro no cubre el trabajo dental.`, `insurance`]], [`Una revisión de rutina se llama a ____.`, `check-up`, `cast / date`, `Una revisión de rutina: a check-up.`]),
			rule(`Lesiones: sprain, cast, stitches, allergic to`, `A sprain es un esguince (sprain your ankle). Si el hueso está roto, break: break your arm, y te ponen a cast (un yeso). Si la herida es profunda, te dan stitches (puntos). Y alérgico a se dice allergic to: allergic to peanuts, allergic to cats. El sustantivo es allergy: an allergy to dust.`, [[`She sprained her wrist when she fell off her bike.`, `Se torció la muñeca al caerse de la bicicleta.`, `sprained`], [`I'm allergic to cats, so I can't visit my aunt.`, `Soy alérgico a los gatos, así que no puedo visitar a mi tía.`, `allergic to`]], [`Soy alérgico al polen: I'm ____ pollen.`, `allergic to`, `allergic of / allergic for`, `Se dice allergic to.`], { visual: { kind: `bracket`, columns: [`lesión`, `qué pasó`, `qué te hacen`], hot: [0], caption: `Tres lesiones, de menos a más.`, rows: [{ cells: [`a sprain`, `un ligamento se estira`, `rest and ice`], en: `esguince: reposo y hielo` }, { cells: [`a broken bone`, `el hueso se rompe`, `a cast`], en: `hueso roto: yeso` }, { cells: [`a deep cut`, `la piel se abre`, `stitches`], en: `corte profundo: puntos` }] } })
		],
		remember: [`I have a cold (resfriado), I'm cold (frío). Prescription = receta médica; recipe = receta de cocina.`, `Appointment = cita médica. Allergic to. Sprain = esguince; cast = yeso; stitches = puntos.`],
		vocab: `a symptom = síntoma
a fever = fiebre
a cough = tos
a prescription = receta médica
a side effect = efecto secundario
a check-up = revisión médica
insurance = seguro
an appointment = cita
a sprain = esguince
a cast = yeso
a stitch = punto de sutura
the ER = urgencias`,
		table: { columns: [`palabra`, `significa`, `ejemplo`], rows: [[`a prescription`, `receta médica`, `a prescription for pills`], [`side effects`, `efectos secundarios`, `sleepiness is a side effect`], [`an appointment`, `cita médica`, `make an appointment`], [`a check-up`, `revisión de rutina`, `a yearly check-up`], [`a sprain / a cast`, `esguince / yeso`, `sprain your ankle`], [`allergic to`, `alérgico a`, `allergic to nuts`]] },
		context: [`I woke up with a fever and a sore throat, so I made an appointment. The doctor gave me a prescription and said the side effects are small. I'm allergic to one antibiotic, so I told her. It took a week to recover.`, `Me desperté con fiebre y dolor de garganta, así que pedí una cita. La doctora me dio una receta y dijo que los efectos secundarios son pequeños. Soy alérgico a un antibiótico, así que se lo dije. Tardé una semana en recuperarme.`],
		mistakes: [[`I am cold. I have to stay in bed.`, `I have a cold. I have to stay in bed.`, `Para la enfermedad se dice I have a cold; I'm cold es «tengo frío».`], [`The doctor gave me a recipe for the pills.`, `The doctor gave me a prescription for the pills.`, `La receta médica es prescription; recipe es la de cocina.`]],
		s: `The doctor gave me a ____ for an antibiotic, and I picked it up at the pharmacy. | prescription | receipt, recipe, appointment | El médico me dio una receta para un antibiótico y la recogí en la farmacia. | Una receta médica: prescription. Recipe es de cocina; receipt, el recibo.
I have a sore throat, a fever and a bad cough. Those are the ____ of the flu. | symptoms | treatments, injuries, allergies | Tengo dolor de garganta, fiebre y mucha tos. Son los síntomas de la gripe. | Lo que sientes cuando estás enfermo: symptoms.
Some pills can cause ____ such as sleepiness or a dry mouth. | side effects | prescriptions, check-ups, casts | Algunas pastillas pueden causar efectos secundarios, como sueño o la boca seca. | Efectos no buscados de un medicamento: side effects. Nunca «secondary effects».
It takes most people about two weeks to ____ from the flu. | recover | cure, remove, repair | A la mayoría de la gente le toma unas dos semanas recuperarse de la gripe. | Volver a estar sano: recover from.
I go to the dentist every year for a ____, even when nothing hurts. | check-up | cast, fever, stitch | Voy al dentista todos los años a una revisión, aunque no me duela nada. | Una revisión de rutina: a check-up.
She is ____ peanuts. One bite and her face swells up. | allergic to | allergic of, allergy to, allergic for | Es alérgica al maní (cacahuate). Un bocado y se le hincha la cara. | Se dice allergic to. Allergy to es el sustantivo (an allergy to peanuts).
The X-ray showed no broken bone. He just ____ his ankle playing basketball. | sprained | broke, cut, burned | La radiografía no mostró ningún hueso roto. Solo se torció el tobillo jugando baloncesto. | Un esguince, sin hueso roto: sprain. Break es romper un hueso.
She has no ____, so one night in the hospital cost her thousands of dollars. | insurance | prescription, symptom, appointment | No tiene seguro, así que una noche en el hospital le costó miles de dólares. | Lo que cubre los gastos médicos: insurance.
I'd like to make an ____ with Dr. Patel for Thursday morning. | appointment | invitation, exam, instruction | Quisiera hacer una cita con la doctora Patel para el jueves en la mañana. | Una cita médica: appointment. Date es una cita romántica o una fecha.
After the car accident, the ambulance took him straight to the ____. | ER / emergency room | pharmacy, gym, bakery | Después del accidente de carro, la ambulancia lo llevó directamente a urgencias. | Urgencias en Estados Unidos: the ER (the emergency room).
He broke his arm, so he has to wear a ____ for six weeks. | cast | prescription, symptom, thermometer | Se rompió el brazo, así que tiene que llevar un yeso seis semanas. | El yeso de un hueso roto: a cast.
The cut was deep, so the doctor closed it with six ____. | stitches | casts, shots, symptoms | La herida era profunda, así que el médico la cerró con seis puntos. | Los puntos de sutura: stitches.
Take your temperature. If you have a ____ above 102 degrees, call the doctor. | fever | cough, sprain, cast | Toma tu temperatura. Si tienes fiebre de más de 102 grados, llama al médico. | Temperatura alta: fever. (102 °F son unos 39 °C.)
I stayed in bed all weekend. I have a bad ____: my nose is running and I keep sneezing. | cold | cast, prescription, sprain | Me quedé en cama todo el fin de semana. Tengo un resfriado fuerte: me escurre la nariz y no dejo de estornudar. | Un resfriado: a cold. I'm cold es «tengo frío».
The pharmacist asked if I was taking any other ____ before she gave me the pills. | medication / medicine | doctors, symptoms, casts | La farmacéutica preguntó si tomaba algún otro medicamento antes de darme las pastillas. | Los remedios que tomas: medication o medicine, incontable.
I have a sore ____ and can hardly swallow. | throat | knee, elbow, heel | Me duele la garganta y casi no puedo tragar. | Tragar duele en la garganta: throat.
He felt ____ when he stood up too fast, and he had to sit down again. | dizzy | hungry, polite, noisy | Se sintió mareado al levantarse demasiado rápido y tuvo que volver a sentarse. | Mareado: dizzy.
The nurse took my blood ____ and said it was normal. | pressure | tension, stress, weight | La enfermera me tomó la presión arterial y dijo que era normal. | «Presión arterial» = blood pressure, no «tension».
I got a flu ____ at the pharmacy, and it took only five minutes. | shot / vaccine | cast, stitch, bite | Me puse la vacuna contra la gripe en la farmacia y tardó solo cinco minutos. | La vacuna se dice shot (en conversación) o vaccine.
Her cough got worse, so she made an appointment ____ a specialist. | with | of, at, by | Su tos empeoró, así que pidió una cita con un especialista. | Una cita con una persona: appointment with.`
	}),
	read('en_b2_1_read_hetty_green', 'Hetty Green, the richest woman who lived like she was poor', {
		covers: ['enb21.money', 'enb21.passive-reporting', 'enb21.participle-clauses', 'enb21.perfect-forms'],
		hook: `A finales del siglo XIX, la mujer más rica de Estados Unidos alquilaba cuartos baratos y vestía siempre de negro. Los periódicos la llamaban «la bruja de Wall Street». ¿Qué hay de verdad en las historias sobre ella?`,
		intro: `Este texto cuenta la vida de Hetty Green (1834–1916), una inversionista que heredó una fortuna y la hizo crecer. Es una biografía con una dificultad: muchas anécdotas sobre ella son leyendas, y el autor las trata con cuidado. Por eso verás el passive reporting (is said to have lent, was believed to be) y verbos como seems to have, que marcan lo que no es seguro. Lee una vez para el hilo de su vida y otra para distinguir los hechos de lo que «se dice». Varias preguntas piden leer entre líneas.`,
		tips: [
			rule(`Is said to, was believed to: lo que no es seguro`, `Cuando un texto cuenta algo que no está comprobado, usa el passive reporting: he is believed to have lived to ninety, the painting is thought to be old. Así el autor no afirma el hecho: lo cuenta como algo que se dice. Fíjate también en seems to, probably y some historians argue: avisan de que el dato es incierto.`, [[`He is believed to have lived to the age of ninety.`, `Se cree que vivió hasta los noventa años.`, `is believed to have lived`], [`The painting is thought to be five hundred years old.`, `Se piensa que el cuadro tiene quinientos años.`, `is thought to be`]], [`«She is said to have lent money» significa que…`, `se cuenta, pero no es seguro`, `es un hecho comprobado / ella lo negó`, `Is said to marca algo que se cuenta, no un hecho seguro.`], { visual: pairs(`el texto dice…`, `quiere decir…`, [[`is said to have lent`, `se cuenta que prestó`], [`was believed to be`, `se creía que era`], [`was estimated at`, `se calculaba en`], [`seems to have feared`, `parece que temía`]], `Cuatro formas de no afirmar del todo.`) }),
			rule(`Participle clauses: Having grown up…, Born in…`, `Para decir dos cosas con una sola frase, el texto usa participle clauses. Having + participio habla de algo ya terminado antes de la acción principal: Having read the contract twice, she signed it. Born in… equivale a «como nació en…»: Born in a small town, he moved to the city at eighteen. El sujeto de las dos partes es el mismo.`, [[`Having read the contract twice, she signed it.`, `Después de leer el contrato dos veces, lo firmó.`, `Having read`], [`Born in a small town, he moved to the city at eighteen.`, `Como nació en un pueblo pequeño, se mudó a la ciudad a los dieciocho.`, `Born in`]], [`____ the contract twice, she signed it.`, `Having read`, `Read having / Having reading`, `Una acción anterior y terminada: having + participio.`]),
			rule(`Leer entre líneas: lo que el autor opina`, `Un buen texto histórico no solo cuenta hechos: elige palabras. Una frase como a world that made little room for women da una opinión del autor sin decirlo como una regla. Pregúntate siempre: ¿quién habla?, ¿qué quiere que pienses?, ¿qué dato está comprobado y cuál no?`, [[`Some historians argue that she was treated unfairly.`, `Algunos historiadores sostienen que la trataron injustamente.`, `Some historians argue`], [`Many of the stories are probably exaggerated.`, `Muchas de las historias probablemente están exageradas.`, `probably exaggerated`]], [`«A world that made little room for women» es…`, `una opinión del autor`, `una cita de ella / un dato de un archivo`, `Es una valoración del autor sobre la época, no un dato medible.`])
		],
		vocab: `an heir = heredero
a fortune = fortuna
whaling = caza de ballenas
a bond = bono (de inversión)
a panic = pánico financiero
to inherit = heredar
plain = sencillo, sin adornos
to exaggerate = exagerar
a will = testamento
an investor = inversionista
cash = dinero en efectivo
a witch = bruja`,
		remember: [`Is said to / was believed to + infinitivo: lo que se cuenta, no lo seguro.`, `Having + participio: algo ya terminado. Seems to, probably, some historians argue: marcan lo incierto.`],
		exam: EXAM_READ,
		passageTitle: 'Hetty Green',
		text: `Hetty Green was born in 1834 in New Bedford, Massachusetts, a town that had grown rich on whaling. Her father taught her about money from an early age. When he and an aunt died in 1865, she inherited a large fortune.

Most heirs would have spent it. Green did the opposite. Having grown up talking about business, she invested carefully, mostly in railroad bonds and real estate, and she always kept a lot of cash. During the financial panic of 1907, when banks were short of money, she is said to have lent money to the city of New York.

By 1900 she was believed to be the richest woman in the United States, and when she died in 1916, her fortune was estimated at 100 million dollars or more. Yet she dressed in plain black clothes, rented cheap rooms in Brooklyn and Hoboken, New Jersey, and did much of her business from a corner of a New York bank. Reporters called her the "Witch of Wall Street," and dozens of stories about her spread. Many of them are probably exaggerated, so historians are careful: it is hard to know which ones are true.

Why did she live that way? Nobody knows for sure. She seems to have feared being cheated. As a young woman she had spent years in court over her aunt's will, and she trusted very few people after that. Others say she simply disliked showy spending. Whatever the reason, she kept the same habits all her life.

Today historians see her differently. She was one of the very few women of her time who worked in finance, and she did it in a world that made little room for women. Her wealth began as an inheritance, but it was her own judgment that made it grow. Some historians argue that a man with the same habits would have been called a clever investor, not a witch.`,
		tr: `Hetty Green nació en 1834 en New Bedford, Massachusetts, un pueblo que se había hecho rico con la caza de ballenas. Su padre le enseñó a manejar el dinero desde pequeña. Cuando él y una tía murieron en 1865, heredó una gran fortuna.

La mayoría de los herederos la habría gastado. Green hizo lo contrario. Como había crecido hablando de negocios, invirtió con cuidado, sobre todo en bonos de ferrocarriles y en bienes raíces, y siempre tenía mucho dinero en efectivo. Durante el pánico financiero de 1907, cuando los bancos andaban cortos de dinero, se dice que le prestó dinero a la ciudad de Nueva York.

Hacia 1900 se creía que era la mujer más rica de Estados Unidos, y cuando murió en 1916 su fortuna se calculaba en 100 millones de dólares o más. Sin embargo, vestía ropa negra sencilla, alquilaba cuartos baratos en Brooklyn y en Hoboken, Nueva Jersey, y hacía gran parte de sus negocios desde un rincón de un banco de Nueva York. Los reporteros la llamaban «la bruja de Wall Street» y se difundieron decenas de historias sobre ella. Muchas probablemente están exageradas, así que los historiadores son cuidadosos: es difícil saber cuáles son ciertas.

¿Por qué vivía así? Nadie lo sabe con seguridad. Parece que temía que la engañaran. De joven había pasado años en los tribunales por el testamento de su tía y, después de eso, confiaba en muy poca gente. Otros dicen que simplemente le disgustaba gastar para presumir. Fuera cual fuera el motivo, mantuvo los mismos hábitos toda su vida.

Hoy los historiadores la ven de otra manera. Fue una de las poquísimas mujeres de su época que trabajaron en las finanzas, y lo hizo en un mundo que dejaba poco lugar a las mujeres. Su riqueza empezó como una herencia, pero fue su propio criterio lo que la hizo crecer. Algunos historiadores sostienen que a un hombre con los mismos hábitos lo habrían llamado un inversionista inteligente, no una bruja.`,
		q: `Where was Hetty Green born? | in Brooklyn | in Hoboken, New Jersey | *in New Bedford, Massachusetts || «Hetty Green was born in 1834 in New Bedford, Massachusetts…» || ¿Dónde nació Hetty Green?
What had made her hometown rich? | *whaling | farming | railroads || «…a town that had grown rich on whaling.» || ¿Qué había enriquecido a su pueblo natal?
What happened in 1865? | She got married. | She opened a bank. | *She inherited a large fortune. || «When he and an aunt died in 1865, she inherited a large fortune.» || ¿Qué pasó en 1865?
What did Green do with her money? | *She invested it carefully and kept a lot of cash. | She spent it quickly. | She gave it to the poor. || «Green did the opposite… she invested carefully… and she always kept a lot of cash.» || ¿Qué hizo Green con su dinero?
What was her fortune estimated at when she died? | about one million dollars | *at least 100 million dollars | about one billion dollars || «…her fortune was estimated at 100 million dollars or more.» || ¿En cuánto se calculaba su fortuna cuando murió?
Where did she live? | *in cheap rented rooms | in a large mansion | in a hotel in Boston || «…rented cheap rooms in Brooklyn and Hoboken, New Jersey…» || ¿Dónde vivía?
What does the writer say about the many stories about Green? | They are all true. | They were written by her family. | *Many are probably exaggerated. || «Many of them are probably exaggerated…» || ¿Qué dice el autor de las muchas historias sobre Green?
Why does the writer say «She is said to have lent money to the city of New York»? | The writer was there. | *The fact is not completely certain. | The city refused the money. || «Is said to have» presenta algo que se cuenta, no un hecho comprobado. || ¿Por qué el autor escribe «She is said to have lent…»?
What does the writer say about why she lived so simply? | She was very poor. | She wanted to hide from reporters. | *Nobody knows for sure. || «Why did she live that way? Nobody knows for sure.» || ¿Qué dice el autor de por qué vivía con tanta sencillez?
What does «She seems to have feared being cheated» show? | The writer is certain. | *The writer is making a careful guess. | Green wrote it herself. || «Seems to have» expresa una suposición prudente, no un dato. || ¿Qué muestra «She seems to have feared being cheated»?
What probably made her trust so few people? | *years in court over her aunt's will | losing her money in a bank | a robbery in Brooklyn || «…she had spent years in court over her aunt's will, and she trusted very few people after that.» || ¿Qué probablemente la hizo confiar en tan poca gente?
What does «a world that made little room for women» mean? | There were no banks in her town. | Women did not want to work. | *Business was mostly a men's world. || Es una valoración del autor: en las finanzas de entonces casi no había mujeres. || ¿Qué significa «a world that made little room for women»?
According to the last paragraph, why did her wealth grow? | *because of her own judgment | because of a lucky inheritance only | because of her husband || «…it was her own judgment that made it grow.» || Según el último párrafo, ¿por qué creció su riqueza?
What would some historians say about a man with her habits? | He would have lost his money. | *He would have been called a clever investor. | He would also have been called a witch. || «…a man with the same habits would have been called a clever investor, not a witch.» || ¿Qué dirían algunos historiadores de un hombre con sus hábitos?`
	}),
	listen('en_b2_1_listen_budget', 'Two roommates make a budget', {
		covers: ['enb21.money', 'enb21.unreal-present', 'enb21.vocabulary'],
		hook: `El casero ha subido la renta sesenta dólares. Dos compañeros de departamento se sientan a mirar los números: tarjetas, préstamos, comida a domicilio y un viaje que quieren hacer.`,
		intro: `Una conversación entre dos compañeros de departamento, Kim y Leo, que hacen un presupuesto mensual. Oirás cifras (fourteen hundred, eighteen percent), el vocabulario del dinero (owe, interest, a loan, a raise, save up, afford) y el unreal present: it's time we sat down, I'd rather we didn't move, you talk as if you never order pizza. Escucha una vez para saber qué problema tienen y otra para apuntar las cantidades y quién debe qué a quién. Algunas preguntas piden entender lo que no dicen en voz alta.`,
		tips: [
			rule(`Cifras y porcentajes`, `En una conversación sobre dinero oyes muchas cifras. Twelve hundred es 1200 (se dice así en inglés hablado); a hundred and fifty, 150; twenty-two percent, 22 %. Cuidado con los pares que suenan casi igual: thirteen (acento al final) y thirty (acento al principio). Apunta cada cifra con su motivo: rent, interest, takeout.`, [[`A used car costs twelve hundred dollars.`, `Un carro usado cuesta mil doscientos dólares.`, `twelve hundred`], [`This loan charges twenty-two percent interest.`, `Este préstamo cobra un veintidós por ciento de interés.`, `twenty-two percent`]], [`«Twelve hundred dollars» son…`, `1200 dólares`, `120 dólares / 12 000 dólares`, `Twelve hundred = 12 × 100 = 1200.`], { visual: pairs(`oyes…`, `escribes…`, [[`twelve hundred`, `1200`], [`a hundred and fifty`, `150`], [`twenty-two percent`, `22 %`], [`thirty / thirteen`, `30 / 13 (el acento cambia)`]], `Cifras del presupuesto.`) }),
			rule(`It's time we…, I'd rather we…, as if`, `Las frases del unreal present usan el pasado para hablar del presente: It's time we sat down (ya es hora de que nos sentemos), I'd rather we didn't move (preferiría que no nos mudáramos), you talk as if you never order pizza (hablas como si nunca pidieras). El pasado no es pasado: expresa algo que quieres, o que no es verdad.`, [[`It's high time we looked at the numbers.`, `Ya es hora de que miremos los números.`, `It's high time we looked`], [`I'd rather you paid me back on Friday.`, `Preferiría que me devolvieras el dinero el viernes.`, `I'd rather you paid`]], [`«I'd rather we didn't move» expresa…`, `una preferencia sobre el presente`, `algo que pasó ayer / una orden`, `I'd rather + sujeto + pasado = preferencia sobre ahora o el futuro.`]),
			rule(`Quién debe a quién`, `En un presupuesto el dinero va de una persona a otra. Escucha el verbo: owe (debe), pay back (devuelve), borrow (pide prestado), lend (presta), save up (ahorra). Un truco: pregúntate quién tiene el dinero ahora y quién lo espera. Y cuidado con los condicionales: unless we save up = «a menos que ahorremos».`, [[`I owe the dentist two hundred dollars.`, `Le debo doscientos dólares al dentista.`, `owe the dentist`], [`We can't buy a sofa unless we save up.`, `No podemos comprar un sofá a menos que ahorremos.`, `unless we save up`]], [`«I owe you thirty dollars» quiere decir que…`, `tú vas a recibir treinta dólares de mí`, `tú me debes treinta dólares / tengo treinta dólares para ti ahora`, `I owe you: yo te debo a ti.`])
		],
		vocab: `a budget = presupuesto
utilities = servicios (luz, agua, gas)
groceries = compras del supermercado
a credit card = tarjeta de crédito
an interest rate = tasa de interés
takeout = comida para llevar
an electric bill = recibo de la luz
a savings account = cuenta de ahorros
a spreadsheet = hoja de cálculo
a trip = viaje
to pay off = terminar de pagar
to put away = apartar, guardar`,
		remember: [`Cifras: twelve hundred = 1200. Apunta cada una con su motivo.`, `It's time we + pasado, I'd rather we + pasado, as if + pasado: el pasado expresa algo que quieres o que no es real.`],
		exam: EXAM_LISTEN,
		speakers: { Kim: 'female', Leo: 'male' },
		passageTitle: 'Two roommates make a budget',
		text: `Leo: Okay, it's time we sat down and looked at our budget. The landlord just raised the rent by sixty dollars.
Kim: I saw the email. I'd rather we didn't move, though. I really like this neighborhood.
Leo: Me too. So let's see where the money goes. Rent is fourteen hundred, utilities about one hundred and fifty, and groceries around four hundred.
Kim: And my credit card. I still owe them almost two thousand dollars, and the interest is eighteen percent.
Leo: Eighteen percent? That's terrible. Have you thought about a loan with a lower rate to pay it off?
Kim: I asked at my bank. They'd charge twelve percent. It's better, but I'd rather pay the card off slowly than sign another loan.
Leo: Fair enough. What about takeout? We spend almost two hundred dollars a month on delivery. If we cut back on that, we could cover the rent increase.
Kim: You talk as if you never order pizza yourself.
Leo: I know, I know. I'll cook more. Oh, and I owe you forty dollars for the electric bill.
Kim: Right, thanks. And some good news: I'm getting a raise in March, about two hundred dollars a month before taxes.
Leo: That's great, but let's not count it until it's in the bank.
Kim: Agreed. Now, what about the trip to Mexico in August?
Leo: I want to go, but we can't afford it unless we save up. If we each put away fifty dollars a week, we'll have enough by summer.
Kim: Let's open a separate savings account for the trip, so we aren't tempted to spend the money.
Leo: Deal. I'll make a spreadsheet tonight.`,
		tr: `Leo: Bueno, ya es hora de que nos sentemos a revisar nuestro presupuesto. El casero acaba de subir la renta sesenta dólares.
Kim: Vi el correo. Yo preferiría que no nos mudáramos, la verdad. Me gusta mucho este barrio.
Leo: A mí también. Entonces veamos adónde va el dinero. La renta son mil cuatrocientos, los servicios unos ciento cincuenta y la comida del súper, unos cuatrocientos.
Kim: Y mi tarjeta de crédito. Todavía les debo casi dos mil dólares y el interés es del dieciocho por ciento.
Leo: ¿Dieciocho por ciento? Es terrible. ¿Has pensado en un préstamo con una tasa más baja para pagarla?
Kim: Pregunté en mi banco. Me cobrarían un doce por ciento. Es mejor, pero prefiero pagar la tarjeta poco a poco que firmar otro préstamo.
Leo: Tienes razón. ¿Y la comida para llevar? Gastamos casi doscientos dólares al mes en pedidos a domicilio. Si recortamos eso, podríamos cubrir el aumento de la renta.
Kim: Hablas como si tú nunca pidieras pizza.
Leo: Ya sé, ya sé. Cocinaré más. Ah, y te debo cuarenta dólares del recibo de la luz.
Kim: Cierto, gracias. Y una buena noticia: me van a dar un aumento en marzo, unos doscientos dólares al mes antes de impuestos.
Leo: Qué bien, pero no lo contemos hasta que esté en el banco.
Kim: De acuerdo. Ahora, ¿qué pasa con el viaje a México en agosto?
Leo: Quiero ir, pero no podemos pagarlo a menos que ahorremos. Si cada uno aparta cincuenta dólares a la semana, tendremos suficiente para el verano.
Kim: Abramos una cuenta de ahorros aparte para el viaje, para no tener la tentación de gastar el dinero.
Leo: Trato hecho. Esta noche hago una hoja de cálculo.`,
		q: `Why do Leo and Kim need to make a budget? | *The rent has gone up. | Kim lost her job. | They want to buy a house. || «The landlord just raised the rent by sixty dollars.» || ¿Por qué necesitan hacer un presupuesto?
How much more is the rent now? | one hundred and fifty dollars | four hundred dollars | *sixty dollars || «…raised the rent by sixty dollars.» || ¿Cuánto más cuesta ahora la renta?
How much does Kim owe on her credit card? | *almost two thousand dollars | about two hundred dollars | about twelve hundred dollars || «I still owe them almost two thousand dollars…» || ¿Cuánto debe Kim en su tarjeta?
What is the interest rate on the card? | twelve percent | *eighteen percent | eight percent || «…the interest is eighteen percent.» || ¿Cuál es la tasa de interés de la tarjeta?
Why doesn't Kim take a loan at the bank? | *She prefers to pay the card off slowly. | The bank said no. | The rate would be higher. || «…I'd rather pay the card off slowly than sign another loan.» || ¿Por qué Kim no pide un préstamo en el banco?
What does Leo suggest they cut back on? | groceries | electricity | *takeout food || «What about takeout?… If we cut back on that…» || ¿En qué sugiere Leo recortar gastos?
What does Kim mean by «You talk as if you never order pizza yourself»? | Leo hates pizza. | *Leo also spends money on takeout. | Leo never eats at home. || Kim bromea: Leo habla como si él no gastara en comida a domicilio. || ¿Qué quiere decir Kim con «You talk as if you never order pizza yourself»?
What does Leo owe Kim? | the rent | two hundred dollars for pizza | *forty dollars for the electric bill || «I owe you forty dollars for the electric bill.» || ¿Qué le debe Leo a Kim?
When will Kim get a raise? | in January | *in March | in August || «I'm getting a raise in March…» || ¿Cuándo le darán un aumento a Kim?
Why does Leo say «let's not count it until it's in the bank»? | *The money is not certain until it arrives. | He doesn't like Kim's job. | The bank is closed in March. || Leo es prudente: un aumento prometido todavía no es dinero seguro. || ¿Por qué dice Leo «let's not count it until it's in the bank»?
Where do they want to go in August? | to Texas | to Canada | *to Mexico || «…what about the trip to Mexico in August?» || ¿Adónde quieren ir en agosto?
How much would each of them put away every week? | *fifty dollars | one hundred dollars | five hundred dollars || «If we each put away fifty dollars a week…» || ¿Cuánto apartaría cada uno por semana?
Why does Kim want a separate savings account? | to get a bigger loan | *to avoid spending the trip money | to pay the landlord || «…so we aren't tempted to spend the money.» || ¿Por qué quiere Kim una cuenta de ahorros aparte?
What will Leo do tonight? | cook dinner | *make a spreadsheet | call the landlord || «Deal. I'll make a spreadsheet tonight.» || ¿Qué hará Leo esta noche?`
	}),
	read('en_b2_1_read_year_without_summer', '1816, the year without a summer', {
		covers: ['enb21.passive-reporting', 'enb21.vocabulary', 'enb21.participle-clauses'],
		hook: `En junio de 1816 nevó en Nueva Inglaterra y el maíz se heló en pleno verano. Nadie sabía por qué. La causa estaba en un volcán, al otro lado del mundo, que había hecho erupción un año antes.`,
		intro: `Un episodio real: 1816, «el año sin verano». El texto sigue tres preguntas: qué vio la gente, qué creía y qué sabemos hoy. Por eso mezcla tiempos del pasado (had failed, had been replanted), el passive reporting (are known to have left) y frases de causa y efecto. Lee una vez para el orden de los hechos y otra para distinguir lo que la gente de entonces pensaba de lo que descubrieron los científicos mucho después. Algunas preguntas piden inferir lo que el autor no dice.`,
		tips: [
			rule(`Past perfect: lo que ya había pasado`, `Para contar una historia el texto usa el past perfect cuando un hecho ya había ocurrido antes de otro: By autumn the harvests had failed (antes de otoño); corn that had been replanted froze again (se había vuelto a plantar, y luego se heló). La forma had + participio ayuda a ordenar los hechos sin fechas.`, [[`By the time the snow fell, the farmers had already planted twice.`, `Cuando cayó la nieve, los agricultores ya habían sembrado dos veces.`, `had already planted`], [`The crops that had survived the frost died in July.`, `Los cultivos que habían sobrevivido a la helada murieron en julio.`, `had survived`]], [`By autumn the harvests ____ failed across the region.`, `had`, `were / have`, `Un hecho anterior a otoño: past perfect, had + participio.`], { visual: pairs(`primero (past perfect)`, `después (past simple)`, [[`the harvests had failed`, `prices climbed`], [`the volcano had erupted`, `the weather turned cold`], [`corn had been replanted`, `it froze again`], [`news had traveled slowly`, `nobody saw the link`]], `El pasado perfecto va antes del pasado simple.`) }),
			rule(`Creencias y datos: was believed, is known to have`, `El texto separa lo que la gente creía de lo que se sabe. Some people blamed… y Others feared… dan creencias de la época. Are known to have left es un dato comprobado, dicho con el passive reporting. Was believed to be y is thought to have son para lo que se creía o se cree, sin afirmarlo del todo. Distingue los dos tipos.`, [[`Thousands of families are known to have left New England.`, `Se sabe que miles de familias dejaron Nueva Inglaterra.`, `are known to have left`], [`The cold was believed to be a punishment.`, `Se creía que el frío era un castigo.`, `was believed to be`]], [`«Are known to have left» presenta algo…`, `que se sabe con seguridad`, `que solo se cree / que nadie sabe`, `Is known to indica un dato comprobado, no solo una creencia.`]),
			rule(`Causa y efecto: the real cause lay…, enough to`, `Una historia científica enlaza causas y consecuencias. The real cause lay on the other side of the world (la causa estaba…). Palabras como so, as a result y enough to… (suficiente para…) marcan la cadena. Busca el orden: volcán → ceniza → menos sol → cosechas perdidas.`, [[`The ash blocked some sunlight, so summers became colder.`, `La ceniza bloqueó parte de la luz solar, así que los veranos se volvieron más fríos.`, `so summers became colder`], [`A small change was enough to ruin the harvest.`, `Un cambio pequeño bastó para arruinar la cosecha.`, `enough to ruin`]], [`Un cambio pequeño pero suficiente: a small change that was ____ to ruin the harvest.`, `enough`, `too / very`, `Enough + to + verbo = suficiente para hacer algo.`], { visual: { kind: `moves`, caption: `La cadena de causas, en orden.`, moves: [{ label: `1815`, de: [`Tambora erupts`] }, { label: `Atmosphere`, de: [`ash and gas`] }, { label: `Sunlight`, de: [`less reaches the ground`] }, { label: `1816`, de: [`frost in June, failed harvests`] }] } })
		],
		vocab: `a harvest = cosecha
a crop = cultivo
frost = helada
a pond = estanque
grain = grano, cereal
a volcano = volcán
an eruption = erupción
ash = ceniza
a haze = neblina seca
a veil = velo
to blame = culpar
to reflect = reflejar`,
		remember: [`Past perfect (had failed) para lo que pasó antes de otro hecho.`, `Are known to have / was believed to: datos y creencias. Enough to + verbo = suficiente para.`],
		exam: EXAM_READ,
		passageTitle: 'The year without a summer',
		text: `In the spring of 1816, farmers in New England planted their crops as usual. Then the weather turned strange. In May, frost killed young plants. On June 6, snow fell in parts of New England and New York. In July and August, ice formed on ponds, and corn that had been replanted froze again. By autumn the harvests had failed across the region, and the price of grain was climbing. People began to call it "the year without a summer," and some called it "Eighteen Hundred and Froze to Death."

Nobody could say why. A dry haze hung in the sky, and the sun looked dim and red. Through the haze, dark spots became visible on the sun, and some people blamed them. Others feared it was a sign that the world was ending. Having watched their crops freeze twice, many farmers lost hope. Thousands of them are known to have left Vermont, New Hampshire and Massachusetts for western New York, the Midwest and farther west, where the land seemed better.

The real cause lay on the other side of the world. In April 1815, the volcano Mount Tambora, on the island of Sumbawa in what is now Indonesia, exploded in the largest eruption in recorded history. It killed many thousands of people there and threw enormous amounts of ash and sulfur gas high into the atmosphere. Winds carried this veil around the planet, and it reflected part of the sunlight back into space. Average temperatures fell by roughly one degree Fahrenheit, which sounds small but was enough to ruin a short growing season in a cold region.

Few people in 1816 made the connection. News from Indonesia traveled slowly, and almost nobody imagined that a volcano could change the weather thousands of miles away. Scientists linked the two events much later. Today the story is a reminder of how connected the planet is: an eruption in one place can empty farms in another.`,
		tr: `En la primavera de 1816, los agricultores de Nueva Inglaterra sembraron sus cultivos como siempre. Entonces el clima se volvió extraño. En mayo, la helada mató las plantas jóvenes. El 6 de junio nevó en partes de Nueva Inglaterra y de Nueva York. En julio y agosto se formó hielo en los estanques y el maíz que se había vuelto a sembrar se heló de nuevo. Al llegar el otoño las cosechas habían fracasado en toda la región y el precio del grano subía. La gente empezó a llamarlo «el año sin verano», y algunos lo llamaban «Mil ochocientos y muerto de frío».

Nadie sabía explicar por qué. Una neblina seca cubría el cielo y el sol se veía pálido y rojo. Entre la neblina se veían manchas oscuras en el sol y algunos las culpaban. Otros temían que fuera una señal del fin del mundo. Después de ver helarse sus cultivos dos veces, muchos agricultores perdieron la esperanza. Se sabe que miles de ellos dejaron Vermont, Nuevo Hampshire y Massachusetts para irse al oeste de Nueva York, al Medio Oeste y más allá, donde la tierra parecía mejor.

La verdadera causa estaba al otro lado del mundo. En abril de 1815, el volcán Tambora, en la isla de Sumbawa, en lo que hoy es Indonesia, hizo erupción en la mayor explosión de la historia registrada. Mató a muchos miles de personas allí y lanzó enormes cantidades de ceniza y de gas sulfuroso a la atmósfera. Los vientos llevaron este velo alrededor del planeta y reflejó parte de la luz del sol de vuelta al espacio. Las temperaturas medias bajaron aproximadamente un grado Fahrenheit, lo que parece poco pero bastó para arruinar una temporada de cultivo corta en una región fría.

Muy poca gente en 1816 hizo la conexión. Las noticias de Indonesia viajaban despacio y casi nadie imaginaba que un volcán pudiera cambiar el clima a miles de millas de distancia. Los científicos relacionaron los dos hechos mucho después. Hoy la historia nos recuerda lo conectado que está el planeta: una erupción en un lugar puede dejar vacías las granjas de otro.`,
		q: `When did the strange weather begin? | in the fall of 1815 | *in the spring of 1816 | in the winter of 1817 || «In the spring of 1816, farmers in New England planted their crops as usual. Then the weather turned strange.» || ¿Cuándo empezó el clima extraño?
What happened on June 6? | Ice formed on the ponds. | A hurricane hit the coast. | *Snow fell in parts of New England and New York. || «On June 6, snow fell in parts of New England and New York.» || ¿Qué pasó el 6 de junio?
What happened to the price of grain? | *It climbed. | It fell. | It stayed the same. || «…the price of grain was climbing.» || ¿Qué pasó con el precio del grano?
What did some people call the year? | «The Year of the Ice» | «Summer Never Came» | *«Eighteen Hundred and Froze to Death» || «…some called it "Eighteen Hundred and Froze to Death."» || ¿Cómo llamaban algunos a ese año?
What did some people blame for the cold? | *dark spots on the sun | the ocean | a comet || «…dark spots became visible on the sun, and some people blamed them.» || ¿A qué culpaban algunos del frío?
What did others fear? | a flood | *that the world was ending | a war || «Others feared it was a sign that the world was ending.» || ¿Qué temían otros?
Where did thousands of farmers go? | *to the Midwest and farther west | to the Atlantic coast | to Canada || «…for western New York, the Midwest and farther west…» || ¿Adónde fueron miles de agricultores?
Where is Mount Tambora? | in Japan | in Mexico | *on the island of Sumbawa, in Indonesia || «…Mount Tambora, on the island of Sumbawa in what is now Indonesia…» || ¿Dónde está el monte Tambora?
What did the volcano throw into the atmosphere? | only water | *ash and sulfur gas | smoke from forest fires || «…threw enormous amounts of ash and sulfur gas high into the atmosphere.» || ¿Qué lanzó el volcán a la atmósfera?
How did the «veil» make temperatures fall? | It trapped heat near the ground. | It stopped the wind. | *It reflected part of the sunlight into space. || «…it reflected part of the sunlight back into space.» || ¿Cómo hizo bajar las temperaturas el «velo»?
Why does the writer say a drop of one degree «sounds small but was enough»? | The drop was only in Vermont. | *A short growing season reacts to small changes. | The temperature fell much more than one degree. || Un cambio pequeño basta si la temporada de cultivo ya es corta: eso quiere decir «was enough to ruin». || ¿Por qué el autor dice que un grado «sounds small but was enough»?
Why did few people in 1816 connect the cold with Tambora? | *News was slow and almost nobody imagined a volcano could change the weather. | People did not care about the weather. | The volcano was too near. || «News from Indonesia traveled slowly, and almost nobody imagined…» || ¿Por qué casi nadie en 1816 relacionó el frío con el Tambora?
What does the writer suggest in the last sentence? | Volcanoes are very rare. | New England is the center of the world. | *Events far away can affect people's lives. || «…an eruption in one place can empty farms in another.» || ¿Qué sugiere el autor en la última frase?
Which sentence best describes the farmers' situation in 1816? | *They suffered without knowing the real cause. | They understood the cause but could not stop it. | They had expected the cold from news about Tambora. || Nadie conocía la causa: «Nobody could say why». || ¿Qué frase describe mejor la situación de los agricultores en 1816?`
	}),
	fill('en_b2_1_cities', 'Life in the city', {
		covers: ['enb21.cities', 'enb21.vocabulary'],
		hook: `El centro de una ciudad estadounidense se dice downtown, y las afueras son the suburbs. Quien viaja cada día a su trabajo hace a commute. En español todo eso es «el centro» y «las afueras», pero en inglés cada palabra tiene su uso.`,
		intro: `Las ciudades cambian, y el vocabulario para hablar de ellas sirve en las noticias y en las conversaciones: dónde vives (downtown, the suburbs, a neighborhood, a block), cómo te mueves (a commute, rush hour, a traffic jam, public transit), cómo cambia la vivienda (rent, a lease, affordable, gentrification, zoning) y cómo es el lugar (crowded, lively, noisy). Una trampa: traffic es incontable (the traffic is heavy), y en Nueva York «el metro» es the subway. Ya conoces las reglas de los lugares y de los números: hoy las usas para hablar de una ciudad real.`,
		recall: [`Ya sabes the city, a bus, a taxi y rent.`, `Hoy: downtown, the suburbs, a neighborhood, a commute, public transit, gentrification, zoning, crowded.`],
		tips: [
			rule(`Partes de la ciudad: downtown, suburbs, neighborhood, block`, `Downtown es el centro de la ciudad, donde están las oficinas y los negocios (en inglés británico: the city centre). The suburbs son las zonas residenciales alrededor, con casas y jardines. Un neighborhood es un barrio, con su propio carácter. Y a block es una cuadra: «a tres cuadras» se dice three blocks away.`, [[`The offices are downtown, but most workers live in the suburbs.`, `Las oficinas están en el centro, pero la mayoría de los empleados vive en las afueras.`, `downtown,the suburbs`], [`The pharmacy is three blocks from here.`, `La farmacia está a tres cuadras de aquí.`, `three blocks`]], [`El centro de la ciudad se dice ____.`, `downtown`, `inside-town / middle city`, `Downtown es el centro de la ciudad.`], { trap: `El español dice «en el centro» y muchos escriben «in the downtown». En inglés se dice downtown, sin the: I work downtown.`, visual: pairs(`en español`, `en inglés`, [[`el centro`, `downtown`], [`las afueras`, `the suburbs`], [`el barrio`, `the neighborhood`], [`la cuadra`, `the block`]], `Cuatro lugares de la ciudad.`) }),
			rule(`Moverse: commute, rush hour, public transit`, `A commute es el viaje diario de casa al trabajo, y también un verbo: I commute forty minutes each way. Rush hour es la hora pico, cuando todos viajan. Public transit (en inglés británico: public transport) agrupa autobuses, metro y trenes. En Nueva York el metro es the subway. Traffic es incontable: the traffic is heavy; un embotellamiento es a traffic jam.`, [[`I commute from the suburbs by train.`, `Viajo a diario desde las afueras en tren.`, `commute`], [`The roads are packed during rush hour.`, `Las carreteras están llenas en la hora pico.`, `rush hour`]], [`Vivo lejos y viajo todos los días a la ciudad: I ____ to the city every day.`, `commute`, `transit / trip`, `Commute es el verbo del viaje diario al trabajo.`], { visual: pairs(`inglés`, `español`, [[`a commute`, `el trayecto diario al trabajo`], [`rush hour`, `la hora pico`], [`a traffic jam`, `un embotellamiento`], [`public transit`, `el transporte público`]], `Cuatro palabras del tráfico.`) }),
			rule(`Vivienda: lease, affordable, gentrification, zoning`, `A lease es el contrato de alquiler. Affordable significa que la gente con un sueldo normal puede pagarlo: affordable housing. Gentrification es lo que pasa cuando un barrio se encarece porque llegan personas con más dinero y los vecinos de siempre se van. Zoning son las reglas de la ciudad sobre qué se puede construir en cada zona.`, [[`The city wants more affordable housing near the train station.`, `La ciudad quiere más vivienda asequible cerca de la estación de tren.`, `affordable housing`], [`Zoning rules decide where new buildings can go.`, `Las reglas de zonificación deciden dónde pueden ir los edificios nuevos.`, `Zoning rules`]], [`Un contrato de alquiler de doce meses se llama a one-year ____.`, `lease`, `loan / tenant`, `El contrato de alquiler: a lease.`]),
			rule(`Cómo describir una ciudad: crowded, lively, noisy`, `Crowded describe un lugar lleno de gente: a crowded bus. Es un adjetivo; el sustantivo es a crowd. Lively significa animado, lleno de vida; noisy, ruidoso; quiet, tranquilo. Cuidado: «lleno» es full, pero para un lugar con mucha gente se prefiere crowded. Después de be o de very va un adjetivo.`, [[`The market is crowded on weekends, but it is great fun.`, `El mercado está muy concurrido los fines de semana, pero es muy divertido.`, `crowded`], [`The street was too noisy for us to sleep.`, `La calle era demasiado ruidosa para que pudiéramos dormir.`, `too noisy`]], [`Vivo cerca de una autopista y por la noche hay mucho ruido: it's very ____.`, `noisy`, `noise / noises`, `Después de very va un adjetivo: noisy. Noise es el sustantivo.`], { visual: { kind: `bracket`, columns: [`sustantivo`, `adjetivo`], hot: [1], caption: `La misma idea, dos clases de palabra.`, rows: [{ cells: [`a crowd`, `crowded`], en: `gente / lleno de gente` }, { cells: [`noise`, `noisy`], en: `ruido / ruidoso` }, { cells: [`life`, `lively`], en: `vida / animado` }] } })
		],
		remember: [`Downtown, the suburbs, a neighborhood, a block. Traffic es incontable: the traffic is heavy.`, `A commute, rush hour, public transit, the subway. Crowded, lively y noisy son adjetivos.`],
		vocab: `downtown = el centro (de la ciudad)
the suburbs = las afueras
a neighborhood = barrio
a block = cuadra
a commute = trayecto diario al trabajo
rush hour = hora pico
a traffic jam = embotellamiento
public transit = transporte público
a lease = contrato de alquiler
gentrification = gentrificación
zoning = zonificación
a landmark = monumento, lugar emblemático`,
		table: { columns: [`palabra`, `significa`, `ejemplo`], rows: [[`downtown`, `el centro`, `I work downtown.`], [`the suburbs`, `las afueras`, `live in the suburbs`], [`a commute`, `viaje diario`, `a long commute`], [`public transit`, `transporte público`, `take public transit`], [`affordable`, `asequible`, `affordable housing`], [`crowded`, `muy concurrido`, `a crowded train`]] },
		context: [`I work downtown, but I live in the suburbs because rent in the city is too high. My commute takes an hour, and the train is crowded during rush hour. Our neighborhood is quiet, and there is a lively market two blocks away.`, `Trabajo en el centro, pero vivo en las afueras porque la renta en la ciudad es demasiado alta. Mi trayecto dura una hora y el tren va lleno en la hora pico. Nuestro barrio es tranquilo y hay un mercado animado a dos cuadras.`],
		mistakes: [[`I work in the downtown.`, `I work downtown.`, `Downtown se usa sin the: I work downtown.`], [`The traffics are very heavy today.`, `The traffic is very heavy today.`, `Traffic es incontable: sin -s y con is.`]],
		s: `Many people who work in the city can't afford to live downtown, so they live in the ____ and commute. | suburbs | skyline, zoning, block | Mucha gente que trabaja en la ciudad no puede pagar vivir en el centro, así que vive en las afueras y viaja a diario. | Las zonas residenciales alrededor de la ciudad: the suburbs.
My ____ takes almost an hour each way, so I listen to podcasts on the train. | commute | rent, block, lease | Mi trayecto al trabajo dura casi una hora de ida, así que escucho pódcast en el tren. | El viaje diario entre casa y trabajo: a commute.
Between five and six p.m. it's ____ hour, and the highways are full. | rush | heavy, quick, high | Entre las cinco y las seis de la tarde es la hora pico y las autopistas están llenas. | La hora pico se dice rush hour.
We live in a quiet ____ with a park, a bakery and a small school within walking distance. | neighborhood | skyline, commute, landmark | Vivimos en un barrio tranquilo, con un parque, una panadería y una escuela pequeña a poca distancia a pie. | Una zona de la ciudad con su propio carácter: a neighborhood.
New luxury apartments pushed prices up, and families who had lived there for decades had to leave. People call this ____. | gentrification | zoning, commuting, congestion | Los nuevos departamentos de lujo hicieron subir los precios y las familias que vivían ahí desde hacía décadas tuvieron que irse. A esto se le llama gentrificación. | Un barrio que se encarece cuando llega gente con más dinero: gentrification.
Under the city's ____ laws, nobody can build a factory next to a school. | zoning | skyline, transit, lease | Según las leyes de zonificación de la ciudad, nadie puede construir una fábrica junto a una escuela. | Las reglas sobre qué se puede construir dónde: zoning.
Buses and trains are part of ____ transit. In big cities many people don't own a car. | public | common, social, general | Los autobuses y los trenes forman parte del transporte público. En las ciudades grandes mucha gente no tiene carro. | Se dice public transit.
I was stuck in a traffic ____ for forty minutes on the bridge. | jam | jelly, crowd, plug | Me quedé atrapado cuarenta minutos en un embotellamiento en el puente. | Un embotellamiento: a traffic jam.
The subway was so ____ that I couldn't even find room to stand comfortably. | crowded | crowd, crowds, crowding | El metro iba tan lleno que ni siquiera encontré espacio para estar de pie con comodidad. | Después de so va un adjetivo: crowded.
Downtown is very ____ at night: restaurants are full and there is music everywhere. | lively | life, live, living | El centro está muy animado de noche: los restaurantes están llenos y hay música por todas partes. | Un lugar lleno de vida y movimiento: lively.
Rents have gone up so fast that nothing is ____ for a teacher anymore. | affordable | affordably, afford, affordance | Las rentas han subido tan rápido que ya nada es asequible para un maestro. | Después de is va un adjetivo: affordable (que se puede pagar).
New Yorkers take the ____ to work, and Londoners take the Tube. | subway | highway, sidewalk, crosswalk | Los neoyorquinos toman el metro para ir al trabajo, y los londinenses toman el Tube. | El metro en Nueva York: the subway.
Walk two ____ north on Main Street, then turn left at the pharmacy. | blocks | squares, roads, corners | Camina dos cuadras hacia el norte por Main Street y luego dobla a la izquierda en la farmacia. | Las cuadras se cuentan en blocks.
Most big cities have a famous ____, like the Gateway Arch in St. Louis, that visitors come to see. | landmark | landlord, landscape, landfill | La mayoría de las ciudades grandes tienen un monumento famoso, como el Gateway Arch de St. Louis, que los visitantes vienen a ver. | Un lugar o edificio famoso que identifica a una ciudad: a landmark.
We signed a one-year ____, so we can't move out before next June. | lease | loan, raise, budget | Firmamos un contrato de arrendamiento de un año, así que no podemos mudarnos antes de junio. | El contrato de alquiler: a lease.
Traffic ____ very heavy on Fridays, so leave early. | is | are, were, have | El tráfico es muy pesado los viernes, así que sal temprano. | Traffic es incontable y singular: traffic is.
From the bridge you can see the whole ____ of the city: all the towers against the sky. | skyline | skyscraper, ceiling, horizon | Desde el puente se ve todo el perfil de la ciudad: todas las torres contra el cielo. | El contorno de los edificios contra el cielo: the skyline.
There is no ____ in this neighborhood: every night people drive around for an hour to find a space. | parking | parks, parkings, parked | No hay estacionamiento en este barrio: cada noche la gente da vueltas una hora para encontrar un lugar. | Parking es incontable y significa el lugar donde estacionarse.
They moved out to the suburbs ____ the schools are better and the houses are bigger. | because | because of, so that, although | Se mudaron a las afueras porque las escuelas son mejores y las casas más grandes. | Después hay sujeto y verbo (the schools are): because. Because of lleva un nombre.
The city is planning to turn the old factory ____ apartments. | into | to, with, by | La ciudad planea convertir la vieja fábrica en departamentos. | Convertir algo en otra cosa: turn … into.`
	}),
	hunt('en_b2_1_hunt_hotel', 'El hotel', 'quest_b2_1_suchbild_hotel', spots(`a rug = alfombra
a front desk = recepción @ reception desk
an elevator = ascensor, elevador @ lift
a revolving door = puerta giratoria
a luggage cart = carrito de equipaje @ luggage trolley
a suitcase = maleta
a duffel bag = bolso de viaje @ holdall
a chandelier = lámpara de araña
a security camera = cámara de seguridad
a palm tree = palmera
a flowerpot = maceta
an umbrella stand = paragüero
a fire extinguisher = extintor
a wall clock = reloj de pared
a key rack = tablero de llaves @ key board
a display case = vitrina @ display cabinet
a computer monitor = monitor de computadora @ monitor
a service bell = timbre de mostrador
a guest book = libro de visitas
a vase = florero @ flower vase
a telephone = teléfono
a velvet rope = cordón de terciopelo @ barrier rope
a water cooler = dispensador de agua
a piano = piano
a fish tank = pecera
a piano bench = banco de piano @ piano stool
a couch = sofá @ sofa
a floor lamp = lámpara de pie
a throw pillow = cojín @ cushion
a coffee table = mesa de centro
a magazine = revista
a tray = bandeja, charola`), {
		covers: ['enb21.vocabulary', 'enb21.cities'],
		hook: `Un vestíbulo de hotel con más de treinta cosas: del ascensor a la pecera y al piano. Tócalas todas y aprende cómo las llama un estadounidense, que no siempre dice lo mismo que un inglés.`,
		intro: `Un juego de buscar en el vestíbulo de un hotel de ciudad: la recepción, el carrito del equipaje, un sofá junto al piano y mil detalles más. La tarjeta dice «Find an elevator.» y tú tocas el ascensor en el dibujo. En la siguiente ronda se esconde el artículo y eliges a, an o some. Varias palabras son distintas en inglés americano y británico: elevator (lift), front desk, luggage cart, duffel bag, throw pillow. Después puedes usarlas para hablar en un hotel real: I have a reservation. Tocar la pared vacía no cuesta nada.`,
		tips: [
			rule(`a, an o some`, `Se elige por el sonido: an elevator, an umbrella stand (vocal); a front desk, a vase (consonante). Lo que no se cuenta lleva some o nada: some luggage (nunca «a luggage»). Para contar el equipaje se usa a piece of luggage o a suitcase.`, [[`an elevator, a front desk`, `un ascensor, una recepción`, `an elevator,a front desk`], [`some luggage`, `equipaje`, `some luggage`]], [`____ umbrella stand`, `an`, `a / some`, `Umbrella empieza con sonido de vocal: an umbrella stand.`]),
			rule(`Palabras americanas del hotel`, `Americano: elevator (británico: lift), front desk (reception desk), luggage cart (luggage trolley), duffel bag (holdall), couch o sofa, throw pillow (cushion). Dos nombres juntos: el primero va en singular: a coffee table, a floor lamp, a fish tank.`, [[`an elevator, a luggage cart`, `un ascensor, un carrito de equipaje`, `an elevator,a luggage cart`], [`a throw pillow`, `un cojín`, `throw pillow`]], [`En inglés americano, un ascensor es un…`, `elevator`, `lift / escalator`, `En Estados Unidos: elevator; lift es británico.`]),
			rule(`En la recepción: frases útiles`, `Al llegar: I have a reservation under (nombre). Reservation es la reserva (no «reserve»). I'd like to check in / check out. Para pedir algo: Could you send up extra towels? Y para elegir: I'd rather have a quiet room (preferiría una habitación tranquila).`, [[`I have a reservation under the name Moreno.`, `Tengo una reserva a nombre de Moreno.`, `a reservation`], [`I'd rather have a quiet room, please.`, `Preferiría una habitación tranquila, por favor.`, `I'd rather have`]], [`Tengo una reserva: I have a ____.`, `reservation`, `reserve / reserving`, `La reserva es reservation; reserve es el verbo.`], { visual: pairs(`quieres decir`, `inglés`, [[`tengo una reserva`, `I have a reservation`], [`quiero registrarme`, `I'd like to check in`], [`¿pueden subir toallas?`, `Could you send up towels?`], [`quiero pagar y salir`, `I'd like to check out`]], `En el mostrador del hotel.`) })
		],
		remember: [`a + consonante, an + vocal; some luggage. Americano: elevator, front desk, luggage cart, duffel bag, couch, throw pillow.`, `I have a reservation. I'd like to check in / check out. I'd rather have…`]
	}),
	hunt('en_b2_1_hunt_site', 'La obra', 'quest_b2_1_suchbild_baustelle', spots(`a tower crane = grúa torre
some scaffolding = andamios @ scaffolding
a crane cab = cabina de la grúa
a crane hook = gancho de la grúa
a shipping container = contenedor de obra @ site container
a window = ventana
a portable toilet = baño portátil
an excavator = excavadora
a dump truck = camión de volteo
a ladder = escalera de mano
a cement mixer = mezcladora de cemento, revolvedora
a generator = generador
a construction fence = cerca de obra @ site fence
a pile of sand = montón de arena
a concrete pipe = tubo de concreto
a barrel = barril
a wheelbarrow = carretilla
a level = nivel de burbuja @ spirit level
a plank = tabla, tablón
a traffic cone = cono de tránsito
a jackhammer = martillo neumático
a rope = cuerda
a warning light = luz de advertencia @ warning lamp
a cable reel = carrete de cable
a saw = serrucho
a workbench = banco de trabajo
a shovel = pala
a drill = taladro
a trowel = llana, cuchara de albañil
a hard hat = casco de obra
a walkie-talkie = radio portátil, walkie-talkie
a bucket = balde, cubeta`), {
		covers: ['enb21.vocabulary', 'enb21.cities'],
		hook: `Una obra en plena ciudad: una grúa torre, un andamio, camiones y herramientas por todas partes. Tócalo todo y aprende cómo lo llama un estadounidense.`,
		intro: `Un juego de buscar en una obra de construcción: la grúa, la excavadora, la revolvedora de cemento y, abajo, las herramientas. La tarjeta dice «Find a hard hat.» y tú tocas el casco en el dibujo. En la siguiente ronda se esconde el artículo y eliges a, an o some. Algunas palabras cambian entre inglés americano y británico: dump truck (tipper), level (spirit level), hard hat, construction fence. Y las obras se cuentan en voz pasiva: The tower is being built. Tocar la pared vacía no cuesta nada.`,
		tips: [
			rule(`a, an o some`, `Se elige por el sonido: an excavator (vocal); a ladder, a shovel, a plank (consonante). Lo que no se cuenta lleva some: some scaffolding, some sand, some concrete. Para contar el montón: a pile of sand.`, [[`an excavator, a ladder`, `una excavadora, una escalera`, `an excavator,a ladder`], [`some scaffolding`, `andamios`, `some scaffolding`]], [`____ excavator`, `an`, `a / some`, `Excavator empieza con sonido de vocal: an excavator.`]),
			rule(`Palabras americanas de la obra`, `Americano: dump truck (británico: tipper), cement mixer (concrete mixer), level (spirit level), hard hat (safety helmet), construction fence (site fence). Dos nombres juntos: el primero va en singular: a crane hook, a cable reel, a warning light.`, [[`a dump truck, a level`, `un camión de volteo, un nivel`, `a dump truck,a level`], [`a hard hat`, `un casco de obra`, `hard hat`]], [`El casco de obra se llama a hard ____.`, `hat`, `cap / helmet`, `Un casco de obra: a hard hat.`]),
			rule(`Obras: lo que se está construyendo`, `En una obra importa lo que se hace, no quién lo hace: por eso se usa la pasiva. The tower is being built (se está construyendo), The street has been closed (la calle ha sido cerrada), a building under construction (en construcción). Con un participio: Built in 1900, the bridge is being repaired.`, [[`The tower is being built right now.`, `La torre se está construyendo ahora mismo.`, `is being built`], [`Built in 1900, the bridge is being repaired.`, `Construido en 1900, el puente se está reparando.`, `Built in 1900`]], [`The new tower ____ built right now, so the street is closed.`, `is being`, `has / will`, `Right now = presente continuo pasivo: is being built.`], { visual: pairs(`quieres decir`, `inglés`, [[`se está construyendo`, `is being built`], [`ya fue cerrada`, `has been closed`], [`se terminará en mayo`, `will be finished in May`], [`en construcción`, `under construction`]], `Cuatro formas de la pasiva en una obra.`) })
		],
		remember: [`a + consonante, an + vocal; some scaffolding, some sand. Americano: dump truck, cement mixer, level, hard hat, construction fence.`, `Pasiva en una obra: is being built, has been closed, will be finished.`]
	}),
	listen('en_b2_1_listen_doctor', 'A call to the doctor\'s office', {
		covers: ['enb21.health', 'enb21.money', 'enb21.vocabulary'],
		hook: `Llevas cuatro días con dolor de garganta y esta noche tuviste fiebre. Llamas a la clínica: ¿hay cita?, ¿aceptan tu seguro?, ¿qué tienes que llevar? Y, sobre todo, ¿cuándo no se debe esperar?`,
		intro: `Una llamada telefónica a una clínica en Estados Unidos: Ben pide una cita y Ana, la recepcionista, le hace las preguntas de siempre (síntomas, seguro, alergias, farmacia). Oirás cifras (a hundred and one es 101 grados Fahrenheit), el vocabulario de la salud (symptoms, a prescription, insurance, a co-pay, the ER) y frases de una llamada formal. Escucha una vez para saber cuándo es la cita y qué debe llevar Ben, y otra para captar los detalles. Algunas preguntas piden entender lo que Ana quiere decir sin decirlo.`,
		tips: [
			rule(`Síntomas, fiebre en Fahrenheit y «for»`, `En Estados Unidos la fiebre se mide en grados Fahrenheit: a hundred and one es 101 °F, unos 38,3 °C. Para decir desde cuándo: I've had a sore throat for four days (for + cuánto tiempo, con present perfect). Los síntomas se dicen con have: I have a cough, I have a fever; y con feel: I feel dizzy.`, [[`I've had a headache for three days.`, `Llevo tres días con dolor de cabeza.`, `for three days`], [`Her temperature was a hundred and two last night.`, `Anoche su temperatura era de 102 grados.`, `a hundred and two`]], [`Llevo dos días con tos: I've had a cough ____ two days.`, `for`, `since / during`, `For + una duración (two days); since + un momento de inicio.`], { visual: pairs(`oyes…`, `significa…`, [[`a hundred and one`, `101 °F, unos 38,3 °C`], [`I've had it for four days`, `lo tengo desde hace cuatro días`], [`I feel dizzy`, `me siento mareado`], [`a sore throat`, `dolor de garganta`]], `Cuatro frases de una llamada al médico.`) }),
			rule(`El seguro: co-pay, plan, card`, `Los estadounidenses suelen tener insurance a través de su trabajo. En la clínica se pregunta: Do you take my insurance? (¿aceptan mi seguro?), y se pide la insurance card y un photo ID. Un co-pay es la cantidad fija que pagas en cada visita: no depende de lo que cueste la consulta. La recepcionista suele decir plan para hablar del seguro.`, [[`Does the dentist take my insurance?`, `¿El dentista acepta mi seguro?`, `take my insurance`], [`I forgot my insurance card at home.`, `Olvidé mi tarjeta del seguro en casa.`, `insurance card`]], [`El pago fijo en cada visita se llama ____.`, `co-pay`, `loan / raise`, `El co-pay es lo que pagas por visita, aunque tengas seguro.`]),
			rule(`Cuándo no esperar: the ER y 911`, `Para algo urgente, no se pide cita: se va a the ER o se llama al 911 (el número de emergencias en Estados Unidos). Las señales de alarma son trouble breathing (dificultad para respirar), a very high fever y chest pain. La frase don't wait significa «no esperes: actúa ya».`, [[`If the bleeding won't stop, don't wait. Call 911.`, `Si la sangre no para, no esperes. Llama al 911.`, `don't wait`], [`He went to the ER because he couldn't breathe.`, `Fue a urgencias porque no podía respirar.`, `the ER`]], [`«Don't wait» en una emergencia quiere decir…`, `actúa ahora mismo`, `espera un poco / pide una cita`, `Don't wait = no esperes, actúa ya.`])
		],
		vocab: `a clinic = clínica
a sore throat = dolor de garganta
a co-pay = pago fijo por visita
an insurance card = tarjeta del seguro
a photo ID = identificación con foto
a form = formulario
a file = expediente
penicillin = penicilina
chest pain = dolor de pecho
trouble breathing = dificultad para respirar
a pharmacy = farmacia
to remind = recordar (a alguien)`,
		remember: [`I've had it for four days: for + duración. 101 °F = unos 38,3 °C.`, `Co-pay = pago fijo por visita. Don't wait = actúa ya. ER y 911 para una emergencia.`],
		exam: EXAM_LISTEN,
		speakers: { Ana: 'female', Ben: 'male' },
		passageTitle: 'A call to the doctor\'s office',
		text: `Ana: Riverside Family Clinic, this is Ana. How can I help you?
Ben: Hi, I'd like to make an appointment, please. I've had a sore throat for four days, and last night I got a fever.
Ana: I'm sorry to hear that. Can I have your name?
Ben: Ben Brooks.
Ana: Thank you, Mr. Brooks. Do you know how high the fever was?
Ben: A hundred and one. I also have a cough that keeps me awake, and I feel dizzy when I stand up.
Ana: Okay. The doctor can see you today at three-thirty, or tomorrow morning at nine. Would you rather come today?
Ben: Today, please. Do you take my insurance? I get it through my job.
Ana: Most plans, yes. Please bring your insurance card and a photo ID. Your co-pay is usually twenty-five dollars, and you pay it at the front desk.
Ben: Great. One more thing: I'm allergic to penicillin. Should I tell the doctor?
Ana: Definitely. We'll write it in your file, but please remind her yourself, too. And bring a list of any medication you take.
Ben: Will she give me a prescription if I need one?
Ana: If she thinks you need one, yes. We can send it to your pharmacy. Which one do you use?
Ben: The one on Maple Street.
Ana: Got it. Please arrive fifteen minutes early to fill out the forms.
Ben: Understood. And if I feel worse before three-thirty?
Ana: If you have trouble breathing, a very high fever or chest pain, don't wait. Go to the ER or call 911. Otherwise, drink water and rest.
Ben: Okay. Thank you so much.
Ana: See you at three-thirty. Feel better soon.`,
		tr: `Ana: Clínica Familiar Riverside, habla Ana. ¿En qué puedo ayudarle?
Ben: Hola, quisiera hacer una cita, por favor. Llevo cuatro días con dolor de garganta y anoche me dio fiebre.
Ana: Lamento oír eso. ¿Me da su nombre?
Ben: Ben Brooks.
Ana: Gracias, señor Brooks. ¿Sabe qué tan alta fue la fiebre?
Ben: Ciento uno. También tengo una tos que no me deja dormir y me siento mareado cuando me levanto.
Ana: De acuerdo. La doctora puede atenderlo hoy a las tres y media, o mañana a las nueve de la mañana. ¿Preferiría venir hoy?
Ben: Hoy, por favor. ¿Aceptan mi seguro? Lo tengo por mi trabajo.
Ana: La mayoría de los planes, sí. Traiga su tarjeta del seguro y una identificación con foto. Su copago suele ser de veinticinco dólares y se paga en la recepción.
Ben: Perfecto. Otra cosa: soy alérgico a la penicilina. ¿Debo decírselo a la doctora?
Ana: Por supuesto. Lo anotaremos en su expediente, pero recuérdeselo usted también. Y traiga una lista de los medicamentos que toma.
Ben: ¿Me dará una receta si la necesito?
Ana: Si ella cree que la necesita, sí. Podemos enviarla a su farmacia. ¿Cuál usa?
Ben: La de la calle Maple.
Ana: Anotado. Por favor, llegue quince minutos antes para llenar los formularios.
Ben: Entendido. ¿Y si me siento peor antes de las tres y media?
Ana: Si tiene dificultad para respirar, fiebre muy alta o dolor de pecho, no espere. Vaya a urgencias o llame al 911. Si no, beba agua y descanse.
Ben: De acuerdo. Muchas gracias.
Ana: Nos vemos a las tres y media. Que se mejore pronto.`,
		q: `Why does Ben call the clinic? | to cancel an appointment | *to make an appointment | to ask about a bill || «I'd like to make an appointment, please.» || ¿Por qué llama Ben a la clínica?
How long has Ben had a sore throat? | two days | a week | *four days || «I've had a sore throat for four days…» || ¿Cuánto tiempo lleva Ben con dolor de garganta?
How high was his fever? | *a hundred and one | a hundred | a hundred and ten || «A hundred and one.» || ¿Qué tan alta fue su fiebre?
Which other symptoms does Ben mention? | a headache and a sprained ankle | an allergy and stitches | *a cough and dizziness || «I also have a cough… and I feel dizzy when I stand up.» || ¿Qué otros síntomas menciona Ben?
When is Ben's appointment? | *today at three-thirty | tomorrow at nine | today at nine-thirty || «The doctor can see you today at three-thirty…» y Ben dice «Today, please.» || ¿Cuándo es la cita de Ben?
What does Ben's answer «Today, please» show? | He has a day off. | *He wants to be seen soon because he feels bad. | He needs a prescription. || Ana le ofreció hoy o mañana y él eligió hoy; está enfermo. || ¿Qué muestra la respuesta de Ben «Today, please»?
How does Ben have health insurance? | *He gets it through his job. | He pays for it himself. | He gets it from the clinic. || «I get it through my job.» || ¿Cómo tiene seguro médico Ben?
What must he bring to the clinic? | a prescription | a list of friends | *his insurance card and a photo ID || «Please bring your insurance card and a photo ID.» || ¿Qué debe llevar a la clínica?
How much is the co-pay, usually? | fifteen dollars | *twenty-five dollars | fifty dollars || «Your co-pay is usually twenty-five dollars…» || ¿Cuánto suele costar el copago?
What is Ben allergic to? | peanuts | cats | *penicillin || «I'm allergic to penicillin.» || ¿A qué es alérgico Ben?
Why does Ana say «please remind her yourself, too»? | The doctor is new. | *It is important, so the doctor should hear it directly. | Ana forgot to write it down. || Ana ya lo anotará, pero una alergia a un medicamento es un dato importante. || ¿Por qué dice Ana «please remind her yourself, too»?
Where will a prescription be sent? | *to the pharmacy on Maple Street | to a pharmacy on Main Street | to Ben's home || «The one on Maple Street.» || ¿A qué farmacia se enviará una receta?
Why does Ana list trouble breathing, a very high fever and chest pain? | They are normal with a sore throat. | She needs them for the forms. | *They are warning signs: he should not wait for the appointment. || Son señales de emergencia: en esos casos no se espera a la cita. || ¿Por qué Ana menciona dificultad para respirar, fiebre muy alta y dolor de pecho?
When should Ben go to the ER? | *if he has trouble breathing or chest pain | if he coughs again | if the clinic is closed || «If you have trouble breathing, a very high fever or chest pain, don't wait. Go to the ER…» || ¿Cuándo debe ir Ben a urgencias?`
	}),
	fill('en_b2_1_phrasal', 'Phrasal verbs IV', {
		match: `put up with = soportar, aguantar
come down with = enfermarse de
get over = superar, recuperarse de
fall through = fracasar (un plan)
take on = asumir, contratar
set up = fundar, organizar
cut back on = reducir
carry out = llevar a cabo`,
		covers: ['enb21.phrasal-4'],
		hook: `En español «soportar», «enfermarse de», «superar» y «fracasar» son cuatro verbos distintos. En inglés suelen ser un verbo corto con una partícula: put up with, come down with, get over, fall through.`,
		intro: `Ya conoces los phrasal verbs de los niveles anteriores (look after, find out, give up). Hoy ocho más, muy frecuentes en el trabajo, la salud y las noticias: put up with (aguantar), come down with (enfermarse de), get over (superar), fall through (un plan que fracasa), take on (asumir o contratar), set up (fundar u organizar), cut back on (reducir) y carry out (llevar a cabo, algo más formal). Como ya sabes, algunos se separan cuando el objeto es un pronombre (take it on, set it up, carry it out) y otros no (put up with it, get over it, come down with it).`,
		recall: [`Ya sabes find out, give up, turn down y put it off.`, `Hoy: put up with, come down with, get over, fall through, take on, set up, cut back on, carry out.`],
		tips: [
			rule(`Put up with, get over, come down with`, `Put up with significa soportar algo molesto: I can't put up with this heat. Get over es superar algo difícil o recuperarse de una enfermedad: It took her a week to get over the flu. Come down with es enfermarse de algo: He came down with a fever on Friday. Los tres llevan un complemento y no se separan.`, [[`I can't put up with this heat any longer.`, `Ya no soporto este calor.`, `put up with`], [`He came down with a fever on Friday.`, `Le dio fiebre el viernes.`, `came down with`]], [`No soporto más el calor: I can't ____ this heat.`, `put up with`, `come down with / get over`, `Soportar algo molesto: put up with.`], { visual: pairs(`phrasal verb`, `en español`, [[`put up with`, `aguantar, soportar`], [`get over`, `superar, recuperarse de`], [`come down with`, `enfermarse de`], [`fall through`, `fracasar (un plan)`]], `Cuatro verbos que no se separan.`) }),
			rule(`Fall through, take on, set up`, `Fall through habla de un plan o un trato que no sale: The deal fell through. No lleva objeto. Take on es asumir un trabajo o un reto, o contratar a alguien: take on a project, take on new staff. Set up es fundar u organizar algo: set up a company, set up a meeting. Take on y set up sí se separan: take it on, set it up.`, [[`The trip fell through because of the weather.`, `El viaje se canceló por el clima.`, `fell through`], [`She set up a small company with two friends.`, `Montó una empresa pequeña con dos amigos.`, `set up`]], [`Aceptó más responsabilidad: He decided to ____ more responsibility.`, `take on`, `fall through / set up`, `Asumir algo nuevo: take on.`]),
			rule(`Cut back on y carry out`, `Cut back on es reducir un consumo o un gasto: cut back on sugar, cut back on spending. Siempre lleva on. Carry out es llevar a cabo, hacer algo planeado: carry out a survey, carry out repairs. Es algo más formal que do y se usa mucho en noticias y trabajos científicos. Carry out sí se separa: carry it out.`, [[`The company had to cut back on spending.`, `La empresa tuvo que reducir el gasto.`, `cut back on`], [`Engineers carried out a safety check on the bridge.`, `Los ingenieros hicieron una revisión de seguridad en el puente.`, `carried out`]], [`Realizar una encuesta: They will ____ a survey next month.`, `carry out`, `cut back / put up with`, `Hacer algo planeado: carry out.`]),
			rule(`Con pronombre: se separan o no`, `Cuando el objeto es un pronombre, algunos verbos se separan: take it on, set it up, carry it out. Los que llevan dos partículas, o cuya partícula es en realidad una preposición (get over), no se separan: put up with it, get over it, come down with it. Un truco: si el verbo termina en una preposición (with, over), el objeto va al final.`, [[`It's a big project, but I'll take it on.`, `Es un proyecto grande, pero lo asumiré.`, `take it on`], [`I can't put up with it any longer.`, `Ya no lo soporto más.`, `put up with it`]], [`Me ofrecieron un proyecto y lo acepté: I decided to take ____ on.`, `it`, `on it / up it`, `Con un phrasal verb separable, el pronombre va en medio: take it on.`], { visual: { kind: `bracket`, columns: [`se separan`, `no se separan`], hot: [0], caption: `Con un pronombre, ¿en medio o al final?`, rows: [{ cells: [`take it on`, `put up with it`], en: `asumir / aguantar` }, { cells: [`set it up`, `get over it`], en: `montar / superar` }, { cells: [`carry it out`, `come down with it`], en: `realizar / enfermarse` }] } })
		],
		remember: [`Put up with = aguantar; get over = superar; come down with = enfermarse de; fall through = fracasar.`, `Take on, set up, carry out se separan con un pronombre: take it on. Put up with it y get over it, no.`],
		vocab: `a deal = trato
a plan = plan
a project = proyecto
a survey = encuesta
an experiment = experimento
a layoff = despido masivo
the flu = la gripe
a challenge = reto
a meeting = reunión
a lab = laboratorio
spending = gasto
a program = programa`,
		table: { columns: [`phrasal verb`, `significa`, `ejemplo`], rows: [[`put up with`, `soportar`, `put up with the noise`], [`come down with`, `enfermarse de`, `come down with a cold`], [`get over`, `superar`, `get over it`], [`fall through`, `fracasar`, `The plan fell through.`], [`take on / set up`, `asumir / montar`, `take it on, set it up`], [`cut back on / carry out`, `reducir / realizar`, `carry out a survey`]] },
		context: [`I came down with the flu last month, and it took me two weeks to get over it. My boss didn't put up with my absence for long: he asked me to take on extra work. The plan to set up a new office fell through, so we cut back on hiring.`, `Me enfermé de gripe el mes pasado y tardé dos semanas en recuperarme. Mi jefe no soportó mucho mi ausencia: me pidió que asumiera trabajo extra. El plan de abrir una oficina nueva fracasó, así que redujimos las contrataciones.`],
		mistakes: [[`I can't put up it with any longer.`, `I can't put up with it any longer.`, `Put up with no se separa: el pronombre va al final.`], [`She came down a cold last week.`, `She came down with a cold last week.`, `Come down with lleva with antes de la enfermedad.`]],
		s: `I can't ____ with the noise from the construction site any longer. | put up | come down, fall through, take on | Ya no soporto el ruido de la obra. | Soportar algo molesto: put up with.
She came ____ with a bad cold the day before the trip. | down | up, over, through | Se enfermó de un fuerte resfriado el día antes del viaje. | Enfermarse de algo: come down with.
It took him months to get ____ the loss of his job. | over | by, off, away | Le tomó meses superar la pérdida de su trabajo. | Superar algo difícil: get over.
We had a plan to buy the house, but the deal fell ____ at the last minute. | through | over, under, along | Teníamos el plan de comprar la casa, pero el trato fracasó en el último momento. | Un plan que no se realiza: fall through.
The company plans to ____ fifty new employees this spring. | take on | fall through, carry out, get over | La empresa planea contratar a cincuenta empleados nuevos esta primavera. | Contratar o asumir: take on.
My cousin wants to ____ his own business after college. | set up | cut back, come down, put up | Mi primo quiere montar su propio negocio después de la universidad. | Fundar un negocio: set up.
The doctor told me to ____ on salt and sugar. | cut back | fall through, take on, set up | El médico me dijo que redujera la sal y el azúcar. | Reducir el consumo: cut back on.
The police will ____ a full investigation of the accident. | carry out | cut back, fall through, come down | La policía llevará a cabo una investigación completa del accidente. | Realizar algo planeado: carry out.
Luckily, she ____ the flu quickly and was back at work on Monday. | got over | came down with, put up with, took on | Por suerte se recuperó pronto de la gripe y el lunes ya estaba de vuelta en el trabajo. | Recuperarse de una enfermedad: get over. Come down with es enfermarse.
The neighbors ____ the noise for years before they finally complained. | put up with | fell through, set up, cut back on | Los vecinos soportaron el ruido durante años antes de quejarse por fin. | Soportar algo: put up with.
Their plan to open a café ____ when the bank refused the loan. | fell through | set up, took on, carried out | Su plan de abrir un café fracasó cuando el banco rechazó el préstamo. | Un plan que fracasa: fall through.
The school will ____ a program to teach students how to manage money next fall. | set up | come down, get over, put up with | La escuela pondrá en marcha un programa para enseñar a los estudiantes a manejar el dinero el próximo otoño. | Crear u organizar algo nuevo: set up.
After the layoffs, each of us had to ____ extra work. | take on | get over, fall through, come down | Después de los despidos, cada uno de nosotros tuvo que asumir más trabajo. | Asumir más tareas: take on.
Prices are going up, so many families are ____ on meat. | cutting back | falling through, setting up, taking on | Los precios suben, así que muchas familias están reduciendo el consumo de carne. | Reducir: cut back on.
The team will ____ the experiment in three phases, starting in June. | carry out | cut back on, come down with, put up with | El equipo llevará a cabo el experimento en tres fases, a partir de junio. | Realizar un experimento: carry out.
To save money, we decided to ____ on eating out. | cut back | fall through, take on, get over | Para ahorrar dinero, decidimos comer menos fuera. | Reducir un gasto: cut back on.
My landlord is rude, but I have no choice: I have to ____. | put up with him | - | Mi casero es grosero, pero no tengo opción: tengo que aguantarlo. | Put up with lleva el objeto al final: put up with him. | tiles: put up with, him, them, down
She had never run a marathon, but she ____ the challenge. | took on | fell through, got over, set up | Nunca había corrido un maratón, pero aceptó el reto. | Aceptar un reto: take on. En pasado: took on.
If you sleep too little, you may ____ a cold. | come down with | get over, put up with, take on | Si duermes muy poco, puedes enfermarte de un resfriado. | Enfermarse de algo: come down with.
A small lab was ____ in the basement of the old hospital. | set up | cut back, put up with, come down | Se montó un laboratorio pequeño en el sótano del viejo hospital. | Crear algo nuevo: set up. En pasiva: was set up.`
	}),
	fill('en_b2_1_idioms', 'Everyday idioms', {
		covers: ['enb21.idioms-1'],
		hook: `«Pan comido», «costar un ojo de la cara», «romper el hielo»: el español también tiene idioms. Algunos se parecen (break the ice, cost an arm and a leg) y otros no (a piece of cake). Una traducción palabra por palabra no sirve; hay que aprender el significado.`,
		intro: `Un idiom es una expresión fija cuyo significado no sale de las palabras. A piece of cake no habla de pastel: es algo muy fácil. Under the weather no habla del clima: es sentirse un poco enfermo. Hoy once, agrupados en cuatro ideas: cómo te sientes (under the weather, on the fence, a piece of cake), dinero y problemas (cost an arm and a leg, in hot water, the last straw), gente y trabajo (break the ice, spill the beans, call it a day, hit the books) y la frecuencia (once in a blue moon). En cada frase el significado sale del contexto: léela entera. Los idioms se usan sobre todo al hablar, con amigos o compañeros.`,
		recall: [`Ya sabes un montón de expresiones fijas, como take a break y make a mistake.`, `Hoy: a piece of cake, under the weather, cost an arm and a leg, on the fence, in hot water, break the ice.`],
		tips: [
			rule(`Sentirse y decidir: under the weather, on the fence, a piece of cake`, `Under the weather significa sentirse un poco enfermo o mal: I'm a bit under the weather today. On the fence es estar indeciso, sin elegir un lado: I'm on the fence about the job. A piece of cake es algo muy fácil: The test was a piece of cake. En español se dicen «estar indispuesto», «estar indeciso» y «pan comido».`, [[`I'm a bit under the weather today, so I'll stay in.`, `Hoy me siento un poco mal, así que me quedaré en casa.`, `under the weather`], [`The exam was a piece of cake for him.`, `El examen fue pan comido para él.`, `a piece of cake`]], [`Si no has elegido entre dos opciones, estás ____.`, `on the fence`, `in hot water / under the weather`, `On the fence = indeciso, sin elegir.`], { visual: pairs(`idiom`, `en español`, [[`under the weather`, `sentirse mal, indispuesto`], [`on the fence`, `estar indeciso`], [`a piece of cake`, `pan comido`], [`once in a blue moon`, `de pascuas a ramos`]], `Cuatro idioms y su significado.`) }),
			rule(`Dinero y problemas: cost an arm and a leg, in hot water, the last straw`, `Cost an arm and a leg es costar muchísimo: esa cena costó un ojo de la cara. In hot water es estar en problemas, normalmente con alguien con autoridad: He is in hot water with his boss. The last straw es el último problema, el que hace perder la paciencia: la gota que colma el vaso. Se usan con dinero, trabajo y familia.`, [[`That watch cost an arm and a leg.`, `Ese reloj costó un ojo de la cara.`, `cost an arm and a leg`], [`He is in hot water with his boss after the mistake.`, `Está en problemas con su jefe después del error.`, `in hot water`]], [`Algo carísimo «cuesta ____».`, `an arm and a leg`, `a piece of cake / the last straw`, `Cost an arm and a leg = costar muchísimo.`]),
			rule(`Gente y trabajo: break the ice, spill the beans, call it a day, hit the books`, `Break the ice es hacer que la gente se sienta cómoda al empezar. Spill the beans es revelar un secreto. Call it a day es parar de trabajar por hoy. Hit the books es ponerse a estudiar en serio. El verbo cambia de tiempo (spilled the beans, broke the ice), pero el resto de la expresión no cambia.`, [[`A short game broke the ice at the meeting.`, `Un juego corto rompió el hielo en la reunión.`, `broke the ice`], [`Let's call it a day and go home.`, `Terminemos por hoy y vámonos a casa.`, `call it a day`]], [`Para que la gente se relaje al conocerse, haces algo para ____.`, `break the ice`, `spill the beans / hit the books`, `Break the ice = romper el hielo al empezar.`]),
			rule(`Cómo usar un idiom`, `Un idiom no se traduce palabra por palabra: aprende la frase entera con su significado. La forma es fija: once in a blue moon no cambia a «once in a green moon». Solo el verbo cambia de tiempo. Se usan sobre todo al hablar y en textos informales; en un informe o una carta formal, mejor la palabra directa (very expensive en vez de cost an arm and a leg).`, [[`I only see my cousins once in a blue moon.`, `Veo a mis primos muy de vez en cuando.`, `once in a blue moon`], [`She spilled the beans about the surprise.`, `Soltó el secreto de la sorpresa.`, `spilled the beans`]], [`«Once in a blue moon» significa…`, `muy rara vez`, `cada mes / todas las noches`, `Once in a blue moon = muy rara vez.`], { visual: { kind: `bracket`, columns: [`literal`, `idiom`, `significa`], hot: [1], caption: `Lo que dicen las palabras y lo que quieren decir.`, rows: [{ cells: [`un pedazo de pastel`, `a piece of cake`, `muy fácil`], en: `no es comida` }, { cells: [`un brazo y una pierna`, `an arm and a leg`, `carísimo`], en: `no son partes del cuerpo` }, { cells: [`romper el hielo`, `break the ice`, `empezar a conversar`], en: `no hay hielo` }] } })
		],
		remember: [`Under the weather = mal; on the fence = indeciso; a piece of cake = muy fácil; in hot water = en problemas.`, `Cost an arm and a leg = carísimo; break the ice; spill the beans; call it a day; hit the books; once in a blue moon.`],
		vocab: `a secret = secreto
a surprise party = fiesta sorpresa
a boss = jefe
a mistake = error
a ticket = boleto
a test = examen
a pale face = rostro pálido
the library = la biblioteca
a joke = broma
a meeting = reunión
to be furious = estar furioso
to take sides = tomar partido`,
		table: { columns: [`idiom`, `significa`, `ejemplo`], rows: [[`a piece of cake`, `muy fácil`, `The test was a piece of cake.`], [`under the weather`, `un poco enfermo`, `I feel under the weather.`], [`cost an arm and a leg`, `carísimo`, `It cost an arm and a leg.`], [`on the fence`, `indeciso`, `I'm on the fence.`], [`in hot water`, `en problemas`, `He's in hot water.`], [`break the ice`, `romper el hielo`, `A joke broke the ice.`]] },
		context: [`I was a bit under the weather on Monday, but the report was a piece of cake. My boss was in hot water, so he asked us to hit the books. I'm still on the fence about the new job, but it would cost an arm and a leg to move.`, `El lunes me sentía un poco mal, pero el informe fue pan comido. Mi jefe estaba en problemas, así que nos pidió que estudiáramos a fondo. Todavía estoy indeciso sobre el trabajo nuevo, pero mudarme costaría un ojo de la cara.`],
		mistakes: [[`It was a piece of cakes.`, `It was a piece of cake.`, `El idiom es fijo: a piece of cake, sin plural.`], [`She is in the hot water.`, `She is in hot water.`, `El idiom no lleva the: in hot water.`]],
		s: `I stayed home today because I felt a bit ____. I think I'm getting a cold. | under the weather | a piece of cake, in hot water, on the fence | Me quedé en casa porque me sentía un poco mal. Creo que me va a dar un resfriado. | Under the weather = sentirse un poco enfermo.
The new phone looks great, but it will ____, and I can't afford that. | cost an arm and a leg | break the ice, call it a day, hit the books | El teléfono nuevo se ve genial, pero costará un ojo de la cara y no me alcanza. | Costar muchísimo: cost an arm and a leg.
I still haven't decided whether to take the job in Boston. I'm ____. | on the fence | a piece of cake, once in a blue moon, the last straw | Todavía no he decidido si acepto el trabajo en Boston. Estoy indeciso. | Estar indeciso: on the fence.
Ana forgot to tell her boss about the mistake, and now she's ____ with the whole department. | in hot water | under the weather, on the fence, a piece of cake | Ana olvidó decirle a su jefe del error y ahora está en problemas con todo el departamento. | Estar en problemas: in hot water.
At the party nobody knew each other, so Tom told a funny story to ____. | break the ice | spill the beans, call it a day, hit the books | En la fiesta nadie se conocía, así que Tom contó una historia graciosa para romper el hielo. | Hacer que la gente se relaje al empezar: break the ice.
Learning to ride a bike was ____ for her. She did it on the first try. | a piece of cake | the last straw, in hot water, on the fence | Aprender a andar en bicicleta fue pan comido para ella. Lo logró al primer intento. | Algo muy fácil: a piece of cake.
Please don't tell Maria. If you ____, the surprise party will be ruined. | spill the beans | break the ice, hit the books, call it a day | Por favor no le digas a Maria. Si sueltas el secreto, la fiesta sorpresa se arruinará. | Revelar un secreto: spill the beans.
It's almost midnight and we've been working since six. Let's ____ and finish tomorrow. | call it a day | spill the beans, break the ice, cost an arm and a leg | Es casi medianoche y llevamos trabajando desde las seis. Terminemos por hoy y acabemos mañana. | Dejar de trabajar por hoy: call it a day.
I have a big test on Monday, so I need to ____ this weekend. | hit the books | be on the fence, spill the beans, break the ice | Tengo un examen importante el lunes, así que necesito ponerme a estudiar este fin de semana. | Estudiar en serio: hit the books.
I rarely eat fast food, only ____. | once in a blue moon | under the weather, in hot water, a piece of cake | Casi nunca como comida rápida, solo muy de vez en cuando. | Muy rara vez: once in a blue moon.
He had been late three times, and when he missed the big meeting, it was the ____ for his boss. | last straw | blue moon, hot water, cold shoulder | Había llegado tarde tres veces y cuando faltó a la reunión importante fue la gota que derramó el vaso para su jefe. | La gota que colma el vaso: the last straw.
My boss will be furious if he finds out. I'll be ____ if I don't fix this report before noon. | in hot water | on the fence, a piece of cake, under the weather | Mi jefe se pondrá furioso si se entera. Estaré en problemas si no arreglo este informe antes del mediodía. | Estar en problemas con el jefe: in hot water.
A ticket for that concert ____! I would have to sell my car. | costs an arm and a leg | breaks the ice, hits the books, spills the beans | ¡Un boleto para ese concierto cuesta un ojo de la cara! Tendría que vender mi carro. | Costar muchísimo: cost an arm and a leg. Sujeto singular (a ticket): costs.
You look pale. Are you feeling ____? Maybe you should go home. | under the weather | on the fence, a piece of cake, once in a blue moon | Te ves pálida. ¿Te sientes mal? Quizá deberías irte a casa. | Sentirse mal sin estar muy enfermo: under the weather.
Don't ask me. I'm ____ on this one, and I don't want to take sides. | on the fence | in hot water, a piece of cake, the last straw | No me preguntes. Estoy indeciso en esto y no quiero tomar partido. | No tener una opinión decidida: on the fence.
The first day at a new job is hard, but a friendly joke can ____. | break the ice | call it a day, hit the books, cost an arm and a leg | El primer día en un trabajo nuevo es difícil, pero una broma amable puede romper el hielo. | Hacer que la gente se relaje: break the ice.
Who ____ the beans? Only three people knew about the surprise. | spilled | broke, hit, called | ¿Quién soltó el secreto? Solo tres personas sabían de la sorpresa. | Revelar un secreto: spill the beans. En pasado: spilled.
Exams start next week, so the whole class is ____ at the library. | hitting the books | calling it a day, breaking the ice, spilling the beans | Los exámenes empiezan la semana que viene, así que toda la clase está estudiando a fondo en la biblioteca. | Estudiar en serio: hit the books.
Don't worry about the interview. For someone with your experience, it will be ____. | a piece of cake | the last straw, in hot water, on the fence | No te preocupes por la entrevista. Para alguien con tu experiencia será pan comido. | Algo muy fácil: a piece of cake.
Please keep it secret and don't ____. | spill the beans | - | Por favor mantén el secreto y no lo sueltes. | Revelar un secreto: spill the beans. | tiles: spill, the beans, break, the ice`
	}),
	fill('en_b2_1_collocations', 'Common word partnerships', {
		covers: ['enb21.collocations-2'],
		hook: `El español usa «hacer» y «tomar» para casi todo: tomar una decisión, hacer daño, hacer un favor, hacer una visita. El inglés reparte ese «hacer» entre make, do, take y pay, y cada sustantivo elige su verbo. Hay que aprender la pareja entera.`,
		intro: `Una collocation es una pareja de palabras que van juntas: make a decision, do research, take advantage, pay a visit. No hay regla que lo explique todo, pero ayuda esta idea: make crea algo o produce un resultado (a decision, progress, an effort, a difference); do es una actividad o un efecto (research, damage, your best, a favor); take da la idea de asumir o aprovechar (advantage, responsibility, a risk, place); y pay no es solo dinero (attention, a visit, a compliment, a fine). Cuidado: «tomar una decisión» en español usa «tomar», pero en inglés americano es make a decision.`,
		recall: [`Ya sabes make a mistake, do the dishes, take a break y pay attention.`, `Hoy: make a decision / progress / an effort, do research / damage / your best, take advantage / responsibility, pay a visit / a compliment.`],
		tips: [
			rule(`Make: crear un resultado`, `Make va con lo que se crea o se produce: make a decision, make progress, make an effort, make a difference, make a living, make a point of. Cuidado: el español dice «tomar una decisión» y «hacer un esfuerzo», pero en inglés americano las dos usan make. (En inglés británico se oye también take a decision.)`, [[`They made a decision after a long meeting.`, `Tomaron una decisión después de una reunión larga.`, `made a decision`], [`She makes a point of arriving early.`, `Se asegura de llegar temprano.`, `makes a point of`]], [`Decidir se dice ____ a decision.`, `make`, `take / do`, `En inglés americano: make a decision.`], { trap: `El español dice «tomar una decisión» y muchos escriben «take a decision». En inglés americano es make a decision.`, visual: pairs(`en español`, `en inglés`, [[`tomar una decisión`, `make a decision`], [`hacer un esfuerzo`, `make an effort`], [`avanzar`, `make progress`], [`ganarse la vida`, `make a living`]], `Cuatro parejas con make.`) }),
			rule(`Do: actividades y efectos`, `Do va con una actividad, una tarea o un efecto: do research, do damage (causar daño), do harm, do your best, do business, do someone a favor, do without. Recuerda: make = resultado que creas; do = lo que haces o el efecto que causas.`, [[`Many companies do business with Mexico.`, `Muchas empresas hacen negocios con México.`, `do business`], [`The flood did a lot of damage.`, `La inundación causó mucho daño.`, `did a lot of damage`]], [`Vamos a hacer negocios con Chile: We will ____ business with Chile.`, `do`, `make / take`, `Hacer negocios: do business.`], { visual: { kind: `bracket`, columns: [`make`, `do`], hot: [0, 1], caption: `Resultado frente a actividad.`, rows: [{ cells: [`make a decision`, `do research`], en: `crear / actividad` }, { cells: [`make progress`, `do damage`], en: `resultado / efecto` }, { cells: [`make an effort`, `do your best`], en: `esfuerzo / dar lo mejor` }] } }),
			rule(`Take: asumir, aprovechar, correr`, `Take va con lo que asumes o aprovechas: take advantage of, take responsibility, take a risk, take into account, take place (tener lugar), take for granted (dar por sentado), take pride in. En español aprovechas, asumes o corres: en inglés todo es take.`, [[`She took responsibility for the mistake.`, `Asumió la responsabilidad por el error.`, `took responsibility`], [`The meeting will take place on Tuesday.`, `La reunión tendrá lugar el martes.`, `take place`]], [`No des tu salud por sentada: Don't take your health for ____.`, `granted`, `given / sure`, `Dar por sentado: take for granted.`]),
			rule(`Pay: no solo dinero`, `Pay va con dinero, pero también con atención y cortesía: pay attention, pay a visit, pay a compliment, pay a fine, pay respects, pay tribute (rendir homenaje). En español dices «prestar atención» y «hacer una visita»: en inglés las dos llevan pay.`, [[`The mayor paid tribute to the workers.`, `El alcalde rindió homenaje a los trabajadores.`, `paid tribute`], [`We paid my grandparents a visit on Sunday.`, `Fuimos a visitar a mis abuelos el domingo.`, `paid my grandparents a visit`]], [`Visitamos a mis primos el sábado: We ____ my cousins a visit on Saturday.`, `paid`, `took / did`, `Hacer una visita: pay a visit.`], { visual: pairs(`en español`, `en inglés`, [[`prestar atención`, `pay attention`], [`hacer una visita`, `pay a visit`], [`hacer un cumplido`, `pay a compliment`], [`pagar una multa`, `pay a fine`]], `Cuatro parejas con pay.`) })
		],
		remember: [`Make: a decision, progress, an effort, a difference, a living. Do: research, damage, your best, a favor, business.`, `Take: advantage, responsibility, a risk, place, into account. Pay: attention, a visit, a compliment, a fine, tribute.`],
		vocab: `a decision = decisión
progress = progreso, avance
an effort = esfuerzo
research = investigación
damage = daño
a favor = favor
an advantage = ventaja
a risk = riesgo
a compliment = cumplido
a visit = visita
a fine = multa
a living = sustento`,
		table: { columns: [`verbo`, `con…`, `ejemplo`], rows: [[`make`, `a decision, progress, an effort`, `make a decision`], [`do`, `research, damage, your best`, `do your best`], [`take`, `advantage, responsibility, a risk`, `take a risk`], [`pay`, `attention, a visit, a compliment`, `pay attention`]] },
		context: [`I made a decision last year: I took a risk and started my own business. I do research every evening, and I'm making progress. When customers pay me a compliment, I take it as a sign that the effort is worth it.`, `El año pasado tomé una decisión: corrí un riesgo y abrí mi propio negocio. Hago investigación todas las tardes y voy avanzando. Cuando los clientes me hacen un cumplido, lo tomo como señal de que el esfuerzo vale la pena.`],
		mistakes: [[`She took a decision about her job.`, `She made a decision about her job.`, `En inglés americano la decisión se hace: make a decision.`], [`Please make attention to the teacher.`, `Please pay attention to the teacher.`, `La atención se paga: pay attention.`]],
		s: `After weeks of thinking, she finally ____ a decision: she would move to Denver. | made | did, paid, held | Después de semanas de pensarlo, por fin tomó una decisión: se mudaría a Denver. | Una decisión se hace: make a decision.
Scientists ____ research on sleep for ten years before they published the results. | did | made, took, paid | Los científicos hicieron investigación sobre el sueño durante diez años antes de publicar los resultados. | La investigación se hace con do: do research.
The storm ____ terrible damage to the old pier. | did | made, took, paid | La tormenta causó un daño terrible al viejo muelle. | Causar daño: do damage.
Don't worry about being perfect. Just ____ your best. | do | make, take, pay | No te preocupes por ser perfecto. Solo da lo mejor de ti. | Dar lo mejor: do your best.
He ____ advantage of the sale to buy three pairs of shoes. | took | made, did, paid | Aprovechó la oferta para comprar tres pares de zapatos. | Aprovechar: take advantage of.
Who will ____ responsibility if the project fails? | take | make, do, pay | ¿Quién asumirá la responsabilidad si el proyecto fracasa? | Asumir responsabilidad: take responsibility.
We need to ____ an effort to arrive on time. | make | do, take, pay | Tenemos que esforzarnos por llegar a tiempo. | Esforzarse: make an effort.
Please ____ attention when the teacher explains the rules. | pay | make, do, take | Presten atención cuando la maestra explique las reglas. | Prestar atención: pay attention.
When we were in Chicago, we ____ a visit to my aunt. | paid | did, took, gave | Cuando estuvimos en Chicago, le hicimos una visita a mi tía. | Hacer una visita: pay a visit.
Several customers ____ the manager a compliment about the food. | paid | did, took, held | Varios clientes le hicieron un cumplido al gerente por la comida. | Hacer un cumplido: pay a compliment.
The company is ____ good progress on the new app, and it will launch in March. | making | doing, taking, paying | La empresa está avanzando bien con la nueva aplicación y la lanzará en marzo. | Avanzar: make progress.
Riding a motorcycle without a helmet means ____ a big risk. | taking | making, doing, paying | Andar en moto sin casco es correr un gran riesgo. | Correr un riesgo: take a risk.
The concert will ____ place in the park next Saturday, not in the hall. | take | make, do, hold | El concierto tendrá lugar en el parque el próximo sábado, no en el auditorio. | Tener lugar: take place.
Could you ____ me a favor and watch my bag for a minute? | do | make, take, pay | ¿Me haces un favor y cuidas mi bolsa un minuto? | Hacer un favor: do someone a favor.
Smoking ____ serious harm to your lungs. | does | makes, takes, pays | Fumar causa un daño serio a los pulmones. | Causar daño: do harm. Con smoking: does.
When you buy a car, you must ____ the cost of gas into account. | take | make, do, pay | Cuando compras un carro, debes tener en cuenta el costo de la gasolina. | Tener en cuenta: take into account.
She had to ____ a fine of two hundred dollars for parking there. | pay | make, do, take | Tuvo que pagar una multa de doscientos dólares por estacionarse ahí. | Pagar una multa: pay a fine.
She ____ a living by selling handmade candles online. | makes | does, takes, pays | Se gana la vida vendiendo velas artesanales por internet. | Ganarse la vida: make a living.
It doesn't matter how small the gift is. It can ____ a big difference. | make | do, take, pay | No importa lo pequeño que sea el regalo. Puede marcar una gran diferencia. | Marcar la diferencia: make a difference.
We don't have enough money, so we'll have to ____ without a vacation this year. | do | make, take, pay | No tenemos suficiente dinero, así que tendremos que prescindir de las vacaciones este año. | Prescindir de algo: do without.
She ____ a point of calling her parents every Sunday, no matter how busy she is. | makes | does, takes, pays | Se asegura de llamar a sus padres todos los domingos, por muy ocupada que esté. | Asegurarse de hacer algo: make a point of.
The city will ____ tribute to its firefighters with a parade on Friday. | pay | make, do, take | La ciudad rendirá homenaje a sus bomberos con un desfile el viernes. | Rendir homenaje: pay tribute.`
	}),
	read('en_b2_1_read_wiper', 'The invention behind every windshield', {
		covers: ['enb21.vocabulary', 'enb21.money', 'enb21.perfect-forms'],
		hook: `Una mujer de Alabama vio, un día de invierno en Nueva York, cómo un conductor de tranvía abría la ventana para quitar la nieve del vidrio. Ella ideó el limpiaparabrisas y recibió la patente en 1903, pero nunca ganó dinero con ella. ¿Por qué?`,
		intro: `Un texto sobre un invento de uso diario: el limpiaparabrisas (windshield wiper). Es una historia con dos tiempos, el de la idea y la patente (1903) y el de su éxito, veinte años después, y con una pregunta: ¿por qué una buena idea puede llegar demasiado pronto? Verás el vocabulario de las patentes (be granted a patent, a device, a model), la voz pasiva en una historia y expresiones como few people y a few. Lee una vez para el orden de los hechos y otra para las preguntas que piden inferir lo que el autor sugiere.`,
		tips: [
			rule(`Inventos y patentes`, `Una patent es el permiso legal que protege un invento: be granted a patent (recibir una patente). An invention es lo que se inventa; a device es un aparato; a model es una versión de prueba. Para inventar se dice invent o design. Una patente de esa época duraba diecisiete años. En español «patentar» tiene un verbo; en inglés se usa patent o la expresión be granted a patent.`, [[`She was granted a patent for her new device.`, `Le concedieron una patente por su nuevo aparato.`, `was granted a patent`], [`The engineer built a model before he sold the idea.`, `El ingeniero construyó un modelo antes de vender la idea.`, `built a model`]], [`Una patente protege tu ____.`, `invention`, `receipt / budget`, `Una patente protege un invento: an invention.`], { visual: { kind: `moves`, caption: `La historia de una idea, en orden.`, moves: [{ label: `Idea`, de: [`a problem on a streetcar`] }, { label: `Drawing`, de: [`a swinging arm with a blade`] }, { label: `Model`, de: [`a working model is built`] }, { label: `Patent`, de: [`granted in November 1903`] }, { label: `Success`, de: [`standard on cars in the 1920s`] }] } }),
			rule(`La pasiva en una historia`, `En un relato de historia o de ciencia importa lo que pasó, no quién lo hizo: a patent was granted, a model was made, wipers were replaced. Se forma con be + participio. Cuando sí quieres decir quién, añade by: The device was designed by a woman from Alabama. Fíjate también en las formas perfectas: having been told, seems to have been.`, [[`The patent was granted in November 1903.`, `La patente se concedió en noviembre de 1903.`, `was granted`], [`The device was designed by a woman from Alabama.`, `El aparato fue diseñado por una mujer de Alabama.`, `was designed by`]], [`La patente fue concedida: The patent ____ granted.`, `was`, `has / did`, `Pasiva en pasado: was + participio.`]),
			rule(`Few y a few: el significado cambia`, `Few (sin a) es negativo: casi ninguno. A few (con a) es positivo: algunos. Few people saw the need quiere decir que casi nadie veía la necesidad. A few people saw the need diría que algunos sí. Lo mismo con little y a little. El texto usa few para mostrar que la idea llegó demasiado pronto.`, [[`Few people read the notice, so nobody came.`, `Casi nadie leyó el aviso, así que no vino nadie.`, `Few people`], [`A few people read the notice, and three came.`, `Algunas personas leyeron el aviso y vinieron tres.`, `A few people`]], [`«Few people saw the need» quiere decir que…`, `casi nadie lo veía necesario`, `algunos lo veían necesario / todos lo veían necesario`, `Few sin «a» es negativo: casi ninguno.`])
		],
		vocab: `a streetcar = tranvía
a patent = patente
a device = aparato, dispositivo
a model = modelo de prueba
a blade = hoja, lámina
a lever = palanca
sleet = aguanieve
a windshield = parabrisas
a driver = conductor
to shiver = temblar de frío
to distract = distraer
standard equipment = equipamiento de serie`,
		remember: [`Be granted a patent; a device; a model. Pasiva: was granted, was made.`, `Few = casi ninguno; a few = algunos. Una idea puede llegar antes de su tiempo.`],
		exam: EXAM_READ,
		passageTitle: 'The invention behind every windshield',
		text: `On a cold winter day in New York City, a woman from Alabama sat in a streetcar and watched the driver. It was snowing hard, and the driver had a problem: snow and sleet stuck to the glass in front of him. To see the road, he opened the window and cleared the glass by hand, and the icy wind blew straight into the car. The passengers shivered. Mary Anderson, who was visiting from Birmingham, Alabama, thought there must be a better way.

Back home, she made a drawing of her idea: a swinging arm with a rubber blade, fixed to the outside of the glass and moved by a lever inside, so that the driver could clean the window without opening it. She had a model made, and in November 1903 she was granted a patent for what she called a "window cleaning device."

Anderson expected to make money from it. She wrote to a company in Canada and offered to sell the idea. The answer was a polite no: the company said the device had no commercial value. Few people at the time saw the need. Most cars were open, and many people believed that a moving arm would distract drivers rather than help them. Her patent lasted seventeen years, and she never earned money from it.

By the time the patent expired in 1920, cars were becoming common, and closed cars with a windshield were replacing open ones. By the early 1920s, windshield wipers were becoming standard equipment. Today every car has them, and most drivers have never heard her name.

Anderson's story is often told as the story of a good idea that came too early. She saw a real problem, found a simple solution, and was ahead of her time.`,
		tr: `Un frío día de invierno en la ciudad de Nueva York, una mujer de Alabama iba sentada en un tranvía y observaba al conductor. Nevaba fuerte y el conductor tenía un problema: la nieve y el aguanieve se pegaban al vidrio delante de él. Para ver la calle abrió la ventana y limpió el vidrio con la mano, y el viento helado entró directo en el vagón. Los pasajeros temblaban. Mary Anderson, que estaba de visita desde Birmingham, Alabama, pensó que tenía que haber una mejor manera.

De vuelta en casa hizo un dibujo de su idea: un brazo oscilante con una hoja de goma, fijado por fuera del vidrio y movido por una palanca por dentro, para que el conductor pudiera limpiar la ventana sin abrirla. Mandó hacer un modelo y en noviembre de 1903 le concedieron una patente por lo que llamó un «dispositivo para limpiar ventanas».

Anderson esperaba ganar dinero con él. Escribió a una empresa de Canadá y ofreció vender la idea. La respuesta fue un no cortés: la empresa dijo que el aparato no tenía valor comercial. Poca gente veía la necesidad en esa época. La mayoría de los carros eran descubiertos y mucha gente creía que un brazo en movimiento distraería a los conductores en lugar de ayudarlos. Su patente duró diecisiete años y nunca ganó dinero con ella.

Cuando la patente venció en 1920, los carros se estaban volviendo comunes y los carros cerrados con parabrisas reemplazaban a los descubiertos. A principios de los años veinte los limpiaparabrisas se convertían en equipamiento de serie. Hoy todos los carros los tienen y la mayoría de los conductores nunca ha oído su nombre.

La historia de Anderson suele contarse como la de una buena idea que llegó demasiado pronto. Vio un problema real, encontró una solución sencilla y se adelantó a su tiempo.`,
		q: `Where was Mary Anderson when she had the idea? | *on a streetcar in New York City | in her home in Alabama | in a car factory || «…a woman from Alabama sat in a streetcar and watched the driver.» || ¿Dónde estaba Mary Anderson cuando tuvo la idea?
Why did the driver open the window? | He was too hot. | He wanted to talk to the passengers. | *He needed to clear the snow from the glass. || «To see the road, he opened the window and cleared the glass by hand…» || ¿Por qué abrió la ventana el conductor?
What happened to the passengers when the window was open? | *They shivered in the icy wind. | They fell asleep. | They went home. || «…the icy wind blew straight into the car. The passengers shivered.» || ¿Qué les pasó a los pasajeros con la ventana abierta?
What did Anderson's invention look like? | a plastic cover for the glass | *a swinging arm with a rubber blade moved by a lever | a heater inside the window || «…a swinging arm with a rubber blade… moved by a lever inside…» || ¿Cómo era el invento de Anderson?
When was she granted her patent? | *in November 1903 | in November 1893 | in December 1913 || «…in November 1903 she was granted a patent…» || ¿Cuándo le concedieron la patente?
What did she call her invention? | a «snow remover» | a «wiper blade» | *a «window cleaning device» || «…what she called a "window cleaning device."» || ¿Cómo llamó a su invento?
What did Anderson try to do with the idea? | start a streetcar company | *sell it to a company in Canada | give it to the driver || «She wrote to a company in Canada and offered to sell the idea.» || ¿Qué intentó hacer Anderson con la idea?
What was the company's answer? | They wanted to buy it. | They never answered. | *They said it had no commercial value. || «…the company said the device had no commercial value.» || ¿Cuál fue la respuesta de la empresa?
Why did few people see the need for wipers? | Streetcars did not exist yet. | *Most cars were open, and some feared a moving arm would distract drivers. | Everybody already had one. || «Most cars were open, and many people believed that a moving arm would distract drivers…» || ¿Por qué pocas personas veían la necesidad de los limpiaparabrisas?
How long did her patent last? | *seventeen years | seven years | seventy years || «Her patent lasted seventeen years…» || ¿Cuánto duró su patente?
Did Anderson make money from the patent? | Yes, a fortune. | Yes, but only a little. | *No, she never earned money from it. || «…she never earned money from it.» || ¿Ganó dinero Anderson con la patente?
What happened by the early 1920s? | *Wipers were becoming standard equipment. | Wipers were forbidden. | Streetcars disappeared. || «By the early 1920s, windshield wipers were becoming standard equipment.» || ¿Qué pasó a principios de los años veinte?
What does «most drivers have never heard her name» suggest? | Drivers do not use wipers. | *Her part in the invention is not widely known. | Her name was hidden on purpose. || Muchos usan lo que ella ideó sin saber quién fue. || ¿Qué sugiere «most drivers have never heard her name»?
What does the writer think of Anderson's idea? | It was a bad idea. | *It was a good idea that came before its time. | It was copied from another company. || «…a good idea that came too early… ahead of her time.» || ¿Qué piensa el autor de la idea de Anderson?`
	}),
	listen('en_b2_1_listen_pitch', 'A pitch at a small-business contest', {
		covers: ['enb21.modals-likelihood', 'enb21.money', 'enb21.collocations-2', 'enb21.vocabulary'],
		hook: `Dos amigos tienen tres minutos para convencer a un jurado de que una camioneta que repara bicicletas puede ser un buen negocio. El jurado pregunta por el dinero, por el invierno y por lo que puede salir mal.`,
		intro: `Un concurso local de pequeños negocios: Nora y Sam presentan su idea ante un jurado. Oirás cifras (fifteen thousand, a hundred and twenty, ten percent), las expresiones de probabilidad del nivel (we're likely to, we're bound to, there's no way) y las collocations de los negocios (do research, make a profit, pay attention, take responsibility, make a difference). Escucha una vez para entender la idea y otra para apuntar los datos. Algunas preguntas piden detectar lo que el jurado no dice, por ejemplo cuándo duda de un plan.`,
		tips: [
			rule(`Probabilidad: likely to, bound to, no way`, `Para hablar de lo que seguramente pasará: we're likely to (probable), we're bound to (seguro que), there's no way (imposible). Para lo contrario: unlikely to (poco probable). Ejemplo: We're bound to be late (seguro que llegamos tarde) y There's no way we'll win (es imposible que ganemos).`, [[`We're likely to be busy in May.`, `Probablemente tengamos mucho trabajo en mayo.`, `We're likely to be busy`], [`There's no way we'll finish by Friday.`, `No hay manera de que terminemos para el viernes.`, `There's no way`]], [`«We're bound to make mistakes» significa que…`, `seguro que cometeremos errores`, `quizá no cometamos errores / no cometeremos errores`, `Be bound to = es seguro que pasará.`], { visual: pairs(`oyes…`, `significa…`, [[`we're likely to`, `probablemente`], [`we're bound to`, `seguro que, sin duda`], [`there's no way`, `es imposible`], [`unlikely`, `poco probable`]], `Cuatro grados de probabilidad.`) }),
			rule(`Dinero de un negocio: loan, profit, break even`, `Un negocio nuevo necesita capital: take out a loan (pedir un préstamo), save (ahorrar), set aside (apartar). A profit es la ganancia; break even es llegar a no perder ni ganar. Make a profit es la collocation habitual: no se dice «do a profit». La pregunta del jurado When do you expect to break even? quiere saber cuándo recuperarán lo invertido.`, [[`She took out a loan to buy a truck.`, `Pidió un préstamo para comprar una camioneta.`, `took out a loan`], [`Most new shops don't break even in the first year.`, `La mayoría de las tiendas nuevas no llega al punto de equilibrio el primer año.`, `break even`]], [`Ganar dinero con un negocio: make a ____.`, `profit`, `benefit / income`, `La collocation es make a profit.`]),
			rule(`Collocations del discurso de un negocio`, `En un discurso de presentación oirás parejas fijas: do research (investigar), make a difference (cambiar algo para bien), pay attention to (prestar atención a), take responsibility (asumir la responsabilidad), make progress. No se traducen palabra por palabra: aprende la pareja. Fíjate también en el tono: el jurado usa preguntas cortas y los candidatos responden con datos.`, [[`I did some research before I bought the car.`, `Investigué un poco antes de comprar el carro.`, `did some research`], [`Good companies take responsibility for their mistakes.`, `Las buenas empresas asumen la responsabilidad de sus errores.`, `take responsibility`]], [`Prestar atención: ____ attention.`, `pay`, `make / do`, `La collocation es pay attention.`])
		],
		vocab: `a pitch = presentación para convencer
a contest = concurso
a judge = juez, miembro del jurado
a van = camioneta, furgoneta
a repair = reparación
a survey = encuesta
a profit = ganancia
to break even = llegar al punto de equilibrio
to set aside = apartar
a commuter = persona que viaja a diario
a garage = garaje, cochera
a customer = cliente`,
		remember: [`Likely to (probable), bound to (seguro), there's no way (imposible).`, `Make a profit, take out a loan, break even. Do research, pay attention, take responsibility, make a difference.`],
		exam: EXAM_LISTEN,
		speakers: { Judge: 'female', Nora: 'female', Sam: 'male' },
		passageTitle: 'A pitch at a small-business contest',
		text: `Judge: Welcome, Nora and Sam. You have three minutes. What's your idea?
Nora: Thank you. Thousands of people in this city ride bikes to work, but when something breaks, a repair shop can take a week to fix it. Our idea is a repair van that comes to you, to apartment buildings and offices.
Sam: We did our research. We surveyed one hundred and twenty cyclists, and most said they would pay for a repair at their door. A basic repair costs forty dollars, and we're likely to do six or seven a day in spring.
Judge: Isn't there already a bike shop downtown?
Nora: There is, but it closes at five, and it doesn't come to you. Our customers pay a little more for the convenience.
Judge: How much money do you need?
Nora: Fifteen thousand dollars, for a used van and tools. We've saved four thousand, and we're asking the contest for the rest. If we don't win, we'll take out a small loan.
Judge: What about winter? Nobody is likely to fix a bike in January.
Sam: Good point. There's no way we'll make a profit in December. But many people ride all year, and in winter we'd work indoors, in office garages. We'd also sell lights and gloves.
Judge: And if the van breaks down?
Nora: We're bound to have some bad days. That's why we set aside ten percent of every payment for repairs.
Judge: When do you expect to break even?
Sam: Within eight months, if everything goes well.
Judge: That sounds optimistic.
Sam: Maybe, but our numbers are careful.
Judge: Last question. Why should we choose you?
Sam: Because we pay attention to what customers need, and we take responsibility when something goes wrong.
Nora: And we make a difference: fewer cars on the road and healthier neighbors.
Judge: Thank you. We'll announce the winner on Friday at six.`,
		tr: `Jurado: Bienvenidos, Nora y Sam. Tienen tres minutos. ¿Cuál es su idea?
Nora: Gracias. Miles de personas de esta ciudad van al trabajo en bicicleta, pero cuando algo se rompe, un taller puede tardar una semana en arreglarlo. Nuestra idea es una camioneta de reparación que va a donde usted está, a los edificios de apartamentos y a las oficinas.
Sam: Hicimos nuestra investigación. Encuestamos a ciento veinte ciclistas y la mayoría dijo que pagaría por una reparación en su puerta. Una reparación básica cuesta cuarenta dólares y probablemente hagamos seis o siete al día en primavera.
Jurado: ¿No hay ya una tienda de bicicletas en el centro?
Nora: Sí, pero cierra a las cinco y no va a su casa. Nuestros clientes pagan un poco más por la comodidad.
Jurado: ¿Cuánto dinero necesitan?
Nora: Quince mil dólares, para una camioneta usada y herramientas. Hemos ahorrado cuatro mil y le pedimos el resto al concurso. Si no ganamos, pediremos un préstamo pequeño.
Jurado: ¿Y en invierno? Es poco probable que alguien repare una bicicleta en enero.
Sam: Buen punto. No hay manera de que obtengamos ganancias en diciembre. Pero mucha gente anda en bici todo el año, y en invierno trabajaríamos adentro, en los estacionamientos de las oficinas. También venderíamos luces y guantes.
Jurado: ¿Y si la camioneta se descompone?
Nora: Seguro que tendremos algunos días malos. Por eso apartamos el diez por ciento de cada pago para reparaciones.
Jurado: ¿Cuándo esperan llegar al punto de equilibrio?
Sam: En ocho meses, si todo va bien.
Jurado: Suena optimista.
Sam: Quizá, pero nuestras cifras son prudentes.
Jurado: Última pregunta. ¿Por qué deberíamos elegirlos?
Sam: Porque prestamos atención a lo que los clientes necesitan y asumimos la responsabilidad cuando algo sale mal.
Nora: Y marcamos la diferencia: menos carros en la calle y vecinos más sanos.
Jurado: Gracias. Anunciaremos al ganador el viernes a las seis.`,
		q: `What is the idea of the pitch? | a bike rental shop | *a repair van for bicycles | a taxi service || «Our idea is a repair van that comes to you…» || ¿Cuál es la idea de la presentación?
Why do Nora and Sam think a van is better than a shop? | Vans are cheaper than shops. | Shops don't repair bikes. | *Customers don't have to wait a week or go to a shop. || «…a repair shop can take a week to fix it. Our idea is a repair van that comes to you…» || ¿Por qué creen que una camioneta es mejor que una tienda?
How did they do their research? | *They surveyed 120 cyclists. | They read a book. | They asked the judge. || «We surveyed one hundred and twenty cyclists…» || ¿Cómo hicieron su investigación?
How much does a basic repair cost? | thirty dollars | fifty dollars | *forty dollars || «A basic repair costs forty dollars…» || ¿Cuánto cuesta una reparación básica?
How many repairs a day do they expect in spring? | *six or seven | two or three | twenty || «…we're likely to do six or seven a day in spring.» || ¿Cuántas reparaciones al día esperan en primavera?
How much money do they need? | four thousand dollars | *fifteen thousand dollars | forty thousand dollars || «Fifteen thousand dollars, for a used van and tools.» || ¿Cuánto dinero necesitan?
How much have they already saved? | *four thousand dollars | fifteen thousand dollars | one hundred and twenty dollars || «We've saved four thousand…» || ¿Cuánto han ahorrado ya?
What will they do if they don't win the contest? | give up the idea | ask the judge for a job | *take out a small loan || «If we don't win, we'll take out a small loan.» || ¿Qué harán si no ganan el concurso?
What does Sam mean by «There's no way we'll make a profit in December»? | They expect to earn a lot. | *They are sure they will not earn money in December. | They will close in December. || There's no way = es imposible: en invierno hay menos clientes. || ¿Qué quiere decir Sam con «There's no way we'll make a profit in December»?
What will they do in winter? | stop working | move to another city | *work indoors and sell lights and gloves || «…in winter we'd work indoors, in office garages. We'd also sell lights and gloves.» || ¿Qué harán en invierno?
Why do they set aside ten percent of every payment? | to pay taxes | *to pay for repairs to the van | to pay the judges || «We're bound to have some bad days. That's why we set aside ten percent… for repairs.» || ¿Por qué apartan el diez por ciento de cada pago?
When do they expect to break even? | *in eight months | in two months | in two years || «Within eight months, if everything goes well.» || ¿Cuándo esperan llegar al punto de equilibrio?
What does the judge's comment «That sounds optimistic» imply? | The judge likes everything. | The judge wants to end the contest. | *The judge doubts the plan a little. || El jurado no cree del todo en un plazo tan corto. || ¿Qué implica el comentario del jurado «That sounds optimistic»?
When will the winner be announced? | *on Friday at six | on Monday at six | on Friday at nine || «We'll announce the winner on Friday at six.» || ¿Cuándo se anunciará al ganador?`
	}),
	read('en_b2_1_read_dust_bowl', 'The Dust Bowl', {
		covers: ['enb21.participle-clauses', 'enb21.perfect-forms', 'enb21.money', 'enb21.vocabulary'],
		hook: `En los años treinta, el viento levantó el suelo de las llanuras del sur y lo convirtió en tormentas de polvo negras. Cientos de miles de familias dejaron sus granjas. No fue solo mala suerte: la gente había ayudado a causarlo.`,
		intro: `El Dust Bowl fue un desastre ecológico y humano de los años treinta en las llanuras del sur de Estados Unidos. El texto cuenta por qué ocurrió, cómo vivieron las familias y adónde fueron. Verás las participle clauses del nivel (Having removed the grass, they had nothing to protect the soil) y las formas perfectas (is said to have reached). Lee una vez para el hilo de la historia y otra para las preguntas. Varias piden inferir lo que el autor sugiere sin decirlo directamente.`,
		tips: [
			rule(`Participle clauses en un texto histórico`, `Una participle clause une dos acciones con el mismo sujeto. Having removed the grass, they had nothing to protect the soil: Primero quitaron la hierba, después se quedaron sin protección. Having + participio = hecho previo y terminado. El participio pasivo también sirve: Built in 1900, the barn was still standing. El sujeto de la parte principal es quien hace la primera acción.`, [[`Having lost their crops, many farmers left the region.`, `Después de perder sus cosechas, muchos agricultores dejaron la región.`, `Having lost`], [`Covered in dust, the town looked deserted.`, `Cubierto de polvo, el pueblo parecía abandonado.`, `Covered in dust`]], [`____ their crops, many farmers left the region.`, `Having lost`, `Losing having / Having losing`, `Una acción previa y terminada: having + participio.`], { visual: pairs(`participle clause`, `significa…`, [[`Having removed the grass,`, `después de quitar la hierba,`], [`Covered in dust,`, `cubierto de polvo,`], [`Seeming to be everywhere,`, `pareciendo estar en todas partes,`], [`Not knowing what to do,`, `sin saber qué hacer,`]], `El sujeto de las dos partes es el mismo.`) }),
			rule(`Formas perfectas: seem to have, having been`, `Para hablar de algo anterior al momento presente de la frase usa la forma perfecta: The farmers seem to have ignored the warning (parece que ignoraron). Having been told, they changed their methods (después de que les dijeron). Con deny y regret: He denied having plowed too deep. Regret having + participio = lamentar algo que hiciste.`, [[`The farmers seem to have ignored the warnings.`, `Parece que los agricultores ignoraron las advertencias.`, `seem to have ignored`], [`Having been told about the danger, they changed their methods.`, `Después de que les advirtieron del peligro, cambiaron sus métodos.`, `Having been told`]], [`Parece que ignoraron la advertencia: They ____ ignored the warning.`, `seem to have`, `seem to / seems to have`, `Seem + to have + participio = algo ya pasado.`]),
			rule(`Causa y consecuencia en la historia`, `Para explicar por qué ocurrió algo, el texto usa led to (llevó a), caused (causó), because of (por) y as a result (como resultado). Una buena lectura apunta la cadena: precios altos → más arado → sin hierba → sequía → polvo. Y distingue el hecho (the soil blew away) de la opinión del autor (people helped cause it).`, [[`High wheat prices led to more plowing.`, `Los precios altos del trigo llevaron a arar más tierra.`, `led to`], [`As a result of the drought, the soil turned to powder.`, `Como resultado de la sequía, el suelo se convirtió en polvo.`, `As a result of`]], [`Years of drought ____ to terrible dust storms.`, `led`, `made / did`, `Lead to = llevar a, ser causa de: led to.`], { visual: { kind: `moves`, caption: `La cadena de causas del Dust Bowl.`, moves: [{ label: `1920s`, de: [`high prices, tractors`] }, { label: `Plowing`, de: [`the grass is removed`] }, { label: `1930s`, de: [`drought, strong wind`] }, { label: `1935`, de: [`Black Sunday`] }, { label: `After`, de: [`new farming methods`] }] } })
		],
		vocab: `a drought = sequía
the soil = la tierra, el suelo
a prairie = pradera
wheat = trigo
a tractor = tractor
a windbreak = cortavientos
a dust storm = tormenta de polvo
a migrant = migrante
a harvest = cosecha
to plow = arar
to rotate crops = rotar cultivos
a foreclosure = embargo`,
		remember: [`Having + participio: algo previo y terminado. Covered in dust, Built in 1900: participio pasivo.`, `Seem to have, having been: formas perfectas. Led to, as a result of: causa y consecuencia.`],
		exam: EXAM_READ,
		passageTitle: 'The Dust Bowl',
		text: `In the 1930s, a huge area of the southern Great Plains, including parts of Oklahoma, Texas and Kansas, became known as the Dust Bowl. It was not only bad luck. Farmers had helped to create it.

For thousands of years, native prairie grass had held the soil in place. But during and after the First World War, wheat prices were high and tractors made plowing easy. Farmers plowed up millions of acres of grass and planted wheat. Having removed the grass, they had nothing left to protect the soil when the rains stopped.

A drought began in the early 1930s and lasted much of the decade. The wheat died, the dry soil turned to powder, and the strong prairie winds lifted it into the air. On April 14, 1935, a day later called Black Sunday, a huge wall of dust rolled across the plains and turned afternoon into night. A year earlier, dust from the plains is said to have reached Washington, D.C. Families hung wet sheets over their windows, and many children and old people became seriously ill.

Many farmers were already in debt, and banks took the land of those who could not pay. Millions of people left the Plains states during the decade. Many drove west to California in old cars loaded with furniture, hoping to find work picking fruit. They were often called "Okies," even when they were not from Oklahoma, and they were not always welcome. John Steinbeck described such a family in The Grapes of Wrath, published in 1939.

The government responded. Farmers were taught to plow along the curves of the land, to rotate their crops and to leave plant waste in the fields, and millions of trees were planted in long rows to slow the wind. The Soil Conservation Service was created in 1935. When the rains finally returned around 1939 and 1940, the worst was over. The Dust Bowl is remembered as an environmental disaster that people helped cause, and as proof that farming methods matter.`,
		tr: `En los años treinta, una enorme zona del sur de las Grandes Llanuras, que incluía partes de Oklahoma, Texas y Kansas, llegó a conocerse como el Dust Bowl. No fue solo mala suerte. Los agricultores habían ayudado a crearlo.

Durante miles de años, la hierba nativa de la pradera había mantenido el suelo en su lugar. Pero durante y después de la Primera Guerra Mundial, el precio del trigo era alto y los tractores facilitaban el arado. Los agricultores araron millones de acres de hierba y sembraron trigo. Después de quitar la hierba, no les quedó nada que protegiera el suelo cuando dejó de llover.

Una sequía empezó a principios de los años treinta y duró gran parte de la década. El trigo murió, el suelo seco se volvió polvo y los fuertes vientos de la pradera lo levantaron en el aire. El 14 de abril de 1935, un día que después se llamó el Domingo Negro, una enorme pared de polvo rodó por las llanuras y convirtió la tarde en noche. Un año antes, el polvo de las llanuras llegó, según se dice, hasta Washington, D.C. Las familias colgaron sábanas mojadas en las ventanas y muchos niños y ancianos enfermaron gravemente.

Muchos agricultores ya estaban endeudados y los bancos se quedaron con las tierras de quienes no podían pagar. Millones de personas dejaron los estados de las llanuras durante la década. Muchas viajaron al oeste, a California, en carros viejos cargados de muebles, con la esperanza de encontrar trabajo recogiendo fruta. Con frecuencia las llamaban «Okies», aunque no fueran de Oklahoma, y no siempre eran bienvenidas. John Steinbeck describió a una familia así en Las uvas de la ira, publicada en 1939.

El gobierno reaccionó. A los agricultores se les enseñó a arar siguiendo las curvas del terreno, a rotar los cultivos y a dejar los restos de las plantas en los campos, y se plantaron millones de árboles en largas hileras para frenar el viento. En 1935 se creó el Servicio de Conservación de Suelos. Cuando por fin volvieron las lluvias, hacia 1939 y 1940, lo peor había pasado. El Dust Bowl se recuerda como un desastre ecológico que la gente ayudó a causar, y como prueba de que los métodos de cultivo importan.`,
		q: `Where was the Dust Bowl? | in the Pacific Northwest | *in the southern Great Plains | in New England || «…the southern Great Plains, including parts of Oklahoma, Texas and Kansas…» || ¿Dónde estaba el Dust Bowl?
What had held the soil in place for thousands of years? | forests | irrigation canals | *native prairie grass || «…native prairie grass had held the soil in place.» || ¿Qué había mantenido el suelo en su lugar durante miles de años?
Why did farmers plow up the grass? | *Wheat prices were high and tractors made plowing easy. | The government made them. | They wanted to plant trees. || «…wheat prices were high and tractors made plowing easy.» || ¿Por qué araron los agricultores la hierba?
What does «Having removed the grass, they had nothing left to protect the soil» suggest? | The grass was never important. | The soil protected itself. | *The farmers took away the soil's natural protection. || Quitaron la hierba y el suelo quedó sin nada que lo sujetara. || ¿Qué sugiere «Having removed the grass, they had nothing left to protect the soil»?
What began in the early 1930s? | *a long drought | a flood | a war || «A drought began in the early 1930s and lasted much of the decade.» || ¿Qué empezó a principios de los años treinta?
What happened on Black Sunday? | A tornado destroyed a town. | *A wall of dust turned the afternoon into night. | It finally rained. || «…a huge wall of dust rolled across the plains and turned afternoon into night.» || ¿Qué pasó el Domingo Negro?
What did families do about the dust in their houses? | *They hung wet sheets over the windows. | They planted trees. | They left at once. || «Families hung wet sheets over their windows…» || ¿Qué hacían las familias contra el polvo en sus casas?
Who became seriously ill? | only the farmers | the government workers | *many children and old people || «…many children and old people became seriously ill.» || ¿Quiénes enfermaron gravemente?
Why did banks take land from many farmers? | The land was needed for roads. | *The farmers were in debt and could not pay. | The farmers sold it. || «Many farmers were already in debt, and banks took the land of those who could not pay.» || ¿Por qué los bancos se quedaron con tierras de muchos agricultores?
Where did many people go? | to Canada | to the East Coast | *to California || «Many drove west to California… hoping to find work picking fruit.» || ¿Adónde fueron muchas personas?
What does «they were not always welcome» suggest? | Californians invited them. | *Some people in California treated them badly. | They stayed away from California. || El autor sugiere que a veces los rechazaban, sin explicar cómo. || ¿Qué sugiere «they were not always welcome»?
Who described such a family in a book published in 1939? | *John Steinbeck | the Soil Conservation Service | the farmers || «John Steinbeck described such a family in The Grapes of Wrath, published in 1939.» || ¿Quién describió a una familia así en un libro de 1939?
What did the government teach farmers to do? | to plow deeper | to plant only wheat | *to plow along the curves of the land and rotate crops || «Farmers were taught to plow along the curves of the land, to rotate their crops…» || ¿Qué se les enseñó a hacer a los agricultores?
What does the writer mean by «an environmental disaster that people helped cause»? | *Human farming methods made it worse. | Nature alone caused it. | It could not have been avoided. || «…an environmental disaster that people helped cause…» Y «proof that farming methods matter». || ¿Qué quiere decir el autor con «an environmental disaster that people helped cause»?`
	}),
	cloze('en_b2_1_text_turning_point', 'The day I changed my mind', {
		covers: ['enb21.past-perfect-continuous', 'enb21.future-in-past', 'enb21.mixed-conditionals', 'enb21.unreal-present', 'enb21.modals-past', 'enb21.participle-clauses', 'enb21.perfect-forms', 'enb21.money', 'enb21.health', 'enb21.phrasal-4', 'enb21.idioms-1', 'enb21.collocations-2'],
		hook: `Una columna de revista en primera persona: un hombre que llevaba diez años en un banco y que, un día, cambió de vida. Dieciséis huecos con la gramática y el vocabulario del nivel, entre ellos cuatro palabras formadas o parejas fijas.`,
		intro: `Una columna de revista, «The day I changed my mind», cuenta cómo alguien deja un trabajo seguro para abrir una panadería. En el texto faltan dieciséis palabras o expresiones: tiempos del nivel (un past perfect continuous, el futuro visto desde el pasado, un mixed conditional), el unreal present, un modal del pasado, una participle clause, una forma perfecta y vocabulario: dos phrasal verbs, un idiom, un par de parejas fijas, una palabra con prefijo y otra con sufijo. Cada hueco tiene una pista pequeña: lee la frase entera antes de escribir.`,
		tips: [
			rule(`Pregúntate qué idea expresa el hueco`, `Antes de escribir, decide la idea: ¿algo que duró hasta un momento del pasado? (had been + -ing); ¿lo que pensabas hacer? (was going to); ¿condición imposible del pasado con efecto hoy? (If I had listened, … not be so tired); ¿algo que no hacía falta? (needn't have + participio); ¿una acción ya terminada antes de otra? (Having + participio). La idea te da la forma.`, [[`By noon they had been waiting for two hours.`, `Al mediodía llevaban dos horas esperando.`, `had been waiting`], [`If I had taken that job, I would be living in Denver now.`, `Si hubiera aceptado ese trabajo, ahora viviría en Denver.`, `had taken`]], [`Una acción terminada antes de otra: ____ finished the report, he went home.`, `Having`, `Have / Being`, `Una acción previa y terminada: Having + participio.`], { visual: pairs(`quieres decir`, `usa`, [[`algo que duró hasta entonces`, `had been + -ing`], [`lo que pensaba hacer`, `was going to`], [`no hacía falta, pero lo hice`, `needn't have + participio`], [`ya es hora de que…`, `it's high time + pasado`]], `Cuatro ideas del texto y su forma.`) }),
			rule(`Phrasal verbs, idioms y parejas fijas`, `Fíjate en la expresión completa: come down with (enfermarse de) lleva with detrás; cut back on lleva on; pay attention, take a risk, make a living son parejas fijas; on the fence es un idiom que no se traduce palabra por palabra. Un hueco que parece pedir una palabra suelta puede pedir parte de una expresión: lee lo que viene después.`, [[`She came down with the flu in March.`, `Se enfermó de gripe en marzo.`, `came down with`], [`He took a big risk and quit his job.`, `Corrió un gran riesgo y dejó su trabajo.`, `took a big risk`]], [`Quiere abrir su empresa: He wants to set ____ his own company.`, `up`, `over / through`, `Set up = fundar u organizar algo.`]),
			rule(`Formación de palabras y formas perfectas`, `Un prefijo da el contrario (happy → unhappy) y un sufijo cambia la clase de palabra (free → freedom, un sustantivo). Una forma perfecta habla de algo ya pasado: seems to have been (parece que fue), regret having done. Pregúntate: ¿necesito un adjetivo o un sustantivo? ¿lo que cuento ya pasó?`, [[`She was unable to sleep that night.`, `No pudo dormir esa noche.`, `unable`], [`He seems to have forgotten the meeting.`, `Parece que olvidó la reunión.`, `seems to have forgotten`]], [`Del adjetivo kind se forma el sustantivo ____ (con -ness).`, `kindness`, `kindly / kinded`, `Adjetivo + -ness = sustantivo: kind → kindness.`])
		],
		vocab: `a bank = banco
an accountant = contador
a bakery = panadería
savings = ahorros
a baker = panadero
a decision = decisión
exhausted = agotado
to resign = renunciar
a habit = costumbre
a wife = esposa
a doctor = médico
a flu = gripe`,
		remember: [`Antes de escribir, decide la idea del hueco: duración, plan visto desde el pasado, condición irreal, algo que no hacía falta, una acción previa terminada.`, `Phrasal verbs e idioms: lee la expresión entera. Prefijo = contrario; sufijo = otra clase de palabra.`],
		text: `By last spring I [had been working|tiempo · llevaba diez años y aún seguía|worked,was working,have worked|By last spring + for ten years: ya llevaba una duración hasta ese momento, past perfect continuous.] at the same bank for ten years, and every spring I said I [was going to|el futuro visto desde el pasado|will,going to,have gone to|Desde el pasado, el plan que tenía: was going to + verbo.] quit. I never did. The pay was good, and I was afraid. I did not [pay|pareja fija · attention|make,do,take|Se dice pay attention.] much attention to my health, and last winter I [came down|phrasal verb · enfermarse de|got over,fell through,took on|Come down with = enfermarse de algo.] with a terrible flu. My doctor told me to [cut back|phrasal verb · reducir|come down,set up,fall through|Cut back on = reducir una cantidad.] on work, but I kept going. I felt more and more [unhappy|lo contrario de happy|inhappy,dishappy,imhappy|Lo contrario de happy es unhappy (un-).], and my body was tired.

"If I [had listened|condicional mixto · pasado con efecto hoy|listened,would have listened,have listened|If I had listened (pasado) + would not be (presente): mixed conditional.] to my body earlier, I would not be so exhausted now," I told my wife. She smiled. "It's high time you [asked|it's high time + pasado|ask,will ask,are asking|Después de it's high time va el pasado simple: asked.] yourself what you really want," she said. Nobody had asked me to stay late, so I [needn't have|modal del pasado · no hacía falta|mustn't have,can't have,wouldn't have|Nadie lo pidió: no hacía falta, needn't have + participio.] worked every weekend. I had been doing it out of habit and fear.

For months I was on the [fence|idiom · indeciso|road,wall,bridge|On the fence = indeciso, sin elegir.]. Friends said there was [no way|imposible|not way,no ways,any way|There's no way = es imposible.] I could make a living from bread. [Having|participle clause · acción terminada antes|Have,Being,Been|Una acción previa y terminada: Having + participio.] saved enough money, and with a small [loan|dinero del banco|raise,tax,budget|Un préstamo del banco: a loan.] from the bank, I decided to take a [risk|pareja fija · take a…|danger,threat,fear|La pareja fija es take a risk.]. I resigned in June. Resigning seems to [have been|forma perfecta · ya pasó|been,had been,being|Seems to have been: forma perfecta de algo que ya pasó.] the best decision of my life. Every morning, when I open the bakery, I feel a sense of [freedom|sustantivo de free|freely,freeness,freed|Después de a sense of va un sustantivo: freedom.].`,
		tr: `En la primavera pasada llevaba diez años en el mismo banco y cada primavera decía que iba a renunciar. Nunca lo hice. El sueldo era bueno y tenía miedo. Tampoco prestaba mucha atención a mi salud, y el invierno pasado me dio una gripe terrible. Mi médico me dijo que redujera el trabajo, pero seguí adelante. Me sentía cada vez más infeliz y mi cuerpo estaba cansado.

«Si hubiera escuchado a mi cuerpo antes, ahora no estaría tan agotado», le dije a mi esposa. Ella sonrió. «Ya es hora de que te preguntes qué quieres de verdad», dijo. Nadie me había pedido quedarme hasta tarde, así que no hacía falta que trabajara todos los fines de semana. Lo hacía por costumbre y por miedo.

Durante meses estuve indeciso. Mis amigos decían que era imposible ganarme la vida con el pan. Con suficiente dinero ahorrado y con un pequeño préstamo del banco, decidí correr el riesgo. Renuncié en junio. Renunciar parece haber sido la mejor decisión de mi vida. Cada mañana, cuando abro la panadería, siento una sensación de libertad.`
	}),
	listen('en_b2_1_listen_radio_call', 'A radio call-in show about the cost of living', {
		covers: ['enb21.idioms-1', 'enb21.modals-likelihood', 'enb21.unreal-present', 'enb21.cities', 'enb21.money'],
		hook: `Un programa de radio pregunta: ¿se está volviendo demasiado caro vivir en la ciudad? Un jubilado y una enfermera llaman con opiniones, quejas y expresiones que no se entienden palabra por palabra.`,
		intro: `Un programa de radio con llamadas de los oyentes: la presentadora, Joan, habla con Carl (jubilado) y con Priya (enfermera) del precio de la comida y de la renta. Oirás opiniones con actitud (I doubt it, I'd rather the city did something, if I were her, it isn't a piece of cake) y los idioms del nivel: cost an arm and a leg, once in a blue moon, the last straw, on the fence, in hot water. Escucha una vez para saber quién opina qué y otra para entender el sentido de cada expresión por el contexto. Algunas preguntas piden inferir lo que sienten los hablantes.`,
		tips: [
			rule(`Idioms por el contexto`, `En la radio los idioms se entienden por la situación, no por las palabras. Si alguien dice que algo costs an arm and a leg mientras habla de precios, es que es carísimo. Si dice que un problema was the last straw, es el que colmó su paciencia. Pregúntate: ¿qué quiere decir en esta frase?`, [[`A new car costs an arm and a leg these days.`, `Un carro nuevo cuesta un ojo de la cara en estos días.`, `costs an arm and a leg`], [`When the bus broke down again, it was the last straw.`, `Cuando el autobús se descompuso otra vez, fue la gota que colmó el vaso.`, `the last straw`]], [`«The last straw» es…`, `el último problema que colma la paciencia`, `el primer problema / una bebida`, `The last straw = la gota que colma el vaso.`], { visual: pairs(`oyes…`, `significa…`, [[`costs an arm and a leg`, `cuesta muchísimo`], [`once in a blue moon`, `muy rara vez`], [`the last straw`, `la gota que colma el vaso`], [`on the fence`, `indeciso`]], `Cuatro idioms del programa.`) }),
			rule(`Actitud: I doubt it, I'd rather, if I were her`, `Los hablantes muestran lo que piensan con frases cortas. I doubt it (lo dudo) es una respuesta escéptica. I'd rather the city did something (preferiría que la ciudad hiciera algo) es una preferencia, con pasado de verdad irreal. If I were her, I'd ask… (yo, en su lugar, pediría…) da un consejo. Escucha el tono: ¿acepta, duda o aconseja?`, [[`I doubt it. Rents are unlikely to fall this year.`, `Lo dudo. Es poco probable que las rentas bajen este año.`, `I doubt it`], [`If I were you, I'd talk to the landlord.`, `Yo, en tu lugar, hablaría con el casero.`, `If I were you`]], [`«If I were you, I'd wait a month» es un…`, `consejo`, `recuerdo / una queja`, `If I were + persona, I'd… = consejo.`]),
			rule(`Dos opiniones opuestas y una conclusión`, `En un debate de radio cada hablante defiende una postura y a veces alguien se queda en medio. Si te preguntan «¿quién tiene razón?» y contestas Both of them, ves razón en los dos lados; si contestas Neither of them, en ninguno. Apunta quién dice qué y quién duda.`, [[`Both of them are right, in a way.`, `Los dos tienen razón, en cierto modo.`, `Both of them`], [`It isn't a piece of cake either way.`, `No es fácil de ninguna de las dos maneras.`, `either way`]], [`«Both of them» al elegir entre dos opiniones significa…`, `las dos tienen algo de razón`, `ninguna tiene razón / la primera`, `Both = las dos; Priya no elige un lado.`])
		],
		vocab: `a call-in show = programa con llamadas
a caller = oyente que llama
retired = jubilado
groceries = compras del súper
a shift = turno
a nurse = enfermera
a landlord = casero
a listener = oyente
a fair deal = trato justo
to ask for a raise = pedir un aumento
a phone line = línea telefónica
to be short of = andar escaso de`,
		remember: [`Los idioms se entienden por el contexto: cost an arm and a leg = muy caro; the last straw = la gota; on the fence = indeciso.`, `I doubt it = lo dudo; I'd rather + pasado = prefiero que; if I were her = en su lugar.`],
		exam: EXAM_LISTEN,
		speakers: { Joan: 'female', Carl: 'male', Priya: 'female' },
		passageTitle: 'A radio call-in show about the cost of living',
		text: `Joan: Welcome back to Open Line. Today's question: is it getting too expensive to live in our city? Our first caller is Carl. Go ahead, Carl.
Carl: Thanks, Joan. I'm retired, and I'll be honest: a trip to the supermarket costs an arm and a leg now. I eat out only once in a blue moon.
Joan: Do you think prices will come down?
Carl: I doubt it. They're bound to keep going up. And I'd rather the city did something about housing, because young people can't afford to stay here.
Joan: Interesting. Our next caller is Priya, a nurse. Hi, Priya.
Priya: Hi, Joan. I love my job, but my landlord just raised my rent by two hundred dollars. That was the last straw. I'd have to work extra shifts just to stay in my apartment.
Joan: So are you moving?
Priya: I'm on the fence. My family lives three hours away, and rents there are much lower. But my hospital is here, and I'd have to find a new job.
Joan: Carl, what would you tell her?
Carl: If I were her, I'd ask for a raise first. Hospitals are short of nurses, so she has more power than she thinks.
Priya: I did ask. They said maybe next year.
Joan: A listener just sent a text: "Move to a smaller town; everything is cheaper." Another says: "Small towns don't have enough jobs." Priya, who's right?
Priya: Both of them. Honestly, it isn't a piece of cake either way.
Joan: Well said. Many listeners say they're in hot water with their rent. Carl, anything to add?
Carl: Just one thing: talk to your neighbors. Half of them are probably in the same situation, and together you can ask the landlord for a fair deal.
Joan: Good advice. Thank you both. After the news, the mayor answers your questions. Stay with us.`,
		tr: `Joan: Bienvenidos de nuevo a Línea Abierta. La pregunta de hoy: ¿se está volviendo demasiado caro vivir en nuestra ciudad? Nuestro primer oyente es Carl. Adelante, Carl.
Carl: Gracias, Joan. Estoy jubilado y voy a ser sincero: ir al supermercado cuesta un ojo de la cara ahora. Yo como fuera muy de vez en cuando.
Joan: ¿Cree que los precios bajarán?
Carl: Lo dudo. Seguramente seguirán subiendo. Y preferiría que la ciudad hiciera algo con la vivienda, porque los jóvenes no pueden permitirse quedarse aquí.
Joan: Interesante. Nuestra siguiente oyente es Priya, una enfermera. Hola, Priya.
Priya: Hola, Joan. Me encanta mi trabajo, pero mi casero acaba de subirme la renta doscientos dólares. Esa fue la gota que colmó el vaso. Tendría que hacer turnos extra solo para quedarme en mi apartamento.
Joan: ¿Entonces se va a mudar?
Priya: Estoy indecisa. Mi familia vive a tres horas y las rentas allá son mucho más bajas. Pero mi hospital está aquí y tendría que buscar un trabajo nuevo.
Joan: Carl, ¿qué le diría?
Carl: Yo, en su lugar, primero pediría un aumento. Hacen falta enfermeras en los hospitales, así que tiene más poder del que cree.
Priya: Ya lo pedí. Dijeron que quizá el año que viene.
Joan: Un oyente acaba de mandar un mensaje: «Múdese a un pueblo más pequeño; todo es más barato». Otro dice: «En los pueblos pequeños no hay suficientes trabajos». Priya, ¿quién tiene razón?
Priya: Los dos. Sinceramente, no es fácil de ninguna de las dos maneras.
Joan: Bien dicho. Muchos oyentes dicen que están en apuros con la renta. Carl, ¿algo que añadir?
Carl: Solo una cosa: hablen con sus vecinos. La mitad de ellos probablemente está en la misma situación y entre todos pueden pedirle al casero un trato justo.
Joan: Buen consejo. Gracias a los dos. Después de las noticias, el alcalde responde a sus preguntas. Quédense con nosotros.`,
		q: `What is today's question on the show? | whether the city needs a new supermarket | *whether it is getting too expensive to live in the city | whether the mayor should resign || «…is it getting too expensive to live in our city?» || ¿Cuál es la pregunta del programa de hoy?
What does Carl mean by «costs an arm and a leg»? | It is hard to carry. | It hurts. | *It is very expensive. || Habla de lo que cuesta ir al supermercado: es muy caro. || ¿Qué quiere decir Carl con «costs an arm and a leg»?
How often does Carl eat out? | *very rarely | every day | every weekend || «I eat out only once in a blue moon.» || ¿Con qué frecuencia come fuera Carl?
What does Carl think about prices? | They will fall soon. | They are lower than before. | *They will keep rising. || «They're bound to keep going up.» || ¿Qué piensa Carl de los precios?
What does Carl want the city to do? | *do something about housing | build more supermarkets | lower taxes || «I'd rather the city did something about housing…» || ¿Qué quiere Carl que haga la ciudad?
Who is Priya? | a doctor | *a nurse | a landlord || «Our next caller is Priya, a nurse.» || ¿Quién es Priya?
By how much did her rent go up? | *two hundred dollars | one hundred dollars | three hundred dollars || «…my landlord just raised my rent by two hundred dollars.» || ¿Cuánto subió su renta?
What does «That was the last straw» mean? | It was the first problem. | She likes the rent. | *It was the final problem that made her lose patience. || Fue el último problema en una serie de problemas. || ¿Qué significa «That was the last straw»?
What does «I'm on the fence» show about Priya? | She has decided to move. | *She has not decided yet. | She wants to build a fence. || Priya explica ventajas e inconvenientes de irse. || ¿Qué muestra «I'm on the fence» sobre Priya?
Why isn't moving easy for Priya? | Her family lives next door. | Rents are higher there. | *She would have to find a new job. || «…my hospital is here, and I'd have to find a new job.» || ¿Por qué no es fácil mudarse para Priya?
What does Carl advise Priya to do first? | quit her job | *ask for a raise | move to another town || «If I were her, I'd ask for a raise first.» || ¿Qué le aconseja Carl a Priya hacer primero?
What was the hospital's answer? | *maybe next year | yes, right away | no, never || «I did ask. They said maybe next year.» || ¿Cuál fue la respuesta del hospital?
What does Priya mean by «it isn't a piece of cake either way»? | Both choices are easy. | She wants some cake. | *Both choices are hard. || A piece of cake = muy fácil; con «isn't», las dos opciones son difíciles. || ¿Qué quiere decir Priya con «it isn't a piece of cake either way»?
What is Carl's last piece of advice? | *to talk with neighbors and ask the landlord for a fair deal | to leave the city | to stop eating out || «…talk to your neighbors… together you can ask the landlord for a fair deal.» || ¿Cuál es el último consejo de Carl?`
	}),
	dictation('en_b2_1_dictation_money', 'Dinero y salud', {
		covers: ['enb21.money', 'enb21.health', 'enb21.phrasal-4', 'enb21.idioms-1', 'enb21.collocations-2', 'enb21.unreal-present', 'enb21.participle-clauses', 'enb21.cities'],
		hook: `Frases de dinero, de médicos y de la ciudad. Escucha cada una con calma y escríbela entera: las cifras, las letras mudas de debt y de doubt y las contracciones son lo más difícil.`,
		intro: `Veintidós frases con el vocabulario del nivel: dinero y presupuestos, síntomas y citas médicas, phrasal verbs, idioms y collocations. Escucha cada una cuantas veces quieras y escríbela. Las dificultades de este dictado son las palabras con letras que no suenan (debt, receipt, doubt), las cifras (eighteen percent, two hundred dollars) y las contracciones (can't, I'd, it's). Escribe lo que oyes; si dudas, piensa qué quiere decir la frase y qué palabra encaja.`,
		tips: [
			rule(`Palabras con letras mudas`, `Debt se oye «det»: la b no suena. Receipt se oye «risít»: la p no suena. Doubt se oye «dáut»: la b tampoco. Allergic se oye «alérdyic», con dos l y una g. Estas palabras no se escriben como suenan: apréndelas con su imagen, no con el oído.`, [[`He is still paying off a large debt.`, `Todavía está pagando una deuda grande.`, `debt`], [`Keep the receipt in case you need a refund.`, `Guarda el recibo por si necesitas un reembolso.`, `receipt`]], [`Oyes «det». Escribes:`, `debt`, `det / dett`, `Debt lleva una b que no suena.`], { visual: pairs(`se oye…`, `se escribe…`, [[`«det»`, `debt`], [`«risít»`, `receipt`], [`«dáut»`, `doubt`], [`«alérdyic»`, `allergic`]], `Cuatro palabras que no se escriben como suenan.`) }),
			rule(`Cifras y porcentajes`, `Las cifras se escriben con letras en un dictado: eighteen percent, two hundred dollars, fourteen hundred. Cuidado con thirteen y thirty (el acento cambia) y con la s de dollars. En el dictado oirás sixty y eighteen: escucha dónde cae el acento.`, [[`The loan has a rate of twelve percent.`, `El préstamo tiene una tasa del doce por ciento.`, `twelve percent`], [`The ticket costs ninety dollars.`, `El boleto cuesta noventa dólares.`, `ninety dollars`]], [`Oyes «sícsti». Escribes:`, `sixty`, `sixteen / sixtin`, `Sixty (acento al principio) es 60; sixteen (al final) es 16.`]),
			rule(`Contracciones y formas débiles`, `I'd rather, it's high time, can't, we've y couldn't llevan apóstrofo. En el habla rápida oirás had y would muy débiles: I'd (I would / I had), have en I could have (se oye «coud-uv»). Escribe la forma que tenga sentido: I'd rather = I would rather.`, [[`I'd rather not borrow money.`, `Preferiría no pedir dinero prestado.`, `I'd rather`], [`She couldn't have known about the delay.`, `No podía haber sabido del retraso.`, `couldn't have known`]], [`«It's high time» lleva…`, `un apóstrofo en It's`, `una coma / ninguna marca`, `It's = it is: lleva apóstrofo.`])
		],
		remember: [`Debt, receipt, doubt, allergic: letras que no suenan.`, `Cifras con letras: eighteen percent, sixty. Apóstrofo en I'd, can't, it's.`],
		exam: `Anotar con exactitud lo que se oye, con cifras, formas cortas y palabras difíciles, es una tarea habitual de las pruebas de escucha de nivel intermedio alto y lo que haces al tomar notas de una llamada.`,
		s: `We can't afford a bigger apartment on one salary. | No nos alcanza para un apartamento más grande con un solo sueldo.
I'd rather pay off my credit card than take out another loan. | Prefiero terminar de pagar mi tarjeta que pedir otro préstamo.
The bank charges eighteen percent interest on the debt. | El banco cobra un dieciocho por ciento de interés por la deuda.
He owes his brother two hundred dollars and will pay it back on Friday. | Le debe doscientos dólares a su hermano y se los devolverá el viernes.
After taxes, my raise is only about one hundred dollars a month. | Después de impuestos, mi aumento es de solo unos cien dólares al mes.
It's high time we made a budget and stuck to it. | Ya es hora de que hagamos un presupuesto y lo respetemos.
Our landlord just raised the rent by sixty dollars. | Nuestro casero acaba de subir la renta sesenta dólares.
She has been saving up for a down payment for three years. | Lleva tres años ahorrando para el enganche.
I have a sore throat and a fever, so I made an appointment. | Tengo dolor de garganta y fiebre, así que pedí una cita.
The doctor gave me a prescription, but I'm allergic to penicillin. | El médico me dio una receta, pero soy alérgico a la penicilina.
Most insurance plans don't cover this treatment. | La mayoría de los seguros no cubre este tratamiento.
He sprained his ankle and can't walk without crutches. | Se torció el tobillo y no puede caminar sin muletas.
It took her two weeks to recover from the flu. | Tardó dos semanas en recuperarse de la gripe.
Call 911 if you have trouble breathing or chest pain. | Llama al 911 si tienes dificultad para respirar o dolor de pecho.
I can't put up with this noise any longer. | Ya no soporto este ruido.
The deal fell through at the last minute. | El trato fracasó en el último momento.
We need to cut back on spending and carry out the plan. | Tenemos que reducir los gastos y llevar a cabo el plan.
The exam was a piece of cake, but I'm still under the weather. | El examen fue pan comido, pero todavía me siento mal.
That jacket costs an arm and a leg. | Esa chaqueta cuesta un ojo de la cara.
She made a decision, took a risk and opened her own shop. | Tomó una decisión, corrió un riesgo y abrió su propia tienda.
I doubt they will give you a refund without the receipt. | Dudo que te devuelvan el dinero sin el recibo.
Having lost her job, she decided to move to a cheaper city. | Después de perder su trabajo, decidió mudarse a una ciudad más barata.`
	}),
	converse('en_b2_1_speak_conversation', '¿Ciudad o pueblo?', {
		covers: ['enb21.cities', 'enb21.money', 'enb21.modals-likelihood', 'enb21.unreal-present', 'enb21.mixed-conditionals', 'enb21.collocations-2'],
		hook: `¿Es mejor vivir en una ciudad grande o en un pueblo pequeño? Defiende tu postura, escucha la contraria, compara el dinero, el tiempo y la vida diaria, y cede cuando el otro tenga razón.`,
		intro: `Una conversación de verdad con una IA de tu elección, que defiende una postura (la ciudad, o el pueblo) mientras tú tomas la contraria o la tuya. Comparas los precios (rent, a commute, affordable), la calidad de vida (crowded, quiet, lively) y los trabajos. Defiendes con razones (because, so that, bound to), concedes cuando el otro tiene un buen punto (I see your point, but…) y especulas (If I lived in a small town, I would…, I'd rather live where…). «Slower, please» y «Can you repeat that?» siempre están permitidos. Lo importante es comparar, argumentar y escuchar al otro.`,
		tips: [
			rule(`Comparar dos lugares`, `Para comparar usa más… que y menos… que: Rent is cheaper in a small town than in a city; whereas, while y on the other hand contraponen dos cosas. Para decir una desventaja: The downside is…, y una ventaja: The upside is… Da un ejemplo y un dato: A one-bedroom downtown costs about twice as much.`, [[`Rent is cheaper in a small town, whereas jobs are easier to find in a city.`, `La renta es más barata en un pueblo, mientras que es más fácil encontrar empleo en la ciudad.`, `whereas`], [`The downside is the long commute.`, `El inconveniente es el largo trayecto al trabajo.`, `The downside is`]], [`Para contraponer dos cosas, en una misma frase:`, `Rent is cheaper here, whereas jobs are scarcer.`, `Rent is cheaper here, despite jobs are scarcer. / Rent is cheaper here, therefore jobs.`, `Whereas contrapone dos ideas con sujeto y verbo.`], { visual: { kind: `moves`, caption: `Cómo construir una comparación.`, moves: [{ label: `Idea`, de: [`I'd rather live in…`] }, { label: `Razón`, de: [`because / so that…`] }, { label: `Contraste`, de: [`whereas / on the other hand…`] }, { label: `Ejemplo`, de: [`For example, rent…`] }] } }),
			rule(`Conceder y mantener tu postura`, `Cuando el otro tiene razón en algo, reconócelo y mantén tu postura: I see your point, but I still think… / That's true, but… / Even so… Así sonarás educado y firme. No uses un «No» seco. Para mostrar duda: I'm not sure about that. Para ceder del todo: You've convinced me.`, [[`That's true, but I still prefer the quiet.`, `Es cierto, pero sigo prefiriendo la tranquilidad.`, `That's true, but`], [`I see your point, but I'd rather have a short commute.`, `Entiendo lo que dices, pero prefiero un trayecto corto.`, `I see your point, but`]], [`Para ceder pero mantener tu postura:`, `I see your point, but I still think…`, `I see your point, so I think… / You're wrong, but…`, `I see your point, but… reconoce y contradice con educación.`]),
			rule(`Imaginar y especular`, `Para hablar de cómo sería tu vida con otra decisión: If I lived in a small town, I would have a garden (condicional). Para algo que no hiciste: If I had moved earlier, I would be settled by now (mixed conditional). Para una probabilidad: Rents are bound to rise; I'm unlikely to move. Y para preferir: I'd rather live near my family.`, [[`If I lived in a small town, I would grow my own food.`, `Si viviera en un pueblo, cultivaría mi propia comida.`, `If I lived`], [`If I had moved earlier, I would be settled by now.`, `Si me hubiera mudado antes, ya estaría instalado.`, `If I had moved`]], [`Algo que no hiciste y tiene efecto hoy: If I ____ earlier, I would be settled now.`, `had moved`, `moved / would move`, `Pasado irreal + would + presente: mixed conditional.`])
		],
		vocab: `a small town = pueblo pequeño
a big city = ciudad grande
the countryside = el campo
a commute = trayecto diario
rent = renta, alquiler
affordable = asequible
crowded = muy concurrido
quiet = tranquilo
the downside = el inconveniente
the upside = la ventaja
a job opportunity = oportunidad de empleo
the cost of living = el costo de vida`,
		remember: [`Whereas, on the other hand, the downside is, the upside is: comparar.`, `I see your point, but…; If I lived…, I would…; I'd rather live…; bound to, likely to.`],
		exam: `Comparar dos opciones, defender una postura con razones y datos, reconocer los puntos del otro y especular sobre «qué pasaría si» es una tarea típica de una prueba oral de nivel intermedio alto.`
	}, {
		scaffolded: true, mode: 'conversation', durationMinutes: 8, minExchanges: 8,
		topic: `Una IA defiende una postura en el debate «ciudad o pueblo» y tú tomas la contraria o la tuya. Comparas la renta, el trayecto al trabajo, la tranquilidad y las oportunidades; das razones y ejemplos; reconoces los buenos argumentos de la IA y mantienes tu postura; y cuentas qué harías si vivieras en el otro lugar o qué habrías hecho con otra decisión.`,
		practisePoints: [`Comparar con whereas, on the other hand, the downside is, the upside is`, `Conceder con I see your point, but… y mantener tu postura`, `Hablar de dinero y de la ciudad: rent, commute, affordable, crowded`, `Especular con If I lived… y If I had moved… (mixed conditional)`],
		scoringCriteria: [`defiende una postura clara con al menos dos razones`, `compara dos lugares con al menos dos conectores o estructuras de contraste`, `reconoce un buen argumento de la IA y mantiene su postura con cortesía`, `usa al menos una estructura de especulación (if + pasado, would, mixed conditional)`],
		targetVocabulary: [`whereas`, `on the other hand`, `the downside is`, `I see your point, but`, `I'd rather`, `bound to`, `affordable`, `commute`],
		priorityErrors: [`take a decision en vez de make a decision`, `I am agree en vez de I agree`, `traffics o informations en plural`, `If I would live en vez de If I lived`]
	}),
	write('en_b2_1_write_complaint', 'Un correo formal de queja', {
		covers: ['enb21.past-perfect-continuous', 'enb21.modals-past', 'enb21.money', 'enb21.collocations-2', 'enb21.vocabulary'],
		hook: `Una factura mal cobrada, un casero que no arregla la calefacción, un servicio que nunca llegó. Escribe un correo formal para quejarte: claro, educado y con lo que esperas que hagan.`,
		intro: `Escribe en la aplicación un correo formal de queja de 180 a 220 palabras: una factura que no es correcta, un casero que no repara algo o un servicio que no llegó. Después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. El correo tiene un asunto (Subject:), un saludo (Dear Ms. Lee,), el motivo (I am writing to complain about…), los hechos con fechas (I had been waiting for two weeks when…), lo que no se cumplió (The technician was supposed to arrive on…), lo que esperas (I would appreciate it if you could…) y un cierre (Sincerely,). Usa un tono cortés y firme, sin contracciones ni expresiones de chat.`,
		tips: [
			rule(`La estructura de un correo de queja`, `1) Subject: una línea clara (Incorrect charge on my March bill). 2) Dear Ms. Lee, 3) I am writing to complain about… 4) Los hechos, con fechas y cifras. 5) Lo que esperas: I would appreciate it if you could… 6) I look forward to your reply. 7) Sincerely, y tu nombre. Un solo asunto por correo, y frases completas.`, [[`Subject: Incorrect charge on my March bill`, `Asunto: Cobro incorrecto en mi cuenta de marzo`, `Subject:`], [`I am writing to complain about a charge I did not authorize.`, `Escribo para quejarme de un cobro que no autoricé.`, `I am writing to complain about`]], [`Para pedir con cortesía:`, `I would appreciate it if you could…`, `I want that you… / Give me a refund now.`, `I would appreciate it if you could + verbo base es la fórmula cortés.`], { visual: { kind: `moves`, caption: `Un correo de queja, en orden.`, moves: [{ label: `Subject`, de: [`Incorrect charge`] }, { label: `Motivo`, de: [`I am writing to complain about…`] }, { label: `Hechos`, de: [`dates, amounts, what happened`] }, { label: `Petición`, de: [`I would appreciate it if you could…`] }, { label: `Cierre`, de: [`I look forward to your reply. Sincerely,`] }] } }),
			rule(`Contar los hechos: had been, was supposed to`, `Para contar lo que pasó con precisión usa: el past perfect continuous (I had been waiting for two weeks when nobody called: llevaba esperando…), was / were supposed to (se suponía que… The technician was supposed to arrive on Monday), y needn't have (no hacía falta: I needn't have paid twice). Añade fechas con el mes primero: March 3.`, [[`I had been waiting for two weeks when I finally called.`, `Llevaba dos semanas esperando cuando por fin llamé.`, `had been waiting`], [`The technician was supposed to arrive on Monday, but he never came.`, `El técnico debía llegar el lunes, pero nunca vino.`, `was supposed to arrive`]], [`Se suponía que el técnico llegaba el lunes: The technician ____ arrive on Monday.`, `was supposed to`, `supposed to / was suppose`, `Se suponía que: was / were supposed to + verbo.`]),
			rule(`Pedir y reclamar con las palabras justas`, `El vocabulario de una queja: a charge (un cobro), a refund (un reembolso), a late fee (un cargo por mora), overdue (vencido), to dispute (disputar). Para pedir: I would like a refund; Please correct the bill and send me a written confirmation. Evita I want, you must y frases muy emocionales: un tono firme y educado funciona mejor.`, [[`I would like a refund of the extra forty dollars.`, `Quisiera un reembolso de los cuarenta dólares de más.`, `I would like a refund`], [`Please send me a written confirmation by Friday.`, `Por favor, envíeme una confirmación por escrito antes del viernes.`, `a written confirmation`]], [`Un cobro que no corresponde se llama…`, `an incorrect charge`, `a wrong tax / an error pay`, `Se dice an incorrect charge.`])
		],
		vocab: `a complaint = queja
a charge = cobro
a bill = factura, cuenta
a refund = reembolso
a late fee = cargo por mora
overdue = vencido, atrasado
to dispute = disputar
a technician = técnico
a landlord = casero
a reply = respuesta
written confirmation = confirmación por escrito
Dear Ms. Lee = Estimada señora Lee`,
		remember: [`Subject, Dear…, I am writing to complain about…, hechos, I would appreciate it if you could…, Sincerely.`, `Had been waiting, was supposed to, needn't have: cuentan los hechos. Fechas con el mes primero.`],
		exam: `Escribir un correo formal de queja, con los hechos, la petición y un cierre cortés, en unas doscientas palabras, es una tarea habitual de las pruebas de escritura de nivel intermedio alto.`
	}, {
		topic: `Escribe un correo formal de queja de 180 a 220 palabras sobre una factura incorrecta, una reparación que el casero no hizo o un servicio que no llegó. Pon un asunto y un saludo, explica por qué escribes, cuenta los hechos con fechas y cifras (usa had been + -ing y was supposed to), pide lo que esperas con cortesía y cierra con una fórmula formal.`,
		practisePoints: [`asunto, saludo y cierre formales (Subject:, Dear Ms. Lee, Sincerely)`, `I am writing to complain about… y I would appreciate it if you could…`, `had been waiting, was supposed to, needn't have para contar los hechos`, `vocabulario de dinero: a charge, a refund, a late fee, to dispute`],
		scoringCriteria: [`tiene asunto, saludo, motivo, hechos, petición y cierre`, `usa al menos dos de had been + -ing, was supposed to y needn't have`, `usa un tono cortés y formal, sin contracciones ni expresiones de chat`, `tiene entre 180 y 220 palabras y se entiende de principio a fin`],
		targetVocabulary: [`I am writing to complain about`, `was supposed to`, `had been waiting`, `a refund`, `a charge`, `I would appreciate it if you could`, `I look forward to your reply`, `Sincerely`],
		priorityErrors: [`I want en vez de I would like / I would appreciate it if you could`, `falta el asunto, el saludo o el cierre`, `contracciones en un texto formal`, `la fecha en orden español (3 March)`],
		charMin: 980, charMax: 1500
	}),
	write('en_b2_1_write_review', 'Una reseña', {
		covers: ['enb21.passive-reporting', 'enb21.modals-likelihood', 'enb21.participle-clauses', 'enb21.collocations-2', 'enb21.vocabulary'],
		hook: `Un restaurante, una película, un libro, un producto: una reseña ayuda a decidir a quien la lee. Escribe la tuya con una opinión clara, ejemplos y una recomendación.`,
		intro: `Escribe en la aplicación una reseña de 180 a 220 palabras sobre un lugar, un producto o un espectáculo que conozcas: un restaurante, una película, un libro, un hotel, una aplicación. Después un mensaje ya preparado lleva tu texto a una IA de tu elección, que lo corrige y lo puntúa. Una reseña tiene un título y una frase de apertura que engancha, una descripción de lo que es, tus puntos fuertes con ejemplos, un punto débil con although o despite, y una recomendación (I would recommend it to… / it is bound to…). Usa adjetivos precisos (gripping, disappointing, worth every penny) y al menos una participle clause (Built in 1900, …).`,
		tips: [
			rule(`La estructura de una reseña`, `1) Título y una frase de apertura. 2) Qué es (dónde, quién, cuánto cuesta). 3) Lo bueno, con un ejemplo concreto. 4) Un punto débil: Although the service was slow, … 5) Tu recomendación: I would recommend it to… / Not recommended for… Una reseña con ejemplos convence más que una con solo adjetivos.`, [[`The soup was excellent, although the service was slow.`, `La sopa estaba excelente, aunque el servicio era lento.`, `although the service was slow`], [`I would recommend it to anyone who likes quiet places.`, `Se lo recomendaría a cualquiera a quien le gusten los lugares tranquilos.`, `I would recommend it to`]], [`Una frase para recomendar:`, `I would recommend it to…`, `I recommend you it to… / I advise it for…`, `La fórmula es I would recommend it to + persona.`], { visual: { kind: `moves`, caption: `Una reseña, en orden.`, moves: [{ label: `Título`, de: [`A hidden gem downtown`] }, { label: `Qué es`, de: [`a small café on Elm Street`] }, { label: `Lo bueno`, de: [`the soup was excellent…`] }, { label: `Lo malo`, de: [`although the service was slow…`] }, { label: `Veredicto`, de: [`I would recommend it to…`] }] } }),
			rule(`Adjetivos precisos y opinión con matices`, `Evita good y bad: usa gripping (absorbente), disappointing (decepcionante), worth every penny (vale cada centavo), overpriced (demasiado caro), well worth a visit. Con el passive reporting da información sin afirmarla del todo: The café is said to be the oldest in town. Con likelihood: It is bound to be crowded on weekends.`, [[`The café is said to be the oldest in town.`, `Se dice que el café es el más antiguo de la ciudad.`, `is said to be`], [`It is bound to be crowded on weekends.`, `Seguramente está lleno los fines de semana.`, `is bound to be`]], [`Un libro que no puedes dejar de leer es…`, `gripping`, `boring / bored`, `Gripping = absorbente.`]),
			rule(`Participle clauses para dar color`, `Una participle clause une dos ideas en una frase y da estilo: Built in 1900, the hotel still has its original floors. Having stayed there twice, I can say… Served with fresh bread, the soup was perfect. El sujeto de las dos partes es el mismo. Úsala una o dos veces: demasiadas cansan.`, [[`Built in 1900, the hotel still has its original floors.`, `Construido en 1900, el hotel aún conserva sus pisos originales.`, `Built in 1900`], [`Having stayed there twice, I can recommend it.`, `Como me he alojado dos veces ahí, puedo recomendarlo.`, `Having stayed`]], [`____ there twice, I can recommend the hotel.`, `Having stayed`, `Staying having / Have stayed`, `Una acción anterior y terminada: having + participio.`])
		],
		vocab: `a review = reseña
gripping = absorbente
disappointing = decepcionante
overpriced = demasiado caro
worth every penny = vale cada centavo
a hidden gem = un lugar escondido y valioso
the service = el servicio
a recommendation = recomendación
a strength = punto fuerte
a weakness = punto débil
a plot = trama
a rating = calificación`,
		remember: [`Título, qué es, lo bueno con un ejemplo, un punto débil con although, tu recomendación.`, `Adjetivos precisos (gripping, overpriced), is said to be, is bound to be, Built in…, Having stayed…`],
		exam: `Escribir una reseña con una opinión clara, ejemplos y una recomendación, en unas doscientas palabras, es una tarea habitual de las pruebas de escritura de nivel intermedio alto.`
	}, {
		topic: `Escribe una reseña de 180 a 220 palabras sobre un restaurante, una película, un libro, un hotel o una aplicación que conozcas. Pon un título, di qué es, explica lo que más te gustó con un ejemplo, señala un punto débil con although o despite y termina con una recomendación clara. Usa al menos una participle clause y una expresión de probabilidad o de passive reporting.`,
		practisePoints: [`título, descripción, puntos fuertes, un punto débil y recomendación`, `adjetivos precisos (gripping, disappointing, overpriced, worth every penny)`, `una participle clause (Built in 1900, Having stayed there…)`, `is said to be, is bound to, although, despite`],
		scoringCriteria: [`tiene título, descripción, lo bueno, lo malo y una recomendación`, `usa al menos tres adjetivos precisos además de good o bad`, `usa una participle clause o una estructura de passive reporting correctamente`, `tiene entre 180 y 220 palabras y se entiende de principio a fin`],
		targetVocabulary: [`I would recommend it to`, `although`, `despite`, `worth every penny`, `overpriced`, `is said to be`, `is bound to`, `Having stayed`],
		priorityErrors: [`good y bad en todas las frases, sin adjetivos precisos`, `falta una recomendación clara al final`, `I recommend you it en vez de I would recommend it to you`, `despite of en vez de despite / in spite of`],
		charMin: 980, charMax: 1500
	}),
];

export const deck = {
	id: 'en_b2_1_vocabulary',
	extra: `a freelancer = trabajador independiente
a resignation = renuncia
unemployment = desempleo
retirement = jubilación
a startup = empresa emergente
inflation = inflación
a recession = recesión
a bonus = bono
a fresh start = un nuevo comienzo
a dilemma = dilema
to relocate = mudarse de ciudad por trabajo
a diagnosis = diagnóstico
a surgeon = cirujano
surgery = cirugía
a bandage = venda
a pedestrian = peatón
a skyscraper = rascacielos
a mentor = mentor, guía
a prototype = prototipo
an engine = motor
a light bulb = foco, bombilla
a railroad = ferrocarril
a shortage = escasez
a credit score = puntaje de crédito
an investment = inversión
a bank account = cuenta bancaria
income = ingresos
a blood test = análisis de sangre
a waiting room = sala de espera
a specialist = especialista
an X-ray = radiografía
crutches = muletas
a dose = dosis
a pharmacist = farmacéutico
a high-rise = edificio alto
an overpass = paso elevado
a rooftop = azotea
a gadget = aparato ingenioso
a blueprint = plano
an assembly line = línea de montaje
an apprentice = aprendiz
an inventor = inventor
a job offer = oferta de trabajo
a setback = contratiempo
a milestone = hito
a career change = cambio de carrera`
};

export const scenes = {
	en_b2_1_read_hetty_green: 'an elderly woman seen from the side, in a plain black dress and bonnet, sitting at a small wooden desk in the corner of a bank vault, bundles of bonds on the desk, a heavy iron safe behind her and a gas lamp casting a warm light',
	en_b2_1_listen_budget: 'two roommates at a kitchen table with a laptop, a calculator and a stack of envelopes, a wall calendar behind them and an open pizza box on the counter',
	en_b2_1_read_year_without_summer: 'a New England farm in early summer with frost on green cornfields, a farmer in a wool coat kneeling to look at a frozen plant, a gray hazy sky with a dim reddish sun, a white barn behind him',
	en_b2_1_listen_doctor: 'a clinic reception desk with a friendly receptionist wearing a headset and holding a phone, a clipboard and a box of tissues on the counter, a waiting room with plants behind her',
	en_b2_1_read_wiper: 'the inside of an old streetcar on a snowy day, a driver in a wool cap leaning forward to wipe the front window with his glove, shivering passengers in heavy coats and snow blowing in through the open window',
	en_b2_1_listen_pitch: 'a small community hall with a long judges table, a woman and a man standing at the front beside a plain white repair van parked inside, a bicycle on a stand, a few people watching from folding chairs',
	en_b2_1_read_dust_bowl: 'a flat Great Plains farm in the 1930s with a huge dark wall of dust rolling toward a small white farmhouse, a family in the yard with scarves over their faces and a dusty old truck loaded with furniture',
	en_b2_1_listen_radio_call: 'a small radio studio with a woman wearing headphones at a microphone, a phone console with blinking lights in front of her, a coffee mug on the desk and a window onto a city street behind her'
};
