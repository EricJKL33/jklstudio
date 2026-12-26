# Journal des décisions

Les choix faits sur le projet, avec leur raison, et les idées mises de côté pour plus tard. La plus récente en haut.

## 26 décembre 2026 (consignes et sécurité)

Demande d'Eric : la même organisation que ses autres sites, un fichier `.md` par sujet.

- **`SECURITY.md`** ajouté : règles, protections, quoi faire en cas de problème. Sans aucun détail de compte, car le repo est public.
- **`CLAUDE.md`** complété : regarder le site avant de dire « fini », `/security-review` avant un merge de code. Les « Étapes prévues », dépassées, sont retirées.
- **`.claude/settings.json`** : Claude Code ne peut ni lire les clés, ni écraser l'historique, ni publier sans passer par GitHub. Il demande l'accord avant chaque `git push`.
- **`PRODUCT.md` et `DESIGN.md`** existaient déjà : inchangés.

## 24 décembre 2026 (audit : référencement, textes, vitesse, sécurité, données personnelles)

Demande d'Eric : auditer les aspects essentiels des trois sites et passer à l'action.

### Décisions

- **Page « Mentions légales et données personnelles »** dans les trois langues, liée dans le pied de page et sous le formulaire. Il n'y en avait pas. Elle dit qui publie, qui héberge, ce que deviennent les messages, le cookie `langue` et les droits du visiteur. Aucune coordonnée d'Eric : la loi (LCEN, article 1-1) permet à un particulier de nommer seulement l'hébergeur. Si le site devient professionnel (clients, factures), il faudra la compléter. Hors de Google (`noindex`).
- **Le métier dans le titre Google** : « technicien de maintenance et factotum technique ». Un recruteur cherche le métier, pas « factotum ». Sur la page, le panneau garde « Factotum technique », choix d'Eric. Descriptions raccourcies, avec « près de Bordeaux ».
- **Données structurées complétées** (`ProfilePage`) : poste actuel, employeur, compétences des stations, vrai portrait. Tout vient des textes du site, rien n'est écrit à la main.
- **Le rôle n'est plus lu en double** par Google et les IA : le volet qui défile est écrit par le CSS.

### Vérifié, rien à changer

- Google et les robots des IA (ChatGPT, Claude, Perplexity) reçoivent la page entière, sans JavaScript.
- Vitesse : 94 à 100 sur 100 au test Lighthouse, format téléphone, 113 Ko en tout.
- En-têtes de sécurité, formulaire, historique git : aucun secret ni donnée personnelle.

### Écarté

- **`llms.txt`** : selon une étude d'Ahrefs (mai 2026), 97 % de ces fichiers ne sont jamais lus. Le site est déjà lisible tel quel.
- **Corriger les alertes `npm audit`** : elles touchent seulement les outils de construction, et la correction proposée ferait reculer Astro.

## 24 décembre 2026 (ondes du terminus coupées sur iPhone)

Signalé par Eric, capture d'iPhone à l'appui : à l'arrivée en bas de page, les cercles de couleur s'arrêtaient net au bord du bleu.

### Décisions

- **Le dessin de la ligne descend maintenant 110 px plus bas que la ligne**, pour contenir les ondes en entier. Avant, elles dépassaient du dessin : les ordinateurs l'acceptent, l'iPhone d'Eric coupait à cet endroit.
- **Plus rien ne dépasse du dessin** : une coupure se verrait donc aussi sur ordinateur, et pas seulement sur iPhone.
- **À gauche, sur téléphone, les ondes sortent toujours de l'écran** : la station est à 40 px du bord. C'est voulu.

## 24 décembre 2026 (audit du design system)

Demande d'Eric : contrôler les règles de design du site, puis corriger et ranger.

### Décisions

- **Au clavier, on voit toujours où l'on est.** Le contour était coupé sur FR / EN / ES, et se confondait avec le fond sur « Écouter mes compositions » et sur les liens de la page introuvable. Les outils automatiques ne le signalent pas : il faut appuyer sur Tab et regarder.
- **Deux bleus pâles au lieu de trois** pour le texte posé sur le bleu, avec un nom chacun : `--on-line` et `--on-line-soft`. Les deux plus clairs étaient presque identiques.
- **DESIGN.md remis d'accord avec le site** : graisses, arrondis, étiquettes, captures, langues. Le site en ligne fait foi, le guide avait pris du retard.
- **« L'été » et « L'hiver » restent en majuscules** : la seule exception à la règle, maintenant écrite.

## 24 décembre 2026 (nouveau logo JKL)

Demande d'Eric : revoir le logo du portfolio, comme celui de Karen.

### Décisions

- **Nouveau logo : J, K et L sur deux grands traits** (choix d'Eric sur carte, le 23 décembre : piste « Le mât », version « Le J détaché »). Le crochet du J et le pied du L font une coque, les bras du K deux voiles. Il remplace l'ancien logo encadré partout : en-tête, onglet, icône iPhone, image de partage.
- **C'est un monogramme, pas un dessin de bateau** : à l'audit, aucune des cinq lectures (faites par l'IA, pas par des personnes) n'a vu le voilier sans explication. Il reste un clin d'œil, ni expliqué ni animé sur le site.
- **Une retouche après l'audit** : plus d'air entre les deux grands traits, qui se touchaient presque en petit, et un pied du L plus dégagé, parce que le L se lisait en dernier.
- **L'onglet a son propre dessin**, calé sur les pixels : à 16 px, le dessin normal devenait un bloc gris.
- **Couleur encre**, pas bleu : le bleu est réservé à la ligne et au menu.
- **Le logo reste petit à côté du nom** : « JKL » ne correspond pas aux initiales d'Eric Gicquel, le nom doit donc dominer. Même règle pour le CV PDF et LinkedIn.

### Écartés

- **Le clavier** (trois touches de piano) et **La tuile** (l'ancien logo simplifié), les deux autres pistes ; **La grand-voile** et **La voile pleine**, les deux autres versions du mât.
- **Les bras du K détachés du grand trait**, pour mieux lire le L : quatre lectures sur cinq y voient un « < » qui flotte à la place du K.

### Idées mises de côté (liste « plus tard »)

- **Recherche de marque** sur « JKL » et « JKL Studio » (INPI, TMview) : pas faite. À faire avant d'en faire la marque de l'espace créatif.
- **« JKL Studio » écrit une fois en pied de page**, dans les trois langues, pour expliquer les initiales.

## 23 décembre 2026, soir (mission ERS Group)

### Décisions

- **Nouvelle station ERS Group**, de mai 2025 à août 2026, entre Energia et Ademtech : elle comble l'année vide qu'un recruteur aurait relevée. Eric a donné les dates, le métier (technicien de maintenance itinérant, puis sur site au centre commercial Mérignac Soleil) et le cadre (intérim, plus d'un an). Rien d'autre n'est écrit, faute d'information : ni tâches, ni équipements, ni « Ce que j'en garde ».
- **Couleur Technique brique**, comme Energia et Ademtech (même métier). Dessin : une camionnette, pour l'itinérance.

## 23 décembre 2026, soir (audit UI/UX)

Demande d'Eric : corriger tout ce que l'audit UI/UX a trouvé sur le site.

### Décisions

- **La réponse du formulaire se voit toujours** : après l'envoi, la page défile juste assez pour la montrer. Sur téléphone, elle tombait souvent sous le bord de l'écran, et le formulaire vidé pouvait faire croire que le message était perdu.
- **Étiquettes et dates à 15 px** au lieu de 13 et 14. Sur ordinateur, les dates du haut de page restent à 14 px : neuf arrêts partagent la même rangée, et 15 px coupait des dates en deux.
- **Plan de la ligne** : interligne resserré. Il tient maintenant dans une fenêtre de 704 px de haut, il dépassait de 13 px.
- **Titres de section plus petits sous 352 px de large** : « Compétences » et « Competencias » sortaient de l'écran.
- **Très petits téléphones, même limite** : dans la ligne du haut, la date passe sous le nom de l'arrêt. À côté, elle était coupée en deux.

## 23 décembre 2026, après-midi (revue technique du portfolio)

### Décisions

- **Revue complète** : vitesse, accessibilité, référencement, affichage téléphone, code. Lighthouse sur le site en ligne : 96 à 100 partout ; axe (WCAG 2.2 AA) : aucune erreur dans les trois langues. Seuls les défauts ci-dessous ont été corrigés.
- **Impression et PDF : 4 pages au lieu de 8.** Un recruteur imprime ou enregistre souvent un CV. Les compétences sortaient pâles, en une longue colonne : elles tiennent maintenant sur une ligne de texte par famille.
- **Texte très agrandi dans le navigateur** (taille de base doublée) : la page dépassait de l'écran d'un téléphone. Un bloc `@media (max-width: 18rem)` l'en empêche. Il ne touche jamais un réglage normal, car les `rem` suivent la taille de texte choisie par le visiteur.
- **`http://` renvoie vers `https://`**, fait par le Worker, seulement sur cv.jklstudio.cloud (sinon les essais en local ne marcheraient plus).
- **Plan du site** : codes de langue `fr`, `en`, `es`, les mêmes que dans les pages (c'était `fr-FR`, `en-US`, `es-ES`).
- **Astro 7.5.3 et sitemap 3.7.8.** Les avertissements restants de `npm audit` concernent des outils de fabrication, jamais envoyés au visiteur ; le correctif proposé ferait reculer Astro, donc écarté.

## 23 décembre 2026 (les petites rames des compétences)

Demande d'Eric : « animer un peu plus cette partie » (les compétences), en design et en animation, avec carte blanche.

### Décisions

- **Une petite rame par ligne de compétences** : quand la grande rame arrive à une plaque, une petite rame en sort, trace la voie à sa couleur, fait apparaître chaque compétence et disparaît au bout. Une ligne sur deux rangées a deux rames. Pourquoi : l'idée vient du plan de métro, pas d'un effet ajouté.
- **Un dessin au terminus de chaque ligne** (caisse à outils, puce, bulles, navigateur, serveurs, page, branche Git, tableau), dans le style de ceux du parcours. Il occupe le vide à droite. Sur téléphone, il est à côté de la plaque ; il disparaît sous 345 px de large, faute de place.
- **Un seul passage** (demande d'Eric après l'aperçu) : une fois la ligne tracée, tout reste fixe, même si l'on remonte puis redescend.
- **Mouvement réduit, sans JavaScript, impression** : la voie fixe d'avant, sans rame.
- **Écartés** : la rame qui revient à la station survolée ou touchée (essayée dans l'aperçu, Eric préfère que tout reste fixe), des noms qui apparaissent lettre par lettre (on ne fait pas bouger un texte qu'on lit), et une bibliothèque d'animation (le navigateur suffit).

## 23 décembre 2026 (parler aux employeurs, fond qui bouge)

Demande d'Eric : passer au concile ce qui plairait davantage à un employeur, et donner un rendu plus dynamique (« peut-être un background qui bouge un petit peu »).

### Décisions

- **L'accroche dit le métier, les savoir-faire cherchés et les langues** : équipements de laboratoire, métrologie, qualification, électrotechnique, web, trois langues. Le son et la voile restent dans le parcours. Même texte dans la description lue par Google.
- **La présentation commence par aujourd'hui**, puis remonte aux métiers proches. Avant, elle alignait sept métiers en une phrase.
- **Energia apparaît sur la ligne du haut** : c'est l'autre poste de maintenance, et il manquait.
- **Cinq métiers sur le panneau à volets** au lieu de huit : le rôle s'affiche après 2,6 s au lieu de 3,7 s.
- **Ademtech : des missions concrètes** (étalonnages, devis, procédures) au lieu de « créé de zéro », « page blanche » et « prête pour l'audit », qui parlaient de l'entreprise plus que du travail. La décision du 13 décembre tient : le détail qualité reste pour l'entretien.
- **Les langues passent en troisième** dans les compétences ; « Rédaction de procédures » est ajoutée.
- **Espagnol** : « título profesional francés (bac pro) » au lieu de « bachillerato profesional », qui désigne le lycée général en Espagne ; « técnica de campo », « gestión de proveedores ».
- **Le motif tressé bouge** : il se pose pendant le trajet d'ouverture (4 s), puis il défile un peu moins vite que la page. En CSS seul, `scale` et `translate`. Rien en mouvement réduit. À retirer si le texte tremble sur un vrai iPhone ou un Mac (voir le 12 décembre).
- **Tablette** : le menu passe sur deux rangées jusqu'à 66rem (il touchait les langues), et les noms de la ligne du haut sont plus petits.

### Écartés par le concile

- **Parcours du plus récent au plus ancien** : la rame remonterait le temps et « Prochain arrêt » annoncerait d'anciens métiers. Le lien « Voir mon poste actuel » fait déjà ce travail.
- **Un bloc « Trois directions »** : un employeur cherche un métier, pas trois.
- **Mettre l'IA en premier** : à revoir quand un deuxième projet construit avec l'IA sera en ligne.

## 23 décembre 2026 (contenu revu par le concile, pictogrammes et afficheur)

Demande d'Eric : passer le contenu au concile (cinq avis indépendants, relus à l'aveugle, puis un verdict), et rendre le site plus vivant.

### Décisions

- **Ecoccinelle est retiré** (demande d'Eric) : la boutique n'existe plus, et son adresse ouvre maintenant un blog sans rapport.
- **« Je repars » devient « je construis »** (« I move on » devient « I build »). C'était la phrase surlignée en jaune, et elle annonçait un départ à un recruteur. L'espagnol (« sigo adelante ») n'avait pas ce défaut.
- **L'accroche commence par le métier actuel**, plus par « J'ai changé souvent de métier ». Même changement dans la description lue par Google, qui oubliait la maintenance.
- **Un lien « Voir mon poste actuel »** à côté de « Me contacter » : le parcours commence en 2010, le poste actuel était dix écrans plus bas sur téléphone.
- **Ademtech : « Ce que j'y construis »** au lieu de « Ce que j'en garde », qui se lisait comme un poste déjà quitté.
- **Amérique latine** : les quatre pays des drapeaux sont écrits à côté.
- **En espagnol**, BPJEPS, RNCP et GTC sont expliqués en quelques mots.
- **La légende des compétences est retirée** (demande d'Eric) : les ronds en pointillés suffisent, un recruteur posera la question. Les lecteurs d'écran entendent toujours « (abordé) ».
- **Un pictogramme animé par station** : il se colore à l'arrivée de la rame, puis fait un geste bref. Pourquoi : un recruteur regarde les images avant de lire.
- **Un afficheur de station sur téléphone et tablette**, comme dans une rame (idée notée le 14 décembre). Pourquoi : le plan de la ligne n'y a pas la place, et le menu ne dit pas à quelle station on est.

### Écartés par le concile

- **Un wagon de plus à chaque métier** : la rame deviendrait trop longue, et cela mettrait en scène les changements de métier.
- **Miniatures des sites dans le haut de page** : l'écran du téléphone est plein, et le site classerait Eric développeur web.
- **Vidéos des sites au survol** : pas de survol sur téléphone, fichiers lourds.
- **Fondu au changement de langue** : la page se recharge et le trajet d'ouverture se rejoue.

### Idées mises de côté (liste « plus tard »)

- **Toucher une compétence pour voir où elle a servi** : l'idée la plus parlante, mais seulement 17 compétences sur 38 correspondent à une station. Eric doit d'abord donner les liens.
- **Un extrait de sa musique à écouter dans la page**, au clic, au lieu d'envoyer vers SoundCloud.
- **Faire lire le site 30 secondes à deux ou trois recruteurs**, puis leur demander ce que fait Eric.

## 23 décembre 2026 (erreurs gardées en cache)

- **Une erreur 404 n'est plus jamais gardée par le navigateur.** Le jour du changement d'hébergeur, une page venait parfois de Cloudflare et sa feuille de style de Netlify, qui ne l'avait pas : page sans style, et erreur retenue un an. Les fichiers d'Astro passent donc par le Worker, qui retire ce cache aux 404.
- **Le dossier `_astro` devient `_site`** : les navigateurs touchés repartent sur des adresses neuves.

## 22 décembre 2026 (de Netlify à Cloudflare)

- **Le portfolio passe de Netlify à Cloudflare Workers** (demande d'Eric), dans le même compte que ses autres projets. Le site reste statique ; un petit programme (`worker/`) fait ce que Netlify faisait : formulaire, langue automatique, redirection de la racine.
- **Formulaire fait maison** : `/api/contact` vérifie le message et l'envoie avec Cloudflare Email Service. C'est gratuit tant que le destinataire est une adresse vérifiée du compte. « Répondre » écrit directement au visiteur. Contre les robots : champ piège, envois refusés depuis un autre site, 5 messages par minute au plus.
- **L'adresse d'Eric n'est pas dans le code** (dépôt public) : c'est le secret `CONTACT_TO`, dans Cloudflare.
- **Les messages ne sont pas stockés** : si l'envoi échoue, le visiteur le voit et LinkedIn lui est proposé. Écarté : une base de données en plus, inutile à cette échelle.
- **Les serveurs de noms de jklstudio.cloud passent chez Cloudflare** ; le domaine reste acheté chez Hostinger. Pourquoi : Cloudflare l'exige pour envoyer les e-mails et pour la redirection de la racine. La décision inverse du 9 décembre protégeait des adresses e-mail, mais le domaine n'en a aucune.
- **Netlify reste en secours quelques jours, sans rien reconstruire** (`netlify.toml`, `ignore = "exit 0"`). Pourquoi : il garde sa dernière version qui marche, avec son ancien formulaire, pendant que le nouveau DNS se propage. Le site Netlify et ce fichier seront supprimés ensuite.
- **Écartés** : Cloudflare Pages avec un simple CNAME (pas d'envoi d'e-mail sans un service extérieur et sa clé) ; Resend ou Web3Forms (un compte de plus).

## 14 décembre 2026 (compétences nuancées)

- **Deux niveaux de compétences** (demande d'Eric : nuancer sans retirer). Station pleine = « Je sais faire » ; station en pointillés, comme une station en projet sur un plan = « Abordé : déjà manipulé, pas encore maîtrisé ». Une petite légende sous l'intro les explique (retirée le 23 décembre), et les lecteurs d'écran entendent « (abordé) ».
- **Abordés** : jQuery, PHP, Java, Grails, puis TypeScript (choix d'Eric). Le rendu en pointillés lui plaît. Ils passent en fin de rangée.
- **Écartés** : retirer ces compétences, ou alléger la liste (38 → 22), car Eric préfère être honnête plutôt que réduire ; les pourcentages, toujours exclus.

## 14 décembre 2026 (plan de la ligne, passe Impeccable)

Pistes de design proposées avec la méthode et le détecteur Impeccable (aucun motif « générique » repéré). Eric a retenu le plan de la ligne.

### Décisions

- **Plan de la ligne à droite du parcours, sur ordinateur** (choix d'Eric). Il reste à l'écran pendant la lecture : toutes les stations, la station lue sur une plaque bleue, le trait déjà parcouru en bleu, le reste en gris. Chaque station est un lien. Pourquoi : la moitié droite du parcours était vide, et le recruteur voit où il en est dans tout le parcours.
- **Seulement à partir de 72rem de large et 44rem de haut** (environ 1150 × 700 px). Sur tablette et téléphone, il n'y a pas la place (remarque d'Eric) : il est caché, rien ne change.
- Libellés courts repris de la ligne du haut ; un champ `short` pour les deux stations qui n'y figurent pas (stage DSIN, Energia), dans les trois langues.
- Sans JavaScript, le plan est tout bleu (comme la ligne de secours) ; en mouvement réduit, il suit quand même la lecture. Caché à l'impression.

### Idées mises de côté (liste « plus tard »)

- **Une bande « station en cours » sur téléphone**, sous le menu, comme l'écran d'une rame (« A2 · Agence Newp · 2024 – 2025 »).
- **« 3 sites en ligne » avec miniatures dans le haut de page**, au-dessus de l'arrêt Agence Newp : montrer du concret dès l'arrivée.
- **Stations sur deux colonnes** (« Ce que j'en garde » et tags à droite) : écarté pour l'instant, il prend la même place que le plan.
- **Fondu au changement de langue** (View Transitions) : la ligne reste, seul le texte change.
- **Un carillon d'arrivée au terminus**, composé par Eric, joué seulement si le visiteur l'active.
- **Survol d'une compétence = stations où elle a servi** : après le travail sur le contenu des compétences.

## 13 décembre 2026 (poste actuel chez Ademtech)

- Nouvelle station `ademtech` en fin de ligne : technicien de maintenance en biotech, depuis septembre 2026. Couleur Technique brique, comme Energia (même famille de métier).
- Texte volontairement court : le poste créé de zéro, la structuration et la traçabilité. Le détail (CVC, PSM, CAPA…) reste pour le CV et l'entretien.
- Métier ajouté au panneau qui défile et à la présentation ; compétences « Technique de terrain » : métrologie, qualification d'équipements, qualité et traçabilité.

## 12 décembre 2026 (drapeaux en filigrane)

- **La langue en cours montre son drapeau en vraies couleurs, avec ses lettres en bleu foncé**, sans encadré. Pour que les lettres restent lisibles : bande blanche élargie sur le drapeau français, centre éclairci en douceur sur le britannique. Écarté par Eric : les lettres sur une plaque bleue.
- **Les autres langues restent au bleu du site**, leur drapeau se devine à peine (idée d'Eric) et ressort un peu au survol. Écartés : le voile blanc partout, qui perdait le bleu du site, et le voile blanc sur la langue en cours, peu lisible.
- **Petits drapeaux dans le parcours** (idée d'Eric) : Royaume-Uni à côté de Bristol ; Pérou, Bolivie, Colombie et Mexique pour l'Amérique latine. Dessinés en SVG dans `Flag.astro`, car les emojis de drapeaux ne s'affichent pas sous Windows.
- **Drapeau britannique pour l'anglais** : le site vise d'abord l'Europe. Les lettres FR, EN, ES restent, car un drapeau désigne un pays et pas une langue.

## 12 décembre 2026 (menu du haut mieux centré)

- **Les mots du menu sont centrés sur les pastilles A1 à A4**, et le tout sur le nom et les langues. La police Overpass dessine ses lettres un peu haut dans leur ligne : on compense dans chaque élément (nom, pastilles, mots, langues). Même correction pour les pastilles des titres de section. Écarté : l'alignement sur la ligne d'écriture, qui laissait les pastilles plus basses que les mots.

## 12 décembre 2026 (tremblement sur Safari Mac)

- **Le nom et le texte du haut ne tremblent plus sur Safari.** La cause n'était pas la rame mais le panneau à volets, qui change de métier au même moment : à chaque bascule, Safari redessinait le texte voisin avec un léger décalage. Le panneau, la photo et le texte ont maintenant un calque réservé (`will-change: transform`). Écarté : supprimer la bascule des métiers, car l'effet plaît et n'est pas en cause ailleurs.

## 12 décembre 2026 (les huit points de l'audit Modern Web Guidance)

- **Bouton Retour** : le navigateur garde de nouveau la position dans la page. Seul le rechargement repart du haut, comme avant.
- **Impression et PDF** : une version papier du CV (parcours entier, adresses en clair, sans menu, fond, captures ni formulaire). Une station n'est pas coupée entre deux pages.
- **Rien ne bouge tout seul plus de 5 secondes** (règle WCAG 2.2.2) : le fond tressé est fixe, l'anneau de « Vous êtes ici » et le point du portrait pulsent deux fois.
- **Menu du téléphone** : les quatre entrées tiennent à l'écran, « Contact » compris, sans les codes A1 à A4. Écarté : garder les codes et faire défiler le menu, car « Contact » restait caché.
- **Zones à toucher de 44 px** sur téléphone : menu, langues, arrêts du haut, pied de page.
- **Réponse du formulaire** : la zone reste présente quand elle est vide, pour être annoncée par les lecteurs d'écran.
- **Chargement** : le fond du haut de page et le logo sont demandés dès le début.
- **Règle de sécurité sur les scripts (CSP)**, recalculée à chaque build par `src/integrations/csp.mjs` et écrite dans `dist/_headers`. Pourquoi pas dans `netlify.toml` : les empreintes des scripts changent avec le code. Si on ajoute un jour un service extérieur (statistiques, vidéo, lecteur SoundCloud), il faudra l'y autoriser.

## 12 décembre 2026 (langue automatique)

- **Le site s'ouvre dans la langue du navigateur** (choix d'Eric) : espagnol pour les hispanophones, français pour les francophones, anglais pour les autres. Une petite fonction Netlify (`netlify/edge-functions/langue.ts`) agit seulement sur « / » ; `/en/` et `/es/` ne changent jamais de langue.
- **Le choix du visiteur passe avant** : un clic sur FR, EN ou ES est retenu un an dans un cookie `langue`, qui ne contient que ces deux lettres.
- **Google garde ses trois adresses** : un robot qui n'indique aucune langue reçoit la page française sur « / ».
- **Écarté** : le pays de connexion (un Espagnol en France verrait le français, et certains pays ont plusieurs langues) ; les redirections par langue de `netlify.toml` (elles ne lisent que la première langue du navigateur, donc un navigateur en catalan puis en espagnol tomberait sur l'anglais).
- **À savoir** : le français n'a pas d'adresse qui le force. Un navigateur en anglais arrive sur `/en/`, avec le bouton FR à un clic.

## 10 décembre 2026, après-midi (finitions, branche claude/finitions-menu-footer)

- **Menu** : la section en cours est soulignée sous le mot seulement (plus sous le code A1), par un trait posé en absolu : plus aucun décalage vertical.
- **Compétences** : les bouts de piste se chevauchent d'1 px, la piste de chaque famille est continue (fines coupures visibles sur Safari).
- **Pied de page sur iPhone** : il descend sous la barre de Safari (`safe-area`), et la zone de rebond du bas prend sa couleur ; celle du haut reste en papier.
- **Musique** : le SoundCloud d'Eric est une correspondance de la station « Musique et son » (« Écouter mes compositions », couleur Création) et un lien du pied de page.
## 10 décembre 2026, suite (le petit métro, branche claude/metro-progression)

### Décisions

- **La rame reste sur la ligne** (demande d'Eric : un petit métro coloré sur la barre de progression). Après le trajet d'ouverture, elle roule au bout du trait bleu au fil du défilement, avec un peu d'inertie. Elle n'apparaît qu'une fois « Vous êtes ici » dépassé, pour ne jamais rester garée sur le point jaune (ancien bug).
- **Sa livrée prend la couleur de la station traversée**, puis celle de la famille de compétences. Une station mixte donne la caisse dans la première couleur et la bande dans la seconde.
- **L'arrivée au terminus est le moment fort** (demande d'Eric : plus dynamique et spectaculaire), une seule fois par visite :
  - la rame freine et son phare clignote ;
  - six ondes aux couleurs des six lignes partent du bout de la ligne : toutes les lignes se retrouvent au terminus ;
  - le titre « Terminus : on se parle ? » bascule mot à mot, comme le panneau à volets du haut de page.
- **Une station terminus aux couleurs de toutes les lignes** (demande d'Eric) : la ligne finit dessus. Quand la rame y entre, l'animation du terminus se joue, et c'est seulement à ce moment que la section contact apparaît : le bleu se répand depuis la station, puis le titre, le texte, les boutons et les champs arrivent un par un. Avant, il n'y a rien : c'est la surprise.
- **Le formulaire n'est jamais bloqué** : le lien « Contact », le bouton « Me contacter », une adresse en #contact, le clavier ou le mouvement réduit affichent la section tout de suite. Le contenu reste toujours dans la page pour les lecteurs d'écran.
- **La rame colle au bout du trait** (correctif du 10 décembre) : plus d'inertie ni d'arrêt à quai, à la demande d'Eric.
- **L'arrivée au terminus se rejoue à chaque chargement de page** (Eric la croyait disparue : la mémoire « une fois par visite » la sautait quand on rechargeait le même onglet). La station terminus devient ovale, comme les grandes stations A1 à A3.
- **La section contact commence au milieu de la station terminus** (demande d'Eric, plus de grand vide), et le cœur de la station se remplit de jaune « maintenant » à l'arrivée de la rame.
- **Les correspondances et les familles de compétences attendent la rame** (demande d'Eric) : teinte pâle et texte foncé tant que la rame n'est pas arrivée, puis couleur pleine. Leurs traits de liaison passent sous la ligne et la rame.
- **Mouvement réduit** : pas de rame, et au terminus les ondes apparaissent sur place puis s'effacent, sans bouger.
- **Écarté** : faire s'allumer les stations du parcours en cascade à l'arrivée. Elles sont hors de l'écran à ce moment-là, l'effet ne se verrait pas.

## 10 décembre 2026, suite (couleurs du parcours, branche claude/couleurs-parcours)

### Décisions

- **Chaque domaine du parcours est une ligne de couleur**, comme sur un plan de métro (demande d'Eric : plus coloré, des couleurs qui ont un sens). Passe faite avec impeccable colorize, couleurs en OKLCH, textes en AA :
  - **Création** fuchsia ;
  - **Technique** en trois nuances chaudes : ambre pour le son, orange pour l'électricité, brique pour la maintenance ;
  - **Code** en trois violets : formation, stage, agence ;
  - **Service et relation client** bleu ciel ;
  - **Transmettre** turquoise ;
  - **Chemin de vie** vert.
- **« Musique et son » est une station mixte** (choix d'Eric : la guitare et le piano côté création, le son côté technique). Son point est coupé en deux, comme « Voile et électricité » (turquoise et orange). Le service est passé du framboise au bleu ciel pour que le fuchsia de la Création se distingue d'un coup d'œil ; ce fuchsia pourra resservir pour l'espace créatif.
- **Où va la couleur** :
  - les points des stations ;
  - les dates ;
  - le nom du domaine écrit à côté des dates (la couleur n'est jamais la seule information) ;
  - l'encadré « Ce que j'en garde » teinté avec un liseré ;
  - les tags ;
  - la plaque et l'embranchement des correspondances ;
  - les familles de compétences ;
  - une légende « Les lignes du réseau » sous l'intro du parcours.
- **Inchangés** : le bleu de la ligne principale, le jaune « Vous êtes ici », le rouge des boutons, le contour noir des stations.
- **Les couleurs sont dans les données** : un champ `colors` par station et `color` par famille de compétences dans `src/data/content.ts`. Les teintes elles-mêmes sont dans `BaseLayout.astro` (variables `--l-…`).
- **Après la critique impeccable (22/32)** :
  - l'ambre est tiré vers l'orange, parce qu'il ressemblait trop au jaune « maintenant » ;
  - une seule nuance par famille dans les compétences, pour ne pas changer le sens des nuances ;
  - une phrase explique la légende (du clair au foncé = du plus ancien au plus récent).
- **Laissé tel quel** : les tags d'une station mixte prennent la première couleur. Un domaine par tag demanderait de retoucher les données de chaque tag.

## 10 décembre 2026 (passe du skill impeccable, branche claude/adoucir-design)

Critique impeccable de l'accueil : 23/32 (« bon »), conception jugée propre au projet (pas générique). Détecteur : aucun motif « IA » repéré ; restaient des lignes de texte trop longues et un petit écart entre DESIGN.md et le code.

### Décisions

- **Compétences en petits embranchements verticaux sous 60rem** (téléphone et tablette). Pourquoi : les rangées qui revenaient à la ligne laissaient des arrêts isolés, sans piste, qui avaient l'air d'un bug.
- **En-tête sur téléphone : le menu sur une seule rangée qui défile au doigt**, avec un fondu à droite. En descendant, la rangée du nom sort de l'écran et seul le menu reste accroché (40 px au lieu de 131 px). L'entrée de la section en cours est soulignée.
- **Hero tablette** : photo à gauche, texte et bouton à droite, sans hauteur forcée. Fini le grand vide.
- **Ligne du haut sur téléphone plus compacte** (nom et dates sur une ligne) : on arrive plus vite aux sites réalisés.
- **Contour noir gardé sur toutes les stations**, même pas encore atteintes (choix d'Eric). Seul le trait gris ou bleu montre l'avancée ; les embranchements des compétences suivent la même règle.
- **Plus doux** : le paragraphe d'introduction de A1 passe de 700 à 600 ; lignes de lecture limitées à 34rem (environ 75 signes).
- **Finitions** : pied de page toujours en bas de l'écran (pages merci et 404), point médian « · » rééquilibré, zones de clic agrandies (« Voir le site », GitHub et LinkedIn du pied de page, langues), la rame d'ouverture disparaît toujours à l'arrivée (elle pouvait rester garée si la page se remesurait pendant le trajet).
- **Laissé tel quel** : le panneau au nom (padding serré signalé par le détecteur, voulu : c'est un panneau de quai) ; les deux « Vous êtes ici » jaunes (haut de page et parcours : c'est le même point).
- **DESIGN.md remis à jour** avec les vraies valeurs (rouge adouci, texte bleu nuit, une seule ombre sur les photos, contours 4px).

### Idées mises de côté (liste « plus tard »)

- **Parcours sur ordinateur** : la colonne de texte n'occupe qu'environ la moitié de la largeur ; on pourrait mieux utiliser la droite (par exemple les correspondances à côté de la station).
- **Montrer un site réalisé plus tôt** sur téléphone (un aperçu des correspondances dès les premiers écrans).

## 7 au 9 décembre 2026 (domaine chez Hostinger)

### Décisions

- **Mise en ligne le 9 décembre 2026** sur https://cv.jklstudio.cloud (Netlify, formulaire actif, HTTPS). La racine et `www` redirigent vers le portfolio.

- **Portfolio sur `cv.jklstudio.cloud`** (choix d'Eric, 9 décembre). La racine `jklstudio.cloud` est réservée au futur espace créatif et renvoie vers le portfolio en attendant (redirection temporaire 302, pour pouvoir la reprendre sans que les navigateurs gardent l'ancienne règle). Pourquoi : gratuit, et `cv.` dit tout de suite au recruteur ce qu'il va trouver. Écartés : acheter un domaine au nom d'Eric (payant, Eric ne veut pas), garder `jklstudio.netlify.app` (moins pro), un sous-domaine gratuit d'un service tiers.
- **Image de partage et CV PDF** mis à jour avec la nouvelle adresse.

- **Le domaine reste chez Hostinger, avec ses serveurs de noms.** On change seulement l'enregistrement `A` de `@` et le `CNAME` de `www` pour pointer vers Netlify. Pourquoi : passer les serveurs de noms chez Netlify déplacerait toute la zone DNS et risquerait de casser l'e-mail (`MX`).
- **Adresse cv@jklstudio.cloud** : une redirection chez Hostinger vers la boîte d'Eric, pour le CV et LinkedIn. Elle n'est pas affichée sur le site. Si Hostinger demande une offre e-mail payante, Eric décide avant tout achat.

### Idées mises de côté (liste « plus tard »)

- **jklstudio.cloud gardé pour l'espace créatif** (idée d'Eric, 9 décembre) : le nom « JKL Studio » colle à la musique et aux voyages. Elle passe dans les décisions ci-dessus.
- **Adresse cv@jklstudio.cloud** : repoussée. Le domaine n'a aucun enregistrement e-mail (MX) et Hostinger demandera sûrement une offre payante. Pas nécessaire pour lancer : le formulaire et LinkedIn suffisent.

## Nuit du 6 au 7 décembre 2026, suite (CV et LinkedIn)

### Décisions

- **CV d'une page en FR, EN et ES**, fabriqué à partir des textes du site (`src/data/content.ts`) : mêmes couleurs, même police, petite ligne de métro pour le parcours. Les descriptions sont raccourcies pour tenir sur une page ; le site garde les versions longues.
- **CV et brouillons LinkedIn rangés hors du dépôt**, dans `DevIA/carriere-organisation/` (dossier du projet de pilotage, ex documents-carriere) : le dépôt est public, et ces documents n'ont pas à y être tant qu'Eric ne les a pas validés. Ils ne contiennent ni e-mail ni téléphone.
- **Brouillons LinkedIn** : deux titres au choix par langue, avec des mots-clés que les recruteurs cherchent vraiment (technicien polyvalent, support, IA, web) en plus de « factotum », qui est peu recherché.
- **Titre anglais de la ligne « Transmettre »** : « Sharing knowledge », pour éviter le doublon avec la compétence « Teaching ».
- **Données structurées** : ajout de la description et de l'image de partage dans la fiche « Person » lue par Google.

### Idées mises de côté (liste « plus tard »)

- **Un bouton « Télécharger mon CV » sur le site** : utile aux recruteurs, mais cela publie le PDF. À décider par Eric après relecture du CV.

## Nuit du 6 au 7 décembre 2026 (travail en autonomie)

### Décisions

- **Hébergement : Netlify (offre gratuite).** Pourquoi : il construit le site Astro tout seul à chaque `git push`, le HTTPS est gratuit, et il fournit le formulaire de contact sans serveur ni clé. Écarté : Cloudflare Pages (bande passante illimitée, mais le formulaire aurait demandé un deuxième service d'e-mail et une clé secrète à configurer) et GitHub Pages (pas de formulaire).
- **Formulaire de contact : Netlify Forms.** Pourquoi : aucune clé d'API, ni dans le code ni ailleurs. Netlify enregistre les messages et les envoie par e-mail à Eric. Écarté : Formspree et Web3Forms (un deuxième compte à créer, et un identifiant visible dans le code).
- **Formulaire accessible et robuste.** Il fonctionne sans JavaScript (il mène alors à une page « merci ») et avec JavaScript (envoi sans recharger, message lu par les lecteurs d'écran). Champs : nom, e-mail, sujet (un poste, un projet, autre chose), message. Un champ piège invisible arrête les robots.
- **LinkedIn reste visible à côté du formulaire.** Les recruteurs y sont habitués. Le bouton LinkedIn passe en contour blanc, et le formulaire porte l'action principale en rouge.
- **Pages « merci » (`/merci/`, `/en/thanks/`, `/es/gracias/`) et page 404**, exclues de Google (`noindex`) et du plan du site.
- **Compétences réordonnées** : d'abord « Technique de terrain » et « IA », puis le web, puis une nouvelle ligne « Transmettre » (pédagogie, formation de moniteurs, relation client). Pourquoi : suivre le positionnement factotum et ne pas réduire le profil au développement web. Rien n'a été inventé : tout vient du parcours déjà présent sur le site.
- **Typographie française** : espaces insécables avant « : ? ! » dans tous les textes français, pour éviter qu'un signe se retrouve seul en début de ligne. En anglais et en espagnol, les deux-points sont collés au mot, comme il se doit.
- **Image d'aperçu de partage** (`public/og-image.jpg`, 1200 × 630) : nom, rôle, photo, logo et domaine. C'est elle qui s'affiche quand le lien est partagé sur LinkedIn ou WhatsApp.
- **Icône pour iPhone** (`public/apple-touch-icon.png`) à partir du logo JKL.
- **Accessibilité** : le contour de focus (navigation au clavier) passe en jaune sur les fonds bleu et noir, où le bleu habituel était invisible. Les contrastes des textes ont été vérifiés (tous au-dessus de 4,5:1).
- **En-têtes de sécurité et de cache** dans `netlify.toml`, et redirection de `www.jklstudio.cloud` vers `jklstudio.cloud`.
- **README** réécrit en français pour le dépôt public.

### Idées mises de côté (liste « plus tard »)

- **Un espace créatif** (musique, photos de voyage, ambiance sonore) : déjà noté dans `idee-espace-creatif.md`, à traiter après la mise en ligne.
- **Un CV en PDF téléchargeable**, aligné sur le site : prévu en janvier dans le plan.
- **Masquer le menu en défilant sur mobile** : l'en-tête prend un peu de place sur petit écran. À regarder si ça gêne en vrai.
- **Mesure d'audience respectueuse** (Plausible ou Netlify Analytics) : pas indispensable pour l'instant, et les offres gratuites sont limitées.
- **Un titre et une description de page par langue mieux ciblés** une fois les postes visés choisis (janvier).

## Avant le 6 décembre

- Astro sans React, CSS simple, trois langues (FR par défaut, EN, ES).
- Design « La ligne » : le CV dessiné comme une ligne de métro (voir `DESIGN.md`).
- Positionnement « factotum technique » plutôt que « développeur full-stack ».
- Logo : le logo JKL d'origine redessiné en SVG. Pistes de nouveaux logos écartées par Eric, et pas de métro dans le logo.
- Dépôt GitHub public `EricJKL33/jklstudio`, avec l'adresse e-mail anonyme de GitHub dans l'historique.
