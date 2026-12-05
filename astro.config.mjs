// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// L'adresse définitive du site : elle sert à construire les liens absolus
	// (balise canonical, versions de langue, plan du site pour Google).
	site: 'https://jklstudio.cloud',

	// Deux langues : le français est la langue par défaut (servie sur "/"),
	// l'anglais est servi sous "/en/".
	i18n: {
		locales: ['fr', 'en'],
		defaultLocale: 'fr',
		routing: {
			prefixDefaultLocale: false,
		},
	},

	// Génère automatiquement sitemap-index.xml, le plan du site lu par Google,
	// en indiquant pour chaque page sa version dans l'autre langue.
	integrations: [
		sitemap({
			i18n: {
				defaultLocale: 'fr',
				locales: { fr: 'fr-FR', en: 'en-US' },
			},
		}),
	],
});
