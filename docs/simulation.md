# Règles de simulation

Tous les chiffres sont dans `packages/data/rules/`. Ce document explique les liens.

## Les personnages (le cœur du jeu)

Comme dans les grands city-builders antiques, presque tout passe par des
personnages qui marchent sur les chemins (`packages/core/src/systems/walkers.ts`) :

| Personnage                      | Ce que son déplacement provoque                                                                                   |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Porteur**                     | emporte à pied la production d'un atelier jusqu'au grenier ou à l'entrepôt ; elle n'entre au stock qu'à l'arrivée |
| **Marchande**                   | nourrit les maisons devant lesquelles elle passe                                                                  |
| **Guérisseuse, skalde, prêtre** | apportent soins, loisirs et foi aux maisons sur leur passage                                                      |
| **Recruteur**                   | se rend au quartier habité le plus proche ; un atelier n'embauche que s'il y a trouvé des maisons habitées        |
| **Colons**                      | arrivent à pied du bord de la carte et ne s'installent qu'en atteignant leur maison                               |
| **Émigrants**                   | repartent à pied quand le moral s'effondre                                                                        |

### Les métiers : la production vient des allers-retours

| Atelier          | Ce que font ses ouvriers                                                          |
| ---------------- | --------------------------------------------------------------------------------- |
| **Bûcheron**     | marche jusqu'à un arbre, l'abat (il reste une souche qui repousse en 25 jours)    |
| **Chasseur**     | traque un cerf qui broute près des forêts ; le cerf s'immobilise, puis est abattu |
| **Pêcheur**      | pêche sur la rive (deux fois plus lentement l'hiver)                              |
| **Carrier/mine** | taille la pierre ou le fer dans un rocher voisin                                  |
| **Fermier**      | travaille les sillons ; après 10 sessions, la récolte (200) est prête             |

L'ouvrier rapporte sa charge à l'atelier ; un **porteur** l'emmène ensuite à pied
jusqu'à un entrepôt **qui a de la place** (capacité par ressource). Entrepôt plein :
le porteur cherche un autre entrepôt ou rapporte sa charge ; l'atelier plein
s'arrête. Plus d'arbres ou de gibier à portée : l'atelier l'indique.

### La chaîne de la nourriture

ferme → porteur → **grenier** → **acheteur** du marché (chariot de 400) → réserve
du marché → **marchande** (panier de 300) → **garde-manger** de chaque maison (20
jours). Une maison mal desservie n'a pas le besoin « nourriture » ; il n'y a
**famine** que si les greniers sont vides.

Un marcheur dessert les maisons à 2 cases de sa route ; l'effet dure 20 jours
(40 pour la main-d'œuvre), d'où l'importance de bien tracer les rues. Aux
carrefours, les marcheurs choisissent au hasard (RNG de la partie, donc
identique pour tous les joueurs en multijoueur).

## Le déroulé d'une journée

1. **Accès routier** — un bâtiment qui ne touche pas un chemin ne fonctionne pas
   et une maison isolée n'accueille personne.
2. **Main-d'œuvre** — population active = (habitants − malades) × 40 %. Les
   ouvriers sont affectés par priorité (nourriture, stockage, services, défense,
   temples, industrie), puis par ordre de construction.
   - Trop peu d'ouvriers → bâtiments au ralenti ; un service sous 50 % s'arrête.
   - Trop peu d'emplois → **chômage**.
3. **Production et porteurs** — voir « Les métiers » : la production vient des
   allers-retours des ouvriers ; elle n'arrive au stock que portée à pied dans un
   **grenier** (nourriture) ou un **entrepôt** (bois, pierre, fer) qui a de la
   place ; sinon l'atelier se remplit puis s'arrête (alerte orange sur la carte).
4. **Services** — puits (eau), marché (distribution), guérisseuse (soins), salle
   d'hydromel (loisirs), poste de garde (sécurité), temples (foi), dans un rayon.
5. **Nourriture** — chaque maison mange dans son garde-manger, rempli par la
   marchande. Greniers vides et maisons affamées → **famine**.
6. **Chauffage** — en hiver, chaque maison brûle du bois (1 par 20 habitants et
   par jour). Sans bois → **froid** : maladies et moral en baisse.
7. **Santé** — risque d'épidémie par maison : plus élevé sans eau, sans
   guérisseuse, en famine, en surpopulation, dans le froid. Sans guérisseuse,
   des malades meurent.
8. **Logement** — une maison monte de niveau si les besoins du niveau suivant
   sont couverts et si le moral est suffisant ; elle redescend après 10 jours de
   manque (les habitants en trop partent).
9. **Migrations** — arrivées si moral ≥ 40, départs si moral < 30.
10. **Faveur des dieux** — chaque temple actif ajoute de la faveur ; elle baisse
    chaque jour, d'autant plus vite que la cité est grande (+1 par 300 habitants).
11. **Moral** — voir ci-dessous.
12. **Grèves** — moral < 35 : des ateliers cessent le travail (ni production, ni
    service, ni salaire).
13. **Émeutes** — moral < 20 : un bâtiment peut être détruit, sauf s'il est
    protégé par un poste de garde.
14. **Défense** — postes de garde et salle des guerriers blessent les monstres
    dans leur rayon.
15. **Objectifs** — victoire quand tous les objectifs du scénario sont atteints ;
    défaite si une cité qui a compté plus de 60 habitants se vide.

À chaque tick, les **monstres** marchent vers le bâtiment le plus proche, le
frappent quelques jours puis le détruisent ; repus après quelques ravages, ils
repartent.

Chaque mois :

- **impôts** (habitants × taux du niveau × taux choisi) + **commerce** (le
  comptoir vend le bois, la pierre et le fer au-delà d'une réserve de 200)
  − **salaires** (ouvriers × 8). Trésor négatif → salaires impayés → moral en chute ;
- un dieu très favorable (≥ 75) peut **bénir** la cité (Odin : or ; Thor :
  foudroie les monstres ; Freyja : moisson) ; un dieu délaissé (≤ 15) peut la
  frapper de sa **colère** (pillage du trésor, foudre, récoltes pourries) ;
- à partir de l'an 2 et de 150 habitants, un **monstre** peut attaquer (le géant
  du givre seulement en hiver). Si la faveur de Thor est ≥ 85, il le foudroie aussitôt.

L'année commence au premier jour de l'été (Harpa). L'hiver dure 4 mois (Ýlir,
Mörsugur, Þorri, Góa) : les fermes d'orge s'arrêtent, la pêche ralentit de
moitié, la chasse continue. Il faut donc stocker avant l'hiver.

## Le moral

Moral cible = 50

- effet du taux d'impôt (de +6 à −14)
  − chômage au-delà de 10 % (jusqu'à −25 ; ignoré sous 20 actifs)
  +5 si plein emploi
  −20 en famine, +5 si 80 % des habitants sont nourris
  − 2 par % de malades (jusqu'à −20)
- jusqu'à +10 selon la part d'habitants divertis
  −15 si salaires impayés
- 3 × niveau moyen des maisons
  − jusqu'à 20 selon la part d'habitants qui ont froid
- jusqu'à +6 selon la faveur moyenne des dieux

Le moral réel se rapproche de la cible de 2 points par jour : le joueur voit la
tendance (↗ ↘) et peut réagir avant la crise.

## Les spirales (voulues)

- **Spirale du chômage** : trop de maisons, pas assez d'ateliers → chômage →
  moral ↓ → grèves → moins de production → famine → maladies → émigration.
- **Spirale de la pénurie** : trop d'ateliers → services à l'arrêt → maisons qui
  régressent → moins d'impôts → trésor négatif → salaires impayés → grèves.
- **Spirale fiscale** : impôts trop élevés → moral ↓ → émeutes → destructions.
- **Spirale de l'hiver** : pas assez de bois ou de réserves → froid et famine →
  épidémies → moins d'ouvriers → encore moins de bois.
- **Spirale divine** : temples délaissés → colère des dieux → destructions,
  pillage, récoltes perdues.

## Les niveaux de maison

| Niveau        | Capacité | Impôt/hab. | Besoins         | Moral min. |
| ------------- | -------- | ---------- | --------------- | ---------- |
| Hutte         | 6        | 1          | —               | 0          |
| Chaumière     | 12       | 1          | eau             | 30         |
| Maison longue | 20       | 1          | eau, nourriture | 40         |
| Halle         | 30       | 2          | + soins         | 50         |
| Grande halle  | 42       | 2          | + loisirs, foi  | 60         |
