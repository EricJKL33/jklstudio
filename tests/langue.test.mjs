import assert from 'node:assert/strict';
import { test } from 'node:test';
import { aiguillage, langueDuNavigateur } from '../worker/langue.ts';

const vers = (entetes, adresse = 'https://cv.jklstudio.cloud/') =>
	aiguillage(new Request(adresse, { headers: entetes }))?.headers.get('location');

test('la langue du navigateur : la préférée que le site propose, sinon l’anglais', () => {
	assert.equal(langueDuNavigateur('ca-ES,es;q=0.9,en;q=0.8'), 'es');
	assert.equal(langueDuNavigateur('en;q=0.5, FR-fr;q=0.9'), 'fr');
	assert.equal(langueDuNavigateur('de-DE,de;q=0.9'), 'en');
	assert.equal(langueDuNavigateur('fr;q=0, es;q=0.1'), 'es');
});

test('un robot sans langue lit la page française', () => {
	assert.equal(langueDuNavigateur(null), 'fr');
	assert.equal(langueDuNavigateur('*'), 'fr');
	assert.equal(vers({}), undefined);
});

test('le choix fait sur le site passe avant le navigateur', () => {
	assert.equal(vers({ 'accept-language': 'en' }), '/en/');
	assert.equal(vers({ 'accept-language': 'en', cookie: 'a=1; langue=es' }), '/es/');
	assert.equal(vers({ 'accept-language': 'en', cookie: 'langue=fr' }), undefined);
	assert.equal(vers({ 'accept-language': 'en', cookie: 'langue=xx' }), '/en/');
});

test('le bouton FR n’est jamais contredit, et l’adresse garde ses paramètres', () => {
	assert.equal(vers({ 'accept-language': 'en', referer: 'https://cv.jklstudio.cloud/en/' }), undefined);
	assert.equal(vers({ 'accept-language': 'en', referer: 'https://exemple.com/' }, 'https://cv.jklstudio.cloud/?de=cv'), '/en/?de=cv');
});
