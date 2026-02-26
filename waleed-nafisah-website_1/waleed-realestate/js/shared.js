// ===== SHARED UTILITIES =====

// Determine base path (works from any subdirectory)
const BASE = (() => {
  const p = window.location.pathname;
  if (p.includes('/pages/')) return '../';
  return './';
})();

// ---- NAVBAR ----
function renderNavbar(activePage) {
  const links = [
    { href: BASE + 'index.html', label: 'Home', key: 'home' },
    { href: BASE + 'pages/listings.html', label: 'Listings', key: 'listings' },
    { href: BASE + 'pages/buy.html', label: 'Buy', key: 'buy' },
    { href: BASE + 'pages/sell.html', label: 'Sell', key: 'sell' },
    { href: BASE + 'pages/about.html', label: 'About', key: 'about' },
    { href: BASE + 'pages/reviews.html', label: 'Reviews', key: 'reviews' },
    { href: BASE + 'pages/contact.html', label: 'Contact', key: 'contact' },
  ];

  const navHTML = `
    <nav id="navbar">
      <div class="nav-inner">
        <a href="${BASE}index.html" class="nav-logo">Waleed <span>Nafisah</span></a>
        <div class="nav-links">
          ${links.map(l => `<a href="${l.href}" class="${l.key === activePage ? 'active' : ''}">${l.label}</a>`).join('')}
          <a href="${BASE}pages/contact.html" class="btn btn-gold nav-cta">Schedule a Call</a>
        </div>
        <div class="hamburger" id="hamburger" onclick="toggleMobileMenu()">
          <span></span><span></span><span></span>
        </div>
      </div>
    </nav>
    <div class="mobile-menu" id="mobileMenu">
      ${links.map(l => `<a href="${l.href}" onclick="toggleMobileMenu()">${l.label}</a>`).join('')}
      <a href="${BASE}pages/contact.html" onclick="toggleMobileMenu()" class="btn btn-gold" style="text-align:center;margin-top:4px;">Schedule a Call</a>
    </div>`;

  document.body.insertAdjacentHTML('afterbegin', navHTML);

  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// ---- FOOTER ----
function renderFooter() {
  const footerHTML = `
    <footer>
      <div class="footer-inner">
        <div class="footer-top">
          <div>
            <div class="footer-logo">Waleed <span>Nafisah</span></div>
            <p class="footer-blurb">Charlotte-based commercial real estate broker with ERA Live Moore, backed by 30+ years of family expertise in the Queen City market.</p>
            <div class="social-links">
              <a href="https://www.linkedin.com/in/waleed-nafisah-ab2bb2387" target="_blank" class="social-link" title="LinkedIn">in</a>
            </div>
          </div>
          <div>
            <div class="footer-col-title">Quick Links</div>
            <div class="footer-links">
              <a href="${BASE}index.html">Home</a>
              <a href="${BASE}pages/listings.html">Listings</a>
              <a href="${BASE}pages/buy.html">Buy</a>
              <a href="${BASE}pages/sell.html">Sell</a>
              <a href="${BASE}pages/about.html">About</a>
              <a href="${BASE}pages/reviews.html">Reviews</a>
              <a href="${BASE}pages/contact.html">Contact</a>
            </div>
          </div>
          <div>
            <div class="footer-col-title">Services</div>
            <div class="footer-links">
              <a href="${BASE}pages/buy.html">Commercial Acquisitions</a>
              <a href="${BASE}pages/sell.html">Seller Representation</a>
              <a href="${BASE}pages/contact.html">Free Valuation</a>
              <a href="${BASE}pages/contact.html">Investment Consulting</a>
              <a href="${BASE}pages/listings.html">Browse Listings</a>
            </div>
          </div>
          <div>
            <div class="footer-col-title">Contact</div>
            <div class="footer-links">
              <a href="tel:7047131563">704-713-1563</a>
              <a href="mailto:nafisahwaleed@yahoo.com">nafisahwaleed@yahoo.com</a>
              <a>Charlotte, NC</a>
              <a>ERA Live Moore</a>
              <a href="https://www.linkedin.com/in/waleed-nafisah-ab2bb2387" target="_blank">LinkedIn Profile</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <div>
            <div class="footer-copy">© 2025 Waleed Nafisah Real Estate | ERA Live Moore | All Rights Reserved</div>
            <div class="footer-disclaimer">Waleed Nafisah is a Provisional Broker licensed in North Carolina under ERA Live Moore. All listings and information deemed reliable but not guaranteed.</div>
          </div>
          <div class="footer-legal">
            <a href="${BASE}pages/privacy.html">Privacy Policy</a>
            <a href="${BASE}pages/terms.html">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>`;
  document.body.insertAdjacentHTML('beforeend', footerHTML);
}

// ---- TOAST ----
function showToast(msg, duration = 3500) {
  let t = document.getElementById('globalToast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'globalToast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timeout);
  t._timeout = setTimeout(() => t.classList.remove('show'), duration);
}

// ---- SCROLL REVEAL ----
function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  els.forEach(el => obs.observe(el));
}

// ---- LISTING CARD RENDERER ----
function renderListingCard(listing, linkToPage = true) {
  const href = linkToPage
    ? `${BASE}pages/property.html?id=${listing.id}`
    : `javascript:void(0)`;

  const stats = [];
  if (listing.sqft) stats.push(`🏢 ${listing.sqft.toLocaleString()} sqft`);
  if (listing.units) stats.push(`🏠 ${listing.units} Units`);
  if (listing.lotSize) stats.push(`📐 ${listing.lotSize}`);
  if (listing.capRate) stats.push(`📈 ${listing.capRate} CAP`);
  if (listing.clearHeight) stats.push(`📏 ${listing.clearHeight}`);
  stats.push(`🏷️ ${listing.type}`);

  return `
    <div class="listing-card reveal" data-type="${listing.type}" data-price="${listing.price}" data-date="${listing.dateListed}">
      <a href="${href}">
        <div class="card-img">
          <div class="card-img-placeholder">
            <svg width="48" height="48" fill="none" viewBox="0 0 48 48"><rect x="8" y="16" width="32" height="26" rx="2" stroke="white" stroke-width="1.5"/><rect x="18" y="28" width="12" height="14" stroke="white" stroke-width="1.5"/><path d="M24 8L8 16h32L24 8z" stroke="white" stroke-width="1.5"/></svg>
            <span>Property Photo</span>
          </div>
          ${listing.featured ? '<div class="card-badge gold-badge">Featured</div>' : `<div class="card-badge">${listing.type}</div>`}
          <div class="card-days">${listing.daysAgo}</div>
          <div style="position:absolute;bottom:12px;right:12px;padding:4px 10px;background:rgba(0,0,0,0.6);color:white;font-size:11px;border-radius:100px;">📷 ${listing.photos} Photos</div>
        </div>
        <div class="card-body">
          <div class="card-price">${listing.priceFormatted}</div>
          <div class="card-address">📍 ${listing.fullAddress}</div>
          <div class="card-stats">${stats.slice(0,3).map(s => `<div class="card-stat">${s}</div>`).join('')}</div>
          <p class="card-desc">${listing.shortDesc}</p>
          <div class="card-footer">
            <span class="card-date">Listed: ${listing.dateListed}</span>
            <span class="card-view-btn">View Details</span>
          </div>
        </div>
      </a>
    </div>`;
}

// ---- GOOGLE FONTS LOADER (called once) ----
function loadFonts() {
  if (document.getElementById('gfonts')) return;
  const link = document.createElement('link');
  link.id = 'gfonts';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap';
  document.head.appendChild(link);
}
loadFonts();

// ---- CONTACT FORM SUBMIT (shared) ----
function handleContactSubmit(formId, successId) {
  const first = document.getElementById('firstName')?.value?.trim();
  const email = document.getElementById('emailInput')?.value?.trim();
  if (!first || !email) {
    showToast('⚠️ Please fill in your name and email address.');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('⚠️ Please enter a valid email address.');
    return;
  }

  // Simulate form submission (replace with real API endpoint when ready)
  const btn = document.querySelector('.form-submit');
  if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }

  setTimeout(() => {
    const form = document.getElementById(formId);
    const success = document.getElementById(successId);
    if (form) form.style.display = 'none';
    if (success) success.style.display = 'block';
    showToast('✅ Message sent! Waleed will be in touch soon.');
  }, 1200);
}
