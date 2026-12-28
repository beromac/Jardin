/* Traits de chaque plante pour la planche botanique :
   port  feuille  fleur  couleur-fleur  fruit  [couleur-fruit | -]  [s = feuillage argenté, d = vert foncé]
   port : h herbe, l labiée, o ombellifère, c composée, r rosette, g graminée/touffe, e céréale, u bulbe, s succulente,
          p rampante, v grimpante, n arquée/épineuse, x prêle, a arbre, b arbuste, k conifère
   feuille : l lancéolée, o ovale, d dentée, c en cœur, b lobée, n linéaire, w très fine, p pennée, q finement découpée,
             m palmée, t trifoliée, r ronde, f en éventail, a aiguilles
   fleur : S 5 pétales, R rose, C marguerite, U ombelle, Y corymbe, E épi, V verticilles, L bilabiée, B cloche, P papilionacée,
           O pavot, K chaton, N cône, T chardon, F panicule
   fruit : b baie, q mûre/fraise, d drupe, a akènes, c capsule, g gousse, n noix, s silique, m samare, k cône, e épi/grain,
           f figue, h cynorhodon, z courge, x racine/rhizome
   couleurs : w blanc y jaune o orange r rouge p rose m pourpre v violet b bleu g vert k noir n brun c crème l lilas */
const BOTA_DATA = {
  'achillee-millefeuille': 'c q Y w a', 'agripaume': 'l m V p a', 'aigremoine': 'h p E y a', 'ail': 'u n U l c', 'ail-des-ours': 'u l U w c',
  'alchemille': 'r m F g a', 'aloes': 's n B y c', 'amandier': 'a l R p d g', 'aneth': 'o q U y a', 'angelique': 'o p U w a',
  'anis-vert': 'o p U w a', 'argousier': 'b n F y b o s', 'armoise-commune': 'h b F y a - s', 'arnica-des-montagnes': 'c l C o a',
  'artichaut': 'c b T v a', 'ashwagandha': 'h o B g b r', 'asperule-odorante': 'h l Y w a', 'aubepine': 'b b R w b r', 'avoine': 'e n F g e',
  'ballote-noire': 'l c V m a', 'basilic': 'l o E w a', 'basilic-sacre': 'l o E v a', 'benoite-urbaine': 'h p S y a', 'bouillon-blanc': 'h o E y c - s',
  'bouleau': 'a d K g m', 'bourdaine': 'b o S g b k', 'bourse-a-pasteur': 'h b F w s', 'brunelle-commune': 'p o E v a', 'bruyere-cendree': 'b a B m c',
  'busserole': 'b o B w b r', 'cafeier': 'b l S w d r d', 'callune': 'b a B m c', 'camomille-allemande': 'c q C w a', 'camomille-romaine': 'c q C w a',
  'canneberge': 'p o S p b r', 'cannelier': 'b l F g d k', 'capucine': 'v r S o a', 'cardamome': 'g l L w c', 'carvi': 'o q U w a',
  'cassis': 'b m F g b k', 'cataire': 'l c E w a', 'cerfeuil': 'o q U w a', 'cerfeuil-musque': 'o p U w a', 'cerisier': 'a d R w d r',
  'chardon-benit': 'h b T y a', 'chardon-marie': 'h b T m a', 'chataignier': 'a d K y n', 'chene-pedoncule': 'a b K g n', 'chicoree-sauvage': 'h b C b a',
  'chiendent': 'g n F g e', 'ciboulette': 'u n U m c', 'cimicifuge': 'h p E w c', 'consoude': 'h l B v a', 'coquelicot': 'h b O r c',
  'coriandre': 'o q U w a', 'courge': 'v m S y z', 'cresson-de-fontaine': 'p p F w s', 'cumin': 'o q U w a', 'curcuma': 'g l E w x',
  'cynorhodon-rugueux': 'n p R m h', 'cypres': 'k a N g k', 'echinacee-pourpre': 'c l C p a', 'eglantier': 'n p R p h', 'epicea-commun': 'k a N r k',
  'epilobe-a-petites-fleurs': 'h l S p a', 'estragon': 'h n F g a', 'eucalyptus': 'a l T w c - s', 'euphraise': 'h d L w c', 'fenouil': 'o q U y a',
  'fenugrec': 'h t P c g', 'figuier': 'a m F g f', 'fragon': 'b o S g b r d', 'fraisier-des-bois': 'r t R w q r', 'framboisier': 'n p R w q r',
  'frene': 'a p F m m', 'fumeterre': 'h q L p a - s', 'gaillet-gratteron': 'h n Y w a', 'gattilier': 'b m E v d', 'genevrier': 'k a N g b b',
  'gentiane-jaune': 'h o V y x', 'geranium-robert': 'h m S p c', 'geranium-sanguin': 'p m S m c', 'gingembre': 'g l E y x', 'ginkgo': 'a f F g d y',
  'ginseng-asiatique': 'h m U g b r', 'giroflier': 'a l T r d n', 'grande-bardane': 'h c T m a', 'grande-camomille': 'c b C w a', 'guimauve': 'h d S p c - s',
  'hamamelis': 'b o F y c', 'haricot': 'v t P w g', 'harpagophytum': 'p b B m c', 'houblon': 'v m F g k', 'hysope': 'l n E b a',
  'immortelle-des-sables': 'c l Y y a - s', 'joubarbe-des-toits': 's o S p c', 'lamier-blanc': 'l c V w a', 'laurier-noble': 'b l F g d k d', 'lavande-stechade': 'l n E v a - s',
  'lavande-vraie': 'l n E v a - s', 'lierre-terrestre': 'p r L v a', 'lin': 'h n S b c', 'liveche': 'o p U g a', 'mais': 'e n F y e',
  'marjolaine': 'l o E w a', 'marrube-blanc': 'l c V w a - s', 'mauve-musquee': 'h m S p c', 'mauve-sylvestre': 'h m S m c', 'melilot': 'h t P y g',
  'melisse': 'l d V w a', 'melisse-citronnelle': 'g n F g x', 'menthe-poivree': 'l d E m a', 'menthe-verte': 'l l E p a', 'millepertuis': 'h o S y c',
  'monarde': 'l l T r a', 'moutarde-noire': 'h b S y s', 'muscadier': 'a l B y d o', 'myrtille': 'b o B p b b', 'nombril-de-venus': 's r E g c',
  'noyer': 'a p K g n', 'olivier': 'a l F w d k s', 'orge': 'e n F g e', 'origan': 'l o E p a', 'orthosiphon': 'l d V w a',
  'ortie': 'h d F g a', 'paquerette': 'r o C w a', 'parietaire': 'h l F g a', 'passiflore': 'v m S w d o', 'pavot-de-californie': 'h q O o c',
  'pelargonium-sidoides': 'r c S m c', 'pensee-sauvage': 'h o S v c', 'persil': 'o p U g a', 'peuplier-noir': 'a c K r c', 'piloselle': 'r l C y a - s',
  'pin-sylvestre': 'k a N r k', 'pissenlit': 'r b C y a', 'plantain-lanceole': 'r l E n c', 'poivrier': 'v o E g b r', 'prele-des-champs': 'x w N n k',
  'primevere-officinale': 'r o B y c', 'prunier': 'a o R w d m', 'radis-noir': 'r b S v s', 'raifort': 'r l Y w x', 'reglisse': 'h p P v g',
  'reine-des-pres': 'h p Y c a', 'rhodiola': 'h o Y y x', 'romarin': 'b a L b a', 'ronce': 'n t R w q k', 'rose-de-damas': 'b p R p h',
  'rose-de-provins': 'b p R m h', 'rose-tremiere': 'h m S p c', 'safran': 'u n S v c', 'salicaire': 'h l E m c', 'sanicle': 'r m U w a',
  'sapin-blanc': 'k a N g k', 'sarriette': 'l n V w a', 'sauge-officinale': 'l o E v a - s', 'sauge-sclaree': 'l c E p a', 'saule-blanc': 'a l K g c - s',
  'sene': 'b p E y g', 'serpolet': 'p o V m a', 'souci-officinal': 'h l C o a', 'stevia': 'h d Y w a', 'sureau-noir': 'b p Y w b k',
  'theier': 'b d S w c d', 'thym': 'p o V m a', 'tilleul': 'a c F y m', 'tormentille': 'p t S y a', 'trefle-rouge': 'h t P p g',
  'valeriane': 'h p Y p a', 'vanillier': 'v l L c g', 'verge-d-or': 'h l E y a', 'veronique-officinale': 'p d E b c', 'verveine-odorante': 'b l F l c',
  'verveine-officinale': 'h b E v a', 'vigne-rouge': 'v m F g b v', 'violette-odorante': 'r c S v c', 'viorne-obier': 'b m Y w b r'
};
