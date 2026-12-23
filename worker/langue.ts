// Aiguillage des langues : ouvre le site dans la langue du visiteur.
//
// Cette petite fonction tourne chez Cloudflare, avant l'envoi de la page d'accueil « / »
// (elle est appelée par worker/index.ts).
// Elle ne s'occupe que de cette adresse : /en/ et /es/ restent toujours fixes.
//   hispanophone → /es/     francophone → reste sur /     autres langues → /en/

type Langue = 'fr' | 'en' | 'es';

const adresses: Record<Langue, string> = { fr: '/', en: '/en/', es: '/es/' };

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

/** Lit un cookie dans l'en-tête de la requête. */
function cookie(request: Request, nom: string): string | undefined {
	const paires = (request.headers.get('cookie') ?? '').split(';').map((c) => c.trim());
	return paires.find((c) => c.startsWith(`${nom}=`))?.slice(nom.length + 1);
}

// Ne rien renvoyer (return seul) = servir la page française
export function aiguillage(request: Request): Response | undefined {
	const url = new URL(request.url);

	// Un lien interne vers « / » demande le français : on ne le contredit jamais
	if (vientDuSite(request)) return;

	// Le choix fait avec les boutons FR / EN / ES passe avant la langue du navigateur
	const choix = cookie(request, 'langue');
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
