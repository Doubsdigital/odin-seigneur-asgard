# Images du jeu

Toutes les images du jeu sont listées dans **un seul fichier** : [`catalog.json`](catalog.json).
Le jeu dessine lui-même chaque élément tant que son image n'existe pas. On peut donc les remplacer une par une, dans n'importe quel ordre.

## Remplacer les images (GPT, Gemini…)

1. Ouvrez [`PROMPTS.md`](PROMPTS.md).
2. Dans une **nouvelle conversation**, collez le **prompt maître**. Il fixe le style, l'angle, la lumière et le fond transparent, pour que toutes les images aillent ensemble.
3. Demandez les images une par une avec les prompts de la section 2.
4. Enregistrez chaque image dans `art/inbox/`, sous le nom indiqué (exemple : `building__granary.png`).
5. Lancez :

   ```
   pnpm sprites
   ```

   Pour chaque image, l'outil :
   - retire le fond s'il n'est pas transparent ;
   - rogne les bords vides ;
   - met l'image à la bonne taille (256 px par case) ;
   - la range dans `apps/client/public/sprites/` ;
   - met à jour `index.json`.

   L'original part ensuite dans `art/inbox/done/`.

6. Rechargez le jeu : la nouvelle image est en place.

`pnpm sprites --status` montre les images déjà faites et celles qui restent.

## Variantes et hiver

- **Variantes** : `decor__tree.2.png`, `decor__tree.3.png`… Le jeu en choisit une selon l'emplacement, ce qui évite une forêt de sapins tous identiques.
- **Hiver** : `building__granary@winter.png`. S'il n'y a pas de version d'hiver, le jeu garde l'image d'été.

## Ajuster une image

Si une image est un peu trop grande ou mal posée, modifiez sa ligne dans `apps/client/public/sprites/index.json` :

```json
"building/granary": { "file": "building__granary.png", "scale": 1.1, "dy": 4 }
```

- `scale` : largeur relative (1 = exactement l'emprise du bâtiment).
- `dx` et `dy` : décalage en pixels du monde (1 case = 64 × 32).

## Personnages

Les personnages (porteurs, bûcherons, marchande…) restent dessinés par le jeu pour l'instant. Ils ont besoin d'images animées (marche, travail, plusieurs directions), et les IA d'images ont du mal à garder un personnage identique d'une image à l'autre. Ce sera un chantier à part.
