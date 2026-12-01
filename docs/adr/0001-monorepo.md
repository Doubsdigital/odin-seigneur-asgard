# ADR 0001 — Monorepo pnpm plutôt que multirepo

**Statut** : accepté (2026-12-01)

## Contexte

Le jeu aura un client (PC + mobile), un serveur multijoueur, un moteur de
simulation partagé, des données d'équilibrage et des traductions. En multijoueur
lockstep, client et serveur doivent exécuter un moteur **strictement identique**.

## Options

1. **Multirepo** (un dépôt par brique) : versions à publier et synchroniser à
   chaque changement du moteur ; risque élevé de client et serveur désaccordés.
2. **Monorepo à paquets séparés** (pnpm workspaces) : un commit = un état
   cohérent de tout le jeu ; frontières claires entre paquets.

## Décision

Monorepo pnpm avec paquets `@odin/*` aux dépendances strictes et sans cycle
(voir `docs/architecture.md`). Les paquets internes exposent leur source TS.

## Conséquences

- Une seule commande `pnpm check` valide tout le jeu.
- Un paquet (ex. `core`) peut être extrait dans son propre dépôt plus tard sans
  réécriture, car il ne dépend de rien.
