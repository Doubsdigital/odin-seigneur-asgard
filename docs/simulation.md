# Règles de simulation

Tous les chiffres sont dans `packages/data/rules/`. Ce document explique les liens.

## Le déroulé d'une journée

1. **Accès routier** — un bâtiment qui ne touche pas un chemin ne fonctionne pas
   et une maison isolée n'accueille personne.
2. **Main-d'œuvre** — population active = (habitants − malades) × 40 %. Les
   ouvriers sont affectés par ordre de construction.
   - Trop peu d'ouvriers → bâtiments au ralenti ; un service sous 50 % s'arrête.
   - Trop peu d'emplois → **chômage**.
3. **Production** — fermes et pêcheries remplissent le grenier, selon leurs ouvriers.
4. **Services** — puits (eau), marché (distribution), guérisseuse (soins), salle
   d'hydromel (loisirs), poste de garde (sécurité), chacun dans un rayon.
5. **Nourriture** — les maisons desservies par un marché mangent dans le grenier.
   Grenier vide → **famine**.
6. **Santé** — risque d'épidémie par maison : plus élevé sans eau, sans
   guérisseuse, en famine, en surpopulation. Sans guérisseuse, des malades meurent.
7. **Logement** — une maison monte de niveau si les besoins du niveau suivant
   sont couverts et si le moral est suffisant ; elle redescend après 10 jours de
   manque (les habitants en trop partent).
8. **Migrations** — arrivées si moral ≥ 40, départs si moral < 30.
9. **Moral** — voir ci-dessous.
10. **Grèves** — moral < 35 : des ateliers cessent le travail (ni production, ni
    service, ni salaire).
11. **Émeutes** — moral < 20 : un bâtiment peut être détruit, sauf s'il est
    protégé par un poste de garde.

Chaque mois : **impôts** (habitants × taux du niveau × taux choisi) moins
**salaires** (ouvriers × 2). Trésor négatif → salaires impayés → moral en chute.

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

Le moral réel se rapproche de la cible de 2 points par jour : le joueur voit la
tendance (↗ ↘) et peut réagir avant la crise.

## Les spirales (voulues)

- **Spirale du chômage** : trop de maisons, pas assez d'ateliers → chômage →
  moral ↓ → grèves → moins de production → famine → maladies → émigration.
- **Spirale de la pénurie** : trop d'ateliers → services à l'arrêt → maisons qui
  régressent → moins d'impôts → trésor négatif → salaires impayés → grèves.
- **Spirale fiscale** : impôts trop élevés → moral ↓ → émeutes → destructions.

## Les niveaux de maison

| Niveau        | Capacité | Impôt/hab. | Besoins         | Moral min. |
| ------------- | -------- | ---------- | --------------- | ---------- |
| Hutte         | 6        | 1          | —               | 0          |
| Chaumière     | 12       | 2          | eau             | 30         |
| Maison longue | 20       | 3          | eau, nourriture | 40         |
| Halle         | 30       | 4          | + soins         | 50         |
| Grande halle  | 42       | 6          | + loisirs       | 60         |
