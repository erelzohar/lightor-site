import type { ReactNode } from 'react';
import { SUPPORT_MAIL } from '../lib/crossLinks';

/**
 * LT-1012: our address, a link that opens a new letter to us. An address in a
 * page always goes through here, never as bare words: Cloudflare rewrites
 * every address it finds in a page's HTML, and what the browser then gets is
 * not what React drew. The build marks these links as ones to leave alone
 * (scripts/keep-mail.mjs). `children` come before the address, inside the
 * link.
 */
const MailLink = ({ className, children }: { className?: string; children?: ReactNode }) => (
  <a href={`mailto:${SUPPORT_MAIL}`} className={className}>
    {children}
    <bdi dir="ltr">{SUPPORT_MAIL}</bdi>
  </a>
);

export default MailLink;
