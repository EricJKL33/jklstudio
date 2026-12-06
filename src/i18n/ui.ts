// Tous les textes "d'interface" du site (menu, boutons, titres de section)
// dans les trois langues. Les contenus longs (bio, parcours, projets)
// sont dans src/data/content.ts.

export const languages = {
	fr: 'Français',
	en: 'English',
	es: 'Español',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'fr';

export const ui = {
	fr: {
		'site.title': 'Eric Gicquel, factotum technique',
		'site.description':
			'Le parcours d’Eric Gicquel, factotum technique : musique, voile, électricité, développement web et IA. Un profil qui apprend vite et s’adapte.',
		'nav.label': 'Navigation principale',
		'nav.about': 'Présentation',
		'nav.journey': 'Parcours',
		'nav.skills': 'Compétences',
		'nav.contact': 'Contact',
		'lang.label': 'Langue',
		'skip': 'Aller au contenu',
		'hero.cta': 'Me contacter',
		'hero.here': 'Vous êtes ici',
		'hero.portrait': 'Portrait d’Eric Gicquel',
		'hero.lineLabel': 'Mon parcours en un coup d’œil',
		'journey.intro':
			'Chaque station est une étape de mon parcours. Les correspondances sont les sites que j’y ai réalisés.',
		'journey.takeaway': 'Ce que j’en garde',
		'journey.interchange': 'Correspondance : sites réalisés ici',
		'journey.others': 'Correspondance : autres réalisations',
		'journey.now': 'Aujourd’hui',
		'projects.visit': 'Voir le site',
		'projects.newTab': '(nouvel onglet)',
		'skills.intro': 'Le plan du réseau : tout ce que j’ai appris, ligne par ligne.',
		'contact.title': 'Terminus : on se parle ?',
		'contact.text':
			'Un poste à pourvoir, un projet de site ou simplement une question : écrivez-moi sur LinkedIn, je réponds rapidement.',
		'contact.linkedin': 'M’écrire sur LinkedIn',
		'contact.github': 'Voir mon GitHub',
		'footer.rights': 'Tous droits réservés.',
	},
	en: {
		'site.title': 'Eric Gicquel, technical all-rounder',
		'site.description':
			'The journey of Eric Gicquel, technical all-rounder: music, sailing, electrics, web development and AI. Someone who learns fast and adapts.',
		'nav.label': 'Main navigation',
		'nav.about': 'About',
		'nav.journey': 'Journey',
		'nav.skills': 'Skills',
		'nav.contact': 'Contact',
		'lang.label': 'Language',
		'skip': 'Skip to content',
		'hero.cta': 'Get in touch',
		'hero.here': 'You are here',
		'hero.portrait': 'Portrait of Eric Gicquel',
		'hero.lineLabel': 'My journey at a glance',
		'journey.intro':
			'Each station is a step in my journey. The interchanges are the websites I built there.',
		'journey.takeaway': 'What I kept',
		'journey.interchange': 'Interchange: sites built here',
		'journey.others': 'Interchange: other work',
		'journey.now': 'Today',
		'projects.visit': 'Visit the site',
		'projects.newTab': '(new tab)',
		'skills.intro': 'The network map: everything I have learned, line by line.',
		'contact.title': 'Last stop: shall we talk?',
		'contact.text':
			'An open position, a website project or just a question: message me on LinkedIn, I reply quickly.',
		'contact.linkedin': 'Message me on LinkedIn',
		'contact.github': 'See my GitHub',
		'footer.rights': 'All rights reserved.',
	},
	es: {
		'site.title': 'Eric Gicquel, factótum técnico',
		'site.description':
			'El recorrido de Eric Gicquel, factótum técnico: música, vela, electricidad, desarrollo web e IA. Un perfil que aprende rápido y se adapta.',
		'nav.label': 'Navegación principal',
		'nav.about': 'Presentación',
		'nav.journey': 'Recorrido',
		'nav.skills': 'Competencias',
		'nav.contact': 'Contacto',
		'lang.label': 'Idioma',
		'skip': 'Ir al contenido',
		'hero.cta': 'Contactar',
		'hero.here': 'Usted está aquí',
		'hero.portrait': 'Retrato de Eric Gicquel',
		'hero.lineLabel': 'Mi recorrido de un vistazo',
		'journey.intro':
			'Cada estación es una etapa de mi recorrido. Los transbordos son las webs que hice allí.',
		'journey.takeaway': 'Lo que me llevo',
		'journey.interchange': 'Transbordo: webs hechas aquí',
		'journey.others': 'Transbordo: otros trabajos',
		'journey.now': 'Hoy',
		'projects.visit': 'Ver la web',
		'projects.newTab': '(nueva pestaña)',
		'skills.intro': 'El plano de la red: todo lo que he aprendido, línea a línea.',
		'contact.title': 'Fin de trayecto: ¿hablamos?',
		'contact.text':
			'Un puesto vacante, un proyecto web o simplemente una pregunta: escríbame en LinkedIn, respondo rápido.',
		'contact.linkedin': 'Escribirme en LinkedIn',
		'contact.github': 'Ver mi GitHub',
		'footer.rights': 'Todos los derechos reservados.',
	},
} as const;

export type UiKey = keyof (typeof ui)['fr'];

/** Renvoie une fonction t('clé') qui donne le texte dans la bonne langue. */
export function useTranslations(lang: Lang) {
	return function t(key: UiKey): string {
		return ui[lang][key] ?? ui[defaultLang][key];
	};
}

/** Adresse de la page d'accueil dans une langue donnée. */
export function homeUrl(lang: Lang): string {
	return lang === defaultLang ? '/' : `/${lang}/`;
}

/** Codes de langue complets, pour l'attribut lang et Open Graph. */
export const locales: Record<Lang, { bcp47: string; og: string }> = {
	fr: { bcp47: 'fr-FR', og: 'fr_FR' },
	en: { bcp47: 'en-US', og: 'en_US' },
	es: { bcp47: 'es-ES', og: 'es_ES' },
};
