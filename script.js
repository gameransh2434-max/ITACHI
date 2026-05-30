// =====================================================
//  ITACHI website — © MADARAX Development™
// =====================================================

// ----- year -----
document.getElementById('yr').textContent = new Date().getFullYear();

// ----- mobile nav -----
const burger = document.getElementById('navBurger');
const nav = document.querySelector('.nav');
if (burger) burger.addEventListener('click', () => nav.classList.toggle('open'));

// ----- invite button -----
const BOT_ID = '1485213384029765693'; // ITACHI bot client ID
const inviteBtn = document.getElementById('inviteBtn');
if (inviteBtn) {
  inviteBtn.href = `https://discord.com/oauth2/authorize?client_id=${BOT_ID}&permissions=8&scope=bot+applications.commands`;
  inviteBtn.target = '_blank';
  inviteBtn.rel = 'noopener';
}

// ----- copy bot ID -----
const copyBtn = document.getElementById('copyId');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(BOT_ID);
      copyBtn.textContent = 'Copied!';
      setTimeout(() => (copyBtn.textContent = 'Copy'), 1500);
    } catch (_) {}
  });
}

// ----- bot online/offline check -----
//
// To enable a real online check, run the bot — its Flask keep-alive
// listens on /  ( http://YOUR-HOST:19346/ ).  Set BOT_STATUS_URL to that
// public URL and the page will turn the indicator green when reachable.
//
// Leave BOT_STATUS_URL blank to keep a static "Online" badge.
const BOT_STATUS_URL = '';

const dot   = document.getElementById('botStatusDot');
const badge = document.getElementById('botStatusBadge');
const text  = document.getElementById('botStatusText');
const ping  = document.getElementById('botPing');

function setStatus(online, ms) {
  if (!dot || !badge || !text) return;
  dot.classList.toggle('online',  online);
  dot.classList.toggle('offline', !online);
  badge.classList.toggle('online',  online);
  badge.classList.toggle('offline', !online);
  text.textContent = online ? 'Online' : 'Offline';
  if (ping) ping.textContent = (online && ms != null) ? `(${ms} ms)` : '';
}

async function checkBot() {
  if (!BOT_STATUS_URL) {
    // Optimistic — assume online when no probe URL is configured
    setStatus(true);
    return;
  }
  const start = performance.now();
  try {
    await fetch(BOT_STATUS_URL, { mode: 'no-cors', cache: 'no-store' });
    setStatus(true, Math.round(performance.now() - start));
  } catch (_) {
    setStatus(false);
  }
}
checkBot();
setInterval(checkBot, 30_000);

// ----- bot avatar -----
//
// Discord doesn't expose avatars without an API token, so we let
// users drop their own picture in by editing this URL.  Replace
// the line below with a CDN link to your bot's avatar image.
const BOT_AVATAR_URL = ''; // e.g. 'https://cdn.discordapp.com/avatars/<id>/<hash>.png?size=512'
const avatarEl = document.getElementById('botAvatar');
if (avatarEl && BOT_AVATAR_URL) avatarEl.src = BOT_AVATAR_URL;

// ----- soft glow on cards -----
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

// ----- fade-in on scroll -----
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = 1;
      e.target.style.transform = 'translateY(0)';
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .metric, .cmd-cat, .stat, .bot-card').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  io.observe(el);
});
