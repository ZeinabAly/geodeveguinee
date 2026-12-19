# Avancement du projet

État constaté dans l'espace de travail au 19 décembre 2026.

## Socle technique réalisé

- Monorepo pnpm organisé en frontend Next.js, backend NestJS et infrastructure Docker.
- Configuration locale de PostgreSQL 17 avec volume persistant et contrôle de disponibilité.
- Intégration de Prisma et génération du client ; l'API expose `GET /v1/health`, qui vérifie la connexion à la base.
- Configuration des variables d'environnement, validation côté backend et exemples par environnement.
- Workflow d'intégration continue pour le lint, la vérification des types, les tests et la compilation.

## Site vitrine

- Internationalisation FR/EN avec `next-intl` et sélecteur de langue.
- Page d'accueil intégrée d'après la maquette : présentation, chiffres clés, réalisations, philosophie, partenaires, cycle minier, expertises et contact.
- Mise en page adaptée aux écrans mobiles, tablettes et ordinateurs, avec la police Poppins et la palette de la maquette.
- Carrousel des réalisations, animations et contrôle de pause du défilement des partenaires ; prise en compte de la préférence de réduction des animations.

**À finaliser :** les images, logos et l'illustration du cycle minier sont des placeholders. La brochure n'est pas encore disponible au téléchargement ; les textes et données provisoires de la maquette restent à valider.

## Tests et vérifications

- Tests unitaires du contrôleur de disponibilité et tests de la section d'accueil en français et en anglais.
- Tests E2E backend de la route de disponibilité avec un service Prisma simulé : ils ne vérifient pas une connexion réelle à PostgreSQL.
- Tests Playwright de la page d'accueil, de l'internationalisation, du carrousel, des animations et de plusieurs largeurs d'écran.
- Lors des dernières vérifications locales : `pnpm lint`, `pnpm test` et `pnpm build` ont réussi. Six tests Playwright ont réussi avant l'ajout des dernières vérifications d'animation, qui restent à exécuter.

## Périmètre restant

- Partie administrative et fonctionnalités métier de gestion des dossiers : non encore implémentées.
- Modèles et migrations métier : le schéma Prisma ne contient pas encore d'entités métier.