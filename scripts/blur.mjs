/**
 * LT-898: blur-up loading. A content picture (a blog cover, a guide's
 * screenshot, a showcase phone) is drawn first as a tiny blurred copy of
 * itself, as the <img>'s own background, and sharpens when the real file
 * arrives (the inline script in index.html and blog.html, BLUR_SCRIPT below).
 * Nothing pops in and nothing moves: the <img> keeps its width and height.
 *
 * The tiny copy is cut from the same source with the same crop as the real
 * picture, about BLUR_WIDTH pixels wide, blurred a little and saved as a
 * low-quality webp: a few hundred bytes. The blog inlines it in the page as a
 * data address; the showcase phones get a file beside theirs
 * (scripts/showcase-blur.mjs).
 */
import sharp from 'sharp';

/** The tiny copy's width. */
export const BLUR_WIDTH = 24;
/** Its longest side: a very tall screenshot gets a narrower copy, so the data stays small. */
export const BLUR_MAX_SIDE = 40;
/** Every blur preview's address starts so (checked by the tests). */
export const BLUR_PREFIX = 'data:image/webp;base64,';

/** The tiny copy's size for a picture of width x height. */
export const blurSize = (width, height) => {
  const scale = Math.min(BLUR_WIDTH / width, BLUR_MAX_SIDE / height);
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
};

/**
 * The tiny blurred webp of `input` (a file path or a buffer) as the real
 * picture is cut: `width` x `height` with fit cover from the centre (a blog
 * cover's 16:9), or the whole picture when no size is given.
 */
export const blurWebp = async (input, { width, height } = {}) => {
  const img = sharp(input);
  if (!width || !height) ({ width, height } = await img.metadata());
  const size = blurSize(width, height);
  return img.resize(size.width, size.height, { fit: 'cover', position: 'centre' }).blur(1).webp({ quality: 40, effort: 6 }).toBuffer();
};

/** The same as a data address, to inline in a page. */
export const blurDataUrl = async (input, size) => `${BLUR_PREFIX}${(await blurWebp(input, size)).toString('base64')}`;

/** The <img>'s inline style that draws the preview (server-rendered HTML). */
export const blurStyle = (url) => `background-image:url(${url});background-size:cover;background-position:center`;

/**
 * The one inline script in the head of every page that shows these pictures:
 * when a picture with data-lt-blur="wait" arrives, its preview background is
 * dropped; if its fetch took over 120 ms it sharpens from a blur
 * (data-lt-blur="in", the CSS in src/index.css), else it simply shows. A
 * failed picture drops the preview too. Kept in step with the copies in
 * index.html and blog.html by tests/blur.test.mjs.
 */
export const BLUR_SCRIPT =
  "(function(d){function f(e){var i=e.target;if(!i||i.tagName!=='IMG'||i.getAttribute('data-lt-blur')!=='wait')return;i.style.backgroundImage='';var p=window.performance,t=e.type==='load'&&p&&p.getEntriesByName&&p.getEntriesByName(i.currentSrc||i.src)[0];if(t&&t.duration>120)i.setAttribute('data-lt-blur','in');else i.removeAttribute('data-lt-blur')}d.addEventListener('load',f,true);d.addEventListener('error',f,true)})(document)";
