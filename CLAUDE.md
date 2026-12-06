# CLAUDE.md

Portfolio personnel d'Eric Gicquel, « factotum technique » (pas « développeur full-stack », choix d'Eric : mettre en avant l'adaptation, l'apprentissage et le fil technique de son parcours, plus l'IA) : un grand CV dessiné comme une ligne de métro (design « La ligne »). Site vitrine trilingue, destiné d'abord aux recruteurs (France, puis Espagne en 2027), ensuite aux clients potentiels. Domaine de production prévu : https://jklstudio.cloud.

Dépôt GitHub : https://github.com/EricJKL33/jklstudio (public ; les commits utilisent l'adresse noreply GitHub, jamais l'e-mail perso).

Avant de toucher au contenu ou au style, lire :

- [PRODUCT.md](PRODUCT.md) : public visé, objectifs, contraintes, ce qu'il ne faut jamais inventer.
- [DESIGN.md](DESIGN.md) : système visuel « La ligne » (couleurs, typographie, composants, à faire / à éviter).
- [AGENTS.md](AGENTS.md) : consignes Astro (serveur de dev en arrière-plan, liens vers la doc).

## Stack

- **Astro 7**, sortie statique, **sans React ni autre framework d'interface**. Le JavaScript côté navigateur reste minimal.
- CSS simple, scopé dans chaque composant `.astro`. Pas de Tailwind.
- Police Overpass auto-hébergée dans `public/fonts/`.
- i18n Astro : français par défaut sur `/`, anglais sur `/en/`, espagnol sur `/es/`.
- `@astrojs/sitemap` pour le plan du site ; SEO (canonical, hreflang, Open Graph, données structurées) dans `BaseLayout.astro`.
- Node >= 22 (voir `package.json`).

## Commandes

```bash
npm install          # installer les dépendances
npm run dev          # serveur de dev sur http://localhost:4321
npm run build        # construit le site statique dans dist/
npm run preview      # sert dist/ pour vérifier le build
```

Pour Claude : lancer le serveur de dev en arrière-plan avec `npx astro dev --background` (puis `astro dev status`, `astro dev logs`, `astro dev stop`). Toujours vérifier que `npm run build` passe avant de commiter.

## Organisation des fichiers

```
src/
  data/content.ts         tous les textes du site (FR, EN, ES) : bio, parcours, projets, compétences
  i18n/ui.ts              petits textes d'interface (menu, boutons, libellés) dans les trois langues
  layouts/BaseLayout.astro  squelette HTML commun, balises SEO, polices
  components/
    HomePage.astro        la page d'accueil complète, reçoit la langue en paramètre
    Header.astro          en-tête et sélecteur de langue
    Footer.astro          pied de page
    ProjectCard.astro     carte d'un projet livré (correspondance sur la ligne)
  pages/
    index.astro           version française (/)
    en/index.astro        version anglaise (/en/)
    es/index.astro        version espagnole (/es/)
  assets/projects/        captures des projets, optimisées par <Image> d'Astro
public/                   fichiers servis tels quels : favicon, polices, robots.txt
```

Règle pratique : un texte à modifier se change dans `src/data/content.ts` ou `src/i18n/ui.ts`, jamais en dur dans un composant, et **toujours dans les trois langues**.

## Règles de travail

- **Claude écrit le code lui-même** et explique brièvement en français, à chaque étape, ce qu'il fait et pourquoi. Eric est développeur web junior et veut apprendre : ne pas lui faire taper le code ligne par ligne.
- **Quand un besoin est flou**, poser la question avec un outil de question à choix (AskUserQuestion ou carte de décision) plutôt que deviner.
- **Aucune donnée personnelle dans le site ni dans le dépôt** : pas d'adresse postale, de numéro de téléphone ni d'adresse e-mail. Les CV sources servent au contenu, ils ne sont jamais copiés dans le dépôt.
- **Aucun secret dans le code envoyé au navigateur** : le futur formulaire de contact ne doit exposer aucune clé d'API. Les secrets vont dans `.env` (ignoré par git).
- **Ne rien inventer** : pas de témoignages, logos clients, chiffres ou années d'expérience qui ne figurent pas dans PRODUCT.md.
- Compétences présentées en liste par catégories, **jamais en barres de pourcentage**.
- Le style suit DESIGN.md ; le skill `impeccable` sert pour le travail de design.
- Messages de commit en français, courts et descriptifs.

## Étapes prévues

1. Formulaire de contact, sans clé exposée côté navigateur.
2. Mise en ligne sur jklstudio.cloud.
3. Logo JKL (`src/assets/jkl-logo.svg`, dans l'en-tête) et photo (`src/assets/portrait.jpg`) : faits.
