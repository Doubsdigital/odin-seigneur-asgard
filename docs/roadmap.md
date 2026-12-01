# Feuille de route

## Jalon 0 — Fondations ✅

Monorepo, moteur déterministe, règles en JSON, i18n fr/en, protocole réseau,
client jouable PC/mobile (prototype graphique), sauvegarde locale, tests.

## Jalon 1 — Une cité qui tient debout

- Équilibrage avec `pnpm simulate` (village type qui prospère sans crise).
- Bâtiments de production : bûcheron, carrière, forge ; ressources bois/pierre/fer.
- Stockage réel (entrepôts, greniers) et porteurs qui marchent sur les chemins.
- Hiver : production réduite, besoin de bois de chauffage.
- Superpositions (eau, santé, désirabilité) pour lire la carte.
- Tutoriel guidé.

## Jalon 2 — Les dieux d'Asgard

- Temples (Odin, Thor, Freyja, Loki…), faveur divine, colères et bénédictions.
- Monstres (Fenrir, géants) et héros.
- Armée : guerriers, palissades, défense de la cité.

## Jalon 3 — Le monde

- Carte du monde, drakkars, commerce, comptoirs/colonies.
- Campagne narrative en épisodes + éditeur de scénarios.

## Jalon 4 — Graphismes et son

- Vrais sprites isométriques (ou 3D low-poly), animations, musique, ambiances.
- Interface finale, accessibilité.

## Jalon 5 — Mobile

- Appli Android/iOS (Capacitor), sauvegarde cloud.

## Jalon 6 — Multijoueur

- `apps/server` (relais WebSocket lockstep), `NetworkCommandSource`.
- Modes : cités voisines qui commercent, coopération, compétition.
