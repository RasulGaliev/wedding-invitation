// Wedding date: 19 July 2026, 15:00 Kazan time (UTC+3)
const weddingDate = new Date('2026-07-19T15:00:00+03:00');

function pad(n) {
  return String(n).padStart(2, '0');
}

function updateTimer() {
  const now = new Date();
  const diff = weddingDate - now;

  const msgEl = document.getElementById('countdown-msg');

  if (diff <= 0) {
    document.getElementById('days').textContent    = '00';
    document.getElementById('hours').textContent   = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    if (msgEl) msgEl.textContent = '🎉 Этот день настал! Поздравляем!';
    return;
  }

  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  document.getElementById('days').textContent    = pad(days);
  document.getElementById('hours').textContent   = pad(hours);
  document.getElementById('minutes').textContent = pad(minutes);
  document.getElementById('seconds').textContent = pad(seconds);

  if (msgEl) msgEl.textContent = '';
}

updateTimer();
setInterval(updateTimer, 1000);
