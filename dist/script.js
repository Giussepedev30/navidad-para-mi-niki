(() => {
  const target = new Date('2026-12-25T00:00:00-05:00').getTime();
  const unlockAt = target - 5 * 60 * 1000;
  const ids = ['days', 'hours', 'minutes', 'seconds'];
  const pad = (number, digits = 2) => String(number).padStart(digits, '0');
  const surprise = document.getElementById('christmas-surprise');
  const snow = document.getElementById('snow');
  const canvas = document.getElementById('fireworks');
  const ctx = canvas.getContext('2d');
  let fireworkTimer;
  let celebrationShown = false;

  function makeSnow() {
    const fragment = document.createDocumentFragment();
    const amount = matchMedia('(max-width: 650px)').matches ? 36 : 68;
    for (let i = 0; i < amount; i++) {
      const flake = document.createElement('span');
      flake.className = 'flake';
      const size = 2 + Math.random() * 5;
      flake.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;--drift:${-90 + Math.random() * 180}px;animation-duration:${7 + Math.random() * 11}s;animation-delay:${-Math.random() * 17}s;`;
      fragment.appendChild(flake);
    }
    snow.appendChild(fragment);
  }

  function updateCountdown() {
    const now = Date.now();
    document.body.classList.toggle('locked', now < unlockAt);
    const difference = target - now;
    if (difference <= 0) {
      ids.forEach((id) => (document.getElementById(id).textContent = id === 'days' ? '000' : '00'));
      document.getElementById('countdown-title').textContent = '¡Feliz Navidad, mi Niki! ❤️🎄';
      document.getElementById('countdown-copy').textContent = 'Te quiero muchísimo.';
      if (!celebrationShown) activateChristmas();
      return;
    }
    const seconds = Math.floor(difference / 1000);
    const values = [Math.floor(seconds / 86400), Math.floor((seconds % 86400) / 3600), Math.floor((seconds % 3600) / 60), seconds % 60];
    values.forEach((value, index) => (document.getElementById(ids[index]).textContent = pad(value, index === 0 ? 3 : 2)));
  }

  function resizeCanvas() { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
  function burst() {
    const x = innerWidth * (.18 + Math.random() * .64); const y = innerHeight * (.16 + Math.random() * .42);
    const colors = ['#f7d174', '#fef8e9', '#e75770', '#82bf9b'];
    const particles = Array.from({ length: 52 }, (_, i) => ({ x, y, vx: Math.cos(i / 52 * Math.PI * 2) * (1.6 + Math.random() * 4.6), vy: Math.sin(i / 52 * Math.PI * 2) * (1.6 + Math.random() * 4.6), life: 1, color: colors[i % colors.length] }));
    function draw() {
      ctx.clearRect(0, 0, innerWidth, innerHeight); let active = false;
      particles.forEach(p => { if (p.life <= 0) return; active = true; p.x += p.vx; p.y += p.vy; p.vy += .025; p.life -= .017; ctx.globalAlpha = Math.max(p.life, 0); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill(); });
      ctx.globalAlpha = 1; if (active) requestAnimationFrame(draw);
    } draw();
  }
  function activateChristmas() {
    if (!surprise.hidden) return;
    celebrationShown = true;
    surprise.hidden = false; resizeCanvas(); burst(); setTimeout(burst, 480); setTimeout(burst, 960); fireworkTimer = setInterval(burst, 2400);
  }
  function closeSurprise(event) { if (event.target === surprise) { surprise.hidden = true; clearInterval(fireworkTimer); ctx.clearRect(0, 0, innerWidth, innerHeight); } }

  document.getElementById('envelope').addEventListener('click', function () { this.classList.add('open'); this.setAttribute('aria-expanded', 'true'); const letter = document.getElementById('letter-panel'); letter.hidden = false; setTimeout(() => letter.scrollIntoView({ behavior: 'smooth', block: 'center' }), 180); });
  const lightbox = document.getElementById('lightbox');
  document.querySelectorAll('.image-trigger').forEach(button => button.addEventListener('click', () => { const image = lightbox.querySelector('img'); image.src = button.dataset.image; image.alt = button.querySelector('img').alt; lightbox.querySelector('p').textContent = button.dataset.caption; lightbox.hidden = false; document.body.style.overflow = 'hidden'; }));
  function closeLightbox() { lightbox.hidden = true; document.body.style.overflow = ''; }
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); }); document.querySelector('.close-lightbox').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeLightbox(); if (!surprise.hidden) closeSurprise({ target: surprise }); } });
  surprise.addEventListener('click', closeSurprise); addEventListener('resize', resizeCanvas);
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 }); document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
  makeSnow(); updateCountdown(); setInterval(updateCountdown, 1000);
})();
