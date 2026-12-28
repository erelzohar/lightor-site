/**
 * LT-1012: Cloudflare, which stands before lightor.app, rewrites the mail
 * addresses it finds in a page: "[email protected]" instead of the words, and
 * an address of its own instead of the mailto: one, put right by a script. A
 * page that React takes over then holds something React did not draw, and a
 * reader without scripts gets no address at all. Between these two comments
 * Cloudflare changes nothing (its documented way out), and React steps over
 * comments while it takes a page over.
 *
 * Every script that writes a drawn page passes its HTML through here:
 * prerender-home, prerender-pricing, prerender-pages and blog/build. An
 * address stands in a page only inside its link (src/components/MailLink.tsx),
 * so the links are all there is to mark.
 */
const MAIL_LINK = /(?<!<!--email_off-->)<a\b[^>]*\shref="mailto:[^"]*"[^>]*>[\s\S]*?<\/a>/g;

export const keepMail = (html) => html.replace(MAIL_LINK, (link) => `<!--email_off-->${link}<!--/email_off-->`);
