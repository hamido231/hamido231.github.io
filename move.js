// The Daily Ones moved to thedailyones.com on 30 December 2026. This sends people there and hands over the results saved in their browser.
// They travel in the part of the link after #, which is never sent to a server.
const NEW = 'https://thedailyones.com', KEY = /^dc:(?!live:)[\w:@.-]{1,80}$/;
const page = /^\/daily-challenge(\/[a-z-]+\/)/.exec(location.pathname)?.[1] || '/';
let bag = '';
try {
  const all = Object.fromEntries(Object.entries(localStorage).filter(([k]) => KEY.test(k)));
  if (Object.keys(all).length) {
    const z = new Uint8Array(await new Response(new Blob([JSON.stringify(all)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
    let s = ''; for (const b of z) s += String.fromCharCode(b); bag = btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
} catch { /* an older browser, or storage is off: go without it */ }
location.replace(`${NEW}${page}#from=${bag}&at=${location.hash.slice(1)}`);
