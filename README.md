# GDG Mining Platform

Plateforme web de gestion et de suivi de dossiers pour une entreprise minière, accessible aux équipes internes et aux utilisateurs externes (clients, partenaires, prestataires).

## Structure du dépôt

```text
├── frontend/               # Application Next.js (App Router, TypeScript, Tailwind CSS, next-intl FR/EN)
├── backend/                # API NestJS (TypeScript, Prisma, PostgreSQL)
├── infrastructure/
│   └── docker/             # Docker Compose pour PostgreSQL en local
├── docs/                   # Documentation technique et ADR
├── .github/workflows/      # Intégration continue (GitHub Actions)
└── AGENTS.md               # Conventions pour les agents IA
```

## Prérequis

- Node.js 22+
- pnpm 12+
- Docker et Docker Compose

## Démarrage rapide (environnement local)

1. **Configurer les variables d'environnement par scope** :

   ```bash
   cp frontend/.env.example frontend/.env
   cp backend/.env.example backend/.env
   cp infrastructure/docker/.env.example infrastructure/docker/.env
   ```

   Si les fichiers existent déjà, vérifier que `NEXT_PUBLIC_API_URL` se termine par `/v1`.

2. **Installer les dépendances** :

   ```bash
   pnpm install
   ```

3. **Démarrer PostgreSQL avec Docker** :

   ```bash
   pnpm db:up
   ```

   _(Pour arrêter : `pnpm db:down`)_

   La commande attend que PostgreSQL soit prêt. Un volume créé avec une autre version majeure
   de PostgreSQL nécessite une migration avant d'être utilisé avec PostgreSQL 17.

4. **Générer le client Prisma** :

   ```bash
   pnpm --filter backend prisma:generate
   ```

5. **Lancer le backend et le frontend en développement** :
   ```bash
   pnpm dev:backend
   pnpm dev:frontend
   ```
   - Frontend : http://localhost:3000 (FR) et http://localhost:3000/en (EN)
   - Backend (health check) : http://localhost:3001/v1/health
   - Le frontend signale une erreur si le port 3000 est déjà occupé, au lieu de choisir un autre port.

## Scripts principaux

| Commande                          | Description                                                  |
| --------------------------------- | ------------------------------------------------------------ |
| `pnpm lint`                       | Vérifie le lint du frontend et du backend                    |
| `pnpm test`                       | Exécute les tests unitaires/composants des deux applications |
| `pnpm build`                      | Compile le frontend et le backend                            |
| `pnpm --filter frontend test:e2e` | Lance les tests E2E Playwright                               |
| `pnpm --filter backend test:e2e`  | Lance les tests E2E NestJS (Jest + Supertest)                |
| `pnpm format:check`               | Vérifie le formatage Prettier                                |
