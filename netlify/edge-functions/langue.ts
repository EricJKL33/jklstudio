// Aiguillage des langues : ouvre le site dans la langue du visiteur.
//
// Cette petite fonction tourne chez Netlify, avant l'envoi de la page d'accueil « / ».
// Elle ne s'occupe que de cette adresse : /en/ et /es/ restent toujours fixes.
//   hispanophone → /es/     francophone → reste sur /     autres langues → /en/

type Langue = 'fr' | 'en' | 'es';

const adresses: Record<Langue, string> = { fr: '/', en: '/en/', es: '/es/' };

// La racine renvoie vers cv.jklstudio.cloud (règles de netlify.toml) : on la laisse
// faire, l'aiguillage aura lieu à l'arrivée, là où le choix du visiteur est connu.
const domainesRediriges = ['jklstudio.cloud', 'www.jklstudio.cloud'];

/**
 * Lit l'en-tête Accept-Language, par exemple « ca-ES,es;q=0.9,en;q=0.8 » :
 * les langues du visiteur, avec une note q de 0 à 1 (1 si elle est absente).
 * On garde la première langue que le site propose, sinon l'anglais.
 */
export function langueDuNavigateur(entete: string | null): Langue {
	const preferences = (entete ?? '')
		.split(',')
		.map((morceau) => {
			const [code, ...options] = morceau.trim().toLowerCase().split(';');
			const q = options.map((o) => o.trim()).find((o) => o.startsWith('q='));
			return { code: code.trim().split('-')[0], note: q ? Number(q.slice(2)) : 1 };
		})
		.filter(({ code, note }) => code && code !== '*' && note > 0)
		.sort((a, b) => b.note - a.note);

	// Aucune langue indiquée : c'est en général un robot, comme celui de Google.
	// Il doit pouvoir lire la page française, qui n'existe que sur « / ».
	if (preferences.length === 0) return 'fr';

	const connue = preferences.find(({ code }) => Object.hasOwn(adresses, code));
	return connue ? (connue.code as Langue) : 'en';
}

/** Le visiteur vient-il d'une autre page du site (bouton FR, logo, retour à l'accueil) ? */
function vientDuSite(request: Request): boolean {
	const origine = request.headers.get('referer');
	return origine !== null && URL.canParse(origine) && new URL(origine).host === new URL(request.url).host;
}

interface Contexte {
	cookies: { get(nom: string): string | undefined };
}

// Ne rien renvoyer (return seul) = laisser Netlify servir la page française
export default function aiguillage(request: Request, context: Contexte): Response | undefined {
	const url = new URL(request.url);
	if (domainesRediriges.includes(url.hostname)) return;

	// Un lien interne vers « / » demande le français : on ne le contredit jamais
	if (vientDuSite(request)) return;

	// Le choix fait avec les boutons FR / EN / ES passe avant la langue du navigateur
	const choix = context.cookies.get('langue');
	const langue =
		choix === 'fr' || choix === 'en' || choix === 'es'
			? choix
			: langueDuNavigateur(request.headers.get('accept-language'));
	if (langue === 'fr') return;

	// 302 (temporaire) et no-store : la réponse dépend du visiteur, personne ne doit la garder
	return new Response(null, {
		status: 302,
		headers: {
			Location: adresses[langue] + url.search,
			'Cache-Control': 'private, no-store',
			Vary: 'Accept-Language, Cookie, Referer',
		},
	});
}

// GET seulement (une visite de page) : l'envoi du formulaire de contact (POST) n'est pas concerné
export const config = { path: '/', method: 'GET' };
