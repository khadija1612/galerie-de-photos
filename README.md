# Galerie de photos interactive et accessible – Projet final

## Contenu
- `index.html` : page avec 6 images, chacune avec un texte alternatif (`alt`)
- `css/style.css` : mise en forme + contour visible au focus clavier
- `js/script.js` : fonctions `upDate()`, `unDo()` et `addTabFocus()`
- `images/` : les 6 images

## Ce qui répond aux consignes
| Étape | Où |
|---|---|
| 6 images + alt | `index.html` |
| onmouseover / onmouseleave conservés | chaque `<img>` |
| onfocus / onblur ajoutés (même modèle) | chaque `<img>` |
| onload | `<body onload="addTabFocus()">` |
| console.log + boucle for + tabindex | `addTabFocus()` dans `script.js` |
| `<title>` dans le head, `lang="fr"`, titres h1 → h2 sans saut | `index.html` |

## Tester
1. Ouvrir `index.html` dans le navigateur.
2. Souris : survoler une miniature → elle s'affiche en grand avec son texte alt.
3. Clavier : appuyer sur `Tab` → chaque image reçoit le focus (contour orange) et s'affiche.
4. Console (F12) : vérifier les messages `console.log` (onload, tabindex ajouté…).

## Valider
- W3C : https://validator.w3.org/ (onglet « Validate by File Upload » ou par URL)
- WAVE : https://wave.webaim.org/
- aXe : extension navigateur axe DevTools (F12 → onglet axe)

## Héberger (GitHub Pages)
1. Créer un dépôt public sur GitHub.
2. Envoyer tous les fichiers (index.html à la racine).
3. Settings → Pages → Branch `main` / `root` → Save.
4. Le lien : `https://VOTRE-NOM.github.io/NOM-DU-DEPOT/`

Alternative rapide : glisser le dossier sur https://app.netlify.com/drop
