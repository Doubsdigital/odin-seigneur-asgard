# ADR 0003 — Textes et règles hors du code

**Statut** : accepté (2026-12-01)

## Décision

- Aucun texte affiché n'est écrit dans le code : le moteur émet des événements
  typés, l'interface les traduit avec une clé (`event.<type>`). Une langue = un
  fichier JSON ; un test garantit que toutes les langues ont les mêmes clés.
- Aucun chiffre d'équilibrage n'est écrit dans le moteur : il reçoit un objet
  `Rules` construit depuis `packages/data/rules/*.json` et validé au démarrage.

## Conséquences

- Ajouter une langue ou rééquilibrer ne demande aucune modification du code.
- Ouvre la voie aux mods et aux scénarios personnalisés (règles alternatives).
