# Conventions

## Code

- TypeScript strict partout (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`).
- Imports de types avec `import type`.
- Un fichier = une responsabilité. Les systèmes de simulation : un fichier par mécanique.
- Commentaires et documentation en français ; identifiants de code en anglais.
- Formatage : Prettier (`pnpm format`). Qualité : ESLint (`pnpm lint`).

## Nommage

| Élément                          | Convention    | Exemple                   |
| -------------------------------- | ------------- | ------------------------- |
| Identifiant de bâtiment / niveau | `snake_case`  | `mead_hall`, `great_hall` |
| Clé de traduction                | chemin pointé | `building.mead_hall.name` |
| Événement                        | `camelCase`   | `strikeStarted`           |
| Paquet                           | `@odin/<nom>` | `@odin/core`              |

## Déterminisme (paquet `core`)

Interdits : `Math.random`, `Date.now`, `Math.sin/cos/pow`, nombres à virgule
dans l'état, itération sur des objets dont l'ordre des clés varie. Les
pourcentages s'écrivent en entiers (`× 100`, pour-mille, pour-dix-mille).

## Tests

- `packages/core/test` : règles minimales de test (`fixtures.ts`) pour ne pas
  dépendre de l'équilibrage.
- `packages/data/test` : validité des règles réelles + partie de 3 ans.
- `packages/i18n/test` : parité des langues, toutes les clés du jeu traduites.

## Git

- Branche principale `main`. Une fonctionnalité = une branche + un commit propre.
- Avant chaque commit : `pnpm check`.
- Messages de commit en français, à l'impératif : « Ajoute la pêcherie ».
