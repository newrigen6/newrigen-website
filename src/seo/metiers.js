/**
 * Les pages métier du logiciel.
 *
 * Une page par métier du bâtiment, parce que c'est ainsi qu'on cherche : un
 * plombier tape « logiciel devis plombier », pas « logiciel de gestion ». Le
 * concurrent en a vingt-cinq ; nous n'en avions aucune.
 *
 * Chaque page a son propre texte. Douze copies d'un même paragraphe où seul le
 * nom du métier change, Google les reconnaît et les classe comme pages-portes —
 * elles ne sortent alors nulle part. D'où, pour chacun : son vocabulaire, les
 * postes qu'il chiffre vraiment, ce qui lui coûte du temps, et ses questions.
 *
 * Aucune fonction n'est promise ici qui n'existe pas dans l'application : tout
 * ce qui est cité est en ligne aujourd'hui.
 */

export const METIERS = [
  {
    slug: 'plombier',
    nom: 'Plombier',
    pluriel: 'plombiers et installateurs sanitaires',
    h1: 'Le logiciel de devis des plombiers et installateurs sanitaires',
    metaTitre: 'Logiciel de devis pour plombier et sanitaire — Newrigen',
    metaDescription: 'Devis sanitaires depuis votre catalogue, heures de dépannage saisies sur le chantier, QR-facture suisse. Le logiciel des plombiers de Suisse romande.',
    intro: 'Un dépannage le matin, une salle de bain l’après-midi, une colonne à remplacer la semaine prochaine. Le plombier facture des interventions de quelques heures et des chantiers de plusieurs semaines — et il lui faut les deux sans perdre une heure de régie en route.',
    postes: [
      ['Dépose et évacuation des appareils sanitaires existants', 'forfait'],
      ['Fourniture et pose d’un WC suspendu sur bâti-support', 'pce'],
      ['Conduites d’alimentation en multicouche, raccords compris', 'ml'],
      ['Remplacement du chauffe-eau électrique 300 litres', 'pce'],
      ['Mise en service et essai d’étanchéité', 'forfait'],
      ['Dépannage — déplacement et main-d’œuvre', 'h'],
    ],
    douleurs: [
      { titre: 'Les heures de régie s’évaporent', texte: 'Une fuite réparée en urgence, notée sur un bout de papier dans la camionnette. Trois semaines plus tard, plus personne ne sait combien de temps y a été passé.' },
      { titre: 'Le devis d’une salle de bain prend une soirée', texte: 'Trente postes, des prix fournisseurs qui changent, et chaque devis recommencé à partir du précédent dans un tableur.' },
      { titre: 'Les factures fournisseurs ne reviennent jamais au chantier', texte: 'Le matériel est acheté, payé, classé. Mais personne ne sait plus s’il a été refacturé au client.' },
    ],
    atouts: [
      { titre: 'Votre catalogue sanitaire', texte: 'Appareils, raccords, main-d’œuvre : vos prix une fois saisis, posés dans le devis en tapant les premières lettres.' },
      { titre: 'Les heures depuis le chantier', texte: 'Le monteur saisit ses heures sur son téléphone, sur le bon chantier. Le bon de régie se fait signer sur place.' },
      { titre: 'Les factures fournisseurs scannées', texte: 'Une photo de la facture du grossiste : elle est lue, et son montant rejoint le chantier auquel elle appartient.' },
      { titre: 'La marge pendant les travaux', texte: 'Matériel acheté, heures passées, montant devisé : vous voyez ce qu’il vous reste avant la fin du chantier.' },
    ],
    faq: [
      { q: 'Puis-je facturer un dépannage sans faire de devis ?', r: 'Oui. Une facture peut se créer sans devis : vous posez les postes directement sur la facture, depuis votre catalogue, et elle part en QR-facture.' },
      { q: 'Mes anciens devis sont en PDF. Faut-il tout ressaisir ?', r: 'Non. Les devis PDF existants sont relus et repris dans l’application : client, postes et montants.' },
    ],
  },
  {
    slug: 'chauffagiste',
    nom: 'Chauffagiste',
    pluriel: 'chauffagistes',
    h1: 'Le logiciel de devis des chauffagistes',
    metaTitre: 'Logiciel de devis pour chauffagiste — Newrigen',
    metaDescription: 'Pompes à chaleur, chaudières, radiateurs : chiffrez vos installations de chauffage depuis votre catalogue et suivez la marge de chaque chantier. Fait en Valais.',
    intro: 'Le remplacement d’une chaudière par une pompe à chaleur, c’est un devis lourd : appareil, hydraulique, électricité, mise en service, parfois des options que le client choisira plus tard. Le chiffrage doit être juste du premier coup, parce que la marge se joue sur peu de points.',
    postes: [
      ['Démontage et évacuation de l’ancienne chaudière', 'forfait'],
      ['Pompe à chaleur air-eau, fourniture et pose', 'pce'],
      ['Raccordement hydraulique et groupe de sécurité', 'forfait'],
      ['Vannes thermostatiques sur radiateurs existants', 'pce'],
      ['Désembouage du circuit de chauffage', 'forfait'],
      ['Mise en service et réglages', 'forfait'],
    ],
    douleurs: [
      { titre: 'Le client veut comparer plusieurs variantes', texte: 'Avec ou sans ballon, avec ou sans remplacement des radiateurs. Trois devis à tenir à jour pour une seule décision.' },
      { titre: 'Les acomptes se perdent', texte: 'Un acompte à la commande, un autre à la livraison de la machine, le solde à la mise en service. À la fin, il faut tout reprendre pour savoir ce qui reste dû.' },
      { titre: 'La marge se découvre à la fin', texte: 'L’appareil a augmenté entre le devis et la commande. On ne le voit qu’en bouclant le chantier.' },
    ],
    atouts: [
      { titre: 'Les options dans le même devis', texte: 'Une ligne peut être marquée « option » : chiffrée, montrée au client, mais exclue du total. Une seule offre, plusieurs variantes.' },
      { titre: 'Acompte et solde depuis le devis', texte: 'La facture d’acompte reprend le devis signé ; celle du solde déduit d’elle-même ce qui a déjà été facturé.' },
      { titre: 'La marge en direct', texte: 'Factures fournisseurs et heures s’imputent au chantier. L’écart au devis apparaît pendant les travaux.' },
    ],
    faq: [
      { q: 'Puis-je proposer des variantes sans faire plusieurs devis ?', r: 'Oui : chaque ligne peut être une option, chiffrée à part et non comptée dans le total. Le client voit les deux chemins sur la même offre.' },
      { q: 'Comment sont gérés les acomptes ?', r: 'Depuis le devis accepté, vous émettez une facture d’acompte en pourcentage, puis une facture de solde qui tient compte de tout ce qui a déjà été facturé.' },
    ],
  },
  {
    slug: 'electricien',
    nom: 'Électricien',
    pluriel: 'électriciens',
    h1: 'Le logiciel de devis des électriciens',
    metaTitre: 'Logiciel de devis pour électricien — Newrigen',
    metaDescription: 'Devis d’installations électriques depuis votre catalogue, heures de chantier saisies sur téléphone, QR-facture suisse. Pour les électriciens de Suisse romande.',
    intro: 'Un tableau à remplacer, une villa à équiper, une rénovation où l’on découvre l’installation en ouvrant les murs. L’électricien chiffre beaucoup de petites fournitures, et c’est sur elles que le devis glisse le plus facilement.',
    postes: [
      ['Remplacement du tableau électrique, disjoncteurs compris', 'pce'],
      ['Tirage de câbles sous tube', 'ml'],
      ['Prises et interrupteurs, fourniture et pose', 'pce'],
      ['Éclairage LED encastré', 'pce'],
      ['Mesures et contrôle de l’installation', 'forfait'],
      ['Travaux en régie', 'h'],
    ],
    douleurs: [
      { titre: 'Cent petites fournitures par devis', texte: 'Boîtes, bornes, gaines, prises : chaque devis demande de retrouver des dizaines de prix, et un oubli se paie sur la marge.' },
      { titre: 'Les surprises de chantier', texte: 'On ouvre une cloison, l’installation n’est pas celle prévue. Le travail en plus doit être noté et refacturé — sinon il est offert.' },
      { titre: 'Les équipes dispersées', texte: 'Deux monteurs sur trois chantiers dans la journée. Leurs heures doivent tomber au bon endroit.' },
    ],
    atouts: [
      { titre: 'Un catalogue qui se cherche en tapant', texte: 'Vos fournitures et vos prix, retrouvés en trois lettres et posés dans le devis avec leur unité.' },
      { titre: 'Les bons de régie signés', texte: 'Le travail imprévu est noté sur un bon de régie, signé par le client sur le chantier, puis repris dans la facture.' },
      { titre: 'Chaque monteur sur son chantier', texte: 'Vous affectez vos employés aux chantiers ; ils saisissent leurs heures depuis leur téléphone, au bon endroit.' },
    ],
    faq: [
      { q: 'Mes employés doivent-ils avoir un ordinateur ?', r: 'Non. Ils ouvrent l’application sur leur téléphone, retrouvent les chantiers qui leur sont affectés et y saisissent leurs heures.' },
      { q: 'Comment facturer un travail non prévu au devis ?', r: 'Par un bon de régie, signé par le client sur place. Il est ensuite repris dans la facture du chantier.' },
    ],
  },
  {
    slug: 'carreleur',
    nom: 'Carreleur',
    pluriel: 'carreleurs',
    h1: 'Le logiciel de devis des carreleurs',
    metaTitre: 'Logiciel de devis pour carreleur — Newrigen',
    metaDescription: 'Chiffrez au m² et au mètre linéaire depuis votre catalogue, envoyez un devis propre le jour même, facturez en QR-facture. Le logiciel des carreleurs suisses.',
    intro: 'Le carreleur chiffre des surfaces : des mètres carrés au sol et au mur, des mètres linéaires de plinthes et de joints, une préparation de support qui change tout. Le métré est fait sur place ; le devis devrait partir le soir même.',
    postes: [
      ['Dépose de l’ancien revêtement et évacuation', 'm²'],
      ['Étanchéité sous carrelage en zone humide', 'm²'],
      ['Pose de carrelage au sol, colle et joints compris', 'm²'],
      ['Pose de faïence murale', 'm²'],
      ['Plinthes assorties', 'ml'],
      ['Joints silicone', 'ml'],
    ],
    douleurs: [
      { titre: 'Le métré dort dans le carnet', texte: 'Les surfaces sont prises le matin. Le devis attend le week-end, et le client a reçu celui d’un autre entre-temps.' },
      { titre: 'Le carrelage choisi par le client', texte: 'Fourni par l’entreprise ou par le client, posé droit ou en diagonale : chaque cas change le prix du mètre carré.' },
      { titre: 'Les petits travaux en plus', texte: 'Un seuil à reprendre, une plinthe oubliée. Faits sur place, rarement facturés.' },
    ],
    atouts: [
      { titre: 'Le devis tapé sur la page', texte: 'Les postes s’ajoutent directement sur la feuille que le client recevra, avec leur unité — m², ml, pce.' },
      { titre: 'Des modèles de devis', texte: 'Une salle de bain type, enregistrée une fois : vous ne changez que les surfaces.' },
      { titre: 'Les options chiffrées à part', texte: 'Pose en diagonale, carrelage fourni : en option dans le même devis, sans fausser le total.' },
    ],
    faq: [
      { q: 'Puis-je réutiliser un devis comme modèle ?', r: 'Oui. Un devis peut être enregistré comme modèle et repris pour le prochain chantier ; vous n’ajustez que les quantités.' },
      { q: 'Le devis peut-il montrer les prix hors taxe ?', r: 'Oui : TTC, hors taxe, ou les deux totaux côte à côte, au choix pour chaque devis.' },
    ],
  },
  {
    slug: 'peintre',
    nom: 'Peintre',
    pluriel: 'peintres en bâtiment',
    h1: 'Le logiciel de devis des peintres en bâtiment',
    metaTitre: 'Logiciel de devis pour peintre en bâtiment — Newrigen',
    metaDescription: 'Devis de peinture au m², préparation des supports et façades chiffrées depuis votre catalogue. Heures d’équipe sur téléphone, QR-facture suisse.',
    intro: 'Intérieur, façade, rafraîchissement d’un appartement entre deux locataires : le peintre chiffre des surfaces, mais c’est la préparation qui fait le prix. Un devis qui l’oublie se paie en heures non facturées.',
    postes: [
      ['Protection des sols et des menuiseries', 'forfait'],
      ['Lessivage et rebouchage des supports', 'm²'],
      ['Impression sur plâtre neuf', 'm²'],
      ['Peinture dispersion, deux couches, murs et plafonds', 'm²'],
      ['Laquage des boiseries', 'ml'],
      ['Échafaudage de façade, montage et location', 'forfait'],
    ],
    douleurs: [
      { titre: 'La préparation sous-estimée', texte: 'Le mur est plus abîmé qu’il n’y paraissait. Les heures en plus ne figurent nulle part, et le chantier coûte plus qu’il ne rapporte.' },
      { titre: 'Les régies et les gérances', texte: 'Des dizaines de petits travaux par an pour les mêmes gérances, chacun avec son bon et sa facture.' },
      { titre: 'L’équipe sur plusieurs appartements', texte: 'Trois peintres, quatre adresses dans la semaine. À la fin du mois, les heures sont à reconstituer.' },
    ],
    atouts: [
      { titre: 'Votre catalogue au m²', texte: 'Vos prix de préparation, d’impression et de finition, posés dans le devis avec leur unité.' },
      { titre: 'Les heures au bon chantier', texte: 'Chaque peintre saisit ses heures sur son téléphone, sur le chantier où il travaille.' },
      { titre: 'La marge du chantier', texte: 'Peinture achetée et heures passées, rapportées au devis : vous savez où vous en êtes avant la dernière couche.' },
    ],
    faq: [
      { q: 'Je travaille beaucoup pour des gérances. Est-ce adapté ?', r: 'Oui : chaque client garde ses chantiers, ses devis et ses factures, et une facture peut se faire sans devis pour les petits travaux.' },
      { q: 'Comment suivre les heures de mes employés ?', r: 'Ils les saisissent sur leur téléphone, par chantier. Une feuille mensuelle par employé se fait ensuite signer, sans aucun montant dessus.' },
    ],
  },
  {
    slug: 'menuisier',
    nom: 'Menuisier',
    pluriel: 'menuisiers et ébénistes',
    h1: 'Le logiciel de devis des menuisiers',
    metaTitre: 'Logiciel de devis pour menuisier et ébéniste — Newrigen',
    metaDescription: 'Agencements, portes, cuisines sur mesure : chiffrez fourniture et pose depuis votre catalogue, suivez la marge de chaque commande. Pour les menuisiers romands.',
    intro: 'Une cuisine sur mesure, des portes intérieures, un agencement de commerce. Le menuisier chiffre de la fabrication et de la pose, souvent à partir d’un plan — et le client attend un prix ferme avant de signer.',
    postes: [
      ['Relevé de mesures sur place', 'forfait'],
      ['Fabrication d’un meuble sur mesure en chêne massif', 'pce'],
      ['Portes intérieures, fourniture et pose', 'pce'],
      ['Ferrements et quincaillerie', 'forfait'],
      ['Livraison et pose en atelier puis sur site', 'h'],
    ],
    douleurs: [
      { titre: 'Le devis d’atelier prend du temps', texte: 'Matière, heures d’atelier, heures de pose : chaque pièce sur mesure se recalcule à la main.' },
      { titre: 'Les acomptes sur commande', texte: 'Le bois est commandé avant la fabrication. Sans acompte bien suivi, l’entreprise avance tout.' },
      { titre: 'Les modifications en cours de route', texte: 'Le client change une poignée, une teinte, une dimension. Chaque changement doit rejoindre la facture.' },
    ],
    atouts: [
      { titre: 'Des modèles de devis', texte: 'Une porte type, un meuble type : enregistrés une fois, repris et ajustés pour chaque commande.' },
      { titre: 'Acompte à la commande', texte: 'Depuis le devis accepté, la facture d’acompte part en QR-facture ; le solde déduit ce qui a été payé.' },
      { titre: 'La marge par commande', texte: 'Les factures de bois et de quincaillerie rejoignent la commande. L’écart au devis se voit tout de suite.' },
    ],
    faq: [
      { q: 'Puis-je chiffrer séparément la fourniture et la pose ?', r: 'Oui : chaque poste a sa propre ligne, son unité et son prix, et des titres de section organisent le devis.' },
      { q: 'Les acomptes sont-ils pris en compte dans la facture finale ?', r: 'Oui. La facture de solde déduit automatiquement tout ce qui a déjà été facturé sur le devis.' },
    ],
  },
  {
    slug: 'charpentier',
    nom: 'Charpentier',
    pluriel: 'charpentiers',
    h1: 'Le logiciel de devis des charpentiers',
    metaTitre: 'Logiciel de devis pour charpentier — Newrigen',
    metaDescription: 'Charpente, isolation de toiture, construction bois : chiffrez au m³, au m² et au mètre linéaire, et suivez les heures d’équipe sur chaque chantier.',
    intro: 'Une charpente neuve, une toiture à isoler, une extension en ossature bois. Le charpentier chiffre du bois au mètre cube, des surfaces de toit, des heures de levage — et une équipe entière se déplace sur le chantier.',
    postes: [
      ['Bois de charpente, fourniture', 'm³'],
      ['Taille et levage de la charpente', 'h'],
      ['Isolation de toiture entre chevrons', 'm²'],
      ['Lattage et contre-lattage', 'm²'],
      ['Grue mobile, mise à disposition', 'forfait'],
    ],
    douleurs: [
      { titre: 'Les heures d’équipe sur le levage', texte: 'Quatre hommes sur le toit pendant trois jours. Si les heures ne sont pas notées le jour même, elles ne le seront jamais exactement.' },
      { titre: 'Le prix du bois qui bouge', texte: 'Entre le devis et la commande, le bois a changé de prix. La marge prévue n’existe plus, et on ne le voit qu’après coup.' },
      { titre: 'Les sous-traitants et la location', texte: 'Grue, nacelle, ferblantier : des coûts extérieurs à rattacher au bon chantier.' },
    ],
    atouts: [
      { titre: 'Les heures de toute l’équipe', texte: 'Chaque charpentier saisit ses heures sur le chantier où il est affecté, depuis son téléphone.' },
      { titre: 'Les factures fournisseurs au chantier', texte: 'La facture de la scierie, celle de la location de grue : scannées, lues, rattachées au chantier.' },
      { titre: 'La marge en direct', texte: 'Bois, heures et locations rapportés au devis pendant les travaux, pas six mois après.' },
    ],
    faq: [
      { q: 'Puis-je chiffrer en mètres cubes ?', r: 'Oui : chaque poste porte son unité — m³, m², ml, h, pce ou forfait — et vos prix de catalogue la reprennent.' },
      { q: 'Les frais de location peuvent-ils être suivis par chantier ?', r: 'Oui : une facture de location scannée est imputée au chantier concerné et entre dans le calcul de sa marge.' },
    ],
  },
  {
    slug: 'macon',
    nom: 'Maçon',
    pluriel: 'maçons et entreprises de maçonnerie',
    h1: 'Le logiciel de devis des maçons',
    metaTitre: 'Logiciel de devis pour maçon et entreprise de maçonnerie — Newrigen',
    metaDescription: 'Béton, coffrage, maçonnerie : chiffrez au m³, au m² et au kg, suivez les heures et la marge de chaque chantier. Le logiciel des maçons de Suisse romande.',
    intro: 'Terrassement, radier, murs, dalles : le maçon chiffre des volumes, des surfaces de coffrage et des kilos d’armature. Les chantiers durent, les équipes tournent, et la marge se perd dans les heures.',
    postes: [
      ['Terrassement en pleine masse et évacuation', 'm³'],
      ['Coffrage de radier', 'm²'],
      ['Armature, fourniture et pose', 'kg'],
      ['Béton coulé en place', 'm³'],
      ['Maçonnerie en briques de ciment', 'm²'],
    ],
    douleurs: [
      { titre: 'Des chantiers de plusieurs mois', texte: 'Sur la durée, plus personne ne sait combien d’heures ont été passées, ni si le chantier tient encore son budget.' },
      { titre: 'Les situations de travaux', texte: 'Le maître d’ouvrage paie par étapes. Chaque facture intermédiaire doit tenir compte des précédentes.' },
      { titre: 'Le béton et les livraisons', texte: 'Des bons de livraison par dizaines, à rapprocher des factures et du chantier.' },
    ],
    atouts: [
      { titre: 'Acomptes successifs depuis le devis', texte: 'Chaque facture d’acompte se fait depuis le devis signé ; le solde déduit ce qui a déjà été facturé.' },
      { titre: 'Les heures de chaque équipe', texte: 'Chaque employé saisit ses heures sur le chantier où il est affecté. Vous voyez le total en temps réel.' },
      { titre: 'Les fournisseurs rattachés au chantier', texte: 'Factures de béton, de fer, de location : scannées et imputées au bon chantier.' },
    ],
    faq: [
      { q: 'Puis-je facturer un chantier en plusieurs fois ?', r: 'Oui : plusieurs factures d’acompte, puis une facture de solde qui déduit automatiquement tout ce qui a été facturé.' },
      { q: 'Comment savoir si un chantier tient son budget ?', r: 'Les heures et les factures fournisseurs s’imputent au chantier ; l’application compare ce qui est dépensé à ce qui a été devisé.' },
    ],
  },
  {
    slug: 'ferblantier-couvreur',
    nom: 'Ferblantier-couvreur',
    pluriel: 'ferblantiers et couvreurs',
    h1: 'Le logiciel de devis des ferblantiers et couvreurs',
    metaTitre: 'Logiciel de devis pour ferblantier et couvreur — Newrigen',
    metaDescription: 'Couverture, chéneaux, ferblanterie : chiffrez au m² et au mètre linéaire, facturez en QR-facture et suivez la marge de chaque toiture.',
    intro: 'Une toiture à refaire, des chéneaux à remplacer, une ferblanterie en cuivre sur un chalet. Le ferblantier-couvreur chiffre des surfaces de toit et des mètres linéaires — et ses chantiers dépendent de la météo.',
    postes: [
      ['Dépose de l’ancienne couverture et évacuation', 'm²'],
      ['Couverture en tuiles, fourniture et pose', 'm²'],
      ['Chéneaux en zinc-titane', 'ml'],
      ['Descentes d’eaux pluviales', 'ml'],
      ['Bandes de rive et raccords de cheminée', 'ml'],
    ],
    douleurs: [
      { titre: 'Les chantiers qui se décalent', texte: 'La pluie repousse tout d’une semaine. Les équipes changent de chantier, et les heures avec elles.' },
      { titre: 'Les petites interventions', texte: 'Une tuile cassée, un chéneau bouché : des interventions courtes, souvent oubliées à la facturation.' },
      { titre: 'Le métal au prix du jour', texte: 'Cuivre et zinc changent de prix. Le devis d’il y a trois mois n’a plus la même marge.' },
    ],
    atouts: [
      { titre: 'Facture sans devis pour l’entretien', texte: 'Les petites interventions se facturent directement, postes posés sur la facture depuis votre catalogue.' },
      { titre: 'Les heures où elles ont été faites', texte: 'Chaque employé saisit ses heures sur le chantier du jour, même quand le planning a changé.' },
      { titre: 'La marge au fil du chantier', texte: 'Les factures de métal s’imputent au chantier ; l’écart au devis apparaît tout de suite.' },
    ],
    faq: [
      { q: 'Puis-je facturer une intervention sans faire de devis ?', r: 'Oui : la facture se crée directement, avec ses postes, et part en QR-facture par e-mail ou par courrier.' },
      { q: 'Les heures sont-elles liées au chantier ?', r: 'Oui : chaque saisie d’heures appartient à un chantier, ce qui alimente sa marge en temps réel.' },
    ],
  },
  {
    slug: 'platrier-peintre',
    nom: 'Plâtrier-peintre',
    pluriel: 'plâtriers-peintres',
    h1: 'Le logiciel de devis des plâtriers-peintres',
    metaTitre: 'Logiciel de devis pour plâtrier-peintre — Newrigen',
    metaDescription: 'Cloisons, plafonds, gypserie et peinture : chiffrez au m² depuis votre catalogue, suivez les heures d’équipe et la marge de chaque chantier.',
    intro: 'Cloisons en plaques de plâtre, plafonds suspendus, gypserie, puis peinture : le plâtrier-peintre enchaîne les corps de métier sur un même chantier, souvent en sous-traitance d’une entreprise générale.',
    postes: [
      ['Cloison en plaques de plâtre sur ossature métallique', 'm²'],
      ['Plafond suspendu', 'm²'],
      ['Lissage et enduit de finition', 'm²'],
      ['Bandes et joints', 'ml'],
      ['Peinture dispersion, deux couches', 'm²'],
    ],
    douleurs: [
      { titre: 'Les métrés de l’entreprise générale', texte: 'Des surfaces reçues sur plan, à chiffrer vite et juste, souvent en concurrence avec plusieurs entreprises.' },
      { titre: 'Les travaux supplémentaires', texte: 'Une ouverture déplacée, une cloison en plus. Si ce n’est pas noté et signé, c’est perdu.' },
      { titre: 'Les situations de paiement', texte: 'L’entreprise générale paie par situation. Il faut savoir à tout moment ce qui a été facturé et ce qui reste.' },
    ],
    atouts: [
      { titre: 'Des devis structurés', texte: 'Titres de section par étage ou par lot, sous-totaux, options : une offre lisible pour l’entreprise générale.' },
      { titre: 'Les bons de régie signés', texte: 'Le travail en plus est noté et signé sur le chantier, puis repris dans la facture.' },
      { titre: 'Acomptes et solde', texte: 'Chaque situation se facture depuis le devis ; le solde tient compte de tout ce qui a déjà été facturé.' },
    ],
    faq: [
      { q: 'Puis-je organiser mon devis par étage ou par lot ?', r: 'Oui : des titres de section et des sous-totaux structurent le devis, et la numérotation des postes suit les sections.' },
      { q: 'Comment faire signer un travail supplémentaire ?', r: 'Sur un bon de régie, signé par le client ou la direction des travaux directement sur le chantier.' },
    ],
  },
  {
    slug: 'paysagiste',
    nom: 'Paysagiste',
    pluriel: 'paysagistes',
    h1: 'Le logiciel de devis des paysagistes',
    metaTitre: 'Logiciel de devis pour paysagiste — Newrigen',
    metaDescription: 'Aménagements extérieurs, plantations, entretien : chiffrez vos jardins depuis votre catalogue et facturez l’entretien sans devis. Pour les paysagistes romands.',
    intro: 'Un jardin à créer au printemps, des contrats d’entretien toute l’année, des murets et des dallages entre les deux. Le paysagiste mélange de gros chantiers et beaucoup de petites factures récurrentes.',
    postes: [
      ['Préparation du terrain et apport de terre végétale', 'm³'],
      ['Engazonnement', 'm²'],
      ['Plantation d’arbustes', 'pce'],
      ['Dallage en pierre naturelle', 'm²'],
      ['Taille des haies', 'h'],
    ],
    douleurs: [
      { titre: 'L’entretien, facturé à la main', texte: 'Des dizaines de clients d’entretien, chacun avec sa facture de saison. Chaque mois, les mêmes factures à refaire.' },
      { titre: 'Le gros chantier du printemps', texte: 'Une création de jardin se chiffre comme un chantier : terre, végétaux, pierre, heures d’équipe.' },
      { titre: 'Les heures de l’équipe', texte: 'Des équipes qui passent d’un jardin à l’autre dans la même journée.' },
    ],
    atouts: [
      { titre: 'Facture sans devis', texte: 'L’entretien se facture directement, postes posés sur la facture depuis votre catalogue.' },
      { titre: 'Les créations comme des chantiers', texte: 'Devis, acompte, heures et factures fournisseurs rattachés au même chantier.' },
      { titre: 'Les heures jardin par jardin', texte: 'Chaque employé saisit ses heures sur le chantier du moment, depuis son téléphone.' },
    ],
    faq: [
      { q: 'Puis-je facturer l’entretien sans faire un devis à chaque fois ?', r: 'Oui : une facture se crée sans devis, avec ses postes, et part en QR-facture.' },
      { q: 'Mon catalogue de végétaux peut-il être importé ?', r: 'Votre catalogue se saisit une fois dans l’application, et peut être repris depuis bexio si vous l’y tenez déjà.' },
    ],
  },
  {
    slug: 'entreprise-renovation',
    nom: 'Entreprise de rénovation',
    pluriel: 'entreprises de rénovation',
    h1: 'Le logiciel des entreprises de rénovation',
    metaTitre: 'Logiciel de devis pour entreprise de rénovation — Newrigen',
    metaDescription: 'Plusieurs corps de métier sur un même chantier : devis structurés par lot, sous-traitants, acomptes et marge en direct. Fait en Valais pour la Suisse romande.',
    intro: 'Une rénovation complète, c’est la démolition, le sanitaire, l’électricité, le carrelage et la peinture dans le même devis — avec des sous-traitants à coordonner et un client qui attend un seul interlocuteur.',
    postes: [
      ['Démolition et évacuation', 'forfait'],
      ['Installations sanitaires — sous-traitance', 'forfait'],
      ['Installations électriques — sous-traitance', 'forfait'],
      ['Carrelage sol et murs', 'm²'],
      ['Peinture, finitions', 'm²'],
      ['Coordination et direction des travaux', 'h'],
    ],
    douleurs: [
      { titre: 'Un devis de cinq métiers', texte: 'Chaque lot a ses unités et ses prix. Le client veut une offre lisible, pas une liste de quatre-vingts lignes.' },
      { titre: 'Les factures des sous-traitants', texte: 'Elles arrivent de partout et doivent être rattachées au bon chantier pour que la marge veuille dire quelque chose.' },
      { titre: 'Les travaux supplémentaires', texte: 'En rénovation, on découvre toujours quelque chose. Ce qui n’est pas signé n’est pas payé.' },
    ],
    atouts: [
      { titre: 'Devis par lot', texte: 'Titres de section, sous-totaux et options : une offre qui se lit lot par lot.' },
      { titre: 'Factures des sous-traitants au chantier', texte: 'Scannées, lues, imputées au chantier. La marge tient compte de tout ce qui a été acheté.' },
      { titre: 'Bons de régie et acomptes', texte: 'Le travail en plus se fait signer sur place ; acomptes et solde se facturent depuis le devis.' },
    ],
    faq: [
      { q: 'Puis-je structurer un devis par corps de métier ?', r: 'Oui : chaque corps de métier devient une section, avec son sous-total, et le total reste unique.' },
      { q: 'Comment suivre la marge quand je sous-traite ?', r: 'Les factures des sous-traitants sont scannées et rattachées au chantier ; la marge les intègre aux côtés des heures et du matériel.' },
    ],
  },
]

export const metierParSlug = (slug) => METIERS.find(m => m.slug === slug) || null
