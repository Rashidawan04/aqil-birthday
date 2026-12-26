(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  // Counts down to the next 27 December; on the birthday it celebrates all day.
  const countdown = document.getElementById('countdown');
  const note = document.getElementById('countdownNote');
  function updateCountdown() {
    if (!countdown) return;
    const now = new Date();
    let target = new Date(now.getFullYear(), 11, 27, 0, 0, 0);
    if (now > new Date(now.getFullYear(), 11, 27, 23, 59, 59)) target = new Date(now.getFullYear() + 1, 11, 27, 0, 0, 0);
    const birthdayStart = new Date(now.getFullYear(), 11, 27, 0, 0, 0);
    const birthdayEnd = new Date(now.getFullYear(), 11, 28, 0, 0, 0);
    if (now >= birthdayStart && now < birthdayEnd) {
      countdown.innerHTML = '<div class="today-message">IT’S YOUR DAY ✨</div>';
      if (note) note.textContent = 'The world is celebrating you today, Aqil!';
      return;
    }
    const diff = Math.max(0, target - now);
    const values = [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60];
    countdown.querySelectorAll('strong').forEach((el, i) => el.textContent = String(values[i]).padStart(2, '0'));
  }
  updateCountdown(); setInterval(updateCountdown, 1000);

  function celebrate(amount = 100) {
    const symbols = ['✦', '✧', '•'];
    for (let i = 0; i < amount; i++) {
      const bit = document.createElement('i');
      bit.className = 'confetti' + (Math.random() > .65 ? ' round' : '');
      bit.textContent = Math.random() > .82 ? symbols[Math.floor(Math.random() * symbols.length)] : '';
      bit.style.left = Math.random() * 100 + 'vw';
      bit.style.background = ['#e8c77b', '#a979d1', '#f4e5bd', '#7650a0', '#fff'][Math.floor(Math.random() * 5)];
      bit.style.color = '#e8c77b';
      bit.style.setProperty('--drift', (Math.random() * 220 - 110) + 'px');
      bit.style.animationDuration = (3 + Math.random() * 3) + 's';
      bit.style.animationDelay = (Math.random() * .7) + 's';
      document.body.appendChild(bit);
      setTimeout(() => bit.remove(), 7000);
    }
  }
  document.getElementById('celebrateBtn')?.addEventListener('click', () => celebrate(125));
  document.getElementById('finalCelebrate')?.addEventListener('click', () => celebrate(180));

  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const image = lightbox.querySelector('img');
    const caption = lightbox.querySelector('p');
    document.querySelectorAll('.memory-card').forEach(card => card.addEventListener('click', () => {
      image.src = card.dataset.photo;
      caption.textContent = card.dataset.caption || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    }));
    const close = () => { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); };
    lightbox.querySelector('.lightbox-close').addEventListener('click', close);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
})();