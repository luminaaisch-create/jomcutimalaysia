/* ============================================================
   JOM CUTI — SITE LOGIC
   You shouldn't need to edit this file. To change text, photos,
   prices, or the advertisement, edit js/content.js instead.
   ============================================================ */

(function () {
  const C = SITE_CONTENT;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => root.querySelectorAll(sel);

  /* ---------- helper: try to load a photo, fall back to emoji ---------- */
  function attachPhoto(imgEl, path) {
    if (!path) return; // no photo configured — emoji fallback stays visible
    const testImg = new Image();
    testImg.onload = () => { imgEl.src = 'images/' + path; imgEl.classList.add('loaded'); };
    testImg.onerror = () => { /* file not found yet — keep emoji fallback */ };
    testImg.src = 'images/' + path;
  }

  /* ---------- business info ---------- */
  $$('.js-business-name').forEach(el => el.textContent = C.business.name);
  $$('.js-whatsapp-display').forEach(el => el.textContent = '+' + C.business.whatsapp.replace(/(\d{2})(\d{2})(\d{3})(\d{4})/, '$1 $2-$3 $4'));
  $$('.js-whatsapp-link').forEach(el => el.href = 'https://wa.me/' + C.business.whatsapp);
  $$('.js-email-display').forEach(el => el.textContent = C.business.email);
  $$('.js-email-link').forEach(el => el.href = 'mailto:' + C.business.email);
  const igLink = $('#igLink'); if (igLink) igLink.href = C.business.instagramUrl;
  const fbLink = $('#fbLink'); if (fbLink) fbLink.href = C.business.facebookUrl;

  /* ---------- hero ---------- */
  const heroEyebrow = $('#heroEyebrow'); if (heroEyebrow) heroEyebrow.textContent = C.hero.eyebrow;
  const heroTitle = $('#heroTitle');
  if (heroTitle) heroTitle.innerHTML = `${C.hero.titleLine1}<br><span class="hl">${C.hero.titleLine2}</span>`;
  const heroText = $('#heroText'); if (heroText) heroText.textContent = C.hero.text;
  const heroStats = $('#heroStats');
  if (heroStats) {
    heroStats.innerHTML = C.hero.stats.map(s => `
      <div class="hero-stat"><b>${s.value}</b><span>${s.label}</span></div>
    `).join('');
  }
  // hero stamp cards: first 3 destinations
  const heroVisual = $('#heroVisual');
  if (heroVisual) {
    const picks = C.destinations.slice(0, 3);
    const positions = ['sc1', 'sc2', 'sc3'];
    heroVisual.innerHTML = picks.map((d, i) => `
      <div class="stamp-card ${positions[i]}">
        <div class="stamp-badge">${d.name.slice(0, 3).toUpperCase()}<br>VISIT</div>
        <div class="photo" style="background:${d.emojiBg};">
          <img alt="${d.name}">
          <div class="emoji-fallback">${d.emoji}</div>
        </div>
        <div class="place">${d.name}</div>
        <div class="from">${d.price}</div>
      </div>
    `).join('');
    picks.forEach((d, i) => {
      const img = heroVisual.querySelectorAll('.photo img')[i];
      attachPhoto(img, d.image);
    });
  }

  /* ---------- advertisement banner ---------- */
  const adSection = $('#adBanner');
  if (adSection) {
    if (!C.advertisement || !C.advertisement.enabled) {
      adSection.style.display = 'none';
    } else {
      const ad = C.advertisement;
      adSection.innerHTML = `
        <div class="ad-card reveal in">
          <img class="ad-image" id="adImage" alt="">
          <div>
            <span class="ad-eyebrow">${ad.eyebrow}</span>
            <div class="ad-headline">${ad.headline}</div>
            <p class="ad-text">${ad.text}</p>
          </div>
          <a href="${ad.buttonLink}" class="btn btn-primary ad-btn">${ad.buttonText}</a>
        </div>
      `;
      if (ad.image) attachPhoto($('#adImage'), ad.image);
      else $('#adImage').remove();
    }
  }

  /* ---------- destinations grid ---------- */
  const destGrid = $('#destGrid');
  if (destGrid) {
    destGrid.innerHTML = C.destinations.map(d => `
      <div class="dest-card reveal">
        <div class="dest-ribbon">${d.category}</div>
        <div class="dest-photo" style="background:${d.emojiBg};">
          <img alt="${d.name}">
          <div class="emoji-fallback">${d.emoji}</div>
        </div>
        <div class="dest-body">
          <div class="dest-name">${d.name}</div>
          <p class="dest-desc">${d.blurb}</p>
          <div class="dest-foot"><span class="dest-price">${d.price}</span><span class="dest-link">Explore →</span></div>
        </div>
      </div>
    `).join('');
    C.destinations.forEach((d, i) => {
      const img = destGrid.querySelectorAll('.dest-photo img')[i];
      attachPhoto(img, d.image);
    });
  }

  /* ---------- map chips (built from destinations) ---------- */
  const mapChipRow = $('#mapChipRow');
  if (mapChipRow) {
    mapChipRow.innerHTML = C.destinations.map((d, i) => `
      <button class="map-chip ${i === 0 ? 'active' : ''}" data-loc="${d.mapQuery}">${d.name}</button>
    `).join('');
    const first = C.destinations[0];
    if (first) {
      $('#mapFrame').src = `https://www.google.com/maps?q=${encodeURIComponent(first.mapQuery)}&output=embed`;
      $('#mapCaptionText').textContent = `Showing: ${first.mapQuery}`;
      $('#mapDirectionsLink').href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(first.mapQuery)}`;
    }
  }
  mapChipRow?.addEventListener('click', (e) => {
    const chip = e.target.closest('.map-chip');
    if (!chip) return;
    mapChipRow.querySelectorAll('.map-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const loc = chip.dataset.loc;
    $('#mapFrame').src = `https://www.google.com/maps?q=${encodeURIComponent(loc)}&output=embed`;
    $('#mapCaptionText').textContent = `Showing: ${loc}`;
    $('#mapDirectionsLink').href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc)}`;
  });

  /* ---------- packages ---------- */
  const pkgGrid = $('#pkgGrid');
  if (pkgGrid) {
    pkgGrid.innerHTML = C.packages.map(p => `
      <div class="pkg-card reveal">
        <div class="pkg-days">${p.days}</div>
        <div class="pkg-name">${p.name}</div>
        <ul class="pkg-includes">${p.includes.map(i => `<li>${i}</li>`).join('')}</ul>
        <div class="pkg-price">${p.price} <span>/ pax</span></div>
      </div>
    `).join('');
  }

  /* ---------- why us ---------- */
  const whyGrid = $('#whyGrid');
  if (whyGrid) {
    whyGrid.innerHTML = C.why.map(w => `
      <div class="why-card reveal">
        <div class="why-icon">${w.icon}</div>
        <h4>${w.title}</h4>
        <p>${w.text}</p>
      </div>
    `).join('');
  }

  /* ---------- testimonials ---------- */
  const testGrid = $('#testGrid');
  if (testGrid) {
    testGrid.innerHTML = C.testimonials.map(t => `
      <div class="test-card reveal">
        <div class="test-stars">★★★★★</div>
        <p class="test-quote">"${t.quote}"</p>
        <div class="test-who">
          <div class="test-avatar">${t.initials}</div>
          <div><div class="test-name">${t.name}</div><div class="test-trip">${t.trip}</div></div>
        </div>
      </div>
    `).join('');
  }

  /* ---------- destination dropdown in booking form ---------- */
  const destSelect = $('#destInterest');
  if (destSelect) {
    destSelect.innerHTML = '<option value="">Select a destination</option>' +
      C.destinations.map(d => `<option>${d.name}</option>`).join('') +
      '<option>Not sure yet — please advise</option>';
  }

  /* ---------- mobile menu ---------- */
  const burger = $('#burgerBtn');
  const mobileMenu = $('#mobileMenu');
  burger?.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  /* ---------- scroll reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); } });
  }, { threshold: 0.12 });
  // observe reveal elements, including ones just rendered above
  document.addEventListener('DOMContentLoaded', observeReveals);
  observeReveals();
  function observeReveals() { $$('.reveal').forEach(el => io.observe(el)); }

  /* ---------- booking form: real calendar + validation ---------- */
  const departInput = $('#departDate');
  const returnInput = $('#returnDate');
  const datesGroup = $('[data-field="dates"]');
  const nightsNote = $('#nightsNote');
  const todayStr = new Date().toISOString().split('T')[0];
  if (departInput && returnInput) {
    departInput.min = todayStr;
    returnInput.min = todayStr;
  }

  function fmtDate(str) {
    if (!str) return '';
    const d = new Date(str + 'T00:00:00');
    return d.toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function updateDatesNote() {
    datesGroup.classList.remove('err');
    nightsNote.classList.remove('err');

    if (departInput.value) {
      const nextDay = new Date(departInput.value + 'T00:00:00');
      nextDay.setDate(nextDay.getDate() + 1);
      returnInput.min = nextDay.toISOString().split('T')[0];
    } else {
      returnInput.min = todayStr;
    }

    if (!departInput.value || !returnInput.value) { nightsNote.textContent = ''; return true; }

    const depart = new Date(departInput.value + 'T00:00:00');
    const back = new Date(returnInput.value + 'T00:00:00');
    const nights = Math.round((back - depart) / 86400000);

    if (nights <= 0) {
      datesGroup.classList.add('err');
      nightsNote.classList.add('err');
      nightsNote.textContent = 'Return date must be after the departure date.';
      return false;
    }
    nightsNote.textContent = `${nights} night${nights > 1 ? 's' : ''} · ${fmtDate(departInput.value)} → ${fmtDate(returnInput.value)}`;
    return true;
  }
  departInput?.addEventListener('change', updateDatesNote);
  returnInput?.addEventListener('change', updateDatesNote);

  const form = $('#bookingForm');
  const formMsg = $('#formMsg');
  form?.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!updateDatesNote()) {
      formMsg.style.display = 'block';
      formMsg.style.color = '#FF9B85';
      formMsg.textContent = 'Please check your travel dates.';
      return;
    }

    const fullName = $('#fullName').value.trim();
    const paxCount = $('#paxCount').value.trim();
    const destInterest = $('#destInterest').value;
    const contactNum = $('#contactNum').value.trim();
    const dateRange = departInput.value && returnInput.value
      ? `${fmtDate(departInput.value)} to ${fmtDate(returnInput.value)}`
      : '-';

    const message =
`Hi ${C.business.name}! I'd like to plan a trip.
Name: ${fullName}
Travelers: ${paxCount}
Destination: ${destInterest}
Travel Dates: ${dateRange}
Contact Number: ${contactNum}`;

    const waUrl = `https://wa.me/${C.business.whatsapp}?text=` + encodeURIComponent(message);
    formMsg.style.display = 'block';
    formMsg.style.color = 'var(--gold)';
    formMsg.textContent = 'Opening WhatsApp to send your request…';
    window.open(waUrl, '_blank');
  });
})();
