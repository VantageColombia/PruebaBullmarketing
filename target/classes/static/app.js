/* ============================================================
   HOSTING DASHBOARD — Vanilla JS / Fetch API
   Base URL: /api/v1
   ============================================================ */

const API = '/api/v1';

/* ─── ICONOS (Heroicons-style, 20x20, currentColor) ─────────── */
const ICONS = {
  dashboard: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M3 4a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 8a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3zm8-8a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1V4zm0 8a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-3z"/></svg>',
  clients: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/></svg>',
  plans: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM2 9v7a2 2 0 002 2h12a2 2 0 002-2V9H2zm4 4a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1z"/></svg>',
  domains: '<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16A8 8 0 0010 2zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.559-.499-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.559.499.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.497-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clip-rule="evenodd"/></svg>',
  mail: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/></svg>',
  phone: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>',
  calendar: '<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zM2 8v7a2 2 0 002 2h12a2 2 0 002-2V8H2z" clip-rule="evenodd"/></svg>',
  tag: '<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M17.707 9.293l-7-7A1 1 0 0010 2H4a2 2 0 00-2 2v6a1 1 0 00.293.707l7 7a1 1 0 001.414 0l7-7a1 1 0 000-1.414zM5.5 6a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" clip-rule="evenodd"/></svg>',
  storage: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="10" cy="4.6" rx="6" ry="2.2"/><path d="M4 4.6V15c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2V4.6"/><path d="M4 9.8c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2"/></svg>',
  search: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8.5" cy="8.5" r="5.5"/><line x1="16" y1="16" x2="12.7" y2="12.7"/></svg>',
  warning: '<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.72-1.36 3.486 0l6.516 11.598c.75 1.334-.213 2.986-1.743 2.986H3.484c-1.53 0-2.493-1.652-1.743-2.986L8.257 3.1zM11 14a1 1 0 11-2 0 1 1 0 012 0zm-.25-6.75a.75.75 0 00-1.5 0v3.5a.75.75 0 001.5 0v-3.5z" clip-rule="evenodd"/></svg>',
};

const TITLES = { dashboard: 'Dashboard', clients: 'Clientes', plans: 'Planes de Hosting', domains: 'Dominios' };

/* ─── ESTADO GLOBAL ──────────────────────────────────────── */
let currentSection   = 'dashboard';
let modalSaveHandler = null;
let confirmHandler   = null;

/* ─── INIT ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initModal();
  initConfirm();
  initSidebarToggle();
  loadSection('dashboard');
});

/* ─── NAVEGACIÓN ─────────────────────────────────────────── */
function initNav() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const section = btn.dataset.section;
      document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('topbarTitle').textContent = TITLES[section];
      const iconEl = document.getElementById('topbarIcon');
      if (iconEl) iconEl.innerHTML = ICONS[section] || ICONS.dashboard;
      loadSection(section);
      closeSidebar();
    });
  });
}

function loadSection(name) {
  currentSection = name;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('section-' + name).classList.add('active');
  if (name === 'dashboard') loadDashboard();
  if (name === 'clients')   loadClients();
  if (name === 'plans')     loadPlans();
  if (name === 'domains')   loadDomains();
}

/* ─── SIDEBAR TOGGLE (mobile) ────────────────────────────── */
function initSidebarToggle() {
  document.getElementById('sidebarToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
}

/* ─── FETCH HELPERS ──────────────────────────────────────── */
async function api(path, opts = {}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
  const res = await fetch(API + path, { ...opts, headers });
  if (res.status === 204) return null;
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw json;
  return json;
}

function setApiStatus(ok) {
  const dot = document.querySelector('.status-dot');
  const lbl = document.querySelector('.api-status');
  if (ok) {
    dot.className = 'status-dot';
    lbl.lastChild.textContent = ' API Conectada';
  } else {
    dot.className = 'status-dot error';
    lbl.lastChild.textContent = ' Sin conexión';
  }
}

/* ─── ESTADOS VACÍOS / ERROR (helper visual, misma cantidad de columnas) ─── */
function emptyRow(colspan, text) {
  return `<tr><td colspan="${colspan}" class="empty-row">
    <div class="empty-state"><span>${ICONS.search}</span>${esc(text)}</div>
  </td></tr>`;
}
function errorRow(colspan, text) {
  return `<tr><td colspan="${colspan}" class="empty-row">
    <div class="empty-state error"><span>${ICONS.warning}</span>${esc(text)}</div>
  </td></tr>`;
}
function initials(name) {
  if (!name) return '?';
  const parts = String(name).trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || '?';
}

/* ─── DASHBOARD ──────────────────────────────────────────── */
async function loadDashboard() {
  try {
    const [clients, plans, domains] = await Promise.all([
      api('/clients'),
      api('/hosting-plans'),
      api('/domains'),
    ]);
    setApiStatus(true);
    document.getElementById('count-clients').textContent = clients.length;
    document.getElementById('count-plans').textContent   = plans.filter(p => p.activo).length;
    document.getElementById('count-domains').textContent = domains.length;
    renderRecentDomains(domains.slice(0, 8));
  } catch (e) {
    setApiStatus(false);
    console.error(e);
  }
}

function renderRecentDomains(domains) {
  const tbody = document.getElementById('recentDomainsTbody');
  if (!domains.length) {
    tbody.innerHTML = emptyRow(5, 'No hay dominios registrados aún.');
    return;
  }
  const today = new Date();
  tbody.innerHTML = domains.map(d => {
    const exp  = new Date(d.fechaExpiracion);
    const diff = Math.ceil((exp - today) / 86400000);
    const badge = diff < 30
      ? `<span class="badge badge-expiring"><span class="badge-dot"></span>Expira pronto</span>`
      : `<span class="badge badge-active"><span class="badge-dot"></span>Vigente</span>`;
    return `<tr>
      <td><span class="cell-flex"><span class="cell-icon brand">${ICONS.domains}</span><strong>${esc(d.nombreDominio)}</strong></span></td>
      <td>${esc(d.cliente?.nombre ?? '—')}</td>
      <td>${esc(d.hostingPlan?.nombre ?? '—')}</td>
      <td><span class="cell-flex"><span class="cell-icon">${ICONS.calendar}</span>${formatDate(d.fechaExpiracion)}</span></td>
      <td>${badge}</td>
    </tr>`;
  }).join('');
}

/* ─── CLIENTS ────────────────────────────────────────────── */
async function loadClients() {
  document.getElementById('btnNewClient').onclick = () => openClientModal(null);
  try {
    const data = await api('/clients');
    renderClientsTable(data);
  } catch (e) {
    document.getElementById('clientsTbody').innerHTML = errorRow(5, 'Error al cargar clientes.');
  }
}

function renderClientsTable(clients) {
  const tbody = document.getElementById('clientsTbody');
  if (!clients.length) {
    tbody.innerHTML = emptyRow(5, 'No hay clientes registrados.');
    return;
  }
  tbody.innerHTML = clients.map(c => `
    <tr>
      <td><span class="row-id">#${c.id}</span></td>
      <td><span class="cell-flex"><span class="avatar">${initials(c.nombre)}</span><strong>${esc(c.nombre)}</strong></span></td>
      <td><span class="cell-flex"><span class="cell-icon">${ICONS.mail}</span>${esc(c.email)}</span></td>
      <td><span class="cell-flex"><span class="cell-icon">${ICONS.phone}</span>${esc(c.telefono)}</span></td>
      <td>
        <div class="action-group">
          <button class="btn-icon edit" title="Editar" onclick="openClientModal(${c.id})">
            <svg viewBox="0 0 20 20" fill="currentColor"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/></svg>
          </button>
          <button class="btn-icon delete" title="Eliminar" onclick="deleteClient(${c.id}, '${esc(c.nombre)}')">
            <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
          </button>
        </div>
      </td>
    </tr>`).join('');
}

async function openClientModal(id) {
  let client = null;
  if (id) {
    try { client = await api('/clients/' + id); } catch { toast('No se pudo cargar el cliente.', 'error'); return; }
  }
  document.getElementById('modalTitle').textContent = id ? 'Editar cliente' : 'Nuevo cliente';
  document.getElementById('modalBody').innerHTML = `
    <div class="form-grid">
      <div class="form-group full">
        <label class="form-label">Nombre completo</label>
        <input class="form-control" id="f-nombre" placeholder="Ej. Juan Pérez" value="${esc(client?.nombre ?? '')}" />
      </div>
      <div class="form-group">
        <label class="form-label">Email</label>
        <input class="form-control" id="f-email" type="email" placeholder="correo@ejemplo.com" value="${esc(client?.email ?? '')}" />
      </div>
      <div class="form-group">
        <label class="form-label">Teléfono</label>
        <input class="form-control" id="f-telefono" placeholder="3001234567" value="${esc(client?.telefono ?? '')}" />
      </div>
    </div>
    <div class="error-box" id="formError"></div>`;
  modalSaveHandler = async () => {
    const body = {
      nombre:   val('f-nombre'),
      email:    val('f-email'),
      telefono: val('f-telefono'),
    };
    try {
      if (id) await api('/clients/' + id, { method: 'PUT',  body: JSON.stringify(body) });
      else     await api('/clients',        { method: 'POST', body: JSON.stringify(body) });
      closeModal();
      toast(id ? 'Cliente actualizado.' : 'Cliente creado.', 'success');
      loadClients();
    } catch (e) { showFormError(e); }
  };
  openModal();
}

async function deleteClient(id, nombre) {
  confirm_(`¿Eliminar al cliente "${nombre}" (ID ${id})? Esta acción no se puede deshacer.`, async () => {
    try {
      await api('/clients/' + id, { method: 'DELETE' });
      toast('Cliente eliminado.', 'success');
      loadClients();
    } catch (e) { toast(e.message || 'Error al eliminar.', 'error'); }
  });
}

/* ─── PLANS ──────────────────────────────────────────────── */
async function loadPlans() {
  document.getElementById('btnNewPlan').onclick = () => openPlanModal(null);
  try {
    const data = await api('/hosting-plans');
    renderPlansTable(data);
  } catch (e) {
    document.getElementById('plansTbody').innerHTML = errorRow(6, 'Error al cargar planes.');
  }
}

function renderPlansTable(plans) {
  const tbody = document.getElementById('plansTbody');
  if (!plans.length) {
    tbody.innerHTML = emptyRow(6, 'No hay planes registrados.');
    return;
  }
  tbody.innerHTML = plans.map(p => `
    <tr>
      <td><span class="row-id">#${p.id}</span></td>
      <td><strong>${esc(p.nombre)}</strong></td>
      <td><span class="cell-flex"><span class="cell-icon">${ICONS.tag}</span>$${Number(p.precio).toLocaleString('es-CO')}</span></td>
      <td><span class="cell-flex"><span class="cell-icon">${ICONS.storage}</span>${p.espacioGB} GB</span></td>
      <td>${p.activo
        ? '<span class="badge badge-active"><span class="badge-dot"></span>Activo</span>'
        : '<span class="badge badge-inactive"><span class="badge-dot"></span>Inactivo</span>'
      }</td>
      <td>
        <div class="action-group">
          <button class="btn-icon edit" title="Editar" onclick="openPlanModal(${p.id})">
            <svg viewBox="0 0 20 20" fill="currentColor"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/></svg>
          </button>
          <button class="btn-icon delete" title="Eliminar" onclick="deletePlan(${p.id}, '${esc(p.nombre)}')">
            <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
          </button>
        </div>
      </td>
    </tr>`).join('');
}

async function openPlanModal(id) {
  let plan = null;
  if (id) {
    try { plan = await api('/hosting-plans/' + id); } catch { toast('No se pudo cargar el plan.', 'error'); return; }
  }
  document.getElementById('modalTitle').textContent = id ? 'Editar plan' : 'Nuevo plan de hosting';
  document.getElementById('modalBody').innerHTML = `
    <div class="form-grid">
      <div class="form-group full">
        <label class="form-label">Nombre del plan</label>
        <input class="form-control" id="f-nombre" placeholder="Ej. Profesional" value="${esc(plan?.nombre ?? '')}" />
      </div>
      <div class="form-group">
        <label class="form-label">Precio (COP)</label>
        <input class="form-control" id="f-precio" type="number" min="0" step="100" placeholder="59900" value="${plan?.precio ?? ''}" />
      </div>
      <div class="form-group">
        <label class="form-label">Espacio (GB)</label>
        <input class="form-control" id="f-espacioGB" type="number" min="1" placeholder="50" value="${plan?.espacioGB ?? ''}" />
      </div>
      <div class="form-group full">
        <label class="form-label">Estado</label>
        <div class="toggle-group">
          <label class="toggle">
            <input type="checkbox" id="f-activo" ${plan?.activo !== false ? 'checked' : ''} />
            <span class="toggle-track"></span>
          </label>
          <span id="toggleLabel">${plan?.activo !== false ? 'Plan activo' : 'Plan inactivo'}</span>
        </div>
      </div>
    </div>
    <div class="error-box" id="formError"></div>`;
  document.getElementById('f-activo').addEventListener('change', e => {
    document.getElementById('toggleLabel').textContent = e.target.checked ? 'Plan activo' : 'Plan inactivo';
  });
  modalSaveHandler = async () => {
    const body = {
      nombre:    val('f-nombre'),
      precio:    parseFloat(document.getElementById('f-precio').value),
      espacioGB: parseInt(document.getElementById('f-espacioGB').value),
      activo:    document.getElementById('f-activo').checked,
    };
    try {
      if (id) await api('/hosting-plans/' + id, { method: 'PUT',  body: JSON.stringify(body) });
      else     await api('/hosting-plans',        { method: 'POST', body: JSON.stringify(body) });
      closeModal();
      toast(id ? 'Plan actualizado.' : 'Plan creado.', 'success');
      loadPlans();
    } catch (e) { showFormError(e); }
  };
  openModal();
}

async function deletePlan(id, nombre) {
  confirm_(`¿Eliminar el plan "${nombre}" (ID ${id})?`, async () => {
    try {
      await api('/hosting-plans/' + id, { method: 'DELETE' });
      toast('Plan eliminado.', 'success');
      loadPlans();
    } catch (e) { toast(e.message || 'Error al eliminar.', 'error'); }
  });
}

/* ─── DOMAINS ────────────────────────────────────────────── */
async function loadDomains() {
  document.getElementById('btnNewDomain').onclick = () => openDomainModal(null);
  try {
    const data = await api('/domains');
    renderDomainsTable(data);
  } catch (e) {
    document.getElementById('domainsTbody').innerHTML = errorRow(7, 'Error al cargar dominios.');
  }
}

function renderDomainsTable(domains) {
  const tbody = document.getElementById('domainsTbody');
  if (!domains.length) {
    tbody.innerHTML = emptyRow(7, 'No hay dominios registrados.');
    return;
  }
  const today = new Date();
  tbody.innerHTML = domains.map(d => {
    const exp  = new Date(d.fechaExpiracion);
    const diff = Math.ceil((exp - today) / 86400000);
    const badge = diff < 30
      ? `<span class="badge badge-expiring"><span class="badge-dot"></span>Expira en ${diff}d</span>`
      : `<span class="badge badge-active"><span class="badge-dot"></span>Vigente</span>`;
    return `<tr>
      <td><span class="row-id">#${d.id}</span></td>
      <td><span class="cell-flex"><span class="cell-icon brand">${ICONS.domains}</span><strong>${esc(d.nombreDominio)}</strong></span></td>
      <td>${esc(d.cliente?.nombre ?? '—')}</td>
      <td>${esc(d.hostingPlan?.nombre ?? '—')}</td>
      <td><span class="cell-flex"><span class="cell-icon">${ICONS.calendar}</span>${formatDate(d.fechaRegistro)}</span></td>
      <td>${badge}</td>
      <td>
        <div class="action-group">
          <button class="btn-icon edit" title="Editar" onclick="openDomainModal(${d.id})">
            <svg viewBox="0 0 20 20" fill="currentColor"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/></svg>
          </button>
          <button class="btn-icon delete" title="Eliminar" onclick="deleteDomain(${d.id}, '${esc(d.nombreDominio)}')">
            <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>
          </button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

async function openDomainModal(id) {
  let domain  = null;
  let clients = [];
  let plans   = [];
  try {
    [clients, plans] = await Promise.all([api('/clients'), api('/hosting-plans')]);
    if (id) domain = await api('/domains/' + id);
  } catch { toast('No se pudo cargar la información.', 'error'); return; }

  const clientOpts = clients.map(c =>
    `<option value="${c.id}" ${domain?.cliente?.id === c.id ? 'selected' : ''}>${esc(c.nombre)} (${esc(c.email)})</option>`
  ).join('');

  const planOpts = plans.map(p =>
    `<option value="${p.id}" ${domain?.hostingPlan?.id === p.id ? 'selected' : ''} ${!p.activo ? 'disabled' : ''}>
      ${esc(p.nombre)} — ${p.espacioGB}GB${!p.activo ? ' (inactivo)' : ''}
    </option>`
  ).join('');

  const today = new Date().toISOString().split('T')[0];

  document.getElementById('modalTitle').textContent = id ? 'Editar dominio' : 'Registrar dominio';
  document.getElementById('modalBody').innerHTML = `
    <div class="form-grid">
      <div class="form-group full">
        <label class="form-label">Nombre de dominio</label>
        <input class="form-control" id="f-nombreDominio" placeholder="misitioweb.com" value="${esc(domain?.nombreDominio ?? '')}" />
      </div>
      <div class="form-group">
        <label class="form-label">Fecha de registro</label>
        <input class="form-control" id="f-fechaRegistro" type="date" value="${domain?.fechaRegistro ?? today}" />
      </div>
      <div class="form-group">
        <label class="form-label">Fecha de expiración</label>
        <input class="form-control" id="f-fechaExpiracion" type="date" value="${domain?.fechaExpiracion ?? ''}" />
      </div>
      <div class="form-group full">
        <label class="form-label">Cliente</label>
        <select class="form-control" id="f-clienteId">
          <option value="">Seleccionar cliente...</option>
          ${clientOpts}
        </select>
      </div>
      <div class="form-group full">
        <label class="form-label">Plan de hosting</label>
        <select class="form-control" id="f-hostingPlanId">
          <option value="">Seleccionar plan...</option>
          ${planOpts}
        </select>
      </div>
    </div>
    <div class="error-box" id="formError"></div>`;

  modalSaveHandler = async () => {
    const body = {
      nombreDominio:   val('f-nombreDominio'),
      fechaRegistro:   val('f-fechaRegistro'),
      fechaExpiracion: val('f-fechaExpiracion'),
      clienteId:       parseInt(document.getElementById('f-clienteId').value),
      hostingPlanId:   parseInt(document.getElementById('f-hostingPlanId').value),
    };
    try {
      if (id) await api('/domains/' + id, { method: 'PUT',  body: JSON.stringify(body) });
      else     await api('/domains',        { method: 'POST', body: JSON.stringify(body) });
      closeModal();
      toast(id ? 'Dominio actualizado.' : 'Dominio registrado.', 'success');
      loadDomains();
    } catch (e) { showFormError(e); }
  };
  openModal();
}

async function deleteDomain(id, nombre) {
  confirm_(`¿Eliminar el dominio "${nombre}" (ID ${id})?`, async () => {
    try {
      await api('/domains/' + id, { method: 'DELETE' });
      toast('Dominio eliminado.', 'success');
      loadDomains();
    } catch (e) { toast(e.message || 'Error al eliminar.', 'error'); }
  });
}

/* ─── MODAL ──────────────────────────────────────────────── */
function initModal() {
  document.getElementById('modalClose').onclick  = closeModal;
  document.getElementById('modalCancel').onclick = closeModal;
  document.getElementById('modalSave').onclick   = () => { if (modalSaveHandler) modalSaveHandler(); };
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
}

function openModal()  { document.getElementById('modalOverlay').classList.add('open'); }
function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }

function showFormError(err) {
  const box = document.getElementById('formError');
  if (!box) return;
  let msg = err?.message || 'Error desconocido.';
  if (err?.fieldErrors) {
    msg = Object.entries(err.fieldErrors).map(([k, v]) => `${k}: ${v}`).join(' | ');
  }
  box.textContent = msg;
  box.classList.add('visible');
}

/* ─── CONFIRM DIALOG ─────────────────────────────────────── */
function initConfirm() {
  document.getElementById('confirmCancel').onclick = () => {
    document.getElementById('confirmOverlay').classList.remove('open');
  };
  document.getElementById('confirmOk').onclick = async () => {
    document.getElementById('confirmOverlay').classList.remove('open');
    if (confirmHandler) await confirmHandler();
  };
}

function confirm_(message, handler) {
  document.getElementById('confirmMessage').textContent = message;
  confirmHandler = handler;
  document.getElementById('confirmOverlay').classList.add('open');
}

/* ─── TOAST ──────────────────────────────────────────────── */
function toast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const el        = document.createElement('div');
  el.className    = `toast ${type}`;
  el.textContent  = message;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    el.addEventListener('animationend', () => el.remove());
  }, 3500);
}

/* ─── UTILS ──────────────────────────────────────────────── */
function esc(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function val(id) {
  return document.getElementById(id)?.value?.trim() ?? '';
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}
