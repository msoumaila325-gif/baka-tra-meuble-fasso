# BAKA-TRA MEUBLE FASSO

Le site vitrine du magasin, en TypeScript avec Next.js. Il n'y a ni prix, ni vente en ligne, ni base de données : le visiteur choisit ses meubles, puis WhatsApp s'ouvre avec un message déjà écrit.

## Installer le site sur un ordinateur

Il faut [Git](https://git-scm.com) et [Node.js](https://nodejs.org) 20.9 ou plus récent (24 conseillé ; avec nvm, `nvm install` prend la bonne version).

```bash
git clone https://github.com/msoumaila325-gif/baka-tra-meuble-fasso.git
cd baka-tra-meuble-fasso
npm ci
npm run dev
```

Ouvrez ensuite http://localhost:3000. Le site se met à jour tout seul quand vous enregistrez un fichier. Les fois suivantes, `npm run dev` suffit. Si un autre site occupe déjà cette adresse, choisissez-en une autre avec `npm run dev -- -p 3001`.

Sans rien installer : sur GitHub, « Code », puis « Codespaces » ouvre le projet déjà prêt dans le navigateur. Le même environnement s'ouvre dans VS Code avec l'extension Dev Containers et Docker.

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run dev` | Ouvre le site pour travailler dessus |
| `npm run verifier` | Cherche les erreurs dans le code, comme un meuble ou une couleur mal écrits |
| `npm test` | Essaie le site comme un visiteur, sur ordinateur et sur téléphone |
| `npm run build` puis `npm start` | Fabrique la version finale et l'ouvre |

Avant le premier `npm test`, installez son navigateur avec `npx playwright install chromium`. GitHub lance ces contrôles à chaque envoi (onglet « Actions »).

## Ajouter une photo à un meuble

Déposez-la dans `public/images/produits/<meuble>/`, avec la couleur et le numéro suivant : `vert-5.jpg`, par exemple. Rechargez la page, elle est dans la fiche. Les photos lourdes sont réduites automatiquement.

- La photo `1` est celle des listes, sur fond clair.
- La photo `2` montre le meuble dans une pièce. Elle apparaît au survol et sur l'accueil.

Pour remplacer une photo, gardez le même nom de fichier.

## Ajouter un meuble

1. Créez son dossier dans `public/images/produits/` et mettez-y ses photos. Une seule suffit pour commencer.
2. Copiez une ligne dans `contenu/meubles.ts` et changez les textes.

## Changer un détail

| Pour changer | Fichier |
| --- | --- |
| Le numéro WhatsApp | `contenu/reglages.ts` |
| Les meubles | `contenu/meubles.ts` |
| Les couleurs proposées | `contenu/couleurs.ts` |
| Les menus, pièces et matières | `contenu/rayons.ts` |
| Les grandes photos et les idées de l'accueil | `contenu/accueil.ts` |
| Les autres textes de l'accueil | `app/page.tsx` |
| Les couleurs du site et la mise en page | `app/globals.css` |

## Envoyer ses changements sur GitHub

```bash
git add -A
git commit -m "Ce que j'ai changé"
git push
```

## Versions sauvegardées

La branche `modele-1` garde la première version complète du site. Les changements envoyés sur `main` ne la touchent pas : n'y travaillez pas directement, faites-en une copie. Pour copier ce modèle dans un nouveau dossier, avec sa propre branche :

```bash
git clone https://github.com/msoumaila325-gif/baka-tra-meuble-fasso.git modele-2
cd modele-2
git switch --no-track -c modele-2 origin/modele-1
npm ci
npm run dev
```

Les deux modèles peuvent être ouverts en même temps : le second s'ouvre sur l'adresse affichée dans le terminal, en général http://localhost:3001.

## Le reste du code

`app/` contient les pages, `composants/` les morceaux de page, `lib/` les photos, WhatsApp et les animations, `tests/` les essais automatiques. L'origine des photos provisoires est dans `public/images/SOURCES.md`, les licences des polices dans `app/fonts/LICENCES.md`.
