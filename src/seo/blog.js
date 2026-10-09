/**
 * Les articles du blog.
 *
 * Écrits pour répondre à une question qu'un artisan tape vraiment dans Google,
 * et seulement sur des points de droit ou de calcul qu'on peut vérifier : un
 * article faux sur la TVA ou les délais de conservation ne ferait pas que mal
 * se classer, il retournerait la confiance contre nous. Chaque article cite sa
 * base légale quand il y en a une.
 *
 * Format : des sections, chacune un titre et des paragraphes ; `liste` pour une
 * énumération. Pas de HTML dans les textes.
 */

export const ARTICLES = [
  {
    slug: 'qr-facture-artisan',
    titre: 'QR-facture : ce que l’artisan doit savoir',
    metaTitre: 'QR-facture pour artisans : référence QR, SCOR et paiement — Newrigen',
    description: 'Le bulletin orange a disparu en 2022. Ce qu’est la QR-facture, la différence entre référence QR et SCOR, et comment elle vous évite de pointer vos paiements à la main.',
    date: '2026-10-09',
    lecture: 5,
    intro: 'Depuis le 1er octobre 2022, les bulletins de versement orange et rouges ne sont plus traités par les banques suisses. La QR-facture est devenue le seul bulletin. Pour un artisan, elle a surtout un avantage qu’on oublie : bien utilisée, elle fait le rapprochement des paiements à votre place.',
    sections: [
      {
        h2: 'À quoi ressemble une QR-facture',
        p: [
          'La QR-facture est une facture ordinaire à laquelle on ajoute, en bas de page, une section paiement et un récépissé au format A6. Le code QR suisse, au centre de la section paiement, contient tout ce dont la banque du client a besoin : votre compte, le montant, la monnaie et la référence.',
          'Votre client scanne le code avec l’application de sa banque, vérifie, et paie. Plus rien n’est recopié à la main — ni le numéro de compte, ni le montant, ni la référence. C’est là que disparaissent les paiements « reçus mais impossibles à attribuer ».',
        ],
      },
      {
        h2: 'Référence QR ou référence SCOR : laquelle choisir',
        p: [
          'La référence est le numéro qui permet de savoir, quand l’argent arrive, à quelle facture il correspond. Il en existe deux sortes.',
        ],
        liste: [
          'La référence QR (27 chiffres) exige un QR-IBAN : un numéro de compte particulier que votre banque vous attribue sur demande. C’est le format historique des banques suisses.',
          'La référence créancier SCOR (norme internationale ISO 11649, elle commence par « RF ») s’utilise avec votre IBAN ordinaire. Aucune démarche auprès de la banque.',
        ],
      },
      {
        h2: 'Pourquoi la référence vous fait gagner des heures',
        p: [
          'Sans référence, chaque paiement doit être retrouvé à la main : on lit le nom du client et le montant sur le relevé, on cherche la facture, on la marque payée. Avec une référence, la banque la reprend telle quelle dans le relevé électronique qu’elle vous fournit au format CAMT.053.',
          'Un logiciel qui lit ce relevé retrouve alors chaque facture sans hésitation, y compris quand deux clients ont payé le même montant le même jour. Le rapprochement bancaire devient un contrôle de quelques secondes au lieu d’une soirée par mois.',
        ],
      },
      {
        h2: 'Ce que fait Newrigen',
        p: [
          'Newrigen produit des QR-factures avec référence QR si vous avez un QR-IBAN, ou avec référence SCOR sur un IBAN ordinaire. Le relevé CAMT.053 de votre banque s’importe ensuite dans l’application : les factures payées se pointent d’elles-mêmes, celles de vos clients comme celles de vos fournisseurs.',
        ],
      },
    ],
  },
  {
    slug: 'interets-de-retard-suisse',
    titre: 'Facture impayée : les intérêts de retard en Suisse',
    metaTitre: 'Intérêts de retard en Suisse : 5 % selon l’art. 104 CO — Newrigen',
    description: 'Quand votre client est-il en demeure, à combien s’élèvent les intérêts de retard et que pouvez-vous facturer en plus ? Ce que dit le Code des obligations.',
    date: '2026-10-09',
    lecture: 4,
    outil: 'interets-de-retard',
    intro: 'Un chantier terminé, une facture envoyée, et rien ne vient. Avant de parler d’intérêts, une question compte : votre client est-il juridiquement en retard ? Le Code des obligations répond précisément.',
    sections: [
      {
        h2: 'Quand le client est-il en demeure',
        p: [
          'Le Code des obligations distingue deux cas (art. 102 CO). Si une date de paiement a été convenue — dans le contrat ou dans le devis signé par le client — celui-ci est en demeure dès que cette date est dépassée, sans qu’il soit nécessaire de le relancer.',
          'Si aucune date n’a été convenue, il faut une interpellation : un rappel qui demande clairement le paiement. Le client est en demeure à partir de ce rappel. D’où l’intérêt d’inscrire le délai de paiement dans le devis que le client signe, et pas seulement sur la facture.',
        ],
      },
      {
        h2: 'Combien : 5 % par an',
        p: [
          'Dès la demeure, le client doit un intérêt moratoire de 5 % l’an (art. 104 al. 1 CO). Si un taux plus élevé a été convenu au contrat, c’est ce taux qui s’applique (art. 104 al. 2 CO).',
          'Le calcul se fait au jour près : 10 000 francs payés 73 jours en retard représentent 100 francs d’intérêts. Notre calculateur fait le compte pour vous.',
        ],
      },
      {
        h2: 'Et les frais de rappel ?',
        p: [
          'Les frais de rappel ne sont pas dus d’office. Pour pouvoir les facturer, ils doivent avoir été prévus à l’avance, dans vos conditions générales acceptées par le client. Sans cela, seul l’intérêt moratoire est dû.',
        ],
      },
      {
        h2: 'Dans les faits',
        p: [
          'Les intérêts sont un levier, rarement une fin : la plupart des artisans préfèrent être payés que d’entrer en conflit avec un bon client. Ce qui fait vraiment la différence, c’est de savoir à tout moment quelles factures sont échues et depuis quand — pour relancer tôt, poliment, avant que le retard ne devienne un litige.',
        ],
      },
    ],
  },
  {
    slug: 'conservation-devis-factures-suisse',
    titre: 'Combien de temps garder ses devis et factures en Suisse',
    metaTitre: 'Conservation des factures en Suisse : 10 ans (art. 958f CO) — Newrigen',
    description: 'Factures émises, factures reçues, devis signés : la durée légale de conservation en Suisse, et à quelles conditions vous pouvez tout garder en version électronique.',
    date: '2026-10-09',
    lecture: 3,
    intro: 'Les cartons d’archives au fond de l’atelier ont une raison d’être : la loi impose de garder vos pièces comptables pendant des années. Mais elle n’impose pas le papier.',
    sections: [
      {
        h2: 'Dix ans',
        p: [
          'Les livres comptables et les pièces justificatives doivent être conservés pendant dix ans (art. 958f CO). Le délai court à partir de la fin de l’exercice auquel ils se rapportent : une facture de mars 2026 se garde jusqu’à fin 2036.',
          'Sont concernées les factures que vous émettez et celles que vous recevez de vos fournisseurs, les relevés bancaires, et tout ce qui justifie une écriture comptable. Un devis accepté, qui fonde ce que vous facturez, a sa place dans le même dossier.',
        ],
      },
      {
        h2: 'Le papier n’est pas obligatoire',
        p: [
          'Les pièces peuvent être conservées sous forme électronique, à condition qu’elles restent intègres, lisibles et consultables pendant toute la durée de conservation. Les règles précises figurent dans l’ordonnance concernant la tenue et la conservation des livres de comptes (Olico).',
          'Concrètement : un PDF rangé au bon endroit, qu’on retrouve en quelques secondes, vaut mieux qu’un carton qu’on ne sait plus où chercher.',
        ],
      },
      {
        h2: 'Retrouver, pas seulement garder',
        p: [
          'L’obligation est de conserver ; la difficulté est de retrouver. Le jour où un client conteste une facture de 2022, ce qui compte est de mettre la main en une minute sur le devis signé, la facture et le paiement.',
          'Dans Newrigen, chaque document est rattaché à son client et à son chantier, et se filtre par client, par date ou par type. Les fichiers supprimés passent par une corbeille avant de disparaître.',
        ],
      },
    ],
  },
  {
    slug: 'calculer-taux-horaire-artisan',
    titre: 'Calculer son taux horaire d’artisan',
    metaTitre: 'Calculer son taux horaire d’artisan en Suisse — méthode et calculateur',
    description: 'Le salaire ne suffit pas : charges, frais généraux et heures réellement facturables. La méthode pour fixer un taux horaire qui couvre vos coûts, avec un calculateur gratuit.',
    date: '2026-10-09',
    lecture: 5,
    outil: 'taux-horaire',
    intro: 'Le taux horaire est le prix que tout le monde compare, et celui que beaucoup d’entreprises fixent en regardant le voisin. Pourtant il se calcule — et le calcul révèle souvent qu’on travaille certaines heures à perte.',
    sections: [
      {
        h2: 'Ce que coûte vraiment une heure',
        p: [
          'Une heure facturée doit payer bien plus que le salaire de celui qui la fait. Il y a les charges sociales patronales, puis tout ce qui fait tourner l’entreprise sans apparaître sur aucun chantier : le véhicule, l’outillage, les assurances, le local, le téléphone, la comptabilité.',
        ],
        liste: [
          'Le salaire brut annuel de l’employé.',
          'Les charges sociales à la charge de l’employeur, en pourcentage du salaire.',
          'La part des frais généraux de l’entreprise qui revient à cet employé.',
        ],
      },
      {
        h2: 'Diviser par les bonnes heures',
        p: [
          'L’erreur la plus fréquente est de diviser par les heures de présence. Un employé à plein temps est payé pour environ 2 000 heures par an, mais il n’en facture pas autant : vacances, jours fériés, maladie, trajets, chargement du véhicule, rangement du dépôt, formation.',
          'Ce sont les heures réellement facturables qu’il faut prendre — souvent autour de 1 400 à 1 600. Diviser par 2 000 au lieu de 1 500, c’est sous-estimer son coût horaire d’un quart.',
        ],
      },
      {
        h2: 'Ajouter la marge — sur le prix de vente',
        p: [
          'Le coût de revient obtenu, il reste à y ajouter la marge. Attention au calcul : 15 % de marge signifient 15 centimes gardés sur chaque franc encaissé. Le prix de vente est donc le coût divisé par 0.85, pas multiplié par 1.15.',
          'Avec un coût de 56 francs de l’heure, le premier calcul donne 65.88 francs, le second 64.40. La différence paraît faible ; sur 1 500 heures, elle représente plus de 2 200 francs par employé et par an.',
        ],
      },
      {
        h2: 'Faites le calcul',
        p: [
          'Notre calculateur gratuit fait ce compte pour vous, du salaire au taux horaire de vente, hors taxe et TVA comprise.',
        ],
      },
    ],
  },
  {
    slug: 'marge-ou-majoration',
    titre: 'Marge ou majoration : la confusion qui coûte cher',
    metaTitre: 'Marge ou majoration : la différence expliquée aux artisans — Newrigen',
    description: 'Acheter 100 et revendre 130, c’est 30 % de majoration mais seulement 23 % de marge. Pourquoi la confusion fait perdre de l’argent sur chaque devis.',
    date: '2026-10-09',
    lecture: 3,
    outil: 'marge',
    intro: 'Deux pourcentages se ressemblent, se calculent sur les mêmes chiffres, et ne disent pas la même chose. Les confondre, c’est vendre moins cher que prévu sans s’en apercevoir.',
    sections: [
      {
        h2: 'Deux façons de compter le même gain',
        p: [
          'Vous achetez un appareil 100 francs et le revendez 130. Le gain est de 30 francs. Rapporté au prix d’achat, c’est une majoration de 30 %. Rapporté au prix de vente, c’est une marge de 23 % : 30 divisé par 130.',
          'La majoration dit de combien on augmente un prix d’achat. La marge dit quelle part du prix de vente reste dans l’entreprise. C’est la seconde qui paie les frais généraux et le bénéfice.',
        ],
      },
      {
        h2: 'Où la confusion fait perdre de l’argent',
        p: [
          'Une entreprise décide qu’il lui faut 25 % de marge pour couvrir ses frais. Si elle « ajoute 25 % » à ses prix d’achat, elle n’obtient que 20 % de marge. Pour garder réellement 25 %, il faut majorer de 33 % : le prix d’achat divisé par 0.75.',
        ],
        liste: [
          '20 % de marge = 25 % de majoration',
          '25 % de marge = 33 % de majoration',
          '30 % de marge = 43 % de majoration',
          '40 % de marge = 67 % de majoration',
        ],
      },
      {
        h2: 'Le vérifier sur chaque devis',
        p: [
          'Le plus sûr est de voir la marge du devis au moment où on le fait, ligne par ligne. Newrigen calcule la marge pendant le chiffrage à partir de vos coûts d’achat, et la compare au seuil que vous vous êtes fixé.',
        ],
      },
    ],
  },
  {
    slug: 'tva-suisse-taux',
    titre: 'TVA en Suisse : les taux et les mentions obligatoires',
    metaTitre: 'TVA en Suisse : 8.1 %, 2.6 %, 3.8 % et mentions sur facture — Newrigen',
    description: 'Les trois taux de TVA en vigueur depuis 2024, le seuil d’assujettissement de 100 000 francs, et ce qu’une facture doit contenir pour que votre client puisse déduire la TVA.',
    date: '2026-10-09',
    lecture: 4,
    outil: 'tva',
    intro: 'Depuis le 1er janvier 2024, la TVA suisse compte trois taux : 8.1 %, 2.6 % et 3.8 %. Pour une entreprise du bâtiment, l’essentiel tient en peu de règles — encore faut-il les appliquer sur chaque facture.',
    sections: [
      {
        h2: 'Les trois taux',
        liste: [
          'Taux normal : 8.1 %. C’est celui des travaux de construction et de la plupart des prestations d’un artisan.',
          'Taux réduit : 2.6 %. Il s’applique notamment aux denrées alimentaires, aux livres et aux médicaments.',
          'Taux spécial pour l’hébergement : 3.8 %.',
        ],
        p: [
          'Ces taux sont en vigueur depuis le 1er janvier 2024. Ils ont remplacé les taux de 7.7 %, 2.5 % et 3.7 %.',
        ],
      },
      {
        h2: 'À partir de quel chiffre d’affaires',
        p: [
          'Une entreprise est assujettie à la TVA dès qu’elle réalise au moins 100 000 francs de chiffre d’affaires par an provenant de prestations imposables. En dessous, elle en est libérée — mais peut choisir de s’assujettir, par exemple pour récupérer la TVA payée sur ses achats.',
        ],
      },
      {
        h2: 'Ce que la facture doit mentionner',
        p: [
          'Pour que votre client puisse déduire la TVA, la facture doit contenir un certain nombre d’indications (art. 26 LTVA) :',
        ],
        liste: [
          'votre nom, votre adresse et votre numéro TVA ;',
          'le nom et l’adresse de votre client ;',
          'la date ou la période de la prestation ;',
          'la nature et l’étendue de la prestation ;',
          'le montant de la contre-prestation ;',
          'le taux de TVA applicable et le montant de la TVA.',
        ],
      },
      {
        h2: 'Hors taxe ou TTC sur le devis',
        p: [
          'La loi n’impose pas l’un ou l’autre sur un devis ; c’est une question de clarté pour votre client. Un particulier compare des prix TTC, une entreprise ou une régie raisonne hors taxe. Dans Newrigen, chaque devis peut montrer ses prix TTC, hors taxe, ou les deux totaux côte à côte.',
        ],
      },
    ],
  },
]

export const articleParSlug = (slug) => ARTICLES.find(a => a.slug === slug) || null
