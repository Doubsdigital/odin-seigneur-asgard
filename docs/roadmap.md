# Feuille de route

## Jalon 0 — Fondations ✅

Monorepo, moteur déterministe, règles en JSON, i18n fr/en, protocole réseau,
client jouable PC/mobile (prototype graphique), sauvegarde locale, tests.

## Jalon 1 — Une cité qui tient debout ✅

- Équilibrage : la « cité de référence » (`packages/data/src/referenceCity.ts`)
  prospère 5 ans sur plusieurs graines ; un test le vérifie à chaque `pnpm test`.
- Ressources bois, pierre, fer ; bûcheron, carrière, mine, chasse, pêche.
- Entrepôts et greniers : les porteurs livrent dans un rayon (animés à l'écran).
- Hiver nordique : fermes à l'arrêt, bois de chauffage, froid → maladies et moral.
- Comptoir : vente du surplus aux marchands.
- Priorité d'embauche (la nourriture d'abord).
- Tutoriel guidé (la völva), menu principal, sauvegarde automatique.
- Reste à faire : superpositions (eau, santé…) et porteurs qui suivent les chemins.

## Jalon 2 — Les dieux d'Asgard ✅ (première version)

- Temples d'Odin, Thor et Freyja ; faveur qui s'érode, fêtes, bénédictions et colères.
- Monstres : géant du givre (hiver), draugr, loup de Fenrir ; défense par la garde
  et la salle des guerriers ; Thor foudroie les monstres quand sa faveur est haute.
- Scénario « Le Fjord des Origines » : 5 objectifs, victoire et défaite.
- Reste à faire : Loki, héros, palissades, plusieurs scénarios.

## Jalon 3 — Le monde

- Carte du monde, drakkars, commerce, comptoirs/colonies.
- Campagne narrative en épisodes + éditeur de scénarios.

## Jalon 4 — Graphismes et son (en partie fait)

- ✅ Graphismes dessinés par le code : maisons longues (chaume, tourbe), églises en
  bois debout, sapins, rochers, fjord, neige l'hiver, fumées, porteurs, monstres.
- ✅ Interface : onglets de construction, panneau des dieux, objectifs, mobile.
- Reste à faire : musique et sons, animations plus riches, accessibilité.

## Jalon 5 — Mobile

- ✅ Installable sur l'écran d'accueil et jouable hors ligne (PWA).
- Reste à faire : appli Android/iOS en boutique (Capacitor), sauvegarde cloud.

## Jalon 6 — Multijoueur

- `apps/server` (relais WebSocket lockstep), `NetworkCommandSource`.
- Modes : cités voisines qui commercent, coopération, compétition.
