# Stratégie de base de données

## SGBD et ORM retenus

- **SGBD** : PostgreSQL 17 (conteneur `postgres:17-alpine` en développement local).
- **ORM et migrations** : Prisma 7 (`@prisma/client`, `@prisma/adapter-pg`, `pg`, `prisma` et `backend/prisma.config.ts`).

## Justification

- Typage TypeScript généré automatiquement à partir de `backend/prisma/schema.prisma`.
- Gestion native et déterministe des migrations via `prisma migrate dev` (développement) et `prisma migrate deploy` (environnements cibles).
- Intégration simple avec NestJS via `PrismaService` et `PrismaModule` global.

## Commandes courantes

- Générer le client Prisma : `pnpm --filter backend prisma:generate`
- Créer et appliquer une migration locale : `pnpm --filter backend prisma:migrate:dev --name <nom>`
- Appliquer les migrations existantes : `pnpm --filter backend prisma:migrate:deploy`

## Environnement local Docker

Le conteneur PostgreSQL est défini dans `infrastructure/docker/docker-compose.yml` avec un volume nommé persistant `gdg_postgres_data` et un réseau dédié `gdg-network`.
