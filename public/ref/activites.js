/* Activités interactives par notion (5e). */
window.ACTIVITES = window.ACTIVITES || {};
Object.assign(window.ACTIVITES, {
"ma-nc-1": [
  { t: "ordre", titre: "Ranger du plus petit au plus grand", items: [["−7"], ["−3,5"], ["−1"], ["0"], ["2"], ["4,5"]], retenir: "Entre deux nombres négatifs, le plus petit est celui qui a la plus grande distance à zéro." },
  { t: "vf", titre: "Vrai ou faux sur les relatifs", items: [["−5 est plus petit que −2", true, "−5 est plus à gauche sur la droite graduée."], ["L'opposé de −4 est 4", true, "Deux nombres opposés sont à la même distance de zéro, de part et d'autre."], ["La distance à zéro de −6 est −6", false, "Une distance est toujours positive : c'est 6."], ["0 est un nombre positif et négatif à la fois", true, "0 est le seul nombre à la fois positif et négatif."], ["−1,5 > −1", false, "−1,5 est plus loin de zéro vers la gauche, donc plus petit."], ["Un nombre positif est toujours plus grand qu'un nombre négatif", true, "Les positifs sont à droite de zéro, les négatifs à gauche."]] }
],
"ma-nc-2": [
  { t: "paires", titre: "Associer chaque calcul à son résultat", items: [["(−3) + (−4)", "−7"], ["(+5) + (−8)", "−3"], ["(−6) + (+9)", "3"], ["4 − 7", "−3 "], ["(−2) − (−5)", "3 "], ["(−1) − 6", "−7 "]] },
  { t: "vf", titre: "Règles de calcul", items: [["Soustraire un nombre, c'est ajouter son opposé", true, "a − b = a + (−b)."], ["La somme de deux nombres négatifs est négative", true, "(−3) + (−2) = −5."], ["(−8) + 8 = 0", true, "Un nombre plus son opposé donne 0."], ["5 − (−2) = 3", false, "5 − (−2) = 5 + 2 = 7."], ["(−4) + 10 = 6", true, "On part de −4 et on avance de 10."]] }
],
"ma-nc-3": [
  { t: "paires", titre: "Fractions égales", items: [["1/2", "4/8"], ["2/3", "8/12"], ["3/4", "9/12"], ["2/5", "6/15"], ["5/6", "10/12"], ["1/3", "3/9"]] },
  { t: "ordre", titre: "Ranger ces fractions", items: [["1/4"], ["1/3"], ["1/2"], ["2/3"], ["3/4"], ["5/4"]], retenir: "Pour comparer, on met les fractions au même dénominateur. Une fraction plus grande que 1 a un numérateur plus grand que son dénominateur." }
],
"ma-nc-4": [
  { t: "paires", titre: "Calculer des sommes et différences", items: [["1/5 + 2/5", "3/5"], ["3/7 − 1/7", "2/7"], ["1/2 + 1/4", "3/4"], ["2/3 + 1/6", "5/6"], ["5/8 − 1/4", "3/8"], ["1/3 + 1/9", "4/9"]] },
  { t: "vf", titre: "Les pièges", items: [["1/2 + 1/3 = 2/5", false, "On n'additionne jamais les dénominateurs : 1/2 + 1/3 = 3/6 + 2/6 = 5/6."], ["Pour additionner, il faut le même dénominateur", true, "On transforme d'abord une des fractions."], ["3/4 − 1/4 = 2/4 = 1/2", true, "Même dénominateur : on soustrait les numérateurs, puis on simplifie."], ["2/5 + 1/10 = 3/15", false, "2/5 = 4/10, donc 4/10 + 1/10 = 5/10 = 1/2."]] }
],
"ma-nc-5": [
  { t: "paires", titre: "Fraction d'une quantité", items: [["1/4 de 20", "5"], ["3/4 de 20", "15"], ["2/3 de 30", "20"], ["1/5 de 45", "9"], ["3/10 de 50", "15 "], ["5/6 de 12", "10"]] },
  { t: "vf", titre: "Fraction et division", items: [["7/3 est le quotient de 7 par 3", true, "a/b = a ÷ b."], ["3/4 de 12, c'est 12 ÷ 4 × 3", true, "On cherche d'abord un quart (3), puis on prend 3 quarts (9)."], ["La moitié de 18 est 18/2 = 9", true, "Prendre la moitié, c'est multiplier par 1/2."], ["2/5 de 100 = 20", false, "100 ÷ 5 = 20, et 2 × 20 = 40."]] }
],
"ma-nc-6": [
  { t: "paires", titre: "Carrés et cubes", items: [["5²", "25"], ["7²", "49"], ["2³", "8"], ["3³", "27"], ["10²", "100"], ["4³", "64"]] },
  { t: "vf", titre: "Attention aux pièges", items: [["3² = 6", false, "3² = 3 × 3 = 9."], ["10³ = 1 000", true, "10 × 10 × 10 = 1 000."], ["1² = 1", true, "1 × 1 = 1."], ["2³ = 6", false, "2³ = 2 × 2 × 2 = 8."], ["L'aire d'un carré de côté 6 cm est 6² = 36 cm²", true, "Côté × côté."]] }
],
"ma-nc-7": [
  { t: "paires", titre: "Calculer avec les priorités", items: [["2 + 3 × 4", "14"], ["(2 + 3) × 4", "20"], ["20 − 4 × 3", "8"], ["18 ÷ (5 − 2)", "6"], ["6 × 2 + 3 × 5", "27"], ["30 − 10 − 5", "15"]] }
],
"ma-nc-8": [
  { t: "paires", titre: "Écrire plus simplement", items: [["3 × a", "3a"], ["a × a", "a²"], ["a + a + a", "3a "], ["2 × (x + 5)", "2x + 10"], ["5 × b × 2", "10b"], ["a × a × a", "a³"]] },
  { t: "paires", titre: "Calculer pour x = 3", items: [["2x + 1", "7"], ["x²", "9"], ["5x − 4", "11"], ["4(x + 2)", "20"], ["10 − 3x", "1"], ["x × x × x", "27"]] }
],
"ma-nc-9": [
  { t: "vf", titre: "Le nombre est-il solution ?", items: [["x = 4 est solution de 3x + 2 = 14", true, "3 × 4 + 2 = 14."], ["x = 5 est solution de 2x − 1 = 11", false, "2 × 5 − 1 = 9, pas 11."], ["x = 2 est solution de x² = 4", true, "2² = 4."], ["x = 0 est solution de 5x + 3 = 3", true, "5 × 0 + 3 = 3."], ["x = 6 est solution de 4x = 20", false, "4 × 6 = 24 ; la solution est 5."]] },
  { t: "ordre", titre: "Résoudre un problème avec une équation", items: [["Lire l'énoncé et choisir l'inconnue x"], ["Traduire l'énoncé par une égalité"], ["Tester ou trouver la valeur de x"], ["Vérifier dans l'énoncé"], ["Rédiger une phrase de réponse"]] }
],
"ma-nc-10": [
  { t: "paires", titre: "Conversions", items: [["1 h", "60 min"], ["1 min 30 s", "90 s"], ["1,5 h", "1 h 30 min"], ["1 L", "1 000 cm³"], ["1 kg", "1 000 g"], ["250 cL", "2,5 L"]] },
  { t: "vf", titre: "Durées", items: [["0,5 h = 50 min", false, "0,5 h = la moitié d'une heure = 30 min."], ["De 9 h 45 à 11 h 10, il s'écoule 1 h 25 min", true, "9 h 45 → 10 h 45 (1 h) → 11 h 10 (25 min)."], ["1 dm³ = 1 L", true, "C'est la même capacité."], ["3 t = 300 kg", false, "1 tonne = 1 000 kg, donc 3 t = 3 000 kg."]] }
],
"ma-eg-1": [
  { t: "vf", titre: "Lire des coordonnées", items: [["Dans (3 ; −2), l'abscisse est 3", true, "On écrit toujours l'abscisse en premier."], ["Le point (0 ; 5) est sur l'axe des abscisses", false, "Abscisse 0 : il est sur l'axe des ordonnées."], ["L'origine O a pour coordonnées (0 ; 0)", true, ""], ["(−4 ; 1) est à gauche de l'axe des ordonnées", true, "Son abscisse est négative."]] }
],
"ma-eg-2": [
  { t: "vf", titre: "Angles du triangle", items: [["Un triangle peut avoir deux angles droits", false, "90 + 90 = 180 : il ne resterait rien pour le troisième angle."], ["Dans un triangle équilatéral, chaque angle mesure 60°", true, "180 ÷ 3 = 60."], ["Un triangle rectangle isocèle a deux angles de 45°", true, "(180 − 90) ÷ 2 = 45."], ["Un triangle peut avoir des angles de 100°, 50° et 40°", false, "100 + 50 + 40 = 190, pas 180."]] }
],
"ma-eg-3": [
  { t: "paires", titre: "Droites remarquables", items: [["Médiatrice", "Perpendiculaire à un côté en son milieu"], ["Hauteur", "Passe par un sommet, perpendiculaire au côté opposé"], ["Médiane", "Passe par un sommet et le milieu du côté opposé"], ["Point sur la médiatrice de [AB]", "Équidistant de A et de B"]] }
],
"ma-eg-4": [
  { t: "paires", titre: "Formules d'aire", items: [["Rectangle", "longueur × largeur"], ["Carré", "côté × côté"], ["Triangle", "base × hauteur ÷ 2"], ["Parallélogramme", "base × hauteur"], ["Disque", "π × rayon × rayon"]] },
  { t: "paires", titre: "Unités d'aire", items: [["1 m²", "100 dm²"], ["1 cm²", "100 mm²"], ["1 dm²", "100 cm²"], ["1 ha", "10 000 m²"]] }
],
"ma-eg-5": [
  { t: "vf", titre: "Propriétés du parallélogramme", items: [["Ses côtés opposés sont parallèles", true, "C'est la définition."], ["Ses côtés opposés ont la même longueur", true, ""], ["Ses diagonales ont la même longueur", false, "Seulement si c'est un rectangle."], ["Ses diagonales se coupent en leur milieu", true, "Ce point est son centre de symétrie."], ["Ses angles opposés sont égaux", true, ""], ["Il a toujours un axe de symétrie", false, "Il a un centre de symétrie, mais pas forcément d'axe."]] },
  { t: "classer", titre: "Quel quadrilatère ?", cats: ["Rectangle", "Losange", "Carré"], items: [["4 angles droits, côtés pas tous égaux", 0], ["4 côtés égaux, pas d'angle droit", 1], ["4 côtés égaux et 4 angles droits", 2], ["Diagonales perpendiculaires et de longueurs différentes", 1], ["Diagonales de même longueur, non perpendiculaires", 0], ["Diagonales de même longueur et perpendiculaires", 2]] }
],
"ma-eg-6": [
  { t: "vf", titre: "Symétrie centrale", items: [["Le centre O est le milieu de [AA']", true, ""], ["La symétrie centrale conserve les longueurs", true, "Une figure et sa symétrique sont superposables."], ["Le symétrique d'une droite est une droite parallèle", true, "(ou la même droite si elle passe par O)."], ["La lettre S a un centre de symétrie", true, "Un demi-tour la laisse identique."], ["La lettre A a un centre de symétrie", false, "Elle a un axe de symétrie vertical, mais pas de centre."]] }
],
"ma-eg-7": [
  { t: "paires", titre: "Solides", items: [["Cube", "6 faces carrées"], ["Pavé droit", "6 faces rectangulaires"], ["Prisme droit à base triangulaire", "2 triangles et 3 rectangles"], ["Cylindre", "2 disques et une surface courbe"], ["Volume du pavé droit", "longueur × largeur × hauteur"]] },
  { t: "vf", titre: "Compter", items: [["Un cube a 12 arêtes", true, ""], ["Un pavé droit a 6 sommets", false, "Il en a 8."], ["Un prisme à base triangulaire a 6 sommets", true, "3 sommets par base."], ["Le volume d'un cube d'arête 3 cm est 9 cm³", false, "3 × 3 × 3 = 27 cm³."]] }
],
"ma-eg-8": [
  { t: "vf", titre: "Exemple ou preuve ?", items: [["Un seul exemple suffit pour prouver qu'une propriété est toujours vraie", false, "Il faut une démonstration."], ["Un seul contre-exemple suffit pour prouver qu'une affirmation est fausse", true, ""], ["« Le produit de deux nombres est toujours plus grand que chacun » : 0,5 × 4 = 2 est un contre-exemple", true, "2 est plus petit que 4."], ["Une démonstration s'appuie sur des propriétés connues", true, "Données → propriété → conclusion."]] },
  { t: "ordre", titre: "Rédiger une démonstration", items: [["On sait que… (les données)"], ["Or… (la propriété utilisée)"], ["Donc… (la conclusion)"]] }
],
"ma-od-1": [
  { t: "paires", titre: "Choisir le bon graphique", items: [["Comparer des effectifs par catégorie", "Diagramme en barres"], ["Montrer la part de chaque catégorie dans un tout", "Diagramme circulaire"], ["Montrer une évolution dans le temps", "Courbe"], ["Organiser les données", "Tableau"]] }
],
"ma-od-2": [
  { t: "paires", titre: "Calculer une fréquence", items: [["5 filles sur 20 élèves", "0,25 soit 25 %"], ["3 sur 10", "0,3 soit 30 %"], ["12 sur 24", "0,5 soit 50 %"], ["1 sur 4", "25 % "], ["9 sur 30", "30 % "]] },
  { t: "vf", titre: "Effectif et fréquence", items: [["Fréquence = effectif ÷ effectif total", true, ""], ["La somme des fréquences fait 1 (ou 100 %)", true, ""], ["Une fréquence peut être plus grande que 1", false, "Elle est toujours entre 0 et 1."]] }
],
"ma-od-3": [
  { t: "paires", titre: "Calculer des moyennes", items: [["10 ; 12 ; 14", "12"], ["8 ; 15", "11,5"], ["5 ; 5 ; 5 ; 5", "5"], ["0 ; 20", "10"], ["9 ; 11 ; 13 ; 15", "12 "]] }
],
"ma-od-4": [
  { t: "classer", titre: "Certain, possible ou impossible ?", cats: ["Certain", "Possible", "Impossible"], items: [["Obtenir 7 avec un dé à 6 faces", 2], ["Obtenir un nombre pair avec un dé", 1], ["Obtenir un nombre entre 1 et 6 avec un dé", 0], ["Tirer une boule rouge dans un sac de boules bleues", 2], ["Pile en lançant une pièce", 1], ["Tirer une boule bleue dans un sac de boules bleues", 0]] },
  { t: "paires", titre: "Probabilités avec un dé équilibré", items: [["Obtenir 3", "1/6"], ["Obtenir un nombre pair", "3/6 = 1/2"], ["Obtenir 5 ou 6", "2/6 = 1/3"], ["Obtenir 8", "0"], ["Obtenir un nombre inférieur à 7", "1"]] }
],
"ma-pf-1": [
  { t: "vf", titre: "Proportionnel ou non ?", items: [["Le prix payé et le nombre de baguettes achetées au même prix", true, ""], ["La taille d'un enfant et son âge", false, "On ne grandit pas de la même quantité chaque année."], ["Le périmètre d'un carré et la longueur de son côté", true, "P = 4 × côté."], ["L'aire d'un carré et la longueur de son côté", false, "Si le côté double, l'aire est multipliée par 4."], ["Un graphique de proportionnalité est une droite passant par l'origine", true, ""]] }
],
"ma-pf-2": [
  { t: "paires", titre: "Quatrième proportionnelle", items: [["3 cahiers coûtent 6 €. 5 cahiers ?", "10 €"], ["2 kg coûtent 7 €. 6 kg ?", "21 €"], ["4 L pour 100 km. 25 km ?", "1 L"], ["5 stylos coûtent 4 €. 10 stylos ?", "8 €"], ["Recette pour 4 : 200 g. Pour 6 ?", "300 g"]] },
  { t: "ordre", titre: "Passage par l'unité", items: [["3 places coûtent 24 €"], ["1 place coûte 24 ÷ 3 = 8 €"], ["7 places coûtent 7 × 8 = 56 €"]] }
],
"ma-pf-3": [
  { t: "paires", titre: "Appliquer un pourcentage", items: [["10 % de 80", "8"], ["50 % de 36", "18"], ["25 % de 40", "10"], ["20 % de 150", "30"], ["75 % de 12", "9"], ["1 % de 300", "3"]] }
],
"ma-pf-4": [
  { t: "paires", titre: "Vitesse, distance, durée", items: [["120 km en 2 h", "60 km/h"], ["30 km/h pendant 3 h", "90 km"], ["15 km en 30 min", "30 km/h"], ["5 km à 10 km/h", "30 min"], ["80 km/h pendant 15 min", "20 km"]] }
],
"ma-pf-5": [
  { t: "vf", titre: "Lire un graphique", items: [["On lit l'abscisse sur l'axe horizontal", true, ""], ["« La distance en fonction du temps » : le temps est sur l'axe horizontal", true, "La grandeur dont on parle en premier va sur l'axe vertical."], ["Un graphique ne permet que des valeurs exactes", false, "La lecture graphique donne souvent une valeur approchée."], ["Avec la formule P = 4 × c, pour c = 2,5 on obtient P = 10", true, ""]] }
],
"ma-pi-1": [
  { t: "ordre", titre: "Un programme de calcul", items: [["Choisir un nombre"], ["Le multiplier par 3"], ["Ajouter 4"], ["Afficher le résultat"]], retenir: "Un programme est une suite d'instructions exécutées dans l'ordre : l'ordre change le résultat." }
],
"ma-pi-2": [
  { t: "paires", titre: "Combien de répétitions ?", items: [["Carré", "répéter 4 fois, tourner de 90°"], ["Triangle équilatéral", "répéter 3 fois, tourner de 120°"], ["Hexagone régulier", "répéter 6 fois, tourner de 60°"], ["Pentagone régulier", "répéter 5 fois, tourner de 72°"]] }
]
});
Object.assign(window.ACTIVITES, {
"fr-gr-1": [
  { t: "classer", titre: "Quelle est la classe du mot souligné ?", consigne: "Quelle est la classe (nature) du mot en majuscules ?", cats: ["Nom", "Verbe", "Adjectif", "Adverbe", "Préposition"], items: [["Le chat dort SUR le canapé.", 4], ["Elle court TRÈS vite.", 3], ["Un ciel GRIS annonce la pluie.", 2], ["Les élèves LISENT en silence.", 1], ["La MER est calme.", 0], ["Il parle DOUCEMENT.", 3], ["Je viens DE Paris.", 4], ["Une maison ANCIENNE.", 2]] },
  { t: "paires", titre: "Classes de mots", items: [["le, une, ces, mon", "Déterminants"], ["il, nous, lui, celle-ci", "Pronoms"], ["et, ou, mais, donc", "Conjonctions de coordination"], ["à, de, pour, sans", "Prépositions"], ["vite, hier, ici, bien", "Adverbes"]] }
],
"fr-gr-2": [
  { t: "classer", titre: "Quelle fonction ?", consigne: "Quelle est la fonction du groupe en majuscules ?", cats: ["Sujet", "COD", "COI", "Attribut du sujet", "Complément circonstanciel"], items: [["LE VENT souffle fort.", 0], ["Lucas mange UNE POMME.", 1], ["Elle parle À SA SŒUR.", 2], ["Mon frère semble FATIGUÉ.", 3], ["Nous partirons DEMAIN MATIN.", 4], ["Ils regardent LE FILM.", 1], ["Je pense À TES VACANCES.", 2], ["Le ciel devient NOIR.", 3], ["DANS LA FORÊT, un loup hurle.", 4]] },
  { t: "vf", titre: "Repères", items: [["Le COD répond à la question « quoi ? » ou « qui ? » après le verbe", true, ""], ["Le COI est introduit par une préposition (à, de…)", true, ""], ["L'attribut du sujet suit un verbe d'état (être, paraître, sembler, devenir…)", true, ""], ["Un complément circonstanciel ne peut jamais être déplacé", false, "On peut souvent le déplacer ou le supprimer."]] }
],
"fr-gr-3": [
  { t: "classer", titre: "Quelle expansion du nom ?", consigne: "Quelle est l'expansion du nom en majuscules ?", cats: ["Adjectif", "Complément du nom", "Proposition relative"], items: [["une robe ROUGE", 0], ["une tasse DE THÉ", 1], ["le livre QUE JE LIS", 2], ["un vélo À ÉLECTRICITÉ", 1], ["un chien QUI ABOIE", 2], ["une histoire ÉTRANGE", 0]] }
],
"fr-gr-4": [
  { t: "classer", titre: "Simple ou complexe ?", cats: ["Phrase simple", "Juxtaposition", "Coordination", "Subordination"], items: [["Le soleil brille sur la mer.", 0], ["Il pleut, je reste chez moi.", 1], ["Il pleut, donc je reste chez moi.", 2], ["Je reste chez moi parce qu'il pleut.", 3], ["Elle chante et il danse.", 2], ["J'ai vu le film que tu m'as conseillé.", 3]] },
  { t: "vf", titre: "Repères", items: [["Il y a autant de propositions que de verbes conjugués", true, ""], ["Une phrase simple contient un seul verbe conjugué", true, ""], ["La juxtaposition utilise une ponctuation (virgule, point-virgule, deux-points)", true, ""]] }
],
"fr-gr-5": [
  { t: "paires", titre: "Compléter avec le bon pronom relatif", items: [["Le livre ___ je lis", "que"], ["L'élève ___ parle", "qui"], ["La ville ___ j'habite", "où"], ["Le film ___ je t'ai parlé", "dont"], ["Le stylo ___ est sur la table", "qui "]] },
  { t: "vf", titre: "L'antécédent", items: [["Dans « la maison que je vois », l'antécédent est « maison »", true, ""], ["« Dont » remplace un complément introduit par « de »", true, "Parler de quelque chose → dont."], ["« Où » peut exprimer le lieu ou le temps", true, "« Le jour où je suis né »."]] }
],
"fr-gr-6": [
  { t: "paires", titre: "Du discours direct au discours indirect", items: [["Il dit : « J'ai faim. »", "Il dit qu'il a faim."], ["Elle demande : « Viens-tu ? »", "Elle demande si je viens."], ["Il ordonne : « Sors ! »", "Il m'ordonne de sortir."], ["Elle dit : « Je partirai demain. »", "Elle dit qu'elle partira le lendemain."]] },
  { t: "vf", titre: "Repères", items: [["Le discours direct utilise des guillemets ou des tirets", true, ""], ["Au discours indirect, les paroles dépendent d'un verbe de parole", true, ""], ["« Murmurer », « s'écrier », « répliquer » sont des verbes de parole", true, ""]] }
],
"fr-gr-7": [
  { t: "paires", titre: "Les manipulations", items: [["Supprimer", "Le mot est-il indispensable ?"], ["Déplacer", "Repérer un complément circonstanciel"], ["Remplacer par un pronom", "Trouver le COD ou le COI"], ["Encadrer par « c'est… qui »", "Trouver le sujet"]] }
],
"fr-cj-1": [
  { t: "paires", titre: "Conjuguer", items: [["finir (nous, présent)", "nous finissons"], ["aller (ils, présent)", "ils vont"], ["faire (vous, présent)", "vous faites"], ["chanter (je, imparfait)", "je chantais"], ["venir (tu, futur)", "tu viendras"], ["être (nous, imparfait)", "nous étions"], ["pouvoir (il, futur)", "il pourra"]] },
  { t: "classer", titre: "Quel temps ?", cats: ["Présent", "Imparfait", "Futur"], items: [["nous jouions", 1], ["vous serez", 2], ["ils prennent", 0], ["tu avais", 1], ["je verrai", 2], ["elle dit", 0]] }
],
"fr-cj-2": [
  { t: "paires", titre: "Le passé simple", items: [["chanter (il)", "il chanta"], ["finir (ils)", "ils finirent"], ["être (il)", "il fut"], ["avoir (ils)", "ils eurent"], ["prendre (elle)", "elle prit"], ["venir (il)", "il vint"], ["faire (ils)", "ils firent"]] },
  { t: "vf", titre: "Les terminaisons", items: [["Au passé simple, les verbes en -er font « -a » à la 3e personne du singulier", true, "Il chanta."], ["« Ils mangèrent » est au passé simple", true, ""], ["« Il finit » peut être au présent ou au passé simple", true, "Le contexte permet de choisir."]] }
],
"fr-cj-3": [
  { t: "classer", titre: "Être ou avoir ?", consigne: "Quel auxiliaire au passé composé ?", cats: ["Être", "Avoir"], items: [["partir", 0], ["manger", 1], ["arriver", 0], ["finir", 1], ["naître", 0], ["voir", 1], ["tomber", 0], ["prendre", 1]] },
  { t: "paires", titre: "Plus-que-parfait", items: [["j'avais fini", "avoir à l'imparfait + participe"], ["elle était partie", "être à l'imparfait + participe"], ["j'ai fini", "passé composé"], ["nous étions venus", "plus-que-parfait avec être"]] }
],
"fr-cj-4": [
  { t: "paires", titre: "Conditionnel présent", items: [["aimer (je)", "j'aimerais"], ["pouvoir (tu)", "tu pourrais"], ["être (nous)", "nous serions"], ["avoir (ils)", "ils auraient"], ["vouloir (vous)", "vous voudriez"]] },
  { t: "classer", titre: "Futur ou conditionnel ?", cats: ["Futur", "Conditionnel"], items: [["je chanterai", 0], ["je chanterais", 1], ["nous irons", 0], ["vous feriez", 1], ["tu seras", 0], ["ils voudraient", 1]] },
  { t: "paires", titre: "Impératif présent", items: [["chanter (tu)", "chante"], ["finir (nous)", "finissons"], ["être (tu)", "sois"], ["avoir (vous)", "ayez"], ["aller (tu)", "va"]] }
],
"fr-cj-5": [
  { t: "paires", titre: "Temps composés", items: [["il eut fini", "passé antérieur"], ["il aura fini", "futur antérieur"], ["il avait fini", "plus-que-parfait"], ["il a fini", "passé composé"]] }
],
"fr-cj-6": [
  { t: "classer", titre: "Imparfait ou passé simple ?", consigne: "Dans un récit, quel temps convient ?", cats: ["Imparfait", "Passé simple"], items: [["Une description du décor", 0], ["Une action soudaine", 1], ["Une habitude", 0], ["Une suite d'actions de premier plan", 1], ["Le portrait d'un personnage", 0], ["Un événement bref qui fait avancer l'histoire", 1]] }
],
"fr-or-1": [
  { t: "paires", titre: "Accorder le verbe", items: [["Les enfants de ma voisine (jouer, présent)", "jouent"], ["Où (aller) tes amis ?", "vont"], ["Toi et moi (partir) demain (futur).", "partirons"], ["Le chien qui aboie (faire) peur (présent).", "fait"], ["Les fleurs du jardin (pousser, imparfait)", "poussaient"]] }
],
"fr-or-2": [
  { t: "paires", titre: "Accords dans le groupe nominal", items: [["des chemises (blanc)", "blanches"], ["une (beau) journée", "belle"], ["des pulls (bleu foncé)", "bleu foncé"], ["des yeux (marron)", "marron"], ["des robes (vert)", "vertes"]] }
],
"fr-or-3": [
  { t: "vf", titre: "Le participe passé", items: [["« Elles sont parties » : accord avec le sujet", true, "Avec être, le participe s'accorde avec le sujet."], ["« Elles ont mangées » est correct", false, "Avec avoir, pas d'accord avec le sujet : elles ont mangé."], ["« La pomme que j'ai mangée » : accord avec le COD placé avant", true, "Que = la pomme, placé avant avoir."], ["« J'ai mangé une pomme » : pas d'accord", true, "Le COD est placé après."]] }
],
"fr-or-4": [
  { t: "paires", titre: "Le bon homophone", items: [["Il ___ faim.", "a"], ["Je vais ___ la piscine.", "à"], ["Le ciel ___ bleu.", "est"], ["Paul ___ Léa", "et"], ["Ils ___ partis.", "sont"], ["Il prend ___ sac.", "son"], ["Ils ___ gagné.", "ont"], ["___ dit que…", "On"]] },
  { t: "classer", titre: "ces ou ses ?", cats: ["ces", "ses"], items: [["Il range ___ affaires (les siennes).", 1], ["Regarde ___ nuages (ceux-là) !", 0], ["Elle appelle ___ cousins (les siens).", 1], ["___ chaussures (celles-ci) sont neuves.", 0]] }
],
"fr-or-5": [
  { t: "paires", titre: "Familles de mots", items: [["terre", "terrain, enterrer, atterrir"], ["dent", "dentiste, dentaire, édenté"], ["long", "longueur, allonger, longer"], ["chant", "chanter, chanteur, chanson"]] }
],
"fr-vo-1": [
  { t: "classer", titre: "Sens propre ou figuré ?", cats: ["Sens propre", "Sens figuré"], items: [["Il a un cœur de pierre.", 1], ["Le maçon taille la pierre.", 0], ["Elle dévore les livres.", 1], ["Le lion dévore sa proie.", 0], ["Une pluie de compliments.", 1], ["La pluie tombe fort.", 0]] }
],
"fr-vo-2": [
  { t: "paires", titre: "Préfixes et suffixes", items: [["im- (impossible)", "le contraire"], ["re- (refaire)", "de nouveau"], ["-able (lavable)", "qui peut être"], ["-eur (danseur)", "celui qui fait l'action"], ["pré- (prévoir)", "avant"], ["-ette (fillette)", "petit"]] }
],
"fr-vo-3": [
  { t: "paires", titre: "Synonymes", items: [["content", "joyeux"], ["rapide", "véloce"], ["peur", "frayeur"], ["commencer", "débuter"], ["beau", "magnifique"]] },
  { t: "paires", titre: "Antonymes", items: [["généreux", "avare"], ["courageux", "lâche"], ["entrer", "sortir"], ["léger", "lourd"], ["ancien", "moderne"]] }
],
"fr-li-1": [
  { t: "ordre", titre: "Le schéma narratif", items: [["Situation initiale"], ["Élément perturbateur"], ["Péripéties"], ["Élément de résolution"], ["Situation finale"]] },
  { t: "vf", titre: "Le roman", items: [["Le narrateur est toujours l'auteur", false, "L'auteur écrit, le narrateur raconte (il peut être un personnage)."], ["Un récit à la 1re personne a un narrateur-personnage", true, ""], ["Le héros de roman d'aventures affronte des épreuves", true, ""]] }
],
"fr-li-2": [
  { t: "paires", titre: "Le vocabulaire de la poésie", items: [["Vers", "Une ligne d'un poème"], ["Strophe", "Un groupe de vers"], ["Rime", "Retour d'un même son en fin de vers"], ["Alexandrin", "Vers de 12 syllabes"], ["Comparaison", "Rapprochement avec un outil (comme…)"], ["Métaphore", "Rapprochement sans outil de comparaison"]] },
  { t: "classer", titre: "Quelle figure de style ?", cats: ["Comparaison", "Métaphore", "Personnification"], items: [["Ses yeux brillent comme des étoiles.", 0], ["La mer est un miroir.", 1], ["Le vent chante dans les arbres.", 2], ["Il est fort comme un bœuf.", 0], ["Ce garçon est une perle.", 1], ["La ville s'endort.", 2]] }
],
"fr-li-3": [
  { t: "paires", titre: "Le vocabulaire du théâtre", items: [["Réplique", "Ce que dit un personnage"], ["Didascalie", "Indication de mise en scène"], ["Tirade", "Longue réplique"], ["Aparté", "Paroles que les autres personnages n'entendent pas"], ["Scène", "Partie d'un acte"]] },
  { t: "classer", titre: "Quel comique ?", cats: ["Comique de gestes", "Comique de mots", "Comique de situation", "Comique de caractère"], items: [["Un personnage reçoit des coups de bâton", 0], ["Un jeu de mots ou une répétition drôle", 1], ["Un quiproquo : on prend un personnage pour un autre", 2], ["Un avare obsédé par son argent", 3]] }
],
"fr-li-4": [
  { t: "vf", titre: "Fables et contes", items: [["La fable se termine souvent par une morale", true, ""], ["Jean de La Fontaine a écrit des fables", true, ""], ["Un conte commence souvent par « Il était une fois »", true, ""], ["Dans les fables, les animaux représentent souvent des défauts humains", true, ""], ["La morale est toujours à la fin", false, "Elle peut être au début ou implicite."]] }
],
"fr-li-5": [
  { t: "ordre", titre: "Comprendre un texte", items: [["Lire le texte en entier"], ["Repérer qui, quoi, où, quand"], ["Trouver l'idée principale"], ["Chercher ce qui est sous-entendu (indices)"], ["Justifier avec une citation du texte"]] }
],
"fr-ec-1": [
  { t: "ordre", titre: "Les étapes de l'écriture", items: [["Lire et comprendre la consigne"], ["Chercher des idées au brouillon"], ["Faire un plan"], ["Rédiger"], ["Relire et améliorer"], ["Corriger l'orthographe"]] }
],
"fr-ec-2": [
  { t: "vf", titre: "Résumer", items: [["Un résumé reprend les idées essentielles", true, ""], ["On peut recopier des phrases entières du texte", false, "On reformule avec ses mots."], ["On donne son avis dans un résumé", false, "Le résumé reste fidèle au texte."], ["Le résumé est beaucoup plus court que le texte", true, ""]] }
],
"fr-ec-3": [
  { t: "ordre", titre: "Une réponse argumentée", items: [["J'affirme (ma réponse)"], ["Je justifie (parce que…)"], ["Je cite le texte (« … », ligne…)"], ["J'explique la citation"]] }
]
});
Object.assign(window.ACTIVITES, {
"hg-h1-1": [
  { t: "ordre", titre: "Frise : Byzance et les Carolingiens", items: [["Constantinople devient capitale de l'Empire romain d'Orient", "330"], ["Règne de l'empereur Justinien", "527-565"], ["Charlemagne devient roi des Francs", "768"], ["Sacre de Charlemagne empereur à Rome", "800"], ["Partage de l'Empire carolingien (traité de Verdun)", "843"], ["Séparation des Églises d'Orient et d'Occident", "1054"]], retenir: "En 800, Charlemagne est sacré empereur par le pape à Rome. En 1054, la chrétienté se divise entre catholiques (Occident) et orthodoxes (Orient)." },
  { t: "classer", titre: "Byzance ou Empire carolingien ?", cats: ["Empire byzantin", "Empire carolingien"], items: [["Capitale : Constantinople", 0], ["Capitale principale : Aix-la-Chapelle", 1], ["On y parle surtout grec", 0], ["Les missi dominici contrôlent les comtes", 1], ["L'empereur est le chef de l'Église orthodoxe", 0], ["Sacre de l'empereur par le pape en 800", 1]] }
],
"hg-h1-2": [
  { t: "ordre", titre: "Frise : l'islam, de 610 à 1258", items: [["Premières révélations reçues par Mahomet", "vers 610"], ["L'Hégire : départ de Mahomet de La Mecque pour Médine", "622"], ["Mort de Mahomet", "632"], ["Fondation de Bagdad par les califes abbassides", "762"], ["Prise de Bagdad par les Mongols", "1258"]], retenir: "L'Hégire (622) marque le début du calendrier musulman." },
  { t: "paires", titre: "Vocabulaire de l'islam", items: [["Coran", "Livre sacré des musulmans"], ["Calife", "Successeur de Mahomet, chef politique et religieux"], ["Mosquée", "Lieu de prière des musulmans"], ["Hégire", "Départ de Mahomet vers Médine en 622"], ["Bagdad", "Capitale des Abbassides, centre des savoirs"]] }
],
"hg-h1-3": [
  { t: "vf", titre: "Des mondes en contact", items: [["La première croisade est lancée par le pape Urbain II en 1095", true, ""], ["Les croisés prennent Jérusalem en 1099", true, ""], ["Les contacts entre chrétiens et musulmans ne sont que des guerres", false, "Il y a aussi des échanges commerciaux et culturels (épices, soie, savoirs)."], ["Les chiffres « arabes » ont été transmis à l'Europe par le monde musulman", true, "Ils viennent de l'Inde."], ["Venise et Gênes commercent avec l'Orient", true, ""]] }
],
"hg-h2-1": [
  { t: "paires", titre: "La seigneurie", items: [["Seigneur", "Possède la terre et protège les paysans"], ["Vassal", "Prête hommage à un seigneur plus puissant"], ["Suzerain", "Seigneur qui donne un fief à son vassal"], ["Fief", "Terre donnée en échange de services"], ["Corvée", "Travail gratuit dû au seigneur"], ["Banalités", "Taxes pour utiliser le moulin, le four, le pressoir"]] },
  { t: "ordre", titre: "Une cérémonie d'hommage", items: [["Le vassal s'agenouille et met ses mains dans celles du seigneur"], ["Il prête serment de fidélité sur la Bible ou des reliques"], ["Le seigneur lui remet un fief (investiture)"]] }
],
"hg-h2-2": [
  { t: "vf", titre: "L'essor des villes", items: [["Du XIe au XIIIe siècle, les villes se développent", true, "Grâce à la croissance démographique et au commerce."], ["Les bourgeois sont les habitants des bourgs, les villes", true, ""], ["Les foires de Champagne sont de grands marchés internationaux", true, ""], ["Les artisans d'un même métier s'organisent en corporations", true, ""], ["Au Moyen Âge, les villes n'ont jamais de murailles", false, "Elles sont souvent entourées de remparts."]] }
],
"hg-h2-3": [
  { t: "classer", titre: "Clergé régulier ou séculier ?", cats: ["Clergé régulier", "Clergé séculier"], items: [["Un moine dans une abbaye", 0], ["Un curé dans sa paroisse", 1], ["Un évêque dans sa cathédrale", 1], ["Une moniale dans un couvent", 0], ["Ils vivent selon une règle, à l'écart du monde", 0], ["Ils vivent au milieu des fidèles", 1]] },
  { t: "paires", titre: "L'Église au Moyen Âge", items: [["Sacrements", "Baptême, mariage… qui rythment la vie du chrétien"], ["Dîme", "Impôt versé à l'Église"], ["Cathédrale", "Église de l'évêque"], ["Roman", "Style aux murs épais et petites fenêtres"], ["Gothique", "Style aux grandes verrières et voûtes élevées"]] }
],
"hg-h2-4": [
  { t: "ordre", titre: "Frise : les rois capétiens et Valois", items: [["Hugues Capet devient roi des Francs", "987"], ["Victoire de Philippe Auguste à Bouvines", "1214"], ["Règne de Saint Louis (Louis IX)", "1226-1270"], ["Début de la guerre de Cent Ans", "1337"], ["Jeanne d'Arc fait sacrer Charles VII à Reims", "1429"], ["Fin de la guerre de Cent Ans", "1453"]] },
  { t: "paires", titre: "Les pouvoirs du roi", items: [["Sacre", "Cérémonie religieuse qui fait du roi l'élu de Dieu"], ["Domaine royal", "Terres contrôlées directement par le roi"], ["Baillis et sénéchaux", "Agents du roi dans les provinces"], ["Impôt permanent", "Créé à la fin de la guerre de Cent Ans"]] }
],
"hg-h3-1": [
  { t: "ordre", titre: "Frise : le monde au XVIe siècle", items: [["Christophe Colomb atteint l'Amérique", "1492"], ["Vasco de Gama atteint l'Inde par l'Afrique", "1498"], ["Charles Quint devient empereur", "1519"], ["Début du tour du monde de l'expédition de Magellan", "1519"], ["Soliman le Magnifique devient sultan", "1520"], ["Conquête de l'Empire aztèque par Cortés", "1521"]] },
  { t: "classer", titre: "Charles Quint ou Soliman ?", cats: ["Charles Quint", "Soliman le Magnifique"], items: [["Empereur du Saint-Empire et roi d'Espagne", 0], ["Sultan de l'Empire ottoman", 1], ["Capitale : Istanbul", 1], ["Possède des territoires en Amérique", 0], ["Assiège Vienne en 1529", 1], ["« Un empire sur lequel le soleil ne se couche jamais »", 0]] }
],
"hg-h3-2": [
  { t: "ordre", titre: "Frise : humanisme et réformes", items: [["Gutenberg met au point l'imprimerie", "vers 1450"], ["Luther publie ses 95 thèses", "1517"], ["Massacre de la Saint-Barthélemy", "1572"], ["Édit de Nantes (Henri IV)", "1598"]] },
  { t: "paires", titre: "Les mots de la Renaissance", items: [["Humanisme", "Mouvement qui place l'homme au centre et redécouvre l'Antiquité"], ["Réforme protestante", "Rupture avec l'Église catholique lancée par Luther"], ["Calvin", "Réformateur protestant installé à Genève"], ["Édit de Nantes", "Liberté de culte limitée accordée aux protestants"], ["Léonard de Vinci", "Artiste et ingénieur de la Renaissance"]] }
],
"hg-h3-3": [
  { t: "ordre", titre: "Frise : vers la monarchie absolue", items: [["François Ier, victoire de Marignan", "1515"], ["Ordonnance de Villers-Cotterêts : le français dans les actes officiels", "1539"], ["Henri IV devient roi", "1589"], ["Début du règne personnel de Louis XIV", "1661"], ["La cour s'installe à Versailles", "1682"], ["Mort de Louis XIV", "1715"]] },
  { t: "vf", titre: "Louis XIV", items: [["Louis XIV est surnommé le Roi-Soleil", true, ""], ["Dans une monarchie absolue, le roi partage le pouvoir avec un parlement élu", false, "Il concentre tous les pouvoirs."], ["Versailles sert à montrer la puissance du roi et à surveiller les nobles", true, ""], ["Louis XIV révoque l'édit de Nantes en 1685", true, ""]] }
],
"hg-g1-1": [
  { t: "paires", titre: "Le vocabulaire de la population", items: [["Natalité", "Nombre de naissances dans l'année"], ["Mortalité", "Nombre de décès dans l'année"], ["Accroissement naturel", "Naissances moins décès"], ["Transition démographique", "Passage de fortes à faibles natalité et mortalité"], ["Vieillissement", "Hausse de la part des personnes âgées"]] },
  { t: "ordre", titre: "Les étapes de la transition démographique", items: [["Natalité et mortalité fortes : la population augmente peu"], ["La mortalité baisse : la population augmente vite"], ["La natalité baisse à son tour"], ["Natalité et mortalité faibles : la population se stabilise"]] }
],
"hg-g1-2": [
  { t: "paires", titre: "Mesurer le développement", items: [["IDH", "Indice de développement humain, entre 0 et 1"], ["Espérance de vie", "Durée moyenne de vie à la naissance"], ["PIB par habitant", "Richesse produite divisée par la population"], ["Alphabétisation", "Part des personnes sachant lire et écrire"]] },
  { t: "vf", titre: "Inégalités de développement", items: [["L'IDH combine santé, éducation et niveau de vie", true, ""], ["Il existe aussi des inégalités à l'intérieur d'un même pays", true, "Entre villes et campagnes, entre quartiers…"], ["Un pays riche ne compte aucun pauvre", false, ""]] }
],
"hg-g2-1": [
  { t: "classer", titre: "Énergie renouvelable ou non ?", cats: ["Renouvelable", "Non renouvelable"], items: [["Le pétrole", 1], ["Le soleil", 0], ["Le vent", 0], ["Le charbon", 1], ["Le gaz naturel", 1], ["La force de l'eau (barrages)", 0], ["L'uranium (nucléaire)", 1], ["La chaleur de la Terre (géothermie)", 0]] },
  { t: "vf", titre: "L'eau", items: [["Toute la population mondiale a accès à l'eau potable", false, "Des centaines de millions de personnes n'y ont pas accès."], ["L'agriculture est le premier consommateur d'eau douce", true, ""], ["Le stress hydrique, c'est quand les besoins dépassent les ressources disponibles", true, ""]] }
],
"hg-g2-2": [
  { t: "paires", titre: "Nourrir les hommes", items: [["Sécurité alimentaire", "Accès de tous à une nourriture suffisante et saine"], ["Malnutrition", "Alimentation déséquilibrée"], ["Sous-nutrition", "Pas assez de nourriture"], ["Agriculture productiviste", "Produire beaucoup avec machines et engrais"], ["Agriculture durable", "Produire en préservant l'environnement"]] }
],
"hg-g3-1": [
  { t: "vf", titre: "Le changement climatique", items: [["Le réchauffement actuel est surtout causé par les activités humaines", true, "Rejets de gaz à effet de serre."], ["La montée du niveau des mers menace des littoraux", true, ""], ["Le changement climatique a les mêmes effets partout", false, "Ses effets varient selon les régions."], ["S'adapter, c'est par exemple construire des digues ou changer de cultures", true, ""]] }
],
"hg-g3-2": [
  { t: "paires", titre: "Le vocabulaire du risque", items: [["Aléa", "Phénomène qui peut se produire (explosion, fuite…)"], ["Enjeu", "Ce qui peut être touché : personnes, biens"], ["Vulnérabilité", "Fragilité face au danger"], ["Risque", "Rencontre d'un aléa et d'enjeux"], ["Prévention", "Mesures pour réduire le risque"]] },
  { t: "vf", titre: "Le risque industriel", items: [["L'explosion de l'usine AZF à Toulouse a eu lieu en 2001", true, ""], ["Une usine Seveso est classée dangereuse", true, ""], ["Le PPRT limite les constructions autour des sites dangereux", true, "Plan de prévention des risques technologiques."]] }
],
"hg-m-1": [
  { t: "paires", titre: "Les siècles", items: [["Année 800", "IXe siècle"], ["Année 1492", "XVe siècle"], ["Année 1515", "XVIe siècle"], ["Année 1200", "XIIe siècle"], ["Année 1789", "XVIIIe siècle"], ["Année 2026", "XXIe siècle"]] },
  { t: "vf", titre: "Se repérer dans le temps", items: [["Le XIe siècle va de 1001 à 1100", true, ""], ["Un millénaire dure 1 000 ans", true, ""], ["Le Moyen Âge dure de 476 à 1492 environ", true, "Il s'étend sur environ mille ans."], ["L'an 1300 est au XIIIe siècle", true, "1300 est la dernière année du XIIIe siècle."]] }
],
"hg-m-2": [
  { t: "ordre", titre: "Présenter un document", items: [["Nature : texte, carte, image, graphique…"], ["Auteur"], ["Date"], ["Sujet et idée principale"], ["Prélever des informations pour répondre"]] }
],
"hg-m-3": [
  { t: "paires", titre: "Lire une carte", items: [["Titre", "Dit ce que montre la carte"], ["Légende", "Explique les couleurs et les figurés"], ["Échelle", "Permet de calculer les distances"], ["Orientation", "Indique le nord"], ["Figuré ponctuel", "Un point ou un symbole (une ville)"], ["Figuré linéaire", "Une ligne ou une flèche (une route, un flux)"], ["Figuré de surface", "Une zone colorée (une région)"]] }
]
});
Object.assign(window.ACTIVITES, {
/* ---------- SVT ---------- */
"sv-t-1": [
  { t: "classer", titre: "Météo ou climat ?", cats: ["Météo", "Climat"], items: [["Demain, il pleuvra à Lyon", 0], ["En Bretagne, les hivers sont doux et humides", 1], ["Ce matin, le vent souffle à 60 km/h", 0], ["Au Sahara, il pleut très peu toute l'année", 1], ["Orage prévu ce soir", 0], ["Moyennes de températures sur 30 ans", 1]] },
  { t: "paires", titre: "Zones climatiques", items: [["Zone chaude", "Autour de l'équateur"], ["Zones tempérées", "Entre les tropiques et les cercles polaires"], ["Zones froides", "Autour des pôles"], ["Masse d'air", "Grand volume d'air de même température et humidité"]] }
],
"sv-t-2": [
  { t: "ordre", titre: "De la roche à la roche sédimentaire", items: [["Érosion : la roche est usée par l'eau, le vent, le gel"], ["Transport des débris par les cours d'eau"], ["Sédimentation : les débris se déposent en couches"], ["Les couches se tassent et deviennent une roche sédimentaire"]] },
  { t: "vf", titre: "Roches et fossiles", items: [["Un fossile est un reste ou une trace d'être vivant conservé dans une roche", true, ""], ["Le calcaire et le grès sont des roches sédimentaires", true, ""], ["Le paysage ne change jamais", false, "L'érosion le modifie lentement."], ["Les couches les plus profondes sont en général les plus anciennes", true, ""]] }
],
"sv-t-3": [
  { t: "ordre", titre: "La structure du globe, de l'extérieur vers le centre", items: [["Croûte"], ["Manteau"], ["Noyau externe"], ["Noyau interne (graine)"]] },
  { t: "paires", titre: "Séismes et volcans", items: [["Foyer", "Point en profondeur où naît le séisme"], ["Épicentre", "Point en surface au-dessus du foyer"], ["Magma", "Roche fondue en profondeur"], ["Lave", "Magma qui sort à la surface"], ["Plaque", "Morceau de la surface terrestre qui se déplace"], ["Sismographe", "Appareil qui enregistre les vibrations"]] },
  { t: "vf", titre: "Prévention", items: [["On sait prévoir le jour exact d'un séisme", false, "On ne peut pas le prévoir précisément."], ["Les constructions parasismiques réduisent les dégâts", true, ""], ["Les volcans actifs sont surveillés en permanence", true, ""]] }
],
"sv-t-4": [
  { t: "classer", titre: "Ressource renouvelable ou non ?", cats: ["Renouvelable (à l'échelle humaine)", "Non renouvelable"], items: [["Le bois d'une forêt gérée", 0], ["Le pétrole", 1], ["L'énergie du vent", 0], ["Le charbon", 1], ["L'eau de pluie", 0], ["Les métaux du sous-sol", 1]] }
],
"sv-v-1": [
  { t: "paires", titre: "Organes respiratoires", items: [["Poisson", "Branchies"], ["Humain", "Poumons"], ["Criquet", "Trachées"], ["Lombric", "Peau"], ["Têtard", "Branchies "], ["Grenouille adulte", "Poumons et peau"]] },
  { t: "vf", titre: "La respiration", items: [["Tous les êtres vivants respirent", true, "Même les végétaux."], ["Respirer, c'est absorber du dioxygène et rejeter du dioxyde de carbone", true, ""], ["L'eau ne contient pas de dioxygène", false, "Il y a du dioxygène dissous dans l'eau."], ["Les êtres vivants se répartissent selon les conditions du milieu", true, "Température, lumière, oxygène…"]] }
],
"sv-v-2": [
  { t: "classer", titre: "Entre ou sort de la feuille (à la lumière) ?", cats: ["Entre", "Sort"], items: [["Dioxyde de carbone (CO₂)", 0], ["Dioxygène produit par la photosynthèse", 1], ["Lumière", 0], ["Sève élaborée (sucres)", 1], ["Eau et sels minéraux (sève brute)", 0], ["Vapeur d'eau", 1]] },
  { t: "ordre", titre: "Le trajet de l'eau dans la plante", items: [["Les poils absorbants des racines prélèvent l'eau et les sels minéraux"], ["La sève brute monte dans la tige"], ["Elle arrive dans les feuilles"], ["Les feuilles fabriquent la matière organique grâce à la lumière"], ["La sève élaborée est distribuée dans toute la plante"]] }
],
"sv-v-3": [
  { t: "classer", titre: "Reproduction sexuée ou asexuée ?", cats: ["Sexuée", "Asexuée"], items: [["Une graine issue d'une fleur fécondée", 0], ["Un fraisier qui produit des stolons", 1], ["Une bouture de géranium", 1], ["La ponte d'œufs fécondés chez la grenouille", 0], ["Un tubercule de pomme de terre qui germe", 1], ["La rencontre d'un spermatozoïde et d'un ovule", 0]] },
  { t: "vf", titre: "Reproduction", items: [["La reproduction sexuée fait intervenir deux parents", true, ""], ["La reproduction asexuée donne des individus identiques au parent", true, ""], ["Les conditions du milieu peuvent influencer la reproduction", true, "Température, lumière, nourriture…"]] }
],
"sv-v-4": [
  { t: "paires", titre: "Classer le vivant", items: [["Vertébrés", "Possèdent un squelette interne avec une colonne vertébrale"], ["Mammifères", "Ont des poils et des mamelles"], ["Oiseaux", "Ont des plumes"], ["Insectes", "6 pattes"], ["Araignées", "8 pattes"]] },
  { t: "vf", titre: "Classification", items: [["On classe les êtres vivants selon les caractères qu'ils partagent", true, ""], ["La baleine est un poisson", false, "C'est un mammifère : elle a des mamelles et respire avec des poumons."], ["La chauve-souris est un oiseau", false, "C'est un mammifère."], ["Les fossiles aident à comprendre l'évolution", true, ""]] }
],
"sv-v-5": [
  { t: "paires", titre: "La cellule", items: [["Membrane", "Enveloppe de la cellule"], ["Cytoplasme", "Contenu de la cellule"], ["Noyau", "Contient l'information génétique"], ["Chromosomes", "Visibles dans le noyau lors de la division"], ["Paroi", "Enveloppe rigide des cellules végétales"], ["Chloroplastes", "Présents dans les cellules vertes des plantes"]] },
  { t: "ordre", titre: "Utiliser un microscope", items: [["Poser la lame sur la platine"], ["Choisir le plus petit grossissement"], ["Régler la netteté avec la vis"], ["Passer à un grossissement plus fort"], ["Dessiner et légender l'observation"]] }
],
"sv-c-1": [
  { t: "ordre", titre: "Le trajet des aliments", items: [["Bouche"], ["Œsophage"], ["Estomac"], ["Intestin grêle"], ["Gros intestin"]], retenir: "Dans l'intestin grêle, les nutriments passent dans le sang : c'est l'absorption." },
  { t: "paires", titre: "Digestion", items: [["Enzyme", "Molécule qui découpe les aliments"], ["Nutriment", "Petite molécule utilisable par le corps"], ["Absorption", "Passage des nutriments dans le sang"], ["Salive", "Contient une enzyme qui agit sur l'amidon"], ["Villosités", "Replis de l'intestin grêle qui augmentent la surface d'échange"]] }
],
"sv-c-2": [
  { t: "ordre", titre: "Le trajet de l'air", items: [["Nez ou bouche"], ["Trachée"], ["Bronches"], ["Bronchioles"], ["Alvéoles pulmonaires"]], retenir: "Dans les alvéoles, le dioxygène passe dans le sang et le dioxyde de carbone en sort." },
  { t: "vf", titre: "Cœur et effort", items: [["Pendant un effort, le cœur bat plus vite", true, "Les muscles ont besoin de plus de dioxygène et de nutriments."], ["Le cœur a quatre cavités", true, "Deux oreillettes et deux ventricules."], ["Les artères ramènent le sang au cœur", false, "Ce sont les veines ; les artères partent du cœur."], ["Le sang circule toujours dans le même sens", true, ""]] }
],
"sv-c-3": [
  { t: "classer", titre: "Bon réflexe ou mauvaise idée ?", cats: ["Protège", "Ne protège pas"], items: [["Se laver les mains avec du savon", 0], ["Désinfecter une plaie avec un antiseptique", 0], ["Prendre des antibiotiques contre un rhume (virus)", 1], ["Être vacciné", 0], ["Partager sa gourde quand on est malade", 1], ["Tousser dans son coude", 0]] },
  { t: "paires", titre: "Microbes et défenses", items: [["Bactérie", "Micro-organisme d'une seule cellule"], ["Virus", "Plus petit qu'une bactérie, se multiplie dans nos cellules"], ["Antiseptique", "Tue les microbes sur la peau ou une plaie"], ["Vaccin", "Prépare le corps à se défendre contre un microbe"], ["Antibiotique", "Médicament contre les bactéries"]] }
],
"sv-c-4": [
  { t: "ordre", titre: "Du stimulus à la réaction", items: [["Un organe des sens capte un stimulus"], ["Un message nerveux part par un nerf"], ["Le cerveau analyse et décide"], ["Un message nerveux part vers les muscles"], ["Les muscles se contractent : c'est la réaction"]] },
  { t: "vf", titre: "Le système nerveux", items: [["L'alcool ralentit les réactions", true, ""], ["Le manque de sommeil n'a aucun effet sur l'attention", false, ""], ["Les écrans le soir peuvent retarder l'endormissement", true, ""], ["Les messages nerveux circulent dans les nerfs", true, ""]] }
],
"sv-c-5": [
  { t: "paires", titre: "Puberté et reproduction", items: [["Puberté", "Période où le corps devient capable de se reproduire"], ["Ovaires", "Produisent les ovules"], ["Testicules", "Produisent les spermatozoïdes"], ["Règles", "Écoulement de sang lié au cycle chez la fille"], ["Fécondation", "Union d'un ovule et d'un spermatozoïde"]] }
],
"sv-m-1": [
  { t: "ordre", titre: "La démarche scientifique", items: [["Observer et poser un problème"], ["Formuler une hypothèse"], ["Concevoir une expérience avec un témoin"], ["Réaliser l'expérience et noter les résultats"], ["Conclure : l'hypothèse est-elle validée ?"]] },
  { t: "vf", titre: "L'expérience témoin", items: [["Une expérience témoin ne change qu'un seul paramètre par rapport à l'expérience", true, ""], ["On peut changer plusieurs paramètres à la fois pour gagner du temps", false, "On ne saurait pas lequel explique le résultat."], ["Une hypothèse peut être fausse", true, "L'expérience sert à la tester."]] }
],
"sv-m-2": [
  { t: "paires", titre: "Un graphique réussi", items: [["Titre", "Dit ce que montre le graphique"], ["Axe horizontal", "Souvent le temps ou ce qu'on fait varier"], ["Axe vertical", "Ce qu'on mesure"], ["Unités", "Indiquées sur chaque axe"], ["Légende", "Explique les couleurs ou les courbes"]] }
],
/* ---------- Physique-chimie ---------- */
"pc-m-1": [
  { t: "paires", titre: "Les changements d'état", items: [["Solide → liquide", "Fusion"], ["Liquide → solide", "Solidification"], ["Liquide → gaz", "Vaporisation"], ["Gaz → liquide", "Liquéfaction"]] }
],
"pc-m-2": [
  { t: "classer", titre: "Homogène ou hétérogène ?", cats: ["Homogène", "Hétérogène"], items: [["Eau sucrée", 0], ["Eau et huile", 1], ["Sirop dilué", 0], ["Eau boueuse", 1], ["Air", 0], ["Jus d'orange avec pulpe", 1]] },
  { t: "paires", titre: "Séparer un mélange", items: [["Décantation", "Laisser reposer pour que les particules tombent"], ["Filtration", "Retenir les particules avec un filtre"], ["Évaporation", "Récupérer le sel dissous dans l'eau"], ["Distillation", "Séparer des liquides en les vaporisant"], ["Ampoule à décanter", "Séparer deux liquides non miscibles"]] }
],
"pc-m-3": [
  { t: "paires", titre: "Unités", items: [["Masse", "kilogramme (kg) ou gramme (g)"], ["Volume", "litre (L) ou m³"], ["1 L", "1 dm³"], ["1 mL", "1 cm³"], ["Masse d'1 L d'eau", "environ 1 kg"]] },
  { t: "vf", titre: "Conservation", items: [["Quand la glace fond, sa masse se conserve", true, ""], ["Quand on dissout du sucre, la masse totale diminue", false, "Elle se conserve : masse d'eau + masse de sucre."], ["On mesure un volume de liquide avec une éprouvette graduée", true, ""], ["On mesure une masse avec une balance", true, ""]] }
],
"pc-m-4": [
  { t: "paires", titre: "Molécules", items: [["Eau", "H₂O"], ["Dioxygène", "O₂"], ["Dioxyde de carbone", "CO₂"], ["Diazote", "N₂"], ["Dihydrogène", "H₂"]] },
  { t: "classer", titre: "Réactif ou produit (combustion du carbone) ?", cats: ["Réactif", "Produit"], items: [["Carbone", 0], ["Dioxygène", 0], ["Dioxyde de carbone", 1]] }
],
"pc-e-1": [
  { t: "paires", titre: "Conversions d'énergie", items: [["Panneau solaire", "Lumineuse → électrique"], ["Éolienne", "Mouvement (vent) → électrique"], ["Lampe", "Électrique → lumineuse (et thermique)"], ["Moteur électrique", "Électrique → mouvement"], ["Pile", "Chimique → électrique"]] },
  { t: "classer", titre: "Source renouvelable ou non ?", cats: ["Renouvelable", "Non renouvelable"], items: [["Soleil", 0], ["Pétrole", 1], ["Vent", 0], ["Gaz", 1], ["Biomasse (bois)", 0], ["Uranium", 1]] }
],
"pc-e-2": [
  { t: "classer", titre: "Conducteur ou isolant ?", cats: ["Conducteur", "Isolant"], items: [["Cuivre", 0], ["Plastique", 1], ["Fer", 0], ["Bois sec", 1], ["Aluminium", 0], ["Verre", 1], ["Mine de crayon (graphite)", 0], ["Caoutchouc", 1]] },
  { t: "paires", titre: "Symboles normalisés", items: [["Cercle avec une croix", "Lampe"], ["Deux traits parallèles inégaux", "Pile (générateur)"], ["Trait en biais entre deux points", "Interrupteur ouvert"], ["Cercle avec un M", "Moteur"], ["Triangle avec un trait", "Diode"]] }
],
"pc-s-1": [
  { t: "paires", titre: "Décrire un mouvement", items: [["Trajectoire", "Ensemble des positions occupées"], ["Rectiligne", "Trajectoire en ligne droite"], ["Circulaire", "Trajectoire en cercle"], ["Uniforme", "Vitesse constante"], ["Accéléré", "Vitesse qui augmente"]] }
],
"pc-s-2": [
  { t: "classer", titre: "Source primaire ou objet diffusant ?", cats: ["Source primaire", "Objet diffusant"], items: [["Le Soleil", 0], ["La Lune", 1], ["Une lampe allumée", 0], ["Un livre", 1], ["Une flamme", 0], ["Un mur blanc", 1]] }
],
"pc-s-3": [
  { t: "vf", titre: "Le son", items: [["Le son a besoin d'un milieu matériel pour se propager", true, "Air, eau, solides…"], ["Le son se propage dans le vide", false, "Dans l'espace, il n'y a pas de son."], ["Dans l'air, le son va à environ 340 m/s", true, ""], ["Le son va plus vite dans l'eau que dans l'air", true, "Environ 1 500 m/s."], ["La lumière va moins vite que le son", false, "La lumière est bien plus rapide : on voit l'éclair avant d'entendre le tonnerre."]] }
],
/* ---------- Technologie ---------- */
"te-o-1": [
  { t: "paires", titre: "Le vocabulaire de l'objet technique", items: [["Besoin", "Ce qui est utile ou nécessaire à l'utilisateur"], ["Fonction d'usage", "À quoi sert l'objet"], ["Contrainte", "Condition à respecter (prix, taille, sécurité…)"], ["Cahier des charges", "Document qui liste fonctions et contraintes"]] }
],
"te-o-2": [
  { t: "classer", titre: "Quelle famille de matériaux ?", cats: ["Métaux", "Matières plastiques", "Matériaux organiques", "Céramiques et verre"], items: [["Aluminium", 0], ["PVC", 1], ["Bois", 2], ["Verre", 3], ["Acier", 0], ["Coton", 2], ["Polystyrène", 1], ["Porcelaine", 3]] }
],
"te-o-3": [
  { t: "classer", titre: "Chaîne d'information ou d'énergie ?", cats: ["Chaîne d'information", "Chaîne d'énergie"], items: [["Capteur de lumière", 0], ["Moteur (actionneur)", 1], ["Carte programmable (traiter)", 0], ["Batterie (alimenter)", 1], ["Engrenages (transmettre)", 1], ["Bouton-poussoir", 0]] },
  { t: "ordre", titre: "La chaîne d'information", items: [["Acquérir (capteur)"], ["Traiter (programme)"], ["Communiquer (vers l'actionneur ou l'utilisateur)"]] }
],
"te-p-1": [
  { t: "paires", titre: "Représenter un objet", items: [["Croquis", "Dessin rapide à main levée"], ["Schéma", "Représentation simplifiée avec des symboles"], ["Vue de face", "L'objet vu de devant"], ["Modélisation 3D", "Objet créé sur ordinateur, visible sous tous les angles"]] }
],
"te-p-2": [
  { t: "ordre", titre: "Un éclairage automatique", items: [["Le capteur mesure la luminosité"], ["SI il fait sombre"], ["ALORS allumer la lampe"], ["SINON éteindre la lampe"], ["Recommencer en boucle"]] }
]
});
Object.assign(window.ACTIVITES, {
/* ---------- Anglais ---------- */
"an-g-1": [
  { t: "classer", titre: "Présent simple ou be + V-ing ?", cats: ["Présent simple", "Be + V-ing"], items: [["She plays tennis every Saturday.", 0], ["Look! It is raining.", 1], ["I usually walk to school.", 0], ["They are watching TV right now.", 1], ["He doesn't like fish.", 0], ["We are having lunch at the moment.", 1]] },
  { t: "paires", titre: "Compléter", items: [["He ___ (play) football.", "plays"], ["___ you like pizza?", "Do"], ["She ___ (not / like) rain.", "doesn't like"], ["I am ___ (read) a book now.", "reading"], ["___ she speak English?", "Does"]] }
],
"an-g-2": [
  { t: "paires", titre: "Verbes irréguliers", items: [["go", "went"], ["be", "was / were"], ["have", "had"], ["come", "came"], ["see", "saw"], ["do", "did"], ["eat", "ate"], ["buy", "bought"]] },
  { t: "vf", titre: "Le prétérit", items: [["« I didn't went » est correct", false, "Après did / didn't, le verbe est à la base verbale : I didn't go."], ["Les verbes réguliers prennent -ed au prétérit", true, "played, watched…"], ["« Did you see the film? » est une question au passé", true, ""], ["« Yesterday » s'emploie souvent avec le prétérit", true, ""]] }
],
"an-g-3": [
  { t: "classer", titre: "Will ou be going to ?", cats: ["Prédiction (will)", "Intention, projet (be going to)"], items: [["I think it will snow tomorrow.", 0], ["I'm going to visit my grandma this weekend.", 1], ["Robots will do our homework one day.", 0], ["She's going to learn the guitar.", 1]] }
],
"an-g-4": [
  { t: "paires", titre: "Les modaux", items: [["can", "capacité, permission"], ["must", "obligation"], ["mustn't", "interdiction"], ["should", "conseil"], ["may / might", "possibilité"]] }
],
"an-g-5": [
  { t: "paires", titre: "Les mots interrogatifs", items: [["Who", "Qui"], ["What", "Que, quoi"], ["Where", "Où"], ["When", "Quand"], ["Why", "Pourquoi"], ["How", "Comment"], ["How old", "Quel âge"], ["How much", "Combien (prix)"]] }
],
"an-g-6": [
  { t: "paires", titre: "Comparatifs et superlatifs", items: [["tall", "taller / the tallest"], ["big", "bigger / the biggest"], ["beautiful", "more beautiful / the most beautiful"], ["good", "better / the best"], ["bad", "worse / the worst"], ["easy", "easier / the easiest"]] }
],
"an-g-7": [
  { t: "paires", titre: "Possessifs", items: [["I", "my"], ["you", "your"], ["he", "his"], ["she", "her"], ["it", "its"], ["we", "our"], ["they", "their"]] },
  { t: "vf", titre: "Le génitif", items: [["« Tom's bike » = le vélo de Tom", true, ""], ["« My parents' house » : apostrophe après le s du pluriel", true, ""], ["« Its » avec une apostrophe (it's) veut dire « son »", false, "It's = it is. Le possessif est its, sans apostrophe."]] }
],
"an-g-8": [
  { t: "paires", titre: "Pluriels irréguliers", items: [["child", "children"], ["man", "men"], ["woman", "women"], ["foot", "feet"], ["tooth", "teeth"], ["mouse", "mice"]] },
  { t: "classer", titre: "Much ou many ?", cats: ["much", "many"], items: [["___ friends", 1], ["___ water", 0], ["___ money", 0], ["___ books", 1], ["___ time", 0], ["___ people", 1]] }
],
"an-g-9": [
  { t: "paires", titre: "Souhaits et conseils", items: [["I would like…", "Je voudrais…"], ["I want to…", "Je veux…"], ["If it rains, I stay home.", "S'il pleut, je reste à la maison."], ["If I were you…", "Si j'étais toi…"]] }
],
"an-v-1": [
  { t: "paires", titre: "La famille", items: [["mother", "mère"], ["brother", "frère"], ["aunt", "tante"], ["uncle", "oncle"], ["cousin", "cousin / cousine"], ["grandparents", "grands-parents"]] },
  { t: "paires", titre: "Portrait et émotions", items: [["shy", "timide"], ["funny", "drôle"], ["tall", "grand"], ["curly hair", "cheveux bouclés"], ["happy", "heureux"], ["angry", "en colère"], ["tired", "fatigué"]] }
],
"an-v-2": [
  { t: "paires", titre: "École et loisirs", items: [["maths", "mathématiques"], ["history", "histoire"], ["science", "sciences"], ["PE", "EPS (sport)"], ["timetable", "emploi du temps"], ["break", "récréation"], ["hobby", "loisir"]] },
  { t: "ordre", titre: "Une journée", items: [["I wake up at seven."], ["I have breakfast."], ["I go to school by bus."], ["I have lunch at the canteen."], ["I do my homework."], ["I go to bed at ten."]] }
],
"an-v-3": [
  { t: "paires", titre: "En ville et en voyage", items: [["train station", "gare"], ["library", "bibliothèque"], ["turn left", "tourner à gauche"], ["go straight on", "aller tout droit"], ["next to", "à côté de"], ["it's sunny", "il fait beau"], ["it's windy", "il y a du vent"]] }
],
"an-v-4": [
  { t: "paires", titre: "Relier ses idées", items: [["and", "et"], ["but", "mais"], ["because", "parce que"], ["then", "ensuite"], ["however", "cependant"], ["I think that…", "Je pense que…"], ["I agree", "Je suis d'accord"]] }
],
"an-v-5": [
  { t: "paires", titre: "Dates et heures", items: [["first", "1st"], ["second", "2nd"], ["third", "3rd"], ["half past three", "3 h 30"], ["quarter to five", "4 h 45"], ["quarter past two", "2 h 15"], ["Wednesday", "mercredi"]] },
  { t: "ordre", titre: "Les mois de l'année", items: [["January"], ["March"], ["May"], ["July"], ["September"], ["November"]] }
],
"an-c-1": [
  { t: "paires", titre: "Mots transparents", items: [["animal", "animal"], ["important", "important"], ["family", "famille"], ["to visit", "visiter"], ["delicious", "délicieux"]] },
  { t: "vf", titre: "Faux amis", items: [["« Actually » veut dire « actuellement »", false, "Actually = en fait."], ["« Library » veut dire « librairie »", false, "Library = bibliothèque ; librairie = bookshop."], ["« Sensible » veut dire « raisonnable »", true, ""], ["« Car » veut dire « voiture »", true, ""]] }
],
"an-c-2": [
  { t: "ordre", titre: "Écrire un email", items: [["Hi Sam,"], ["Thank you for your email."], ["Last weekend, I went to the beach with my family."], ["What about you?"], ["See you soon,"], ["Emma"]] }
],
"an-c-3": [
  { t: "ordre", titre: "Se présenter à l'oral", items: [["Hello, my name is…"], ["I'm twelve years old."], ["I live in France."], ["I like drawing and music."], ["Thank you for listening!"]] }
],
"an-c-4": [
  { t: "classer", titre: "Prononciation du -ed", cats: ["/t/", "/d/", "/ɪd/"], items: [["walked", 0], ["played", 1], ["wanted", 2], ["watched", 0], ["opened", 1], ["needed", 2]] }
],
"an-cu-1": [
  { t: "paires", titre: "Pays et capitales", items: [["United Kingdom", "London"], ["United States", "Washington, D.C."], ["Canada", "Ottawa"], ["Australia", "Canberra"], ["Ireland", "Dublin"], ["Scotland", "Edinburgh"]] },
  { t: "paires", titre: "Fêtes et traditions", items: [["Halloween", "31 octobre"], ["Guy Fawkes Night", "5 novembre"], ["Thanksgiving (États-Unis)", "4e jeudi de novembre"], ["Christmas", "25 décembre"], ["Canada Day", "1er juillet"]] }
],
/* ---------- Espagnol ---------- */
"es-g-1": [
  { t: "paires", titre: "Conjuguer au présent", items: [["hablar (yo)", "hablo"], ["comer (tú)", "comes"], ["vivir (nosotros)", "vivimos"], ["hablar (ellos)", "hablan"], ["comer (vosotros)", "coméis"], ["vivir (él)", "vive"]] }
],
"es-g-2": [
  { t: "paires", titre: "Verbes essentiels", items: [["ser (yo)", "soy"], ["estar (yo)", "estoy"], ["tener (yo)", "tengo"], ["ir (yo)", "voy"], ["ser (ellos)", "son"], ["tener (tú)", "tienes"]] },
  { t: "classer", titre: "Ser ou estar ?", cats: ["ser", "estar"], items: [["___ francesa (nationalité)", 0], ["___ cansada (état passager)", 1], ["___ en Madrid (lieu)", 1], ["___ alta (caractéristique)", 0], ["___ contenta hoy", 1], ["___ profesora (métier)", 0]] }
],
"es-g-3": [
  { t: "classer", titre: "Gusta ou gustan ?", cats: ["me gusta", "me gustan"], items: [["___ el chocolate", 0], ["___ los perros", 1], ["___ leer", 0], ["___ las películas", 1], ["___ el fútbol", 0], ["___ los videojuegos", 1]] }
],
"es-g-4": [
  { t: "paires", titre: "Articles", items: [["casa", "la casa"], ["libro", "el libro"], ["libros", "los libros"], ["mesas", "las mesas"], ["problema", "el problema"], ["mano", "la mano"]] }
],
"es-g-5": [
  { t: "paires", titre: "Possessifs et démonstratifs", items: [["mon livre", "mi libro"], ["ta maison", "tu casa"], ["son chien", "su perro"], ["notre ville", "nuestra ciudad"], ["ce garçon-ci", "este chico"], ["cette fille-là (loin)", "aquella chica"]] }
],
"es-g-6": [
  { t: "paires", titre: "Mots interrogatifs", items: [["¿Qué?", "Quoi ?"], ["¿Quién?", "Qui ?"], ["¿Dónde?", "Où ?"], ["¿Cuándo?", "Quand ?"], ["¿Cuántos?", "Combien ?"], ["¿Cómo?", "Comment ?"], ["¿Por qué?", "Pourquoi ?"]] }
],
"es-g-7": [
  { t: "classer", titre: "Muy ou mucho ?", cats: ["muy", "mucho / mucha"], items: [["Es ___ simpático.", 0], ["Tengo ___ hambre.", 1], ["Hace ___ calor.", 1], ["Está ___ cansada.", 0], ["Hay ___ gente.", 1], ["Es ___ grande.", 0]] }
],
"es-g-8": [
  { t: "paires", titre: "Ir a + infinitif", items: [["Voy a estudiar.", "Je vais étudier."], ["Vamos a viajar.", "Nous allons voyager."], ["¿Vas a venir?", "Tu vas venir ?"], ["Van a comer.", "Ils vont manger."]] }
],
"es-v-1": [
  { t: "paires", titre: "Se présenter", items: [["Hola", "Bonjour / salut"], ["¿Qué tal?", "Ça va ?"], ["Me llamo Emma.", "Je m'appelle Emma."], ["Tengo doce años.", "J'ai douze ans."], ["Soy de Francia.", "Je suis de France."], ["Vivo en…", "J'habite à…"], ["Hasta luego", "À plus tard"]] }
],
"es-v-2": [
  { t: "paires", titre: "Nombres", items: [["once", "11"], ["doce", "12"], ["quince", "15"], ["veinte", "20"], ["treinta", "30"], ["cien", "100"]] },
  { t: "ordre", titre: "Los días de la semana", items: [["lunes"], ["martes"], ["miércoles"], ["jueves"], ["viernes"], ["sábado"], ["domingo"]] }
],
"es-v-3": [
  { t: "paires", titre: "La famille et le portrait", items: [["la madre", "la mère"], ["el hermano", "le frère"], ["los abuelos", "les grands-parents"], ["alto", "grand"], ["moreno", "brun"], ["simpático", "sympathique"], ["tener el pelo rubio", "avoir les cheveux blonds"]] }
],
"es-v-4": [
  { t: "paires", titre: "Le collège et les loisirs", items: [["las matemáticas", "les maths"], ["la historia", "l'histoire"], ["el recreo", "la récréation"], ["el horario", "l'emploi du temps"], ["nadar", "nager"], ["dibujar", "dessiner"], ["jugar al fútbol", "jouer au foot"]] }
],
"es-v-5": [
  { t: "paires", titre: "Maison, ville et nourriture", items: [["la cocina", "la cuisine"], ["el dormitorio", "la chambre"], ["la panadería", "la boulangerie"], ["el pan", "le pain"], ["el agua", "l'eau"], ["la manzana", "la pomme"], ["el pescado", "le poisson (à manger)"]] }
],
"es-p-1": [
  { t: "paires", titre: "Les sons de l'espagnol", items: [["j (jamón)", "son raclé, comme un « r » du fond de la gorge"], ["ñ (España)", "« gn » comme dans montagne"], ["ll (llamo)", "proche du « y » de yeux"], ["rr (perro)", "« r » roulé fort"], ["u (luna)", "« ou »"]] },
  { t: "vf", titre: "L'accent écrit", items: [["Les mots terminés par une voyelle, -n ou -s sont accentués sur l'avant-dernière syllabe", true, "casa, hablan."], ["Un accent écrit indique une syllabe accentuée qui ne suit pas la règle", true, "café, árbol."], ["« Sí » (oui) et « si » (si) ont le même sens", false, "L'accent distingue les deux mots."]] }
],
"es-p-2": [
  { t: "paires", titre: "Pays et capitales", items: [["España", "Madrid"], ["México", "Ciudad de México"], ["Argentina", "Buenos Aires"], ["Perú", "Lima"], ["Colombia", "Bogotá"], ["Chile", "Santiago"]] },
  { t: "paires", titre: "Fêtes", items: [["Día de Muertos", "Mexique, 1er et 2 novembre"], ["Reyes Magos", "6 janvier, cadeaux des Rois mages"], ["Nochebuena", "Soir du 24 décembre"], ["Semana Santa", "Semaine avant Pâques, processions"], ["La Tomatina", "Bataille de tomates à Buñol"]] }
]
});
