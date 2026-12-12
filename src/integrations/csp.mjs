// Écrit la règle de sécurité « Content-Security-Policy » (CSP) à la fin de chaque build.
// Elle dit au navigateur quels scripts il a le droit d'exécuter : les nôtres, et rien d'autre.
// Les petits scripts écrits directement dans le HTML sont reconnus à leur empreinte (SHA-256),
// recalculée à chaque build : rien à mettre à jour à la main quand un script change.
// Le résultat va dans dist/_headers, un fichier que Netlify lit en plus de netlify.toml.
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
				await writeFile(join(root, '_headers'), `/*\n  Content-Security-Policy: ${policy}\n`);
				logger.info(`Règle de sécurité écrite (${hashes.size} scripts intégrés, ${pages.length} pages)`);
			},
		},
	};
}
