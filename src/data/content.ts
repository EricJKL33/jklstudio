// Tout le contenu du portfolio, dans les deux langues, au même endroit.
// Pour modifier un texte du site, c'est ici qu'il faut venir :
// les composants se contentent d'afficher ces données.

import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';

import mystic from '../assets/projects/mystic.png';
import wisp from '../assets/projects/wisp.jpeg';
import umen from '../assets/projects/umen.png';
import ecoccinelle from '../assets/projects/ecoccinelle.png';
import rohi from '../assets/projects/rohi-psy.png';

/** Un texte écrit en français et en anglais. */
type Bilingual = Record<Lang, string>;

// ─── Accueil et présentation ────────────────────────────────────────────────

export const profile = {
	name: 'Eric Gicquel',
	role: {
		fr: 'Développeur web full-stack',
		en: 'Full-stack web developer',
	} satisfies Bilingual,
	tagline: {
		fr: 'Je conçois des sites rapides, clairs et faciles à faire vivre, du site vitrine WordPress à l’application JavaScript.',
		en: 'I build fast, clear websites that are easy to maintain, from WordPress showcase sites to JavaScript applications.',
	} satisfies Bilingual,
	bio: {
		fr: [
			'Après une dizaine d’années d’aventures en Angleterre et en Amérique latine, j’ai fait du développement web mon métier. Ce parcours, comme mon passé de musicien et d’ingénieur du son, m’a donné une grande capacité d’adaptation.',
			'Ma passion pour la technologie et mon envie d’apprendre m’ont poussé vers le web. Formé à la Wild Code School puis sur le terrain, je suis devenu un développeur polyvalent et créatif.',
			'Je parle couramment anglais et espagnol, ce qui me permet de travailler avec des équipes et des clients du monde entier. Comprendre un problème et lui trouver une solution, que ce soit en musique ou en code, est l’une de mes grandes forces.',
		],
		en: [
			'After a decade of adventures in England and Latin America, I made web development my profession. That journey, like my background as a musician and sound engineer, has given me a strong ability to adapt.',
			'My passion for technology and my eagerness to learn drew me to the web. Trained at Wild Code School and then on the job, I have become a versatile and creative developer.',
			'I am fluent in English and Spanish, which lets me work with teams and clients from all over the world. Understanding a problem and finding its solution, whether in music or in code, is one of my key strengths.',
		],
	} satisfies Record<Lang, string[]>,
	links: {
		github: 'https://github.com/EricJKL33',
		linkedin: 'https://www.linkedin.com/in/eric-gicquel/',
	},
};

// ─── Projets ────────────────────────────────────────────────────────────────

export interface Project {
	title: Bilingual;
	description: Bilingual;
	tags: (string | Bilingual)[];
	url: string;
	image: ImageMetadata;
	imageAlt: Bilingual;
}

export const projects: Project[] = [
	{
		title: { fr: 'Wisp Campus', en: 'Wisp Campus' },
		description: {
			fr: 'Site de présentation et de gestion des inscriptions pour Wisp Campus, réalisé chez Newp.',
			en: 'Presentation and registration management website for Wisp Campus, built at Newp.',
		},
		tags: ['WordPress', 'Elementor', 'JavaScript'],
		url: 'https://wisp-campus.com/',
		image: wisp,
		imageAlt: {
			fr: 'Page d’accueil du site Wisp Campus',
			en: 'Wisp Campus website home page',
		},
	},
	{
		title: { fr: 'uMEn mutuelles', en: 'uMEn mutuelles' },
		description: {
			fr: 'Site de la mutuelle uMEn, réalisé chez Newp.',
			en: 'Website for the uMEn mutual insurance company, built at Newp.',
		},
		tags: ['WordPress', 'Elementor', 'PHP', 'JavaScript'],
		url: 'https://www.umen-mutuelles.fr',
		image: umen,
		imageAlt: {
			fr: 'Page d’accueil du site uMEn mutuelles',
			en: 'uMEn mutuelles website home page',
		},
	},
	{
		title: { fr: 'Ecoccinelle', en: 'Ecoccinelle' },
		description: {
			fr: 'Boutique en ligne pour le magasin Ecoccinelle, réalisée chez Newp.',
			en: 'Online store for the Ecoccinelle shop, built at Newp.',
		},
		tags: ['WordPress', 'Elementor', 'PHP', 'JavaScript'],
		url: 'https://www.ecoccinelle.fr',
		image: ecoccinelle,
		imageAlt: {
			fr: 'Page d’accueil de la boutique en ligne Ecoccinelle',
			en: 'Ecoccinelle online store home page',
		},
	},
	{
		title: { fr: 'RoHi Psychology', en: 'RoHi Psychology' },
		description: {
			fr: 'Site vitrine pour une psychologue, avec réservation de séances en ligne.',
			en: 'Showcase website for a psychologist, with online session booking.',
		},
		tags: [
			{ fr: 'Site vitrine', en: 'Showcase site' },
			{ fr: 'Réservation en ligne', en: 'Online booking' },
		],
		url: 'https://rohipsychology.com',
		image: rohi,
		imageAlt: {
			fr: 'Page d’accueil du site RoHi Psychology',
			en: 'RoHi Psychology website home page',
		},
	},
	{
		title: { fr: 'Voyages Mystiques', en: 'Mystic Trips' },
		description: {
			fr: 'Un site de voyage atypique, développé en équipe en 24 heures lors d’un hackathon de la Wild Code School.',
			en: 'An unusual travel website, built as a team in 24 hours during a Wild Code School hackathon.',
		},
		tags: ['Hackathon', { fr: 'Travail en équipe', en: 'Teamwork' }],
		url: 'https://hackathon1-wcs.vercel.app',
		image: mystic,
		imageAlt: {
			fr: 'Page d’accueil du site Voyages Mystiques',
			en: 'Mystic Trips website home page',
		},
	},
];

// ─── Parcours ───────────────────────────────────────────────────────────────

export interface Experience {
	period: Bilingual;
	title: Bilingual;
	place: string;
	description: Bilingual;
}

export const experiences: Experience[] = [
	{
		period: { fr: '2024 – 2025', en: '2024 – 2025' },
		title: { fr: 'Développeur web', en: 'Web developer' },
		place: 'Newp, agence web',
		description: {
			fr: 'Création et maintenance de sites sur mesure avec WordPress, Elementor, JavaScript et PHP, au plus près des besoins de chaque client.',
			en: 'Building and maintaining custom websites with WordPress, Elementor, JavaScript and PHP, closely tailored to each client’s needs.',
		},
	},
	{
		period: { fr: '2023 – 2024', en: '2023 – 2024' },
		title: { fr: 'Développeur web (stage)', en: 'Web developer (internship)' },
		place: 'DSIN Gironde',
		description: {
			fr: 'Développement et maintenance d’applications web avec Grails, Java et React, au sein d’une équipe.',
			en: 'Developing and maintaining web applications with Grails, Java and React, as part of a team.',
		},
	},
	{
		period: { fr: '2023', en: '2023' },
		title: {
			fr: 'Formation développeur web full-stack JavaScript',
			en: 'Full-stack JavaScript web developer training',
		},
		place: 'Wild Code School',
		description: {
			fr: 'React, Node.js et méthode Agile : trois projets, deux hackathons, des sprints, des démos et une veille technologique régulière.',
			en: 'React, Node.js and Agile methodology: three projects, two hackathons, sprints, demos and regular tech watch.',
		},
	},
	{
		period: { fr: 'Avant le code', en: 'Before code' },
		title: { fr: 'Un profil couteau suisse', en: 'A Swiss Army knife profile' },
		place: 'Angleterre, Amérique latine, France',
		description: {
			fr: 'Musicien, ancien technicien son et moniteur de voile diplômé : ces métiers m’ont appris la précision, la discipline et l’adaptabilité que j’apporte aujourd’hui à chaque projet.',
			en: 'Musician, former sound technician and certified sailing instructor: these jobs taught me the precision, discipline and adaptability I bring to every project today.',
		},
	},
];

// ─── Compétences ────────────────────────────────────────────────────────────

export interface SkillGroup {
	title: Bilingual;
	items: (string | Bilingual)[];
}

export const skillGroups: SkillGroup[] = [
	{
		title: { fr: 'Front-end', en: 'Front-end' },
		items: ['HTML', 'CSS', 'JavaScript', 'React', 'Astro'],
	},
	{
		title: { fr: 'Back-end', en: 'Back-end' },
		items: ['Node.js', 'PHP', 'Java (Grails)'],
	},
	{
		title: { fr: 'CMS', en: 'CMS' },
		items: ['WordPress', 'Elementor'],
	},
	{
		title: { fr: 'Méthodes et outils', en: 'Methods and tools' },
		items: ['Git', 'SEO', 'UI / UX', 'Agile / Scrum'],
	},
	{
		title: { fr: 'Langues', en: 'Languages' },
		items: [
			{ fr: 'Français', en: 'French' },
			{ fr: 'Anglais', en: 'English' },
			{ fr: 'Espagnol', en: 'Spanish' },
		],
	},
];

/** Affiche un élément qui peut être un simple texte ou un texte bilingue. */
export function localize(value: string | Bilingual, lang: Lang): string {
	return typeof value === 'string' ? value : value[lang];
}
