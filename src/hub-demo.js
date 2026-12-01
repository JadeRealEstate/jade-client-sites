// Client hub demo — a sample of the client hub, served at:
//   /demo          generic (recruiting): every call to action goes to Emilie about joining Jade
//   /demo/<slug>   one agent's own demo: their name, photo, colours, and Contact / Call / Text /
//                  Email / Book that really reach them. <slug> is the agent's booking name.
// The page itself is hub-demo.html (sample homes, roadmap, calculators); this file fills in
// who it belongs to. Agent details come from the app's public /api/agent-demo.
import HUB from './hub-demo.html';

const APP = 'https://agentapp.jaderealestate.com';
const CLIENT = 'https://client.jaderealestate.com';
const EMILIE_BOOK = CLIENT + '/book/emilie?src=client-demo';
const CAREERS = 'https://careers.jaderealestate.com';
const LEGAL_ENTITY = 'Jade Real Estate is a trade name of KCWL Real Estate Brokerage Group LLC, a licensed Colorado real estate brokerage, 2570 Lawrence St Unit 104, Denver, CO 80205. Equal Housing Opportunity.';

const e = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const jsJson = (v) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const httpsUrl = (u) => (/^https:\/\/[^\s"'<>]+$/i.test(String(u || '')) ? String(u) : '');
const tel = (p) => String(p || '').replace(/[^0-9+]/g, '');
const initials = (n) => String(n || '').trim().split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase() || 'J';
function monoIcon(name, color) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="' + color + '"/><text x="50%" y="55%" dominant-baseline="central" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="30" fill="#f2efeb">' + e(initials(name)) + '</text></svg>';
  return '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,' + encodeURIComponent(svg) + '">';
}
// Only use an agent's colour for buttons and headings when white text stays readable on it.
function darkEnough(hex) {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || ''); if (!m) return false;
  const lin = (v) => { v = parseInt(v, 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const L = 0.2126 * lin(m[1]) + 0.7152 * lin(m[2]) + 0.0722 * lin(m[3]);
  return (1.05 / (L + 0.05)) >= 4.5;
}

function fill(map) {
  return HUB.replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => (Object.prototype.hasOwnProperty.call(map, k) ? map[k] : ''));
}
const page = (html, cache) => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': cache || 'no-store' } });

export function renderGenericHubDemo() {
  return fill({
    TITLE: 'The Jade client hub · Live demo',
    DESC: 'A live demo of the client hub every Jade Real Estate agent gives their clients.',
    FAVICON: monoIcon('Jade', '#335143'),
    BRANDCSS: '',
    DEMOBAR: 'The client hub every Jade agent gives their clients. <b>Click anything</b>. Sample data.',
    BRAND: 'Jade Real Estate',
    NAVCTA: '<a class="navlink" href="' + e(EMILIE_BOOK) + '" target="_blank" rel="noopener">Talk with Emilie</a>',
    GUIDE_NOTE: 'Agents share their own guides here.',
    SHARE_TITLE: 'Know an agent who would want this?',
    SHARE_SUB: 'Send them this demo.',
    SHARE_LABEL: 'Share this demo',
    AGENTBAR: '<div class="av">ES</div><div><div class="nm">Emilie Smith</div><div class="sb">Marketing &amp; Recruiting, Jade Real Estate</div></div>'
      + '<div class="bb"><a href="' + e(EMILIE_BOOK) + '" target="_blank" rel="noopener">Book a conversation</a><a class="g" href="' + e(CAREERS) + '" target="_blank" rel="noopener">About Jade</a></div>',
    CTA: '<h2 class="serif">Want this for your clients?</h2><p>Every Jade agent gives their clients a hub like this, built from the Jade agent app. Talk with Emilie about what it would look like for your business.</p>'
      + '<div style="margin-top:14px"><a class="btn" href="' + e(EMILIE_BOOK) + '" target="_blank" rel="noopener">Book a conversation with Emilie</a></div>',
    FOOT: '<span class="serif" style="font-style:italic;color:var(--jade)">Jade Real Estate</span> · A live demo of the client experience · Sample data',
    LEGAL: '<p class="legal">' + e(LEGAL_ENTITY) + '</p>',
    MODAL: '',
    CFG: jsJson({ from: 'your agent', first: 'Emilie', slug: '', api: APP, book: EMILIE_BOOK, shareTitle: 'The Jade client hub', shareUrl: CLIENT + '/demo', intro: 'Take a look at the client hub Jade Real Estate agents give their clients:' }),
  });
}

export function renderAgentHubDemo(slug, a, bookable) {
  const name = a.name || 'Your Jade agent';
  const first = a.first || name;
  const phone = tel(a.phone);
  const email = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(a.email || '') ? a.email : '';
  const photo = httpsUrl(a.photo);
  const logo = httpsUrl(a.logo);
  const book = bookable ? CLIENT + '/book/' + encodeURIComponent(slug) + '?src=demo-hub' : '';
  const shareUrl = CLIENT + '/demo/' + encodeURIComponent(slug);
  const color = darkEnough(a.primary) ? a.primary : '#335143';
  const sub = [a.title, a.business || 'Jade Real Estate'].filter(Boolean).join(' · ');
  const btns = []
    .concat(phone ? ['<a href="sms:' + e(phone) + '">Text ' + e(first) + '</a>', '<a class="g" href="tel:' + e(phone) + '">Call</a>'] : [])
    .concat(email ? ['<a class="g" href="mailto:' + e(email) + '">Email</a>'] : [])
    .concat(['<button type="button" data-contact>Send a message</button>'])
    .concat(book ? ['<a class="g" href="' + e(book) + '" target="_blank" rel="noopener">Book a time</a>'] : []);
  const modal = '<div class="modal" id="contactModal" hidden role="dialog" aria-modal="true" aria-labelledby="cmTitle"><div class="mbox">'
    + '<h2 id="cmTitle">Contact ' + e(first) + '</h2>'
    + '<p class="why" style="margin-top:4px">' + e(first) + ' will get your message right away and reply personally.</p>'
    + '<form novalidate>'
    + '<label>Your name<input name="name" autocomplete="name" maxlength="120" required></label>'
    + '<label>Email<input name="email" type="email" autocomplete="email" maxlength="160" required></label>'
    + '<label>Phone (optional)<input name="phone" type="tel" autocomplete="tel" maxlength="40"></label>'
    + '<label>Message (optional)<textarea name="message" maxlength="1000" placeholder="Buying, selling, or just have a question?"></textarea></label>'
    + '<div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>'
    + '<p class="msg" role="status"></p>'
    + '<div class="row2"><button type="button" class="btn ghost" data-close>Cancel</button><button type="submit" class="btn">Send</button></div>'
    + '</form></div></div>';
  return fill({
    TITLE: e(name) + ' · Client hub demo',
    DESC: 'A sample of the client hub ' + e(name) + ' gives every client, with Jade Real Estate.',
    FAVICON: monoIcon(name, color),
    BRANDCSS: color !== '#335143' ? '  :root{--jade:' + color + '}' : '',
    DEMOBAR: 'A sample of the client hub ' + e(first) + ' gives every client. <b>Click anything</b>. Sample data.',
    BRAND: logo ? '<img src="' + e(logo) + '" alt="' + e(name) + '" style="max-height:34px;max-width:180px;display:block">' : e(name),
    NAVCTA: '<button class="navlink" type="button" data-contact>Contact ' + e(first) + '</button>',
    GUIDE_NOTE: e(first) + ' shares guides for your move here.',
    SHARE_TITLE: 'Loving the experience?',
    SHARE_SUB: 'Pass my name along. I would love to help the people you care about too.',
    SHARE_LABEL: 'Share ' + e(first),
    AGENTBAR: '<div class="av">' + (photo ? '<img src="' + e(photo) + '" alt="">' : e(initials(name))) + '</div><div><div class="nm">' + e(name) + '</div><div class="sb">' + e(sub) + '</div></div>'
      + '<div class="bb">' + btns.join('') + '</div>',
    CTA: '<h2 class="serif">Want this for your move?</h2><p>This is the hub every one of my clients gets: organized, personal, and always up to date. Let\'s talk about getting you set up.</p>'
      + '<div style="margin-top:14px"><button type="button" class="btn" data-contact>Start the conversation</button></div>',
    FOOT: e(name) + ' · <span class="serif" style="font-style:italic;color:var(--jade)">Jade Real Estate</span> · Sample data',
    LEGAL: '<p class="legal">' + e(name) + ' is a licensed real estate broker in the State of Colorado. ' + e(LEGAL_ENTITY) + '</p>',
    MODAL: modal,
    CFG: jsJson({ from: first, first, slug, api: APP, book, shareTitle: name + ' · Jade Real Estate', shareUrl, intro: 'I recommend ' + name + ' at Jade Real Estate. Here is what working with ' + first + ' looks like:' }),
  });
}

export async function handleHubDemo(parts, env, notFound) {
  const slug = decodeURIComponent(parts[1] || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 60);
  if (!slug) return page(renderGenericHubDemo(), 'public, max-age=300');
  const api = (env && env.AGENT_API) || APP;
  let j = null;
  try { const r = await fetch(api + '/api/agent-demo?slug=' + encodeURIComponent(slug)); if (r.ok) j = await r.json(); } catch (err) {}
  if (!j || !j.ok || !j.agent) return notFound();
  return page(renderAgentHubDemo(slug, j.agent, !!j.bookable), 'public, max-age=60');
}
