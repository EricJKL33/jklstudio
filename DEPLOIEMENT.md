# Mettre le site en ligne sur jklstudio.cloud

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

## 3. Brancher le domaine jklstudio.cloud chez Hostinger (10 min, puis attente)

Le domaine reste chez Hostinger : on ne change **pas** les serveurs de noms (nameservers). On modifie seulement deux enregistrements de la zone DNS, pour que le site pointe vers Netlify. Les enregistrements d'e-mail (`MX`, `TXT`) restent tels quels, ce qui garde la redirection `cv@` de la section 4 fonctionnelle.

### Côté Netlify

1. Dans le projet : **Domain management > Add a domain**, saisir `jklstudio.cloud`, valider.
2. Netlify propose aussi `www.jklstudio.cloud` : accepter. Il affiche alors « Awaiting External DNS » et les valeurs à mettre chez Hostinger. Garde cet onglet ouvert.

### Côté Hostinger (hPanel)

1. Se connecter sur https://hpanel.hostinger.com.
2. Ouvrir la zone DNS :
   - si tu n'as que le domaine : **Domaines** > `jklstudio.cloud` > **DNS / Serveurs de noms** ;
   - si tu as aussi un hébergement Hostinger : **Sites web** > ton site > **Avancé** > **Éditeur de zone DNS**.

   Si Hostinger dit que la zone n'est pas modifiable, c'est que le domaine n'utilise pas ses serveurs de noms : dis-le-moi avant d'aller plus loin.
3. Si un **CDN Hostinger** est activé sur le site, le désactiver d'abord (Hostinger le demande avant de modifier l'enregistrement `A` de `@`).
4. Dans la liste des enregistrements, **supprimer** (icône corbeille) :
   - les enregistrements `A` dont le nom est `@` ;
   - les enregistrements `AAAA` dont le nom est `@` ou `www` ;
   - l'enregistrement `CNAME` (ou `A`) dont le nom est `www`.

   **Ne touche pas** aux `MX`, `TXT`, `CAA` ni aux autres noms : ils servent à l'e-mail et à la sécurité.
5. **Ajouter** un enregistrement :
   - Type `A`, Nom `@`, Pointe vers `75.2.60.5`, TTL laissé par défaut (14400). Cliquer **Ajouter un enregistrement**.
6. **Ajouter** un deuxième enregistrement :
   - Type `CNAME`, Nom `www`, Cible `jklstudio.netlify.app` (ou l'adresse provisoire de l'étape 1), TTL par défaut. Cliquer **Ajouter un enregistrement**.

### Ensuite

1. Attendre la propagation : souvent moins d'une heure, parfois jusqu'à 24 heures. Dans Netlify, le domaine passe de « Awaiting External DNS » à vérifié.
2. Le **HTTPS** (le cadenas) se met en place tout seul avec un certificat gratuit Let's Encrypt. S'il tarde : **Domain management > HTTPS > Verify DNS configuration**, puis **Provision certificate**.
3. Vérifier : https://jklstudio.cloud affiche le site, et https://www.jklstudio.cloud redirige vers https://jklstudio.cloud (règle déjà prévue dans `netlify.toml`).

Les valeurs `75.2.60.5` et `jklstudio.netlify.app` viennent de la documentation Netlify (« Configure external DNS ») : si l'interface Netlify affiche d'autres valeurs pour ton projet, ce sont elles qui comptent.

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
- Tester l'aperçu de partage : coller `https://jklstudio.cloud` dans le Post Inspector de LinkedIn (https://www.linkedin.com/post-inspector/). L'image `og-image.jpg` doit apparaître.
- Facultatif : déclarer le site dans Google Search Console (https://search.google.com/search-console) et y envoyer le plan du site `https://jklstudio.cloud/sitemap-index.xml`.

## Limites de l'offre gratuite Netlify (à connaître)

- 300 crédits par mois. La bande passante coûte environ 20 crédits par Go, soit à peu près 15 Go par mois : largement assez pour un portfolio (une visite pèse environ 1 Mo).
- Les envois du formulaire sont gratuits et illimités sur les offres à crédits (changement d'avril 2026).
- Si les crédits sont épuisés, le site est mis en pause jusqu'au mois suivant : rien n'est facturé sans ton accord.
