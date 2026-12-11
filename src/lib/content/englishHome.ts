// The English course (for Spanish speakers) on the front page: its levels,
// what each one gets you, and the exercises worth trying first. The page is
// read in Spanish, so its lines are Spanish.
import { ENGLISH_COURSE } from '$lib/domain/learning';

export { ENGLISH_COURSE };

export const ENGLISH_LEVELS = [
	{ level: 'A1.1', name: 'First steps', line: 'Di quién eres, deletrea tu nombre, pide un café y entiende el precio.', photo: 'en_a1_1_foto_diner' },
	{ level: 'A1.2', name: 'Every day', line: 'Tu día, tu semana, lo que te gusta y lo que vas a hacer el sábado.', photo: 'en_a1_2_foto_cablecar' },
	{ level: 'A2.1', name: 'Stories', line: 'Cuenta la historia: adónde fuiste, qué pasó y cómo era todo antes.', photo: 'en_a2_1_foto_canyon' },
	{ level: 'A2.2', name: 'Plans and advice', line: 'Planes, consejos, el médico, las compras y un correo bien escrito.', photo: 'en_a2_2_foto_brooklyn' }
];

export const ENGLISH_TRY = [
	{ id: 'en_a1_1_numbers', name: 'Numbers 0–20', line: 'Cuenta, y no confundas nunca más fourteen con forty.' },
	{ id: 'en_a1_1_read_boring', name: 'A town called Boring', line: 'Un pueblo de Oregón que se llama «aburrido», y sus dos pueblos hermanos.' },
	{ id: 'en_a1_1_hunt_living_room', name: 'Picture hunt: The living room', line: 'Encuentra las cosas en el dibujo y elige a, an o some.' }
];
