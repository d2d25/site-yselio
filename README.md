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
