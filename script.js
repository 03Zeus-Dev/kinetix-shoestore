/* ============================================
   KINETIX — script.js
   Each block below does ONE job. Read the comments
   top to bottom — that's the lesson.
============================================ */

/* ---------- 1. Mobile nav toggle ---------- */
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  nav.classList.toggle('is-open');
});

// Close the mobile menu automatically when a link is tapped
nav.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', () => nav.classList.remove('is-open'));
});


/* ---------- 2. Header background on scroll ----------
   We do NOT listen to the "scroll" event directly — that
   fires dozens of times per second and forces the browser
   to recalculate layout on every tick. Instead we watch a
   tiny invisible "sentinel" element near the top of the
   page with IntersectionObserver. The browser tells us,
   cheaply, the moment it leaves the viewport. */
const header = document.getElementById('header');
const sentinel = document.getElementById('sentinel');

const headerObserver = new IntersectionObserver(
  ([entry]) => {
    header.classList.toggle('is-scrolled', !entry.isIntersecting);
  },
  { threshold: 0 }
);
headerObserver.observe(sentinel);


/* ---------- 3. Scroll-reveal for sections and cards ----------
   Every element with class "reveal" starts hidden (see CSS).
   The observer adds "is-visible" once it scrolls into view,
   which triggers the CSS transition. Once revealed, we stop
   watching it — no point spending cycles on something that's
   already on screen. */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));


/* ---------- 4. 3D tilt on product cards ----------
   On every mouse move over a card we work out how far the
   cursor is from the card's center, as a -1 to 1 ratio, then
   turn that ratio into a small rotation. Moving the mouse to
   the top tilts the card "back"; moving to the right tilts
   it toward the viewer on that side. */
const cards = document.querySelectorAll('.card');

cards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ratioX = (x / rect.width - 0.5) * 2;   // -1 (left) to 1 (right)
    const ratioY = (y / rect.height - 0.5) * 2;  // -1 (top) to 1 (bottom)

    const maxTilt = 8; // degrees — keep it subtle
    card.style.transform =
      `perspective(600px) rotateX(${-ratioY * maxTilt}deg) rotateY(${ratioX * maxTilt}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg)';
  });
});


/* ---------- 5. Add to cart ----------
   This is intentionally simple: a counter in memory, no
   backend, no saved cart. A real store needs a cart page,
   persisted state, and a checkout flow — out of scope here,
   but worth knowing it's missing on purpose. */
let cartCount = 0;
const cartCountEl = document.getElementById('cartCount');

document.querySelectorAll('.add-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    cartCount += 1;
    cartCountEl.textContent = cartCount;

    const original = btn.textContent;
    btn.textContent = 'Added';
    btn.classList.add('is-added');

    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove('is-added');
    }, 1200);
  });
});


/* ---------- 6. Notify form ----------
   No server here, so we just confirm the input was valid
   and give the user feedback. In a real build this is where
   a fetch() call to your backend or email provider would go. */
const notifyForm = document.getElementById('notifyForm');
const ctaStatus = document.getElementById('ctaStatus');

notifyForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = notifyForm.querySelector('.cta__input').value;
  ctaStatus.textContent = `You're on the list with ${email}.`;
  notifyForm.reset();
});


/* ---------- 7. Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
