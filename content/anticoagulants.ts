import type { Fiche } from "./types";

/**
 * Contenu rédigé par un pharmacien, décembre 2026.
 * `volets` en est la synthèse (écran + impression 2 pages) ; `details` reprend
 * le texte complet. Les marqueurs [n] renvoient à la n-ième entrée de `sources`.
 */
export const anticoagulants: Fiche = {
  slug: "anticoagulants-oraux",
  titre: "Anticoagulants oraux",
  categorie: "Hémostase",
  risque: "hemorragique",
  risqueLabel: "Risque hémorragique",
  resume:
    "Le saignement peut être plus long après une extraction ou une chirurgie, mais il reste souvent contrôlable par des mesures locales. Le traitement ne s'arrête jamais automatiquement : l'interruption expose à un caillot ou à un accident vasculaire cérébral.",
  molecules: [
    { dci: "warfarine", marques: ["Coumadine"] },
    { dci: "fluindione", marques: ["Previscan"] },
    { dci: "acénocoumarol", marques: ["Sintrom", "Minisintrom"] },
    { dci: "rivaroxaban", marques: ["Xarelto"] },
    { dci: "apixaban", marques: ["Eliquis"] },
    { dci: "dabigatran", marques: ["Pradaxa"] },
    { dci: "édoxaban", marques: ["Lixiana"] },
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
    "fibrillation atriale",
    "phlébite",
    "embolie pulmonaire",
    "valve mécanique",
  ],
  volets: {
    patient: {
      aVerifier: [
        "Le nom exact de l'anticoagulant, sa dose, le nombre de prises par jour et la raison du traitement.",
        "Les autres médicaments : aspirine, clopidogrel, ibuprofène, kétoprofène…",
        "Vos antécédents : saignement important, maladie rénale ou hépatique, thrombose, embolie ou AVC récent, grossesse.",
      ],
      conduite: [
        "Informez le cabinet dentaire dès la prise de rendez-vous.",
        "Apportez l'ordonnance ou la carte d'anticoagulation.",
        "Pour un geste invasif, prenez rendez-vous tôt dans la journée.",
        "Respectez exactement les consignes de compression et de surveillance après le soin.",
      ],
      nePasFaire: [
        "N'arrêtez jamais votre anticoagulant seul avant un rendez-vous dentaire.",
        "Ne prenez pas d'aspirine ni d'anti-inflammatoire sans demander conseil.",
        "Ne modifiez pas vous-même l'horaire de votre traitement.",
      ],
      alerterSi: [
        "Saignement qui ne cède pas malgré une compression continue.",
        "Malaise, faiblesse importante, essoufflement, douleur thoracique ou symptôme neurologique.",
        "Vomissement sanglant, selles noires ou sang dans les urines.",
      ],
    },
    dentiste: {
      aVerifier: [
        "Nom, dose, schéma, indication, risque thromboembolique, date et heure des dernières prises.",
        "AVK : INR récent si le résultat peut modifier la prise en charge.",
        "AOD : fonction rénale.",
        "Comédications (antiagrégants, AINS, corticoïdes, antibiotiques) et antécédents de saignement.",
        "Infection ou inflammation locale, maladie hépatique, événement thromboembolique récent.",
      ],
      conduite: [
        "Risque minimal : anticoagulation généralement poursuivie.",
        "Risque faible ou modéré : poursuite souvent possible avec hémostase locale ; horaire de l'AOD à adapter.",
        "Risque élevé : segmenter les interventions ; sinon, stratégie pluridisciplinaire d'interruption et de reprise.",
        "Geste atraumatique, compression prolongée, sutures, hémostatique local.",
        "Consignes écrites, numéro d'appel, contact à 24–48 heures pour les gestes à risque.",
      ],
      nePasFaire: [
        "Pas d'arrêt automatique pour un geste peu hémorragique.",
        "Pas de relais par héparine de routine.",
        "Ne pas se fier à l'INR pour exclure l'effet résiduel d'un AOD.",
      ],
      alerterSi: [
        "Thrombose, embolie, AVC ou AIT de moins de 3 mois : discuter le report.",
        "Valve mécanique, insuffisance rénale importante, association à un antiagrégant.",
        "INR suprathérapeutique ou inconnu, antécédent de saignement majeur.",
        "Geste étendu ou difficilement compressible ; hémorragie postopératoire non contrôlée.",
      ],
    },
    pharmacien: {
      aVerifier: [
        "Nom exact et indication de l'anticoagulant.",
        "Soin prévu, date, extraction ou chirurgie.",
        "Prise d'aspirine, de clopidogrel ou d'un AINS ; antibiotique, antalgique ou bain de bouche récent.",
        "Maladie rénale ou hépatique, événement thromboembolique ou hospitalisation récents, saignement prolongé.",
      ],
      conduite: [
        "Rappeler d'informer le dentiste de tout anticoagulant, même si le soin paraît banal.",
        "AVK : respecter les contrôles d'INR et signaler toute introduction de médicament.",
        "Après extraction : compression exactement comme indiqué.",
        "Demander un avis si le saignement reprend après avoir cessé.",
      ],
      nePasFaire: [
        "Ne pas conseiller d'arrêter ni de doubler l'anticoagulant.",
        "Pas d'ibuprofène ni d'aspirine sans vérification.",
        "Ne pas interpréter un INR comme une mesure de l'effet d'un AOD.",
        "Pas de miconazole gel buccal avec un AVK : association contre-indiquée.",
      ],
      alerterSi: [
        "Métronidazole prescrit avec un AVK, ou antibiotique ajouté sur un INR instable.",
        "AINS prescrit chez un patient anticoagulé.",
        "Anticoagulant ou indication incertains, valve mécanique, chirurgie étendue.",
        "Fonction rénale inconnue sous dabigatran, édoxaban ou rivaroxaban.",
        "Saignement actif ou récent.",
      ],
    },
  },
  arbre: {
    question: "Un geste dentaire est prévu chez un patient sous anticoagulant oral.",
    branches: [
      {
        si: "Thrombose veineuse, embolie pulmonaire, AVC ou AIT de moins de 3 mois",
        alors: "Discuter le report du geste ou une prise en charge coordonnée spécialisée.",
      },
      {
        si: "Risque minimal : examen, radiographie, soins conservateurs, détartrage",
        alors: "Anticoagulation généralement poursuivie.",
      },
      {
        si: "Risque faible ou modéré : extraction simple d'une à trois dents, incision d'un abcès…",
        alors:
          "Poursuite souvent possible avec hémostase locale. Adapter l'horaire de l'AOD selon la molécule et le patient.",
      },
      {
        si: "Risque élevé : extractions multiples, lambeau étendu, chirurgie osseuse importante…",
        alors:
          "Segmenter en priorité. Si impossible, stratégie pluridisciplinaire d'interruption et de reprise.",
      },
    ],
  },
  details: {
    patient: [
      {
        titre: "Message essentiel",
        blocs: [
          {
            type: "encart",
            texte:
              "N'arrêtez jamais votre anticoagulant seul avant un rendez-vous dentaire. L'arrêt peut provoquer un caillot, un accident vasculaire cérébral, une embolie ou une récidive de thrombose. Le chirurgien-dentiste et le professionnel qui suit l'anticoagulation doivent décider ensemble de la conduite à tenir.",
          },
        ],
      },
      {
        titre: "À quoi sert ce médicament ?",
        blocs: [
          {
            type: "liste",
            intro: "Les anticoagulants réduisent la capacité du sang à former des caillots.",
            items: [
              "Les AVK (antivitamines K) comprennent notamment la warfarine, l'acénocoumarol et la fluindione.",
              "Les AOD (anticoagulants oraux directs) comprennent notamment l'apixaban, le rivaroxaban, le dabigatran et l'édoxaban.",
            ],
          },
          {
            type: "texte",
            texte:
              "Ils peuvent être prescrits en cas de fibrillation atriale, de thrombose veineuse, d'embolie pulmonaire ou de valve cardiaque mécanique.",
          },
        ],
      },
      {
        titre: "Pourquoi est-ce important pour les soins dentaires ?",
        blocs: [
          {
            type: "texte",
            texte:
              "Une extraction ou une chirurgie de la bouche peut provoquer un saignement. L'anticoagulant peut rendre ce saignement plus long ou plus difficile à contrôler.",
          },
          {
            type: "texte",
            texte:
              "Dans de nombreux soins courants, le saignement reste toutefois contrôlable par des mesures locales : compression, sutures ou produits favorisant la formation du caillot. Les recommandations déconseillent donc l'arrêt automatique du traitement pour les gestes dentaires peu hémorragiques. [2]",
          },
        ],
      },
      {
        titre: "Quels sont les risques possibles ?",
        blocs: [
          {
            type: "liste",
            items: [
              "Saignement des gencives ou de la plaie.",
              "Hématome ou suintement prolongé après une extraction.",
              "Saignement retardé dans les heures suivant le soin.",
              "Plus rarement, saignement important nécessitant un avis urgent.",
              "Thrombose ou accident vasculaire si le traitement est interrompu sans indication.",
            ],
          },
          {
            type: "texte",
            texte:
              "Un petit suintement local n'est pas forcément anormal. En revanche, un saignement abondant, répété ou impossible à arrêter nécessite un avis médical ou dentaire rapide.",
          },
        ],
      },
      {
        titre: "Que faut-il signaler au chirurgien-dentiste ?",
        blocs: [
          {
            type: "liste",
            items: [
              "Le nom exact de l'anticoagulant, sa dose et le nombre de prises par jour.",
              "L'indication du traitement : fibrillation atriale, thrombose, embolie pulmonaire, valve mécanique ou autre.",
              "La date et l'heure de la dernière prise, uniquement si le professionnel les demande.",
              "La présence d'une maladie rénale ou hépatique.",
              "La prise d'aspirine, de clopidogrel, d'ibuprofène, de kétoprofène ou d'un autre médicament augmentant le risque de saignement.",
              "Un antécédent de saignement important après une opération ou une extraction.",
              "Une thrombose, une embolie ou un accident vasculaire récent.",
              "Une grossesse ou un projet de grossesse.",
            ],
          },
        ],
      },
      {
        titre: "Quelles précautions prendre avant un rendez-vous ?",
        blocs: [
          {
            type: "liste",
            items: [
              "Informer le cabinet dentaire dès la prise de rendez-vous.",
              "Apporter l'ordonnance ou la carte d'anticoagulation.",
              "Ne pas supprimer de prise sans consigne médicale.",
              "Éviter l'automédication par aspirine ou anti-inflammatoire sans demander conseil.",
              "Signaler tout nouveau médicament prescrit par un dentiste ou un autre professionnel.",
              "Prévoir une consultation suffisamment tôt dans la journée lorsque le geste est invasif, afin de permettre un contact médical si nécessaire.",
              "Respecter exactement les consignes de compression et de surveillance données après le soin.",
            ],
          },
        ],
      },
      {
        titre: "Dans quelles situations demander conseil ?",
        blocs: [
          {
            type: "liste",
            intro:
              "Un avis du pharmacien, du médecin prescripteur ou du chirurgien-dentiste est particulièrement important avant :",
            items: [
              "une extraction ;",
              "une chirurgie parodontale ou implantaire ;",
              "plusieurs extractions au cours de la même séance ;",
              "une chirurgie osseuse ou une intervention étendue ;",
              "l'introduction d'un antibiotique ou d'un anti-inflammatoire ;",
              "une intervention alors qu'une thrombose, une embolie ou un accident vasculaire est récent ;",
              "une intervention chez une personne porteuse d'une valve cardiaque mécanique.",
            ],
          },
          {
            type: "encart",
            ton: "alerte",
            texte:
              "Un avis urgent est recommandé en cas de saignement qui ne cède pas malgré une compression continue, malaise, faiblesse importante, vomissement sanglant, selles noires, sang dans les urines, essoufflement, douleur thoracique ou symptôme neurologique.",
          },
        ],
      },
      {
        titre: "Idées fausses à éviter",
        blocs: [
          {
            type: "idees",
            items: [
              {
                idee: "Il faut toujours arrêter l'anticoagulant avant une extraction.",
                reponse: "Beaucoup de gestes peuvent être réalisés sans interruption.",
              },
              {
                idee: "Un INR normal signifie qu'il n'y a aucun risque de saignement.",
                reponse:
                  "L'INR sert surtout au suivi des AVK et ne mesure pas correctement l'effet des AOD.",
              },
              {
                idee: "Il suffit de remplacer l'anticoagulant par de l'aspirine.",
                reponse: "L'aspirine n'est pas un équivalent.",
              },
              {
                idee: "Les aliments verts sont interdits sous AVK.",
                reponse:
                  "Une alimentation régulière est préférable à des changements brusques.",
              },
              {
                idee: "Le pharmacien ou le patient peut modifier l'horaire de l'AOD.",
                reponse: "Toute modification doit être décidée dans le cadre du geste prévu.",
              },
            ],
          },
        ],
      },
    ],
    pharmacien: [
      {
        titre: "Questions utiles au comptoir",
        blocs: [
          {
            type: "liste",
            items: [
              "Quel est le nom exact de l'anticoagulant ?",
              "Pourquoi est-il prescrit ?",
              "Quel soin dentaire est prévu et à quelle date ?",
              "Une extraction ou une chirurgie est-elle prévue ?",
              "Le patient prend-il de l'aspirine, du clopidogrel ou un AINS ?",
              "Existe-t-il une maladie rénale ou hépatique connue ?",
              "Y a-t-il eu récemment une thrombose, une embolie, un accident vasculaire ou une hospitalisation ?",
              "Le patient a-t-il déjà présenté un saignement prolongé ?",
              "Un antibiotique, un antalgique ou un bain de bouche a-t-il été ajouté récemment ?",
            ],
          },
        ],
      },
      {
        titre: "Messages de prévention à délivrer",
        blocs: [
          {
            type: "liste",
            items: [
              "Ne pas arrêter ni doubler l'anticoagulant.",
              "Ne pas prendre d'ibuprofène ou d'aspirine sans vérification.",
              "Informer le dentiste de tout anticoagulant, même si le soin paraît banal.",
              "Sous AVK, respecter les contrôles d'INR prescrits et signaler toute introduction de médicament.",
              "Sous AOD, ne pas interpréter un INR comme une mesure de l'effet anticoagulant.",
              "Après une extraction, appliquer la compression exactement comme indiqué.",
              "Demander un avis si le saignement reprend après avoir cessé.",
            ],
          },
        ],
      },
      {
        titre: "Situations nécessitant de contacter un professionnel",
        blocs: [
          {
            type: "liste",
            intro:
              "La coordination avec le chirurgien-dentiste et le prescripteur est recommandée si :",
            items: [
              "la prescription dentaire contient du métronidazole chez un patient sous AVK ;",
              "du miconazole en gel buccal est prescrit ou demandé chez un patient sous AVK (association contre-indiquée) ; [12]",
              "un antibiotique est ajouté chez un patient ayant un INR instable ;",
              "un AINS est prescrit chez un patient anticoagulé ;",
              "le nom de l'anticoagulant ou son indication n'est pas certain ;",
              "le patient est porteur d'une valve mécanique ;",
              "une procédure chirurgicale étendue est prévue ;",
              "la fonction rénale est inconnue chez un patient traité par dabigatran, édoxaban ou rivaroxaban ;",
              "le patient rapporte un saignement actif ou récent.",
            ],
          },
        ],
      },
    ],
    dentiste: [
      {
        titre: "Évaluation préopératoire",
        blocs: [
          {
            type: "liste",
            intro: "L'évaluation devrait documenter :",
            items: [
              "le nom, la dose et le schéma de l'anticoagulant ;",
              "l'indication et le risque thromboembolique associé ;",
              "la date et l'heure des dernières prises ;",
              "la fonction rénale, notamment pour les AOD ;",
              "les comédications : antiagrégants, AINS, corticoïdes, antibiotiques ou autres médicaments modifiant l'hémostase ;",
              "les antécédents de saignement ;",
              "l'existence d'une infection locale, d'une inflammation importante ou d'une maladie hépatique ;",
              "un événement thromboembolique récent.",
            ],
          },
          {
            type: "encart",
            ton: "alerte",
            texte:
              "Une thrombose veineuse, une embolie pulmonaire, un accident vasculaire cérébral ou un accident ischémique transitoire datant de moins de 3 mois doit conduire à discuter le report du geste ou une prise en charge coordonnée spécialisée. [1]",
          },
        ],
      },
      {
        titre: "Classification pratique des actes",
        blocs: [
          {
            type: "texte",
            texte:
              "Cette classification est indicative : le risque réel dépend de l'étendue, du nombre de sites, de l'inflammation, de l'accès à la compression et des comorbidités.",
          },
          {
            type: "tableau",
            entetes: ["Niveau de risque", "Exemples", "Principe général"],
            lignes: [
              [
                "Minimal",
                "Examen, radiographie, soins conservateurs, détartrage ou gestes sans incision significative",
                "Anticoagulation généralement poursuivie",
              ],
              [
                "Faible ou modéré",
                "Extraction simple d'une à trois dents, chirurgie parodontale limitée, incision d'un abcès, certains implants",
                "Poursuite souvent possible avec hémostase locale ; adaptation de l'horaire de l'AOD selon la molécule et le patient",
              ],
              [
                "Élevé",
                "Extractions multiples, chirurgie avec lambeau étendu, chirurgie osseuse importante, réhabilitation étendue, implants multiples ou chirurgie bimaxillaire",
                "Segmentation à privilégier ; si impossible, stratégie pluridisciplinaire d'interruption et de reprise",
              ],
            ],
          },
        ],
      },
      {
        titre: "Patients sous AVK",
        blocs: [
          {
            type: "liste",
            intro: "Pour une extraction dentaire ou un geste à faible risque :",
            items: [
              "la poursuite de l'AVK est généralement privilégiée ;",
              "un INR récent doit être disponible lorsque son résultat peut modifier la prise en charge ;",
              "les mesures d'hémostase locale sont essentielles ;",
              "le relais par héparine ne doit pas être entrepris de routine.",
            ],
          },
          {
            type: "encart",
            texte:
              "Avulsion d'une troisième molaire sous AVK : la HAS recommande la concertation avec le prescripteur, le maintien du traitement habituel, un INR la veille dans la cible thérapeutique et inférieur à 4, et un contrôle à 24–48 heures. [3]",
          },
          {
            type: "texte",
            texte:
              "Si une interruption est réellement nécessaire pour un geste à haut risque, la durée dépend de l'AVK et de la situation thromboembolique. La recommandation CHEST 2022 propose généralement un arrêt de la warfarine au moins 5 jours avant l'intervention et déconseille le relais chez les patients à risque faible ou modéré ; un relais peut être discuté dans certains profils à très haut risque, avec un niveau de preuve faible. [2]",
          },
        ],
      },
      {
        titre: "Patients sous AOD",
        blocs: [
          {
            type: "liste",
            intro: "Pour un geste dentaire minimal ou faiblement hémorragique :",
            items: [
              "la poursuite est souvent possible ;",
              "une réalisation au creux pharmacologique, c'est-à-dire éloignée de la dernière prise, peut être privilégiée ;",
              "chez certains patients à risque hémorragique supplémentaire, le prescripteur peut proposer de sauter une prise ;",
              "le choix dépend du médicament, du nombre de prises quotidiennes, de la fonction rénale, de l'âge et de l'importance du geste.",
            ],
          },
          {
            type: "texte",
            texte:
              "Pour une chirurgie à haut risque, l'interruption et la reprise doivent suivre un protocole local actualisé. Les recommandations internationales CHEST proposent généralement une interruption d'un jour avant un geste à risque faible ou modéré et de deux jours avant un geste à haut risque, avec des délais plus longs pour le dabigatran en cas d'insuffisance rénale ; la SFAR 2026 propose des intervalles plus prudents dans certaines chirurgies à haut risque. [1,2]",
          },
          {
            type: "texte",
            texte:
              "Le relais par héparine n'est pas recommandé de routine chez les patients traités par AOD, en raison de leur cinétique d'action plus prévisible et du risque de superposer deux anticoagulants. [5]",
          },
        ],
      },
      {
        titre: "Hémostase locale",
        blocs: [
          {
            type: "liste",
            intro: "Les mesures recommandées ou généralement utilisées comprennent :",
            items: [
              "geste atraumatique ;",
              "limitation du nombre de sites par séance lorsque cela est possible ;",
              "compression prolongée par compresse ;",
              "sutures lorsque cela améliore le contrôle local ;",
              "matériau hémostatique local selon le protocole du cabinet ;",
              "bain de bouche antifibrinolytique lorsque le protocole local le prévoit ;",
              "consignes écrites et accès téléphonique en cas de saignement.",
            ],
          },
          {
            type: "texte",
            texte:
              "Dans une cohorte de 1 845 patients sous AVK, le saignement de la cavité buccale concernait 3,3 % des procédures à faible risque et 6,5 % des procédures à haut risque. [7]",
          },
          {
            type: "tableau",
            entetes: ["Procédures", "Comparaison", "Résultat [7]"],
            lignes: [
              [
                "Faible risque",
                "AVK poursuivi avec bain de bouche à l'acide tranexamique, par rapport à AVK poursuivi sans bain de bouche",
                "Moins de saignements : OR 0,41 (IC95 % 0,23–0,73)",
              ],
              [
                "Haut risque",
                "AVK poursuivi, par rapport à AVK interrompu",
                "Davantage de saignements : OR 3,08 (IC95 % 1,05–9,04)",
              ],
            ],
          },
          {
            type: "texte",
            texte: "OR : odds ratio. IC95 % : intervalle de confiance à 95 %.",
          },
        ],
      },
      {
        titre: "Examens biologiques",
        blocs: [
          {
            type: "liste",
            intro: "Sous AVK :",
            items: [
              "INR récent avant les gestes invasifs lorsque le résultat est susceptible de modifier la stratégie.",
              "INR la veille pour les situations telles que l'avulsion de troisième molaire, selon les recommandations de la HAS. [3]",
              "Hémogramme, fonction hépatique ou autres examens selon les comorbidités, les traitements associés et l'importance du geste.",
            ],
          },
          {
            type: "liste",
            intro: "Sous AOD :",
            items: [
              "Fonction rénale estimée par la clairance de la créatinine ou la méthode retenue par le protocole local.",
              "Hémogramme et fonction hépatique selon le contexte.",
              "L'INR et le temps de prothrombine ne permettent pas d'exclure de manière fiable un effet résiduel d'un AOD.",
              "Le dosage des concentrations d'AOD n'est pas systématique ; il relève de situations complexes ou urgentes avec avis spécialisé. [5]",
            ],
          },
        ],
      },
      {
        titre: "Surveillance postopératoire",
        blocs: [
          {
            type: "liste",
            intro: "Une surveillance renforcée est justifiée après un geste invasif :",
            items: [
              "consignes écrites sur la compression et l'alimentation ;",
              "numéro d'appel du cabinet ou du service référent ;",
              "réévaluation ou contact téléphonique à 24–48 heures pour les gestes à risque ;",
              "recherche d'un saignement retardé ;",
              "réévaluation rapide en cas de saignement persistant, malaise, hypotension, douleur inhabituelle ou signes d'infection.",
            ],
          },
          {
            type: "texte",
            texte:
              "La reprise d'un anticoagulant interrompu ne devrait intervenir qu'après obtention d'une hémostase satisfaisante. Les recommandations internationales proposent généralement une reprise dans les 24 heures pour les gestes à faible risque et dans les 48 à 72 heures pour les gestes à haut risque, mais le délai doit être adapté à la cicatrisation et à la stratégie du prescripteur. [2]",
          },
        ],
      },
      {
        titre: "Situations imposant une coordination médicale",
        blocs: [
          {
            type: "liste",
            intro:
              "Une discussion avec le prescripteur, l'hématologue, le cardiologue ou une structure hospitalière est recommandée en cas de :",
            items: [
              "valve cardiaque mécanique ;",
              "événement thromboembolique récent ;",
              "geste oral étendu ou difficilement compressible ;",
              "insuffisance rénale importante ;",
              "association anticoagulant–antiagrégant ;",
              "antécédent de saignement majeur ;",
              "INR suprathérapeutique ou inconnu ;",
              "nécessité potentielle de réversion urgente ;",
              "hémorragie postopératoire non contrôlée.",
            ],
          },
        ],
      },
    ],
  },
  sources: [
    {
      titre:
        "Société française d'anesthésie et de réanimation (SFAR). Gestion des anticoagulants pour une procédure invasive programmée",
      annee: "2026",
      url: "https://sfar.org/gestion-des-anticoagulants-pour-une-procedure-invasive-programmee/",
    },
    {
      titre: "Douketis JD et al. Perioperative Management of Antithrombotic Therapy. CHEST",
      annee: "2022",
      url: "https://doi.org/10.1016/j.chest.2022.07.025",
    },
    {
      titre:
        "Haute Autorité de santé. Avulsion des 3es molaires : indications, techniques et modalités",
      annee: "2019",
      url: "https://www.has-sante.fr/jcms/p_3076150/fr/avulsion-des-3emes-molaires-indications-techniques-et-modalites",
    },
    {
      titre: "Haute Autorité de santé. Guide parcours de soins : fibrillation atriale",
      annee: "2014",
      url: "https://www.has-sante.fr/jcms/c_1741768/fr/guide-parcours-de-soins-fibrillation-atriale",
    },
    {
      titre:
        "Steffel J et al. The 2018 European Heart Rhythm Association Practical Guide on the use of non-vitamin K antagonist oral anticoagulants in patients with atrial fibrillation. European Heart Journal",
      annee: "2018",
      url: "https://doi.org/10.1093/eurheartj/ehy136",
    },
    {
      titre:
        "Spyropoulos AC et al. Guidance document on the periprocedural management of patients on chronic oral anticoagulant therapy. Journal of Thrombosis and Haemostasis",
      annee: "2019",
      url: "https://doi.org/10.1111/jth.14598",
    },
    {
      titre:
        "Biedermann JS et al. Predictors of oral cavity bleeding and clinical outcome after dental procedures in patients on vitamin K antagonists. Thrombosis and Haemostasis",
      annee: "2017",
      url: "https://doi.org/10.1160/TH17-01-0040",
    },
    {
      titre:
        "Boccatonda A et al. Perioperative Management of Antithrombotic Therapy in Patients Who Undergo Dental Procedures: A Systematic Review of the Literature and Network Meta-Analysis. International Journal of Environmental Research and Public Health",
      annee: "2023",
      url: "https://doi.org/10.3390/ijerph20075293",
    },
    {
      titre:
        "Ockerman A et al. Tranexamic acid and bleeding in patients treated with non-vitamin K oral anticoagulants undergoing dental extraction: The EXTRACT-NOAC randomized clinical trial. PLOS Medicine",
      annee: "2021",
      url: "https://doi.org/10.1371/journal.pmed.1003601",
    },
    {
      titre:
        "Curtis J et al. Management of antithrombotic therapy in patients undergoing dental procedures. Journal of Thrombosis and Haemostasis",
      annee: "2025",
      url: "https://doi.org/10.1016/j.jtha.2024.09.022",
    },
    {
      titre:
        "Haute Autorité de santé. Prise en charge bucco-dentaire des patients à haut risque d'endocardite infectieuse",
      annee: "2024",
      url: "https://www.has-sante.fr/jcms/p_3301328/fr/prise-en-charge-bucco-dentaire-des-patients-a-haut-risque-d-endocardite-infectieuse",
    },
    {
      titre:
        "Base de données publique des médicaments. Daktarin 2 %, gel buccal (miconazole) : résumé des caractéristiques du produit",
      annee: "2026",
      url: "https://base-donnees-publique.medicaments.gouv.fr/medicament/69184289/extrait",
    },
  ],
  validePar: "D'après un texte rédigé par un pharmacien.",
  maj: "2026-12-23",
  statut: "valide",
};
