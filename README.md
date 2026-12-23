# BAKA-TRA MEUBLE FASSO

Le site vitrine du magasin, en TypeScript avec Next.js. Il n'y a ni prix, ni vente en ligne, ni base de données : le visiteur choisit ses meubles, puis WhatsApp s'ouvre avec un message déjà écrit.

## Ouvrir le site sur son ordinateur

Il faut Node.js 20.9 ou plus récent. Dans le dossier du site :

```bash
npm install     # la première fois seulement
npm run dev
```

Ouvrez ensuite http://localhost:3000. Le site se met à jour tout seul quand vous enregistrez un fichier.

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

`npm run verifier` signale les erreurs, comme un meuble ou une couleur mal écrits.

## Envoyer ses changements sur GitHub

```bash
git add -A
git commit -m "Ce que j'ai changé"
git push
```

## Le reste du code

`app/` contient les pages, `composants/` les morceaux de page, `lib/` les photos, WhatsApp et les animations. L'origine des photos provisoires est dans `public/images/SOURCES.md`, les licences des polices dans `app/fonts/LICENCES.md`.
