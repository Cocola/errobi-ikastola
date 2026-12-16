# Errobi Ikastola

Le site statique s’ouvre en euskara. Les deux langues possèdent une page distincte pour chaque rubrique, y compris la cantine et la garderie.

## Aperçu local

Depuis ce dossier, lancer `node src/build.mjs`, puis `python3 -m http.server 8472 --bind 127.0.0.1 --directory site` et ouvrir [l’accueil](http://127.0.0.1:8472/). Le fichier `site/index.html` s’ouvre aussi directement dans un navigateur.

## Modifier le site

Les textes et les adresses des rubriques se trouvent dans `src/content.mjs`, les gabarits dans `src/build.mjs`. Après modification, lancer `node src/build.mjs` pour régénérer les pages dans `site/`. Les styles, polices, visuels et scripts sont servis localement depuis `site/assets/`.

Le carrousel et les rubriques utilisent les photos présentes dans `site/assets/`. La version partagée présente six images, de la cour aux archives de l’ikastola. La photo de lecture illustre la page « Au quotidien ». Les autres photos de la maquette restent dans le dossier local.

## Relecture avant publication

Faire relire l’euskara par l’équipe de Kanbo. Les sept rubriques reprennent la relecture française de décembre 2026. Vérifier les horaires et les coordonnées à chaque rentrée. Les six questions des familles figurent dans « Inscriptions et contact » et le lien « Soutenir » ouvre directement le formulaire de don. Le carnet de chants se demande par courriel en attendant la confirmation du lien de téléchargement.

- [Horaires publiés par l’ikastola](https://www.errobi-ikastola-kanbo.com/fr/informations)
- [Restaurant scolaire de Cambo-les-Bains](https://sivu-artzamendi.fr/)
- [Association sur HelloAsso](https://www.helloasso.com/associations/errobi-ikastola)
