# JKL Studio · Eric Gicquel

Mon portfolio-CV en ligne, en français, anglais et espagnol : **https://cv.jklstudio.cloud**

Mon parcours est dessiné comme une ligne de métro : chaque métier est une station, les sites que j'ai réalisés sont des correspondances, et les compétences sont des embranchements.

## Technique

- [Astro](https://astro.build), site statique, sans framework d'interface
- CSS écrit à la main, animations en CSS et un peu de JavaScript (désactivées si l'appareil demande moins de mouvement)
- Trois langues avec l'i18n d'Astro
- Formulaire de contact, langue automatique et redirections dans un petit Worker Cloudflare (`worker/`)
- Hébergement Cloudflare Workers

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # construit le site dans dist/
npm run preview  # construit et sert le site avec le Worker (le formulaire n'envoie rien en local)
```

## Documents

- `PRODUCT.md` : à qui s'adresse le site et ce qu'il doit faire
- `DESIGN.md` : le système visuel « La ligne »
- `SECURITY.md` : les règles de sécurité et comment signaler un problème
- `DEPLOIEMENT.md` : la mise en ligne pas à pas
- `DECISIONS.md` : les choix faits et les idées mises de côté

Construit avec l'aide de Claude Code.
