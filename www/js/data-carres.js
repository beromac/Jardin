/* Carrés potagers types : 1,2 m × 1,2 m, 16 cases de 30 cm (méthode du potager au carré).
   Chaque case porte l'identifiant d'une fiche (CROPS) ; la même plante peut occuper plusieurs cases.
   Tous les voisinages ont été vérifiés par les tests (aucune paire « à éviter »). */
const CARRES = [
  { id: 'salades-radis', nom: 'Carré salades et radis', emoji: '🥬', zone: 'Zone 1 : près de la cuisine', saison: 'Mars à octobre, resemer chaque mois',
    note: 'Cueillette quotidienne. Les radis sont récoltés en 4 semaines et laissent la place aux salades. Le souci et la capucine attirent les auxiliaires.',
    grille: [['salade', 'radis', 'salade', 'radis'], ['carotte', 'salade', 'carotte', 'salade'], ['radis', 'cerfeuil', 'radis', 'cerfeuil'], ['souci', 'salade', 'capucine', 'salade']] },
  { id: 'aromates', nom: 'Carré aromates de cuisine', emoji: '🌿', zone: 'Zone 1 : à la porte de la cuisine', saison: 'Avril à octobre (vivaces toute l’année)',
    note: 'Menthe toujours dans un pot enterré (elle envahit). Persil, coriandre et cerfeuil se resèment tous les 2 mois ; thym, origan et sarriette restent en place.',
    grille: [['persil', 'persil', 'ciboulette', 'ciboulette'], ['basilic', 'basilic', 'coriandre', 'coriandre'], ['cerfeuil', 'cerfeuil', 'sarriette', 'sarriette'], ['menthe', 'aromatiques-vivaces', 'origan', 'aromatiques-vivaces']] },
  { id: 'tomate-compagnons', nom: 'Carré tomate et compagnons', emoji: '🍅', zone: 'Zone 1 ou 2 : plein soleil', saison: 'Plantation de mi-mai à début juin',
    note: 'Un seul plant de tomate occupe 4 cases (60 cm × 60 cm), à tuteurer. Le basilic et l’œillet d’Inde éloignent les ravageurs, l’ail et la ciboulette protègent, les carottes et salades profitent de l’ombre au sol.',
    grille: [['tomate', 'tomate', 'basilic', 'oeillet-inde'], ['tomate', 'tomate', 'basilic', 'ciboulette'], ['carotte', 'carotte', 'ail', 'ail'], ['salade', 'salade', 'capucine', 'capucine']] },
  { id: 'racines', nom: 'Carré racines et bulbes', emoji: '🥕', zone: 'Zone 2', saison: 'Semis de mars à juillet',
    note: 'Sol meuble, sans fumier frais. Carotte et oignon se protègent des mouches ; le poireau et le souci complètent. Éclaircir carottes et betteraves à 5-8 cm.',
    grille: [['carotte', 'oignon', 'carotte', 'oignon'], ['betterave', 'oignon', 'betterave', 'poireau'], ['carotte', 'radis', 'carotte', 'radis'], ['poireau', 'souci', 'poireau', 'souci']] },
  { id: 'fraises', nom: 'Carré fraises et compagnes', emoji: '🍓', zone: 'Zone 1 ou 2', saison: 'Plantation en août-septembre ou en mars',
    note: 'L’ail, la ciboulette et la bourrache protègent les fraisiers et améliorent la pollinisation. Pailler de paille. Renouveler les fraisiers tous les 3 ans.',
    grille: [['fraisier', 'fraisier', 'ail', 'fraisier'], ['fraisier', 'ciboulette', 'fraisier', 'fraisier'], ['bourrache', 'fraisier', 'epinard', 'fraisier'], ['oeillet-inde', 'mache', 'poireau', 'salade']] },
  { id: 'trois-soeurs', nom: 'Mini « trois sœurs »', emoji: '🌽', zone: 'Zone 2 : plein soleil', saison: 'Semis de mi-mai à juin',
    note: 'Le maïs sert de tuteur aux haricots, la courge couvre le sol. Prévoir de guider les tiges de courge hors du carré. Semer le maïs en premier, les haricots 2 semaines plus tard.',
    grille: [['mais-doux', 'mais-doux', 'tournesol', 'capucine'], ['haricot-vert', 'haricot-vert', 'courge', 'courge'], ['mais-doux', 'mais-doux', 'courge', 'courge'], ['haricot-vert', 'capucine', 'bourrache', 'capucine']] }
];
