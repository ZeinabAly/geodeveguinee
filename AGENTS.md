# AGENTS.md — Instructions pour les agents IA

## Contexte du projet

Monorepo de la plateforme web de gestion et de suivi de dossiers pour une entreprise minière (utilisateurs internes et externes).

- **Frontend** (`frontend/`) : Next.js (App Router), TypeScript, Tailwind CSS, `next-intl` (FR/EN), Vitest + React Testing Library, Playwright.
- **Backend** (`backend/`) : NestJS, TypeScript, Prisma ORM, PostgreSQL, Jest + Supertest.
- **Infrastructure locale** (`infrastructure/docker/`) : Docker Compose pour PostgreSQL.

## Règles d'architecture et conventions

1. **Approche progressive** : Chaque fonctionnalité métier doit être isolée dans son propre module/feature avec ses propres modèles, services, contrôleurs, tests et migrations.
2. **Frontend (`frontend/src/`)** :
   - `app/[locale]/` : routes App Router uniquement (pages et layouts légers, FR sur `/` et EN sur `/en/`).
   - `i18n/` et `frontend/messages/` : configuration `next-intl` et dictionnaires `fr.json` / `en.json`.
   - `components/ui/` et `components/layout/` : composants partagés réutilisables sans logique métier.
   - `features/<nom>/` : composants, hooks et types spécifiques à une fonctionnalité.
   - `config/` et `lib/api/` : configuration centralisée et client HTTP.
3. **Backend (`backend/src/`)** :
   - `config/` : configuration globale et validation des variables d'environnement.
   - `common/` : filtres, guards, interceptors et décorateurs transversaux.
   - `prisma/` : accès centralisé à PostgreSQL.
   - `health/` : endpoint de disponibilité (`GET /api/health`).
   - `modules/<nom>/` : futurs modules métier.
4. **Nommage** :
   - Fichiers et dossiers en `kebab-case` (ex. `hero-section.tsx`, `http-exception.filter.ts`).
   - Classes et composants React en `PascalCase`.
   - Variables et fonctions en `camelCase`.
5. **Sécurité et secrets** :
   - Ne jamais commiter de fichier `.env` ou de secret réel.
   - Toute nouvelle variable d'environnement doit être documentée dans le `.env.example` du scope concerné (`frontend/.env.example`, `backend/.env.example` ou `infrastructure/docker/.env.example`) et validée côté backend dans `backend/src/config/env.validation.ts`.

## Commandes de vérification

Avant de conclure une tâche, vérifier :

- `pnpm lint`
- `pnpm test`
- `pnpm build`
