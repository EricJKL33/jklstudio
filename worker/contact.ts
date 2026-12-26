// Reçoit le formulaire de contact et l'envoie à Eric par e-mail (Cloudflare Email Service).
// L'adresse d'Eric n'est pas dans le code, car le dépôt est public : c'est le secret
// CONTACT_TO, réglé dans Cloudflare.
import { thanksUrl, useTranslations, type Lang } from '../src/i18n/ui.ts';

export interface EnvContact {
	EMAIL: {
		send(message: {
			from: { email: string; name: string };
			to: string;
			replyTo: string;
			subject: string;
			text: string;
		}): Promise<{ messageId: string }>;
	};
	/** Freine les envois en rafale depuis une même connexion */
	LIMITE: { limit(options: { key: string }): Promise<{ success: boolean }> };
	/** Adresse qui reçoit les messages (secret Cloudflare) */
	CONTACT_TO?: string;
}

const EXPEDITEUR = { email: 'contact@jklstudio.cloud', name: 'Portfolio' };
const sujets: Record<string, string> = { poste: 'Un poste', projet: 'Un projet de site', autre: 'Autre chose' };
const TAILLE_MAX = 50_000;

function reponse(request: Request, status: number, lang: Lang): Response {
	const ok = status === 200;
	// Envoi par JavaScript : la page affiche elle-même le résultat
	if (request.headers.get('accept')?.includes('application/json')) {
		return Response.json({ ok }, { status, headers: { 'Cache-Control': 'no-store' } });
	}
	// Envoi sans JavaScript : page « merci », ou un texte simple en cas de problème
	if (ok) return new Response(null, { status: 303, headers: { Location: thanksUrl(lang) } });
	return new Response(useTranslations(lang)('form.error'), {
		status,
		headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
	});
}

export async function recevoirMessage(request: Request, env: EnvContact): Promise<Response> {
	if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });

	// Seul le formulaire du site peut écrire ici, pas celui d'un autre site
	const origine = request.headers.get('origin');
	if (origine !== new URL(request.url).origin) return reponse(request, 403, 'fr');
	if (Number(request.headers.get('content-length') ?? 0) > TAILLE_MAX) return reponse(request, 413, 'fr');

	let champs: FormData;
	try {
		champs = await request.formData();
	} catch {
		return reponse(request, 400, 'fr');
	}
	const lire = (nom: string) => {
		const valeur = champs.get(nom);
		return typeof valeur === 'string' ? valeur.trim() : '';
	};

	const langue = lire('langue');
	const lang: Lang = langue === 'en' || langue === 'es' ? langue : 'fr';

	// Piège à robots rempli : on répond « merci » sans rien envoyer
	if (lire('bot-field')) return reponse(request, 200, lang);

	const ip = request.headers.get('cf-connecting-ip') ?? 'inconnue';
	if (!(await env.LIMITE.limit({ key: ip })).success) return reponse(request, 429, lang);

	// Sur une seule ligne : le nom sert dans l'objet de l'e-mail
	const nom = lire('nom').replace(/\s+/g, ' ');
	const email = lire('email');
	// Sans JavaScript, le navigateur envoie deux caractères par retour à la ligne : on n'en compte qu'un
	const message = lire('message').replace(/\r\n/g, '\n');
	const valide =
		nom !== '' &&
		nom.length <= 120 &&
		email.length <= 200 &&
		/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) &&
		message !== '' &&
		message.length <= 5000;
	if (!valide) return reponse(request, 400, lang);

	const sujet = sujets[lire('sujet')] ?? sujets.autre;
	try {
		if (!env.CONTACT_TO) throw new Error('le secret CONTACT_TO manque dans Cloudflare');
		await env.EMAIL.send({
			from: EXPEDITEUR,
			to: env.CONTACT_TO,
			// « Répondre » écrit directement au visiteur
			replyTo: email,
			subject: `Portfolio : ${sujet} (${nom})`,
			text: `Nom : ${nom}\nE-mail : ${email}\nÀ propos de : ${sujet}\nLangue du site : ${lang}\n\n${message}\n`,
		});
	} catch (erreur) {
		// Visible dans Cloudflare > Workers > jklstudio > Logs. Jamais le contenu du message.
		const { code, message: detail } = erreur as Error & { code?: string };
		console.error('Formulaire de contact : envoi impossible.', code ?? '', detail);
		return reponse(request, 502, lang);
	}
	return reponse(request, 200, lang);
}
