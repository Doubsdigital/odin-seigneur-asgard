# Odin face à eZeus : ce qui manque dans notre moteur

Comparaison faite le 13/12/2026 en lisant le code d'eZeus (GPL, lecture
seule, rien n'est copié) et le moteur d'Odin (`packages/core`).
Complète `etat-des-lieux-zeus.md`, qui compare les fonctionnalités du jeu.

Priorité : ★★★ se voit tout de suite en jouant · ★★ important · ★ bonus.

## 1. Déplacements des personnages

| Sujet | eZeus | Odin | Prio |
| --- | --- | --- | --- |
| Choix aux carrefours des marcheurs de service | Chaque bâtiment mémorise, à chaque carrefour, quand chaque direction a été prise ; le marcheur prend la moins récente. Le quartier est couvert de façon régulière | Hasard à chaque carrefour : certaines rues jamais servies, d'autres deux fois | ★★★ |
| Itinéraires tracés par le joueur | « Guides de patrouille » : le joueur fixe le trajet d'un marcheur, en aller simple ou aller-retour (ajout d'eZeus, absent de Zeus) | ❌ Seulement les barrages routiers | ★★ |
| Rythme de sortie | Un marcheur à la fois ; il ressort plus ou moins vite selon le personnel présent | Un marcheur à la fois ; tout ou rien : il ne sort plus du tout sous 50 % de personnel | ★★ |
| Directions | 8 directions, diagonales comprises, hors des routes | 4 directions : trajets en escalier dans l'herbe | ★★ |
| Vitesses | Différentes selon le personnage : cavaliers et chars rapides, malades lents | Même vitesse pour tous | ★ |
| Retour au bâtiment | Plus court chemin, en évitant les barrages | Pareil | ✅ |

## 2. Transport des marchandises

| Sujet | eZeus | Odin | Prio |
| --- | --- | --- | --- |
| Porteurs | Charrettes (4 unités, remorque, âne pour certaines charges) | Porteurs à pied | ★ |
| Ordre « aller chercher » d'un entrepôt | L'entrepôt envoie ses charrettes chercher une ressource dans les autres entrepôts | ❌ | ★★★ |
| Ordre « vider » | De vraies charrettes font le trajet | Le stock passe d'un entrepôt à l'autre sans personne sur la route | ★★ |
| Accepter / refuser | ✅ | ✅ | — |

## 3. Incendies et catastrophes

| Sujet | eZeus | Odin | Prio |
| --- | --- | --- | --- |
| Incendie | Le feu dure, se propage aux voisins, et les veilleurs accourent pour l'éteindre | Le bâtiment disparaît d'un coup quand le risque atteint 100 | ★★ |
| Catastrophes | Séisme, raz-de-marée, glissement de terrain, lave, terres englouties | ❌ (seuls les dieux en colère frappent) | ★ |
| Malades et mécontents visibles | Ils sortent dans les rues | Chiffres dans les maisons seulement | ★ |

## 4. Animaux et nature

| Sujet | eZeus | Odin | Prio |
| --- | --- | --- | --- |
| Troupeaux | Moutons, chèvres et bœufs qui paissent, menés par des bergers | Bergerie et chèvrerie sans animaux sur la carte | ★★ |
| Bêtes sauvages | Cerfs, sangliers, loups (qui attaquent les passants) | Cerfs seulement | ★ |
| Forêts | Repoussent | Repoussent (souches → arbres) | ✅ |

## 5. Mer

| Sujet | eZeus | Odin | Prio |
| --- | --- | --- | --- |
| Bateaux sur la carte | Pêche, commerce, trirèmes, débarquements ennemis | ❌ Aucun bateau ne navigue | ★★ |

## 6. Déjà au niveau (rien à faire)

Habitat et paliers de maisons, emploi et recrutement, marchés et étals,
greniers et entrepôts (accepter / refuser), attrait, usure et effondrement,
barrages routiers, murs et tours, dieux, quêtes, héros, monstres, armée
soldat par soldat, cités étrangères, commerce, vassaux, campagne,
sauvegardes, difficulté.

## Ordre conseillé

1. Carrefours « direction la moins récente » (petit changement, gros effet).
2. Ordre « aller chercher » des entrepôts, et charrettes visibles pour « vider ».
3. Marche en 8 directions hors des routes.
4. Sortie des marcheurs proportionnelle au personnel.
5. Incendies qui durent, se propagent et s'éteignent.
6. Troupeaux, bateaux, guides de patrouille.
