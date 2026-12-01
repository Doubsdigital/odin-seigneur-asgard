# Odin : Seigneur d'Asgard

City-builder mythologique nordique, inspiré de l'esprit des grands city-builders
antiques : chaque décision (impôts, emplois, nourriture, santé, loisirs) pèse sur
le **moral** de la cité, et une cité mal gérée peut s'effondrer — chômage, grèves,
épidémies, famine, émigration, émeutes.

- **Plateformes** : navigateur PC dès maintenant, mobile (Android/iOS) ensuite, avec le même code.
- **Langues** : français et anglais, extensible.
- **Multijoueur** : prévu dès l'architecture (simulation déterministe + commandes).

## Démarrer

Prérequis : Node 22+ et pnpm 10+.

```powershell
pnpm install
pnpm dev          # lance le jeu sur http://localhost:5173
```

| Commande                          | Rôle                                                  |
| --------------------------------- | ----------------------------------------------------- |
| `pnpm dev`                        | Lance le jeu en développement                         |
| `pnpm build`                      | Construit la version publiable (`apps/client/dist`)   |
| `pnpm test`                       | Lance tous les tests                                  |
| `pnpm typecheck`                  | Vérifie les types de tous les paquets                 |
| `pnpm lint`                       | Vérifie la qualité du code                            |
| `pnpm check`                      | Les trois à la suite (à lancer avant chaque commit)   |
| `pnpm simulate [années] [graine]` | Partie automatique sans affichage, pour l'équilibrage |

## Organisation

```
packages/
  core/      Moteur de simulation pur et déterministe (aucun affichage)
  data/      Règles et équilibrage en JSON (bâtiments, maisons, impôts…)
  i18n/      Traductions (fr, en)
  protocol/  Contrat réseau du futur multijoueur
apps/
  client/    Le jeu (PixiJS + interface HTML), PC et mobile
  server/    Serveur multijoueur (à venir)
tools/       Outils de développement (simulation automatique)
docs/        Vision, architecture, règles de simulation, décisions (ADR)
```

Pour comprendre le projet, lire dans l'ordre :
[vision](docs/vision.md) → [architecture](docs/architecture.md) →
[simulation](docs/simulation.md) → [conventions](docs/conventions.md) → [feuille de route](docs/roadmap.md).

## Jouer

Scénario **« Le Fjord des Origines »** : atteindre 300 habitants, 6 halles,
60 de faveur d'Odin, abattre un monstre et réunir 5 000 pièces d'or.

- Choisir une catégorie puis un bâtiment en bas, toucher la carte pour construire.
- **Chemin** : glisser pour tracer. Tout bâtiment doit toucher un chemin.
- Les ateliers ont besoin d'un **grenier** ou d'un **entrepôt** à portée (le
  rayon s'affiche pendant la pose) : les porteurs y livrent la production.
- L'hiver (4 mois) arrête les fermes et réclame du bois de chauffage : stockez.
- **ᛟ Dieux** : faveur d'Odin, Thor et Freyja, fêtes. **🎯 Objectifs** : progression.
- Glisser (ou clic droit) pour déplacer la carte, molette ou pincement pour zoomer.
- **Observer** un bâtiment explique ce qui lui manque.
- `Espace` = pause, `Échap` = fermer / outil Observer.
- Sauvegarde automatique chaque mois de jeu ; « Continuer » reprend la partie.
- Sur téléphone : ouvrir la version publiée puis « Ajouter à l'écran d'accueil »
  (jouable hors ligne).
