import type { Fiche } from "./types";

/** Contenu rédigé par un pharmacien, décembre 2026. Voir anticoagulants.ts. */
export const bisphosphonates: Fiche = {
  slug: "bisphosphonates-antiresorbeurs",
  titre: "Bisphosphonates et anti-résorbeurs osseux",
  categorie: "Os et cicatrisation",
  risque: "osseux",
  risqueLabel: "Risque d'ostéonécrose",
  resume:
    "Ils peuvent rarement provoquer une ostéonécrose médicamenteuse des mâchoires (OMM), surtout après une extraction ou une chirurgie osseuse. Le risque est généralement très faible dans l'ostéoporose, plus important avec les fortes doses intraveineuses utilisées en oncologie.",
  molecules: [
    { dci: "alendronate", marques: ["Fosamax", "Fosavance"] },
    { dci: "risédronate", marques: ["Actonel"] },
    { dci: "ibandronate", marques: ["Bonviva"] },
    { dci: "acide zolédronique", marques: ["Zometa", "Aclasta"] },
    { dci: "pamidronate", marques: ["Aredia"] },
    { dci: "dénosumab", marques: ["Prolia", "Xgeva"] },
  ],
  synonymes: [
    "bisphosphonate",
    "biphosphonate",
    "anti-résorbeur",
    "ostéoporose",
    "maladie de Paget",
    "ostéonécrose",
    "ostéonécrose de la mâchoire",
    "ostéonécrose médicamenteuse des mâchoires",
    "OMM",
    "ONM",
    "drug holiday",
    "sCTX",
    "CTX",
    "traitement des os",
  ],
  volets: {
    patient: {
      aVerifier: [
        "Le nom du médicament.",
        "Sa voie d'administration : comprimé ou perfusion.",
        "La raison du traitement : ostéoporose, maladie de Paget, cancer…",
      ],
      conduite: [
        "Donnez ces informations à votre dentiste.",
        "Continuez les soins courants et l'hygiène bucco-dentaire : ils restent nécessaires.",
        "Si possible, faites un examen dentaire et les soins nécessaires avant un traitement à risque élevé.",
        "Consultez régulièrement votre dentiste.",
      ],
      nePasFaire: [
        "Ne décidez jamais seul d'arrêter le traitement avant une extraction.",
        "Ne renoncez pas aux soins dentaires : ils ne sont pas interdits.",
      ],
      alerterSi: [
        "Douleur persistante de la mâchoire, gonflement ou pus.",
        "Os visible dans la bouche ou plaie qui ne cicatrise pas.",
        "Dent mobile sans cause évidente.",
        "Engourdissement de la lèvre ou du menton.",
        "Mauvaise haleine persistante.",
      ],
    },
    dentiste: {
      aVerifier: [
        "Molécule, voie, indication, durée, dose cumulée et dernière perfusion.",
        "Traitement oncologique, corticothérapie, diabète, insuffisance rénale.",
        "Infection dentaire ou parodontale, antécédent d'OMM.",
        "Nature et étendue du geste.",
      ],
      conduite: [
        "Examen dentaire et parodontal avec imagerie avant un traitement à haut risque.",
        "Poursuivre les soins conservateurs et préventifs.",
        "Geste invasif : évaluer le risque individuel ; technique atraumatique, bords osseux régularisés, fermeture muqueuse primaire si possible.",
        "Contrôler la cicatrisation jusqu'à la couverture muqueuse complète.",
        "Associer le prescripteur à toute interruption ou reprise.",
      ],
      nePasFaire: [
        "Pas d'arrêt temporaire (« drug holiday ») systématique.",
        "Ne pas autoriser ou exclure une extraction sur le seul dosage du sCTX.",
        "Ne pas laisser une infection ou une douleur urgente sans traitement.",
      ],
      alerterSi: [
        "Traitement oncologique intraveineux.",
        "Extractions multiples ou chirurgie osseuse.",
        "Antécédent d'OMM, os exposé ou fistule.",
        "Infection persistante ou absence de cicatrisation.",
        "Paresthésie de la lèvre ou du menton.",
      ],
    },
    pharmacien: {
      aVerifier: [
        "Nom exact, voie orale ou intraveineuse, indication.",
        "Durée du traitement et date de la dernière perfusion.",
        "Extraction ou chirurgie prévue.",
        "Antécédent d'OMM ou de mauvaise cicatrisation.",
        "Infection dentaire, diabète, tabagisme, corticothérapie ou chimiothérapie.",
      ],
      conduite: [
        "Faire transmettre systématiquement le traitement au chirurgien-dentiste.",
        "Formes orales : aliments, calcium, fer et magnésium peuvent réduire l'absorption.",
        "Formes intraveineuses : vigilance sur la fonction rénale et le bilan phosphocalcique.",
      ],
      nePasFaire: [
        "Aucun arrêt spontané avant un soin dentaire.",
        "Pas d'antibioprophylaxie automatique : elle dépend du risque et du geste.",
      ],
      alerterSi: [
        "Geste invasif prévu chez un patient traité pour un cancer : orienter vers le prescripteur.",
        "Geste invasif prévu sous bisphosphonate intraveineux : orienter vers le prescripteur.",
      ],
    },
  },
  arbre: {
    question: "Un soin dentaire est nécessaire chez un patient concerné par un bisphosphonate.",
    branches: [
      {
        si: "Traitement à risque élevé pas encore commencé",
        alors:
          "Examen dentaire et parodontal, imagerie adaptée et soins nécessaires avant l'instauration, lorsque cela est possible.",
      },
      {
        si: "Soins conservateurs ou préventifs",
        alors: "Ils sont généralement poursuivis.",
      },
      {
        si: "Infection ou douleur urgente",
        alors:
          "Traiter : ne pas attendre une éventuelle élimination du bisphosphonate.",
      },
      {
        si: "Geste invasif non urgent",
        alors:
          "Évaluer le risque individuel. Reporter les chirurgies électives à haut risque lorsque cela est médicalement acceptable.",
      },
      {
        si: "Traitement oncologique intraveineux, extractions multiples, chirurgie osseuse ou antécédent d'OMM",
        alors: "Avis en chirurgie orale ou maxillo-faciale.",
      },
    ],
  },
  details: {
    patient: [
      {
        titre: "Les points essentiels",
        blocs: [
          {
            type: "texte",
            texte:
              "Les bisphosphonates sont utilisés notamment contre l'ostéoporose, la maladie de Paget et certaines complications osseuses des cancers. Ils peuvent rarement provoquer une ostéonécrose médicamenteuse des mâchoires (OMM), surtout après une extraction ou une chirurgie osseuse.",
          },
          {
            type: "texte",
            texte:
              "Le risque est généralement très faible avec les traitements de l'ostéoporose, mais plus important avec les bisphosphonates intraveineux administrés à fortes doses en oncologie. [1]",
          },
          {
            type: "liste",
            items: [
              "Un traitement par bisphosphonate ne signifie pas que les soins dentaires sont interdits.",
              "Les soins courants, la prévention et l'hygiène bucco-dentaire restent nécessaires.",
              "L'arrêt du traitement avant une extraction ne doit jamais être décidé par le patient.",
              "Le bénéfice d'un arrêt court avant une intervention n'est pas démontré de façon fiable, notamment parce que les bisphosphonates restent longtemps fixés dans l'os. [2]",
              "Le dentiste doit connaître le nom du médicament, sa voie d'administration et la raison du traitement.",
            ],
          },
          {
            type: "encart",
            texte:
              "Vous prenez du dénosumab (Prolia, Xgeva) ? Il expose aussi au risque d'OMM, mais ce n'est pas un bisphosphonate : les informations de cette fiche sur la fixation dans l'os et sur l'arrêt du traitement ne s'y appliquent pas. Demandez l'avis du prescripteur.",
          },
        ],
      },
      {
        titre: "Avant le début du traitement",
        blocs: [
          {
            type: "liste",
            items: [
              "Lorsque cela est possible, un examen dentaire et les soins nécessaires sont réalisés avant l'instauration d'un traitement à risque élevé. [3]",
              "Une bonne hygiène bucco-dentaire et des consultations dentaires régulières diminuent le risque d'infection et de complication.",
            ],
          },
        ],
      },
      {
        titre: "Avant une extraction ou une chirurgie",
        blocs: [
          {
            type: "liste",
            intro: "La décision dépend notamment :",
            items: [
              "de l'ostéoporose ou du cancer comme indication ;",
              "d'un traitement oral ou intraveineux ;",
              "de la durée et de la dose cumulée ;",
              "de la présence d'une infection ou d'une maladie parodontale ;",
              "de la prise de corticoïdes ou d'une chimiothérapie ;",
              "du type de geste prévu.",
            ],
          },
        ],
      },
      {
        titre: "Signes nécessitant une consultation rapide",
        blocs: [
          {
            type: "liste",
            items: [
              "Douleur persistante de la mâchoire.",
              "Gonflement ou écoulement de pus.",
              "Os visible dans la bouche.",
              "Plaie qui ne cicatrise pas.",
              "Dent mobile sans cause évidente.",
              "Engourdissement de la lèvre ou du menton.",
              "Mauvaise haleine persistante.",
            ],
          },
        ],
      },
    ],
    pharmacien: [
      {
        titre: "Questions à vérifier",
        blocs: [
          {
            type: "liste",
            items: [
              "Nom exact du bisphosphonate.",
              "Voie orale ou intraveineuse.",
              "Indication : ostéoporose, cancer, maladie de Paget ou hypercalcémie.",
              "Durée du traitement et date de la dernière perfusion.",
              "Extraction ou chirurgie prévue.",
              "Antécédent d'OMM ou de mauvaise cicatrisation.",
              "Infection dentaire, diabète, tabagisme, corticothérapie ou chimiothérapie.",
            ],
          },
        ],
      },
      {
        titre: "Messages à délivrer",
        blocs: [
          {
            type: "liste",
            items: [
              "Aucun arrêt spontané avant un soin dentaire.",
              "Transmission systématique du traitement au chirurgien-dentiste.",
              "Orientation vers le prescripteur pour tout geste invasif chez un patient traité pour cancer ou recevant un bisphosphonate intraveineux.",
              "Vigilance sur les modalités de prise des formes orales (alendronate, risédronate, ibandronate) : les aliments, le calcium, le fer et le magnésium peuvent réduire leur absorption.",
              "Vigilance sur la fonction rénale et le bilan phosphocalcique avant les traitements intraveineux (acide zolédronique, pamidronate).",
            ],
          },
          {
            type: "encart",
            texte:
              "Une antibioprophylaxie n'est pas automatique pour tous les patients sous bisphosphonates ; elle dépend du risque infectieux, du geste et des recommandations applicables. [4]",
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
            intro: "Le dossier devrait préciser :",
            items: [
              "molécule, voie, indication et durée ;",
              "dose cumulée et dernière perfusion ;",
              "traitement oncologique associé ;",
              "corticothérapie, diabète ou insuffisance rénale ;",
              "infection dentaire ou parodontale ;",
              "antécédent d'OMM ;",
              "nature et étendue du geste.",
            ],
          },
          {
            type: "texte",
            texte:
              "Un examen dentaire et parodontal, avec imagerie adaptée, est recommandé avant l'instauration d'un traitement à haut risque. [3]",
          },
        ],
      },
      {
        titre: "Principes de prise en charge",
        blocs: [
          {
            type: "liste",
            items: [
              "Les soins conservateurs et préventifs sont généralement poursuivis.",
              "Les gestes invasifs sont évalués selon le risque individuel.",
              "Les chirurgies électives à haut risque sont reportées lorsque cela est médicalement acceptable.",
              "Une infection ou une douleur urgente ne doit pas être laissée sans traitement uniquement pour attendre une éventuelle élimination du bisphosphonate.",
              "Une technique atraumatique, la régularisation des bords osseux et la fermeture muqueuse primaire sont à privilégier lorsque cela est possible. [5]",
              "La cicatrisation doit être contrôlée jusqu'à la couverture muqueuse complète.",
              "Le prescripteur est associé à toute décision d'interruption ou de reprise.",
            ],
          },
        ],
      },
      {
        titre: "À propos du « drug holiday » et du sCTX",
        blocs: [
          {
            type: "texte",
            texte:
              "L'arrêt temporaire d'un bisphosphonate ne doit pas être systématique. Les données disponibles ne démontrent pas clairement qu'il diminue le risque d'OMM ; la décision doit mettre en balance le risque de fracture ou de complication osseuse et le risque d'OMM. [2]",
          },
          {
            type: "texte",
            texte:
              "Le dosage du télopeptide C-terminal sérique (sCTX) ne permet pas, à lui seul, d'autoriser ou d'exclure une extraction. Le seuil historique de 150 pg/mL n'est pas validé pour prédire un risque faible, et le sCTX est particulièrement peu fiable en oncologie. [6]",
          },
        ],
      },
      {
        titre: "Orientation spécialisée",
        blocs: [
          {
            type: "liste",
            intro: "Un avis en chirurgie orale ou maxillo-faciale est recommandé en cas de :",
            items: [
              "traitement oncologique intraveineux ;",
              "extractions multiples ou chirurgie osseuse ;",
              "antécédent d'OMM ;",
              "os exposé ou fistule ;",
              "infection persistante ;",
              "absence de cicatrisation ;",
              "paresthésie de la lèvre ou du menton.",
            ],
          },
        ],
      },
    ],
  },
  sources: [
    {
      titre:
        "Coleman R et al. Bone health in cancer: ESMO Clinical Practice Guidelines. Annals of Oncology",
      annee: "2020",
      url: "https://doi.org/10.1016/j.annonc.2020.07.019",
    },
    {
      titre:
        "Ruksakiet K et al. Effects of discontinuing different antiresorptive regimens on medication-related osteonecrosis of the jaw in patients undergoing dental procedures. EFORT Open Reviews",
      annee: "2025",
      url: "https://doi.org/10.1530/EOR-2024-0133",
    },
    {
      titre:
        "Yarom N et al. Medication-Related Osteonecrosis of the Jaw: MASCC/ISOO/ASCO Clinical Practice Guideline. Journal of Clinical Oncology",
      annee: "2019",
      url: "https://doi.org/10.1200/JCO.19.01186",
    },
    {
      titre: "Haute Autorité de santé. Prescription des antibiotiques en pratique bucco-dentaire",
      annee: "2026",
      url: "https://www.has-sante.fr/jcms/p_3525810/fr/prescription-des-antibiotiques-en-pratique-bucco-dentaire",
    },
    {
      titre:
        "Hasegawa T et al. A multicenter retrospective study of the risk factors associated with medication-related osteonecrosis of the jaw after tooth extraction in patients receiving oral bisphosphonate therapy. Osteoporosis International",
      annee: "2017",
      url: "https://doi.org/10.1007/s00198-017-4063-7",
    },
    {
      titre:
        "Ghio M et al. Identifying a predictive level of serum C-terminal telopeptide associated with a low risk of medication-related osteonecrosis of the jaw secondary to oral surgery. PLOS One",
      annee: "2025",
      url: "https://doi.org/10.1371/journal.pone.0318260",
    },
  ],
  validePar: "D'après un texte rédigé par un pharmacien.",
  maj: "2026-12-23",
  statut: "valide",
};
