# 🌱 Mon Potager Familial

Application Android pour gérer un potager et un verger familial (5 personnes par défaut) en visant l'autosuffisance toute l'année.

## Fonctions

- **Calendrier annuel** des semis (sous abri / pleine terre), plantations, récoltes, tailles et greffes : 50 légumes, aromates et fleurs compagnes (32 légumes, 11 aromates, 7 compagnes), 16 arbres et petits fruitiers.
- **Détail mois par mois** : potager, verger, sol et fertilisation, traitements naturels, entretien.
- **Lune** : phase, lune montante/descendante, jours racine/feuille/fleur/fruit, nœuds lunaires à éviter, jours favorables par action (semis, plantation, taille, greffe, récolte, compost).
- **Plan d'autosuffisance** : kg/an, surface et nombre de pieds pour 5 personnes (réglable), répartition en 4 zones de rotation, jardin type en un clic.
- **Fiches imprimables** (légume, fruitier, mois en cours, calendrier de l'année, plan d'autosuffisance) via l'impression Android (imprimante ou PDF).
- **Relations entre plantes** : bons et mauvais voisins pour chaque culture (32 légumes, 11 aromates, 7 fleurs et plantes compagnes, 16 fruitiers), explications, tableau imprimable, vérificateur « peut-on les planter ensemble ? » et avertissement dans le jardin virtuel quand deux cultures d'une même planche s'entendent mal.
- **Permaculture** : éthique, 12 principes, zones 0 à 5, secteurs, conception, 8 guildes (pommier, trois sœurs, tomate, choux, fraisier…), plantes de service, conseils mensuels, et un **jardin permaculture type** généré en un clic.
- **13 plans de fabrication** imprimables : composteur 3 bacs, butte lasagne, spirale aromatique, carré surélevé, oya, récupérateur d'eau, hôtel à insectes, nichoir, tipi, châssis, lombricomposteur, mare, haie fruitière.
- **Fertilisation et traitements naturels** : 30 parasites et maladies avec prévention et remèdes, recettes (prêle, savon noir, lait, bicarbonate…), rotation, associations, engrais verts.
- **Jardin virtuel** : jardins, planches, cultures avec dates de semis/plantation, plan dessiné, tâches calculées (éclaircir, butter, arroser, récolter, tailler).
- **Alertes quotidiennes** (notifications locales) : tâches du jour + conseil de saison + infos lunaires, à l'heure choisie.

> Le calendrier suit un climat tempéré/océanique (France). Le jardinage lunaire est une tradition dont l'effet n'est pas démontré scientifiquement : la saison reste la référence, la lune est un repère complémentaire. Les calculs lunaires sont approchés.

## Obtenir l'APK avec GitHub (sans installer Android Studio)

1. Créez un dépôt GitHub vide, puis envoyez-y le contenu de ce dossier :
   ```bash
   git init -b main
   git add .
   git commit -m "Mon Potager Familial"
   git remote add origin https://github.com/VOTRE-COMPTE/potager-familial.git
   git push -u origin main
   ```
2. Ouvrez l'onglet **Actions** du dépôt : le workflow « Construire l'APK Android » démarre (environ 8 minutes).
3. À la fin, ouvrez l'exécution et téléchargez l'artefact **mon-potager-familial-apk** (fichier `.apk`).
4. Copiez l'APK sur le téléphone et installez-le (autoriser « Installer des applications inconnues »).

Pour publier une version téléchargeable depuis l'onglet *Releases* : `git tag v1.0.0 && git push --tags`.

L'APK produit est en mode *debug* (installable directement, non destiné au Play Store). Pour le Play Store, il faudra signer une version *release*.

## Développement

```bash
npm install
npm i --no-save jsdom   # facultatif : test d'interface
npm test                # données, relations, lune, tâches, rendu de l'interface
node scripts/build-single.js   # génère potager-autonome.html (un seul fichier)
```

L'application est en HTML/CSS/JavaScript simple dans `www/` (aucun bundler). Pour la voir dans un navigateur : `npx serve www`.

Compiler en local (Android Studio ou JDK 21 + SDK Android) :

```bash
npx cap add android
cp -r android-overrides/. android/
node scripts/patch-android.js
npx @capacitor/assets generate --android
npx cap sync android
cd android && ./gradlew assembleDebug
```

## Structure

| Dossier / fichier | Rôle |
|---|---|
| `www/js/data-*.js` | Données : légumes, fruitiers, relations de voisinage (`data-relations.js`), permaculture et plans (`data-perma.js`), mois, soins naturels |
| `www/js/implantation.js` | Dispositions (rang, quinconce, tipi, palissade, poquet, volée, bordure), espacements, calcul du nombre de plants, plantes voisines recommandées |
| `www/js/irrigation.js` | Arrosage : choix classique / goutte-à-goutte / oyas, nombre, taille et emplacements calculés |
| `www/js/schemas*.js` | Schémas SVG 2D/3D des plans de fabrication et plan de chaque planche |
| `www/js/data-graines.js`, `data-conserv.js` | Germination, boutures, graines ; conservation des récoltes (méthodes, recettes, par légume) |
| `www/js/moon.js` | Calculs lunaires |
| `www/js/logic.js` | Calendrier, besoins du foyer, tâches du jardin virtuel |
| `www/js/notif.js` | Alertes quotidiennes (Capacitor Local Notifications) |
| `www/js/views*.js`, `app.js` | Interface (jardin, planches, impression, guides) |
| `android-overrides/` | Plugin d'impression Android (copié dans le projet généré) |
| `.github/workflows/android.yml` | Construction automatique de l'APK |

## Jardin virtuel : planches, implantation, arrosage

- Chaque planche est modifiable (nom, largeur, longueur) et le plan est redessiné. Le jardin aussi.
- Pour chaque culture : disposition (rangs, quinconce, tipi, palissade, poquet, volée, bordure), espacements en cm et longueur de la zone. Le nombre de plants est calculé (ex. pommes de terre à 35 cm sur le rang et 65 cm entre rangs) et les zones d'espace sont dessinées.
- L'application propose les plantes qui s'entendent avec celles de la planche, ajoutables d'un geste.
- Arrosage : case à cocher oyas, goutte-à-goutte ou classique (ou recommandation automatique). Nombre, taille et position des oyas, lignes et goutteurs, durées, matériel sont calculés et dessinés. Ce sont des repères à ajuster.
- Impression d'une planche ou de tout le jardin : plan, récapitulatif, recommandations, arrosage.
- Jardin type : le nombre de personnes se choisit à la création.

## Modifier les données

Les dates de semis, plantation et récolte sont dans `www/js/data-crops.js` et `data-fruits.js` (mois de 1 à 12). Adaptez-les à votre région (gelées plus tardives, climat plus chaud…) puis poussez sur GitHub : l'APK est reconstruit automatiquement.

## Alertes : à savoir

Les notifications des 60 prochains jours sont reprogrammées à chaque ouverture de l'application. Ouvrez-la au moins une fois par mois. Sur certains téléphones, désactivez l'optimisation de batterie pour l'application si les alertes tardent.

## Nouveautés

- **Endives**, **rotation des cultures par année** (sélecteur d'année dans le jardin, alerte si la même famille revient trop tôt) et **allées** réglables (30 à 200 cm) dessinées sur le plan.
- **Cultures verticales** : pyramide de fraisiers, totem (tour de culture), espalier, plan des allées, avec plans 3D / 2D cotés, matériel et étapes ; détail de construction du carré surélevé (pièces à débiter).
- **➕ Ajouter une plante ou une fleur** (onglet Fiches) : la fiche, le calendrier, les calculs et les associations (bons / mauvais voisins) sont créés automatiquement.
- **🧩 Composer mon jardin** (onglet Mon jardin) : choisissez les plantes et le nombre de personnes ; planches, dispositions, rotation, associations, allées et fleurs bénéfiques sont calculés.

## Mise à jour automatique

À chaque compilation, GitHub Actions publie l'APK dans la release « apk-latest » avec un numéro de version (build). Au lancement (au plus toutes les 6 h), l'application compare ce numéro et affiche un bandeau « Nouvelle version disponible » avec un bouton Télécharger. Android demande ensuite de confirmer l'installation (une installation 100 % silencieuse n'est pas permise hors Google Play) ; les données sont conservées car toutes les versions sont signées avec la même clé (`android-overrides/potager.keystore.b64`, clé de l'application, non secrète).
Si vous copiez le projet sous un autre nom de dépôt GitHub, modifiez `REPO` dans `www/js/update.js`.
**Important** : si vous avez déjà installé une ancienne version signée avec une autre clé, désinstallez-la une fois avant d'installer la nouvelle (pensez à utiliser « Copier mes données » dans les réglages avant).

## Mac, PC, iPhone et iPad (version web installable)

L'application existe aussi en version web (PWA), qui fonctionne sur Mac, PC Windows/Linux, iPhone et iPad, y compris sans internet une fois ouverte.

1. Dans le dépôt GitHub : **Settings > Pages > Source : GitHub Actions**. Le workflow « Publier la version web » met le site en ligne à chaque envoi de fichiers : `https://beromac.github.io/Jardin/`.
2. **iPhone / iPad** : ouvrir l'adresse dans Safari, bouton Partager, **Sur l'écran d'accueil**.
3. **Mac** : Safari (macOS Sonoma et plus) > Fichier > **Ajouter au Dock**, ou Chrome/Edge > icône « Installer ».
4. **PC** : Chrome ou Edge > icône « Installer » dans la barre d'adresse, ou simplement ouvrir l'adresse dans le navigateur.
5. Sans internet ni GitHub Pages : ouvrir le fichier `potager-autonome.html` dans n'importe quel navigateur (les données restent dans ce navigateur).

Limites : sur ordinateur et iPhone, l'alerte du jour s'affiche à l'ouverture de l'application (les navigateurs ne permettent pas de programmer des notifications quand l'application est fermée) ; la version web se met à jour toute seule à chaque ouverture avec internet ; l'APK Android (alertes programmées) reste la version la plus complète sur téléphone Android. Une vraie application iOS dans l'App Store demande un Mac, Xcode et un compte Apple Developer payant.

## Créer son jardin : forme, dimensions, planches ou carrés

« Créer mon jardin » (ou « Composer mon jardin ») demande la forme du terrain (rectangle, rond/ovale, ou dessiné point par point), ses dimensions, le type d'aménagement (planches, carrés de 1,2 m, panaché, ou « l'appli me propose » qui compare les trois sur votre terrain) et les plantes. Les planches et carrés sont placés automatiquement dans la forme, avec les allées ; si le terrain est trop petit, les quantités sont adaptées (case à décocher) ou les éléments sans place sont signalés en rouge sous le plan.

## Aquaculture et hydroculture (modules eau)

- **Jardin › 💧 Eau** : ajoutez des modules (bassin à poissons, aquaponie à bac média, hydroponie NFT, bac à radeau, Kratky, tour verticale) qui se placent automatiquement dans le terrain avec les planches et les carrés. Chaque module a sa fiche, son schéma, ses plants, son entretien et un lien vers son plan de fabrication.
- **Créer / composer mon jardin › 4. Eau** : cochez des modules (ou « l’appli me propose ») ; les salades et herbes choisies y sont placées au lieu des planches.
- **Soins › 💧 Aquaculture et hydroculture** : guide complet (cycle de l’azote, paramètres, poissons, plantes, saisons, sécurité, réglementation).
- **Perma › plans de fabrication** : 6 nouveaux plans cotés avec schémas 2D/3D.
- Les chiffres sont des ordres de grandeur ; vérifiez la réglementation locale avant d’empoissonner un bassin.

## Styles de culture de la permaculture

Dans **Composer / Créer mon jardin › 4. Styles de culture** (et dans Mon jardin › ➕ Ajouter un style ou un module eau) : spirale aromatique, butte en lasagne, pyramide de fraisiers, totem, tipi à grimpants, mare. Ils se placent avec les planches et carrés, reprennent les plans de l’onglet Perma, et reçoivent les plantes choisies qui leur conviennent.

## Planning du jardin

À la création du jardin, choisissez le **mois de départ**. Les semis et plantations commencent à partir de ce mois et l’application génère un **planning** (📋 dans Mon jardin, imprimable) : tracé du terrain, préparation du sol, construction des planches, carrés, styles et modules, arrosage, puis semis, plantations, soins et premières récoltes mois par mois, avec cases à cocher.

## Tisanes et infusions

Nouvelles plantes (camomille, verveine citronnelle, mélisse, monarde, agastache, hysope, mauve, stévia) et un guide dans **Soins › 🍵 Tisanes** : récolte, séchage, conservation, préparation, fiche par plante avec précautions, et recettes de mélanges, sirops et thés glacés.

## Avant le départ du jardin : semis et germination

Le planning propose, **avant** la date de départ, les tâches de préparation des plants : semis sous abri (avec le nombre de semaines avant plantation propre à chaque plante), vérification de la levée, repiquage en godet, endurcissement des plants, pré-germination des pommes de terre et des slips de patate douce. Si une date idéale est déjà passée, la tâche est placée à aujourd’hui avec un avertissement. Le guide **Soins › Graines › Germination** détaille les méthodes avec schémas (rétro-planning, test de germination, semis, repiquage, endurcissement).

## Engrais verts sur les planches vides

Une planche sans culture pour l’année affichée propose des engrais verts (phacélie, moutarde, sarrasin, trèfle, seigle-vesce, fèverole) avec la date de semis possible. En choisir un le matérialise : fiche de la planche, plan du jardin (vert clair) et tâches du planning (semis, contrôle de la levée, fauche). Le bouton « Proposer » du jardin en place un sur toutes les planches vides.

## Nombre de plants au goût

Sur chaque culture, les boutons − et ＋ ajoutent ou retirent un plant ; la fiche de la culture permet aussi de saisir un nombre précis. La zone de la plante est recalculée et la planche est allongée si besoin.

## 🩺 Me soigner (Jardiner au naturel)
Nouvel onglet à côté de Tisanes : règles de sécurité, tableau « petits maux → plantes », ~14 plantes médicinales (partie utilisée, récolte, conservation, préparation, précautions), 8 préparations (infusion, macération à froid, décoction, sirop, macérat huileux, baume, cataplasme, inhalation/gargarisme), 10 recettes et un schéma. 4 plantes ajoutées au catalogue : guimauve, plantain, échinacée, achillée. Usages traditionnels : ne remplace pas un avis médical.

### Jardin médicinal
Dans Mon jardin : bouton « 🩺 Créer mon jardin médicinal ». Même formulaire que « Créer mon jardin » (forme, dimensions, planches/carrés/styles, mois de départ, planning), mais avec les seules plantes médicinales et de tisane, déjà cochées ; l'appli place les planches et génère le planning.

### Engrais vert sur le plan de la planche
Quand un engrais vert est choisi pour une planche vide, il est dessiné directement dans le plan de la planche (sol vert, touffes, étiquette « Engrais vert : … »), en plus du plan du jardin.

### Paillage des planches vides
Sur une planche vide, en plus des engrais verts (ou quand leur saison est passée), 5 paillages au choix : paille, feuilles mortes, BRF, tonte séchée, carton + compost. Le paillage est dessiné sur le plan de la planche et du jardin, avec épaisseur conseillée, et une tâche est ajoutée au planning.

## 🍎 Mon verger, 🏠 Sous serres, types de jardin
- **Mon jardin** a trois onglets : 🥕 Potager, 🍎 Mon verger (arbres comptés, kg attendus, besoin du foyer, tâches du mois, pollinisation, haies/espaliers/vergers mélangés) et 🏠 Sous serres (tunnel maraîcher, serre adossée, châssis froid, calendrier sous abri, conseils).
- **Générer un jardin type pour x personnes** : cases Potager / Verger / Serres, seules ou combinées.
- **Créer mon jardin** : cases « Type de jardin » cumulables (potager, médicinal, verger, serres) qui cochent les plantes et structures correspondantes ; les arbres fruitiers se placent en haie (cordons, vigne, petits fruits), espalier ou verger mélangé avec plantes compagnes.
- **Engrais vert** proposé d'après la rotation (famille de la culture de l'an passé et de la suivante).
- **Plans** : nichoir semi-ouvert, nid d'hirondelle, gîte à chauves-souris, abri à hérisson, gîte à coccinelles, refuge à crapauds, tunnel maraîcher, serre adossée.

## 📚 Fiches de plantes médicinales (178)
Les 178 fiches du document « fiches plantes illustrées » sont intégrées (Soins › 🩺 Me soigner › « Toutes les fiches ») : recherche, filtre (au jardin, en pot, arbuste, fruitier, grand arbre, spontanée, non cultivable), culture, reproduction, récolte, conservation, composition, usages et précautions. Les 101 plantes cultivables qui n'existaient pas encore deviennent des plantes du catalogue : elles apparaissent dans le choix « 🩺 Plantes médicinales » du jardin médicinal, avec leur fiche de culture et leurs dates, et le jardin automatique en choisit davantage quand le terrain est grand. Les mois de semis et de plantation de ces nouvelles plantes sont déduits automatiquement des textes des fiches : à vérifier.

## Nombre de plants par plante et alertes (Composer mon jardin)
Cochez une plante : un champ apparaît pour saisir le nombre de plants souhaité (vide = calcul automatique pour la famille). « 🔍 Calculer et vérifier » simule le jardin et affiche les alertes (ça ne rentre pas dans le terrain, trop ou trop peu de plants pour la famille, terrain trop plein ou trop vide, associations incompatibles).

## Nouvelle planche : choix du type
« ➕ Planche » propose : planche, carré potager, butte, spirale, pyramide, totem, tipi ou « autre style ». Les structures sont placées automatiquement sur le terrain.

## Jardin autonome ou jardin plaisir
Dans « Composer mon jardin », choisissez : 🌾 autonome (nourrir la famille toute l'année) ou 🥗 plaisir (légumes et fruits frais au quotidien, environ 30 % des besoins). Les surfaces, le nombre d'arbres et les alertes s'adaptent.

## Dimensions et allées à la création
« Composer mon jardin » demande les dimensions du terrain et la largeur des allées (30 à 200 cm) ; planches et plan s’adaptent.

Le choix autonome / plaisir existe aussi dans « Jardin type » ; le bilan de production est affiché dans les alertes.

Départ en cours d’année : les planches dont les cultures tombent l’année suivante reçoivent aussi des cultures d’arrière-saison (plus de carrés vides la première année).

Quantités saisies trop grandes pour le terrain : toutes les plantes sont réduites dans la même proportion.

## Partage famille
Chaque appareil garde ses propres données (localStorage) ; le service worker charge toujours la dernière version. Réglages : bouton « Envoyer le lien » et copie de secours.

## Étiquettes imprimables
Jardiner au naturel › 🏷️ Étiquettes : conserves/confitures, produits (jardin et soin), plantes du jardin. Date limite calculée selon le mode de conservation ; impression A4 à découper (3 tailles).

## Planning recto-verso
Planning du jardin › 📄 Recto-verso A4 : recto = fabrication et semis, verso = plantations et récoltes.

## Théier
Fiche culture + tisane/thé (vert et noir) pour le théier (Camellia sinensis).

Étiquettes plantes : une étiquette par plante et par planche ou carré, avec son emplacement.

## Sauvegarde par fichier
Réglages › 💾 Enregistrer un fichier de sauvegarde (partage sur téléphone, téléchargement sur ordinateur) et 📂 Charger un fichier pour restaurer sur un autre appareil.

## Matériel du jardin
Mon jardin › 🧰 Matériel : liste regroupée (quantités additionnées) et un plan par modèle, imprimable.

## Rotation automatique
Mon jardin : en passant à une année sans culture, bouton « 🔄 Générer 20xx d’après la rotation » : les planches identiques échangent leur contenu, sinon la culture est remplacée par une autre famille ; les années à venir sont proposées.

## Fin de culture
À la fin de la dernière culture de légumes d’une planche : engrais vert si la saison le permet (choisi selon la rotation), sinon compost/fumier + paillage. Tâches dans le planning et les alertes du jour ; bouton pour ajouter l’engrais vert à la planche.

## Notices de montage pas à pas + four solaire
- `notices.js` (moteur de dessin isométrique) et `notices-data.js` (contenu) : pièces à l'échelle avec lettres, quincaillerie, outils, puis une étape par schéma (en couleur : ajouté à l'étape ; en gris : déjà monté). Ajoutées à la fiche et à l'impression de : carré surélevé, composteur 3 bacs, four solaire, hôtel à insectes, nichoir mésange, châssis froid, tipi (et donc à l'onglet Matériel).
- Nouveau plan « Four solaire » (caisse isolée, bac noir, double vitrage, réflecteur) avec schéma 3D et coupe. Températures indicatives.
- `notices-data2.js` : notices pas à pas pour les nichoirs et abris (nichoir semi-ouvert, nid d'hirondelle, gîte à chauves-souris, abri à hérisson, gîte à coccinelles, abri à crapaud) et les structures du jardin (tunnel maraîcher, espalier, butte en lasagne, pyramide et totem à fraisiers, lombricomposteur, spirale aromatique, séchoir solaire).

## Planches botaniques (Me soigner)
- `botanique.js` + `botanique-data.js` : un dessin botanique original au crayon et lavis (SVG, trait tremblé, hachures, grain de papier) pour chacune des 178 plantes : la plante entière, puis 1) fleur, 2) fruit/graine/racine, 3) feuille. Il s'affiche en ouvrant une fiche (onglet Soins > plantes médicinales et « Toutes les fiches »), généré à la demande.
- Chaque planche : plante entière avec racines et feuille détachée, puis 4 cartouches (fleur, détail de la fleur ou coupe, fruit/graine/racine, feuille).
- Les dessins sont schématiques (port, forme des feuilles, type et couleur de la fleur, type de fruit) : ils aident à reconnaître le type de plante, ils ne remplacent pas une flore ni l'avis d'un spécialiste avant cueillette.
- Sous chaque dessin, la vraie photo de la plante est chargée en ligne (miniature de l'article Wikipédia, mémorisée ensuite sur l'appareil) avec lien vers la source et la licence ; hors ligne, il reste le dessin et un lien « Voir des photos » (Wikimedia Commons). L'article trouvé est une recherche sur le nom latin : à vérifier.

## Jardin fleuri
30 fleurs d'ornement (`www/js/data-fleurs.js`) : bulbes (tulipe, narcisse, jacinthe, crocus, muscari, allium, lys, glaïeul, dahlia, iris), annuelles (cosmos, zinnia, pois de senteur, pensée, coquelicot, bleuet…), vivaces et arbustes (rosier, pivoine, rudbeckia, hortensia…). Filtre « 🌷 Fleurs » dans les fiches, groupe « Jardin fleuri » dans Composer mon jardin (massifs sur planches dédiées), calendrier de plantation/floraison, avertissement toxicité.

## Collecteurs d'eau de pluie
Plans + notices pas à pas, avec liste « à acheter » et prix indicatifs : baril 200 L, cuve IBC 1000 L, batterie de cuves, récupérateur sur gouttière (kit), citerne enterrée. Calcul : 1 mm de pluie sur 1 m² de toit = 1 litre. (`www/js/notices-data3.js`)

## Placement des cultures, économies d'eau, goutte-à-goutte par gravité, tunnel végétal
- **Intercalé** : basilic, œillet d'Inde, capucine… sont placés entre les pieds de la culture voisine (tomates…) au lieu du bord de planche ; réglable culture par culture (disposition « Intercalé » ou « En bordure »).
- **Centré** : une culture trop volumineuse pour sa zone (courgette dans un carré de 1,2 m) est placée au centre, compagnes en cercle autour.
- **Paillage et économies d'eau** par planche (écran 💧 Arrosage), selon les cultures.
- Plans + notices : **Goutte-à-goutte par gravité** (sans eau courante) et **Tunnel végétal** (`notices-data4.js`).

## Hors ligne et associations
- Service worker v3 : tous les fichiers sont mis en cache à l'installation ; l'appli démarre sans réseau (cache d'abord, mise à jour discrète en ligne). L'APK embarque déjà tout. Seules options en ligne : photos Wikipédia (délai 6 s puis dessin) et recherche de mise à jour.
- Associations : en plus de la table explicite, des règles déduites (familles botaniques, aromates et fleurs compagnes) complètent les voisins pour les plantes peu documentées.

## Sélection respectée, compatibilité, récolte visée, lentille
- Le jardin automatique n'ajoute plus de cultures par défaut (choux, salades…) si vous avez coché vos propres légumes ; décocher/cocher un « type de jardin » ne touche plus à vos autres choix.
- Ajout d'une culture : ⭐ = compatible avec la planche, ⛔ = à éviter, case « ne proposer que les plantes compatibles ».
- Toucher une planche sur le plan du jardin fait défiler jusqu'à sa fiche.
- « 🎯 Je veux déjà récolter à partir de [mois] » : les dates de semis/plantation sont calculées en remontant la durée de culture.
- Lentille ajoutée (fiche, calendrier, voisins, conservation).

## Serres modifiables et haies fruitières en limite
- ✏️ sur une serre, une haie ou une structure : nom, largeur, longueur, plantes (nombre, retrait) et ajout d'une plante par liste déroulante : ⭐ adaptée au style de serre, 🤝 s'associe bien avec les plantes déjà présentes, ⛔ à éviter (`www/js/haies.js`).
- Onglet Mon verger › « 🌿 Haie en limite du potager » : choisir les côtés (N/E/S/O) et les espèces (framboisier, cassissier, groseillier, myrtillier, noisetier, pommier…). La haie est posée le long du bord du terrain, les plants sont répartis selon leur espacement, et les planches se placent à l'intérieur (`Shape.place`).

## Tout est tactile et modifiable
- Toucher une planche, un carré, une serre, une haie ou tout autre module sur le plan ouvre sa fiche (en changeant d'onglet si besoin).
- Toucher une culture (ligne de planche ou plante d'un module) ouvre directement sa modification.
- Quel que soit le style (serre, spirale, tipi, butte, hydroponie…), on peut changer la taille et ajouter ou retirer n'importe quelle plante ; ⭐ = adaptée au style, 🤝 / ⛔ = voisinage.

## Haies : plusieurs côtés, plusieurs rangs
Le formulaire « 🌿 Haies en limite du potager » propose, pour chaque côté (N/E/S/O) : coché ou non, espèces propres à ce côté, 1 à 3 haies parallèles. Les haies d'un même côté s'empilent le long du bord.

## Fiche depuis internet ou à la main
Dans « Ajouter une plante / un arbre » : bouton « 🌐 Remplir depuis internet » (Wikipédia, en ligne) qui pré-remplit famille, type, mois de semis / plantation / récolte, écart, hauteur et conseil ; tout reste modifiable, et le formulaire manuel fonctionne hors ligne (`www/js/webfiche.js`).

## Outils illustrés
`www/js/outils.js` : 40 outils avec schéma SVG, usage et prix indicatif. Affichés dans chaque fiche de plante/arbre (« 🧰 Outils à utiliser »), dans chaque structure (« Outils pour ce style ») et, pour tout le jardin, dans l'onglet Matériel (cases « je l'ai », conseils d'entretien des outils).

## GitHub Pages
Activer une fois : Settings › Pages › Source : « GitHub Actions ». Sans cela l'étape « deploy » affiche « Get Pages site failed / Not Found » (sans gravité pour l'APK).

## Si l'adresse web n'affiche que ce README
Pages est réglé sur « Deploy from a branch » : un `index.html` à la racine redirige maintenant vers `www/`. Réglage recommandé : Settings › Pages › Source : **GitHub Actions** (l'appli s'ouvre alors directement à la racine).

## Biochar, nombre de fleurs/aromates, prévisionnel des semis

- **Biochar** : fiche dans les conseils d'engrais (fabrication, chargement obligatoire, doses, précautions) et plan « Biochar en fosse conique » (onglet Fabriquer) avec notice pas à pas et vue 3D.
- **Nombre de fleurs / aromates** : dans la fiche d'une culture en bordure ou intercalée, le champ « Nombre » et les boutons − / ＋ permettent de choisir combien de plants mettre. En intercalé, le maximum dépend du nombre de pieds voisins.
- **Planning › Semis prévus** : tous les semis (sous abri, en place) et plantations de vos planches et structures, classés par mois, avec planche, nombre de plants, graines à prévoir, première récolte, et la liste « Graines à prévoir ». Impression possible.

## Mise à jour : semis cochables, matériel complet, haies du verger

- **Semis dans les tâches** : tous les semis (sous abri, en place) et plantations, y compris ceux des serres et structures, apparaissent dans le Planning › Tâches et se cochent. Les fleurs et aromates qu'on peut faire germer soi-même ont leur semis sous abri (« à faire germer vous-même »). L'onglet « Semis prévus » garde le récapitulatif par parcelle et la liste des graines.
- **Matériel** : les planches en pleine terre ont maintenant une liste de bois (planches et piquets à la bonne longueur) et un plan avec notice illustrée. Toutes les structures (haie, verger, serre adossée, mare, oya, allées, bassin, aquaponie, hydroponie NFT/DWC/Kratky/tour) ont leur notice pas à pas avec vue 3D, comme les carrés.
- **Haies fruitières** : schéma réel vu de dessus (espèces choisies, distances entre plants, fleurs bénéfiques à 40 cm), choix des fleurs dans les formulaires, guide de culture et de taille espèce par espèce, et rappels (taille, récolte, paillage, compost, pucerons, semis des fleurs). Les rappels s'appliquent aussi aux vergers et palissages.
- **Mise à jour de l'application web** : le cache hors ligne essaie d'abord le réseau (3 s), puis le cache : une nouvelle version s'affiche dès la prochaine ouverture.

## Schémas de taille par plante

Fiche de chaque arbre ou petit fruit (pommier, poirier, cerisier, pêcher, abricotier, prunier, figuier, noyer, noisetier, kiwi, vigne, framboisier, cassissier, groseillier, myrtillier, fraisier, agrumes) : calendrier de taille et 2 à 8 schémas pas à pas (plantation, formation, arbre adulte, taille d'été) qui montrent ce qu'on garde, ce qu'on coupe et quand. Accessibles aussi depuis les cartes du verger (haies, vergers, palissages) par « ✂️ Schémas de taille détaillés ».

## Gros plans de taille et suivi des graines

- **Gros plans réalistes** (17 planches) : rameau avec écorce, bourgeons à bois / à fruits, sécateur, loupes, repères de coupe, pour le pommier, poirier, pêcher, cerisier, prunier, abricotier, vigne (baguette, œil, nœud), framboisier, cassis, groseillier, myrtillier, fraisier, figuier, noisetier, kiwi. Ils s'affichent en tête des schémas de taille de chaque espèce.
- **Graines** : dans Planning › Semis prévus, une case « j'ai déjà ces graines » par variété ; le reste forme la liste « À commander ».

- **Rappels du jour** : les semis (sous abri et en place) et plantations du planning apparaissent aussi dans l'écran « Aujourd'hui » et dans les notifications, avec une case à cocher (retards de 3 semaines inclus).

## 🪱 Lombricompost
- Sur chaque carte de planche : « Lombricompost : non / N postes » avec boutons Ajouter / Retirer et + / −, et un bouton « Guide et fabrication ».
- Guide d'entretien (ce qu'on donne / à éviter, humidité, température, récolte, problèmes, usage) et deux fiches de fabrication avec schéma 3D : **lombricomposteur à bacs gigognes** et **poste de lombricompost enterré dans la planche** (Perma › Fabriquer).
- Rappels dans « Aujourd'hui » et le planning pour les planches concernées : nourrir les vers, vider le compost mûr (avril, octobre), ombrager (juin), protéger (novembre).

## Planning des anciens jardins
- La « préparation du jardin » est recalculée à la volée pour les jardins créés avec une ancienne version (date de départ connue).
- La préparation / construction (délimiter, monter les planches, construire serres et haies, mettre en culture) est désormais toujours recalculée d'après le jardin actuel, et non figée à sa création.

## 📐 Plans détaillés (haies, vergers, treilles, planches)
- Carte de chaque haie, verger ou treille : « Plans détaillés » avec vue de dessus cotée (distances entre arbres, avertissement si trop serrés), coupe transversale (limite de propriété, poteaux, fils, paillage, fleurs, allée), vue de face, coupe du trou de plantation, matériel chiffré et ordre des travaux.
- Carte de chaque planche ou carré : plan coté (tronçons, nombre de plants, espacements), coupe, vue de face selon la disposition (rang, tipi, palissade, poquet), matériel et ordre des travaux.

## 🩺 Jardin médicinal
- Nouveau type de culture dans « Nouvelle planche » : une planche médicinale préremplie de plantes faciles, avec dates de semis ou de plantation.

## 🪱 Lombricompost : calcul automatique
- Nombre de postes conseillé par planche (1 pour 2 à 4 m²) et position calculée d'après vos cultures ; modifiables (📍 Positions, plan avec zones d'action de 1 m, bouton « Recalculer »).
- Fiches de fabrication enrichies : coupe, perçage du seau, coupe et perçage des bacs.

## 🏷️ Étiquettes de graines
- Bouton dans Planning › Semis prévus, dans Étiquettes et sur chaque fiche plante : calendrier annuel (abri, en place, plantation, récolte) et infos clés ; choix des plantes, de la taille et du nombre d'exemplaires.

## 🏷️ Étiquettes : variété et mise en page
- Champ **variété** pour chaque plante (mémorisé) : elle s'affiche sur l'étiquette de graines et préremplit les étiquettes de plantes.
- **Mise en page** : feuille A4 (colonnes, lignes, marges haut et gauche, espacements, « commencer à l'étiquette n° », pointillés facultatifs) ou **rouleau** (une étiquette par page, largeur et hauteur au choix). Modèles usuels prédéfinis (Avery L7160/L7161/L7163/L7165, formats sans marge, Dymo, Brother, thermique) : vérifiez les valeurs sur la notice de votre marque. Les réglages sont mémorisés.

## 🌿 Variétés et durée de vie des graines
- Champ **Variété** à l'ajout ou à la modification d'une culture de planche, et pour chaque plante d'une haie, d'un verger ou d'une serre (✏️ Modifier). Les étiquettes de graines (une par variété, séparées par « / ») et les étiquettes de plantes (planches **et** structures) se remplissent automatiquement.
- Repère de **durée de vie des graines** sur chaque étiquette : jauge de 10 ans (vert = durée sûre, vert clair = jusqu'à), valeur de la fiche ou estimation par famille « (estim.) ».
- Correction : erreur `CSS.escape` à l'impression des étiquettes.

## 🍅 Plusieurs variétés d'une même plante
- Une culture de planche par variété (ajoutez la même plante plusieurs fois avec une variété et des dates différentes) : chacune a son propre segment dans le plan, ses tâches de semis, de plantation et de récolte dans le planning et le prévisionnel, avec la variété dans le titre.
- Étiquettes de graines : **une étiquette par plante et par variété**, avec un calendrier propre calculé d'après les dates saisies (semis sous abri, en place, plantation, récolte).
- Haies, vergers, serres : écrivez plusieurs variétés séparées par « / » (ex. « Gala / Boskoop ») : une étiquette par variété, le nombre de plants est réparti. Le planning de ces structures reste celui de l'espèce.

## 📅 Départ du jardin et dates des cultures
- **Modifier le jardin** : choix du mois de départ, et de ce que deviennent les dates des cultures : recalcul d'après le calendrier de chaque plante à partir du départ (conseillé), décalage du même nombre de mois, ou aucune modification. Le planning, la préparation du jardin et les rappels suivent.
- À l'ajout d'une culture, la date proposée est le premier créneau de semis ou de plantation permis à partir du départ du jardin (et elle se met à jour quand on change de plante).
- Étiquettes : messages clairs quand rien n'est coché ou que la liste est vide.
