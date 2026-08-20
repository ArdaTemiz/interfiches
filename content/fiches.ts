import type { Fiche } from "./types";

/**
 * ⚠️ CONTENU PROVISOIRE — AUCUNE FICHE N'EST ENCORE VALIDÉE.
 *
 * Ces fiches sont des brouillons de travail destinés à figer le gabarit et à
 * servir de base de rédaction. Chaque fiche doit être relue, corrigée, sourcée
 * et signée par le professionnel référent avant toute mise en ligne publique.
 * Tant que `statut` vaut "brouillon", le site affiche un bandeau d'avertissement
 * et la fiche est marquée comme non validée.
 */

const MAJ = "2026-08-16";

export const fiches: Fiche[] = [
  {
    slug: "anticoagulants-oraux",
    titre: "Anticoagulants oraux",
    categorie: "Hémostase",
    risque: "hemorragique",
    risqueLabel: "Risque hémorragique",
    resume:
      "Saignement prolongé lors d'un geste sanglant. L'arrêt intempestif du traitement expose à un risque thrombotique qui est, le plus souvent, supérieur au risque hémorragique.",
    molecules: [
      { dci: "warfarine", marques: ["Coumadine"] },
      { dci: "fluindione", marques: ["Previscan"] },
      { dci: "acénocoumarol", marques: ["Sintrom", "Minisintrom"] },
      { dci: "rivaroxaban", marques: ["Xarelto"] },
      { dci: "apixaban", marques: ["Eliquis"] },
      { dci: "dabigatran", marques: ["Pradaxa"] },
      { dci: "edoxaban", marques: ["Lixiana"] },
    ],
    synonymes: [
      "anticoagulant",
      "anticoagulants",
      "AVK",
      "antivitamine K",
      "anti-vitamine K",
      "AOD",
      "NACO",
      "AOD anticoagulant oral direct",
      "fluidifiant du sang",
      "sang trop liquide",
      "INR",
    ],
    volets: {
      patient: {
        aVerifier: [
          "Le nom exact de votre traitement et depuis quand vous le prenez.",
          "Votre carnet de suivi INR si vous êtes sous anti-vitamine K, avec le dernier résultat.",
          "La raison du traitement (fibrillation auriculaire, phlébite, valve cardiaque…).",
        ],
        conduite: [
          "Signalez toujours votre traitement au dentiste avant le soin, même pour un détartrage.",
          "Apportez votre ordonnance et votre dernier résultat d'INR le jour du rendez-vous.",
          "Après l'intervention, mordez fermement sur la compresse pendant le temps indiqué, sans la changer toutes les deux minutes.",
          "Alimentation froide ou tiède et molle le jour du geste, pas de bain de bouche ni de rinçage énergique les premières 24 heures.",
        ],
        nePasFaire: [
          "N'arrêtez jamais votre anticoagulant de vous-même, même « juste pour le rendez-vous ».",
          "Ne prenez pas d'aspirine ni d'anti-inflammatoire (ibuprofène et apparentés) pour la douleur sans avis médical.",
          "Ne crachez pas et n'aspirez pas avec une paille : cela relance le saignement.",
          "Ne fumez pas dans les heures qui suivent le geste.",
        ],
        alerterSi: [
          "Le saignement continue au-delà du délai indiqué par le dentiste malgré la compression.",
          "Saignement qui reprend abondamment à distance du soin.",
          "Vous avez des sueurs, un malaise, ou vous vous sentez faible.",
          "Vous constatez des hématomes inhabituels ou des urines foncées.",
        ],
      },
      dentiste: {
        aVerifier: [
          "Molécule exacte, posologie, indication et prescripteur.",
          "Sous AVK : INR récent, réalisé dans le délai recommandé avant le geste, et stabilité des derniers résultats.",
          "Sous AOD : heure de la dernière prise, fonction rénale connue, schéma de prise (une ou deux fois par jour).",
          "Traitements associés majorant le risque hémorragique (antiagrégant, AINS).",
          "Niveau de risque hémorragique de l'acte prévu.",
        ],
        conduite: [
          "Privilégier les gestes en début de journée et en début de semaine, pour pouvoir gérer une reprise de saignement.",
          "Geste le plus atraumatique possible, secteur par secteur plutôt que multiple d'emblée.",
          "Hémostase locale systématique : compression, matériau hémostatique résorbable, sutures, gouttière si besoin.",
          "Contrôler l'arrêt du saignement avant de laisser partir le patient et remettre des consignes écrites.",
          "Prendre contact avec le prescripteur avant tout geste à risque hémorragique élevé ou si l'INR est hors zone thérapeutique.",
        ],
        nePasFaire: [
          "Ne pas interrompre ni modifier l'anticoagulation de sa propre initiative.",
          "Ne pas opérer sur un INR non récent, inconnu ou hors zone.",
          "Ne pas prescrire d'AINS en postopératoire.",
          "Attention aux interactions de vos propres prescriptions avec les AVK (notamment miconazole en gel buccal et métronidazole).",
        ],
        alerterSi: [
          "INR hors zone thérapeutique ou instable : différer et contacter le prescripteur.",
          "Saignement non contrôlé par les moyens locaux au fauteuil.",
          "Patient sous anticoagulant et antiagrégant associés, ou avec pathologie hépatique ou rénale évoluée.",
          "Geste à risque élevé chez un patient à haut risque thrombotique : concertation préalable indispensable.",
        ],
      },
      pharmacien: {
        aVerifier: [
          "Observance et bonne compréhension du traitement, en particulier l'heure de prise pour les AOD.",
          "Pour les AVK : régularité du suivi INR et détention du carnet.",
          "Toute automédication en cours : aspirine, ibuprofène, phytothérapie.",
          "Ordonnance dentaire du jour : rechercher une interaction avant de délivrer.",
        ],
        conduite: [
          "Rappeler de signaler l'anticoagulant à tout soignant, dentiste inclus.",
          "Orienter la douleur vers le paracétamol en première intention, en respectant la posologie.",
          "Vérifier systématiquement les antifongiques et antibiotiques prescrits en dentaire chez un patient sous AVK.",
          "Réexpliquer les consignes de compression après extraction et le motif de recours en urgence.",
        ],
        nePasFaire: [
          "Ne pas délivrer d'AINS en conseil chez un patient anticoagulé.",
          "Ne pas délivrer de miconazole en gel buccal à un patient sous AVK : association à proscrire, contacter le prescripteur.",
          "Ne jamais conseiller de suspendre le traitement avant un soin dentaire.",
          "Ne pas banaliser un saignement gingival persistant.",
        ],
        alerterSi: [
          "Saignements spontanés rapportés au comptoir : gingivorragies répétées, hématomes, épistaxis.",
          "INR très au-dessus de la cible ou suivi biologique abandonné.",
          "Association médicamenteuse à risque détectée sur l'ordonnance.",
          "Patient qui déclare avoir arrêté seul son traitement.",
        ],
      },
    },
    arbre: {
      question: "Un geste sanglant est prévu chez un patient sous anticoagulant oral.",
      branches: [
        {
          si: "Acte à faible risque hémorragique et anticoagulation contrôlée",
          alors:
            "Geste réalisable au cabinet sans modification du traitement, avec hémostase locale et consignes écrites.",
        },
        {
          si: "INR hors zone, inconnu ou non récent (AVK)",
          alors: "Différer le geste et contacter le prescripteur pour un contrôle avant reprogrammation.",
        },
        {
          si: "Acte à risque hémorragique élevé, ou patient à haut risque thrombotique, ou comorbidité lourde",
          alors:
            "Concertation préalable avec le prescripteur ; envisager la réalisation en milieu hospitalier.",
        },
      ],
    },
    sources: [],
    validePar: null,
    maj: MAJ,
    statut: "brouillon",
  },

  {
    slug: "antiagregants-plaquettaires",
    titre: "Antiagrégants plaquettaires",
    categorie: "Hémostase",
    risque: "hemorragique",
    risqueLabel: "Risque hémorragique",
    resume:
      "Allongement du temps de saignement. L'interruption expose à un risque cardiovasculaire majeur, tout particulièrement en cas de stent coronaire récent.",
    molecules: [
      { dci: "acide acétylsalicylique (faible dose)", marques: ["Kardégic", "Aspirine Protect", "Résitune"] },
      { dci: "clopidogrel", marques: ["Plavix"] },
      { dci: "ticagrélor", marques: ["Brilique"] },
      { dci: "prasugrel", marques: ["Efient"] },
      { dci: "dipyridamole", marques: ["Persantine", "Asasantine"] },
    ],
    synonymes: [
      "antiagrégant",
      "antiagrégants",
      "antiagregant plaquettaire",
      "aspirine",
      "aspirine faible dose",
      "kardegic",
      "plavix",
      "double antiagrégation",
      "stent",
      "anti plaquettaire",
    ],
    volets: {
      patient: {
        aVerifier: [
          "Le nom de votre traitement et s'il y en a un ou deux associés.",
          "Si vous avez un stent, la date de sa pose.",
          "Le nom de votre cardiologue.",
        ],
        conduite: [
          "Prévenez le dentiste de votre traitement dès la prise de rendez-vous.",
          "Indiquez si vous avez été opéré du cœur ou si vous avez un stent, en précisant depuis quand.",
          "Suivez à la lettre les consignes de compression après le soin.",
        ],
        nePasFaire: [
          "N'arrêtez pas votre traitement avant un soin dentaire de votre propre initiative : le risque d'accident cardiaque est réel.",
          "Ne prenez pas d'anti-inflammatoire pour la douleur sans avis.",
          "Ne rincez pas la bouche énergiquement les 24 premières heures.",
        ],
        alerterSi: [
          "Le saignement persiste malgré une compression bien conduite.",
          "Douleur dans la poitrine, essoufflement inhabituel.",
          "Reprise de saignement importante à distance du soin.",
        ],
      },
      dentiste: {
        aVerifier: [
          "Monothérapie ou double antiagrégation : le niveau de risque n'est pas le même.",
          "Indication cardiologique et ancienneté du stent le cas échéant.",
          "Association éventuelle à un anticoagulant.",
          "Risque hémorragique propre à l'acte envisagé.",
        ],
        conduite: [
          "Maintenir le traitement : la très grande majorité des actes de chirurgie buccale se réalise sans interruption.",
          "Geste atraumatique, sectorisé, avec hémostase locale rigoureuse et sutures.",
          "Vérifier l'hémostase avant le départ du patient et remettre des consignes écrites avec un numéro d'appel.",
          "Solliciter le cardiologue avant tout geste lourd, en particulier sous double antiagrégation ou sur stent récent.",
        ],
        nePasFaire: [
          "Ne pas interrompre une double antiagrégation sans avis cardiologique : risque de thrombose de stent.",
          "Ne pas prescrire d'AINS en postopératoire.",
          "Ne pas multiplier les sites opératoires en une seule séance.",
        ],
        alerterSi: [
          "Stent récent : avis cardiologique préalable indispensable.",
          "Association antiagrégant + anticoagulant.",
          "Saignement non maîtrisé au fauteuil.",
        ],
      },
      pharmacien: {
        aVerifier: [
          "Observance, en particulier après une pose de stent.",
          "Automédication par AINS ou aspirine à visée antalgique.",
          "Ordonnance dentaire du jour : présence d'un AINS.",
        ],
        conduite: [
          "Rappeler que ce traitement ne s'arrête pas sans avis du cardiologue.",
          "Orienter la douleur dentaire vers le paracétamol.",
          "Encourager le patient à signaler son traitement au cabinet dentaire.",
        ],
        nePasFaire: [
          "Ne pas conseiller d'AINS ni d'aspirine antalgique.",
          "Ne pas laisser un patient interrompre seul son traitement avant un soin.",
        ],
        alerterSi: [
          "Saignements gingivaux spontanés et répétés.",
          "Patient déclarant avoir arrêté le traitement de lui-même.",
          "Interaction repérée sur une ordonnance récente.",
        ],
      },
    },
    sources: [],
    validePar: null,
    maj: MAJ,
    statut: "brouillon",
  },

  {
    slug: "bisphosphonates-antiresorbeurs",
    titre: "Bisphosphonates et anti-résorbeurs osseux",
    categorie: "Os et cicatrisation",
    risque: "osseux",
    risqueLabel: "Risque d'ostéonécrose",
    resume:
      "Risque d'ostéonécrose des mâchoires, faible dans l'ostéoporose mais nettement plus élevé en indication oncologique et par voie injectable. La prévention avant l'instauration du traitement est déterminante.",
    molecules: [
      { dci: "alendronate", marques: ["Fosamax", "Fosavance"] },
      { dci: "risédronate", marques: ["Actonel"] },
      { dci: "acide zolédronique", marques: ["Zometa", "Aclasta"] },
      { dci: "pamidronate", marques: ["Aredia"] },
      { dci: "dénosumab", marques: ["Prolia", "Xgeva"] },
    ],
    synonymes: [
      "bisphosphonate",
      "biphosphonate",
      "anti-résorbeur",
      "ostéoporose",
      "osteoporose",
      "ostéonécrose",
      "ostéonécrose de la mâchoire",
      "ONM",
      "dénosumab",
      "prolia",
      "zometa",
      "traitement des os",
    ],
    volets: {
      patient: {
        aVerifier: [
          "Le nom du traitement, sa forme (comprimé ou injection) et depuis combien de temps vous le prenez.",
          "La raison du traitement : ostéoporose, ou traitement d'un cancer.",
          "La date de la dernière injection le cas échéant.",
        ],
        conduite: [
          "Signalez ce traitement à votre dentiste, même si vous l'avez arrêté il y a plusieurs années : l'effet persiste longtemps.",
          "Si le traitement n'a pas encore commencé, faites faire un bilan dentaire complet avant de le débuter.",
          "Faites contrôler vos dents une à deux fois par an et soignez toute carie ou infection sans attendre.",
          "Brossage doux, hygiène rigoureuse, prothèse amovible bien adaptée et non blessante.",
        ],
        nePasFaire: [
          "Ne cachez pas ce traitement au dentiste, y compris s'il est ancien.",
          "Ne laissez pas traîner une dent douloureuse ou une gencive qui ne cicatrise pas.",
          "N'arrêtez pas votre traitement de vous-même pour « pouvoir » faire un soin.",
          "Ne portez pas une prothèse qui blesse.",
        ],
        alerterSi: [
          "Un os apparaît, visible ou palpable, dans la bouche.",
          "Une zone ne cicatrise pas plus de huit semaines après une extraction.",
          "Douleur, gonflement, écoulement de pus ou mauvais goût persistant.",
          "Engourdissement de la lèvre ou du menton.",
        ],
      },
      dentiste: {
        aVerifier: [
          "Molécule, voie d'administration, indication (ostéoporose ou oncologie), durée du traitement et date de la dernière prise.",
          "Facteurs de risque associés : corticothérapie, chimiothérapie, tabac, diabète déséquilibré.",
          "État bucco-dentaire complet, foyers infectieux, adaptation des prothèses.",
          "Bilan radiographique adapté.",
        ],
        conduite: [
          "Avant instauration du traitement : mise en état bucco-dentaire complète, en éliminant tous les foyers infectieux et en laissant cicatriser.",
          "Sous traitement : privilégier systématiquement le conservateur et l'endodontie plutôt que l'avulsion.",
          "Si l'avulsion est inévitable : geste le moins traumatique possible, régularisation osseuse, sutures, suivi rapproché de la cicatrisation.",
          "Concertation avec le prescripteur et l'oncologue en indication oncologique.",
          "Suivi et maintenance renforcés, deux fois par an au minimum.",
        ],
        nePasFaire: [
          "Ne pas poser d'implant sans une évaluation du rapport bénéfice/risque, a fortiori en indication oncologique.",
          "Ne pas considérer qu'un traitement arrêté met le patient à l'abri.",
          "Ne pas réaliser d'acte chirurgical non urgent sans avoir contacté le prescripteur en contexte oncologique.",
          "Ne pas laisser en place un foyer infectieux, sous prétexte d'éviter une extraction.",
        ],
        alerterSi: [
          "Exposition osseuse ou retard de cicatrisation au-delà de huit semaines : adresser en milieu spécialisé.",
          "Indication oncologique avec geste chirurgical nécessaire.",
          "Signes infectieux locorégionaux ou paresthésie du nerf alvéolaire inférieur.",
        ],
      },
      pharmacien: {
        aVerifier: [
          "Le patient a-t-il eu un bilan dentaire avant l'instauration du traitement ?",
          "Modalités de prise pour les formes orales et observance.",
          "Suivi dentaire régulier en place.",
        ],
        conduite: [
          "À la première délivrance, demander systématiquement si un bilan dentaire a été fait et orienter vers un chirurgien-dentiste si ce n'est pas le cas.",
          "Rappeler l'importance d'une hygiène bucco-dentaire rigoureuse pendant toute la durée du traitement.",
          "Expliquer que le traitement doit être signalé au dentiste, y compris des années après son arrêt.",
          "Réorienter sans délai tout symptôme buccal traînant.",
        ],
        nePasFaire: [
          "Ne pas délivrer une première ordonnance sans aborder la question du bilan dentaire.",
          "Ne pas banaliser une douleur dentaire ou un retard de cicatrisation chez ces patients.",
        ],
        alerterSi: [
          "Le patient décrit une gencive qui ne cicatrise pas ou un os visible.",
          "Douleur mandibulaire persistante sans cause évidente.",
          "Extraction récente chez un patient sous anti-résorbeur injectable.",
        ],
      },
    },
    arbre: {
      question: "Une extraction est envisagée chez un patient sous anti-résorbeur osseux.",
      branches: [
        {
          si: "Traitement non encore débuté",
          alors:
            "Mise en état bucco-dentaire complète avant instauration, avec cicatrisation obtenue puis feu vert au prescripteur.",
        },
        {
          si: "Indication ostéoporose, forme orale, pas de facteur de risque associé",
          alors:
            "Alternative conservatrice à privilégier ; si l'avulsion est nécessaire, geste atraumatique au cabinet avec suivi rapproché.",
        },
        {
          si: "Indication oncologique, forme injectable, ou facteurs de risque associés",
          alors: "Concertation avec l'oncologue et prise en charge en milieu spécialisé.",
        },
      ],
    },
    sources: [],
    validePar: null,
    maj: MAJ,
    statut: "brouillon",
  },

  {
    slug: "corticoides-au-long-cours",
    titre: "Corticoïdes au long cours",
    categorie: "Immunité et infection",
    risque: "infectieux",
    risqueLabel: "Risque infectieux",
    resume:
      "Sensibilité accrue aux infections, signes inflammatoires masqués et retard de cicatrisation. Une corticothérapie prolongée expose par ailleurs à une insuffisance surrénale en situation de stress.",
    molecules: [
      { dci: "prednisone", marques: ["Cortancyl"] },
      { dci: "prednisolone", marques: ["Solupred"] },
      { dci: "méthylprednisolone", marques: ["Medrol"] },
      { dci: "hydrocortisone", marques: ["Hydrocortisone Roussel"] },
      { dci: "dexaméthasone", marques: ["Dectancyl"] },
    ],
    synonymes: [
      "corticoïde",
      "corticoide",
      "cortisone",
      "corticothérapie",
      "cortancyl",
      "solupred",
      "prednisone",
      "anti-inflammatoire stéroïdien",
    ],
    volets: {
      patient: {
        aVerifier: [
          "Le nom du corticoïde, la dose quotidienne et depuis combien de temps vous le prenez.",
          "La maladie pour laquelle il vous a été prescrit.",
          "Si vous avez une carte de porteur de traitement, prenez-la avec vous.",
        ],
        conduite: [
          "Signalez le traitement et la dose au dentiste avant tout soin.",
          "Prenez votre traitement normalement le jour du rendez-vous, sauf indication contraire de votre médecin.",
          "Signalez toute fièvre ou infection en cours avant un soin programmé.",
          "Surveillez attentivement la cicatrisation après une extraction.",
        ],
        nePasFaire: [
          "N'arrêtez jamais un corticoïde brutalement : c'est dangereux.",
          "Ne minimisez pas une douleur ou un gonflement : sous cortisone, les signes d'infection sont atténués.",
          "Ne différez pas un soin dentaire nécessaire par crainte du traitement.",
        ],
        alerterSi: [
          "Fièvre, gonflement du visage, difficulté à avaler ou à ouvrir la bouche.",
          "Grande fatigue, malaise ou vertiges après un soin.",
          "Plaie qui ne cicatrise pas.",
        ],
      },
      dentiste: {
        aVerifier: [
          "Molécule, dose quotidienne en équivalent prednisone, durée de la corticothérapie.",
          "Pathologie sous-jacente et traitements immunosuppresseurs associés.",
          "Foyers infectieux buccaux, y compris peu symptomatiques.",
          "Antécédent d'insuffisance surrénale ou de mauvaise tolérance au stress.",
        ],
        conduite: [
          "Rechercher activement l'infection : la sémiologie est atténuée, l'imagerie et l'examen clinique priment.",
          "Asepsie rigoureuse et geste atraumatique.",
          "Anticiper la gestion de l'anxiété et de la douleur, le stress étant lui-même un facteur de décompensation.",
          "Pour les gestes lourds ou chez un patient à forte dose, prendre l'avis du médecin traitant sur une éventuelle adaptation de la corticothérapie.",
          "Suivi postopératoire rapproché de la cicatrisation.",
        ],
        nePasFaire: [
          "Ne pas interrompre la corticothérapie.",
          "Ne pas se fier à l'absence de fièvre pour écarter une infection.",
          "Ne pas différer sans raison le traitement d'un foyer infectieux.",
        ],
        alerterSi: [
          "Signes de cellulite ou de diffusion locorégionale : prise en charge urgente.",
          "Malaise avec hypotension au fauteuil chez un patient sous corticothérapie prolongée.",
          "Corticothérapie à forte dose associée à d'autres immunosuppresseurs.",
        ],
      },
      pharmacien: {
        aVerifier: [
          "Dose, durée et modalités de décroissance éventuelle.",
          "Traitements associés, en particulier immunosuppresseurs.",
          "Compréhension du risque lié à un arrêt brutal.",
        ],
        conduite: [
          "Rappeler la règle de l'arrêt progressif et l'importance de ne jamais interrompre seul.",
          "Insister sur le signalement du traitement à tout soignant.",
          "Orienter rapidement vers le dentiste toute douleur ou gonflement buccal.",
          "Rappeler l'importance d'un suivi dentaire régulier sous traitement prolongé.",
        ],
        nePasFaire: [
          "Ne pas banaliser un symptôme buccal chez un patient immunodéprimé.",
          "Ne pas laisser un patient gérer seul une décroissance non prescrite.",
        ],
        alerterSi: [
          "Fièvre ou signes infectieux rapportés au comptoir.",
          "Patient sous forte dose demandant un conseil pour une douleur dentaire.",
          "Arrêt brutal signalé par le patient.",
        ],
      },
    },
    sources: [],
    validePar: null,
    maj: MAJ,
    statut: "brouillon",
  },

  {
    slug: "immunosuppresseurs-biotherapies",
    titre: "Immunosuppresseurs et biothérapies",
    categorie: "Immunité et infection",
    risque: "infectieux",
    risqueLabel: "Risque infectieux",
    resume:
      "Immunodépression avec risque infectieux majoré, retard de cicatrisation et manifestations buccales fréquentes. La coordination avec le médecin spécialiste conditionne la prise en charge.",
    molecules: [
      { dci: "méthotrexate", marques: ["Novatrex", "Imeth", "Metoject"] },
      { dci: "ciclosporine", marques: ["Néoral", "Sandimmun"] },
      { dci: "azathioprine", marques: ["Imurel"] },
      { dci: "mycophénolate mofétil", marques: ["Cellcept"] },
      { dci: "adalimumab", marques: ["Humira"] },
      { dci: "étanercept", marques: ["Enbrel"] },
      { dci: "rituximab", marques: ["Mabthera"] },
    ],
    synonymes: [
      "immunosuppresseur",
      "immunosuppresseurs",
      "biothérapie",
      "biotherapie",
      "anti-TNF",
      "methotrexate",
      "greffe",
      "transplantation",
      "polyarthrite",
      "maladie auto-immune",
      "immunodéprimé",
    ],
    volets: {
      patient: {
        aVerifier: [
          "Le nom précis du traitement et son rythme d'administration.",
          "La maladie traitée et le nom du spécialiste qui vous suit.",
          "Vos derniers résultats de prise de sang si vous en avez.",
        ],
        conduite: [
          "Signalez systématiquement ce traitement au dentiste et au pharmacien.",
          "Faites un bilan dentaire complet avant de débuter le traitement quand c'est possible.",
          "Consultez au moindre problème buccal : aphte qui dure, gencive qui saigne, plaque blanche, douleur.",
          "Maintenez une hygiène bucco-dentaire irréprochable et un suivi régulier.",
        ],
        nePasFaire: [
          "N'attendez pas que « ça passe » devant un symptôme dans la bouche.",
          "N'interrompez pas votre traitement avant un soin sans l'avis de votre spécialiste.",
          "Ne négligez pas les rendez-vous de contrôle, même sans douleur.",
        ],
        alerterSi: [
          "Fièvre, gonflement, douleur qui augmente.",
          "Lésion de la bouche qui persiste plus de deux semaines.",
          "Cicatrisation qui ne se fait pas après un soin.",
        ],
      },
      dentiste: {
        aVerifier: [
          "Molécule, protocole, date de la dernière administration et phase du traitement.",
          "Pathologie traitée et éventuelle greffe d'organe.",
          "Bilan biologique récent, notamment numération des polynucléaires neutrophiles.",
          "Corticothérapie associée.",
          "Recherche systématique de lésions muqueuses et de foyers infectieux.",
        ],
        conduite: [
          "Concertation avec le médecin prescripteur avant tout geste invasif : c'est lui qui fixe la fenêtre thérapeutique et la conduite à tenir.",
          "Mise en état bucco-dentaire avant instauration du traitement lorsque le calendrier le permet.",
          "Asepsie stricte, gestes atraumatiques, temporisation des actes non urgents en phase d'aplasie.",
          "Programmer les soins au moment le plus favorable du cycle thérapeutique.",
          "Maintenance rapprochée et éducation à l'hygiène.",
        ],
        nePasFaire: [
          "Ne pas modifier ou suspendre le traitement de sa propre initiative.",
          "Ne pas réaliser un geste invasif sans connaître le statut hématologique quand il est pertinent.",
          "Ne pas sous-estimer une lésion muqueuse persistante : la biopsie doit être envisagée.",
        ],
        alerterSi: [
          "Neutropénie connue ou suspectée.",
          "Signes infectieux même modérés : la diffusion peut être rapide.",
          "Lésion muqueuse atypique ou persistante.",
          "Patient transplanté : coordination obligatoire avec l'équipe de transplantation.",
        ],
      },
      pharmacien: {
        aVerifier: [
          "Observance et bonne compréhension du protocole, en particulier pour le méthotrexate hebdomadaire.",
          "Suivi biologique à jour.",
          "Bilan dentaire réalisé avant l'instauration du traitement.",
          "Toute automédication, notamment AINS et phytothérapie.",
        ],
        conduite: [
          "Vérifier le rythme de prise du méthotrexate : la confusion entre prise hebdomadaire et quotidienne est une erreur grave.",
          "Rappeler la nécessité d'un suivi dentaire régulier et d'une hygiène rigoureuse.",
          "Orienter sans délai tout symptôme buccal ou signe infectieux.",
          "Vérifier les interactions avant toute délivrance, y compris en conseil.",
        ],
        nePasFaire: [
          "Ne pas délivrer sans vérifier le rythme d'administration du méthotrexate.",
          "Ne pas conseiller de traitement symptomatique qui retarderait une consultation.",
        ],
        alerterSi: [
          "Fièvre, angine, aphtose importante : suspicion de neutropénie, orientation urgente.",
          "Erreur de rythme de prise repérée.",
          "Lésion buccale persistante rapportée par le patient.",
        ],
      },
    },
    sources: [],
    validePar: null,
    maj: MAJ,
    statut: "brouillon",
  },

  {
    slug: "antibiotiques-et-allergies",
    titre: "Antibiotiques et allergies aux bêta-lactamines",
    categorie: "Anti-infectieux",
    risque: "allergique",
    risqueLabel: "Risque allergique",
    resume:
      "L'allergie aux pénicillines est très souvent alléguée et rarement confirmée. Une allergie vraie impose une alternative ; une étiquette erronée conduit à des prescriptions moins efficaces.",
    molecules: [
      { dci: "amoxicilline", marques: ["Clamoxyl"] },
      { dci: "amoxicilline + acide clavulanique", marques: ["Augmentin"] },
      { dci: "spiramycine + métronidazole", marques: ["Birodogyl", "Rodogyl"] },
      { dci: "clindamycine", marques: ["Dalacine"] },
      { dci: "métronidazole", marques: ["Flagyl"] },
    ],
    synonymes: [
      "antibiotique",
      "antibiotiques",
      "pénicilline",
      "penicilline",
      "amoxicilline",
      "augmentin",
      "clamoxyl",
      "allergie antibiotique",
      "allergie pénicilline",
      "bêta-lactamine",
      "beta lactamine",
      "antibioprophylaxie",
    ],
    volets: {
      patient: {
        aVerifier: [
          "Le nom exact du médicament que vous supportez mal.",
          "Ce qui s'est passé exactement : boutons, gonflement, gêne respiratoire, malaise, troubles digestifs.",
          "Combien de temps après la prise, et il y a combien d'années.",
          "Si vous avez déjà consulté un allergologue pour cela.",
        ],
        conduite: [
          "Décrivez précisément la réaction au dentiste et au pharmacien plutôt que de dire simplement « je suis allergique ».",
          "Signalez toutes vos allergies connues et apportez votre carte d'allergie si vous en avez une.",
          "Prenez l'antibiotique prescrit jusqu'au bout, aux heures indiquées.",
          "Si vous avez une valve cardiaque ou un antécédent d'endocardite, signalez-le impérativement avant tout soin.",
        ],
        nePasFaire: [
          "Ne réutilisez pas un antibiotique d'une ancienne ordonnance.",
          "N'arrêtez pas le traitement dès que la douleur cesse.",
          "Ne confondez pas un effet indésirable digestif avec une allergie : ce n'est pas la même chose.",
          "Ne prenez pas d'antibiotique « au cas où » avant un rendez-vous sans prescription.",
        ],
        alerterSi: [
          "Gonflement du visage, des lèvres ou de la gorge, gêne pour respirer : urgence absolue, appelez le 15.",
          "Éruption cutanée étendue pendant un traitement.",
          "Diarrhée importante ou prolongée sous antibiotique.",
        ],
      },
      dentiste: {
        aVerifier: [
          "Nature exacte de la réaction alléguée, délai d'apparition, ancienneté, prise en charge à l'époque.",
          "Existence d'un bilan allergologique documenté.",
          "Indication réelle de l'antibiotique : traitement d'une infection avérée ou antibioprophylaxie justifiée.",
          "Terrain à risque d'endocardite infectieuse.",
        ],
        conduite: [
          "Distinguer l'allergie vraie de l'intolérance : l'interrogatoire structuré est déterminant.",
          "En cas de doute sur une allergie ancienne et mal documentée, adresser pour bilan allergologique plutôt que d'étiqueter à vie.",
          "Traiter d'abord la cause : le drainage et le geste local priment sur l'antibiotique.",
          "Respecter les indications d'antibioprophylaxie et ne pas les élargir.",
          "Choisir l'alternative recommandée en cas d'allergie confirmée et le noter au dossier.",
        ],
        nePasFaire: [
          "Ne pas prescrire d'antibiotique en substitution d'un geste nécessaire.",
          "Ne pas maintenir une étiquette « allergique » sans jamais la questionner.",
          "Ne pas prescrire par principe avant tout acte : l'antibioprophylaxie a des indications précises.",
        ],
        alerterSi: [
          "Antécédent de réaction sévère : angio-œdème, gêne respiratoire, choc, atteinte cutanée grave.",
          "Signes de cellulite ou de diffusion : prise en charge urgente, éventuellement hospitalière.",
          "Terrain à haut risque d'endocardite infectieuse.",
        ],
      },
      pharmacien: {
        aVerifier: [
          "Historique allergique renseigné au dossier pharmaceutique.",
          "Cohérence entre l'allergie déclarée et la molécule prescrite.",
          "Interactions : anticoagulants, contraception, autres traitements en cours.",
          "Compréhension de la posologie et de la durée.",
        ],
        conduite: [
          "Interroger précisément sur la réaction déclarée et consigner la réponse.",
          "Contacter le prescripteur en cas d'incohérence entre allergie déclarée et molécule prescrite.",
          "Insister sur l'observance : horaires réguliers et traitement mené à son terme.",
          "Alerter sur l'interaction entre métronidazole et anti-vitamine K.",
          "Encourager le bilan allergologique quand l'allergie est ancienne et non documentée.",
        ],
        nePasFaire: [
          "Ne pas délivrer une bêta-lactamine à un patient déclarant une allergie vraie sans contacter le prescripteur.",
          "Ne pas délivrer d'antibiotique sans prescription.",
          "Ne pas négliger l'interaction avec les AVK.",
        ],
        alerterSi: [
          "Éruption ou gonflement signalé pendant un traitement en cours.",
          "Discordance allergie déclarée / molécule prescrite.",
          "Demande répétée d'antibiotiques sans consultation.",
        ],
      },
    },
    sources: [],
    validePar: null,
    maj: MAJ,
    statut: "brouillon",
  },

  {
    slug: "antidiabetiques",
    titre: "Antidiabétiques et insuline",
    categorie: "Métabolisme",
    risque: "metabolique",
    risqueLabel: "Risque d'hypoglycémie",
    resume:
      "Risque d'hypoglycémie au fauteuil, en particulier si le patient est venu à jeun. Un diabète déséquilibré majore par ailleurs le risque infectieux et retarde la cicatrisation.",
    molecules: [
      { dci: "metformine", marques: ["Glucophage", "Stagid"] },
      { dci: "gliclazide", marques: ["Diamicron"] },
      { dci: "glimépiride", marques: ["Amarel"] },
      { dci: "insuline (analogues rapides et lents)", marques: ["Lantus", "Novorapid", "Humalog", "Tresiba"] },
      { dci: "sitagliptine", marques: ["Januvia", "Xelevia"] },
      { dci: "dapagliflozine", marques: ["Forxiga"] },
      { dci: "sémaglutide", marques: ["Ozempic"] },
    ],
    synonymes: [
      "diabète",
      "diabete",
      "antidiabétique",
      "antidiabetique",
      "insuline",
      "metformine",
      "hypoglycémie",
      "hypoglycemie",
      "sucre",
      "glycémie",
      "diabétique",
    ],
    volets: {
      patient: {
        aVerifier: [
          "Le type de diabète et vos traitements, insuline comprise.",
          "Votre dernier taux d'hémoglobine glyquée si vous le connaissez.",
          "La fréquence de vos hypoglycémies et la façon dont vous les ressentez.",
        ],
        conduite: [
          "Ne venez pas à jeun : prenez votre repas et votre traitement comme d'habitude, sauf consigne contraire.",
          "Apportez votre lecteur de glycémie et de quoi vous resucrer.",
          "Prévenez le dentiste que vous êtes diabétique dès la prise de rendez-vous et demandez un rendez-vous en début de matinée.",
          "Après le soin, adaptez la texture des aliments sans sauter de repas.",
        ],
        nePasFaire: [
          "Ne sautez pas de repas avant un soin dentaire.",
          "N'arrêtez pas votre traitement sans avis.",
          "Ne négligez pas un saignement des gencives : le diabète et les maladies des gencives s'aggravent mutuellement.",
        ],
        alerterSi: [
          "Sueurs, tremblements, vision floue, sensation de malaise pendant le soin : signalez-le immédiatement.",
          "Plaie de la bouche qui ne cicatrise pas.",
          "Gencives qui saignent, dents qui bougent.",
        ],
      },
      dentiste: {
        aVerifier: [
          "Type de diabète, traitements, équilibre glycémique récent.",
          "Heure du dernier repas et de la dernière prise du traitement.",
          "Antécédents d'hypoglycémies et capacité du patient à les reconnaître.",
          "État parodontal, souvent altéré et sous-estimé.",
        ],
        conduite: [
          "Programmer les rendez-vous en début de matinée, après le repas et la prise du traitement.",
          "Disposer d'un resucrage accessible au cabinet et savoir reconnaître une hypoglycémie.",
          "Contrôle de la douleur et de l'anxiété : le stress déséquilibre la glycémie.",
          "Prendre en charge activement la maladie parodontale : son traitement participe à l'équilibre glycémique.",
          "Chez un diabète déséquilibré, différer les actes non urgents et coordonner avec le médecin traitant.",
        ],
        nePasFaire: [
          "Ne pas faire patienter longtemps un patient venu à jeun.",
          "Ne pas prescrire d'AINS sans tenir compte de la fonction rénale.",
          "Ne pas négliger un foyer infectieux : il déséquilibre le diabète, qui aggrave l'infection en retour.",
        ],
        alerterSi: [
          "Signes d'hypoglycémie au fauteuil : interrompre le soin et resucrer immédiatement.",
          "Diabète très déséquilibré avant un acte chirurgical programmé.",
          "Infection buccale chez un patient déséquilibré : prise en charge rapide.",
        ],
      },
      pharmacien: {
        aVerifier: [
          "Observance, technique d'injection et gestion des hypoglycémies.",
          "Ordonnance dentaire : AINS et corticoïdes, qui influent sur la glycémie et la fonction rénale.",
          "Suivi bucco-dentaire du patient : question rarement posée au comptoir.",
        ],
        conduite: [
          "Rappeler de ne jamais se rendre à jeun à un soin dentaire.",
          "Vérifier que le patient a toujours de quoi se resucrer sur lui.",
          "Interroger sur le suivi dentaire et orienter : la maladie parodontale est fréquente et sous-diagnostiquée chez le diabétique.",
          "Signaler l'effet hyperglycémiant d'une corticothérapie prescrite en dentaire.",
        ],
        nePasFaire: [
          "Ne pas conseiller un AINS sans tenir compte du terrain.",
          "Ne pas banaliser un saignement gingival chez un diabétique.",
        ],
        alerterSi: [
          "Hypoglycémies répétées rapportées au comptoir.",
          "Signes d'infection buccale ou abcès dentaire.",
          "Corticothérapie prescrite chez un diabétique traité : surveillance glycémique renforcée.",
        ],
      },
    },
    sources: [],
    validePar: null,
    maj: MAJ,
    statut: "brouillon",
  },

  {
    slug: "antihypertenseurs",
    titre: "Antihypertenseurs",
    categorie: "Cardiovasculaire",
    risque: "cardiovasculaire",
    risqueLabel: "Risque cardiovasculaire",
    resume:
      "Hypotension orthostatique en fin de séance, poussée tensionnelle liée au stress et à la douleur, hypertrophie gingivale sous inhibiteurs calciques. Le fauteuil est un lieu classique de malaise.",
    molecules: [
      { dci: "amlodipine", marques: ["Amlor"] },
      { dci: "nifédipine", marques: ["Adalate"] },
      { dci: "ramipril", marques: ["Triatec"] },
      { dci: "périndopril", marques: ["Coversyl"] },
      { dci: "valsartan", marques: ["Tareg"] },
      { dci: "bisoprolol", marques: ["Cardensiel", "Détensiel"] },
      { dci: "furosémide", marques: ["Lasilix"] },
    ],
    synonymes: [
      "antihypertenseur",
      "hypertension",
      "tension",
      "tension artérielle",
      "bêtabloquant",
      "betabloquant",
      "inhibiteur calcique",
      "IEC",
      "sartan",
      "diurétique",
      "hypertrophie gingivale",
    ],
    volets: {
      patient: {
        aVerifier: [
          "La liste complète de vos traitements pour la tension.",
          "Vos chiffres tensionnels habituels.",
          "Vos antécédents cardiaques éventuels : infarctus, stent, insuffisance cardiaque.",
        ],
        conduite: [
          "Prenez votre traitement normalement le jour du rendez-vous.",
          "Signalez votre hypertension et vos traitements au dentiste.",
          "Redressez-vous doucement en fin de séance, en restant assis un instant avant de vous lever.",
          "Signalez toute anxiété importante : elle fait monter la tension et il existe des solutions.",
        ],
        nePasFaire: [
          "Ne sautez pas votre traitement le matin du soin.",
          "Ne prenez pas d'anti-inflammatoire au long cours sans avis : cela peut déséquilibrer la tension.",
          "Ne restez pas avec des gencives gonflées sans consulter.",
        ],
        alerterSi: [
          "Vertiges, vision qui se trouble, malaise en vous relevant.",
          "Douleur dans la poitrine, essoufflement.",
          "Gencives qui gonflent et recouvrent les dents.",
        ],
      },
      dentiste: {
        aVerifier: [
          "Traitements en cours et niveau de contrôle tensionnel.",
          "Antécédents cardiovasculaires et niveau de risque.",
          "Mesure de la pression artérielle avant un acte chirurgical, ou en cas de signe d'appel.",
          "État gingival, notamment sous inhibiteurs calciques.",
        ],
        conduite: [
          "Contrôle de l'anxiété et anesthésie efficace : la douleur et le stress sont les principaux facteurs de poussée tensionnelle.",
          "Relever le fauteuil progressivement en fin de séance pour prévenir l'hypotension orthostatique.",
          "Utilisation raisonnée des vasoconstricteurs : doses adaptées et aspiration avant injection.",
          "Devant une hypertrophie gingivale sous inhibiteur calcique, renforcer le contrôle de plaque et prendre contact avec le médecin pour discuter une alternative.",
          "Différer les actes programmés en cas de tension très élevée non contrôlée et réadresser.",
        ],
        nePasFaire: [
          "Ne pas demander l'arrêt du traitement avant un soin.",
          "Ne pas prescrire d'AINS au long cours chez un hypertendu.",
          "Ne pas relever brutalement le fauteuil.",
        ],
        alerterSi: [
          "Tension très élevée mesurée au cabinet ou symptomatique.",
          "Douleur thoracique, dyspnée, malaise : arrêt du soin et prise en charge urgente.",
          "Antécédent cardiaque récent : concertation avec le cardiologue avant geste invasif.",
        ],
      },
      pharmacien: {
        aVerifier: [
          "Observance, souvent imparfaite car la maladie est asymptomatique.",
          "Automédication par AINS, vasoconstricteurs nasaux, réglisse.",
          "Effets indésirables buccaux : sécheresse, hypertrophie gingivale, dysgueusie.",
        ],
        conduite: [
          "Rappeler que le traitement se poursuit normalement les jours de soins dentaires.",
          "Repérer et signaler une hypertrophie gingivale sous inhibiteur calcique, et orienter vers le dentiste.",
          "Conseiller la gestion de la sécheresse buccale, qui favorise les caries.",
          "Déconseiller l'automédication par AINS.",
        ],
        nePasFaire: [
          "Ne pas conseiller de vasoconstricteur nasal chez un hypertendu.",
          "Ne pas attribuer un gonflement gingival à un simple défaut d'hygiène sans penser au traitement.",
        ],
        alerterSi: [
          "Chiffres tensionnels élevés relevés au comptoir.",
          "Hypertrophie gingivale d'apparition récente.",
          "Malaises ou vertiges rapportés, évoquant une hypotension orthostatique.",
        ],
      },
    },
    sources: [],
    validePar: null,
    maj: MAJ,
    statut: "brouillon",
  },

  {
    slug: "psychotropes",
    titre: "Psychotropes",
    categorie: "Neuropsychiatrie",
    risque: "neuro",
    risqueLabel: "Sédation et interactions",
    resume:
      "Sécheresse buccale majeure et cariogène, sédation, interactions avec les vasoconstricteurs et les sédatifs. Le bruxisme et les troubles alimentaires associés sont fréquents.",
    molecules: [
      { dci: "diazépam", marques: ["Valium"] },
      { dci: "alprazolam", marques: ["Xanax"] },
      { dci: "bromazépam", marques: ["Lexomil"] },
      { dci: "fluoxétine", marques: ["Prozac"] },
      { dci: "paroxétine", marques: ["Deroxat"] },
      { dci: "amitriptyline", marques: ["Laroxyl"] },
      { dci: "rispéridone", marques: ["Risperdal"] },
      { dci: "lithium", marques: ["Téralithe"] },
    ],
    synonymes: [
      "psychotrope",
      "psychotropes",
      "antidépresseur",
      "antidepresseur",
      "benzodiazépine",
      "benzodiazepine",
      "anxiolytique",
      "somnifère",
      "neuroleptique",
      "antipsychotique",
      "lithium",
      "bouche sèche",
      "xérostomie",
    ],
    volets: {
      patient: {
        aVerifier: [
          "La liste de vos traitements, y compris ceux pris « seulement le soir » ou « au besoin ».",
          "Si vous avez la bouche sèche, et depuis quand.",
          "Si vous serrez ou grincez des dents.",
        ],
        conduite: [
          "Signalez tous vos traitements, y compris les somnifères et les anxiolytiques ponctuels.",
          "Contre la bouche sèche : boire régulièrement de l'eau, chewing-gums sans sucre, substituts salivaires.",
          "Renforcez le brossage et demandez un dentifrice fluoré adapté : la sécheresse favorise fortement les caries.",
          "Prévoyez un accompagnant si un sédatif vous est prescrit avant le soin.",
        ],
        nePasFaire: [
          "N'arrêtez pas votre traitement avant un rendez-vous dentaire.",
          "Ne prenez pas d'anxiolytique supplémentaire de votre propre initiative avant le soin.",
          "Ne compensez pas la bouche sèche avec des boissons sucrées ou des bonbons.",
          "Ne conduisez pas après une sédation.",
        ],
        alerterSi: [
          "Somnolence importante ou confusion après un soin.",
          "Bouche sèche devenue invalidante, difficulté à parler ou à avaler.",
          "Caries à répétition malgré un brossage régulier.",
          "Mouvements involontaires de la mâchoire ou de la langue.",
        ],
      },
      dentiste: {
        aVerifier: [
          "Traitements complets, classes concernées et posologies.",
          "Degré de sécheresse buccale et risque carieux qui en découle.",
          "Signes de bruxisme, usures, douleurs articulaires.",
          "Antécédents psychiatriques et capacité de consentement, coopération attendue.",
        ],
        conduite: [
          "Prévention carieuse renforcée : fluoration, suivi rapproché, conseils diététiques.",
          "Séances courtes, rendez-vous adaptés au rythme du patient.",
          "Prudence avec les vasoconstricteurs chez les patients sous antidépresseurs tricycliques : aspiration, doses limitées.",
          "Prudence si sédation associée aux benzodiazépines déjà prises par le patient : effets additifs.",
          "Coordination avec le psychiatre pour les prises en charge lourdes ou en cas de doute sur une interaction.",
        ],
        nePasFaire: [
          "Ne pas prescrire un sédatif sans tenir compte du traitement en cours.",
          "Ne pas attribuer les caries à un simple défaut d'hygiène en négligeant la xérostomie médicamenteuse.",
          "Ne pas laisser repartir seul un patient sédaté.",
        ],
        alerterSi: [
          "Somnolence excessive ou confusion au fauteuil.",
          "Sécheresse buccale sévère avec caries évolutives multiples.",
          "Dyskinésies orofaciales.",
          "Patient sous lithium : attention particulière aux AINS, qui modifient la lithiémie.",
        ],
      },
      pharmacien: {
        aVerifier: [
          "Cumul de psychotropes et risque de sédation additive.",
          "Ordonnance dentaire : sédatif, antalgique de palier 2, AINS chez un patient sous lithium.",
          "Plainte de sécheresse buccale, souvent non spontanément rapportée.",
        ],
        conduite: [
          "Interroger systématiquement sur la sécheresse buccale et proposer substituts salivaires et fluoration.",
          "Rappeler le risque de somnolence et l'interdiction de conduire après sédation.",
          "Vérifier les interactions avant délivrance d'une ordonnance dentaire.",
          "Encourager un suivi dentaire régulier : cette population consulte peu et tardivement.",
        ],
        nePasFaire: [
          "Ne pas ajouter un sédatif en conseil chez un patient déjà sous benzodiazépine.",
          "Ne pas délivrer un AINS chez un patient sous lithium sans vérification.",
          "Ne pas conseiller de pastilles ou bonbons sucrés contre la bouche sèche.",
        ],
        alerterSi: [
          "Sédation excessive rapportée par le patient ou l'entourage.",
          "Dégradation dentaire visible chez un patient sous psychotropes au long cours.",
          "Interaction repérée sur une ordonnance dentaire.",
        ],
      },
    },
    sources: [],
    validePar: null,
    maj: MAJ,
    statut: "brouillon",
  },

  {
    slug: "radiotherapie-chimiotherapie",
    titre: "Radiothérapie et chimiothérapie cervico-faciales",
    categorie: "Oncologie",
    risque: "osseux",
    risqueLabel: "Risque d'ostéoradionécrose",
    resume:
      "Ostéoradionécrose après irradiation des maxillaires, mucite et aplasie sous chimiothérapie. La mise en état bucco-dentaire avant traitement est déterminante, et le suivi est à vie.",
    molecules: [
      { dci: "radiothérapie cervico-faciale", marques: [] },
      { dci: "5-fluorouracile", marques: ["Fluorouracile"] },
      { dci: "cisplatine", marques: ["Cisplatyl"] },
      { dci: "méthotrexate (protocole oncologique)", marques: [] },
      { dci: "cétuximab", marques: ["Erbitux"] },
    ],
    synonymes: [
      "radiothérapie",
      "radiotherapie",
      "chimiothérapie",
      "chimiotherapie",
      "cancer",
      "cancer ORL",
      "irradiation",
      "ostéoradionécrose",
      "osteoradionecrose",
      "mucite",
      "aplasie",
      "gouttière fluorée",
    ],
    volets: {
      patient: {
        aVerifier: [
          "La zone irradiée et les dates de début et de fin du traitement.",
          "Le protocole de chimiothérapie et son calendrier.",
          "Si une gouttière de fluoration vous a été remise.",
        ],
        conduite: [
          "Faites impérativement un bilan dentaire complet avant le début du traitement, et ne le repoussez pas.",
          "Portez votre gouttière fluorée tous les jours, à vie, si elle vous a été prescrite.",
          "Signalez toute votre vie durant que vous avez été irradié, à chaque nouveau dentiste.",
          "Consultez à la moindre douleur, plaie ou gencive qui ne cicatrise pas.",
          "Hygiène très douce mais quotidienne, même pendant les périodes de mucite.",
        ],
        nePasFaire: [
          "Ne repoussez pas le bilan dentaire préalable : il conditionne la suite.",
          "N'abandonnez pas la fluoration une fois le traitement terminé.",
          "Ne laissez pas extraire une dent sans signaler l'irradiation.",
          "Évitez le tabac et l'alcool, qui aggravent nettement le risque.",
        ],
        alerterSi: [
          "Os visible ou palpable dans la bouche.",
          "Douleur persistante de la mâchoire.",
          "Plaie qui ne cicatrise pas.",
          "Fièvre pendant une période de chimiothérapie : urgence.",
        ],
      },
      dentiste: {
        aVerifier: [
          "Champ d'irradiation, dose reçue, dates : le risque dépend directement du territoire irradié.",
          "Protocole de chimiothérapie et calendrier des cures.",
          "Numération sanguine récente avant tout geste pendant la chimiothérapie.",
          "Observance de la fluoration et état bucco-dentaire complet.",
        ],
        conduite: [
          "Avant traitement : bilan complet, élimination des foyers infectieux, avulsions nécessaires réalisées avec un délai de cicatrisation suffisant avant le début de l'irradiation.",
          "Réalisation et suivi des gouttières de fluoration.",
          "Pendant la chimiothérapie : soins non urgents différés, prise en charge de la mucite, gestes programmés hors période d'aplasie et en concertation avec l'oncologue.",
          "Après irradiation : privilégier absolument le conservateur ; toute avulsion en territoire irradié relève d'une prise en charge spécialisée.",
          "Suivi à vie, deux à quatre fois par an, avec renforcement de la prévention carieuse.",
        ],
        nePasFaire: [
          "Ne pas extraire en territoire irradié au cabinet sans avis spécialisé.",
          "Ne pas réaliser de geste invasif en période d'aplasie.",
          "Ne pas retarder le début du traitement oncologique par des soins non indispensables : la coordination avec l'oncologue prime.",
          "Ne pas considérer le risque comme disparu avec le temps.",
        ],
        alerterSi: [
          "Exposition osseuse en territoire irradié : adresser en milieu spécialisé sans délai.",
          "Fièvre ou infection pendant une aplasie : urgence médicale.",
          "Trismus d'installation progressive.",
          "Toute lésion muqueuse suspecte : la surveillance carcinologique reste active.",
        ],
      },
      pharmacien: {
        aVerifier: [
          "Étape du parcours : avant, pendant ou après le traitement.",
          "Délivrance et bon usage du gel fluoré et des gouttières.",
          "Présence d'une mucite et de son retentissement sur l'alimentation.",
          "Bilan dentaire réalisé avant le début du traitement.",
        ],
        conduite: [
          "Systématiquement demander, à l'annonce d'un traitement ORL, si un bilan dentaire a été fait, et orienter en urgence si ce n'est pas le cas.",
          "Accompagner la fluoration : mode d'emploi, observance, renouvellement.",
          "Conseiller la prise en charge de la mucite et de la sécheresse buccale, en évitant les produits alcoolisés.",
          "Rappeler que le suivi dentaire est à vie après une irradiation.",
        ],
        nePasFaire: [
          "Ne pas conseiller de bain de bouche alcoolisé sur une muqueuse fragilisée.",
          "Ne pas banaliser une douleur dentaire chez un patient irradié.",
          "Ne pas laisser la fluoration s'interrompre faute de renouvellement.",
        ],
        alerterSi: [
          "Fièvre chez un patient en cours de chimiothérapie : orientation immédiate.",
          "Mucite empêchant l'alimentation.",
          "Douleur mandibulaire ou lésion buccale chez un patient irradié.",
        ],
      },
    },
    arbre: {
      question: "Un soin est nécessaire chez un patient concerné par un traitement oncologique cervico-facial.",
      branches: [
        {
          si: "Traitement pas encore commencé",
          alors:
            "Mise en état bucco-dentaire en urgence, en coordination avec l'oncologue, avec délai de cicatrisation avant l'irradiation.",
        },
        {
          si: "Chimiothérapie en cours",
          alors:
            "Vérifier la numération, différer les actes non urgents, programmer hors période d'aplasie avec l'accord de l'oncologue.",
        },
        {
          si: "Après irradiation des maxillaires",
          alors:
            "Conservateur en première intention ; toute avulsion en territoire irradié relève du milieu spécialisé.",
        },
      ],
    },
    sources: [],
    validePar: null,
    maj: MAJ,
    statut: "brouillon",
  },
];

export const ficheBySlug = (slug: string) => fiches.find((f) => f.slug === slug);
