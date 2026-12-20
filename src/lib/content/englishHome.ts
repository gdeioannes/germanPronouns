// The English course (for Spanish speakers) on the front page: its levels,
// what each one gets you, and the exercises worth trying first. The page is
// read in Spanish or Portuguese: its lines are Spanish, shown through tes().
import { ENGLISH_COURSE } from '$lib/domain/learning';
import { tesk } from '$lib/i18n/tes';

export { ENGLISH_COURSE };

export const ENGLISH_LEVELS = [
	{ level: 'A1.1', name: 'First steps', line: tesk('Di quién eres, deletrea tu nombre, pide un café y entiende el precio.'), photo: 'en_a1_1_foto_diner' },
	{ level: 'A1.2', name: 'Every day', line: tesk('Tu día, tu semana, lo que te gusta y lo que vas a hacer el sábado.'), photo: 'en_a1_2_foto_cablecar' },
	{ level: 'A2.1', name: 'Stories', line: tesk('Cuenta la historia: adónde fuiste, qué pasó y cómo era todo antes.'), photo: 'en_a2_1_foto_canyon' },
	{ level: 'A2.2', name: 'Plans and advice', line: tesk('Planes, consejos, el médico, las compras y un correo bien escrito.'), photo: 'en_a2_2_foto_brooklyn' },
	{ level: 'B1.1', name: 'Life stories', line: tesk('Lo que llevas años haciendo, historias verdaderas, y qué harías si pudieras.'), photo: 'en_b1_1_foto_niagara' },
	{ level: 'B1.2', name: 'Opinions and the news', line: tesk('Noticias, misterios del pasado, lo que habría pasado y tu opinión bien defendida.'), photo: 'en_b1_2_foto_saguaro' },
	{ level: 'B2.1', name: 'Turning points', line: tesk('Lo que ibas a hacer, cómo sería tu vida con otra decisión, el dinero, la salud y la ciudad.'), photo: 'en_b2_1_foto_chicago' },
	{ level: 'B2.2', name: 'Ideas and arguments', line: tesk('Ciencia, noticias, la ley y un argumento bien armado, con énfasis y matices.'), photo: 'en_b2_2_foto_mono' }
];

export const ENGLISH_TRY = [
	{ id: 'en_a1_1_numbers', name: 'Numbers 0–20', line: tesk('Cuenta, y no confundas nunca más fourteen con forty.') },
	{ id: 'en_a1_1_read_boring', name: 'A town called Boring', line: tesk('Un pueblo de Oregón que se llama «aburrido», y sus dos pueblos hermanos.') },
	{ id: 'en_a1_1_hunt_living_room', name: 'Picture hunt: The living room', line: tesk('Encuentra las cosas en el dibujo y elige a, an o some.') }
];
