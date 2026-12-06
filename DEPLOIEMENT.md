# Mettre le site en ligne sur jklstudio.cloud

Le site est hébergé gratuitement chez **Netlify**. Le code est déjà prêt : `netlify.toml` dit à Netlify comment construire le site, et le formulaire de contact fonctionne grâce à **Netlify Forms**, sans aucune clé à cacher.

À chaque `git push` sur la branche `main`, Netlify reconstruit et republie le site tout seul.

Temps estimé : 20 à 30 minutes, plus l'attente de la propagation du domaine (de quelques minutes à 24 heures).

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

## 3. Brancher le domaine jklstudio.cloud (10 min, puis attente)

1. Dans Netlify : **Domain management > Add a domain**, saisir `jklstudio.cloud`, valider. Netlify propose aussi `www.jklstudio.cloud` : accepter.
2. Chez le bureau d'enregistrement où tu as acheté le domaine (Hostinger, OVH, Gandi…), ouvrir la **zone DNS** du domaine et :
   - **supprimer** les anciens enregistrements `A` et `AAAA` qui ont pour nom `@` (ou vide) et `www` ;
   - **ajouter** un enregistrement `A`, nom `@`, valeur `75.2.60.5` ;
   - **ajouter** un enregistrement `CNAME`, nom `www`, valeur `jklstudio.netlify.app` (ou l'adresse provisoire de l'étape 1).
3. Attendre la propagation (souvent moins d'une heure, parfois jusqu'à 24 heures). Netlify affiche ensuite le domaine comme vérifié.
4. Le **HTTPS** (le cadenas) se met en place tout seul avec un certificat gratuit Let's Encrypt. Si besoin : **Domain management > HTTPS > Verify DNS configuration**, puis **Provision certificate**.

Les valeurs ci-dessus viennent de la documentation Netlify (« Configure external DNS ») : vérifie-les dans l'interface Netlify, qui affiche les valeurs exactes à utiliser pour ton projet.

`netlify.toml` redirige déjà `www.jklstudio.cloud` vers `jklstudio.cloud`, l'adresse principale.

## 4. Après la mise en ligne

- Tester le site sur téléphone, dans les trois langues.
- Tester l'aperçu de partage : coller `https://jklstudio.cloud` dans le Post Inspector de LinkedIn (https://www.linkedin.com/post-inspector/). L'image `og-image.jpg` doit apparaître.
- Facultatif : déclarer le site dans Google Search Console (https://search.google.com/search-console) et y envoyer le plan du site `https://jklstudio.cloud/sitemap-index.xml`.

## Limites de l'offre gratuite Netlify (à connaître)

- 300 crédits par mois. La bande passante coûte environ 20 crédits par Go, soit à peu près 15 Go par mois : largement assez pour un portfolio (une visite pèse environ 1 Mo).
- Les envois du formulaire sont gratuits et illimités sur les offres à crédits (changement d'avril 2026).
- Si les crédits sont épuisés, le site est mis en pause jusqu'au mois suivant : rien n'est facturé sans ton accord.
