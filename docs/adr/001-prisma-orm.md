# ADR 001 — Choix de Prisma comme ORM et outil de migration

- **Statut** : Accepté
- **Date** : 2026-12-18

## Contexte

Le backend NestJS doit communiquer avec PostgreSQL et gérer l'évolution progressive du schéma de base de données en binôme.

## Décision

Utiliser **Prisma** (`@prisma/client` + `prisma migrate`) comme outil d'accès aux données et de gestion des migrations.

## Conséquences

- Schéma déclaratif centralisé dans `backend/prisma/schema.prisma`.
- Client TypeScript fortement typé généré à la volée, réduisant les erreurs entre le modèle de données et les services NestJS.
- Historique de migrations SQL versionné dans Git.
