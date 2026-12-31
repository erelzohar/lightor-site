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
  agent: {
    seo: {
      title: 'WhatsApp agent for business: answers and books | Lightor',
      description: 'An AI agent that answers your customers on WhatsApp at any hour, books their appointments and passes inquiries on to you. {us.agentMonth} a month in the US.',
    },
    h1: 'A WhatsApp agent that answers your customers',
    lead: "At any hour, in your business's name, on a new number or the one you already have. It answers questions, books appointments and passes inquiries on to you.",
    cost: { any: 'a month, on any plan.', max: 'Included in Lightor Max.' },
    month: 'a month',
    cad: 'in Canadian dollars',
    start: 'Start with a free site',
    have: 'Already have a site? Add the agent',
    chat: {
      name: 'Coral Lacquer',
      about: 'The digital agent',
      ask: 'Hi, do you have room for a gel manicure tomorrow?',
      offer: 'Gel manicure, tomorrow. Choose a time:',
      times: ['10:00 AM', '12:30 PM', '5:00 PM'],
      booked: 'Booked! Gel manicure, tomorrow at 12:30 PM. Thank you for booking. We look forward to seeing you.',
    },
    acts: {
      title: 'Customers write and the agent handles it',
      items: [
        { ask: 'How much is a gel manicure, and how late are you open?', title: 'Answers questions', text: 'From the details of your business: services, prices, opening hours and address.' },
        { ask: 'Do you have room tomorrow at noon?', title: 'Books appointments', text: 'It offers free times as buttons. The customer confirms with a tap, and the booking is in your calendar.' },
        { ask: "I can't make it tomorrow", title: 'Cancels and reschedules', text: 'It cancels once the customer confirms, or sends a link to pick another time.' },
        { ask: 'Can I talk to someone?', title: 'Passes it on to you', text: 'When a person is needed, the inquiry or the conversation goes to you, with an alert in the app and by email.' },
        { ask: 'Do you have a chocolate cake?', title: 'Knows your products', text: 'It answers about what you sell. In Israel, on a site that takes payments, it also takes the order and sends a secure payment link.' },
        { ask: '¡Hola! ¿Abren el viernes?', lang: 'es', title: "Answers in the customer's language", text: 'English, Spanish, French, Hebrew, Arabic and Russian.' },
      ],
    },
    owner: {
      title: 'You see every conversation',
      items: [
        { title: 'Everything is in your dashboard.', text: 'What the customer wrote and what the agent answered.' },
        { title: 'Step in whenever you like.', text: 'Answered it yourself? The agent stays out of that conversation for 12 hours.' },
        { title: 'You know who is waiting.', text: 'A conversation that needs you is marked "Waiting for you".' },
      ],
    },
    how: {
      title: 'How to start',
      lead: 'Three steps, once',
      steps: [
        { title: 'Add the agent', text: 'In your dashboard, for a monthly payment. In Lightor Max it is already included.' },
        { title: 'Choose a number', text: "A new one from Lightor, or the one you already have in WhatsApp Business. You confirm it once in Meta's window, with a Facebook account." },
        { title: 'The agent starts answering', text: 'The WhatsApp buttons on your site lead to it.' },
      ],
    },
    price: {
      title: 'What it costs',
      plans: 'On any plan, the free one too. In Lightor Max the agent is included in the price.',
      points: [
        { title: 'Up to 1,000 messages a month', text: "from the agent's number" },
        { title: 'Cancel any time,', text: 'and it answers until the end of the paid month' },
        { title: 'Paid from the first day,', text: 'in the 60 free days of Lightor+ too' },
        { title: 'For now', text: 'for businesses in the United States, Canada and Israel' },
      ],
    },
    faq: {
      title: 'Questions about the agent',
      items: [
        {
          q: 'Can I use the number I already have?',
          a: [
            "Yes, if it is in the WhatsApp Business app. You keep using the app on your phone as usual, and the agent answers customers on the same number. It answers only people who are not saved in your phone's contacts, unless you choose that it answers everyone, and when you answer someone yourself it stays quiet in that conversation for 12 hours.",
            'You connect it once, from a browser, by scanning a code with your phone. Prefer to keep your number as it is? The agent gets a new number from Lightor instead, at the same price.',
          ],
        },
        {
          q: 'What changes in my WhatsApp Business app when I connect my number?',
          a: ['Linked devices are disconnected once, and you can link them again; WhatsApp for Windows does not work with this connection. In one-to-one chats, disappearing messages, view-once and live location are turned off, and broadcast lists become read-only. Lightor does not take your chat history. You need WhatsApp Business 2.24.17 or newer, and to open the app at least once every 14 days.'],
        },
        {
          q: 'What happens when a customer sends a voice message or a picture?',
          a: ['The agent reads text only, and says so to the customer. You see the conversation in your dashboard, and you can answer it yourself.'],
        },
        {
          q: 'Can it make mistakes?',
          a: ['Yes, like any AI agent. That is why it answers from the details of your business, books only after the customer confirms with a tap, and leaves every conversation open to you in the dashboard.'],
        },
        {
          q: 'What happens after 1,000 messages?',
          a: [
            "You get an email when most of them are used, and another when all of them are. The agent then stays quiet until the next month. Your customers' messages keep arriving in the dashboard, and you can answer them yourself.",
            'The messages sent from the number count, your own replies too. On your own number, what you send from your phone does not count. The messages your customers send do not.',
          ],
        },
        {
          q: 'Does it write to customers first?',
          a: ['No. It only answers people who wrote to it, and never sends ads or mass messages.'],
        },
        {
          q: 'What happens to the number if I cancel?',
          a: ['The agent answers until the end of the paid month. A number from Lightor is kept for 60 days, and if you come back in that time you get the agent on the same number. After that the number is released. It cannot be moved to another provider.'],
        },
        {
          q: 'How long are conversations kept?',
          a: ['30 days, and then they are deleted.'],
        },
      ],
      ask: 'Did not find an answer? Write to us: ',
    },
  },
  missing: {
    h1: 'Page not found',
    lead: 'The link may have changed, or it may have a typo.',
    home: 'Home page',
  },
};

export default en;
