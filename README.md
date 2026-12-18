# Errobi Ikastola

Le site bilingue utilise Astro et TypeScript. La compilation produit du HTML statique dans `dist/`. Les composants partagés sont rendus à la compilation. Le site s’ouvre en euskara. Chaque rubrique possède aussi une adresse française.

## Développement

Utiliser Node 24 (voir `.nvmrc`) et npm. Après `nvm use` et `npm ci`, lancer `npm run dev` puis ouvrir [l’accueil local](http://127.0.0.1:8472/).

- `npm run check` vérifie les types et les composants Astro.
- `npm run build` génère les pages, les images responsives, le sitemap et le fichier robots.txt.
- `npm run preview` sert la dernière compilation en HTTP.
- `npm test` lance les contrôles de types, la compilation et les tests Playwright avec Google Chrome installé. Les tests utilisent le port 4849.

## Modifier le site

- `src/data/content.ts` regroupe les textes et les adresses. L’objet français suit la structure de l’objet basque.
- En euskara, suivre les usages d’Iparralde des documents de Kanbo, y compris dans les menus, les textes alternatifs et les libellés accessibles. Employer « Ate idekiak » pour les portes ouvertes, « Hetsi » pour fermer et « xeila » pour le portail.
- `src/data/school.ts` contient les coordonnées, le trombinoscope et les descriptions accessibles des photos. Les images publiques vont dans `public/assets/`. Le carrousel sélectionne explicitement six photos. Ne pas placer les documents et photos de travail dans le dossier public.
- `src/data/routes.ts` et `src/pages/[...path].astro` associent chaque rubrique à une vue, dans les deux langues. Le domaine canonique est défini dans `astro.config.mjs`. Les anciennes adresses redirigées sont dans `vercel.json`.
- `src/layouts/Layout.astro` contient les métadonnées et le cadre commun. Les sept rubriques se trouvent dans `src/views/`, les éléments réutilisables dans `src/components/`, les styles partagés dans `src/styles/` et les interactions dans `src/scripts/`.
- Pour la prochaine rentrée, vérifier les horaires dans `Hours.astro`, les indications des deux portails dans `GateMap.astro` et les libellés correspondants dans `content.ts`. Le bandeau et l’invitation se règlent dans `OpenDay.astro`. L’invitation apparaît une fois par session sur l’accueil, dans la langue de la page. Les deux disparaissent le 30 janvier 2027 à midi, heure de Paris, et sont retirés du HTML à la prochaine compilation.

## Relecture avant publication

Faire relire l’euskara par l’équipe de Kanbo. Les sept rubriques reprennent la relecture française de décembre 2026. Vérifier les horaires et les coordonnées à chaque rentrée. Les sept questions des familles figurent dans « Inscriptions et contact » et le lien « Soutenir » ouvre le formulaire de don. Le carnet de chants se demande par courriel.

- [Horaires publiés par l’ikastola](https://www.errobi-ikastola-kanbo.com/fr/informations)
- [Restaurant scolaire de Cambo-les-Bains](https://sivu-artzamendi.fr/)
- [Association sur HelloAsso](https://www.helloasso.com/associations/errobi-ikastola)
