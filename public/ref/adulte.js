// Espace adulte « Mes langues » : thèmes d'apprentissage pour un adulte débutant.
// ca = anglais du Canada (voyage d'abord, travail ensuite), de = allemand (départ de zéro).
// Chaque thème sert à « Comprendre », à créer des cartes de révision, à « Répéter » et à « Parler ».
window.ADULTE = {
  ca: {
    lab: "Anglais (Canada)",
    nom: "anglais",
    niveau: "A1 vers A2, adulte débutant avec quelques restes du collège, anglais du Canada",
    quotidien: "des situations de voyage au Canada",
    themes: [
      { id: "ca-b", nom: "Bases", items: [
        "Se présenter et faire connaissance",
        "Nombres, prix, heure et dates",
        "Poser les questions essentielles (what, where, when, how much…)",
        "Être et avoir : to be et to have",
        "Formules de politesse canadiennes (please, thank you, sorry, excuse me)" ] },
      { id: "ca-g", nom: "Grammaire clé", items: [
        "Can, could, would, should : bien les distinguer",
        "I would like… : demander poliment",
        "Must, have to, don't have to",
        "May et might : la possibilité",
        "Présent simple et présent en -ing",
        "Le passé : prétérit et verbes irréguliers courants",
        "Le futur : will et be going to",
        "Comparer : bigger, more expensive, the best" ] },
      { id: "ca-v", nom: "Voyage au Canada", items: [
        "À l'aéroport et à la douane",
        "À l'hôtel ou dans un logement loué",
        "Transports : bus, métro, taxi, location de voiture",
        "Au restaurant et au café (Tim Hortons)",
        "Faire des achats : prix, taxes et pourboires",
        "Demander son chemin",
        "Urgences, pharmacie et santé" ] },
      { id: "ca-c", nom: "Vie et culture canadiennes", items: [
        "Parler de la météo et des saisons",
        "Le small talk avec un voisin ou un collègue",
        "Vocabulaire canadien (washroom, toque, loonie, toonie, double-double…)",
        "Provinces, villes et bilinguisme anglais-français" ] },
      { id: "ca-t", nom: "Travail (pour plus tard)", items: [
        "Se présenter professionnellement",
        "Écrire un e-mail simple",
        "Passer un entretien d'embauche",
        "Participer à une réunion" ] }
    ],
    scenes: [
      "Passer la douane à l'arrivée au Canada",
      "Prendre sa chambre à l'hôtel",
      "Commander chez Tim Hortons",
      "Louer une voiture",
      "Demander son chemin dans la rue",
      "Faire connaissance avec un voisin",
      "Acheter des vêtements chauds pour l'hiver",
      "Se présenter à un entretien d'embauche"
    ]
  },
  de: {
    lab: "Allemand",
    nom: "allemand",
    niveau: "A1, débutant complet en allemand (Hochdeutsch)",
    quotidien: "des situations de la vie courante en Allemagne",
    themes: [
      { id: "de-p", nom: "Premiers pas", items: [
        "Saluer et se présenter",
        "La prononciation : ch, ü, ö, ä, ei, ie, z, w",
        "Nombres, prix, heure et dates",
        "Les questions en W (wer, was, wo, wann, wie)" ] },
      { id: "de-g", nom: "Grammaire de base", items: [
        "Le genre des noms : der, die, das",
        "Sein et haben au présent",
        "Le présent des verbes réguliers",
        "Le verbe en deuxième position dans la phrase",
        "La négation : nicht et kein",
        "L'accusatif : les bases",
        "Können, möchten, müssen",
        "Le passé composé (Perfekt) : les bases" ] },
      { id: "de-v", nom: "Voyage", items: [
        "À l'hôtel",
        "Prendre le train et les transports",
        "Au restaurant et au café",
        "Faire des courses",
        "Demander son chemin",
        "Urgences et pharmacie" ] },
      { id: "de-q", nom: "Vie quotidienne", items: [
        "La famille",
        "Les loisirs",
        "La météo",
        "Le travail" ] }
    ],
    scenes: [
      "Se présenter à quelqu'un",
      "Commander au café",
      "Prendre sa chambre à l'hôtel",
      "Acheter un billet de train",
      "Demander son chemin",
      "Faire ses courses"
    ]
  }
};
