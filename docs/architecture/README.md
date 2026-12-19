# Architecture générale

## Vue d'ensemble

Le projet suit une architecture monorepo (`pnpm` workspaces) séparant clairement le frontend et le backend :

- **Frontend (`frontend/`)** : Application Next.js avec App Router, internationalisée avec `next-intl` (FR par défaut sur `/`, EN sur `/en/`), organisée par fonctionnalités (`src/features/`), configuration i18n (`src/i18n/`, `messages/`) et composants partagés (`src/components/`). Les appels réseau passent par un client centralisé (`src/lib/api/client.ts`).
- **Backend (`backend/`)** : API REST NestJS modulaire avec préfixe global `/api`, validation des variables d'environnement au démarrage (`src/config/env.validation.ts`), filtre global d'exceptions (`src/common/filters/http-exception.filter.ts`) et endpoint de santé (`GET /api/health`).
- **Base de données** : PostgreSQL exécuté en local via Docker Compose, accédé via Prisma 7 (`prisma.config.ts`, `@prisma/adapter-pg` et `src/prisma/prisma.service.ts`).

## Décisions architecturales (ADR)

Les décisions structurantes sont consignées dans [`docs/adr/`](../adr/).
