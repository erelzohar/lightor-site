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
  missing: {
    h1: 'Page introuvable',
    lead: 'Le lien a peut-être changé, ou il contient une faute de frappe.',
    home: 'Page d’accueil',
  },
};

export default fr;
