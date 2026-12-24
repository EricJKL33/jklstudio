// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import csp from './src/integrations/csp.mjs';

// https://astro.build/config
export default defineConfig({
	// L'adresse définitive du site : elle sert à construire les liens absolus
	// (balise canonical, versions de langue, plan du site pour Google).
	site: 'https://cv.jklstudio.cloud',

	// Pas « _astro » : pendant le changement d'hébergeur, des navigateurs ont pu garder pour un an
	// une erreur 404 à ces anciennes adresses. Un nouveau dossier les remet d'aplomb.
	build: { assets: '_site' },

	// Trois langues : le français est la langue par défaut (servie sur "/"),
	// l'anglais est servi sous "/en/" et l'espagnol sous "/es/".
	i18n: {
		locales: ['fr', 'en', 'es'],
		defaultLocale: 'fr',
		routing: {
			prefixDefaultLocale: false,
		},
	},

	// Génère automatiquement sitemap-index.xml, le plan du site lu par Google,
	// en indiquant pour chaque page sa version dans l'autre langue.
	integrations: [
		sitemap({
			// Les pages « merci », 404 et mentions légales n'ont rien à faire dans Google
			filter: (page) => !/\/(merci|thanks|gracias|404|mentions-legales|legal|aviso-legal)\/?$/.test(new URL(page).pathname),
			i18n: {
				defaultLocale: 'fr',
				// Les mêmes codes que les balises hreflang des pages
				locales: { fr: 'fr', en: 'en', es: 'es' },
			},
		}),
		// La règle de sécurité sur les scripts, écrite dans dist/_headers
		csp(),
	],
});
