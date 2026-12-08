/* Guest access entry flow for the public Virtual FMT Museum.
   This is a client-side access choice, not authentication or authorization. */
(function () {
  'use strict';
  const gate = document.getElementById('guest-gate');
  const enter = document.getElementById('enter-as-guest');
  const status = document.getElementById('access-label');
  const infoButton = document.getElementById('guest-info-button');
  const infoModal = document.getElementById('guest-info-modal');
  if (!gate || !enter) return;

  const KEY = 'gmcb_fmt_guest_session_v1';
  function hasGuestSession() {
    try { return sessionStorage.getItem(KEY) === 'active'; }
    catch (_) { return false; }
  }
  function enterGuestMode() {
    try { sessionStorage.setItem(KEY, 'active'); } catch (_) { /* private browsing may block storage */ }
    gate.classList.add('is-hidden');
    gate.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('guest-gate-open');
    if (status) status.textContent = 'Guest access';
  }
  function showGate() {
    gate.classList.remove('is-hidden');
    gate.setAttribute('aria-hidden', 'false');
    document.body.classList.add('guest-gate-open');
  }
  function closeInfo() {
    if (!infoModal) return;
    infoModal.classList.remove('open');
    infoModal.setAttribute('aria-hidden', 'true');
  }
  function openInfo() {
    if (!infoModal) return;
    infoModal.classList.add('open');
    infoModal.setAttribute('aria-hidden', 'false');
    const close = infoModal.querySelector('[data-guest-close]');
    if (close) close.focus();
  }

  if (hasGuestSession()) {
    gate.classList.add('is-hidden');
    gate.setAttribute('aria-hidden', 'true');
  } else {
    showGate();
  }
  enter.addEventListener('click', enterGuestMode);
  if (infoButton) infoButton.addEventListener('click', openInfo);
  if (infoModal) infoModal.querySelectorAll('[data-guest-close]').forEach(el => el.addEventListener('click', closeInfo));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeInfo();
  });
})();
