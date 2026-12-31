import type { PagesText } from '../types';

const fr: PagesText = {
  help: {
    seo: {
      title: 'Aide et contact | Lightor',
      description: 'Une question avant de commencer, ou quelque chose qui ne marche pas\u00a0? Écrivez-nous, nous répondons en général sous un jour ouvré. Des réponses courtes sont ici aussi.',
    },
    h1: 'Comment vous aider\u00a0?',
    lead: 'Une question avant de commencer, ou quelque chose qui ne marche pas. Écrivez-nous, et nous répondons en général sous un jour ouvré.',
    mail: { label: 'Écrivez-nous', hint: 'Vous avez déjà un site\u00a0? Indiquez l’e-mail de votre compte et le nom du site.' },
    start: { title: 'Pas encore de site\u00a0?', text: 'Créez-le et voyez-le d’abord. L’inscription ne vient qu’après.', link: 'Créer mon site' },
    report: {
      title: 'Quelque chose ne marche pas\u00a0?',
      text: 'Dans le menu du tableau de bord, choisissez «\u00a0Signaler un problème\u00a0». Vous pouvez joindre une capture d’écran, et nous répondons par e-mail.',
      link: 'Ouvrir le tableau de bord',
    },
    faq: {
      title: 'Questions fréquentes',
      items: [
        {
          q: 'Comment ouvrir un compte\u00a0?',
          a: [
            'Dites à Lighty ce qu’il vous faut, voyez le site, puis inscrivez-vous avec Google, Facebook ou un e-mail. Sans numéro de téléphone et sans carte bancaire.',
            'Si vous vous inscrivez avec un e-mail, nous y envoyons un code à 6 chiffres à saisir. L’application et le tableau de bord utilisent le même compte.',
          ],
        },
        {
          q: 'J’ai oublié mon mot de passe',
          a: [
            'Sur l’écran de connexion, choisissez «\u00a0Mot de passe oublié\u00a0?\u00a0» et saisissez l’e-mail de votre compte. Nous y envoyons un lien pour choisir un nouveau mot de passe. S’il n’arrive pas, regardez aussi dans le dossier des spams.',
            'Vous passez par Google ou Facebook\u00a0? Connectez-vous avec le même bouton, sans mot de passe.',
          ],
          links: ['dashboard'],
        },
        {
          q: 'Comment changer un texte, une image ou le design\u00a0?',
          a: ['Dans le tableau de bord, sous «\u00a0Design du site\u00a0», cliquez sur un texte, une image ou une section pour les modifier, vous-même ou avec Lighty. Choisissez ensuite «\u00a0Enregistrer et publier\u00a0».'],
          links: ['guideEditor'],
        },
        {
          q: 'Comment connecter mon propre nom de domaine\u00a0?',
          a: [
            'Vous achetez le nom de domaine auprès d’un bureau d’enregistrement. Ensuite, dans le tableau de bord, ouvrez «\u00a0Paramètres\u00a0», allez à l’onglet «\u00a0Site\u00a0» et saisissez-le sous «\u00a0Connecter un domaine\u00a0». Vous y verrez ce qu’il faut ajouter auprès du bureau d’enregistrement. La connexion prend en général quelques minutes, et parfois quelques heures.',
            'Elle est comprise dans tous les forfaits payants, et dans les 60 jours offerts de Lightor+.',
          ],
          links: ['guideDomain'],
        },
        {
          q: 'Les notifications n’arrivent pas sur mon téléphone',
          a: ['Dans les réglages de votre téléphone, sous «\u00a0Notifications\u00a0», choisissez Lightor et vérifiez qu’elles sont autorisées. Dans l’application, la page «\u00a0Compte\u00a0» permet de choisir les événements qui vous envoient une notification.'],
          links: ['guideAlerts'],
        },
        {
          q: 'Combien ça coûte\u00a0?',
          a: ['Vous pouvez commencer gratuitement, sans carte bancaire. Chaque nouveau compte peut aussi avoir 60 jours de Lightor+ offerts, à partir du jour où vous confirmez un numéro de téléphone.'],
          links: ['pricing'],
        },
        {
          q: 'Comment annuler un abonnement\u00a0?',
          a: [
            'Acheté sur le site\u00a0: dans le tableau de bord, ouvrez «\u00a0Paramètres du compte\u00a0» et, sous «\u00a0Abonnement\u00a0», choisissez «\u00a0Annuler l\'abonnement\u00a0». Le forfait reste actif jusqu’à la fin de la période payée.',
            'Acheté dans l’application\u00a0: annulez-le là où l’App Store ou Google Play affiche vos abonnements.',
          ],
          links: ['refund'],
        },
        {
          q: 'Comment supprimer mon compte\u00a0?',
          a: [
            'Dans le tableau de bord ou l’application\u00a0: «\u00a0Compte\u00a0», puis «\u00a0Supprimer le compte\u00a0». Il est supprimé tout de suite, et c’est irréversible.',
            'Vous avez acheté un abonnement dans l’application pour iPhone\u00a0? Annulez-le d’abord dans l’App Store, car supprimer le compte ne l’arrête pas.',
          ],
          links: ['deletion'],
        },
        {
          q: 'J’ai pris rendez-vous auprès d’une entreprise. Comment le modifier ou l’annuler\u00a0?',
          a: [
            'Le message de confirmation que vous avez reçu contient un lien vers votre rendez-vous\u00a0: vous pouvez l’annuler, le déplacer ou changer de prestation. Chaque entreprise décide jusqu’à quand, avant le rendez-vous, c’est encore possible.',
            'Pas de lien, ou trop tard\u00a0? Contactez directement l’entreprise\u00a0: c’est elle qui gère son agenda.',
          ],
        },
      ],
      ask: 'Vous n’avez pas trouvé la réponse\u00a0? Écrivez-nous\u00a0:',
      home: 'D’autres réponses sur la page d’accueil',
    },
    links: {
      dashboard: 'Aller à l’écran de connexion',
      pricing: 'Voir tous les tarifs',
      refund: 'Politique d’annulation et de remboursement',
      deletion: 'Ce qui est supprimé et ce qui reste',
      guideEditor: 'Le guide en images\u00a0: modifier le site',
      guideDomain: 'Le guide en images\u00a0: connecter un domaine',
      guideAlerts: 'Le guide en images\u00a0: vos alertes',
    },
  },
  about: {
    seo: {
      title: 'Qui sommes-nous | Lightor',
      description: 'Lightor, plateforme israélienne de création de sites avec rendez-vous, demandes et boutique en ligne\u00a0: pourquoi elle existe, à quoi vous attendre et comment nous écrire.',
    },
    h1: 'Voici Lightor',
    lead: 'Lightor est une plateforme israélienne de création de sites, avec rendez-vous, demandes et boutique en ligne au même endroit. Dites à Lighty, son assistant IA, ce qu’il vous faut, et il crée le site.',
    story: {
      title: 'Pourquoi nous avons créé Lightor',
      text: [
        'Lightor est conçu pour tous ceux qui ont besoin d’un site, d’un système de rendez-vous ou d’une boutique en ligne, mais n’ont pas le temps de les créer seuls\u00a0: choisir un modèle, écrire les textes, disposer les images et tout relier.',
        'À la place, il y a une courte conversation. Lighty écrit les textes, choisit le design et les images, et en une minute environ vous voyez un site terminé. Ensuite, vous changez ce que vous voulez, vous-même ou avec lui.',
        'Et le site n’est que le début. Chaque jour, depuis le même tableau de bord, sur l’ordinateur ou dans l’application, vous gérez votre agenda, répondez aux demandes et mettez à jour vos produits et vos prix.',
      ],
    },
    facts: {
      title: 'En bref',
      languages: ['Langues', 'Anglais, hébreu, arabe, français, espagnol et russe'],
      contact: 'Contact',
      answer: ['Nous répondons', 'En général sous un jour ouvré'],
      apps: 'Application mobile',
    },
    promises: {
      title: 'Ce que vous pouvez attendre de nous',
      items: [
        { title: 'Voyez avant de vous inscrire', text: 'Votre site se crée sous vos yeux. Vous ne vous inscrivez que s’il vous plaît, et sans carte bancaire.' },
        { title: 'Votre contenu reste à vous', text: 'Les textes, les images et les informations sur votre activité que vous ajoutez restent votre propriété.' },
        { title: 'Une personne vous répond', text: 'Une question ou un problème\u00a0? Écrivez-nous un e-mail\u00a0: c’est une personne qui répond, pas un robot.' },
        { title: 'Arrêtez quand vous voulez', text: 'Vous annulez l’abonnement vous-même, et vous pouvez aussi supprimer le compte vous-même, depuis le tableau de bord ou l’application.' },
      ],
    },
    sites: { title: 'Des sites créés ici', all: 'Voir tous les sites' },
  },
  agent: {
    seo: {
      title: 'Agent WhatsApp\u00a0: répond et fixe les rendez-vous | Lightor',
      description: 'Un agent IA qui répond à vos clients sur WhatsApp à toute heure, fixe leurs rendez-vous et vous transmet les demandes. {us.agentMonth} par mois.',
    },
    h1: 'Un agent WhatsApp qui répond à vos clients',
    lead: 'À toute heure, au nom de votre entreprise, depuis un nouveau numéro ou celui que vous avez déjà. Il répond aux questions, fixe des rendez-vous et vous transmet les demandes.',
    cost: { any: 'par mois, avec tous les forfaits.', max: 'Compris dans Lightor Max.' },
    month: 'par mois',
    cad: 'en dollars canadiens',
    start: 'Commencer avec un site gratuit',
    have: 'Déjà un site\u00a0? Ajouter l’agent',
    chat: {
      name: 'Studio Perle',
      about: 'L’agent numérique',
      ask: 'Bonjour, avez-vous de la place demain pour une pose de gel\u00a0?',
      offer: 'Pose de gel, demain. Choisissez une heure\u00a0:',
      times: ['10:00', '12:30', '17:00'],
      booked: 'C’est réservé\u00a0! Pose de gel, demain à 12:30. Merci pour votre réservation. Au plaisir de vous voir.',
    },
    acts: {
      title: 'Les clients écrivent et l’agent s’en occupe',
      items: [
        { ask: 'Combien coûte une pose de gel, et jusqu’à quelle heure êtes-vous ouverts\u00a0?', title: 'Répond aux questions', text: 'D’après les informations de votre entreprise\u00a0: prestations, prix, horaires et adresse.' },
        { ask: 'Avez-vous de la place demain midi\u00a0?', title: 'Fixe des rendez-vous', text: 'Il propose les créneaux libres en boutons. Le client confirme en un clic, et le rendez-vous est dans votre agenda.' },
        { ask: 'Je ne pourrai pas venir demain', title: 'Annule et déplace', text: 'Il annule une fois que le client a confirmé, ou envoie un lien pour choisir un autre moment.' },
        { ask: 'Est-ce que je peux parler à quelqu’un\u00a0?', title: 'Vous passe la main', text: 'Quand il faut une personne, la demande ou la conversation vous est transmise, avec une alerte dans l’application et par e-mail.' },
        { ask: 'Avez-vous un gâteau au chocolat\u00a0?', title: 'Connaît vos produits', text: 'Il renseigne sur ce que vous vendez. En Israël, sur un site qui encaisse des paiements, il prend aussi la commande et envoie un lien de paiement sécurisé.' },
        { ask: 'Hi! Are you open on Friday?', lang: 'en', title: 'Répond dans la langue du client', text: 'Français, anglais, espagnol, hébreu, arabe et russe.' },
      ],
    },
    owner: {
      title: 'Vous voyez chaque conversation',
      items: [
        { title: 'Tout est dans votre tableau de bord.', text: 'Ce que le client a écrit et ce que l’agent a répondu.' },
        { title: 'Vous intervenez quand vous voulez.', text: 'Vous avez répondu vous-même\u00a0? L’agent n’intervient plus dans cette conversation pendant 12 heures.' },
        { title: 'Vous savez qui attend.', text: 'Une conversation qui a besoin de vous est marquée «\u00a0Vous attend\u00a0».' },
      ],
    },
    how: {
      title: 'Comment commencer',
      lead: 'Trois étapes, une seule fois',
      steps: [
        { title: 'Ajoutez l’agent', text: 'Dans le tableau de bord, avec un paiement mensuel. Avec Lightor Max, il est déjà compris.' },
        { title: 'Choisissez un numéro', text: 'Un nouveau numéro de Lightor, ou celui que vous avez déjà dans WhatsApp Business. Vous le confirmez une seule fois, dans la fenêtre de Meta, avec un compte Facebook.' },
        { title: 'L’agent commence à répondre', text: 'Les boutons WhatsApp de votre site mènent à lui.' },
      ],
    },
    price: {
      title: 'Combien ça coûte',
      plans: 'Avec tous les forfaits, même le gratuit. Avec Lightor Max, l’agent est compris dans le prix.',
      points: [
        { title: 'Jusqu’à 1\u00a0000 messages par mois', text: 'depuis le numéro de l’agent' },
        { title: 'Résiliable à tout moment,', text: 'et il répond jusqu’à la fin du mois payé' },
        { title: 'Payant dès le premier jour,', text: 'même pendant les 60 jours offerts de Lightor+' },
        { title: 'Pour l’instant', text: 'pour les entreprises aux États-Unis, au Canada et en Israël' },
      ],
    },
    faq: {
      title: 'Questions sur l’agent',
      items: [
        {
          q: 'Puis-je utiliser le numéro que j’ai déjà\u00a0?',
          a: [
            'Oui, s’il est dans l’application WhatsApp Business. Vous continuez à utiliser l’application sur votre téléphone comme d’habitude, et l’agent répond aux clients sur le même numéro. Il ne répond qu’aux personnes qui ne sont pas enregistrées dans les contacts de votre téléphone, sauf si vous choisissez qu’il réponde à tout le monde, et quand vous répondez vous-même à quelqu’un, il se tait dans cette conversation pendant 12 heures.',
            'Vous le connectez une seule fois, depuis un navigateur, en scannant un code avec votre téléphone. Vous préférez garder votre numéro tel quel\u00a0? L’agent reçoit alors un nouveau numéro de Lightor, au même prix.',
          ],
        },
        {
          q: 'Qu’est-ce qui change dans mon application WhatsApp Business quand je connecte mon numéro\u00a0?',
          a: ['Les appareils connectés sont déconnectés une fois, et vous pouvez les connecter de nouveau. WhatsApp pour Windows ne fonctionne pas avec cette connexion. Dans les discussions individuelles, les messages éphémères, la vue unique et la localisation en direct sont désactivés, et les listes de diffusion passent en lecture seule. Lightor ne récupère pas l’historique de vos discussions. Il faut WhatsApp Business 2.24.17 ou une version plus récente, et ouvrir l’application au moins une fois tous les 14 jours.'],
        },
        {
          q: 'Que se passe-t-il quand un client envoie un message vocal ou une photo\u00a0?',
          a: ['L’agent ne lit que le texte, et il l’écrit au client. Vous voyez la conversation dans le tableau de bord, et vous pouvez répondre vous-même.'],
        },
        {
          q: 'Peut-il se tromper\u00a0?',
          a: ['Oui, comme tout agent IA. C’est pourquoi il répond d’après les informations de votre entreprise, ne fixe un rendez-vous qu’après la confirmation du client, et toutes les conversations restent ouvertes pour vous dans le tableau de bord.'],
        },
        {
          q: 'Que se passe-t-il après 1\u00a0000 messages\u00a0?',
          a: [
            'Vous recevez un e-mail quand la plupart des messages sont utilisés, et un autre quand ils le sont tous. L’agent se tait ensuite jusqu’au mois suivant. Les messages des clients continuent d’arriver dans le tableau de bord, et vous pouvez y répondre vous-même.',
            'Les messages envoyés depuis le numéro comptent, vos réponses aussi. Sur votre propre numéro, ce que vous envoyez depuis votre téléphone ne compte pas. Les messages des clients ne comptent pas.',
          ],
        },
        {
          q: 'Écrit-il aux clients de lui-même\u00a0?',
          a: ['Non. Il ne répond qu’à ceux qui lui ont écrit, et n’envoie ni publicité ni messages en masse.'],
        },
        {
          q: 'Que devient le numéro si je résilie\u00a0?',
          a: ['L’agent répond jusqu’à la fin du mois payé. Un numéro fourni par Lightor est gardé 60 jours, et si vous revenez pendant ce temps, vous retrouvez l’agent sur le même numéro. Ensuite, le numéro est libéré. Il ne peut pas être transféré chez un autre fournisseur.'],
        },
        {
          q: 'Combien de temps les conversations sont-elles gardées\u00a0?',
          a: ['30 jours, puis elles sont supprimées.'],
        },
      ],
      ask: 'Vous n’avez pas trouvé la réponse\u00a0? Écrivez-nous\u00a0: ',
    },
  },
  missing: {
    h1: 'Page introuvable',
    lead: 'Le lien a peut-être changé, ou il contient une faute de frappe.',
    home: 'Page d’accueil',
  },
};

export default fr;
