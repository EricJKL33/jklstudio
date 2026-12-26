# Sécurité du portfolio

Ce repo est public. On n'écrit ici aucune clé, aucune adresse privée, aucun détail de compte.

## Signaler un problème

Par le [formulaire de contact du site](https://cv.jklstudio.cloud/), en choisissant « Autre chose ». Merci de ne pas publier les détails avant la correction.

## Les règles

1. **Aucun secret dans le code.** L'adresse qui reçoit les messages est le secret `CONTACT_TO`, dans Cloudflare. En local, elle est dans `.dev.vars`, que Git ignore.
2. **Aucune coordonnée d'Eric** sur le site ni dans le repo : ni adresse, ni téléphone, ni e-mail. Les CV ne sont jamais copiés ici.
3. **Le site n'enregistre aucun message** : il l'envoie par e-mail. Les journaux ne contiennent jamais son contenu.

## Ce qui protège déjà le site

| Protection | Où |
|---|---|
| Formulaire : seulement depuis ce site, 5 messages par minute et par connexion, taille limitée, piège à robots | `worker/contact.ts`, `wrangler.jsonc` |
| Les aperçus des autres branches n'envoient aucun message | `wrangler.jsonc`, bloc `previews` |
| Le navigateur n'exécute que nos scripts (CSP), et le site ne s'affiche pas dans la page d'un autre | `src/integrations/csp.mjs` |
| `http` renvoie toujours vers `https` | `worker/index.ts` |

## En cas de problème

| Ce qui arrive | Quoi faire |
|---|---|
| Une clé ou une adresse privée est partie dans Git | La remplacer tout de suite. L'effacer ne suffit pas : le repo est public et l'historique la garde |
| Le site est cassé après un merge | Cloudflare > Worker `jklstudio` > Deployments : remettre la version d'avant, puis corriger |
| Trop de messages indésirables | Baisser la limite `LIMITE` dans `wrangler.jsonc` |

## À chaque changement

- Une nouvelle adresse dans `worker/` : vérifier l'origine, limiter les envois, ne rien enregistrer de personnel.
- Un nouveau script ou service extérieur : la CSP le bloque, exprès. Mettre aussi à jour les mentions légales dans les trois langues.
