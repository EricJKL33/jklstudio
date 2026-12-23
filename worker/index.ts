// Le petit programme Cloudflare (« Worker ») placé devant le site.
// Les pages restent de simples fichiers fabriqués par Astro. Il s'occupe seulement :
//   1. de renvoyer jklstudio.cloud et www vers cv.jklstudio.cloud, et http vers https ;
//   2. de recevoir le formulaire de contact (/api/contact) ;
//   3. d'ouvrir « / » dans la langue du visiteur.
import { recevoirMessage, type EnvContact } from './contact';
import { aiguillage } from './langue';

interface Env extends EnvContact {
	/** Les fichiers du site (dossier dist/) */
	ASSETS: { fetch(request: Request): Promise<Response> };
}

const PORTFOLIO = 'cv.jklstudio.cloud';
// La racine est réservée au futur espace créatif d'Eric. En attendant, elle renvoie vers le portfolio.
const domainesRediriges = ['jklstudio.cloud', 'www.jklstudio.cloud'];

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);

		if (domainesRediriges.includes(url.hostname)) {
			// 302 (temporaire) : les navigateurs ne le retiennent pas, la racine pourra être reprise
			return Response.redirect(`https://${PORTFOLIO}${url.pathname}${url.search}`, 302);
		}

		// Seulement sur le vrai site : en local, http://localhost doit continuer de marcher
		if (url.protocol === 'http:' && url.hostname === PORTFOLIO) {
			url.protocol = 'https:';
			return Response.redirect(url.href, 301);
		}

		if (url.pathname === '/api/contact') return recevoirMessage(request, env);

		if (url.pathname === '/' && request.method === 'GET') {
			const redirection = aiguillage(request);
			if (redirection) return redirection;
		}

		const page = await env.ASSETS.fetch(request);
		const copie = new Response(page.body, page);
		// Sinon un fichier absent hérite du cache d'un an de son dossier (dist/_headers)
		if (page.status === 404) copie.headers.set('Cache-Control', 'no-store');
		// L'adresse de test en workers.dev ne doit pas apparaître dans Google
		if (url.hostname.endsWith('.workers.dev')) copie.headers.set('X-Robots-Tag', 'noindex');
		return copie;
	},
};
