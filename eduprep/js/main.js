/* ═══════════════════════════════════════════════
   EduPrep AI — Global JavaScript Utilities
═══════════════════════════════════════════════ */

// ── Toast Notifications ──────────────────────
function showToast(msg, type = 'default', duration = 3200) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:10px';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✅', error: '❌', warning: '⚠️', default: 'ℹ️' };
  toast.innerHTML = `<span>${icons[type] || icons.default}</span> ${msg}`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity .3s'; setTimeout(() => toast.remove(), 300); }, duration);
}

// ── Auth Guard ───────────────────────────────
function requireAuth() {
  if (!localStorage.getItem('token')) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

// ── Get Logged-in User ───────────────────────
function getUser() {
  try { return JSON.parse(localStorage.getItem('user') || '{}'); } catch { return {}; }
}

// ── Logout ───────────────────────────────────
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '../index.html';
}

// ── API Helper ───────────────────────────────
async function api(path, method = 'GET', body = null) {
  const token = localStorage.getItem('token');
  const opts = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  };
  if (body) opts.body = JSON.stringify(body);
  try {
    const res = await fetch(`/api${path}`, opts);
    if (res.status === 401) { logout(); return null; }
    return await res.json();
  } catch (err) {
    console.error('API error:', err);
    return null;
  }
}

// ── Fill Sidebar User Info ───────────────────
function fillSidebarUser() {
  const user = getUser();
  const nameEl = document.getElementById('sbUserName');
  const emailEl = document.getElementById('sbUserEmail');
  if (nameEl && user.firstName) nameEl.textContent = `${user.firstName} ${user.lastName || ''}`;
  if (emailEl && user.email) emailEl.textContent = user.email;
}

// ── Mobile Sidebar Toggle ────────────────────
function initSidebar() {
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('hidden');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar?.classList.remove('open');
      overlay.classList.add('hidden');
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  fillSidebarUser();
  initSidebar();
});
