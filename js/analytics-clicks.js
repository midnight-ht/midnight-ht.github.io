(() => {
  'use strict';

  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]');
    if (!link || typeof window.gtag !== 'function') return;

    const url = new URL(link.href, location.href);
    if (url.origin === location.origin && /^\/(?:atom|rss)\.xml$|^\/feeds\/.+\.xml$/.test(url.pathname)) {
      window.gtag('event', 'subscribe_click', { method: 'feed' });
      return;
    }

    if (url.protocol === 'mailto:' && url.pathname.toLowerCase() === 'ht@zyweb.vip') {
      window.gtag('event', 'contact_click', { method: 'email' });
    } else if (link.matches('.contact-link--wechat')) {
      window.gtag('event', 'contact_click', { method: 'wechat' });
    } else if (link.matches('.contact-link--github, .contact-link--csdn')) {
      window.gtag('event', 'contact_click', { method: link.matches('.contact-link--github') ? 'github' : 'csdn' });
    }
  }, true);
})();
