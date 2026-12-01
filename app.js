'use strict';
(() => {
 const cfg = window.INFS1_CONFIG || {};
 const ticker = String(cfg.ticker || 'INFS1').replace(/^\$/, '');
 const rawCA = String(cfg.contractAddress || '').trim();
 const validCA = /^0x[a-fA-F0-9]{40}$/.test(rawCA);
 const displayCA = validCA ? rawCA : 'Coming Soon..';
 const $$ = (s) => [...document.querySelectorAll(s)];
 $$('[data-ticker]').forEach(el => el.textContent = '$' + ticker);
 $$('[data-ca]').forEach(el => { el.textContent = displayCA; el.title = displayCA; });
 $$('[data-supply]').forEach(el => el.textContent = cfg.supply || '1,000,000,000 (1B)');
 $$('[data-tax]').forEach(el => el.textContent = cfg.tax || '0%');
 const toast = document.querySelector('.toast'); let toastTimer;
 const notify = (msg) => { clearTimeout(toastTimer); toast.textContent = msg; toast.hidden = false; toastTimer = setTimeout(() => { toast.hidden = true; }, 3500); };
 const safeUrl = (value) => { try { const u = new URL(value); return u.protocol === 'https:' ? u.href : ''; } catch { return ''; } };
 const open = (url) => window.open(url, '_blank', 'noopener,noreferrer');
 const copyText = async (value) => {
   if (navigator.clipboard && window.isSecureContext) { try { await navigator.clipboard.writeText(value); return true; } catch {} }
   const input = document.createElement('textarea'); input.value = value; input.setAttribute('readonly',''); input.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.append(input); input.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} input.remove(); return ok;
 };
 $$('[data-copy]').forEach(button => button.addEventListener('click', async () => {
   const ok = await copyText(displayCA);
   notify(ok ? (validCA ? 'Contract address copied.' : 'Copied: Coming Soon.. (no contract published yet)') : 'Clipboard unavailable. Select the address to copy it manually.');
 }));
 $$('[data-buy]').forEach(button => button.addEventListener('click', () => {
   if (!validCA) { notify('Not live yet — the contract address will be announced here.'); return; }
   open(safeUrl(cfg.buyUrl) || `https://app.uniswap.org/swap?chain=mainnet&inputCurrency=ETH&outputCurrency=${encodeURIComponent(rawCA)}`);
 }));
 $$('[data-social]').forEach(button => button.addEventListener('click', () => {
   const isX = button.dataset.social === 'x'; const url = safeUrl(isX ? cfg.xUrl : cfg.telegramUrl);
   if (url) open(url); else notify(`${isX ? 'X' : 'Telegram'} community link coming soon.`);
 }));
 const dialog = document.getElementById('origin-dialog'); const originLink = document.querySelector('[data-origin-link]');
 originLink.href = safeUrl(cfg.originUrl) || 'https://www.fortnite.com/';
 $$('[data-origin]').forEach(el => el.addEventListener('click', () => dialog.showModal()));
 $$('[data-close]').forEach(el => el.addEventListener('click', () => dialog.close()));
 dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
 const toggle = document.querySelector('.menu-toggle'), nav = document.getElementById('nav');
 const closeNav = () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Open navigation'); };
 toggle.addEventListener('click', () => { const state = nav.classList.toggle('is-open'); toggle.setAttribute('aria-expanded',String(state)); toggle.setAttribute('aria-label',state?'Close navigation':'Open navigation'); });
 const links = $$('.nav-link');
 const activate = (id) => links.forEach(a => { const selected = a.getAttribute('href') === '#' + id; a.classList.toggle('active', selected); if (selected) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); });
 links.forEach(a => a.addEventListener('click', () => { activate(a.hash.slice(1)); closeNav(); }));
 let pending = false; const update = () => { pending = false; const threshold = window.innerHeight * .30 + document.querySelector('.site-header').offsetHeight; let active = 'home'; for (const id of ['home','origin','utility','tokenomics']) if (document.getElementById(id).getBoundingClientRect().top <= threshold) active = id; if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) active = 'tokenomics'; activate(active); };
 window.addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(update); } }, {passive:true});
 window.addEventListener('resize', () => { if (window.innerWidth > 700) closeNav(); update(); });
 document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });
 update();
})();
