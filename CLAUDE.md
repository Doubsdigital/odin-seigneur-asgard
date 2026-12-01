# Odin : Seigneur d'Asgard — consignes pour l'assistant

Projet de jeu de Corentin. Toujours répondre en **français**.

## Règles d'architecture (non négociables)

1. **`packages/core` est pur et déterministe** : pas de DOM, pas de `Math.random`,
   pas de `Date.now`, pas de fonctions trigonométriques, uniquement des entiers.
   Le hasard passe par `rng.ts` (état stocké dans `GameState`). ESLint l'impose.
2. **L'état (`GameState`) est du JSON pur** : pas de `Map`, de classe ni de fonction.
3. **Toute modification d'une partie passe par une `Command`** (jamais d'écriture
   directe dans l'état depuis le client). C'est la base du multijoueur.
4. **Aucun chiffre d'équilibrage dans le code** : tout est dans `packages/data/rules/*.json`.
5. **Aucun texte affiché en dur** : clé i18n dans `packages/i18n/locales/fr.json` ET `en.json`
   (un test vérifie la parité des clés).
6. Le client ne contient aucune règle de jeu : il affiche, saisit et traduit.

## Ajouter un bâtiment

1. `packages/data/rules/buildings.json` (id, taille, coût, ouvriers, service/production).
2. `packages/i18n/locales/*.json` : `building.<id>.name` et `.desc`.
3. `apps/client/src/render/palette.ts` : apparence.
4. `pnpm check` puis `pnpm simulate`.

## Ajouter une mécanique

Nouveau fichier dans `packages/core/src/systems/`, appelé depuis `simulation.ts`
à la bonne place dans la journée, paramètres dans `Rules` + `balance.json`,
événements dans `events.ts` (+ traductions), tests dans `packages/core/test/`.

## Vérifier avant de livrer

`pnpm check` (types + lint + tests) doit passer. Tester en vrai avec `pnpm dev`.

## Interdits

- Ne jamais réutiliser de fichiers, images, sons ou textes du jeu « Le Maître de
  l'Olympe : Zeus » (dossier `Documents\Le Maître de l' Olympe  Zeus`, en lecture
  seule, référence d'inspiration uniquement). Tout le contenu de ce projet est original.
- Ne jamais modifier le dossier Zeus.
