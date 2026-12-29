import { useEffect, useState } from 'react';
import { PRICES_WAIT, isCrawler, loadPrices, type CountryPrices } from '../lib/localPrices';

/** One question a page, whoever asks. */
let asked: Promise<CountryPrices | null> | undefined;

const ask = (): Promise<CountryPrices | null> => {
  if (isCrawler(navigator.userAgent)) return Promise.resolve(null);
  let storage: Storage | undefined;
  try {
    storage = window.sessionStorage;
  } catch {
    /* blocked: ask without keeping the answer */
  }
  return loadPrices({ fetch: (url, init) => fetch(url, init), storage });
};

/**
 * LT-944: the prices of the visitor's country, Israel's included, or null:
 * while the page is drawn (on the server and at first in the browser), and
 * for good when the API did not answer. Null means "print what the page says".
 */
export const useCountryPrices = (): CountryPrices | null => {
  const [answer, setAnswer] = useState<{ prices: CountryPrices | null } | null>(null);

  useEffect(() => {
    let live = true;
    asked ??= ask();
    void asked.then((prices) => {
      if (live) setAnswer({ prices });
    });
    return () => {
      live = false;
    };
  }, []);

  // LT-1020: the amounts on the page are final now, whatever the answer was: any that waited are shown.
  useEffect(() => {
    if (answer) document.documentElement.classList.remove(PRICES_WAIT);
  }, [answer]);

  return answer?.prices ?? null;
};
