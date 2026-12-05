// Tous les textes "d'interface" du site (menu, boutons, titres de section),
// dans les deux langues. Les contenus longs (bio, projets, expériences)
// viendront à l'étape suivante.

export const languages = {
	fr: 'Français',
	en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'fr';

export const ui = {
	fr: {
		'site.title': 'Eric Gicquel, développeur web',
		'site.description':
			'Portfolio d’Eric Gicquel, développeur web : projets, parcours et contact.',
		'nav.home': 'Accueil',
		'nav.about': 'Présentation',
		'nav.projects': 'Projets',
		'nav.experience': 'Parcours',
		'nav.skills': 'Compétences',
		'nav.contact': 'Contact',
		'nav.label': 'Navigation principale',
		'lang.switch': 'English version',
		'footer.rights': 'Tous droits réservés.',
	},
	en: {
		'site.title': 'Eric Gicquel, web developer',
		'site.description':
			'Portfolio of Eric Gicquel, web developer: projects, background and contact.',
		'nav.home': 'Home',
		'nav.about': 'About',
		'nav.projects': 'Projects',
		'nav.experience': 'Experience',
		'nav.skills': 'Skills',
		'nav.contact': 'Contact',
		'nav.label': 'Main navigation',
		'lang.switch': 'Version française',
		'footer.rights': 'All rights reserved.',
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
