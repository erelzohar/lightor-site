import { useEffect, useState } from 'react';
import { isCrawler, isLocal, loadPrices, type CountryPrices, type LocalPrices } from '../lib/localPrices';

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
  const [prices, setPrices] = useState<CountryPrices | null>(null);

  useEffect(() => {
    let live = true;
    asked ??= ask();
    void asked.then((found) => {
      if (live && found) setPrices(found);
    });
    return () => {
      live = false;
    };
  }, []);

  return prices;
};

/** LT-695: the same for the home, which is written in shekels: null too wherever the shekel prices apply. */
export const useLocalPrices = (): LocalPrices | null => {
  const prices = useCountryPrices();
  return isLocal(prices) ? prices : null;
};
