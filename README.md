# BAKA-TRA MEUBLE FASSO, site web

Site statique : ouvrez `index.html` dans un navigateur, rien à installer. Pas de base de données.

- `index.html` : la page (en-tête, pied de page)
- `css/style.css` : couleurs et mise en page (les couleurs du logo sont en haut du fichier)
- `js/donnees.js` : les meubles, les pièces, les matières, les couleurs, les textes et photos de l'accueil et le numéro WhatsApp
- `js/site.js` : le fonctionnement (menus, catalogue, photos, sélection WhatsApp)
- `js/animations.js` : les mouvements (photos de l'accueil, apparitions, passage d'une page à l'autre)
- `images/` : logo, photos, et `SOURCES.md` pour l'origine de chaque photo
- `fonts/` : polices de caractères

Pour ajouter un meuble : mettez ses 4 photos dans `images/produits/<id>/`, puis ajoutez une ligne dans `js/donnees.js`.
Le site ne vend pas en ligne : le visiteur choisit ses meubles, puis WhatsApp s'ouvre avec un message déjà écrit.
Tant que `whatsapp` est vide dans `js/donnees.js`, WhatsApp demande au visiteur à qui envoyer le message.
