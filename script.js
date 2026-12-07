// =========================================================
// Fazil & Tajunissa — Nikkah Invitation Script
// =========================================================

const STORAGE_KEY = 'fazil_tajunissa_rsvps_v1';
const OWNER_PASSWORDS = ['FAZIL2027', '2027', 'FAZIL', 'TAJUNISSA'];
const NIKKAH_TARGET_MS = new Date('2027-01-18T11:00:00+05:30').getTime();
const RSVP_WHATSAPP_NUMBER = '971506127201';

// 1. Splash Overlay & Background Music
const splashOverlay = document.getElementById('splashOverlay');
const openInvitationBtn = document.getElementById('openInvitationBtn');
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');

function setMusicState(isPlaying) {
  if (!musicBtn) return;
  musicBtn.classList.toggle('playing', isPlaying);
}

if (openInvitationBtn && splashOverlay) {
  openInvitationBtn.addEventListener('click', () => {
    splashOverlay.classList.add('is-closing');
    splashOverlay.addEventListener(
      'transitionend',
      () => {
        splashOverlay.remove();
      },
      { once: true }
    );

    if (musicBtn) {
      musicBtn.classList.add('visible');
    }

    if (bgMusic) {
      bgMusic.volume = 0.55;
      const playPromise = bgMusic.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => setMusicState(true))
          .catch(() => setMusicState(false));
      }
    }
  });
}

if (musicBtn && bgMusic) {
  musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.volume = 0.55;
      bgMusic
        .play()
        .then(() => setMusicState(true))
        .catch(() => setMusicState(false));
    } else {
      bgMusic.pause();
      setMusicState(false);
    }
  });
}

// 2. Falling Petals Generator
(function initFlowerField() {
  const field = document.getElementById('flowerField');
  if (!field) return;

  const colors = [
    '#6d4c9c',
    '#8b6bb7',
    '#a78bfa',
    '#c4b5fd',
    '#ddd6fe',
    '#4a2c7a',
    '#ffffff',
    '#b79ced',
  ];

  const shapes = [
    // 5-petal flower
    '<svg viewBox="0 0 32 32"><g fill="currentColor"><ellipse cx="16" cy="7" rx="3.2" ry="6"/><ellipse cx="16" cy="7" rx="3.2" ry="6" transform="rotate(72 16 16)"/><ellipse cx="16" cy="7" rx="3.2" ry="6" transform="rotate(144 16 16)"/><ellipse cx="16" cy="7" rx="3.2" ry="6" transform="rotate(216 16 16)"/><ellipse cx="16" cy="7" rx="3.2" ry="6" transform="rotate(288 16 16)"/></g></svg>',
    // 6-petal daisy
    '<svg viewBox="0 0 32 32"><g fill="currentColor"><ellipse cx="16" cy="6.5" rx="2.6" ry="6"/><ellipse cx="16" cy="6.5" rx="2.6" ry="6" transform="rotate(60 16 16)"/><ellipse cx="16" cy="6.5" rx="2.6" ry="6" transform="rotate(120 16 16)"/><ellipse cx="16" cy="6.5" rx="2.6" ry="6" transform="rotate(180 16 16)"/><ellipse cx="16" cy="6.5" rx="2.6" ry="6" transform="rotate(240 16 16)"/><ellipse cx="16" cy="6.5" rx="2.6" ry="6" transform="rotate(300 16 16)"/></g></svg>',
    // Single leaf petal
    '<svg viewBox="0 0 32 32"><path d="M16 3 C23 9, 23 23, 16 29 C9 23, 9 9, 16 3 Z" fill="currentColor"/></svg>',
    // 4-petal sakura
    '<svg viewBox="0 0 32 32"><g fill="currentColor"><ellipse cx="16" cy="7" rx="3.5" ry="6.2"/><ellipse cx="16" cy="7" rx="3.5" ry="6.2" transform="rotate(90 16 16)"/><ellipse cx="16" cy="7" rx="3.5" ry="6.2" transform="rotate(180 16 16)"/><ellipse cx="16" cy="7" rx="3.5" ry="6.2" transform="rotate(270 16 16)"/></g></svg>',
  ];

  const count = 10;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'flower';

    const size = 14 + Math.random() * 18;
    const left = Math.random() * 100;
    const drift = (-80 + Math.random() * 160).toFixed(0) + 'px';
    const fallDuration = (7 + Math.random() * 11).toFixed(2) + 's';
    const delay = (-Math.random() * 14).toFixed(2) + 's';
    const spinDuration = (4 + Math.random() * 10).toFixed(2) + 's';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];

    el.style.left = `${left}%`;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.color = color;
    el.style.setProperty('--drift', drift);
    el.style.animationDuration = fallDuration;
    el.style.animationDelay = delay;
    el.innerHTML = shape;

    const svg = el.querySelector('svg');
    if (svg) {
      svg.style.animationDuration = spinDuration;
    }

    field.appendChild(el);
  }
})();

// 3. Live Countdown Timer
function updateCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const diff = Math.max(0, NIKKAH_TARGET_MS - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, '0');
  hoursEl.textContent = String(hours).padStart(2, '0');
  minsEl.textContent = String(mins).padStart(2, '0');
  secsEl.textContent = String(secs).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 4. Scroll Reveal Observer
(function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.occasion-card, .family-card, .countdown-grid, .venue-card, .rsvp-card, .section-title, .section-eyebrow, .invite-note p, .couples-img-container'
  );

  targets.forEach((el) => el.classList.add('reveal'));

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
})();

// 5. RSVP Form & LocalStorage Persistence
function getStoredRsvps() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveStoredRsvps(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

function toggleGuestCount(show) {
  const group = document.getElementById('guestCountGroup');
  if (group) {
    group.style.display = show ? 'block' : 'none';
  }
}

function submitRsvpForm(event) {
  event.preventDefault();

  const nameInput = document.getElementById('rsvpName');
  const messageInput = document.getElementById('rsvpMessage');
  const guestsSelect = document.getElementById('rsvpGuests');
  const attendEl = document.querySelector('input[name="rsvpAttend"]:checked');
  const form = document.getElementById('rsvpForm');
  const successBox = document.getElementById('rsvpSuccessBox');

  if (!nameInput || !messageInput || !form || !successBox) return;

  const name = nameInput.value.trim();
  const message = messageInput.value.trim();
  if (!name || !message) {
    if (!name) nameInput.focus();
    else messageInput.focus();
    return;
  }

  const attending = !attendEl || attendEl.value === 'accept';
  const guests = attending && guestsSelect ? guestsSelect.value : '0';

  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name,
    attending,
    guests,
    message,
    createdAt: new Date().toISOString(),
  };

  const list = getStoredRsvps();
  list.unshift(entry);
  saveStoredRsvps(list);

  const waLines = [
    'Assalamu Alaikum!',
    "RSVP for Fazil & Tajunissa's Nikkah (18 Jan 2027)",
    '',
    `Name: ${name}`,
    `Response: ${attending ? 'Joyfully Accepting' : 'Regretfully Declining'}`,
  ];
  if (attending) {
    waLines.push(`Guests: ${guests} Person(s)`);
  }
  waLines.push(`Message & Wishes: ${message}`);

  const waUrl = `https://wa.me/${RSVP_WHATSAPP_NUMBER}?text=${encodeURIComponent(waLines.join('\n'))}`;
  const waLink = document.getElementById('rsvpWhatsappLink');
  if (waLink) {
    waLink.href = waUrl;
  }

  form.hidden = true;
  successBox.hidden = false;

  window.open(waUrl, '_blank', 'noopener,noreferrer');

  const ownerView = document.getElementById('ownerRsvpView');
  if (ownerView && ownerView.style.display !== 'none') {
    renderOwnerRsvps();
  }
}

function resetRsvpForm() {
  const form = document.getElementById('rsvpForm');
  const successBox = document.getElementById('rsvpSuccessBox');
  if (!form || !successBox) return;

  form.reset();
  toggleGuestCount(true);
  successBox.hidden = true;
  form.hidden = false;
}

// 6. Owner Access Modal & Dashboard
function openWishesUnlockModal() {
  const modal = document.getElementById('wishesPassModal');
  const input = document.getElementById('wishesPassInput');
  const err = document.getElementById('ownerPassError');
  if (!modal) return;

  if (err) err.hidden = true;
  if (input) input.value = '';
  modal.classList.add('is-open');
  if (input) input.focus();
}

function closeWishesUnlockModal() {
  const modal = document.getElementById('wishesPassModal');
  if (modal) modal.classList.remove('is-open');
}

function verifyWishesPassword() {
  const input = document.getElementById('wishesPassInput');
  const err = document.getElementById('ownerPassError');
  if (!input) return;

  const val = input.value.trim().toUpperCase();
  if (OWNER_PASSWORDS.includes(val)) {
    closeWishesUnlockModal();
    const lockCard = document.getElementById('wishesLockCard');
    const ownerView = document.getElementById('ownerRsvpView');
    if (lockCard) lockCard.style.display = 'none';
    if (ownerView) ownerView.style.display = 'block';
    renderOwnerRsvps();
  } else if (err) {
    err.hidden = false;
  }
}

function relockWishes() {
  const lockCard = document.getElementById('wishesLockCard');
  const ownerView = document.getElementById('ownerRsvpView');
  if (ownerView) ownerView.style.display = 'none';
  if (lockCard) lockCard.style.display = 'block';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderOwnerRsvps() {
  const list = getStoredRsvps();
  const container = document.getElementById('rsvpListContainer');
  const totalEl = document.getElementById('statTotalRsvps');
  const accEl = document.getElementById('statAccepted');
  const decEl = document.getElementById('statDeclined');
  const guestsEl = document.getElementById('statTotalGuests');

  const accepted = list.filter((item) => item.attending);
  const declined = list.filter((item) => !item.attending);
  const totalGuests = accepted.reduce((sum, item) => {
    const n = parseInt(item.guests, 10);
    return sum + (Number.isNaN(n) ? 5 : n);
  }, 0);

  if (totalEl) totalEl.textContent = String(list.length);
  if (accEl) accEl.textContent = String(accepted.length);
  if (decEl) decEl.textContent = String(declined.length);
  if (guestsEl) guestsEl.textContent = String(totalGuests);

  if (!container) return;
  if (list.length === 0) {
    container.innerHTML =
      '<p style="text-align:center;color:var(--muted);font-style:italic;padding:16px 0;">No RSVPs recorded yet.</p>';
    return;
  }

  container.innerHTML = list
    .map(
      (item) => `
      <div class="rsvp-item-card">
        <div class="rsvp-item-head">
          <strong class="rsvp-item-name">${escapeHtml(item.name)}</strong>
          <span class="rsvp-item-badge">${
            item.attending ? `Accepting · ${escapeHtml(item.guests)} Guest(s)` : 'Declined'
          }</span>
        </div>
        <p class="rsvp-item-msg">&ldquo;${escapeHtml(item.message)}&rdquo;</p>
        <div class="rsvp-item-foot">
          <span>${new Date(item.createdAt).toLocaleDateString()}</span>
          <button type="button" class="rsvp-delete-btn" onclick="deleteRsvp('${escapeHtml(item.id)}')">Delete</button>
        </div>
      </div>`
    )
    .join('');
}

function deleteRsvp(id) {
  const next = getStoredRsvps().filter((item) => item.id !== id);
  saveStoredRsvps(next);
  renderOwnerRsvps();
}

function exportRsvpsCsv() {
  const list = getStoredRsvps();
  const rows = [['Name', 'Status', 'Guests', 'Message', 'Date']];
  list.forEach((item) => {
    rows.push([
      `"${String(item.name).replace(/"/g, '""')}"`,
      item.attending ? 'Accepted' : 'Declined',
      item.guests,
      `"${String(item.message).replace(/"/g, '""')}"`,
      item.createdAt,
    ]);
  });

  const csv = rows.map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'fazil-tajunissa-rsvps.csv';
  link.click();
  URL.revokeObjectURL(url);
}

// Enter key support in owner password modal
const wishesPassInput = document.getElementById('wishesPassInput');
if (wishesPassInput) {
  wishesPassInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      verifyWishesPassword();
    }
  });
}
