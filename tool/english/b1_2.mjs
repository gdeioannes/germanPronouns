// English B1.2 · Opinions and the news. The exercises are in b1_2.p1.mjs and
// b1_2.p2.mjs (see parts.mjs, BRIEF.md and BRIEF_B1.md); this file holds the module.
import { part } from './parts.mjs';

const p1 = await part(import.meta.dirname, 'b1_2.p1.mjs');
const p2 = await part(import.meta.dirname, 'b1_2.p2.mjs');

export const module = {
	level: 'B1.2',
	title: 'Opinions and the news',
	subtitle: 'Opiniones, noticias y lo que pudo pasar',
	canDo: [
		'Contar qué te preguntaron y qué te pidieron con el reported speech',
		'Entender y dar noticias con la pasiva en todos los tiempos',
		'Hablar de lo que habría pasado y de lo que lamentas',
		'Hacer deducciones sobre el pasado: must have, might have, can\'t have',
		'Dar tu opinión, estar de acuerdo o no, y contrastar ideas',
		'Escribir un texto de opinión y una carta formal'
	],
	themes: ['Noticias y medios', 'Misterios y lo que pudo pasar', 'Arrepentimientos y otras posibilidades', 'Opiniones y debates', 'El medio ambiente y la tecnología'],
	exam: ['Entender una noticia, seguir un debate y defender una opinión por escrito es lo que se pide en una prueba de nivel intermedio.'],
	structures: [
		['enb12.reported-questions', 'Reported speech: preguntas'],
		['enb12.reporting-verbs', 'Órdenes, peticiones y verbos para contar: tell, ask, suggest'],
		['enb12.passive-tenses', 'La pasiva en todos los tiempos'],
		['enb12.have-done', 'Have something done'],
		['enb12.third-conditional', 'Third conditional: if + had + participio'],
		['enb12.regrets', 'Wish + past perfect, should have'],
		['enb12.past-deduction', 'Deducciones sobre el pasado: must have, might have, can\'t have'],
		['enb12.non-defining', 'Relativas explicativas: , who / , which / whose'],
		['enb12.future-forms', 'Future continuous y future perfect'],
		['enb12.so-neither', 'So do I, neither do I'],
		['enb12.contrast', 'Contraste: despite, in spite of, whereas, even though'],
		['enb12.purpose-result', 'Finalidad y resultado: in order to, so as not to, therefore'],
		['enb12.preposition-ing', 'Preposición + -ing'],
		['enb12.make-let', 'Make, let, be allowed to'],
		['enb12.word-formation', 'Formar palabras: -tion, -ness, -ful, -less, un-, dis-'],
		['enb12.articles', 'The o nada: lugares, instituciones, generalizaciones'],
		['enb12.phrasal-3', 'Phrasal verbs III'],
		['enb12.opinion', 'Dar tu opinión y debatir'],
		['enb12.news', 'Las noticias y los medios'],
		['enb12.environment', 'El medio ambiente'],
		['enb12.technology', 'La tecnología de cada día'],
		['enb12.vocabulary', 'Las palabras del nivel']
	]
};

export const quizzes = [...p1.quizzes, ...p2.quizzes];
export const scenes = { ...p1.scenes, ...p2.scenes };
export const deck = p2.deck ?? { id: 'en_b1_2_vocabulary', extra: '' };
