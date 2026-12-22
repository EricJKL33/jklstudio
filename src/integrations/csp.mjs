// Écrit dist/_headers à la fin de chaque build : les en-têtes que Cloudflare ajoute aux pages
// (sécurité) et aux fichiers (durée de cache).
// La règle « Content-Security-Policy » (CSP) dit au navigateur quels scripts il a le droit d'exécuter : les nôtres, et rien d'autre.
// Les petits scripts écrits directement dans le HTML sont reconnus à leur empreinte (SHA-256),
// recalculée à chaque build : rien à mettre à jour à la main quand un script change.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** @returns {import('astro').AstroIntegration} */
export default function csp() {
	return {
		name: 'csp',
		hooks: {
			'astro:build:done': async ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const pages = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
				const hashes = new Set();
				for (const page of pages) {
					const html = await readFile(join(root, page), 'utf8');
					for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
						// Ni les fichiers externes (couverts par 'self'), ni les données pour Google (JSON)
						if (/\bsrc\s*=/.test(attrs) || /application\/ld\+json/.test(attrs)) continue;
						hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
					}
				}
				const policy = [
					"default-src 'self'",
					`script-src 'self' ${[...hashes].sort().join(' ')}`,
					// Les couleurs des stations passent par des attributs style="…"
					"style-src 'self' 'unsafe-inline'",
					"img-src 'self' data:",
					"object-src 'none'",
					"base-uri 'none'",
					"form-action 'self'",
					"frame-ancestors 'none'",
					"require-trusted-types-for 'script'",
				].join('; ');
				// Les fichiers d'Astro changent de nom à chaque modification : le navigateur
				// peut donc les garder un an (immutable). Les polices ne changent jamais.
				const cache = 'Cache-Control: public, max-age=31536000, immutable';
				const headers = [
					'/*',
					`  Content-Security-Policy: ${policy}`,
					'  X-Content-Type-Options: nosniff',
					'  X-Frame-Options: DENY',
					'  Referrer-Policy: strict-origin-when-cross-origin',
					'  Permissions-Policy: camera=(), microphone=(), geolocation=()',
					'  Strict-Transport-Security: max-age=31536000',
					'/_astro/*',
					`  ${cache}`,
					'/fonts/*',
					`  ${cache}`,
				];
				await writeFile(join(root, '_headers'), headers.join('\n') + '\n');
				logger.info(`Règle de sécurité écrite (${hashes.size} scripts intégrés, ${pages.length} pages)`);
			},
		},
	};
}
