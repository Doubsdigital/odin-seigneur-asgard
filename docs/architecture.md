# Architecture

## Vue d'ensemble

```
            ┌──────────────┐     règles (JSON)     ┌──────────────┐
            │  @odin/data  │ ───────────────────▶  │  @odin/core  │  simulation pure
            └──────────────┘                       └──────┬───────┘  déterministe
                                                          │ step(state, rules, commandes)
┌──────────────┐  textes   ┌──────────────────────────────▼─────────────────────────┐
│  @odin/i18n  │ ────────▶ │ apps/client : session ─ boucle ─ rendu ─ saisie ─ UI   │
└──────────────┘           └──────────────────────────────┬─────────────────────────┘
                                                          │ commandes datées
                                                ┌─────────▼────────┐
                                                │  @odin/protocol  │ ──▶ apps/server (à venir)
                                                └──────────────────┘
```

## Pourquoi un monorepo (et pas plusieurs dépôts)

Voir [ADR 0001](adr/0001-monorepo.md). En résumé : le client et le futur serveur
doivent exécuter **exactement** le même moteur. Dans un seul dépôt, une
modification du moteur, des règles, des traductions et du client se fait en un
seul commit cohérent, testé ensemble. Les paquets restent séparés et à
dépendances strictes, donc on pourra en extraire un dans un dépôt dédié si un
jour c'est utile (ex. moteur open source).

Graphe de dépendances autorisé (jamais de cycle) :

- `core` → rien
- `data` → `core` (types)
- `protocol` → `core` (types)
- `i18n` → rien (`data` seulement pour ses tests)
- `apps/client` → `core`, `data`, `i18n`, `protocol`
- `tools` → `core`, `data`

Les paquets internes exposent directement leur source TypeScript
(`"exports": "./src/index.ts"`) : pas d'étape de compilation intermédiaire, Vite,
Vitest et tsx les lisent tels quels.

## Le moteur (`@odin/core`)

- `GameState` : tout l'état, en JSON pur → sauvegarde, réseau, hachage.
- `Command` : la seule façon de modifier une partie (`build`, `demolish`, `setTax`).
  `canPlace` est partagé avec l'interface pour l'aperçu vert/rouge.
- `step(state, rules, commands)` : avance d'un tick ; une journée = `ticksPerDay` ticks.
- `systems/` : un fichier par mécanique (main-d'œuvre, services, nourriture,
  santé, logement, migrations, moral, troubles, économie).
- Événements typés (`events.ts`) : le moteur ne produit jamais de texte.
- `hashState` : empreinte pour détecter une désynchronisation en multijoueur.

## Le client (`apps/client`)

| Module                    | Rôle                                                              |
| ------------------------- | ----------------------------------------------------------------- |
| `session/GameSession`     | Seul appelant de `step`, diffuse événements et refus de commandes |
| `session/CommandSource`   | D'où viennent les commandes : local aujourd'hui, réseau demain    |
| `loop/FixedLoop`          | Pas fixe (10 ticks/s × vitesse), indépendant des FPS              |
| `render/WorldRenderer`    | PixiJS : terrain, bâtiments, aperçu. Lecture seule de l'état      |
| `input/PointerController` | Souris + tactile + pincement, tracé de routes                     |
| `ui/*`                    | HUD, barre d'outils, fiche, messages (DOM, traduit)               |
| `storage/SaveStore`       | Sauvegarde locale                                                 |
| `App`                     | Assemble le tout, sans aucune règle de jeu                        |

## Multijoueur (prévu)

Voir [ADR 0002](adr/0002-simulation-deterministe-lockstep.md). Modèle _lockstep_ :
les joueurs n'échangent que des commandes datées (`ScheduledCommand`) ; chaque
machine calcule la même simulation. Le solo utilise déjà ce chemin via
`LocalCommandSource`. Pour brancher le réseau :

1. `apps/server` : relais WebSocket qui collecte les commandes de chaque tick,
   les ordonne (`orderCommands`) et les diffuse.
2. `NetworkCommandSource` côté client : `isTickReady` attend les commandes du tick.
3. Échange périodique de `hashState` pour détecter les désynchronisations.

## Mobile (prévu)

Le client est une page web responsive et tactile. Il sera empaqueté en appli
Android/iOS avec Capacitor, sans réécriture.

## Performance

Le calcul des services est en O(services × maisons). Au-delà de quelques
centaines de maisons, remplacer par une grille spatiale (dans `systems/coverage.ts`)
sans changer l'interface. Le rendu ne redessine les bâtiments qu'une fois par
jour de jeu ou après une construction.
