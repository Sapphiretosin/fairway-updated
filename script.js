// script.js - controls overlay, mobile menu toggles, reviews reveal, footer year

// Overlay elements
const fullscreenNav = document.getElementById('fullscreenNav');
const openDesktop = document.getElementById('overlayOpenBtnDesktop');
const openMobile = document.getElementById('overlayOpenBtnMobile');
const closeNav = document.getElementById('closeFullscreenNav');

function openOverlay() {
  if (!fullscreenNav) return;
  fullscreenNav.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeOverlay() {
  if (!fullscreenNav) return;
  fullscreenNav.classList.remove('open');
  document.body.style.overflow = 'auto';
}

openDesktop?.addEventListener('click', openOverlay);
openMobile?.addEventListener('click', openOverlay);
closeNav?.addEventListener('click', closeOverlay);

// Close overlay on Esc
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeOverlay();
});

// Load more reviews
const loadMoreBtn = document.getElementById('loadMoreBtn');
if (loadMoreBtn) {
  loadMoreBtn.addEventListener('click', () => {
    // Find hidden review cards inside reviewGrid
    const reviewGrid = document.getElementById('reviewGrid');
    if (!reviewGrid) return;

    const hiddenCards = Array.from(reviewGrid.querySelectorAll('.review-card.hidden'));
    if (hiddenCards.length === 0) {
      loadMoreBtn.style.display = 'none';
      return;
    }

    // Reveal them with a small stagger
    hiddenCards.forEach((card, idx) => {
      setTimeout(() => {
        card.classList.remove('hidden');
        // trigger CSS transition: remove opacity-0 and translate classes or add reveal class
        card.classList.add('reveal');
      }, idx * 120);
    });

    // Hide the button after reveal
    setTimeout(() => {
      loadMoreBtn.style.display = 'none';
    }, hiddenCards.length * 120 + 400);
  });
}

// Set copyright year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Scroll Buttons
const scrollTopBtn = document.getElementById("scrollTopBtn");
const scrollBottomBtn = document.getElementById("scrollBottomBtn");

// Show "Top" button when scrolled down
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.remove("hidden");
  } else {
    scrollTopBtn.classList.add("hidden");
  }
});

// Scroll to top
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Scroll to bottom
scrollBottomBtn.addEventListener("click", () => {
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
});

// === Overlay Menu Toggle ===
const overlay = document.getElementById("fullscreenNav");
const openBtns = document.querySelectorAll("#overlayOpenBtnDesktop");
const closeBtn = document.getElementById("closeFullscreenNav");

openBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    overlay.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
    btn.classList.add("hidden"); // hide open button while overlay is active
  });
});

closeBtn.addEventListener("click", () => {
  overlay.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
  openBtns.forEach(btn => btn.classList.remove("hidden"));
});

// === Smooth Scroll for Navbar Links ===
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: "smooth"
      });
    }
    // Close overlay if open
    overlay.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    openBtns.forEach(btn => btn.classList.remove("hidden"));
  });
});
