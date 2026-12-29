import { FREE_60 } from './shared';
import type { ProductWords } from '../types';

/**
 * The online store, /en/free-online-store/. Its facts: blog/FACTS.md,
 * "Products". What it says of the cart, the orders and paying follows
 * "The store pages" there and nothing more: no figures, no names, no details.
 */
const freeOnlineStore: ProductWords = {
  top: {
    h1: 'Free ‹online store›',
    sub: 'Built with AI in about a minute',
    lead: 'Tell Lighty what you sell, and he builds the store, with a page for every product. Customers order and pay online.',
    sites: 'Sites built with Lightor',
    first: 'shop-top',
    second: 'products-phone',
    said: { title: 'Written to Lighty', text: 'I make pottery by hand in Brooklyn: mugs, bowls and vases. I want an online store.' },
  },
  parts: [
    {
      kind: 'steps',
      title: 'From a photo to a product page',
      lead: 'Most owners have photos long before they have descriptions. Lighty writes the descriptions.',
      steps: [
        { tint: 'lavender', title: 'Add a photo', text: 'Lighty writes the name, the summary, the description and the category from it. You set the price', shot: 'product-edit' },
        { tint: 'mint', title: 'Or write a few words', text: 'No picture yet? He makes one with AI', shot: 'product-words' },
        { tint: 'peach', title: 'Add colors and sizes', text: 'Up to 12 colors, each with a swatch, and up to 16 sizes', shot: 'product-options' },
        { tint: 'blue', title: 'It gets a page of its own', text: 'With up to 6 pictures, short details and a full description', shot: 'shop-pictures' },
        { tint: 'sand', title: 'Customers choose', text: 'The color and the size, right under the price', shot: 'shop-product' },
        { tint: 'lilac', title: 'And look around', text: 'More products from the same category, and a button to share', shot: 'shop-more' },
      ],
    },
    {
      kind: 'owner',
      title: 'Orders come to you',
      points: [
        '**Customers shop the way they expect to.** They add products to the cart, check out and pay online.',
        '**Every order reaches your dashboard,** so you know what to prepare and for whom.',
        '**Prices in your currency.** It is set from your country, and you can change it in Settings.',
        '**A free app** on [Google Play](google-play) ‹and the [App Store](app-store).›',
      ],
      wide: 'products-wide',
      phone: 'products-phone',
    },
    {
      kind: 'cards',
      title: 'Everything in the store',
      cards: [
        {
          tint: 'lavender',
          look: 'side',
          title: 'Fill the store fast',
          text: 'It opens with up to 5 sample products, marked in the dashboard as samples. You replace them with yours, many at once if you like.',
          shot: 'shop-home',
          points: [
            '**Several photos together.** Each one becomes a draft product.',
            '**From a CSV file.** A row for each product, with its name and price. Exports from Shopify, Wix and WooCommerce work as they are.',
            '**From your gallery.** Pictures already on your site become products in one step.',
            '**In a chat with Lighty.** Attach up to 6 pictures and ask for a product. It is made when you confirm.',
            '**At your own pace.** Everything stays editable, and a product can stay a draft until you are ready to show it.',
          ],
        },
        [
          {
            tint: 'peach',
            title: 'A page for all the products',
            text: 'With two products or more, customers browse them by category. Products show on your home page too.',
            shot: 'shop-grid',
          },
          {
            tint: 'mint',
            title: 'Sold out, not deleted',
            text: 'Mark a product when you run out. Its page stays.',
            shot: 'shop-sold-out',
          },
          {
            tint: 'sand',
            title: 'Your order, your design',
            text: 'Drag products into place, and design the card, the products page and the product page in the editor.',
            shot: 'product-list',
          },
          {
            tint: 'blue',
            title: 'A full site around it',
            text: 'An introduction, a gallery, questions and answers, opening hours and a contact form.',
            shot: '/showcase/live/maison-vesper.webp',
            go: { text: 'AI website builder', to: '/en/ai-website-builder/' },
          },
        ],
      ],
    },
    {
      kind: 'plans',
      title: "What's in each plan",
      rows: [
        { name: 'Products', plans: ['5', '15', '100', '1,000'], big: true },
        { name: 'AI pictures a month', plans: ['5', '10', '40', '100'] },
        { name: 'Your own domain', plans: [false, true, true, true] },
        { name: 'No "Built with Lightor" badge', plans: [false, true, true, true] },
      ],
      notes: [FREE_60],
      drawer: {
        title: 'What about products past that number?',
        points: [
          'They are kept and hidden, and upgrading shows them again.',
          'The free plan costs nothing for as long as you use it. The store lives at a lightor.app address.',
        ],
      },
    },
    {
      kind: 'start',
      who: {
        title: 'Who it is for',
        sites: ['live/volt-energy', 'live/maison-vesper', 'live/atelier-carthage'],
        points: [
          '**Makers and brands.** Jewelry, candles, ceramics, prints and clothing.',
          '**Food businesses.** Cakes, baked goods, gift boxes and party trays.',
          '**Shops with a local following.** For customers who cannot come in.',
          "**Services with products on the side.** A salon's hair care, a studio's gear.",
        ],
        note: { text: 'Start with your best sellers. Ten products with good photos, clear prices and honest descriptions sell better than fifty ‹half-finished› ones.' },
      },
      how: {
        title: 'How to start',
        lead: 'No code and no theme to set up',
        steps: [
          { title: 'Tell us what you sell', text: 'Who buys it, and where you are.' },
          { title: 'The store is ready in about a minute', text: 'With texts, a design and sample products.' },
          { title: 'Sign up free and share the link', text: 'On social, on your Google Business Profile and in messages.' },
        ],
      },
    },
  ],
  faq: {
    title: 'Questions about the store',
    items: [
      { q: 'Can I make an online store for free?', a: "Yes. Lightor's free plan costs nothing for as long as you use it. It includes a store with up to 5 products, each on its own page, at an address such as yourname.lightor.app." },
      { q: 'How do I sell online for free?', a: 'Open a free store, add your best products with good photos and clear prices, and share the link wherever your customers already are: your social profiles, your Google Business Profile and your messages.' },
      { q: 'Can customers pay online in my store?', a: 'Yes. They add products to the cart, check out and pay online, and every order reaches you in your dashboard.' },
      { q: 'How do shoppers find my products on Google?', a: "Each product is a page of its own for search engines, with its own title and description, structured data with the price, and a place in the store's sitemap. The store is open to AI search crawlers too." },
      { q: 'Can AI build an online store?', a: 'Yes. You tell Lighty what you sell, and he builds the store with its texts, a design and sample products in about a minute.' },
      { q: 'Is an online store right for my business?', a: 'Yes, when customers already ask you "do you have it?" and "how much is it?". A store answers day and night, and lets them buy without waiting for you to reply.' },
    ],
  },
  more: [
    { tint: 'lavender', title: 'AI website builder', text: 'A full site in about a minute', to: '/en/ai-website-builder/' },
    { tint: 'mint', title: 'Online booking', text: 'A calendar customers book in', to: '/en/booking-system/' },
    { tint: 'peach', title: 'Landing page', text: 'One page, one goal', to: '/en/landing-page-builder/' },
    { tint: 'blue', title: 'WhatsApp agent', text: 'Answers about your products too', to: 'agent' },
  ],
  reads: [
    { text: 'How to show your products online', post: 'online-catalog' },
    { text: 'What a free website builder really includes', post: 'free-website-builder-for-small-business' },
    { text: 'How to build a website in 7 steps', post: 'how-to-build-a-website-for-your-business' },
  ],
};

export default freeOnlineStore;
