import type { PricingText } from '../types';

const text: PricingText = {
  seo: {
    title: 'Tarifs Lightor : gratuit, Lightor+ et Lightor Pro',
    description:
      'Combien coûte Lightor : un forfait gratuit pour toujours, Lightor+ à {us.plusMonth} par mois et Lightor Pro à {us.proMonth} par mois, avec 60 jours offerts. Ce que comprend chaque forfait.',
  },
  h1: ['Commencez gratuitement,', 'changez de forfait au besoin'],
  lead: '60 jours de Lightor+ offerts. Sans carte bancaire.',
  billing: { label: 'Paiement mensuel ou annuel', month: 'Mensuel', year: 'Annuel, 12 mois au prix de 10' },
  per: { month: 'par mois', year: 'par an' },
  cad: 'en dollars canadiens',
  plans: {
    free: {
      name: 'Gratuit',
      note: 'pour toujours',
      points: [
        'Un site complet, prêt en une minute',
        'Jusqu’à 15 rendez-vous et 15 demandes par mois',
        '5 produits, chacun avec sa page',
        'Une confirmation pour chaque rendez-vous',
        'Votre adresse sur lightor.app',
      ],
      button: 'Créer mon site',
    },
    plus: {
      name: 'Lightor+',
      tag: '60 jours offerts',
      note: 'Pour un site qui travaille tous les jours',
      points: [
        'Jusqu’à 200 rendez-vous et 200 demandes',
        'Votre propre nom de domaine',
        'Un rappel le matin du rendez-vous',
        'Lighty répond aux visiteurs du site',
        '15 produits, prestations illimitées',
        'Sans le badge Lightor',
      ],
      button: 'Commencer les 60 jours',
    },
    pro: {
      name: 'Lightor Pro',
      short: 'Pro',
      note: 'Pour un agenda plein et une grande boutique',
      points: ['500 rendez-vous, demandes illimitées', '100 produits', 'Un blog, avec des brouillons de Lighty', 'Un second rappel une heure avant', '40 images IA par mois'],
      button: 'Choisir Pro',
    },
  },
  signup: 'Tous les forfaits commencent par la même inscription gratuite. On passe à Pro ensuite, dans les paramètres du compte.',
  account: 'Déjà un site ? Ouvrir les paramètres du compte',
  addons: [
    {
      id: 'payments',
      title: 'Paiement sur le site',
      text: 'Un acompte ou le prix complet à la réservation, et le paiement des produits. L’argent vous est versé directement.',
      price: '{il.payMonth} par mois',
      scope: 'Avec tous les forfaits, même le gratuit',
      setup: 'plus {il.paySetup} de mise en place, une seule fois',
      where: 'Pour l’instant, pour les entreprises en Israël, en shekels',
    },
  ],
  table: {
    title: 'Ce que comprend chaque forfait',
    feature: 'Fonction',
    yes: 'Compris',
    no: 'Non compris',
    groups: [
      {
        name: 'Rendez-vous et demandes',
        rows: [
          { label: 'Rendez-vous par mois', cells: { free: '15', plus: '200', pro: '500' } },
          { label: 'Demandes depuis le site, par mois', cells: { free: '15', plus: '200', pro: 'Illimitées' } },
          { label: 'Prestations au menu', cells: { free: '3', plus: 'Illimitées', pro: 'Illimitées' } },
          { label: 'Confirmation au client', cells: { free: true, plus: true, pro: true } },
          { label: 'Rappel le matin du rendez-vous', cells: { free: false, plus: true, pro: true } },
          { label: 'Rappel une heure avant', cells: { free: false, plus: false, pro: true } },
          { label: 'Vos alertes dans l’application et par e-mail', cells: { free: true, plus: true, pro: true } },
          { label: 'Vos alertes sur WhatsApp', cells: { free: 'Résumé du matin', plus: true, pro: true } },
          { label: 'Historique visible', cells: { free: '2 mois', plus: '1 an', pro: '2 ans' } },
          { label: 'Analyses et export des clients', cells: { free: false, plus: true, pro: true } },
        ],
      },
      {
        name: 'Le site',
        rows: [
          { label: 'Un site créé par IA', cells: { free: true, plus: true, pro: true } },
          { label: 'Produits, chacun avec sa page', cells: { free: '5', plus: '15', pro: '100' } },
          { label: 'Votre propre nom de domaine', cells: { free: false, plus: true, pro: true } },
          { label: 'Un blog sur le site', cells: { free: false, plus: false, pro: true } },
          { label: 'Badge « Built with Lightor »', cells: { free: 'Affiché', plus: 'Aucun', pro: 'Aucun' } },
        ],
      },
      {
        name: 'Lighty et assistance',
        rows: [
          { label: 'Sites refaits par IA, par mois', cells: { free: '3', plus: '20', pro: '20' } },
          { label: 'Images IA par mois', cells: { free: '5', plus: '10', pro: '40' } },
          { label: 'Modifier et discuter avec Lighty', cells: { free: 'De base', plus: '2 fois plus', pro: '5 fois plus' } },
          { label: 'Modèle d’IA', cells: { free: 'De base', plus: 'Plus avancé', pro: 'Plus avancé' } },
          { label: 'Lighty répond aux visiteurs du site', cells: { free: false, plus: true, pro: true } },
          { label: 'Brouillons de blog par mois', cells: { free: false, plus: false, pro: '10' } },
          { label: 'Assistance prioritaire', cells: { free: false, plus: true, pro: true } },
        ],
      },
    ],
  },
  faq: {
    title: 'Questions sur les tarifs',
    items: [
      {
        q: 'Est-ce vraiment gratuit ?',
        a: [
          'Oui. Le forfait gratuit ne coûte rien, sans limite de durée et sans carte bancaire. Il comprend un site complet, jusqu’à 15 rendez-vous et 15 demandes par mois, 3 prestations et 5 produits.',
          'Avec ce forfait, le site affiche le badge « Built with Lightor », les clients reçoivent une confirmation mais pas de rappels, et l’adresse est sur lightor.app.',
        ],
      },
      {
        q: 'Combien coûtent Lightor+ et Lightor Pro ?',
        a: [
          'Lightor+ coûte {us.plusMonth} par mois ou {us.plusYear} par an, et Lightor Pro {us.proMonth} par mois ou {us.proYear} par an, en dollars américains. Dans les deux cas, une année coûte le prix de 10 mois.',
          'Deux pays ont leurs propres prix. Au Canada : {ca.plusMonth} et {ca.proMonth} dollars canadiens par mois ({ca.plusYear} et {ca.proYear} par an). En Israël : {il.plusMonth} et {il.proMonth} par mois ({il.plusYear} et {il.proYear} par an). Le prix final, taxes éventuelles comprises, s’affiche sur la page de paiement avant la confirmation.',
        ],
      },
      {
        q: 'Comment fonctionnent les 60 jours offerts de Lightor+ ?',
        a: [
          'L’inscription ne demande ni téléphone ni carte bancaire, et le compte s’ouvre sur le forfait gratuit. Les 60 jours commencent le jour où vous confirmez un numéro de téléphone avec un code à 6 chiffres. Ils comprennent tout Lightor+, jusqu’à 200 rendez-vous par période de 30 jours.',
          'Vous pouvez vous abonner à tout moment. Avec Lightor+, le premier prélèvement n’a lieu qu’à la fin des 60 jours, et nous vous le rappelons une semaine avant. Passer à Lightor Pro pendant ces jours se paie tout de suite, ouvre tout Pro tout de suite et met fin aux jours offerts qui restent. Un abonnement pris après les 60 jours est prélevé immédiatement.',
          'Sans abonnement, le compte passe au forfait gratuit à la fin des 60 jours, et votre site reste en ligne. Il y a une seule période offerte par téléphone, e-mail ou compte Google, Apple ou Facebook. Pendant ces jours, vos alertes arrivent dans l’application et par e-mail, pas sur WhatsApp.',
        ],
      },
      {
        q: 'Que se passe-t-il quand on atteint une limite ?',
        a: [
          'Votre site reste en ligne avec tous les forfaits. Seule change la façon de vous joindre, jusqu’au mois suivant.',
          'Avec le forfait gratuit, après 15 rendez-vous ou 15 demandes, le site affiche à la place des boutons d’appel et WhatsApp. Avec Lightor+, la réservation ferme à 200 rendez-vous et, après 200 demandes, le formulaire laisse la place aux boutons d’appel et WhatsApp. Avec Lightor Pro, la réservation ferme à 500, sauf si vous activez les réservations supplémentaires payantes.',
          'Chaque rendez-vous compte, même annulé ensuite ou pris par vous-même, et chaque participant à un cours aussi. Le total s’affiche dans les paramètres du compte, à côté de l’abonnement. Les produits au-delà du nombre prévu sont conservés et masqués, et reviennent avec un forfait qui les comprend. L’historique plus ancien est masqué lui aussi, et revient avec un forfait supérieur. Après 2 ans, il est supprimé, et vos clients restent.',
        ],
      },
      {
        q: 'Combien coûtent les rendez-vous au-delà de 500 avec Lightor Pro ?',
        a: [
          '{us.cents} cents américains chacun, {ca.cents} cents canadiens au Canada et {il.extra} en Israël, et seulement si vous activez « Facturation automatique des réservations supplémentaires » dans les paramètres du compte. L’option est désactivée par défaut : rien de plus n’est alors prélevé, et le site cesse de prendre des rendez-vous à 500, jusqu’au mois suivant.',
          'Ils sont prélevés à la fin de chaque mois d’abonnement. Un montant inférieur à {us.floor} ({ca.floor} dollars canadiens au Canada, {il.floor} en Israël) est reporté au mois suivant. Lightor+ n’a pas de rendez-vous supplémentaires payants : au-delà de 200, on passe à Pro.',
        ],
      },
      {
        q: 'Peut-on changer de forfait ?',
        a: [
          'Oui, dans les paramètres du compte, et le changement est immédiat. En passant à Lightor Pro, vous payez tout de suite la différence au prorata jusqu’à la fin de la période. En passant à Lightor+, ce qui reste de la période est déduit du prochain prélèvement. Dans une période qui compte déjà 200 rendez-vous ou plus, le passage à Lightor+ n’est possible qu’à la période suivante.',
        ],
      },
      {
        q: 'Comment payer, et que se passe-t-il si un paiement échoue ?',
        a: [
          'Les paiements sont traités par Paddle.com, vendeur officiel (Merchant of Record) de toutes nos commandes. L’abonnement se renouvelle automatiquement chaque mois ou chaque année.',
          'Si un paiement échoue, le site reste en ligne, mais il ne prend plus de rendez-vous ni de demandes et n’envoie plus de rappels jusqu’à la mise à jour du paiement.',
        ],
      },
      {
        q: 'Comment résilier, et peut-on être remboursé ?',
        a: [
          'Résiliez à tout moment depuis le tableau de bord (Paramètres du compte, puis Abonnement) ou depuis le portail client de Paddle. Le forfait reste actif jusqu’à la fin de la période payée, sans autre prélèvement.',
          'Le premier prélèvement d’un compte est remboursé en totalité sur demande envoyée dans les 14 jours, une fois par compte.',
        ],
        links: ['refund'],
      },
      {
        q: 'Mon site peut-il encaisser des paiements ?',
        a: [
          'Oui, pour l’instant pour les entreprises en Israël, en shekels. Les clients paient un acompte ou le prix complet à la réservation, et paient les produits. L’argent est versé directement à l’entreprise.',
          'C’est une option à ajouter à tout forfait, même gratuit : {il.payMonth} par mois, plus {il.paySetup} de mise en place, une seule fois.',
        ],
      },
      {
        q: 'Puis-je connecter mon propre nom de domaine ?',
        a: [
          'Oui, avec Lightor+, avec Lightor Pro et pendant les jours offerts. Vous achetez et renouvelez le domaine auprès d’un bureau d’enregistrement, pas chez Lightor, et sa connexion au site est comprise dans le prix.',
          'En passant au forfait gratuit, la connexion est suspendue et le site reprend son adresse sur lightor.app. Au retour à un forfait payant, le domaine fonctionne de nouveau. Après 30 jours de suspension, il faut le reconnecter.',
        ],
      },
      {
        q: 'Quelles alertes vais-je recevoir ?',
        a: [
          'Avec tous les forfaits, des alertes dans l’application et par e-mail, et vous choisissez où arrive chaque type. Sur WhatsApp, le forfait gratuit comprend seulement le résumé du matin. Avec Lightor+ et Lightor Pro, vous y recevez aussi les demandes du site, ainsi que l’annulation ou la modification d’un rendez-vous qui commence dans les 24 heures.',
          'Un nouveau rendez-vous arrive dans l’application ou par e-mail. En Israël, si le message WhatsApp ne passe pas, un SMS est envoyé.',
        ],
      },
      {
        q: 'Que fait Lighty dans chaque forfait ?',
        a: [
          'Avec tous les forfaits, Lighty, l’assistant IA de Lightor, crée le site, le modifie et répond à vos questions, dans un même budget d’utilisation mensuel. Ce budget est 2 fois plus grand avec Lightor+ et 5 fois plus grand avec Lightor Pro.',
          'Avec les deux forfaits payants, il répond aussi aux visiteurs de votre site : il s’appuie sur ce qui y est écrit et montre les créneaux libres, mais il ne réserve pas à leur place. Avec Lightor Pro, il écrit jusqu’à 10 brouillons de blog par mois. Il ne publie jamais un article lui-même : vous lisez, corrigez et publiez. Si vous quittez Lightor Pro, les articles sont conservés et masqués, et reviennent quand vous y revenez.',
        ],
      },
      {
        q: 'Y a-t-il une application mobile ?',
        a: [
          'Oui, pour Android et pour iPhone, à télécharger gratuitement : votre tableau de bord sur votre téléphone, avec des alertes. Vos clients n’en ont pas besoin. Ils réservent et vous écrivent sur le site lui-même.',
          'On peut aussi s’abonner dans l’application. Dans les boutiques d’applications, les forfaits coûtent plus cher qu’ici, les rendez-vous supplémentaires se vendent par lots de 100, et l’abonnement se modifie ou se résilie dans la boutique elle-même.',
        ],
        links: ['play', 'appStore'],
      },
    ],
  },
  end: { title: 'Votre site peut être en ligne aujourd’hui', text: 'Sans carte bancaire et sans engagement.', button: 'Créer mon site - gratuit' },
  operator: 'Lightor est exploité par EZ Webs.',
};

export default text;
