import { FREE_60 } from './shared';
import type { ProductWords } from '../types';

/** A landing page, /en/landing-page-builder/. Its facts: blog/FACTS.md, "Building the site". */
const landingPageBuilder: ProductWords = {
  top: {
    h1: 'Free landing ‹page builder›',
    sub: 'With AI, in about a minute',
    lead: 'One page with one goal: a booking, a ‹sign-up› or a quote request. Describe your offer to Lighty, and he writes and designs the page.',
    sites: 'Sites built with Lightor',
    first: ['landing-bar', 'landing-top'],
    second: 'leads-phone',
    alert: { title: 'New inquiry', lines: ['Emma Carter left a message ‹on your site›'] },
  },
  parts: [
    {
      kind: 'steps',
      title: 'What makes a landing page work',
      lead: 'One example, part by part. A headline like this one beats "Welcome".',
      steps: [
        { tint: 'peach', title: 'One headline', text: 'What you offer and for whom, in one sentence', shot: 'landing-title' },
        { tint: 'mint', title: 'The proof', text: 'Photos of real work, and a few reviews you were given', shot: 'landing-gallery' },
        { tint: 'lavender', title: 'The facts', text: 'The date, the price, the place and how many can come', shot: 'landing-facts' },
        { tint: 'blue', title: 'The answers', text: 'To what people ask before they decide', shot: 'landing-questions' },
        { tint: 'sand', title: 'One button', text: 'You choose its words: "Book a time", "Get a quote". The same ones wherever it stands', shot: 'landing-button' },
        { tint: 'lilac', title: 'A short form', text: 'Only what you need to answer well. Every extra field costs you people', shot: 'landing-form' },
      ],
    },
    {
      kind: 'cards',
      title: 'What your page can do',
      cards: [
        [
          {
            tint: 'peach',
            title: 'Collect inquiries',
            text: 'Name, phone and up to 8 questions of your own, such as the address, the size of the job or how often.',
            shot: 'form-filled',
          },
          {
            tint: 'mint',
            title: 'Take bookings',
            text: 'Visitors pick a service, a day and a free time, and confirm with a code sent to their phone. The confirmation comes on WhatsApp.',
            shot: 'book-day',
            go: { text: 'Online booking system', to: '/en/booking-system/' },
          },
          {
            tint: 'blue',
            title: 'Fill a class or a workshop',
            text: 'A number of places, at fixed weekly times or on a single date. Booking stops when a session is full.',
            shot: 'class-list',
          },
        ],
        {
          tint: 'lavender',
          look: 'side',
          title: 'Every inquiry waits in one place',
          text: 'You get an alert for each one, in the dashboard and by email.',
          shot: 'leads-phone',
          points: [
            '**A status for each:** new, contacted or closed.',
            '**A type for each question:** short text, an address with suggestions, a long note, a choice of 2 to 10 options, or a tick box. On paid plans, a document or a picture too.',
            '**The answers beside the message,** with buttons to call and to write on WhatsApp.',
          ],
        },
        {
          tint: 'sand',
          title: 'Show products',
          text: 'A page for each product, with pictures, a price and details.',
          shot: 'shop-grid',
          go: { text: 'Online store', to: '/en/free-online-store/' },
        },
      ],
    },
    {
      kind: 'compare',
      title: 'Landing page or website?',
      names: ['Landing page', 'Website'],
      rows: [
        ['The goal', 'One action', 'To present the whole business'],
        ['The button', 'One, all along the page', 'A few, depending on the page'],
        ['What is on it', 'Usually a single page', 'Services, a gallery, hours and more'],
        ['When', 'A workshop, a first session, a quote, an event or a launch', 'When you want people to know you'],
      ],
      note: { text: '**Both are built the same way,** and a landing page can grow into a full site later.', go: { text: 'AI website builder', to: '/en/ai-website-builder/' } },
    },
    {
      kind: 'plans',
      title: "What's in each plan",
      rows: [
        { name: 'Inquiries a month', plans: ['15', '200', 'No limit', 'No limit'], big: true },
        { name: 'Bookings a month', plans: ['15', '200', '500', '800'] },
        { name: 'Products', plans: ['5', '15', '100', '1,000'] },
        { name: 'AI pictures a month', plans: ['5', '10', '40', '100'] },
        { name: 'Your own domain', plans: [false, true, true, true] },
        { name: 'No "Built with Lightor" badge', plans: [false, true, true, true] },
        { name: 'Reminders to customers', plans: [false, 'That morning', 'And an hour before', 'And an hour before'] },
      ],
      notes: [FREE_60],
      drawer: {
        title: 'What should I know before I start?',
        points: [
          'Most visitors open the page on a phone, often from an ad or a message. Read it on yours before you share the link.',
          'The person who sends your form gets no message from Lightor. Only you get the alert, so reply quickly.',
          'A form has no number of places. A class does.',
          'There is no countdown timer and no ticket sales.',
          'At a monthly limit, the form or the calendar gives way to call and WhatsApp buttons until the next month.',
          'Payments on the page are for businesses in Israel for now: a deposit or the full price at booking, and products.',
        ],
      },
    },
    {
      kind: 'start',
      who: {
        title: 'When you need one',
        sites: ['confetti-comet', 'coral-lacquer', 'tin-lantern-barber'],
        points: [
          '**A service offer.** Cleaning, repairs, photography or tutoring, with a quote form.',
          '**A first session.** One offer, and a calendar to book it in.',
          '**A workshop or a course.** What people will learn, when, and a ‹sign-up›.',
          '**An event.** The date, the place, directions and an RSVP form.',
          '**A launch.** A form for people who want to hear more.',
        ],
      },
      how: {
        title: 'How to start',
        lead: 'Nothing to install and no template to fill in',
        steps: [
          { title: 'Describe your offer', text: 'Who it is for, and the one thing they should do.' },
          { title: 'The page is ready in about a minute', text: 'Want another look? Press "Redesign".' },
          { title: 'Sign up free and publish', text: 'Then click any text, picture or section to change it.' },
        ],
      },
    },
  ],
  faq: {
    title: 'Questions about landing pages',
    items: [
      { q: 'What is a landing page?', a: 'A page visitors land on from an ad, a post, a profile link or a message, where everything leads to one action.' },
      { q: 'Is there a free landing page builder?', a: "Yes. Lightor's free plan lets you build a landing page with AI and keep it live for as long as you like, at an address such as yourname.lightor.app, with up to 15 inquiries and 15 bookings a month. On every paid plan you can connect your own domain." },
      { q: 'Can AI build a landing page for me?', a: 'Yes. You describe the offer, the people it is for and the action you want. Lighty writes the headline and the texts, picks a design and adds a form or online booking. Once you sign up, you can change anything.' },
      { q: 'What is the difference between a landing page and a website?', a: 'A landing page has one goal and one main button, and usually lives on a single page. A website presents the whole business: services, a gallery, hours and more.' },
      { q: 'How much does a landing page cost?', a: 'With Lightor you can build one and keep it live for free. In the US, the paid plans start at {us.plusMonth} a month or {us.plusYear} a year, with more inquiries, your own domain and no badge.' },
    ],
  },
  more: [
    { tint: 'lavender', title: 'AI website builder', text: 'A full site in about a minute', to: '/en/ai-website-builder/' },
    { tint: 'mint', title: 'Online booking', text: 'A calendar customers book in', to: '/en/booking-system/' },
    { tint: 'peach', title: 'Online store', text: 'A page for every product', to: '/en/free-online-store/' },
    { tint: 'blue', title: 'WhatsApp agent', text: 'Answers your customers', to: 'agent' },
  ],
  reads: [
    { text: 'Landing page examples: 4 real pages', post: 'landing-page-examples' },
    { text: 'Landing page design that works on a phone', post: 'landing-page-design' },
    { text: 'How to build a website in 7 steps', post: 'how-to-build-a-website-for-your-business' },
  ],
};

export default landingPageBuilder;
