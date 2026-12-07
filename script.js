// =========================================================
// Fazil & Tajunissa — Nikkah Invitation Script
// =========================================================

const NIKKAH_TARGET_MS = new Date('2027-01-18T11:00:00+05:30').getTime();
const RSVP_WHATSAPP_NUMBER = '971506127201';

// 1. Splash Overlay & YouTube Background Music (rCiyNdXVRss)
const splashOverlay = document.getElementById('splashOverlay');
const openInvitationBtn = document.getElementById('openInvitationBtn');
const musicBtn = document.getElementById('musicBtn');
const YT_VIDEO_ID = 'rCiyNdXVRss';

let ytPlayer = null;
let ytReady = false;
let wantAutoPlay = true;
let userInteracted = false;

function setMusicState(isPlaying) {
  if (!musicBtn) return;
  musicBtn.classList.toggle('playing', isPlaying);
}

function startBackgroundMusic() {
  wantAutoPlay = true;
  if (ytReady && ytPlayer && typeof ytPlayer.playVideo === 'function') {
    try {
      ytPlayer.unMute();
      ytPlayer.setVolume(65);
      ytPlayer.playVideo();
      setMusicState(true);
    } catch {
      setMusicState(false);
    }
  }
}

function unlockAudioOnFirstGesture() {
  if (userInteracted) return;
  userInteracted = true;
  if (wantAutoPlay) {
    startBackgroundMusic();
  }
}

['pointerdown', 'touchstart', 'click', 'keydown'].forEach((evt) => {
  document.addEventListener(evt, unlockAudioOnFirstGesture, { once: true, passive: true });
});

window.onYouTubeIframeAPIReady = function () {
  if (!window.YT || !window.YT.Player) return;
  ytPlayer = new window.YT.Player('ytMusicPlayer', {
    height: '1',
    width: '1',
    videoId: YT_VIDEO_ID,
    playerVars: {
      autoplay: 1,
      loop: 1,
      playlist: YT_VIDEO_ID,
      controls: 0,
      disablekb: 1,
      fs: 0,
      modestbranding: 1,
      playsinline: 1,
    },
    events: {
      onReady: () => {
        ytReady = true;
        if (wantAutoPlay) {
          try {
            ytPlayer.unMute();
            ytPlayer.setVolume(65);
            ytPlayer.playVideo();
          } catch {
            // Fallback: start muted so it's ready to unmute on first tap
            ytPlayer.mute();
            ytPlayer.playVideo();
          }
        }
      },
      onStateChange: (event) => {
        if (!window.YT) return;
        if (event.data === window.YT.PlayerState.PLAYING) {
          setMusicState(true);
        } else if (
          event.data === window.YT.PlayerState.PAUSED ||
          event.data === window.YT.PlayerState.CUED
        ) {
          setMusicState(false);
        } else if (event.data === window.YT.PlayerState.ENDED) {
          ytPlayer.playVideo();
        }
      },
    },
  });
};

if (window.YT && window.YT.Player && !ytPlayer) {
  window.onYouTubeIframeAPIReady();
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

    startBackgroundMusic();
  });
}

if (musicBtn) {
  musicBtn.addEventListener('click', () => {
    if (!ytReady || !ytPlayer) return;
    const state = typeof ytPlayer.getPlayerState === 'function' ? ytPlayer.getPlayerState() : -1;
    if (window.YT && state === window.YT.PlayerState.PLAYING) {
      ytPlayer.pauseVideo();
      setMusicState(false);
    } else {
      startBackgroundMusic();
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

// 5. RSVP Form (WhatsApp Only)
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
