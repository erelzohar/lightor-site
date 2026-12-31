import type { PricingText } from '../types';

const text: PricingText = {
  seo: {
    title: 'Tarifs Lightor : gratuit, Lightor+, Pro et Max',
    description:
      'Combien coûte Lightor : un forfait gratuit pour toujours, Lightor+ à {us.plusMonth}, Pro à {us.proMonth} et Max à {us.maxMonth} par mois, avec 60 jours offerts. Ce que comprend chaque forfait.',
  },
  h1: ['Commencez gratuitement', 'Changez de forfait au besoin'],
  lead: '60 jours de Lightor+ offerts. Sans carte bancaire.',
  calm: [
    { title: 'Résiliable à tout moment', text: 'depuis le tableau de bord' },
    { title: 'Votre site reste en ligne', text: 'avec le forfait gratuit aussi' },
    { title: 'Satisfait ou remboursé', text: '14 jours, premier paiement' },
  ],
  billing: { label: 'Paiement mensuel ou annuel', month: 'Mensuel', year: 'Annuel, 12 mois au prix de 10' },
  per: { month: 'par mois', year: 'par an' },
  cad: 'en dollars canadiens',
  plans: {
    free: {
      name: 'Gratuit',
      per: 'pour toujours',
      sizes: [{ count: '15', what: 'rendez-vous par mois' }, { count: '5', what: 'produits' }],
      points: [
        'Un site complet, prêt en une minute',
        'Jusqu’à 15 demandes par mois',
        'Une page pour chaque produit',
        'Une confirmation pour chaque rendez-vous',
        'Votre adresse sur lightor.app',
      ],
      button: 'Créer mon site',
      next: 'Sans carte bancaire et sans limite de durée',
    },
    plus: {
      name: 'Lightor+',
      tag: '60 jours offerts',
      sizes: [{ count: '200', what: 'rendez-vous par mois' }, { count: '15', what: 'produits' }],
      more: 'Tout le forfait gratuit, et en plus :',
      points: [
        'Jusqu’à 200 demandes par mois',
        'Votre propre nom de domaine',
        'Un rappel le matin du rendez-vous',
        'Lighty répond aux visiteurs du site',
        'Prestations illimitées',
        'Sans le badge Lightor',
      ],
      button: 'Commencer les 60 jours',
      next: 'Les 60 jours commencent quand vous confirmez un numéro de téléphone, pas le jour de l’inscription',
    },
    pro: {
      name: 'Lightor Pro',
      short: 'Pro',
      sizes: [{ count: '500', what: 'rendez-vous par mois' }, { count: '100', what: 'produits' }],
      more: 'Tout Lightor+, et en plus :',
      points: ['Demandes illimitées', 'Un blog, avec des brouillons de Lighty', 'Un second rappel une heure avant', '40 images IA par mois'],
      button: 'Choisir Pro',
      next: 'Inscrivez-vous gratuitement, puis passez à Pro dans les paramètres du compte',
    },
    max: {
      name: 'Lightor Max',
      short: 'Max',
      sizes: [{ count: '800', what: 'rendez-vous par mois' }, { count: '1 000', what: 'produits' }],
      more: 'Tout Pro, et en plus :',
      points: [
        'Un agent WhatsApp qui répond à vos clients et fixe leurs rendez-vous',
        '30 brouillons de blog et 100 images IA par mois',
        '2 fois plus d’échanges de Lighty avec vos visiteurs',
        'Reprise de vos clients et rendez-vous depuis un autre système, avec l’abonnement annuel',
      ],
      button: 'Choisir Max',
      next: 'Inscrivez-vous gratuitement, puis passez à Max dans les paramètres du compte',
    },
  },
  account: 'Déjà un site ? Ouvrir les paramètres du compte',
  addons: {
    title: 'Des options pour tous les forfaits, même le gratuit',
    items: [
      {
        id: 'whatsapp',
        title: 'Agent WhatsApp',
        text: 'Il répond à vos clients sur WhatsApp à toute heure, depuis un nouveau numéro ou celui que vous avez déjà. Il fixe leurs rendez-vous et vous transmet les demandes.',
        note: 'Compris dans le prix de Lightor Max. Pour l’instant, pour les entreprises aux États-Unis, au Canada et en Israël.',
        link: 'Tout ce que l’agent sait faire',
        chat: {
          ask: 'Bonjour, avez-vous de la place demain pour une pose de gel ?',
          offer: 'Pose de gel, demain. Choisissez une heure :',
          times: ['10:00', '12:30', '17:00'],
          booked: 'C’est réservé ! Demain à 12:30. Au plaisir de vous voir.',
        },
      },
      {
        id: 'payments',
        title: 'Paiement sur le site',
        text: 'Un acompte ou le prix complet à la réservation, et le paiement des produits. L’argent vous est versé directement, et Lightor ne prend aucune commission sur les commandes.',
        price: '{il.payMonth} par mois',
        note: 'Plus {il.paySetup} de mise en place, une seule fois. Sans frais de mise en place avec Max à l’année. Pour l’instant, pour les entreprises en Israël, en shekels.',
      },
    ],
  },
  table: {
    title: 'Ce que comprend chaque forfait',
    feature: 'Fonction',
    yes: 'Compris',
    no: 'Non compris',
    groups: [
      {
        name: 'Rendez-vous et demandes',
        hint: 'Limites, rappels et alertes',
        rows: [
          { label: 'Rendez-vous par mois', cells: { free: '15', plus: '200', pro: '500', max: '800' } },
          { label: 'Demandes depuis le site, par mois', cells: { free: '15', plus: '200', pro: 'Illimitées', max: 'Illimitées' } },
          { label: 'Prestations au menu', cells: { free: '3', plus: 'Illimitées', pro: 'Illimitées', max: 'Illimitées' } },
          { label: 'Confirmation au client', cells: { free: true, plus: true, pro: true, max: true } },
          { label: 'Rappel le matin du rendez-vous', cells: { free: false, plus: true, pro: true, max: true } },
          { label: 'Rappel une heure avant', cells: { free: false, plus: false, pro: true, max: true } },
          { label: 'Vos alertes dans l’application et par e-mail', cells: { free: true, plus: true, pro: true, max: true } },
          { label: 'Vos alertes sur WhatsApp', cells: { free: 'Résumé du matin', plus: true, pro: true, max: true } },
          { label: 'Historique visible', why: 'Jusqu’où vous voyez les rendez-vous et les demandes passés', cells: { free: '2 mois', plus: '1 an', pro: '2 ans', max: '2 ans' } },
          { label: 'Analyses et export des clients', why: 'Qui vient le plus, qui rapporte le plus, et un fichier à télécharger', cells: { free: false, plus: true, pro: true, max: true } },
        ],
      },
      {
        name: 'Le site',
        hint: 'Produits, domaine et blog',
        rows: [
          { label: 'Un site créé par IA', cells: { free: true, plus: true, pro: true, max: true } },
          { label: 'Produits, chacun avec sa page', cells: { free: '5', plus: '15', pro: '100', max: '1 000' } },
          { label: 'Votre propre nom de domaine', cells: { free: false, plus: true, pro: true, max: true } },
          { label: 'Un blog sur le site', cells: { free: false, plus: false, pro: true, max: true } },
          { label: 'Badge « Built with Lightor »', cells: { free: 'Affiché', plus: 'Aucun', pro: 'Aucun', max: 'Aucun' } },
        ],
      },
      {
        name: 'Lighty et assistance',
        hint: 'Images IA, agent WhatsApp et aide',
        rows: [
          { label: 'Sites refaits par IA, par mois', why: 'Refaire tout le site depuis le début', cells: { free: '3', plus: '20', pro: '20', max: '20' } },
          { label: 'Images IA par mois', cells: { free: '5', plus: '10', pro: '40', max: '100' } },
          { label: 'Modifier et discuter avec Lighty', why: 'Tout ce que vous pouvez lui demander en un mois', cells: { free: 'De base', plus: '2 fois plus', pro: '5 fois plus', max: '10 fois plus' } },
          { label: 'Modèle d’IA', why: 'Ce qui fait fonctionner Lighty', cells: { free: 'De base', plus: 'Plus avancé', pro: 'Plus avancé', max: 'Plus avancé' } },
          { label: 'Lighty répond aux visiteurs du site', cells: { free: false, plus: true, pro: true, max: '2 fois plus d’échanges' } },
          { label: 'Un agent WhatsApp, sur un nouveau numéro ou le vôtre', cells: { free: 'En option', plus: 'En option', pro: 'En option', max: true } },
          { label: 'Brouillons de blog par mois', cells: { free: false, plus: false, pro: '10', max: '30' } },
          { label: 'Assistance prioritaire', cells: { free: false, plus: true, pro: true, max: 'En tête de file' } },
          { label: 'Reprise des clients et rendez-vous d’un autre système', cells: { free: false, plus: false, pro: false, max: 'Une fois, avec l’abonnement annuel' } },
        ],
      },
    ],
  },
  faq: {
    title: 'Questions sur les tarifs',
    items: [
      {
        q: 'Est-ce vraiment gratuit ?',
        a: [
          'Oui. Le forfait gratuit ne coûte rien, sans limite de durée et sans carte bancaire. Il comprend un site complet, jusqu’à 15 rendez-vous et 15 demandes par mois, 3 prestations et 5 produits.',
          'Avec ce forfait, le site affiche le badge « Built with Lightor », les clients reçoivent une confirmation mais pas de rappels, et l’adresse est sur lightor.app.',
        ],
      },
      {
        q: 'Comment fonctionnent les 60 jours offerts de Lightor+ ?',
        a: [
          'L’inscription ne demande ni téléphone ni carte bancaire, et le compte s’ouvre sur le forfait gratuit. Les 60 jours commencent le jour où vous confirmez un numéro de téléphone avec un code à 6 chiffres. Ils comprennent tout Lightor+, jusqu’à 200 rendez-vous par période de 30 jours.',
          'Vous pouvez vous abonner à tout moment. Avec Lightor+, le premier prélèvement n’a lieu qu’à la fin des 60 jours, et nous vous le rappelons une semaine avant. Passer à Lightor Pro ou à Lightor Max pendant ces jours se paie tout de suite, ouvre tout le forfait tout de suite et met fin aux jours offerts qui restent. Un abonnement pris après les 60 jours est prélevé immédiatement.',
          'Sans abonnement, le compte passe au forfait gratuit à la fin des 60 jours, et votre site reste en ligne. Il y a une seule période offerte par téléphone, e-mail ou compte Google, Apple ou Facebook. Pendant ces jours, vos alertes arrivent dans l’application et par e-mail, pas sur WhatsApp.',
        ],
      },
      {
        q: 'Que se passe-t-il quand on atteint une limite ?',
        a: [
          'Votre site reste en ligne avec tous les forfaits. Seule change la façon de vous joindre, jusqu’au mois suivant.',
          'Avec le forfait gratuit, après 15 rendez-vous ou 15 demandes, le site affiche à la place des boutons d’appel et WhatsApp. Avec Lightor+, la réservation ferme à 200 rendez-vous et, après 200 demandes, le formulaire laisse la place aux boutons d’appel et WhatsApp. Avec Lightor Pro elle ferme à 500 et avec Lightor Max à 800, sauf si vous activez les réservations supplémentaires payantes.',
          'Chaque rendez-vous compte, même annulé ensuite ou pris par vous-même, et chaque participant à un cours aussi. Le total s’affiche dans les paramètres du compte, à côté de l’abonnement. Les produits au-delà du nombre prévu sont conservés et masqués, et reviennent avec un forfait qui les comprend. L’historique plus ancien est masqué lui aussi, et revient avec un forfait supérieur. Après 2 ans, il est supprimé, et vos clients restent.',
        ],
      },
      {
        q: 'Peut-on changer de forfait ?',
        a: [
          'Oui, dans les paramètres du compte, et le changement est immédiat. En passant à un forfait supérieur, vous payez tout de suite la différence au prorata jusqu’à la fin de la période. En passant à un forfait inférieur, ce qui reste de la période est déduit du prochain prélèvement. Dans une période qui compte déjà 200 rendez-vous ou plus, le passage à Lightor+ n’est possible qu’à la période suivante. À partir de 500, il en va de même pour Lightor Pro.',
        ],
      },
      {
        q: 'Comment payer, et que se passe-t-il si un paiement échoue ?',
        a: [
          'Les paiements sont traités par Paddle.com, vendeur officiel (Merchant of Record) de toutes nos commandes. L’abonnement se renouvelle automatiquement chaque mois ou chaque année.',
          'Si un paiement échoue, le site reste en ligne, mais il ne prend plus de rendez-vous ni de demandes et n’envoie plus de rappels jusqu’à la mise à jour du paiement.',
        ],
      },
      {
        q: 'Comment résilier, et peut-on être remboursé ?',
        a: [
          'Résiliez à tout moment depuis le tableau de bord (Paramètres du compte, puis Abonnement) ou depuis le portail client de Paddle. Le forfait reste actif jusqu’à la fin de la période payée, sans autre prélèvement.',
          'Le premier prélèvement d’un compte est remboursé en totalité sur demande envoyée dans les 14 jours, une fois par compte.',
        ],
        links: ['refund'],
      },
      {
        q: 'Combien coûtent les forfaits payants ?',
        a: [
          'Lightor+ coûte {us.plusMonth} par mois ou {us.plusYear} par an, Lightor Pro {us.proMonth} par mois ou {us.proYear} par an, et Lightor Max {us.maxMonth} par mois ou {us.maxYear} par an, en dollars américains. Dans tous les cas, une année coûte le prix de 10 mois.',
          'Deux pays ont leurs propres prix. Au Canada : {ca.plusMonth}, {ca.proMonth} et {ca.maxMonth} dollars canadiens par mois ({ca.plusYear}, {ca.proYear} et {ca.maxYear} par an). En Israël : {il.plusMonth}, {il.proMonth} et {il.maxMonth} par mois ({il.plusYear}, {il.proYear} et {il.maxYear} par an). Le prix final, taxes éventuelles comprises, s’affiche sur la page de paiement avant la confirmation.',
        ],
      },
      {
        q: 'Combien coûtent les rendez-vous supplémentaires avec Pro et Max ?',
        a: [
          '{us.cents} cents américains chacun, {ca.cents} cents canadiens au Canada et {il.extra} en Israël, et seulement si vous activez « Facturation automatique des réservations supplémentaires » dans les paramètres du compte. L’option est désactivée par défaut : rien de plus n’est alors prélevé, et le site cesse de prendre des rendez-vous au nombre prévu par le forfait (500 avec Pro, 800 avec Max), jusqu’au mois suivant.',
          'Ils sont prélevés à la fin de chaque mois d’abonnement. Un montant inférieur à {us.floor} ({ca.floor} dollars canadiens au Canada, {il.floor} en Israël) est reporté au mois suivant. Lightor+ n’a pas de rendez-vous supplémentaires payants : au-delà de 200, on passe à Pro ou à Max.',
        ],
      },
      {
        q: 'Mon site peut-il encaisser des paiements ?',
        a: [
          'Oui, pour l’instant pour les entreprises en Israël, en shekels. Les clients paient un acompte ou le prix complet à la réservation, et paient les produits. L’argent est versé directement à l’entreprise.',
          'C’est une option à ajouter à tout forfait, même gratuit : {il.payMonth} par mois, plus {il.paySetup} de mise en place, une seule fois. Avec un abonnement annuel à Lightor Max, il n’y a pas de frais de mise en place.',
        ],
      },
      {
        q: 'Que fait l’agent WhatsApp, et combien coûte-t-il ?',
        a: [
          'Il répond à vos clients sur WhatsApp à toute heure, depuis un nouveau numéro ou celui que vous avez déjà, et d’après les informations de votre entreprise : il répond aux questions, fixe et annule des rendez-vous, envoie un lien pour les déplacer et vous transmet les demandes. En Israël, sur un site qui encaisse des paiements, il prend aussi les commandes et envoie un lien de paiement. Toutes les conversations sont dans votre tableau de bord, où vous pouvez intervenir et répondre vous-même.',
          'C’est une option mensuelle à ajouter à tout forfait, même gratuit : {us.agentMonth} aux États-Unis, {ca.agentMonth} dollars canadiens au Canada et {il.agentMonth} en Israël. Avec Lightor Max, elle est comprise dans le prix. Pour l’instant, elle est réservée aux entreprises de ces trois pays, avec Lightor Max aussi.',
          'Vous l’ajoutez dans le tableau de bord, depuis un navigateur ou dans l’application Android, et vous confirmez le numéro une seule fois depuis un navigateur, dans la fenêtre de Meta (un compte Facebook est nécessaire). Elle est facturée dès le premier jour, même pendant les 60 jours offerts. L’option comprend jusqu’à 1 000 messages par mois envoyés depuis le numéro ; au-delà, l’agent répond de nouveau le mois suivant. Vous pouvez annuler à tout moment, et il continue jusqu’à la fin du mois payé.',
        ],
      },
      {
        q: 'Puis-je connecter mon propre nom de domaine ?',
        a: [
          'Oui, avec tous les forfaits payants et pendant les jours offerts. Vous achetez et renouvelez le domaine auprès d’un bureau d’enregistrement, pas chez Lightor, et sa connexion au site est comprise dans le prix.',
          'En passant au forfait gratuit, la connexion est suspendue et le site reprend son adresse sur lightor.app. Au retour à un forfait payant, le domaine fonctionne de nouveau. Après 30 jours de suspension, il faut le reconnecter.',
        ],
      },
      {
        q: 'Quelles alertes vais-je recevoir ?',
        a: [
          'Avec tous les forfaits, des alertes dans l’application et par e-mail, et vous choisissez où arrive chaque type. Sur WhatsApp, le forfait gratuit comprend seulement le résumé du matin. Avec les forfaits payants, vous y recevez aussi les demandes du site, ainsi que l’annulation ou la modification d’un rendez-vous qui commence dans les 24 heures.',
          'Un nouveau rendez-vous arrive dans l’application ou par e-mail. En Israël, si le message WhatsApp ne passe pas, un SMS est envoyé.',
        ],
      },
      {
        q: 'Que fait Lighty dans chaque forfait ?',
        a: [
          'Avec tous les forfaits, Lighty, l’assistant IA de Lightor, crée le site, le modifie et répond à vos questions, dans un même budget d’utilisation mensuel. Ce budget est 2 fois plus grand avec Lightor+, 5 fois plus grand avec Lightor Pro et 10 fois plus grand avec Lightor Max.',
          'Avec tous les forfaits payants, il répond aussi aux visiteurs de votre site : il s’appuie sur ce qui y est écrit et montre les créneaux libres, mais il ne réserve pas à leur place. Lightor Max laisse place à 2 fois plus de ces échanges. Avec Lightor Pro, il écrit jusqu’à 10 brouillons de blog par mois, et avec Lightor Max jusqu’à 30. Il ne publie jamais un article lui-même : vous lisez, corrigez et publiez. Si vous passez à un forfait sans blog, les articles sont conservés et masqués, et reviennent quand vous y revenez.',
        ],
      },
      {
        q: 'Y a-t-il une application mobile ?',
        a: [
          'Oui, pour Android et pour iPhone, à télécharger gratuitement : votre tableau de bord sur votre téléphone, avec des alertes. Vos clients n’en ont pas besoin. Ils réservent et vous écrivent sur le site lui-même.',
          'On peut aussi s’abonner dans l’application. Dans les boutiques d’applications, les rendez-vous supplémentaires se vendent par lots de 100, et l’abonnement se modifie ou se résilie dans la boutique elle-même.',
        ],
        links: ['play', 'appStore'],
      },
    ],
    more: '8 autres questions',
    ask: 'Vous n’avez pas trouvé la réponse ? Écrivez-nous : ',
    answer: 'Nous répondons en général sous un jour ouvré.',
  },
  end: { title: 'Votre site peut être en ligne aujourd’hui', text: 'Sans carte bancaire et sans engagement.', button: 'Créer mon site - gratuit' },
  operator: 'Lightor est exploité par EZ Webs.',
};

export default text;
