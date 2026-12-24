/**
 * LT-898: blur-up loading. A content picture (a blog cover, a guide's
 * screenshot, a showcase phone) is drawn first as a small blurred copy of
 * itself, as the <img>'s own background, and sharpens when the real file
 * arrives (the inline script in index.html, blog.html and pricing.html,
 * BLUR_SCRIPT below).
 * Nothing pops in and nothing moves: the <img> keeps its width and height.
 *
 * The copy is cut from the same source with the same crop as the real
 * picture, BLUR_SIDE pixels on its long side, strongly blurred and saved as a
 * webp of a few hundred bytes, a file beside the real one. Smaller or sharper
 * copies show as a mosaic in WebKit (Safari, iPhone), which stretches a tiny
 * background in visible steps.
 */
import sharp from 'sharp';

/** The copy's long side. */
export const BLUR_SIDE = 128;
/** Its blur (sharp's sigma) and webp quality: smooth when stretched in WebKit and Chrome. */
export const BLUR_SIGMA = 8;
export const BLUR_QUALITY = 50;

/** The copy's size for a picture of width x height: its own shape, the long side BLUR_SIDE. */
export const blurSize = (width, height) => {
  const scale = BLUR_SIDE / Math.max(width, height);
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
};

/**
 * The blurred webp of `input` (a file path or a buffer) as the real picture
 * is cut: `width` x `height` with fit cover from the centre (a blog cover's
 * 16:9), or the whole picture when no size is given.
 */
export const blurWebp = async (input, { width, height } = {}) => {
  const img = sharp(input);
  if (!width || !height) ({ width, height } = await img.metadata());
  const size = blurSize(width, height);
  return img
    .resize(size.width, size.height, { fit: 'cover', position: 'centre' })
    .blur(BLUR_SIGMA)
    .webp({ quality: BLUR_QUALITY, effort: 6 })
    .toBuffer();
};

/** The <img>'s inline style that draws the preview (server-rendered HTML): `url` is a path on lightor.app. */
export const blurStyle = (url) => `background-image:url(${url});background-size:cover;background-position:center`;

/**
 * The one inline script in the head of every page that shows these pictures:
 * when a picture with data-lt-blur="wait" arrives, its preview background is
 * dropped; if its fetch took over 120 ms it sharpens from a blur
 * (data-lt-blur="in", the CSS in src/index.css), else it simply shows. A
 * failed picture drops the preview too. Kept in step with the copies in
 * index.html, blog.html and pricing.html by tests/blur.test.mjs.
 */
export const BLUR_SCRIPT =
  "(function(d){function f(e){var i=e.target;if(!i||i.tagName!=='IMG'||i.getAttribute('data-lt-blur')!=='wait')return;i.style.backgroundImage='';var p=window.performance,t=e.type==='load'&&p&&p.getEntriesByName&&p.getEntriesByName(i.currentSrc||i.src)[0];if(t&&t.duration>120)i.setAttribute('data-lt-blur','in');else i.removeAttribute('data-lt-blur')}d.addEventListener('load',f,true);d.addEventListener('error',f,true)})(document)";
