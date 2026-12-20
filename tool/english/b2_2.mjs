// English B2.2 · Ideas and arguments. The exercises are in b2_2.p1.mjs and
// b2_2.p2.mjs (see parts.mjs, BRIEF.md, BRIEF_B1.md and BRIEF_B2.md); this file holds the module.
import { part } from './parts.mjs';

const p1 = await part(import.meta.dirname, 'b2_2.p1.mjs');
const p2 = await part(import.meta.dirname, 'b2_2.p2.mjs');

export const module = {
	level: 'B2.2',
	title: 'Ideas and arguments',
	subtitle: 'Ciencia, medios, ley y debate',
	canDo: [
		'Dar énfasis con cleft sentences y con la inversión (Never have I …)',
		'Contar con precisión quién acusó, negó o admitió qué',
		'Matizar una afirmación sin exagerar: tend to, it seems, arguably',
		'Ordenar un argumento con conectores formales',
		'Elegir entre registro formal e informal, y entre inglés americano y británico',
		'Escribir un informe, un ensayo argumentativo y una carta formal'
	],
	themes: ['Ciencia y descubrimientos', 'Los medios y en qué creer', 'La ley y los derechos', 'El medio ambiente, segunda parte', 'El idioma y cómo se habla en Estados Unidos'],
	exam: ['Seguir un debate, entender un artículo de opinión, distinguir hechos de opiniones y escribir un texto argumentativo es lo que se pide en una prueba de nivel intermedio alto.'],
	structures: [
		['enb22.cleft', 'Cleft sentences: What I need is …, It was … who'],
		['enb22.inversion', 'La inversión: Never have I …, Not only did …'],
		['enb22.emphasis', 'Dar énfasis: do, did, the very, at all'],
		['enb22.relative-advanced', 'Relativos: whom, whose, in which, whatever'],
		['enb22.reporting-advanced', 'Reporting verbs: accuse, deny, admit, insist'],
		['enb22.discourse', 'Conectores formales: moreover, nevertheless, admittedly'],
		['enb22.hedging', 'Matizar: tend to, it seems that, arguably'],
		['enb22.quantifiers-2', 'Cuantificadores: whole, each, every, none, neither'],
		['enb22.noun-phrases', 'Grupos nominales y sustantivos compuestos'],
		['enb22.word-formation-2', 'Formación de palabras II: over-, mis-, -ize, -ship'],
		['enb22.register', 'Formal e informal'],
		['enb22.us-uk', 'Inglés americano y británico'],
		['enb22.science', 'La ciencia'],
		['enb22.law', 'La ley'],
		['enb22.media', 'Los medios'],
		['enb22.vocabulary', 'Las palabras del nivel']
	]
};

export const quizzes = [...p1.quizzes, ...p2.quizzes];
export const scenes = { ...p1.scenes, ...p2.scenes };
export const deck = p2.deck ?? { id: 'en_b2_2_vocabulary', extra: '' };
