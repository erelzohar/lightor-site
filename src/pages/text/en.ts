import type { PagesText } from '../types';

const en: PagesText = {
  help: {
    seo: {
      title: 'Help and contact | Lightor',
      description: 'A question before you start, or something that is not working? Write to us, and we usually answer within one business day. Short answers are here too.',
    },
    h1: 'How can we help?',
    lead: 'A question before you start, or something that is not working. Write to us, and we usually answer within one business day.',
    mail: { label: 'Write to us', hint: 'Already have a site? Add your account email and the name of the site.' },
    start: { title: 'No site yet?', text: 'Build it and see it first, and only then sign up.', link: 'Build my site' },
    report: { title: 'Something not working?', text: 'In the dashboard menu, choose "Report a problem". You can attach a screenshot, and we answer by email.', link: 'Open the dashboard' },
    faq: {
      title: 'Common questions',
      items: [
        {
          q: 'How do I open an account?',
          a: [
            'Tell Lighty what you need, see the site, and sign up with Google, Facebook or an email. No phone number and no credit card.',
            'If you sign up with an email, we send it a 6-digit code to type in. The app and the dashboard use the same account.',
          ],
        },
        {
          q: 'I forgot my password',
          a: [
            'On the sign-in screen, choose "Forgot password?" and enter your account email. We send it a link to set a new password. If it does not arrive, check the spam folder too.',
            'Signed up with Google or Facebook? Sign in with the same button, with no password.',
          ],
          links: ['dashboard'],
        },
        {
          q: 'How do I change a text, a picture or the design?',
          a: ['In the dashboard, under "Site design": click any text, picture or section and change it, yourself or with Lighty. Then choose "Save & publish".'],
          links: ['guideEditor'],
        },
        {
          q: 'How do I connect my own domain?',
          a: [
            'You buy the domain from a domain registrar. Then, in the dashboard, open "Settings", go to the "Site" tab and type it under "Connect a domain". You will see there what to add at the registrar. Connecting usually takes a few minutes, and sometimes a few hours.',
            'It is included in every paid plan, and in the 60 free days of Lightor+.',
          ],
          links: ['guideDomain'],
        },
        {
          q: 'Notifications do not reach my phone',
          a: ['In your phone\'s settings, under "Notifications", choose Lightor and check that they are allowed. In the app, the Account page lets you choose which events notify you.'],
          links: ['guideAlerts'],
        },
        {
          q: 'How much does it cost?',
          a: ['You can start free, with no credit card. Every new account can also get 60 days of Lightor+ free, and they start on the day you confirm a phone number.'],
          links: ['pricing'],
        },
        {
          q: 'How do I cancel a subscription?',
          a: [
            'Bought on the website: in the dashboard, open "Account Settings" and, under "Subscription", choose "Cancel subscription". The plan stays active until the end of the period you paid for.',
            'Bought in the app: cancel it where the App Store or Google Play lists your subscriptions.',
          ],
          links: ['refund'],
        },
        {
          q: 'How do I delete my account?',
          a: [
            'In the dashboard or the app: "Account", then "Delete account". It is deleted at once, and this cannot be undone.',
            'Bought a subscription in the iPhone app? Cancel it in the App Store first, because deleting the account does not stop it.',
          ],
          links: ['deletion'],
        },
        {
          q: 'I booked with a business. How do I change or cancel it?',
          a: [
            'The confirmation message you got has a link to your booking: you can cancel it, move it to another time or change the service. Each business sets how long before the appointment this is still possible.',
            'No link, or too late? Contact the business directly: it runs its own calendar.',
          ],
        },
      ],
      ask: 'Did not find an answer? Write to us:',
      home: 'More answers on the home page',
    },
    links: {
      dashboard: 'Go to the sign-in screen',
      pricing: 'See all the prices',
      refund: 'Cancellation and refund policy',
      deletion: 'What is deleted and what stays',
      guideEditor: 'The photo guide: editing the site',
      guideDomain: 'The photo guide: connecting a domain',
      guideAlerts: 'The photo guide: your alerts',
    },
  },
  about: {
    seo: {
      title: 'About us | Lightor',
      description: 'Lightor is an Israeli website builder, with bookings, inquiries and an online store in one place. Why it was built, what to expect from us and how to reach us.',
    },
    h1: 'Meet Lightor',
    lead: 'Lightor is an Israeli website builder, with bookings, inquiries and an online store in one place. Tell Lighty, its AI assistant, what you need, and he builds the site.',
    story: {
      title: 'Why Lightor was built',
      text: [
        'Lightor was built for anyone who needs a website, a booking system or an online store, but has no time to build them alone: picking a template, writing the texts, arranging the pictures and connecting it all.',
        'Instead of all that, there is a short conversation. Lighty writes the texts, chooses the design and the pictures, and in about a minute you see a finished site. Then you change whatever you like, yourself or with him.',
        'And the site is only the beginning. Every day, from the same dashboard on the computer or in the app, you run your calendar, answer inquiries and update products and prices.',
      ],
    },
    facts: {
      title: 'In short',
      languages: ['Languages', 'English, Hebrew, Arabic, French, Spanish and Russian'],
      contact: 'Contact',
      answer: ['We answer', 'Usually within one business day'],
      apps: 'Phone app',
    },
    promises: {
      title: 'What you can expect from us',
      items: [
        { title: 'See it before you sign up', text: 'Your site is built in front of you. You sign up only if you like it, and with no credit card.' },
        { title: 'Your content stays yours', text: 'The texts, pictures and business details you upload remain your property.' },
        { title: 'A person answers you', text: 'A question or a problem? Write us an email, and a person answers it, not a bot.' },
        { title: 'Stop whenever you like', text: 'You cancel a subscription yourself, and you can delete the account yourself too, from the dashboard or the app.' },
      ],
    },
    sites: { title: 'Sites built here', all: 'See all the sites' },
  },
  missing: {
    h1: 'Page not found',
    lead: 'The link may have changed, or it may have a typo.',
    home: 'Home page',
  },
};

export default en;
