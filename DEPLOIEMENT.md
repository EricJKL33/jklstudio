# Mettre le site en ligne sur cv.jklstudio.cloud

Le site est hébergé gratuitement chez **Cloudflare Workers**. `wrangler.jsonc` dit à Cloudflare comment le servir, et le dossier `worker/` contient le formulaire, la langue automatique et la redirection de la racine.

À chaque `git push` sur la branch `main`, Cloudflare reconstruit et republie le site tout seul.

## 1. Relier le dépôt

Dans Cloudflare : **Workers & Pages > Create > Import a repository**, choisir **jklstudio**.

| Réglage | Valeur |
|---|---|
| Nom du projet | `jklstudio` (le même que dans `wrangler.jsonc`) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Branch de production | `main` |

## 2. Le domaine

Le domaine est acheté chez Hostinger, mais ses **serveurs de noms** sont ceux de Cloudflare : la zone DNS se règle donc dans Cloudflare.

1. Cloudflare : **Add a domain** > `jklstudio.cloud`, offre Free. Vérifier que tous les enregistrements DNS existants sont repris.
2. Hostinger : **Domaines** > `jklstudio.cloud` > **DNS / Serveurs de noms**, mettre les deux serveurs indiqués par Cloudflare.
3. Une fois le domaine actif, ajouter `cv.jklstudio.cloud`, `jklstudio.cloud` et `www.jklstudio.cloud` au Worker : **Settings > Domains & Routes > Add > Custom domain**. Il faut d'abord supprimer l'ancien enregistrement DNS du même nom.

Le jour où l'espace créatif existe : retirer `jklstudio.cloud` et `www` de ce Worker et de `domainesRediriges` (`worker/index.ts`), puis les donner au nouveau site.

## 3. Le formulaire de contact

1. **Email Service > Email Sending** : ajouter le domaine `jklstudio.cloud`. Cloudflare crée les enregistrements DNS.
2. **Destination addresses** : ajouter l'adresse qui reçoit les messages, puis cliquer le lien de confirmation reçu par e-mail.
3. Worker **jklstudio > Settings > Variables and Secrets** : ajouter le secret `CONTACT_TO` avec cette même adresse. Elle ne doit jamais être écrite dans le dépôt, qui est public.
4. Envoyer un message depuis le site et vérifier qu'il arrive (regarder aussi les indésirables).

En cas de problème, la raison est dans **jklstudio > Logs**.

## 4. L'adresse cv@jklstudio.cloud (facultatif)

Idée : une adresse à ton nom de domaine, à mettre sur le CV, qui renvoie les messages vers ta boîte habituelle. Elle peut se créer gratuitement dans Cloudflare (**Email Routing**), sans offre Hostinger.


1. Cloudflare : **Email Service > Email Routing**, activer le domaine.
2. Créer l'adresse `cv@jklstudio.cloud`, avec pour destination l'adresse déjà vérifiée.
3. Tester en écrivant à `cv@jklstudio.cloud` depuis une autre boîte.

L'adresse n'est **pas** affichée sur le site (le formulaire suffit) : elle sert pour le CV PDF et LinkedIn.

## 5. Après la mise en ligne

- Tester le site sur téléphone, dans les trois langues.
- Tester l'aperçu de partage : coller `https://cv.jklstudio.cloud` dans le Post Inspector de LinkedIn (https://www.linkedin.com/post-inspector/). L'image `og-image.jpg` doit apparaître.
- Facultatif : déclarer le site dans Google Search Console (https://search.google.com/search-console) et y envoyer le plan du site `https://cv.jklstudio.cloud/sitemap-index.xml`.

## Limites de l'offre gratuite Cloudflare (à connaître)

- 100 000 requêtes par jour passent par le Worker. Les images et les scripts comptent aussi (environ 20 par visite), pas les polices : c'est très large pour un portfolio.
- Les e-mails sont gratuits vers les adresses vérifiées du compte, et seulement vers elles.
