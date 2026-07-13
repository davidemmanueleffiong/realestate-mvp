/* ============================================================
   PRIMEREALTY NG – MAIN JAVASCRIPT
   ============================================================ */

/* ============================================================
   1. DARK MODE
   ============================================================ */
function updateThemeIcon(mode) {
  const icon = document.getElementById('themeIcon');
  if (!icon) return;
  icon.className = mode === 'dark-mode' ? 'fas fa-sun' : 'fas fa-moon';
}

(function () {
  const saved = localStorage.getItem('primeTheme') || 'light-mode';
  document.body.className = document.body.className.replace(/light-mode|dark-mode/g, '').trim() + ' ' + saved;
  updateThemeIcon(saved);
})();

document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.addEventListener('click', function () {
      const isDark = document.body.classList.contains('dark-mode');
      const next = isDark ? 'light-mode' : 'dark-mode';
      document.body.classList.remove('light-mode', 'dark-mode');
      document.body.classList.add(next);
      localStorage.setItem('primeTheme', next);
      updateThemeIcon(next);
    });
  }
});

/* ============================================================
   2. NAVBAR
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  // Scroll effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }
});

/* ============================================================
   3. TOAST NOTIFICATIONS
   ============================================================ */
function showToast(msg, type = 'default') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  const icons = { success: '✅', error: '❌', default: '🔔' };
  toast.innerHTML = `<span>${icons[type] || '🔔'}</span> ${msg}`;
  toast.className = 'toast ' + type + ' show';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.classList.remove('show'); }, 3500);
}

/* ============================================================
   4. RENDER PROPERTY CARDS
   ============================================================ */
function buildCardHTML(p) {
  const priceStr = formatPriceFull(p.price, p.status);
  const isFav = isFavorited(p.id);
  const metaParts = [];
  if (p.beds > 0) metaParts.push(`<span><i class="fas fa-bed"></i> ${p.beds} Bed${p.beds > 1 ? 's' : ''}</span>`);
  if (p.baths > 0) metaParts.push(`<span><i class="fas fa-bath"></i> ${p.baths} Bath${p.baths > 1 ? 's' : ''}</span>`);
  if (p.area) metaParts.push(`<span><i class="fas fa-ruler-combined"></i> ${p.area}</span>`);

  return `
    <div class="property-card" data-id="${p.id}">
      <div class="card-img-wrap">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy"
          onerror="this.onerror=null;this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'220\'%3E%3Crect fill=\'%230d1b35\' width=\'400\' height=\'220\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' fill=\'%23c9a84c\' font-size=\'16\' text-anchor=\'middle\' dy=\'.3em\'%3E${p.type.charAt(0).toUpperCase() + p.type.slice(1)}%3C/text%3E%3C/svg%3E'">
        <div class="card-badges">
          <span class="badge-${p.status}">${p.status === 'sale' ? 'For Sale' : 'For Rent'}</span>
          ${p.featured ? '<span class="badge-featured">Featured</span>' : ''}
          <span class="badge-type">${p.type.charAt(0).toUpperCase() + p.type.slice(1)}</span>
        </div>
        <button class="card-fav-btn ${isFav ? 'active' : ''}" onclick="toggleFav(event,${p.id},this)" aria-label="Save property">
          <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
        </button>
        <button class="card-compare-btn" onclick="addToCompare(event,${p.id})">
          <i class="fas fa-balance-scale"></i> Compare
        </button>
      </div>
      <div class="card-body">
        <h3 class="card-title">${p.title}</h3>
        <p class="card-location"><i class="fas fa-map-marker-alt"></i> ${p.location}</p>
        <div class="card-price">${priceStr}${p.status === 'rent' ? '<sub style="font-size:0.55em;font-weight:500;opacity:0.7;">/mo</sub>' : ''}</div>
        <p class="card-desc">${p.description}</p>
        ${metaParts.length ? `<div class="card-meta">${metaParts.join('')}</div>` : ''}
        <div class="card-actions">
          <a href="property.html?id=${p.id}" class="btn btn-primary btn-sm">
            <i class="fas fa-eye"></i> View Details
          </a>
          <a href="contact.html" class="btn btn-outline-gold btn-sm">
            <i class="fas fa-calendar-check"></i> Inspect
          </a>
        </div>
      </div>
    </div>
  `;
}

function renderProperties(containerId, list, limit) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = limit ? list.slice(0, limit) : list;
  if (!items.length) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = items.map(buildCardHTML).join('');
}

/* ============================================================
   5. FAVOURITES
   ============================================================ */
function getFavorites() {
  try { return JSON.parse(localStorage.getItem('primeFavs') || '[]'); } catch { return []; }
}
function saveFavorites(favs) {
  localStorage.setItem('primeFavs', JSON.stringify(favs));
}
function isFavorited(id) {
  return getFavorites().includes(id);
}
function toggleFav(e, id, btn) {
  if (e) e.preventDefault();
  const favs = getFavorites();
  const idx = favs.indexOf(id);
  if (idx > -1) {
    favs.splice(idx, 1);
    if (btn) { btn.classList.remove('active'); btn.innerHTML = '<i class="far fa-heart"></i>'; }
    showToast('Removed from saved properties');
  } else {
    favs.push(id);
    if (btn) { btn.classList.add('active'); btn.innerHTML = '<i class="fas fa-heart"></i>'; }
    showToast('Saved to your favourites ❤️', 'success');
  }
  saveFavorites(favs);
}

/* ============================================================
   6. PROPERTY COMPARISON
   ============================================================ */
let compareList = [];

function addToCompare(e, id) {
  if (e) e.preventDefault();
  if (compareList.includes(id)) {
    compareList = compareList.filter(x => x !== id);
    showToast('Removed from comparison');
  } else {
    if (compareList.length >= 3) { showToast('Max 3 properties for comparison', 'error'); return; }
    compareList.push(id);
    showToast('Added to comparison (' + compareList.length + '/3)');
  }
  const bar = document.getElementById('compareBar');
  const count = document.getElementById('compareCount');
  if (bar) bar.classList.toggle('visible', compareList.length > 0);
  if (count) count.textContent = compareList.length;
}

function compareProperties() {
  if (compareList.length < 2) { showToast('Select at least 2 properties to compare', 'error'); return; }
  const props = compareList.map(id => PROPERTIES.find(p => p.id === id)).filter(Boolean);
  // Build comparison overlay
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:9999;overflow:auto;padding:24px;';
  overlay.innerHTML = `
    <div style="max-width:900px;margin:0 auto;background:var(--card-bg);border-radius:16px;overflow:hidden;">
      <div style="padding:20px 24px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
        <h3 style="margin:0;">Property Comparison</h3>
        <button onclick="this.closest('div[style]').remove()" style="background:none;border:none;font-size:1.5rem;cursor:pointer;color:var(--text-sub);">&times;</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(${props.length},1fr);border-bottom:1px solid var(--border);">
        ${props.map(p => `
          <div style="padding:16px;border-right:1px solid var(--border);">
            <img src="${p.images[0]}" alt="${p.title}" style="width:100%;height:140px;object-fit:cover;border-radius:10px;margin-bottom:10px;">
            <strong style="font-size:0.88rem;display:block;margin-bottom:4px;">${p.title}</strong>
            <span style="color:var(--gold);font-weight:700;">${formatPriceFull(p.price, p.status)}</span>
          </div>
        `).join('')}
      </div>
      <div style="padding:16px 0;">
        ${[['Location','location'],['Type','type'],['Status','status'],['Bedrooms','beds'],['Bathrooms','baths'],['Area','area'],['Year','year']].map(([label, key]) => `
          <div style="display:grid;grid-template-columns:130px repeat(${props.length},1fr);border-bottom:1px solid var(--border);font-size:0.85rem;">
            <div style="padding:10px 16px;font-weight:700;color:var(--text-sub);background:var(--light-gray);">${label}</div>
            ${props.map(p => `<div style="padding:10px 16px;border-left:1px solid var(--border);">${p[key] || '—'}</div>`).join('')}
          </div>
        `).join('')}
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

function clearComparison() {
  compareList = [];
  const bar = document.getElementById('compareBar');
  if (bar) bar.classList.remove('visible');
  document.querySelectorAll('.card-compare-btn').forEach(btn => {
    btn.innerHTML = '<i class="fas fa-balance-scale"></i> Compare';
  });
  showToast('Comparison cleared');
}

/* ============================================================
   7. SEARCH (Homepage)
   ============================================================ */
function doSearch() {
  const location = document.getElementById('searchLocation')?.value || '';
  const type = document.getElementById('searchType')?.value || '';
  const price = document.getElementById('searchPrice')?.value || '';
  const params = new URLSearchParams();
  if (location) params.set('location', location);
  if (type) params.set('type', type);
  if (price) params.set('price', price);
  window.location.href = 'listings.html?' + params.toString();
}

/* ============================================================
   8. LISTINGS PAGE – FILTERING & SORTING
   ============================================================ */
let currentView = 'grid';
let currentPage = 1;
const PER_PAGE = 9;

function applyFilters() {
  const status = document.querySelector('input[name="status"]:checked')?.value || '';
  const types = Array.from(document.querySelectorAll('input[name="ptype"]:checked')).map(el => el.value);
  const location = document.getElementById('filterLocation')?.value || '';
  const minBeds = parseInt(document.querySelector('input[name="beds"]:checked')?.value || '0') || 0;
  const maxPrice = parseInt(document.getElementById('priceRange')?.value || '200000000');
  const sort = document.getElementById('sortSelect')?.value || 'default';

  let filtered = PROPERTIES.filter(p => {
    if (status && p.status !== status) return false;
    if (types.length && !types.includes(p.type)) return false;
    if (location && p.city !== location) return false;
    if (minBeds && p.beds < minBeds) return false;
    if (p.price > maxPrice) return false;
    return true;
  });

  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'newest') filtered.sort((a, b) => (b.year || 0) - (a.year || 0));

  currentPage = 1;
  renderListingsPage(filtered);
}

function renderListingsPage(list) {
  const grid = document.getElementById('listingsGrid');
  const noResults = document.getElementById('noResults');
  const countEl = document.getElementById('resultsCount');
  if (!grid) return;

  if (countEl) countEl.textContent = list.length;

  if (!list.length) {
    grid.innerHTML = '';
    grid.style.display = 'none';
    if (noResults) noResults.style.display = '';
    renderPagination(0, 0);
    return;
  }
  if (noResults) noResults.style.display = 'none';
  grid.style.display = '';

  const start = (currentPage - 1) * PER_PAGE;
  const page = list.slice(start, start + PER_PAGE);
  grid.innerHTML = page.map(buildCardHTML).join('');
  grid.className = 'properties-grid' + (currentView === 'list' ? ' list-view' : '');
  renderPagination(list.length, list);
}

function renderPagination(total, fullList) {
  const container = document.getElementById('pagination');
  if (!container) return;
  const pages = Math.ceil(total / PER_PAGE);
  if (pages <= 1) { container.innerHTML = ''; return; }

  let html = '';
  if (currentPage > 1) html += `<button class="page-btn" onclick="goToPage(${currentPage - 1},fullListRef)"><i class="fas fa-chevron-left"></i></button>`;
  for (let i = 1; i <= pages; i++) {
    html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
  }
  if (currentPage < pages) html += `<button class="page-btn" onclick="goToPage(${currentPage + 1})"><i class="fas fa-chevron-right"></i></button>`;
  container.innerHTML = html;
}

function goToPage(page) {
  currentPage = page;
  applyFilters();
  window.scrollTo({ top: 200, behavior: 'smooth' });
}

function setView(view) {
  currentView = view;
  document.getElementById('gridViewBtn').classList.toggle('active', view === 'grid');
  document.getElementById('listViewBtn').classList.toggle('active', view === 'list');
  const grid = document.getElementById('listingsGrid');
  if (grid) grid.className = 'properties-grid' + (view === 'list' ? ' list-view' : '');
  applyFilters();
}

function resetFilters() {
  document.querySelectorAll('input[name="status"]').forEach(r => { r.checked = r.value === ''; });
  document.querySelectorAll('input[name="ptype"]').forEach(c => { c.checked = false; });
  document.querySelectorAll('input[name="beds"]').forEach(r => { r.checked = r.value === ''; });
  const loc = document.getElementById('filterLocation');
  if (loc) loc.value = '';
  const pr = document.getElementById('priceRange');
  if (pr) { pr.value = pr.max; updatePriceLabel(pr.value); }
  const st = document.getElementById('sortSelect');
  if (st) st.value = 'default';
  applyFilters();
}

function updatePriceLabel(val) {
  const el = document.getElementById('priceLabel');
  if (!el) return;
  const n = parseInt(val);
  if (n >= 200000000) el.textContent = '₦200M+';
  else if (n >= 1000000) el.textContent = '₦' + (n / 1000000).toFixed(0) + 'M';
  else if (n >= 1000) el.textContent = '₦' + (n / 1000).toFixed(0) + 'K';
  else el.textContent = '₦' + n.toLocaleString();
}

function toggleFiltersMobile() {
  const sidebar = document.getElementById('filtersSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (!sidebar) return;
  sidebar.classList.toggle('open');
  if (overlay) {
    overlay.classList.toggle('visible', sidebar.classList.contains('open'));
  }
}

/* ============================================================
   9. PROPERTY DETAIL PAGE
   ============================================================ */
let currentImageIndex = 0;
let detailProperty = null;

function loadPropertyDetail(id) {
  const prop = PROPERTIES.find(p => p.id === id);
  const skeleton = document.getElementById('detailSkeleton');
  const main = document.getElementById('detailMain');

  if (!prop) {
    if (skeleton) skeleton.innerHTML = '<div style="text-align:center;padding:80px 0;"><i class="fas fa-exclamation-triangle" style="font-size:3rem;color:var(--gold)"></i><h3 style="margin-top:16px;">Property not found</h3><p>This listing may have been removed or doesn\'t exist.</p><a href="listings.html" class="btn btn-primary" style="margin-top:16px;">Browse All Properties</a></div>';
    return;
  }

  detailProperty = prop;
  if (skeleton) skeleton.style.display = 'none';
  if (main) main.style.display = '';

  // Breadcrumb
  const bc = document.getElementById('breadcrumbTitle');
  if (bc) bc.textContent = prop.title;

  // Gallery
  const mainImg = document.getElementById('galleryMain');
  if (mainImg) { mainImg.src = prop.images[0]; mainImg.alt = prop.title; }
  const thumbs = document.getElementById('galleryThumbs');
  if (thumbs) {
    thumbs.innerHTML = prop.images.map((src, i) => `
      <img src="${src}" alt="Image ${i+1}" class="${i===0?'active':''}" onclick="setGalleryImage(${i})" loading="lazy">
    `).join('');
  }
  // Badges
  const badges = document.getElementById('galleryBadges');
  if (badges) badges.innerHTML = `
    <span class="badge-${prop.status}">${prop.status==='sale'?'For Sale':'For Rent'}</span>
    ${prop.featured?'<span class="badge-featured">Featured</span>':''}
  `;

  // Title etc
  setText('detailTitle', prop.title);
  setText('detailLocation', prop.location);
  setText('detailPrice', formatPriceFull(prop.price, prop.status) + (prop.status==='rent'?' /month':''));
  const statusEl = document.getElementById('detailStatus');
  if (statusEl) { statusEl.textContent = prop.status==='sale'?'For Sale':'For Rent'; statusEl.className = 'detail-badge' + (prop.status==='rent'?' rent':''); }
  const typeEl = document.getElementById('detailType');
  if (typeEl) { typeEl.textContent = prop.type.charAt(0).toUpperCase()+prop.type.slice(1); }

  // Stats
  const statBeds = document.getElementById('statBeds');
  if (statBeds) { if (prop.beds>0) { statBeds.querySelector('span').textContent = prop.beds+' Bedroom'+(prop.beds>1?'s':''); } else { statBeds.style.display='none'; } }
  const statBaths = document.getElementById('statBaths');
  if (statBaths) { if (prop.baths>0) { statBaths.querySelector('span').textContent = prop.baths+' Bathroom'+(prop.baths>1?'s':''); } else { statBaths.style.display='none'; } }
  const statArea = document.getElementById('statArea');
  if (statArea) { statArea.querySelector('span').textContent = prop.area||'N/A'; }
  const statYear = document.getElementById('statYear');
  if (statYear) { if (prop.year) { statYear.querySelector('span').textContent = 'Built '+prop.year; } else { statYear.style.display='none'; } }

  // Description
  setText('detailDesc', prop.description);

  // Features
  const featGrid = document.getElementById('featuresGrid');
  if (featGrid) {
    featGrid.innerHTML = prop.features.map(f => `
      <div class="feature-item"><i class="fas fa-check-circle"></i> ${f}</div>
    `).join('');
  }

  // Map
  setText('mapAddress', prop.location + ', Nigeria');
  const mapLink = document.getElementById('mapLink');
  if (mapLink) mapLink.href = 'https://maps.google.com/?q=' + encodeURIComponent(prop.location + ' Nigeria');

  // Agent
  const agent = prop.agent;
  const agentAv = document.getElementById('agentAv');
  if (agentAv) agentAv.style.background = `linear-gradient(135deg,${agent.color},${agent.color}aa)`;
  setText('agentName', agent.name);
  setText('agentTitle', agent.title);
  setText('agentRating', agent.rating + ' / 5.0');
  const callBtn = document.getElementById('agentCallBtn');
  if (callBtn) callBtn.href = 'tel:' + agent.phone;
  const waBtn = document.getElementById('agentWABtn');
  if (waBtn) waBtn.href = 'https://wa.me/' + agent.phone.replace(/[^0-9]/g,'') + '?text=Hello%2C%20I%20am%20interested%20in%20your%20listing%3A%20' + encodeURIComponent(prop.title);

  // Mortgage
  const mortEl = document.getElementById('mortgageResult');
  if (mortEl && prop.status === 'sale') {
    const monthly = calcMortgage(prop.price*0.8, 0.18/12, 15*12);
    mortEl.textContent = '₦' + Math.round(monthly).toLocaleString() + '/month';
  } else if (mortEl) {
    mortEl.closest('.mortgage-card').style.display = 'none';
  }

  // Fav button
  const favBtn = document.getElementById('favBtnDetail');
  const favIcon = document.getElementById('favIconDetail');
  if (favBtn && favIcon) {
    const fav = isFavorited(prop.id);
    favBtn.classList.toggle('active', fav);
    favIcon.className = fav ? 'fas fa-heart' : 'far fa-heart';
  }

  // Similar properties
  const similar = PROPERTIES.filter(p => p.id !== prop.id && (p.type === prop.type || p.city === prop.city)).slice(0,3);
  renderProperties('similarGrid', similar);
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function setGalleryImage(idx) {
  currentImageIndex = idx;
  const mainImg = document.getElementById('galleryMain');
  const thumbs = document.getElementById('galleryThumbs');
  if (!detailProperty || !mainImg) return;
  mainImg.src = detailProperty.images[idx];
  if (thumbs) {
    thumbs.querySelectorAll('img').forEach((t, i) => t.classList.toggle('active', i === idx));
  }
}

function nextImage() {
  if (!detailProperty) return;
  setGalleryImage((currentImageIndex + 1) % detailProperty.images.length);
}
function prevImage() {
  if (!detailProperty) return;
  setGalleryImage((currentImageIndex - 1 + detailProperty.images.length) % detailProperty.images.length);
}

function showTab(name) {
  document.querySelectorAll('.tab-content').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  const target = document.getElementById('tab-' + name);
  if (target) target.style.display = '';
  const btn = document.querySelector(`.tab-btn[onclick*="${name}"]`);
  if (btn) btn.classList.add('active');
}

function toggleFavDetail() {
  if (!detailProperty) return;
  const btn = document.getElementById('favBtnDetail');
  const icon = document.getElementById('favIconDetail');
  toggleFav(null, detailProperty.id, null);
  const fav = isFavorited(detailProperty.id);
  if (btn) btn.classList.toggle('active', fav);
  if (icon) icon.className = fav ? 'fas fa-heart' : 'far fa-heart';
}

function shareProperty() {
  if (navigator.share && detailProperty) {
    navigator.share({ title: detailProperty.title, url: window.location.href }).catch(() => {});
  } else {
    navigator.clipboard?.writeText(window.location.href).then(() => showToast('Link copied!', 'success'));
  }
}

function calcMortgage(principal, monthlyRate, months) {
  if (monthlyRate === 0) return principal / months;
  return principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
}

function handleInquiry(e) {
  e.preventDefault();
  showToast('Message sent! An agent will contact you within 2 hours.', 'success');
  e.target.reset();
}

/* ============================================================
   10. HOMEPAGE TESTIMONIALS SLIDER
   ============================================================ */
let testimonialIndex = 0;
let testimonialTimer;

function goToTestimonial(idx) {
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');
  cards.forEach((c, i) => c.classList.toggle('active', i === idx));
  dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  testimonialIndex = idx;
}

function startTestimonialAuto() {
  testimonialTimer = setInterval(function () {
    const cards = document.querySelectorAll('.testimonial-card');
    if (!cards.length) return;
    goToTestimonial((testimonialIndex + 1) % cards.length);
  }, 4500);
}

document.addEventListener('DOMContentLoaded', function () {
  if (document.querySelector('.testimonials-slider')) {
    startTestimonialAuto();
  }
});

/* ============================================================
   11. CONTACT PAGE FORMS
   ============================================================ */
function handleContactForm(e, type) {
  e.preventDefault();
  const messages = {
    general: 'Thank you! Your message has been received. We\'ll get back to you within 2 hours.',
    inspection: 'Inspection booked! Our agent will confirm your appointment shortly.',
    consult: 'Consultation request sent! We\'ll reach out to schedule your free session.'
  };
  showToast(messages[type] || 'Message sent!', 'success');
  e.target.reset();
}

/* ============================================================
   12. NEWSLETTER
   ============================================================ */
function handleNewsletter(e) {
  e.preventDefault();
  showToast('Subscribed! Welcome to PrimeRealty NG newsletter.', 'success');
  e.target.reset();
}

/* ============================================================
   13. INTERSECTION OBSERVER (Scroll Animations)
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.property-card, .category-card, .agent-card, .why-feature, .location-card, .contact-info-card, .stat-card').forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }
});

/* ============================================================
   14. KEYBOARD NAVIGATION (Gallery)
   ============================================================ */
document.addEventListener('keydown', function (e) {
  if (document.getElementById('detailMain') && detailProperty) {
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  }
});

/* ============================================================
   15. SMOOTH PAGE TRANSITIONS
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.35s ease';
  requestAnimationFrame(function () {
    document.body.style.opacity = '1';
  });

  // Smooth transition on navigate
  document.querySelectorAll('a[href]').forEach(function (a) {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('https://wa')) return;
    a.addEventListener('click', function (e) {
      e.preventDefault();
      document.body.style.opacity = '0';
      setTimeout(function () { window.location.href = href; }, 300);
    });
  });
});
