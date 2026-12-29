import { FREE_60 } from './shared';
import type { ProductWords } from '../types';

/** The booking system, /en/booking-system/. Its facts: blog/FACTS.md, "Bookings", "The United States" and "Canada". */
const bookingSystem: ProductWords = {
  top: {
    h1: 'Online ‹booking system›',
    sub: 'On your own website, free to start',
    lead: 'Customers see only your free times and book one themselves. You run the calendar from your phone or computer.',
    sites: 'Sites built with Lightor',
    first: 'book-top',
    second: 'calendar-phone',
    alert: { title: 'New booking', lines: ['Emma Carter booked Gel Manicure for Jan 12, 12:30 PM'] },
  },
  parts: [
    {
      kind: 'steps',
      title: 'How a customer books',
      lead: 'In the browser, on your site. There is no app to download.',
      steps: [
        { tint: 'lavender', title: 'Pick a service', text: 'With its price, length and picture', shot: 'book-service' },
        { tint: 'mint', title: 'Pick a day', text: 'The calendar marks what is free, where only a few places are left, and when you are closed', shot: 'book-day' },
        { tint: 'peach', title: 'Pick a time', text: 'Only free times show, by the length of the service', shot: 'book-time' },
        { tint: 'blue', title: 'Fill in the details', text: 'Name, phone and answers to your questions', shot: 'book-details' },
        { tint: 'sand', title: 'Type the code', text: '6 digits, sent to their phone by text', shot: 'book-code' },
        { tint: 'lilac', title: 'It is booked', text: 'With a button for Google or Apple Calendar, and a confirmation with a link to manage it', shot: 'book-done' },
      ],
    },
    {
      kind: 'owner',
      title: 'And it is already on your calendar',
      points: [
        '**Week, day or list.** Book for a customer yourself, drag a booking to another time or cancel it, and the customer is told.',
        '**An alert for every booking, change and cancellation,** in the app and by email. You choose which ones.',
        '**Connects to Google Calendar** on every plan. Every booking, change and cancellation goes there.',
        '**A free app** on [Google Play](google-play) ‹and the [App Store](app-store).›',
      ],
      drawer: {
        title: 'More about running the calendar',
        points: [
          'A filter for each service, and a private calendar link that works with Apple Calendar and Outlook.',
          'You can book any date and any time yourself, even outside your hours, as long as it overlaps no other booking.',
          'When you move a booking you see both times first, and when you cancel you are asked first.',
          'A booking shows the customer, the answers and the price, with buttons to call, to write on WhatsApp and to mark it done.',
          'WhatsApp can bring you a morning summary, new inquiries, and changes or cancellations in the next 24 hours. On the free plan, the morning summary only. In the 60 free days, your alerts come in the app and by email.',
          'On every paid plan, Lighty also tells visitors on your site which times are free. He never says who booked, and he cannot book.',
        ],
      },
      wide: 'calendar-wide',
      phone: 'calendar-phone',
    },
    {
      kind: 'cards',
      title: 'What else you get',
      cards: [
        {
          tint: 'peach',
          look: 'band',
          title: 'Confirmation and reminders',
          text: 'They go out on their own, on WhatsApp, and each one names your business.',
          messages: [
            { when: 'As soon as it is booked', plan: 'Every plan', text: 'Hi Emma, your appointment with Coral Lacquer is booked. Date: Tuesday Jan 12 at 12:30 PM. To manage or cancel your appointment: coral-lacquer.lightor.app/m/k7Q2xP9dRa' },
            { when: 'At 7:00 that morning', plan: 'From Lightor+', text: 'Good morning Emma, just a reminder that you have an appointment with Coral Lacquer today at 12:30 PM.' },
            { when: 'About an hour before', plan: 'Pro and Max', text: 'Hi Emma, this is a reminder of your appointment with Coral Lacquer at 12:30 PM. See you soon!' },
          ],
          drawer: {
            title: 'What about text messages?',
            points: [
              'The 6-digit code comes by text.',
              "Everything after it goes on WhatsApp. Until Lightor's text-message sender for the US and Canada is live, a customer needs WhatsApp to get the updates.",
              'For a business in Israel, a customer with an Israeli number chooses SMS or WhatsApp.',
              "The morning reminder leaves at 7:00 a.m. on your business's clock. The time zone follows the state or province in your address.",
              'The messages are about the booking only, never marketing. They come in the language the customer used on your site when it is English, Hebrew, Arabic or Russian, and in English otherwise.',
            ],
          },
        },
        [
          {
            tint: 'lavender',
            title: 'A card for every customer',
            text: 'Visits, cancellations, past answers, and notes only you see. You can add customers by hand, or block one from booking online.',
            shot: 'customer-card',
          },
          {
            tint: 'sand',
            title: 'Your hours',
            text: 'Breaks, special dates and vacations, and customers see every change at once. You choose how far ahead they book, from 7 to 180 days.',
            shot: ['hours-day', 'hours-vacation'],
          },
          {
            tint: 'lilac',
            title: 'Your questions',
            text: 'A short answer, a long note, an address, a choice or a tick box, and on paid plans a document. Required or not, and only for some services if you like.',
            shot: 'booking-questions',
          },
          {
            tint: 'blue',
            title: 'Group classes',
            text: 'A number of places, at fixed weekly times or on a single date. Booking closes when a class is full, and a cancelled booking frees its place.',
            shot: 'class-list',
          },
        ],
        {
          tint: 'mint',
          look: 'side',
          title: 'Customers cancel or move it themselves',
          text: 'From the link in the confirmation, without calling you.',
          shot: 'book-manage',
          low: 'end',
          points: [
            'They can cancel, move the appointment, change the service or edit their answers.',
            'You set until when: 1 hour before by default, anywhere from 30 minutes to a week.',
            'A booking can move or change its service at most 3 times. After that, the page asks them to call you.',
          ],
        },
      ],
    },
    {
      kind: 'plans',
      title: "What's in each plan",
      rows: [
        { name: 'Bookings a month', plans: ['15', '200', '500', '800'], big: true },
        { name: 'Services', plans: ['3', 'No limit', 'No limit', 'No limit'] },
        { name: 'Message when booked', plans: [true, true, true, true] },
        { name: 'Morning reminder', plans: [false, true, true, true] },
        { name: 'Reminder ‹an hour› before', plans: [false, false, true, true] },
        { name: 'Customer insights and CSV export', plans: [false, true, true, true] },
      ],
      notes: [FREE_60],
      drawer: {
        title: 'What happens at the limit?',
        points: [
          '**Free:** at 15 bookings, the site shows call and WhatsApp buttons until the next month.',
          '**Lightor+:** at 200, booking closes until the next month.',
          '**Pro and Max:** booking closes at 500 or 800, unless you switch on paid extra bookings.',
          '**What counts:** cancelled bookings too, the ones you make yourself, and each person in a class.',
          'An appointment before noon that got the morning reminder does not get another one an hour before.',
        ],
      },
    },
    {
      kind: 'start',
      who: {
        title: 'Who it is for',
        sites: ['tin-lantern-barber', 'coral-lacquer', 'larkspur-yoga-loft'],
        points: [
          '**Barbershops and hair salons.** A length and a price for each service.',
          '**Nails and beauty.** Your questions before a first visit.',
          '**Trainers and studios.** Places for every class.',
          '**Coaches, tutors and consultants.** Sessions of a fixed length.',
        ],
      },
      how: {
        title: 'How to start',
        lead: 'You describe it, and Lighty builds it',
        steps: [
          { title: 'Tell us about your business', text: 'A few words, and ask for online booking.' },
          { title: 'The site is ready in about a minute', text: 'With the services and questions you told us about.' },
          { title: 'Fill in the details', text: 'Hours, services, address and logo, from a checklist.' },
        ],
      },
    },
  ],
  faq: {
    title: 'Questions about booking',
    items: [
      { q: 'Is there a free online booking system?', a: "Yes. Lightor's free plan has no time limit. It includes up to 15 bookings a month and 3 services, with a confirmation to each customer and no reminders." },
      { q: 'How much does an online booking system cost?', a: 'Lightor has a free plan. In the US, Lightor+ is {us.plusMonth} a month, Lightor Pro {us.proMonth} and Lightor Max {us.maxMonth}. The main differences are the number of bookings and the reminders.' },
      { q: 'Do my customers need an app to book?', a: 'No. They book on your site, in the browser, and confirm with a 6-digit code sent to their phone by text. The app is for you.' },
      { q: 'Does it send text message reminders?', a: "For a US or Canadian customer, the reminders go on WhatsApp, not by text, until Lightor's text-message sender there is live. Lightor+ sends one on the morning of the appointment. Pro and Max add one about an hour before." },
      { q: 'Can customers book group classes?', a: 'Yes. A class has a number of places, at fixed weekly times or on a single date, and booking stops when it is full. Each phone number books one seat per session.' },
      { q: 'What does the booking system not do?', a: 'There is no waitlist, no memberships or punch cards, and no tracking of customers who did not show up. There is also one calendar per business: one-to-one bookings cannot overlap, and customers do not choose a staff member.' },
      { q: 'What if a customer books twice on the same day?', a: 'The site offers to book another appointment or to update the one they have.' },
    ],
  },
  more: [
    { tint: 'lavender', title: 'AI website builder', text: 'A full site around the calendar', to: '/en/ai-website-builder/' },
    { tint: 'peach', title: 'Online store', text: 'A page for every product', to: '/en/free-online-store/' },
    { tint: 'mint', title: 'Landing page', text: 'One page, one goal', to: '/en/landing-page-builder/' },
    { tint: 'blue', title: 'WhatsApp agent', text: 'Books appointments in a chat', to: 'agent' },
  ],
  reads: [
    { text: 'Booking system checklist: 10 things to check', post: 'booking-system-for-small-business' },
    { text: 'How to choose a booking system for a salon', post: 'booking-system-for-salons' },
    { text: '16 reminder and confirmation texts to copy', post: 'appointment-reminder-text-templates' },
  ],
};

export default bookingSystem;
