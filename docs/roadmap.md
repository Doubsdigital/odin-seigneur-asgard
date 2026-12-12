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
- Reste à faire : superpositions (eau, santé…).

## Jalon 1 bis — Les métiers ✅ (comme dans les grands city-builders)

- Personnages : porteurs, marchande, guérisseuse, skalde, prêtre, recruteurs,
  colons, émigrants ; vitesse de 10 % à 100 % (puis accéléré).
- **Les métiers sont de vrais déplacements** : le bûcheron abat un arbre (souche
  qui repousse), le chasseur traque un cerf, le pêcheur pêche sur la rive, le
  carrier taille le rocher, les fermiers font mûrir le champ.
- **Stock réel** : chaque entrepôt et grenier a son contenu et sa capacité (par
  ressource), visible à l'écran (rondins, pierres, sacs de grain). Entrepôt plein
  = les porteurs vont ailleurs ou rapportent leur charge.
- **Chaîne de la nourriture** : ferme → porteur → grenier → acheteur du marché →
  marchande → garde-manger de chaque maison.
- Reste à faire : porteurs à charrette, routes/ponts plus fins, filtres d'entrepôt
  (choisir ce qu'il accepte), le bois de chauffage livré par la marchande.

## Phase A — Un vrai « Zeus nordique » jouable ✅ (inspiré des mécaniques de Zeus)

- Interface façon Zeus : barre du haut sobre (trésor, population, moral,
  alertes, date, vitesse) ; panneau de droite avec mini-carte, constructions en
  icônes, vues thématiques et conseillers (aperçu, population, emploi,
  entrepôts, finances, dieux, objectifs) ; colonne d'icônes sur téléphone.
- Rendu trié en profondeur : les personnages passent derrière les bâtiments.
- Maisons à 7 niveaux (jusqu'à la demeure de jarl) et **attrait du quartier** :
  jardins, pierres runiques, temples, eau embellissent ; ateliers enlaidissent.
- Halle du roi (unique) et maison du collecteur : l'impôt est collecté à pied.
- Incendies et maison du guet ; entrepôts réglables (accepter / refuser).
- Images : catalogue unique (`art/catalog.json`), prompts GPT/Gemini
  (`art/PROMPTS.md`), import automatique (`pnpm sprites`).

## Phase B — Économie complète ✅ (première version)

- Nouvelles ressources : laine, miel, hydromel, huile de phoque, armes.
- Chaînes : bergerie → laine ; rucher → miel → brasserie d'hydromel ;
  chasseur de phoques → huile ; mine de fer → forge → armes (la halle des
  guerriers coûte désormais des armes). Les ateliers de transformation ont un
  acheteur qui va chercher leur matière à l'entrepôt.
- Le marché a des étals (nourriture, laine, huile, hydromel) : l'acheteur
  remplit l'étal le moins fourni, la marchande dépose chaque bien dans les
  maisons, qui le consomment.
- Maisons : laine dès la maison de rondins, huile dès la grande halle.
- Domaines de notables (3 niveaux : domaine, grand domaine, hof de jarl) : gros
  impôt, ne travaillent pas, exigent un très beau quartier, l'hydromel, le
  sauna et les sagas.
- Services : sauna (hygiène, moitié moins d'épidémies) et maison des sagas
  (culture).
- Vues « biens des maisons », « sauna », « sagas » ; les conseils rappellent
  la chaîne à construire pour chaque bien manquant.
- Reste à faire : places du thing / étals construits séparément, mode
  « vider » des entrepôts, sculpteurs et monuments, équilibrage en vraie partie.

## Difficulté et salaires ✅ (d'après Zeus)

- 5 niveaux choisis à la nouvelle partie : Novice, Mortel (équilibre de base),
  Héros, Géant, Ase — calqués sur débutant → olympien de Zeus.
- La difficulté règle, comme dans Zeus : le coût des constructions (×0,56 à
  ×1,81), les risques d'incendie, d'épidémie et de troubles (grèves, émeutes,
  départs), l'impôt des notables, la demi-taxe des maisons de rondins (Géant
  et Ase), l'humeur liée aux impôts et la part d'habitants qui travaillent.
- 6 niveaux de salaire (aucun → très élevé) : plus le salaire est haut, plus
  d'habitants travaillent (tableau de Zeus) ; aucun ou très bas : plus de
  colons. Trop de chômeurs (> 25 % et > 50) : plus de colons non plus.
- Reste lié à la difficulté dans Zeus, à faire plus tard : effondrement des
  bâtiments (entretien), force des armées ennemies et prix des mercenaires
  (phase C).

## Phase C1 — Sanctuaires et dieux sur la carte ✅ (d'après Zeus)

- Sanctuaires d'Odin, Thor et Freyja (4×4, uniques) bâtis par étapes : leur
  acheteur apporte bois et pierre de l'entrepôt, leurs ouvriers les
  incorporent (fondations → murs → charpente → édifice achevé, ~6 mois).
- Achevé : faveur renforcée, et le dieu vient vivre dans la cité. Il s'y
  promène régulièrement : Odin laisse de l'or aux maisons, Thor écarte le feu
  et chasse Loki, Freyja guérit les malades.
- Aide sur demande (panneau des dieux), puis délai d'attente : Odin 500 d'or,
  Thor chasse monstres et Loki, Freyja 500 de nourriture.
- Loki, dieu hostile : surgit au bord de la carte (dès l'an 3), marche sur la
  cité et détruit des bâtiments jusqu'à être repu ou chassé.
- Suite : C3 ✅ (ci-dessous).

## Phase C2 — Héros et quêtes ✅ (d'après Zeus)

- Quatre héros, chacun avec sa halle et ses exigences : Sigurd (300 habitants,
  forge, 30 armes), Brynhild (sanctuaire d'Odin, faveur d'Odin 60), Beowulf
  (halle à hydromel, 60 d'hydromel, 8 notables), Ragnar (450 habitants, halle
  des guerriers, 60 armes). La fiche de la halle coche chaque condition.
- Arrivé, le héros reste et court abattre les monstres et chasser Loki.
- Quêtes : un dieu demande d'envoyer tel héros avant une date limite ; il part
  60 jours et revient avec 800 d'or et +40 de faveur. Délai dépassé : −30.

## Jalon 2 — Les dieux d'Asgard ✅ (première version)

- Temples d'Odin, Thor et Freyja ; faveur qui s'érode, fêtes, bénédictions et colères.
- Monstres : géant du givre (hiver), draugr, loup de Fenrir ; défense par la garde
  et la salle des guerriers ; Thor foudroie les monstres quand sa faveur est haute.
- Scénario « Le Fjord des Origines » : 5 objectifs, victoire et défaite.
- Reste à faire : Loki, héros, palissades, plusieurs scénarios.

## Jalon 3 — Le monde (en cours, voir phase D)

- ✅ D1 : carte du monde et commerce par routes.
- ✅ D2 : relations, demandes et cadeaux entre cités ; pillards venus de Jomsborg.
- ✅ D3 : campagne en épisodes.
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

## Phase C3 — Armée, drakkars, invasions ✅ (d'après Zeus)

- La halle des guerriers forme des huscarls (4 armes chacun, 2 ⛁ de solde par
  mois, 20 par halle). Le chantier naval (au bord de l'eau) bâtit des drakkars
  (80 de bois, 3 par chantier).
- Dès l'an 3, des pillards s'annoncent par la mer avec 60 jours de préavis.
  Leur force = 100 × √(années + 1) × difficulté (Zeus : 75 / 100 / 113 / 125 / 150 %).
  Tribut possible pour les renvoyer (2 ⛁ par point de force × 33 / 100 / 133 /
  167 / 233 %).
- Au débarquement : huscarls + drakkars + postes de garde et halles contre
  les pillards. Victoire : quelques huscarls tombent. Défaite : 40 % du trésor
  pillé, 4 bâtiments incendiés.
- Nouveau conseiller « Armée ».
- Équilibrage (cité de référence, 5 ans, graines 1, 7 et 42) : Novice, Mortel,
  Héros et Géant gagnent (le Géant doit payer des tributs) ; Ase perd, ce qui
  est voulu (un test le vérifie).

## Phase D1 — Carte du monde et routes commerciales ✅ (d'après Zeus)

- Nouveau conseiller « Monde » : carte stylisée de la mer du Nord et de la
  Baltique, 8 cités (Kaupang, Hedeby, Birka, Jorvik, Dyflin, Holmgard,
  Miklagard ; Jomsborg la rivale). Toucher une cité montre ce qu'elle achète
  et vend, à quel prix, et ce qu'il reste de son quota annuel.
- Ouvrir une route coûte de 200 ⛁ (Kaupang) à 1 500 ⛁ (Miklagard).
- Ordres de commerce par ressource : vendre au-delà d'un seuil, ou acheter
  jusqu'à un seuil. Le comptoir passe par les routes ouvertes, meilleur prix
  d'abord, dans la limite de sa capacité mensuelle.
- Fin de la vente automatique de tout surplus : sans route ni ordre, rien ne se vend.
  La route de Kaupang (marché voisin) est ouverte dès le début de la partie.
- Difficulté : prix de vente × 110 % (Novice) … 70 % (Ase).
- Équilibrage (cité de référence, 5 ans, graines 1, 7 et 42) : Novice, Mortel,
  Héros et Géant gagnent ; Ase n'est jamais gagné (test automatique).

## Route d'entrée, prix affichés, vitesse ✅

- Chaque carte commence avec une route qui vient du bord est (poteau à
  bannière verte) et repart par un autre bord (bannière rouge). Les colons et
  les marchands arrivent par l'entrée en suivant les chemins ; les émigrants
  partent par la sortie. Une maison non reliée à cette route ne reçoit pas de colons.
- L'écran « Monde » affiche le prix réellement payé (difficulté comprise).
- Vitesse : 50 % par défaut = l'ancienne vitesse 10 % (personnages bien plus lents).
- Équilibrage laissé aux vraies parties : la cité de référence ne gagne pas
  forcément au Géant ; seul le Mortel doit prospérer et Ase ne doit pas être gagné.

## Phase D2 — Diplomatie ✅ (d'après Zeus)

- Chaque cité a une relation (0–100) : amie 60, neutre 40, rivale 10 au départ,
  qui revient doucement vers ce niveau chaque mois.
- Demandes : une cité demande 30 à 120 d'une marchandise sous 120 jours.
  Livrée : or (2 × le prix) et +15 de relation. Ignorée : −12.
- Cadeau : 250 ⛁ = +10 de relation.
- En dessous de 30, impossible d'ouvrir une route. À 80 : cité alliée, qui
  envoie des guerriers (force 50) quand les pillards débarquent.
- Les pillards viennent de Jomsborg. Tribut : +10 ; raid repoussé : −5.
  À 50, Jomsborg est apaisée et ne lance plus de raids.

## Phase D3 — Campagne « La saga du fjord » ✅

- Menu principal → « Campagne » : 5 épisodes, chacun débloqué par la victoire
  du précédent (progression gardée dans le navigateur), « Épisode suivant »
  proposé à la victoire. La partie libre « Le Fjord des Origines » reste.
- 1. Les premiers foyers (sans menace) · 2. Les routes de la mer (3 routes,
     monstres dès l'an 2) · 3. La faveur d'Asgard (sanctuaire d'Odin, quête,
     Loki dès l'an 2) · 4. Les voiles de Jomsborg (2 raids repoussés, une cité
     alliée) · 5. Le trône du jarl (600 habitants, demeures de jarl, 5 routes,
     15 000 ⛁, toutes les menaces).
- Nouveaux objectifs : routes ouvertes, cités alliées, invasions repoussées,
  quêtes réussies ; un sanctuaire ne compte qu'achevé.
- Cité de référence : épisodes 1 à 3 gagnés ; 4 et 5 à éprouver en vraie partie.

## Rotation de la carte et des bâtiments ✅

- Boutons ⟲ ⟳ en haut (touches Q et E) : la carte tourne par quarts de tour,
  sol, bâtiments, personnages, clic et minicarte compris.
- Bouton 🏠↻ (touche R) : le prochain bâtiment est posé tourné d'un quart de
  tour ; une flèche jaune montre sa façade. Simple affichage, sans effet sur
  la simulation.
- Dessin par le code : murs et toits recalculés selon l'angle ; les détails
  tracés sur une face qui tourne le dos sont retirés, les morceaux retriés.
- Images : faces `@east`, `@north`, `@west` utilisées si elles existent,
  sinon la face de base.

## Effondrement et barrages routiers ✅

- Les bâtiments s'usent chaque jour (`collapseRisk`, même réglage de difficulté que le feu) ; à 100 %, ils s'effondrent (maisons vides comprises). Le veilleur du guet entretient en passant, comme le bureau d'entretien de Zeus.
- Alerte à 75 %, conseiller, ligne « Usure » dans la fiche, vue « Usure (effondrement) ».
- Barrage routier (outil 🚧, 8 pièces selon la difficulté) : posé sur un chemin, il renvoie les marcheurs errants ; porteurs et trajets fixés passent. Un second clic le retire.

## Culture en trois piliers ✅

- Comme dans Zeus : une école forme des élèves qui marchent jusqu'au lieu de spectacle (sans servir en chemin, en passant les barrages) ; le lieu envoie ensuite ses artistes dans le quartier.
- Sagesse et lois : école des runes → pierre du Thing. Sagas et musique : école des skaldes → halle des sagas. Jeux : cour d'entraînement → champ des jeux.
- Une maison a « la culture » avec au moins 2 piliers sur 3. Nouvelle catégorie de construction « Culture » 🎭.

## Cartes plus réalistes (2D peinte) ✅

- Océan tout autour (plus de noir), côte découpée à l'ouest et au nord, falaises sur les bords en terre ferme.
- Chaîne de montagnes enneigées au nord-est, parfois un volcan fumant ; rivière qui en descend jusqu'à la mer, cascades au pied des montagnes.
- Prés fertiles le long de l'eau (constructibles, très fleuris), bosquets de bouleaux parmi les sapins.
- Prompts d'images ajoutés : pré, montagne, volcan, bouleaux (`art/PROMPTS.md`).

## Musique, ruines, finitions ✅

- Musique générée par le navigateur (bourdon, lyre en ré dorien, tambour) et bruitages : cor d'alerte (pillards, monstres), éboulement, incendie, fanfare (sanctuaire, victoire), « toc » de construction. Bouton 🎵 pour couper (mémorisé).
- Ruines après un incendie (poutres calcinées) ou un effondrement (pierres) : comme dans Zeus, elles restent et bloquent la construction jusqu'à ce qu'on les déblaie (outil Démolir, 5 pièces selon la difficulté).
- Fumée des cheminées et paniers du marché suivent l'orientation du bâtiment.

## Combats visibles ✅

- Pendant l'alerte, les drakkars des pillards approchent du rivage le plus proche de la cité.
- Au débarquement, une vraie mêlée : un combattant par tranche de 15 de puissance, chacun avec ses points de vie ; à chaque échange (2 ticks), chacun frappe un ennemi au hasard. Les soldats tombent un par un selon les coups reçus, et c'est la mêlée qui décide de l'issue (huscarls perdus = défenseurs réellement tombés).
- Développement : `?demo=60&raid=1` (flotte dans 3 jours) ou `&raid=battle` (débarquement immédiat, vue au milieu de la mêlée).

## Nouveau contenu et armée à l'étranger (décembre 2026)

- **Tyr**, dieu de la guerre et du serment : temple et sanctuaire ; favorable, il envoie des guerriers à la garnison ; l'aide du sanctuaire donne 10 huscarls.
- **Serpent de mer** : nouveau monstre.
- **Chèvrerie** (nourriture toute l'année, moitié en hiver, sans champ) et **verger d'Idunn** (beaucoup en été, rien en hiver, embellit).
- **Torg**, la grande place du marché (l'agora nordique) : plus de réserve, des marchandes qui portent plus et vont plus loin.
- **Armée à l'étranger** (conseiller Monde, fiche d'une cité) : on embarque des huscarls (10 par drakkar). Le voyage dépend de la distance. La bataille se joue sur place, soldat par soldat, contre la garnison de la cité.
  - Victoire : la cité devient vassale (👑) et paie un tribut chaque mois. Une rivale vassale cesse ses raids.
  - Défaite : la relation chute et des huscarls et drakkars sont perdus.
  - Pendant l'expédition, la cité est moins défendue.
- Reste : visuels peints de ces nouveautés (prompts ajoutés dans `art/PROMPTS.md`), plus de héros et de monstres.

## Liste de décembre (points 2 à 18) ✅

- **Troupe dirigée** (🛡️) : les huscarls vont où on clique, chassent les monstres et rejoignent la mêlée.
- **Remparts** : palissade, mur de pierre, porte, tour de guet ; **pont** et **avenue** (pose en glissant).
- **Dieux** : Njord, Frigg, Heimdall, Skadi (dieux secondaires : ils n'agissent qu'une fois leur temple bâti). Chaque dieu délaissé peut envoyer son monstre ; très fâché, il vient en personne ; les dieux amis le combattent en duel.
- **Monstres** : troll, géant de feu, Nidhogg (8 en tout).
- **Élite** : domaines à 6 niveaux (armes, chevaux, festin de 3 nourritures) ; **légumes**, **haras**.
- **Torg à étals** construits à part ; entrepôts qu'on peut **vider**.
- **Appels à l'aide** des cités amies (envoyer l'armée : or et amitié ; ignorer : rancune).
- **Cours qui bougent** (vendre fait baisser, acheter fait monter) ; **routes de terre** (comptoir des caravanes) et de mer.
- **Personnages** plus animés (bras, sens de la marche, de dos) ; **voix des conseillers** (🗣️).
- **3 emplacements de sauvegarde** ; **4 nouveaux épisodes** (9 en tout) et l'objectif « soumettre des cités » ; **4 types de carte** en partie libre.
- Reste : images peintes (point 1, via Chrome), plus de héros, éditeur de cartes.

## Colères divines plus vivantes ✅

- **Caprices** : même honoré, un dieu se fâche parfois (environ 1 mois sur 7) et jette son propre sortilège : Odin pille le trésor, Thor foudroie un bâtiment, Freyja et Skadi gâtent les récoltes, Tyr fait périr des huscarls, Njord coule un drakkar, Frigg rend des foyers malades, Heimdall fait couver le feu. Parfois il lâche aussi son monstre.
- **Dieux des cités ennemies** : chaque cité vénère un dieu. Rivale ou fâchée contre nous, elle peut nous l'envoyer en personne, ou son monstre.
- **Soldats** : impuissants contre un dieu (seuls nos dieux amis l'affrontent en duel) ; contre un monstre ils ne font qu'un quart des dégâts et y perdent des hommes. Les héros restent la vraie parade.

## Carte plus belle et montagnes à cols ✅

- **Sol fondu** : les images de sol peintes se fondent entre elles (herbe dans le sable, prés dans l'herbe, roche dans l'herbe) au lieu de bords de cases nets ; le liseré des images est rogné.
- **Massifs** : un bloc de 2 × 2 cases de montagne devient un seul grand pic.
- **Chaînes de montagnes à cols** (comme dans Zeus) : une chaîne nord-sud coupe chaque carte (sauf l'archipel), percée de deux cols étroits de 2 à 3 cases, dont un sur la route d'entrée ; les hautes terres ont en plus une chaîne est-ouest avec son col. Les cols restent dégagés pour y poser une route, une porte ou une tour.

## Relief en paliers ✅

- Chaque carte a des plateaux plats reliés par des pentes d'un seul niveau (0 à 3 ou 4 selon le type ; l'archipel reste bas), niveau 0 au bord de l'eau, plus haut au pied des montagnes.
- On ne bâtit que sur un sol de niveau ; chemins, avenues, ponts et murs suivent la pente.
- Affichage : tout est surélevé selon la hauteur, les pentes à l'ombre s'assombrissent, le clic tient compte du relief.

## Terrain façon Zeus, en moderne ✅ (lots 1 et 2)

- Relief seulement autour des montagnes (la plaine reste plate), pentes rocheuses, plateaux dans les cuvettes.
- Mer continue avec hauts-fonds turquoise (glace en hiver), plages irrégulières, herbe variée, sous-bois et lisières.
- Petits détails (rochers, buissons, fleurs, troncs), oiseaux de mer, poissons, ombres de nuages, brume.
- Lumière : aube, plein jour, soir doré, nuit bleutée avec maisons éclairées (cycle de 8 minutes réelles).
- Automne : bouleaux dorés, herbe rousse.
- Reste (lot 3) : montagnes plus variées, routes qui s'usent, horizon au bord de la carte, mini-carte peinte.
