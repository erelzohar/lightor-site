import type { PricingText } from '../types';

const text: PricingText = {
  seo: {
    title: 'Lightor pricing: free plan, Lightor+, Pro and Max',
    description:
      'What Lightor costs: a free plan, Lightor+ at {us.plusMonth}, Pro at {us.proMonth} and Max at {us.maxMonth} a month in the US, with Canadian and Israeli prices, every limit and 60 free days.',
  },
  h1: ['Start free', 'Upgrade when you need to'],
  lead: '60 days of Lightor+ on us. No credit card.',
  calm: [
    { title: 'Cancel any time', text: 'in the dashboard' },
    { title: 'Your site stays online', text: 'on the free plan too' },
    { title: '14-day full refund', text: 'on the first charge' },
  ],
  billing: { label: 'Monthly or yearly payment', month: 'Monthly', year: 'Yearly, 12 for the price of 10' },
  per: { month: 'a month', year: 'a year' },
  cad: 'in Canadian dollars',
  plans: {
    free: {
      name: 'Free',
      per: 'forever',
      sizes: [{ count: '15', what: 'bookings a month' }, { count: '5', what: 'products' }],
      points: [
        'A full site, ready in a minute',
        'Up to 15 inquiries a month',
        'A page for each product',
        'A confirmation for every booking',
        'Your own address on lightor.app',
      ],
      button: 'Build my site',
      next: 'No credit card and no time limit',
    },
    plus: {
      name: 'Lightor+',
      tag: '60 days free',
      sizes: [{ count: '200', what: 'bookings a month' }, { count: '15', what: 'products' }],
      more: 'Everything in Free, plus:',
      points: [
        'Up to 200 inquiries a month',
        'Your own domain',
        'A reminder on the morning of the booking',
        'Lighty answers visitors on your site',
        'Unlimited services',
        'No Lightor badge',
      ],
      button: 'Start 60 days free',
      next: 'The 60 days start when you confirm a phone number, not on the day you sign up',
    },
    pro: {
      name: 'Lightor Pro',
      short: 'Pro',
      sizes: [{ count: '500', what: 'bookings a month' }, { count: '100', what: 'products' }],
      more: 'Everything in Lightor+, plus:',
      points: ['Unlimited inquiries', 'A blog, with drafts by Lighty', 'A second reminder an hour before', '40 AI pictures a month'],
      button: 'Choose Pro',
      next: 'Sign up free, then move to Pro in Account Settings',
    },
    max: {
      name: 'Lightor Max',
      short: 'Max',
      sizes: [{ count: '800', what: 'bookings a month' }, { count: '1,000', what: 'products' }],
      more: 'Everything in Pro, plus:',
      points: [
        'A WhatsApp agent that answers customers and books for them',
        '30 blog drafts and 100 AI pictures a month',
        'Twice as many Lighty chats with your visitors',
        'We move your customers and bookings over from another system, on the yearly plan',
      ],
      button: 'Choose Max',
      next: 'Sign up free, then move to Max in Account Settings',
    },
  },
  account: 'Already have a site? Open Account Settings',
  addons: {
    title: 'Add-ons for any plan, the free one too',
    items: [
      {
        id: 'whatsapp',
        title: 'WhatsApp agent',
        text: 'Answers your customers on WhatsApp at any hour, on a new number or the one you already have. It books their appointments and passes inquiries on to you.',
        note: 'Included in the price of Lightor Max. For businesses in the United States, Canada and Israel for now.',
        link: 'Everything the agent can do',
        chat: {
          ask: 'Hi, do you have room for a gel manicure tomorrow?',
          offer: 'Gel manicure, tomorrow. Choose a time:',
          times: ['10:00 AM', '12:30 PM', '5:00 PM'],
          booked: 'Booked! Tomorrow at 12:30 PM. We look forward to seeing you.',
        },
      },
      {
        id: 'payments',
        title: 'Payments on your site',
        text: 'A deposit or the full price at booking, and payment for products. The money goes straight to you, and Lightor takes no commission on orders.',
        price: '{il.payMonth} a month',
        note: 'Plus {il.paySetup} for setup, once. No setup fee on a yearly Max subscription. For businesses in Israel for now, in shekels.',
      },
    ],
  },
  table: {
    title: "What's in each plan",
    feature: 'Feature',
    yes: 'Included',
    no: 'Not included',
    groups: [
      {
        name: 'Bookings and inquiries',
        hint: 'Limits, reminders and alerts',
        rows: [
          { label: 'Bookings a month', cells: { free: '15', plus: '200', pro: '500', max: '800' } },
          { label: 'Inquiries from the site a month', cells: { free: '15', plus: '200', pro: 'Unlimited', max: 'Unlimited' } },
          { label: 'Services on the menu', cells: { free: '3', plus: 'Unlimited', pro: 'Unlimited', max: 'Unlimited' } },
          { label: 'Booking confirmation to the customer', cells: { free: true, plus: true, pro: true, max: true } },
          { label: 'Reminder on the morning of the booking', cells: { free: false, plus: true, pro: true, max: true } },
          { label: 'Reminder an hour before', cells: { free: false, plus: false, pro: true, max: true } },
          { label: 'Alerts to you in the app and by email', cells: { free: true, plus: true, pro: true, max: true } },
          { label: 'Alerts to you on WhatsApp', cells: { free: 'Morning summary', plus: true, pro: true, max: true } },
          { label: 'History you can see', why: 'How far back you see bookings and inquiries', cells: { free: '2 months', plus: '1 year', pro: '2 years', max: '2 years' } },
          { label: 'Customer insights and CSV export', why: 'Who comes the most and who brings in the most, and a file to download', cells: { free: false, plus: true, pro: true, max: true } },
        ],
      },
      {
        name: 'The site',
        hint: 'Products, domain and blog',
        rows: [
          { label: 'A site built with AI', cells: { free: true, plus: true, pro: true, max: true } },
          { label: 'Products, each with its own page', cells: { free: '5', plus: '15', pro: '100', max: '1,000' } },
          { label: 'Your own domain', cells: { free: false, plus: true, pro: true, max: true } },
          { label: 'A blog on the site', cells: { free: false, plus: false, pro: true, max: true } },
          { label: 'The "Built with Lightor" badge', cells: { free: 'Shown', plus: 'None', pro: 'None', max: 'None' } },
        ],
      },
      {
        name: 'Lighty and support',
        hint: 'AI pictures, WhatsApp agent and help',
        rows: [
          { label: 'Site rebuilds a month', why: 'Building the whole site again from the start', cells: { free: '3', plus: '20', pro: '20', max: '20' } },
          { label: 'AI pictures a month', cells: { free: '5', plus: '10', pro: '40', max: '100' } },
          { label: 'Editing and chatting with Lighty', why: 'How much you can ask of it in a month', cells: { free: 'Basic', plus: '2x', pro: '5x', max: '10x' } },
          { label: 'AI model', why: 'What powers Lighty', cells: { free: 'Basic', plus: 'More advanced', pro: 'More advanced', max: 'More advanced' } },
          { label: 'Lighty answers visitors on the site', cells: { free: false, plus: true, pro: true, max: '2x the chats' } },
          { label: 'A WhatsApp agent, on a new number or yours', cells: { free: 'Add-on', plus: 'Add-on', pro: 'Add-on', max: true } },
          { label: 'Blog drafts a month', cells: { free: false, plus: false, pro: '10', max: '30' } },
          { label: 'Priority support', cells: { free: false, plus: true, pro: true, max: 'First in line' } },
          { label: 'Moving customers and bookings from another system', cells: { free: false, plus: false, pro: false, max: 'Once, on the yearly plan' } },
        ],
      },
    ],
  },
  faq: {
    title: 'Questions about pricing',
    items: [
      {
        q: 'Is Lightor really free?',
        a: [
          'Yes. The free plan costs nothing, with no time limit and no credit card. It includes a full site, up to 15 bookings and 15 inquiries a month, 3 services and 5 products.',
          'On this plan the site shows the "Built with Lightor" badge, customers get a confirmation but no reminders, and the address is on lightor.app.',
        ],
      },
      {
        q: 'How do the 60 free days of Lightor+ work?',
        a: [
          'Signing up asks for no phone and no credit card, and the account opens on the free plan. The 60 days start on the day you confirm a phone number with a 6-digit code. They include everything in Lightor+, up to 200 bookings in each 30 days. A US or Canadian number works.',
          'You can subscribe at any point. On Lightor+ the first charge comes only when the 60 days end, and we remind you a week before. Moving to Lightor Pro or Lightor Max during the free days is paid at once, opens all of that plan at once, and ends the free days that are left. Subscribing after the 60 days is charged right away.',
          "If you don't subscribe, the account moves to the free plan when the 60 days end, and your site stays online. There is one free period per phone, email, Google, Apple or Facebook account. During the free days your own alerts come in the app and by email, not on WhatsApp.",
        ],
      },
      {
        q: 'What happens when I reach a limit?',
        a: [
          'Your site stays online on every plan. What changes is how people reach you until the next month.',
          'On the free plan, after 15 bookings or 15 inquiries the site shows call and WhatsApp buttons instead. On Lightor+, bookings close at 200, and after 200 inquiries the form gives way to call and WhatsApp buttons. On Lightor Pro they close at 500 and on Lightor Max at 800, unless you switch on paid extra bookings.',
          "Every booking counts, even if it is cancelled later or you made it yourself, and so does each attendee of a class. The count is in Account Settings, beside the subscription. Products past your plan's number are kept and hidden, and come back on a plan that includes them. Older history is hidden too, and comes back with an upgrade. Past 2 years it is deleted, and your customers stay.",
        ],
      },
      {
        q: 'Can I move between plans?',
        a: [
          'Yes, in Account Settings, and the move is immediate. Moving to a higher plan charges the prorated difference for the rest of the period right away. Moving to a lower plan credits what is left of the period on your next charge. In a period that already has 200 bookings or more, you can move to Lightor+ only from the next period. In one with 500 or more, the same goes for Lightor Pro.',
        ],
      },
      {
        q: 'How do I pay, and what if a payment fails?',
        a: [
          'Payments are processed by Paddle.com, which is the Merchant of Record for all our orders. The subscription renews automatically every month or every year.',
          'If a payment fails, the site stays online but takes no bookings or inquiries and sends no reminders until the payment is updated.',
        ],
      },
      {
        q: 'How do I cancel, and is there a refund?',
        a: [
          "Cancel any time from the dashboard (Account Settings, then Subscription) or from Paddle's customer portal. Your plan stays active until the end of the period you have paid for, and nothing more is charged.",
          "An account's first charge is refunded in full if you ask within 14 days, once per account.",
        ],
        links: ['refund'],
      },
      {
        q: 'How much does Lightor cost in each country?',
        a: [
          'In the United States, Lightor+ costs {us.plusMonth} a month or {us.plusYear} a year, Lightor Pro costs {us.proMonth} a month or {us.proYear} a year, and Lightor Max costs {us.maxMonth} a month or {us.maxYear} a year. On each of them, a year costs the same as 10 months.',
          'In Canada they cost {ca.plusMonth}, {ca.proMonth} and {ca.maxMonth} Canadian dollars a month, or {ca.plusYear}, {ca.proYear} and {ca.maxYear} a year. In Israel they cost {il.plusMonth}, {il.proMonth} and {il.maxMonth} a month, or {il.plusYear}, {il.proYear} and {il.maxYear} a year. Every other country pays the US dollar prices. The final price, including any applicable taxes, is shown at checkout before you confirm.',
        ],
      },
      {
        q: 'What do extra bookings cost on Lightor Pro and Lightor Max?',
        a: [
          '{us.cents} cents each in the United States and every other country, {ca.cents} Canadian cents in Canada and {il.extra} in Israel, and only if you switch on "Automatic charge for extra bookings" in Account Settings. It is off by default, and then nothing extra is charged and the site stops taking bookings at the number the plan includes (500 on Pro, 800 on Max) until the next month.',
          'They are charged at the end of each month of the subscription. An amount under {us.floor} ({ca.floor} Canadian dollars in Canada, {il.floor} in Israel) moves on to the next month. Lightor+ has no paid extra bookings: past 200, you move to Pro or Max.',
        ],
      },
      {
        q: 'Can my site take payments?',
        a: [
          'Yes, for businesses in Israel for now, in shekels. Customers pay a deposit or the full price when they book, and pay for products. The money goes straight to the business.',
          'It is an add-on to any plan, the free one included: {il.payMonth} a month, plus a one-time {il.paySetup} setup fee. On a yearly Lightor Max subscription there is no setup fee.',
        ],
      },
      {
        q: 'What does the WhatsApp agent do, and what does it cost?',
        a: [
          "It answers your customers on WhatsApp at any hour, on a new number or the one you already have, and from your business's details: it answers questions, books and cancels appointments, sends a link to move one, and passes inquiries on to you. In Israel, on a site that takes payments, it also takes orders and sends a link to pay. Every conversation is in your dashboard, where you can step in and answer yourself.",
          'It is a monthly add-on to any plan, the free one included: {us.agentMonth} in the United States, {ca.agentMonth} Canadian dollars in Canada and {il.agentMonth} in Israel. On Lightor Max it is included in the price. For now it is available to businesses in these three countries only, on Lightor Max too.',
          "You add it in the dashboard, in a browser or in the Android app, and confirm the number once in a browser, in Meta's window (you need a Facebook account). It is charged from the first day, in the 60 free days too. The add-on includes up to 1,000 messages a month from the number, and after them the agent answers again the next month. You can cancel at any time, and it keeps going to the end of the month you paid for.",
        ],
      },
      {
        q: 'Can I use my own domain?',
        a: [
          'Yes, on every paid plan and in the free days. You buy and renew the domain at any registrar, not through Lightor, and connecting it to your site is included in the price.',
          'On moving to the free plan the connection is paused, and the site goes back to its lightor.app address. When you return to a paid plan the domain works again, and after 30 paused days it has to be connected again.',
        ],
      },
      {
        q: 'Which alerts do I get?',
        a: [
          'On every plan you get alerts in the app and by email, and you choose where each kind goes. On WhatsApp, the free plan includes the morning summary only. On the paid plans you also get inquiries from the site there, and a cancellation or change of a booking that starts within 24 hours.',
          'A new booking comes in the app or by email. In Israel, if the WhatsApp message does not get through, a text message is sent.',
        ],
      },
      {
        q: 'What does Lighty do on each plan?',
        a: [
          "On every plan Lighty, Lightor's AI assistant, builds the site, edits it and answers your questions, all from one monthly usage budget. The budget is twice as large on Lightor+, 5 times as large on Lightor Pro and 10 times as large on Lightor Max.",
          'On every paid plan Lighty also answers the visitors of your site. It goes by what the site says and shows the free times, but it does not book for them. Lightor Max has room for twice as many of these chats. On Lightor Pro it writes up to 10 blog drafts a month, and on Lightor Max up to 30. It never publishes a post by itself: you read, correct and publish. When you move to a plan without a blog the posts are kept and hidden, and come back when you return.',
        ],
      },
      {
        q: 'Is there a phone app?',
        a: [
          "Yes, for Android and for iPhone, free to download: your dashboard on your phone, with alerts. Your customers don't need it. They book and write to you on the site itself.",
          'You can subscribe in the app too. In the app stores extra bookings come in packs of 100, and you change or cancel the subscription in the store itself.',
        ],
        links: ['play', 'appStore'],
      },
    ],
    more: '8 more questions',
    ask: 'Did not find an answer? Write to us: ',
    answer: 'We usually answer within one business day.',
  },
  end: { title: 'Your site can be online today', text: 'No credit card, no commitment.', button: 'Build my site - free' },
  operator: 'Lightor is operated by EZ Webs.',
};

export default text;
