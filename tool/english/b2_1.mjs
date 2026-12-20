// English B2.1 · Turning points. The exercises are in b2_1.p1.mjs and b2_1.p2.mjs
// (see parts.mjs, BRIEF.md, BRIEF_B1.md and BRIEF_B2.md); this file holds the module.
import { part } from './parts.mjs';

const p1 = await part(import.meta.dirname, 'b2_1.p1.mjs');
const p2 = await part(import.meta.dirname, 'b2_1.p2.mjs');

export const module = {
	level: 'B2.1',
	title: 'Turning points',
	subtitle: 'Cambios, trabajo, dinero y ciudades',
	canDo: [
		'Contar qué llevaba tiempo pasando y qué ibas a hacer antes de un cambio',
		'Imaginar cómo sería tu vida con otra decisión, con los mixed conditionals',
		'Decir qué es probable, qué no hacía falta y qué se suponía que pasaría',
		'Contar lo que se dice o se cree con el passive reporting',
		'Hablar con detalle de dinero, salud y la vida en la ciudad',
		'Escribir un ensayo de opinión, un correo de queja y una reseña'
	],
	themes: ['Decisiones y cambios de vida', 'El trabajo, el dinero y la economía', 'La salud y el cuerpo', 'Las ciudades y cómo cambian', 'Inventos que cambiaron las cosas'],
	exam: ['Defender una opinión, entender un texto largo sobre un tema de actualidad y escribir un ensayo o una queja formal es lo que se pide en una prueba de nivel intermedio alto.'],
	structures: [
		['enb21.past-perfect-continuous', 'Past perfect continuous: had been + -ing'],
		['enb21.future-in-past', 'El futuro visto desde el pasado: was going to, was about to'],
		['enb21.mixed-conditionals', 'Mixed conditionals'],
		['enb21.if-alternatives', 'Otras formas de if: supposing, otherwise, even if, but for'],
		['enb21.unreal-present', 'It\'s time, would rather, as if'],
		['enb21.modals-past', 'Needn\'t have, didn\'t need to, was supposed to'],
		['enb21.modals-likelihood', 'Probabilidad: be bound to, be likely to'],
		['enb21.passive-reporting', 'Passive reporting: it is said that, he is thought to'],
		['enb21.participle-clauses', 'Participle clauses: having finished, built in 1900'],
		['enb21.perfect-forms', 'Formas perfectas: seem to have, regret having'],
		['enb21.money', 'El dinero'],
		['enb21.health', 'La salud'],
		['enb21.cities', 'La ciudad'],
		['enb21.phrasal-4', 'Phrasal verbs IV'],
		['enb21.idioms-1', 'Expresiones idiomáticas I'],
		['enb21.collocations-2', 'Combinaciones fijas: make, do, take, pay'],
		['enb21.vocabulary', 'Las palabras del nivel']
	]
};

export const quizzes = [...p1.quizzes, ...p2.quizzes];
export const scenes = { ...p1.scenes, ...p2.scenes };
export const deck = p2.deck ?? { id: 'en_b2_1_vocabulary', extra: '' };
