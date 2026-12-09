// Référentiel de 5e, année scolaire 2026-2027.
// Sources : programmes de français et de mathématiques du cycle 4 (arrêté du 18 février 2026, BO n°10 du 5 mars 2026)
// et programme d'histoire-géographie du cycle 4 (BO n°31 du 30 juillet 2020).
// Format : matière > thème > compétence [identifiant, intitulé, notions].
// Pour ajouter une classe : copier ce fichier en 4e.js, changer classe/annee/matieres, et l'ajouter dans index.html.
window.REFS = window.REFS || {};
window.REFS["5e"] = {
  classe: "5e",
  annee: "2026-2027",
  sources: "Programmes de français et de mathématiques du cycle 4 (BO n°10 du 5 mars 2026) et programme d'histoire-géographie du cycle 4 (BO n°31 du 30 juillet 2020).",
  matieres: [
 {id:"ma",nom:"Mathématiques",themes:[
  {id:"ma-nc",nom:"Nombres et calculs",c:[
   ["ma-nc-1","Nombres relatifs : repérer, comparer, ranger","droite graduée, opposé, distance à zéro, ordre"],
   ["ma-nc-2","Additionner et soustraire des nombres relatifs","somme, différence, ajouter l'opposé"],
   ["ma-nc-3","Fractions : égalité, comparaison, simplification","fractions égales, simplifier, comparer, placer sur une droite graduée"],
   ["ma-nc-4","Additionner et soustraire des fractions","même dénominateur, dénominateurs multiples l'un de l'autre"],
   ["ma-nc-5","Prendre une fraction d'une quantité","fraction d'un nombre, fraction et division"],
   ["ma-nc-6","Carrés et cubes : premières puissances","5², 2³, calcul mental"],
   ["ma-nc-7","Priorités opératoires et calcul mental","parenthèses, multiplication avant addition, automatismes"],
   ["ma-nc-8","Calcul littéral : écrire et utiliser une expression","lettre, substitution, 3×a = 3a, distributivité simple"],
   ["ma-nc-9","Équations : tester une égalité, résoudre un problème","tester si un nombre est solution, mettre un problème en équation"],
   ["ma-nc-10","Durées, masses et capacités","conversions, calculs de durées, litres et cm³"]]},
  {id:"ma-eg",nom:"Espace et géométrie",c:[
   ["ma-eg-1","Se repérer sur une droite et dans le plan","abscisse, coordonnées, repère"],
   ["ma-eg-2","Somme des angles d'un triangle","180°, angle manquant, démonstration"],
   ["ma-eg-3","Droites remarquables du triangle","médiatrice, hauteur, médiane"],
   ["ma-eg-4","Aire du triangle et des figures usuelles","base × hauteur ÷ 2, unités d'aire"],
   ["ma-eg-5","Parallélogrammes et leurs propriétés","côtés opposés, diagonales, centre de symétrie"],
   ["ma-eg-6","Symétrie centrale (demi-tour)","construire un symétrique, centre de symétrie"],
   ["ma-eg-7","Solides : pavé, cube, prisme droit, cylindre","patrons, faces, arêtes, volume du pavé droit"],
   ["ma-eg-8","Démontrer et trouver un contre-exemple","propriété, déduction, contre-exemple"]]},
  {id:"ma-od",nom:"Données et probabilités",c:[
   ["ma-od-1","Lire et construire tableaux et diagrammes","diagramme en barres, circulaire, tableur"],
   ["ma-od-2","Calculer une fréquence","effectif, fréquence, pourcentage"],
   ["ma-od-3","Calculer une moyenne simple","somme des valeurs divisée par leur nombre"],
   ["ma-od-4","Probabilités : vocabulaire et expériences","issue, événement, certain, impossible, fréquence et probabilité"]]},
  {id:"ma-pf",nom:"Proportionnalité et fonctions",c:[
   ["ma-pf-1","Reconnaître une situation de proportionnalité","tableau, coefficient de proportionnalité, graphique"],
   ["ma-pf-2","Calculer une quatrième proportionnelle","coefficient, passage par l'unité, propriétés de linéarité"],
   ["ma-pf-3","Pourcentages et proportions","appliquer un pourcentage, exprimer une proportion"],
   ["ma-pf-4","Grandeurs quotients : la vitesse","distance, durée, km/h"],
   ["ma-pf-5","Tableaux de valeurs, graphiques et formules","« en fonction de », lire un graphique cartésien"]]},
  {id:"ma-pi",nom:"Pensée informatique",c:[
   ["ma-pi-1","Programmer par blocs","instructions, séquence, Scratch"],
   ["ma-pi-2","Boucles simples","répéter n fois"]]}]},
 {id:"fr",nom:"Français",themes:[
  {id:"fr-gr",nom:"Grammaire",c:[
   ["fr-gr-1","Classes de mots (nature)","nom, verbe, adjectif, déterminant, pronom, adverbe, préposition, conjonction"],
   ["fr-gr-2","Fonctions dans la phrase","sujet, COD, COI, attribut du sujet, complément circonstanciel"],
   ["fr-gr-3","Le groupe nominal étendu","adjectif, complément du nom, proposition relative"],
   ["fr-gr-4","Phrase simple et phrase complexe","propositions, juxtaposition, coordination, subordination"],
   ["fr-gr-5","La proposition subordonnée relative","antécédent, qui, que, dont, où"],
   ["fr-gr-6","Paroles rapportées","discours direct, discours indirect, verbes de parole"],
   ["fr-gr-7","Analyser par manipulations","remplacer, supprimer, déplacer"]]},
  {id:"fr-cj",nom:"Conjugaison",c:[
   ["fr-cj-1","Présent, imparfait et futur de l'indicatif","terminaisons, radical, verbes irréguliers fréquents"],
   ["fr-cj-2","Le passé simple","terminaisons des trois groupes, verbes irréguliers"],
   ["fr-cj-3","Passé composé et plus-que-parfait","auxiliaire être ou avoir, participe passé"],
   ["fr-cj-4","Conditionnel présent et impératif présent","formation, emplois"],
   ["fr-cj-5","Passé antérieur et futur antérieur","formation sur un modèle"],
   ["fr-cj-6","Valeurs des temps du récit","imparfait (description, habitude), passé simple (actions)"]]},
  {id:"fr-or",nom:"Orthographe",c:[
   ["fr-or-1","Accord sujet-verbe","sujet éloigné, sujet inversé"],
   ["fr-or-2","Accords dans le groupe nominal","déterminant, nom, adjectif, relative"],
   ["fr-or-3","Accord du participe passé","avec être, avec avoir quand le COD est placé avant"],
   ["fr-or-4","Homophones grammaticaux","a/à, et/est, son/sont, ces/ses, on/ont"],
   ["fr-or-5","Orthographe des mots","familles de mots, étymologie, rectifications de 1990"]]},
  {id:"fr-vo",nom:"Vocabulaire",c:[
   ["fr-vo-1","Trouver le sens d'un mot","contexte, dictionnaire, sens propre et figuré"],
   ["fr-vo-2","Formation des mots","radical, préfixe, suffixe, famille de mots"],
   ["fr-vo-3","Relations entre les mots","synonymes, antonymes, champ lexical"]]},
  {id:"fr-li",nom:"Lecture et littérature",c:[
   ["fr-li-1","Devenir héroïne, héros : destins romanesques","roman, personnage, narrateur, schéma narratif"],
   ["fr-li-2","Voyager en poésie : « Du monde entier au cœur du monde »","vers, strophe, rime, images, figures de style"],
   ["fr-li-3","Expérimenter et jouer au théâtre : la société sens dessus dessous","comédie, réplique, didascalie, procédés comiques"],
   ["fr-li-4","Imaginer, sentir, raisonner : des histoires pour plaire et instruire","fable, conte, morale"],
   ["fr-li-5","Comprendre un texte et son implicite","idée principale, inférence, justifier avec le texte"]]},
  {id:"fr-ec",nom:"Écriture",c:[
   ["fr-ec-1","Écrire un texte d'une trentaine de lignes","consigne, idées, brouillon, révision, correction"],
   ["fr-ec-2","Résumer un texte","idées essentielles, reformuler"],
   ["fr-ec-3","Répondre de façon argumentée","affirmer, justifier, citer le texte"]]}]},
 {id:"hg",nom:"Histoire-géographie",themes:[
  {id:"hg-h1",nom:"Chrétientés et islam (VIe-XIIIe s.)",c:[
   ["hg-h1-1","Byzance et l'Europe carolingienne","Empire byzantin, Constantinople, Charlemagne, sacre de 800, chrétientés d'Orient et d'Occident"],
   ["hg-h1-2","De la naissance de l'islam à la prise de Bagdad","Mahomet, Hégire (622), califes, Bagdad, sciences et cultures, prise de Bagdad par les Mongols (1258)"],
   ["hg-h1-3","Des mondes en contact","échanges commerciaux et culturels, croisades, conflits et coexistences"]]},
  {id:"hg-h2",nom:"Occident féodal (XIe-XVe s.)",c:[
   ["hg-h2-1","L'ordre seigneurial et les campagnes","seigneurie, château fort, paysans, défrichements, vassal et suzerain"],
   ["hg-h2-2","Une nouvelle société urbaine","essor des villes, marchands, artisans, foires, bourgeois"],
   ["hg-h2-3","L'Église dans la société médiévale","clergé, monastères, cathédrales, place de l'Église dans la vie des fidèles"],
   ["hg-h2-4","L'affirmation de l'État monarchique","Capétiens et Valois, Philippe Auguste, Saint Louis, guerre de Cent Ans, Jeanne d'Arc"]]},
  {id:"hg-h3",nom:"L'Europe et le monde aux XVIe-XVIIe s.",c:[
   ["hg-h3-1","Le monde au temps de Charles Quint et Soliman","grandes découvertes, 1492, empires, conquête de l'Amérique, Empire ottoman"],
   ["hg-h3-2","Humanisme, réformes et conflits religieux","Renaissance, imprimerie, Luther, Calvin, guerres de Religion, édit de Nantes (1598)"],
   ["hg-h3-3","Du prince de la Renaissance au roi absolu","François Ier, Henri IV, Louis XIV, Versailles, monarchie absolue"]]},
  {id:"hg-g1",nom:"Démographie et inégal développement",c:[
   ["hg-g1-1","La croissance démographique et ses effets","population mondiale, natalité, mortalité, transition démographique"],
   ["hg-g1-2","Richesse et pauvreté dans le monde","IDH, inégalités de développement, pays riches et pays pauvres"]]},
  {id:"hg-g2",nom:"Des ressources à gérer",c:[
   ["hg-g2-1","L'énergie et l'eau, des ressources à ménager","énergies fossiles et renouvelables, accès à l'eau, gestion durable"],
   ["hg-g2-2","Nourrir une humanité en croissance","agriculture, sécurité alimentaire, malnutrition, agriculture durable"]]},
  {id:"hg-g3",nom:"Risques et changement global",c:[
   ["hg-g3-1","Le changement global et ses effets","réchauffement climatique, effets régionaux, s'adapter"],
   ["hg-g3-2","Prévenir les risques industriels et technologiques","aléa, enjeu, vulnérabilité, prévention, exemple d'un accident industriel"]]},
  {id:"hg-m",nom:"Repères et méthodes",c:[
   ["hg-m-1","Se repérer dans le temps","siècles, frise chronologique, dates repères de l'année"],
   ["hg-m-2","Analyser un document","nature, auteur, date, idée principale, prélever des informations"],
   ["hg-m-3","Lire une carte et réaliser un croquis","légende, échelle, orientation, figurés"]]}]}
]
};
