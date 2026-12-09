# Mettre le site en ligne sur cv.jklstudio.cloud

Le site est hébergé gratuitement chez **Netlify**. Le code est déjà prêt : `netlify.toml` dit à Netlify comment construire le site, et le formulaire de contact fonctionne grâce à **Netlify Forms**, sans aucune clé à cacher.

À chaque `git push` sur la branche `main`, Netlify reconstruit et republie le site tout seul.

Temps estimé : 30 à 40 minutes, plus l'attente de la propagation du domaine (de quelques minutes à 24 heures).

## 1. Créer le compte et importer le dépôt (10 min)

1. Aller sur https://app.netlify.com/signup et choisir **Sign up with GitHub** (connexion avec ton compte EricJKL33). Prendre l'offre gratuite (Free).
2. Cliquer **Add new project** puis **Import an existing project**, choisir **GitHub**, autoriser Netlify, puis choisir le dépôt **jklstudio**.
3. Netlify lit `netlify.toml` : la commande `npm run build` et le dossier `dist` sont déjà remplis. Cliquer **Deploy**.
4. Au bout d'une minute environ, le site est en ligne sur une adresse provisoire du type `nom-au-hasard.netlify.app`. Tu peux renommer cette adresse dans **Project configuration > Change project name** (par exemple `jklstudio`, ce qui donne `jklstudio.netlify.app`).

## 2. Activer le formulaire de contact (5 min)

1. Dans le projet, menu **Forms**, cliquer **Enable form detection**.
2. Relancer une publication : menu **Deploys**, **Trigger deploy > Deploy project**. Netlify repère alors le formulaire « contact ».
3. Recevoir les messages par e-mail : **Project configuration > Notifications > Emails and webhooks > Form submission notifications > Add notification > Email notification**, choisir le formulaire « contact » et ton adresse e-mail. Ton adresse reste chez Netlify : elle n'apparaît jamais sur le site.
4. Tester : remplir le formulaire sur le site en ligne. Le message doit apparaître dans **Forms > contact**, puis arriver dans ta boîte mail.

Les messages de robots détectés par le piège anti-spam (champ invisible) et par le filtre de Netlify sont rangés à part, dans **Spam submissions**.

## 3. Brancher cv.jklstudio.cloud chez Hostinger (10 min, puis attente)

Le portfolio vit sur le **sous-domaine** `cv.jklstudio.cloud`. La racine `jklstudio.cloud` est gardée pour le futur espace créatif : en attendant, elle renvoie vers le portfolio (règle dans `netlify.toml`, en redirection temporaire 302 pour pouvoir la reprendre plus tard).

Le domaine reste chez Hostinger : on ne change **pas** les serveurs de noms (nameservers). Les enregistrements d'e-mail (`MX`, `TXT`) restent tels quels.

### Côté Netlify

1. Dans le projet : **Domain management > Add a domain**, saisir `cv.jklstudio.cloud`, valider. Il devient le domaine principal.
2. Toujours dans **Domain management**, **Add domain alias** : `jklstudio.cloud`, puis une deuxième fois `www.jklstudio.cloud`. Ces deux adresses servent seulement à rediriger vers le portfolio.
3. Netlify affiche « Awaiting External DNS » à côté de chaque adresse : c'est normal tant que Hostinger n'est pas réglé.

### Côté Hostinger (hPanel)

1. Se connecter sur https://hpanel.hostinger.com.
2. Ouvrir la zone DNS :
   - si tu n'as que le domaine : **Domaines** > `jklstudio.cloud` > **DNS / Serveurs de noms** ;
   - si tu as aussi un hébergement Hostinger : **Sites web** > ton site > **Avancé** > **Éditeur de zone DNS**.

   Si Hostinger dit que la zone n'est pas modifiable, c'est que le domaine n'utilise pas ses serveurs de noms : dis-le-moi avant d'aller plus loin.
3. Si un **CDN Hostinger** est activé, le désactiver d'abord.
4. **Supprimer** (icône corbeille) les enregistrements `A` et `AAAA` dont le nom est `@`, et celui (`CNAME`, `A` ou `AAAA`) dont le nom est `www`. **Ne touche pas** aux `MX`, `TXT`, `CAA` : ils servent à l'e-mail et à la sécurité.
5. **Ajouter** trois enregistrements, TTL laissé par défaut :

   | Type | Nom | Pointe vers |
   |---|---|---|
   | `CNAME` | `cv` | `jklstudio.netlify.app` |
   | `A` | `@` | `75.2.60.5` |
   | `CNAME` | `www` | `jklstudio.netlify.app` |

   Le premier fait marcher le portfolio. Les deux autres servent à la redirection de la racine vers le portfolio.

### Ensuite

1. Attendre la propagation : souvent moins d'une heure, parfois jusqu'à 24 heures. Dans Netlify, les adresses passent de « Awaiting External DNS » à vérifiées.
2. Le **HTTPS** se met en place tout seul (certificat gratuit Let's Encrypt). S'il tarde : **Domain management > HTTPS > Verify DNS configuration**, puis **Provision certificate**.
3. Vérifier : https://cv.jklstudio.cloud affiche le site ; https://jklstudio.cloud et https://www.jklstudio.cloud y renvoient.

Les valeurs `75.2.60.5` et `jklstudio.netlify.app` viennent de la documentation Netlify (« Configure external DNS ») : si l'interface Netlify affiche d'autres valeurs pour ton projet, ce sont elles qui comptent.

**Le jour où l'espace créatif existe** : supprimer les deux règles de redirection de `netlify.toml`, retirer les alias `jklstudio.cloud` et `www` de ce projet Netlify, et les ajouter au nouveau site.

## 4. L'adresse cv@jklstudio.cloud (facultatif)

Idée : une adresse à ton nom de domaine, à mettre sur le CV, qui renvoie les messages vers ta boîte habituelle. Elle se crée chez Hostinger, pas chez Netlify.

1. Dans hPanel : **E-mails** (menu de gauche), choisir `jklstudio.cloud`.
2. **Vérifier d'abord ce que propose ton offre.** Chez Hostinger, les redirections (« Forwarders ») font partie d'une offre e-mail. Si hPanel propose seulement d'acheter une offre, arrête-toi là et dis-le-moi : on choisira ensemble (offre Hostinger payante, ou service de redirection gratuit séparé). Rien à payer sans décision.
3. Si la redirection est disponible : **Redirections** (ou **Forwarders**) > **Créer une redirection**. Adresse : `cv@jklstudio.cloud`. Destination : ta boîte mail personnelle.
4. Hostinger envoie un e-mail de confirmation à la boîte de destination : cliquer le lien pour activer la redirection.
5. Tester en écrivant à `cv@jklstudio.cloud` depuis une autre adresse. Regarder aussi dans les indésirables.

L'adresse `cv@jklstudio.cloud` n'est **pas** affichée sur le site (le formulaire suffit) : elle sert pour le CV PDF et LinkedIn.

## 5. Après la mise en ligne

- Tester le site sur téléphone, dans les trois langues.
- Tester l'aperçu de partage : coller `https://cv.jklstudio.cloud` dans le Post Inspector de LinkedIn (https://www.linkedin.com/post-inspector/). L'image `og-image.jpg` doit apparaître.
- Facultatif : déclarer le site dans Google Search Console (https://search.google.com/search-console) et y envoyer le plan du site `https://cv.jklstudio.cloud/sitemap-index.xml`.

## Limites de l'offre gratuite Netlify (à connaître)

- 300 crédits par mois. La bande passante coûte environ 20 crédits par Go, soit à peu près 15 Go par mois : largement assez pour un portfolio (une visite pèse environ 1 Mo).
- Les envois du formulaire sont gratuits et illimités sur les offres à crédits (changement d'avril 2026).
- Si les crédits sont épuisés, le site est mis en pause jusqu'au mois suivant : rien n'est facturé sans ton accord.
