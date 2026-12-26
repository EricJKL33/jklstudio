import assert from 'node:assert/strict';
import { test } from 'node:test';
import { recevoirMessage } from '../worker/contact.ts';

const SITE = 'https://cv.jklstudio.cloud';
const visiteur = { nom: 'Ana', email: 'ana@example.com', sujet: 'poste', message: 'Bonjour', langue: 'es' };

/** Envoie un formulaire, et rend la réponse avec les e-mails partis. */
async function envoyer(champs = {}, { entetes = {}, env = {} } = {}) {
	const partis = [];
	const corps = new URLSearchParams({ ...visiteur, ...champs });
	const reponse = await recevoirMessage(
		new Request(`${SITE}/api/contact`, { method: 'POST', body: corps, headers: { origin: SITE, accept: 'application/json', ...entetes } }),
		{
			CONTACT_TO: 'eric@example.com',
			LIMITE: { limit: async () => ({ success: true }) },
			EMAIL: { send: async (message) => void partis.push(message) },
			...env,
		},
	);
	return { statut: reponse.status, lieu: reponse.headers.get('location'), partis };
}

test('un message part vers Eric, et « Répondre » écrit au visiteur', async () => {
	const { statut, partis } = await envoyer({ nom: 'Ana\r\nBcc: x@example.com' });
	assert.equal(statut, 200);
	assert.equal(partis.length, 1);
	assert.equal(partis[0].to, 'eric@example.com');
	assert.equal(partis[0].replyTo, 'ana@example.com');
	assert.equal(partis[0].subject, 'Portfolio : Un poste (Ana Bcc: x@example.com)');
});

test('sans JavaScript, le visiteur arrive sur la page « merci » de sa langue', async () => {
	const { statut, lieu } = await envoyer({}, { entetes: { accept: 'text/html' } });
	assert.deepEqual([statut, lieu], [303, '/es/gracias/']);
});

test('un message faux, un autre site ou un robot : rien ne part', async () => {
	const essais = [
		[400, { nom: ' ' }],
		[400, { message: '' }],
		[400, { message: 'x'.repeat(5001) }],
		[400, { email: 'a@b.com,c@d.com' }],
		[200, { 'bot-field': 'x' }],
		[403, {}, { entetes: { origin: 'https://exemple.com' } }],
		[429, {}, { env: { LIMITE: { limit: async () => ({ success: false }) } } }],
	];
	for (const [attendu, champs, options] of essais) {
		const { statut, partis } = await envoyer(champs, options);
		assert.equal(statut, attendu, JSON.stringify(champs));
		assert.equal(partis.length, 0);
	}
});

test('un envoi raté se dit au visiteur, et le journal ne garde pas son message', async (t) => {
	const journal = t.mock.method(console, 'error', () => {});
	const panne = { EMAIL: { send: async () => { throw new Error('refusé'); } } };
	assert.equal((await envoyer({}, { env: panne })).statut, 502);
	assert.equal((await envoyer({}, { env: { CONTACT_TO: undefined } })).statut, 502);
	assert.equal(journal.mock.callCount(), 2);
	assert.doesNotMatch(JSON.stringify(journal.mock.calls.map((appel) => appel.arguments)), /Ana|ana@|Bonjour/);
});
