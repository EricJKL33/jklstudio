// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Deux langues : le français est la langue par défaut (servie sur "/"),
	// l'anglais est servi sous "/en/".
	i18n: {
		locales: ['fr', 'en'],
		defaultLocale: 'fr',
		routing: {
			prefixDefaultLocale: false,
		},
	},
});
