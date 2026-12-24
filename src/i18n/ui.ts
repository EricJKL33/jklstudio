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
		'site.title': 'Eric Gicquel, technicien de maintenance et factotum technique',
		'site.description':
			'Technicien de maintenance en biotech près de Bordeaux\xa0: équipements de laboratoire, métrologie, qualification. Aussi développeur web. Français, anglais, espagnol.',
		'nav.label': 'Navigation principale',
		'nav.about': 'Présentation',
		'nav.journey': 'Parcours',
		'nav.skills': 'Compétences',
		'nav.contact': 'Contact',
		'lang.label': 'Langue',
		'skip': 'Aller au contenu',
		'hero.cta': 'Me contacter',
		'hero.current': 'Voir mon poste actuel',
		'hero.here': 'Vous êtes ici',
		'hero.portrait': 'Portrait d’Eric Gicquel',
		'hero.lineLabel': 'Mon parcours en un coup d’œil',
		'journey.intro':
			'Chaque station est une étape de mon parcours. Les correspondances sont les sites que j’y ai réalisés.',
		'journey.takeaway': 'Ce que j’en garde :',
		'journey.building': 'Ce que j’y construis\xa0:',
		'journey.next': 'Prochain arrêt\xa0:',
		'journey.legend': 'Les lignes du réseau',
		'journey.legendNote': 'La couleur d’une station indique son domaine. Pour la technique et le code, du clair au foncé : du plus ancien au plus récent.',
		'journey.interchange': 'Correspondance : sites réalisés ici',
		'journey.others': 'Correspondance : autres réalisations',
		'journey.now': 'Aujourd’hui',
		'journey.plan': 'Plan de la ligne',
		'projects.visit': 'Voir le site',
		'projects.newTab': '(nouvel onglet)',
		'skills.intro': 'Le plan du réseau : tout ce que j’ai appris, ligne par ligne.',
		'skills.exploredShort': '(abordé)',
		'contact.title': 'Terminus : on se parle ?',
		'contact.text':
			'Un poste à pourvoir, un projet de site ou simplement une question : laissez-moi un message ici, je réponds rapidement. Vous pouvez aussi m’écrire sur LinkedIn.',
		'contact.linkedin': 'M’écrire sur LinkedIn',
		'contact.github': 'Voir mon GitHub',
		'form.name': 'Votre nom',
		'form.email': 'Votre e-mail',
		'form.subject': 'C’est à propos de',
		'form.subject.job': 'Un poste',
		'form.subject.project': 'Un projet de site',
		'form.subject.other': 'Autre chose',
		'form.message': 'Votre message',
		'form.send': 'Envoyer le message',
		'form.sending': 'Envoi en cours…',
		'form.success': 'Merci, votre message est bien parti. Je vous réponds dès que possible.',
		'form.error': 'Le message n’a pas pu partir. Réessayez dans un instant, ou écrivez-moi sur LinkedIn.',
		'form.privacy': 'Votre adresse sert seulement à vous répondre. Elle n’est ni publiée ni partagée.',
		'thanks.title': 'Message envoyé',
		'thanks.text': 'Merci pour votre message. Je vous réponds dès que possible.',
		'thanks.back': 'Revenir à l’accueil',
		'notfound.title': 'Cette station n’existe pas',
		'notfound.text': 'La page demandée est introuvable. Elle a peut-être changé d’adresse.',
		'footer.rights': 'Tous droits réservés.',
		'legal.link': 'Mentions légales',
		'legal.formLink': 'Vos données',
	},
	en: {
		'site.title': 'Eric Gicquel, maintenance technician and technical all-rounder',
		'site.description':
			'Biotech maintenance technician near Bordeaux, France: lab equipment, metrology, qualification. Also a web developer. French, English and Spanish.',
		'nav.label': 'Main navigation',
		'nav.about': 'About',
		'nav.journey': 'Journey',
		'nav.skills': 'Skills',
		'nav.contact': 'Contact',
		'lang.label': 'Language',
		'skip': 'Skip to content',
		'hero.cta': 'Get in touch',
		'hero.current': 'See my current job',
		'hero.here': 'You are here',
		'hero.portrait': 'Portrait of Eric Gicquel',
		'hero.lineLabel': 'My journey at a glance',
		'journey.intro':
			'Each station is a step in my journey. The interchanges are the websites I built there.',
		'journey.takeaway': 'What I kept:',
		'journey.building': 'What I am building there:',
		'journey.next': 'Next stop:',
		'journey.legend': 'The network lines',
		'journey.legendNote': 'A station’s colour shows its field. For technical work and code, light to dark means oldest to most recent.',
		'journey.interchange': 'Interchange: sites built here',
		'journey.others': 'Interchange: other work',
		'journey.now': 'Today',
		'journey.plan': 'Line map',
		'projects.visit': 'Visit the site',
		'projects.newTab': '(new tab)',
		'skills.intro': 'The network map: everything I have learned, line by line.',
		'skills.exploredShort': '(explored)',
		'contact.title': 'Last stop: shall we talk?',
		'contact.text':
			'An open position, a website project or just a question: leave me a message here, I reply quickly. You can also message me on LinkedIn.',
		'contact.linkedin': 'Message me on LinkedIn',
		'contact.github': 'See my GitHub',
		'form.name': 'Your name',
		'form.email': 'Your email',
		'form.subject': 'It is about',
		'form.subject.job': 'A job',
		'form.subject.project': 'A website project',
		'form.subject.other': 'Something else',
		'form.message': 'Your message',
		'form.send': 'Send message',
		'form.sending': 'Sending…',
		'form.success': 'Thank you, your message is on its way. I will get back to you as soon as I can.',
		'form.error': 'Your message could not be sent. Please try again in a moment, or message me on LinkedIn.',
		'form.privacy': 'Your address is only used to reply to you. It is never published or shared.',
		'thanks.title': 'Message sent',
		'thanks.text': 'Thank you for your message. I will get back to you as soon as I can.',
		'thanks.back': 'Back to the home page',
		'notfound.title': 'This station does not exist',
		'notfound.text': 'The page you are looking for cannot be found. It may have moved.',
		'footer.rights': 'All rights reserved.',
		'legal.link': 'Legal notice',
		'legal.formLink': 'Your data',
	},
	es: {
		'site.title': 'Eric Gicquel, técnico de mantenimiento y factótum técnico',
		'site.description':
			'Técnico de mantenimiento en biotecnología cerca de Burdeos: equipos de laboratorio, metrología, cualificación. También desarrollador web. Francés, inglés, español.',
		'nav.label': 'Navegación principal',
		'nav.about': 'Presentación',
		'nav.journey': 'Recorrido',
		'nav.skills': 'Competencias',
		'nav.contact': 'Contacto',
		'lang.label': 'Idioma',
		'skip': 'Ir al contenido',
		'hero.cta': 'Contactar',
		'hero.current': 'Ver mi puesto actual',
		'hero.here': 'Usted está aquí',
		'hero.portrait': 'Retrato de Eric Gicquel',
		'hero.lineLabel': 'Mi recorrido de un vistazo',
		'journey.intro':
			'Cada estación es una etapa de mi recorrido. Los transbordos son las webs que hice allí.',
		'journey.takeaway': 'Lo que me llevo:',
		'journey.building': 'Lo que estoy construyendo:',
		'journey.next': 'Próxima parada:',
		'journey.legend': 'Las líneas de la red',
		'journey.legendNote': 'El color de una estación indica su ámbito. En técnica y código, de claro a oscuro: de lo más antiguo a lo más reciente.',
		'journey.interchange': 'Transbordo: webs hechas aquí',
		'journey.others': 'Transbordo: otros trabajos',
		'journey.now': 'Hoy',
		'journey.plan': 'Plano de la línea',
		'projects.visit': 'Ver la web',
		'projects.newTab': '(nueva pestaña)',
		'skills.intro': 'El plano de la red: todo lo que he aprendido, línea a línea.',
		'skills.exploredShort': '(abordado)',
		'contact.title': 'Fin de trayecto: ¿hablamos?',
		'contact.text':
			'Un puesto vacante, un proyecto web o simplemente una pregunta: déjeme un mensaje aquí, respondo rápido. También puede escribirme en LinkedIn.',
		'contact.linkedin': 'Escribirme en LinkedIn',
		'contact.github': 'Ver mi GitHub',
		'form.name': 'Su nombre',
		'form.email': 'Su correo electrónico',
		'form.subject': 'Es sobre',
		'form.subject.job': 'Un puesto',
		'form.subject.project': 'Un proyecto web',
		'form.subject.other': 'Otra cosa',
		'form.message': 'Su mensaje',
		'form.send': 'Enviar el mensaje',
		'form.sending': 'Enviando…',
		'form.success': 'Gracias, su mensaje se ha enviado. Le respondo lo antes posible.',
		'form.error': 'No se ha podido enviar el mensaje. Inténtelo de nuevo en un momento, o escríbame en LinkedIn.',
		'form.privacy': 'Su dirección solo sirve para responderle. No se publica ni se comparte.',
		'thanks.title': 'Mensaje enviado',
		'thanks.text': 'Gracias por su mensaje. Le respondo lo antes posible.',
		'thanks.back': 'Volver al inicio',
		'notfound.title': 'Esta estación no existe',
		'notfound.text': 'No se encuentra la página solicitada. Puede que haya cambiado de dirección.',
		'footer.rights': 'Todos los derechos reservados.',
		'legal.link': 'Aviso legal',
		'legal.formLink': 'Sus datos',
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

/** Adresse de la page « merci » affichée après l'envoi du formulaire (sans JavaScript). */
export function thanksUrl(lang: Lang): string {
	const slug = { fr: 'merci', en: 'thanks', es: 'gracias' }[lang];
	return `${homeUrl(lang)}${slug}/`;
}

/** Adresse de la page « Mentions légales et données personnelles ». */
export function legalUrl(lang: Lang): string {
	const slug = { fr: 'mentions-legales', en: 'legal', es: 'aviso-legal' }[lang];
	return `${homeUrl(lang)}${slug}/`;
}

/** Codes de langue complets, pour l'attribut lang et Open Graph. */
export const locales: Record<Lang, { bcp47: string; og: string }> = {
	fr: { bcp47: 'fr-FR', og: 'fr_FR' },
	en: { bcp47: 'en-GB', og: 'en_GB' },
	es: { bcp47: 'es-ES', og: 'es_ES' },
};
