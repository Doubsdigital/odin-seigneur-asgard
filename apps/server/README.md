# apps/server — serveur multijoueur (à venir)

Emplacement réservé au relais multijoueur (jalon 6 de la feuille de route).

Principe prévu (voir `docs/adr/0002-simulation-deterministe-lockstep.md`) :

1. Accueille les joueurs (`hello` / `welcome` de `@odin/protocol`) et leur donne
   la graine de la partie.
2. Collecte les `ScheduledCommand` de chaque tick, les ordonne avec
   `orderCommands` et les diffuse (`tickCommands`).
3. Compare les `stateHash` reçus ; signale `desync` en cas d'écart.
4. Peut exécuter `@odin/core` lui-même pour arbitrer et empêcher la triche.

Aucun code ici tant que le multijoueur n'est pas commencé, pour ne pas
maintenir de code mort.
