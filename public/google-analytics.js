/*
 * LT-748: Google Analytics on the marketing site: how many people visit, how
 * they arrived (a search, a link, an ad) and which pages lead to signing up.
 * The signup steps themselves are reported from register.lightor.app, to the
 * same property. Google signals and ad personalisation are off, and no name,
 * email, phone or user id is ever handed to it.
 *
 * The id below is filled in at build time from VITE_GA_MEASUREMENT_ID
 * (scripts/google-analytics.mjs). With no id, in a local run, or inside a
 * frame, this file does nothing. Google's script is fetched only after the
 * page has finished loading, when the browser is idle, so it never slows the
 * first screen.
 *
 * Unlike Meta's pixel (meta-pixel.js), it also runs for a browser that sends
 * Global Privacy Control: it sells nothing and shares nothing for ads.
 */
(function () {
  var id = '%VITE_GA_MEASUREMENT_ID%';
  if (!/^G-[A-Z0-9]+$/.test(id) || window.parent !== window || window.gtag) return;

  // Google's own queue: calls wait in dataLayer until its script arrives. It
  // reads each entry as an `arguments` object, so this is pushed as is.
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  // LT-818: ad personalisation off. It must be set before the 'js' line: as a
  // config field alone it never reached a hit (every one went out npa=0), and
  // set after 'js' it missed the first page view. Checked on the hits: npa=1.
  window.gtag('set', 'allow_ad_personalization_signals', false);
  window.gtag('js', new Date());
  window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });

  var load = function () {
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  };
  var whenIdle = function () {
    if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(load, { timeout: 3000 });
    else window.setTimeout(load, 1);
  };
  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle);
})();
