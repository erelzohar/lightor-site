import { FREE_60 } from './shared';
import type { ProductWords } from '../types';

/** Building a site with AI, /en/ai-website-builder/. Its facts: blog/FACTS.md, "Building the site". */
const aiWebsiteBuilder: ProductWords = {
  top: {
    h1: 'Free ‹AI website builder›',
    sub: 'Your site in about a minute',
    lead: 'Tell Lighty about your business or your idea in plain words. He writes it, designs it and shows you a finished site, at an address of your own.',
    sites: 'Sites built with Lightor',
    first: ['site-bar', 'site-top'],
    second: 'wizard-top',
    said: { title: 'Written to Lighty', text: 'I teach yoga in Denver. I want people to book a class online.' },
  },
  parts: [
    {
      kind: 'steps',
      title: 'How it works',
      steps: [
        { tint: 'lavender', title: 'Describe it', text: 'What you do, where, and what visitors should do. Or tap a starting point', shot: 'wizard-words' },
        { tint: 'mint', title: 'Lighty builds', text: 'He writes the texts for every section and designs the site', shot: ['wizard-building', 'wizard-wait'] },
        { tint: 'peach', title: 'The site is ready', text: 'In about a minute. Something off? Tell him what to change', shot: 'site-ready' },
        { tint: 'blue', title: 'Want another look?', text: 'The "Redesign" button shows the same site in another design', shot: 'wizard-redesign' },
        { tint: 'sand', title: 'Sign up free', text: 'With Google or Facebook, or with an email and a code. No phone needed', shot: 'wizard-signup' },
        { tint: 'lilac', title: 'Edit and publish', text: 'Click any text, picture or section, and change it by hand or with Lighty', shot: 'editor-sections' },
      ],
    },
    {
      kind: 'cards',
      title: 'What you can build',
      cards: [
        [
          {
            tint: 'mint',
            title: 'A site that takes bookings',
            text: 'Lighty creates your services too, each with a length. The prices and the class sizes are the ones you wrote.',
            shot: '/showcase/coral-lacquer.webp',
            go: { text: 'Online booking system', to: '/en/booking-system/' },
          },
          {
            tint: 'peach',
            title: 'A site that collects inquiries',
            text: 'For quotes, ‹sign-ups› or ‹call-backs›, with up to 8 questions of your own. Each one waits in one place, with a status.',
            shot: '/showcase/confetti-comet.webp',
          },
          {
            tint: 'sand',
            title: 'An online store',
            text: 'A page for each product, and up to 5 sample products to replace with yours.',
            shot: 'shop-grid',
            go: { text: 'Free online store', to: '/en/free-online-store/' },
          },
        ],
        {
          tint: 'lavender',
          look: 'wide',
          title: 'Almost anything else',
          text: 'A site for a business, a landing page, an event, a workshop, a course or a personal project.',
          shot: '/showcase/larkspur-yoga-loft.webp',
          beside: '/showcase/tin-lantern-barber.webp',
          points: [
            '**Everything can change.** Sections, order, colors, fonts and buttons, and the whole design in one press.',
            '**Six languages.** English, Hebrew, Arabic, French, Spanish and Russian.',
            '**An accessibility menu** on every site, which you can switch off.',
            '**Easy to reach you.** Call and WhatsApp buttons, opening hours, and directions with Google Maps and Waze.',
          ],
          go: { text: 'Sites built with Lightor', to: 'sites' },
        },
      ],
    },
    {
      kind: 'plans',
      title: 'What is free, and what the other plans add',
      rows: [
        { name: 'Bookings a month', plans: ['15', '200', '500', '800'] },
        { name: 'Inquiries a month', plans: ['15', '200', 'No limit', 'No limit'] },
        { name: 'Services', plans: ['3', 'No limit', 'No limit', 'No limit'] },
        { name: 'Products', plans: ['5', '15', '100', '1,000'] },
        { name: 'AI pictures a month', plans: ['5', '10', '40', '100'] },
        { name: 'Site rebuilds a month', plans: ['3', '20', '20', '20'] },
        { name: 'Your own domain', plans: [false, true, true, true] },
        { name: 'No "Built with Lightor" badge', plans: [false, true, true, true] },
        { name: 'Lighty answers visitors', plans: [false, true, true, true] },
        { name: 'A blog on the site', plans: [false, false, true, true] },
      ],
      notes: [FREE_60],
      drawer: {
        title: 'What else should I know about the plans?',
        points: [
          'The customer gets a confirmation for every booking, on every plan. In the US and Canada it comes on WhatsApp.',
          'A reminder on the morning of the booking comes with Lightor+, and another about an hour before with Pro and Max.',
          'On the free plan the 5 AI pictures are for the site build and for products.',
          'At a limit on the free plan, the site shows call and WhatsApp buttons until the next month.',
          'Payments on your site are for businesses in Israel for now: a deposit or the full price at booking, and products.',
        ],
      },
    },
    {
      kind: 'start',
      found: {
        title: 'So people can find it',
        text: 'Lightor prepares every site for search engines and AI answer engines from the first day, on the free plan too.',
        points: [
          '**Structured data** about the business, its services and its products.',
          '**A sitemap** for each site.',
          '**Change notices** to Bing and other engines that take them, not to Google.',
          '**Open to the crawlers** of AI search.',
          "**A link** from Lightor's page of sites built with it.",
        ],
      },
      how: {
        title: 'How to start',
        lead: 'The better the description, the better the first draft',
        lighty: 'cast',
        steps: [
          { title: 'Write a few sentences', text: 'Your main services, your area, and what a visitor should do next.' },
          { title: 'The site is ready in about a minute', text: 'With texts, a design and pictures.' },
          { title: 'Sign up free and publish', text: 'No code and nothing to install.' },
        ],
      },
    },
  ],
  faq: {
    title: 'Questions about building a site',
    items: [
      { q: 'Is there a completely free AI website builder?', a: "Yes. Lightor's free plan costs nothing for as long as you use it. Lighty builds the site, and it stays live at an address such as yourname.lightor.app, with up to 15 bookings and 15 inquiries a month and the \"Built with Lightor\" badge." },
      { q: 'Can AI build me a website for free?', a: 'Yes. You describe your business in a few sentences, and Lighty writes the texts, picks a design and shows you the finished site in about a minute. Signing up is free.' },
      { q: 'Are AI website builders any good?', a: 'They are a fast way to a complete first version, as long as you can edit the result and check the facts. The site also has to work for your customers: take bookings, collect inquiries or show products, not only look good.' },
      { q: 'What should I check before I publish?', a: 'The facts. An AI fills gaps with reasonable guesses, so read your hours, prices, address and services line by line. Real photos of your work usually tell customers more than AI pictures, and you can upload your own.' },
      { q: 'Can I use my own domain with an AI-built site?', a: 'Yes, on every paid plan and in the 60 free days. You buy the domain from any registrar and connect it with one record. On the free plan the site lives at its lightor.app address.' },
      { q: 'What should I check before I choose an AI website builder?', a: 'That you can edit everything yourself, what the free plan includes and what happens at its limits, on which plan you can connect a domain, that the site does the job your customers need, that search engines can read it, and that you can keep it out of search results while you work on it.' },
    ],
  },
  more: [
    { tint: 'mint', title: 'Online booking', text: 'A calendar customers book in', to: '/en/booking-system/' },
    { tint: 'peach', title: 'Online store', text: 'A page for every product', to: '/en/free-online-store/' },
    { tint: 'lavender', title: 'Landing page', text: 'One page, one goal', to: '/en/landing-page-builder/' },
    { tint: 'blue', title: 'WhatsApp agent', text: 'Answers your customers', to: 'agent' },
  ],
  reads: [
    { text: 'How to build a website in 7 steps', post: 'how-to-build-a-website-for-your-business' },
    { text: 'What a free website builder really includes', post: 'free-website-builder-for-small-business' },
    { text: 'Choosing an AI website builder: 9 checks', post: 'how-to-choose-an-ai-website-builder' },
  ],
};

export default aiWebsiteBuilder;
