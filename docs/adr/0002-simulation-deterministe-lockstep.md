# ADR 0002 — Simulation déterministe et multijoueur lockstep

**Statut** : accepté (2026-12-01)

## Contexte

Un city-builder manipule des milliers d'entités. Envoyer l'état sur le réseau
coûterait cher ; il faut pourtant que tous les joueurs voient la même cité.

## Décision

- Le moteur est **déterministe** : même état + mêmes commandes = même résultat,
  sur toute machine (entiers uniquement, RNG maison dans l'état, aucune horloge).
- Les joueurs n'échangent que des **commandes datées d'un tick**
  (`@odin/protocol`), ordonnées de façon canonique.
- Les pairs comparent périodiquement `hashState` pour détecter une désynchronisation.
- Le solo passe déjà par une `CommandSource` : le réseau se branchera sans
  modifier le reste du client.

## Conséquences

- Bande passante minime, replays et sauvegardes gratuits (graine + commandes).
- Discipline stricte dans `core` (imposée par ESLint et par des tests de déterminisme).
- Le moteur doit rester rapide : chaque client calcule toute la simulation.
