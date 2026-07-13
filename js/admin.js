/* ============================================================
   PRIMEREALTY NG – ADMIN DASHBOARD LOGIC
   ============================================================ */

let currentEditId = null;

/* --------- SECTION NAVIGATION --------- */
function showAdminSection(sectionId, clickedEl) {
  document.querySelectorAll('.admin-section').forEach(s => s.style.display = 'none');
  const target = document.getElementById('section-' + sectionId);
  if (target) target.style.display = '';

  document.querySelectorAll('.admin-nav-item').forEach(i => i.classList.remove('active'));
  if (clickedEl) clickedEl.classList.add('active');

  const titles = { dashboard: 'Dashboard', properties: 'All Properties', 'add-property': 'Add Property', inquiries: 'Inquiries & Bookings', agents: 'Agents', settings: 'Settings' };
  const el = document.getElementById('adminPageTitle');
  if (el) el.textContent = titles[sectionId] || sectionId;

  // Mobile: close sidebar
  if (window.innerWidth < 900) {
    document.getElementById('adminSidebar').classList.remove('open');
  }

  if (sectionId === 'dashboard') renderDashboard();
  if (sectionId === 'properties') renderAdminPropertiesTable(PROPERTIES);
  if (sectionId === 'inquiries') renderInquiriesTable();
  if (sectionId === 'agents') renderAdminAgents();
}

function toggleAdminSidebar() {
  const sidebar = document.getElementById('adminSidebar');
  const main = document.getElementById('adminMain');
  if (window.innerWidth < 900) {
    sidebar.classList.toggle('open');
  } else {
    sidebar.classList.toggle('collapsed');
    main.classList.toggle('expanded');
  }
}

/* --------- DASHBOARD --------- */
function renderDashboard() {
  // Recent inquiries
  const container = document.getElementById('dashInquiries');
  if (!container) return;
  container.innerHTML = DUMMY_INQUIRIES.slice(0, 4).map(inq => `
    <div class="inq-row">
      <div class="inq-av" style="background:${inq.color}">${inq.name.charAt(0)}</div>
      <div class="inq-info">
        <strong>${inq.name}</strong>
        <span>${inq.property}</span>
      </div>
      <span class="inq-time">${inq.date}</span>
    </div>
  `).join('');

  // Top properties
  const topContainer = document.getElementById('dashTopProps');
  if (!topContainer) return;
  const sorted = [...PROPERTIES].sort((a, b) => b.views - a.views).slice(0, 5);
  topContainer.innerHTML = sorted.map((p, i) => `
    <div class="top-prop-row">
      <div class="tp-num ${i === 0 ? 'gold' : ''}">${i + 1}</div>
      <div class="tp-info">
        <strong>${p.title}</strong>
        <span>${p.location}</span>
      </div>
      <span class="tp-views"><i class="fas fa-eye"></i> ${p.views}</span>
    </div>
  `).join('');
}

/* --------- PROPERTIES TABLE --------- */
function renderAdminPropertiesTable(list) {
  const tbody = document.getElementById('adminPropsBody');
  if (!tbody) return;
  tbody.innerHTML = list.map((p, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><div class="table-img" style="background:linear-gradient(135deg,#0d1b35,#1a3060);display:flex;align-items:center;justify-content:center;">
        <i class="fas fa-building" style="color:rgba(201,168,76,0.6);font-size:1.2rem;"></i>
      </div></td>
      <td>
        <div class="table-title">${p.title}</div>
        <div class="table-location"><i class="fas fa-map-marker-alt" style="color:#c9a84c;margin-right:4px;"></i>${p.location}</div>
      </td>
      <td><span style="text-transform:capitalize;">${p.type}</span></td>
      <td>${p.city}</td>
      <td style="font-weight:700;color:var(--gold);">${formatPrice(p.price)}</td>
      <td><span class="badge-status ${p.status}">${p.status === 'sale' ? 'For Sale' : 'For Rent'}</span></td>
      <td>${p.featured ? '<span class="badge-featured-yes">⭐ Featured</span>' : '<span class="badge-featured-no">No</span>'}</td>
      <td>
        <div class="table-actions">
          <button class="tbl-btn" onclick="openEditModal(${p.id})"><i class="fas fa-pen"></i> Edit</button>
          <button class="tbl-btn" onclick="window.open('property.html?id=${p.id}','_blank')"><i class="fas fa-eye"></i> View</button>
          <button class="tbl-btn danger" onclick="confirmDelete(${p.id})"><i class="fas fa-trash"></i> Del</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function filterAdminProperties() {
  const q = (document.getElementById('propSearchAdmin').value || '').toLowerCase();
  const type = document.getElementById('propTypeFilter').value;
  const filtered = PROPERTIES.filter(p => {
    const matchQ = p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q);
    const matchType = !type || p.type === type;
    return matchQ && matchType;
  });
  renderAdminPropertiesTable(filtered);
}

/* --------- INQUIRIES TABLE --------- */
function renderInquiriesTable() {
  const tbody = document.getElementById('inquiriesBody');
  if (!tbody) return;
  tbody.innerHTML = DUMMY_INQUIRIES.map((inq, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="inq-av" style="background:${inq.color};width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:0.75rem;">${inq.name.charAt(0)}</div>
          ${inq.name}
        </div>
      </td>
      <td>${inq.email}</td>
      <td>${inq.phone}</td>
      <td style="max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${inq.property}</td>
      <td>${inq.date}</td>
      <td><span class="inq-type-badge ${inq.type}">${inq.type.charAt(0).toUpperCase() + inq.type.slice(1)}</span></td>
      <td><span class="inq-status-badge ${inq.status}">${inq.status.charAt(0).toUpperCase() + inq.status.slice(1)}</span></td>
      <td>
        <div class="table-actions">
          <button class="tbl-btn" onclick="showToast('Reply sent to ${inq.name}','success')"><i class="fas fa-reply"></i> Reply</button>
          <button class="tbl-btn danger" onclick="this.closest('tr').remove();showToast('Inquiry deleted','error')"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

/* --------- AGENTS --------- */
function renderAdminAgents() {
  const grid = document.getElementById('adminAgentsGrid');
  if (!grid) return;
  const agents = [
    { name: "Chukwuemeka Obi", title: "Lagos Specialist", sales: 84, rating: 4.9, color: "#1e3a5f" },
    { name: "Amina Bello", title: "Abuja Specialist", sales: 61, rating: 4.8, color: "#4a1942" },
    { name: "Tunde Adeyemi", title: "PH Specialist", sales: 45, rating: 4.7, color: "#1a4731" }
  ];
  grid.innerHTML = agents.map(a => `
    <div class="agent-card">
      <div class="agent-avatar" style="background:linear-gradient(135deg,${a.color},${a.color}aa);"></div>
      <h4>${a.name}</h4>
      <p>${a.title}</p>
      <div class="agent-stats">
        <span><i class="fas fa-home"></i> ${a.sales} Sales</span>
        <span><i class="fas fa-star"></i> ${a.rating}</span>
      </div>
      <div style="display:flex;gap:8px;justify-content:center;">
        <button class="tbl-btn" onclick="showToast('Edit agent coming soon')"><i class="fas fa-pen"></i> Edit</button>
        <button class="tbl-btn danger" onclick="showToast('Agent removed','error')"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

/* --------- EDIT MODAL --------- */
function openEditModal(id) {
  currentEditId = id;
  const p = PROPERTIES.find(x => x.id === id);
  if (!p) return;
  document.getElementById('editTitle').value = p.title;
  document.getElementById('editPrice').value = p.price;
  document.getElementById('editStatus').value = p.status;
  document.getElementById('editFeatured').value = String(p.featured);
  document.getElementById('editModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('editModal').style.display = 'none';
  currentEditId = null;
}

function saveEdit() {
  if (!currentEditId) return;
  const p = PROPERTIES.find(x => x.id === currentEditId);
  if (!p) return;
  p.title = document.getElementById('editTitle').value;
  p.price = parseFloat(document.getElementById('editPrice').value) || p.price;
  p.status = document.getElementById('editStatus').value;
  p.featured = document.getElementById('editFeatured').value === 'true';
  closeModal();
  renderAdminPropertiesTable(PROPERTIES);
  showToast('Property updated successfully!', 'success');
}

function confirmDelete(id) {
  if (confirm('Are you sure you want to delete this property? This cannot be undone.')) {
    const idx = PROPERTIES.findIndex(x => x.id === id);
    if (idx > -1) PROPERTIES.splice(idx, 1);
    renderAdminPropertiesTable(PROPERTIES);
    showToast('Property deleted', 'error');
  }
}

/* --------- ADD PROPERTY --------- */
function handleAddProperty(e) {
  e.preventDefault();
  const title = document.getElementById('propTitle').value;
  const newProp = {
    id: PROPERTIES.length + 1 + Math.floor(Math.random() * 100),
    title,
    type: document.getElementById('propType').value,
    location: document.getElementById('propLocation').value,
    city: document.getElementById('propCity').value,
    price: parseFloat(document.getElementById('propPrice').value) || 0,
    status: document.getElementById('propStatus').value,
    beds: parseInt(document.getElementById('propBeds').value) || 0,
    baths: parseInt(document.getElementById('propBaths').value) || 0,
    area: document.getElementById('propArea').value || 'N/A',
    year: parseInt(document.getElementById('propYear').value) || null,
    featured: document.getElementById('propFeatured').checked,
    recent: true,
    views: 0,
    description: document.getElementById('propDesc').value,
    features: (document.getElementById('propFeatures').value || '').split(',').map(f => f.trim()).filter(Boolean),
    images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80"],
    agent: { name: "Chukwuemeka Obi", title: "Agent", phone: "+2348012345678", rating: "4.9", color: "#1e3a5f" }
  };
  PROPERTIES.unshift(newProp);
  document.getElementById('addPropertyForm').reset();
  document.getElementById('imgPreviewWrap').innerHTML = '';
  showToast('Property added successfully!', 'success');
  showAdminSection('properties', document.querySelector('.admin-nav-item:nth-child(2)'));
}

/* --------- IMAGE UPLOAD PREVIEW --------- */
function previewImages(input) {
  const wrap = document.getElementById('imgPreviewWrap');
  wrap.innerHTML = '';
  Array.from(input.files).forEach(file => {
    const reader = new FileReader();
    reader.onload = e => {
      const div = document.createElement('div');
      div.className = 'img-preview-item';
      div.innerHTML = `<img src="${e.target.result}" alt="preview"><button onclick="this.parentElement.remove()" type="button"><i class="fas fa-times"></i></button>`;
      wrap.appendChild(div);
    };
    reader.readAsDataURL(file);
  });
}

/* --------- SETTINGS --------- */
function handleSettingsSave(e) {
  e.preventDefault();
  showToast('Settings saved successfully!', 'success');
}

/* --- INIT --- */
window.addEventListener('DOMContentLoaded', function () {
  renderDashboard();
});
