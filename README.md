# Site Yselio

Site vitrine de **yselio.com** (et yselio.fr, redirigé). HTML/CSS pur, sans outil de compilation.

- `index.html` : contenu (projets, à propos, contact).
- `style.css` : mise en page (clair/sombre automatique, adapté au téléphone).
- `site.js` : filtres de la liste des projets.
- `CNAME` : domaine yselio.com (DNS chez OVH, géré depuis le NAS par `sudo nas-ovh`).

## Ajouter un projet
Dans `index.html`, copier un bloc `<li data-type="...">` de la liste et changer :
- `data-type` : `jeu`, `appli` ou `media` (plusieurs possibles, séparés par un espace) (pour les filtres) ;
- le numéro, le nom, la description, le type affiché ;
- l'état : `etat-ok` (vert d'eau), `etat-cours` (ocre), `etat-bientot` (gris) ; `data-ref` : P-05, P-06…

## Voir en local
Ouvrir `index.html` dans un navigateur.

## Couleurs (easter egg)
Les 5 couleurs sont les 30 premiers caractères de `sha256("yselio")`, par tranches de 6 :
`#18808f #2d75a9 #bc99c2 #e7a071 #ec835c` (variables `--c1` à `--c5` dans `style.css`). Le fond est `--c1` assombrie.
Sur le site : clic sur les 5 petits carrés du pied de page, ou taper « yselio » au clavier. Message aussi dans la console.

## Logo
`logo.svg` : 17 rayons, un par octet des 34 derniers caractères de `sha256("yselio")` (`d37a63d171dfaaf3a6ea80fdf0b9356c27`) ; longueur = valeur de l'octet (16 + v/255 × 28 sur un cercle de 100), départ à 10 du centre, épaisseur 4,5 ; couleurs = les 5 couleurs du site dans l'ordre. `favicon.svg` = même dessin sur un carré #0a3239.
