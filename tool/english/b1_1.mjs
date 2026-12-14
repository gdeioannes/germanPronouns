// English B1.1 · Life stories. The exercises are in b1_1.p1.mjs and b1_1.p2.mjs
// (see parts.mjs, BRIEF.md and BRIEF_B1.md); this file holds the module.
import { part } from './parts.mjs';

const p1 = await part(import.meta.dirname, 'b1_1.p1.mjs');
const p2 = await part(import.meta.dirname, 'b1_1.p2.mjs');

export const module = {
	level: 'B1.1',
	title: 'Life stories',
	subtitle: 'Experiencias, historias y hábitos',
	canDo: [
		'Contar lo que llevas tiempo haciendo con el present perfect continuous',
		'Narrar una historia ordenando los hechos con los tiempos del pasado',
		'Hablar de costumbres del pasado y de a qué te has acostumbrado',
		'Imaginar situaciones y deseos con el second conditional y wish',
		'Deducir qué pasa y contar lo que otra persona dijo',
		'Escribir un relato corto y un correo para un trabajo'
	],
	themes: ['Experiencias y lo que llevas haciendo', 'Historias verdaderas y curiosas', 'Costumbres, cambios y adaptarse', 'Situaciones imaginarias y deseos', 'El trabajo y la vida diaria'],
	exam: ['Contar una experiencia, narrar una historia en orden y entender un relato o una entrevista es lo que se pide en una prueba de nivel intermedio.'],
	structures: [
		['enb11.pp-continuous', 'Present perfect continuous'],
		['enb11.pp-simple-continuous', 'Present perfect simple o continuous'],
		['enb11.past-perfect', 'Past perfect: had + participio'],
		['enb11.narrative', 'Los tiempos de un relato'],
		['enb11.would-used-to', 'Would y used to; be used to, get used to'],
		['enb11.second-conditional', 'Second conditional: if + pasado, would'],
		['enb11.wish', 'Wish e if only: deseos sobre el presente'],
		['enb11.zero-unless', 'Zero conditional, unless, in case, as long as'],
		['enb11.deduction', 'Deducciones: must, might, could, can\'t'],
		['enb11.reported', 'Reported speech: lo que alguien dijo'],
		['enb11.question-tags', 'Question tags'],
		['enb11.quantifiers', 'Cuantificadores: few, little, plenty of, hardly any'],
		['enb11.comparison', 'Comparar más: as … as, much, the more … the more'],
		['enb11.verb-patterns-2', 'Remember, stop, try: -ing o to'],
		['enb11.phrasal-2', 'Phrasal verbs II'],
		['enb11.ed-ing', 'Adjetivos en -ed y en -ing'],
		['enb11.work', 'El trabajo'],
		['enb11.collocations', 'Combinaciones fijas: take, have, catch, keep'],
		['enb11.so-such', 'So y such'],
		['enb11.vocabulary', 'Las palabras del nivel']
	]
};

export const quizzes = [...p1.quizzes, ...p2.quizzes];
export const scenes = { ...p1.scenes, ...p2.scenes };
export const deck = p2.deck ?? { id: 'en_b1_1_vocabulary', extra: '' };
