# CLAUDE.md

Portfolio personnel d'Eric Gicquel, « factotum technique » (pas « développeur full-stack », choix d'Eric : mettre en avant l'adaptation, l'apprentissage et le fil technique de son parcours, plus l'IA) : un grand CV dessiné comme une ligne de métro (design « La ligne »). Site vitrine trilingue, destiné d'abord aux recruteurs (France, puis Espagne en 2027), ensuite aux clients potentiels. Adresse de production : https://cv.jklstudio.cloud (la racine jklstudio.cloud est réservée au futur espace créatif d'Eric et redirige vers le portfolio en attendant).

Dépôt GitHub : https://github.com/EricJKL33/jklstudio (public ; les commits utilisent l'adresse noreply GitHub, jamais l'e-mail perso).

Avant de toucher au contenu ou au style, lire :

- [PRODUCT.md](PRODUCT.md) : public visé, objectifs, contraintes, ce qu'il ne faut jamais inventer.
- [DESIGN.md](DESIGN.md) : système visuel « La ligne » (couleurs, typographie, composants, à faire / à éviter).
- [SECURITY.md](SECURITY.md) : secrets, données personnelles, formulaire, quoi faire en cas de problème.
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
npm run preview      # construit puis sert le site avec le Worker Cloudflare (formulaire, langues)
```

Pour Claude : lancer le serveur de dev en arrière-plan avec `npx astro dev --background` (puis `astro dev status`, `astro dev logs`, `astro dev stop`).

## Avant de dire « fini »

1. `npm run build` passe.
2. Lancer le site et regarder la page changée, en 390 px de large puis sur ordinateur, dans les trois langues. Appuyer sur Tab si un lien ou un bouton a changé. Pour le formulaire ou le choix de la langue : `npm run preview`.
3. Dire ce qui n'a pas été essayé. Safari sur iPhone, surtout : il coupe ce qui dépasse du dessin de la ligne, sans que Chromium le montre.

## Avant chaque merge

**Un push sur `main` republie le vrai site**, vu par des recruteurs. Donc : une pull request, `/security-review` sur la branch si du code a changé, corriger ce qu'il trouve, puis attendre l'accord d'Eric.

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
    StationPicto.astro    pictogramme animé de chaque station du parcours et de chaque terminus de compétences
    ProjectCard.astro     carte d'un projet livré (correspondance sur la ligne)
    ContactForm.astro     formulaire de contact (envoyé à worker/contact.ts, aucune clé)
    SimplePage.astro      page courte : « message envoyé », 404
    LegalPage.astro       mentions légales et données personnelles (textes dans content.ts)
  pages/
    index.astro           version française (/)
    en/index.astro        version anglaise (/en/)
    es/index.astro        version espagnole (/es/)
    merci.astro, en/thanks.astro, es/gracias.astro   après l'envoi du formulaire sans JavaScript
    mentions-legales.astro, en/legal.astro, es/aviso-legal.astro   mentions légales et données personnelles
    404.astro             page introuvable
  integrations/csp.mjs    écrit les en-têtes de sécurité et de cache (dist/_headers) à chaque build
  assets/                 logo, portrait, fond tressé, captures des projets (optimisés par Astro)
public/                   fichiers servis tels quels : favicon, icône iPhone, image de partage, polices, robots.txt
worker/                   le petit programme Cloudflare placé devant le site
  index.ts                aiguille les requêtes et renvoie jklstudio.cloud vers cv.jklstudio.cloud
  contact.ts              reçoit le formulaire et l'envoie à Eric par e-mail
  langue.ts               ouvre « / » dans la langue du navigateur (ou celle choisie par le visiteur)
wrangler.jsonc            configuration de l'hébergement Cloudflare
DEPLOIEMENT.md            la mise en ligne pas à pas
DECISIONS.md              journal des décisions et liste des idées « plus tard »
```

Règle pratique : un texte à modifier se change dans `src/data/content.ts` ou `src/i18n/ui.ts`, jamais en dur dans un composant, et **toujours dans les trois langues**.

## Règles de travail

- **Claude écrit le code lui-même** et explique brièvement en français, à chaque étape, ce qu'il fait et pourquoi. Eric est développeur web junior et veut apprendre : ne pas lui faire taper le code ligne par ligne.
- **Quand un besoin est flou**, poser la question avec un outil de question à choix (AskUserQuestion ou carte de décision) plutôt que deviner.
- **Aucune donnée personnelle dans le site ni dans le dépôt** : pas d'adresse postale, de numéro de téléphone ni d'adresse e-mail. Les CV sources servent au contenu, ils ne sont jamais copiés dans le dépôt.
- **Aucun secret dans le code envoyé au navigateur** : le formulaire passe par le Worker Cloudflare, sans clé d'API. L'adresse qui reçoit les messages est le secret `CONTACT_TO`, dans Cloudflare (et dans `.dev.vars`, ignoré par git, pour les essais en local).
- **Garder Eric concentré** : une tâche par session. Une nouvelle idée en cours de route n'est jamais jetée : la noter dans la liste « plus tard » de DECISIONS.md, proposer d'en faire un sujet à part, puis revenir à la tâche en cours.
- **Noter chaque décision** importante (et chaque idée écartée) dans DECISIONS.md.
- **Ne rien inventer** : pas de témoignages, logos clients, chiffres ou années d'expérience qui ne figurent pas dans PRODUCT.md.
- Compétences présentées en liste par catégories, **jamais en barres de pourcentage**.
- Le style suit DESIGN.md ; le skill `impeccable` sert pour le travail de design.
- Messages de commit en français, courts et descriptifs.
