// Lovina demo: login/register, dashboard, dan profil pengguna.
// Data disimpan di localStorage browser. Untuk aplikasi publik, gunakan backend/database
// dan penyimpanan password yang aman (hash), bukan menyimpan password polos di browser.

const loginView = document.getElementById('login-view');
const registerView = document.getElementById('register-view');
const authCard = document.getElementById('auth-card');
const dashboardView = document.getElementById('dashboard-view');
let currentAccount = null;
let pendingPhoto = '';

function showAuth(viewName) {
  loginView.classList.toggle('active', viewName === 'login');
  registerView.classList.toggle('active', viewName === 'register');
  document.getElementById('login-message').textContent = '';
  document.getElementById('register-message').textContent = '';
}

document.querySelectorAll('[data-show]').forEach(button => {
  button.addEventListener('click', () => showAuth(button.dataset.show));
});

document.querySelectorAll('[data-toggle]').forEach(button => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.toggle);
    input.type = input.type === 'password' ? 'text' : 'password';
  });
});

function getAccounts() {
  try { return JSON.parse(localStorage.getItem('lovinaAccounts') || '[]'); }
  catch { return []; }
}
function saveAccounts(accounts) {
  localStorage.setItem('lovinaAccounts', JSON.stringify(accounts));
}
function accountIndex() {
  return getAccounts().findIndex(account => account.username.toLowerCase() === currentAccount.username.toLowerCase());
}
function updateCurrentAccount(updated) {
  const accounts = getAccounts();
  const index = accountIndex();
  if (index < 0) return;
  accounts[index] = { ...accounts[index], ...updated };
  saveAccounts(accounts);
  currentAccount = accounts[index];
}
function initials(name) {
  return (name || 'L').trim().split(/\s+/).slice(0,2).map(part => part[0]).join('').toUpperCase();
}

document.getElementById('register-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('register-name').value.trim();
  const username = document.getElementById('register-username').value.trim();
  const password = document.getElementById('register-password').value;
  const confirmPassword = document.getElementById('confirm-password').value;
  const message = document.getElementById('register-message');
  if (password.length < 6) { message.textContent = 'Password minimal 6 karakter.'; return; }
  if (password !== confirmPassword) { message.textContent = 'Konfirmasi password belum sama.'; return; }
  const accounts = getAccounts();
  if (accounts.some(account => account.username.toLowerCase() === username.toLowerCase())) {
    message.textContent = 'Username sudah digunakan. Silakan pilih username lain.'; return;
  }
  accounts.push({ name, username, password, profile: { age:'', location:'', bio:'', photo:'' } });
  saveAccounts(accounts);
  document.getElementById('register-form').reset();
  document.getElementById('login-username').value = username;
  showAuth('login');
  document.getElementById('login-message').textContent = 'Registrasi berhasil! Silakan login dengan akun baru kamu.';
});

function openDashboard(account) {
  currentAccount = account;
  authCard.hidden = true;
  dashboardView.hidden = false;
  document.title = 'Lovina — Dashboard';
  document.getElementById('welcome-name').textContent = account.name.split(' ')[0];
  document.getElementById('header-greeting').textContent = 'Hi, ' + account.name.split(' ')[0];
  loadProfile();
  showDashboardPage('home-page');
}
document.getElementById('login-form').addEventListener('submit', event => {
  event.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const account = getAccounts().find(item =>
    item.username.toLowerCase() === username.toLowerCase() && item.password === password
  );
  if (!account) {
    document.getElementById('login-message').textContent = 'Username atau password salah. Coba lagi atau daftar akun baru.';
    return;
  }
  openDashboard(account);
});

function showDashboardPage(pageId) {
  document.querySelectorAll('.dashboard-page').forEach(page => page.classList.toggle('active', page.id === pageId));
  document.querySelectorAll('.nav-button').forEach(button => button.classList.toggle('active', button.dataset.page === pageId));
}
document.querySelectorAll('[data-page]').forEach(button => {
  button.addEventListener('click', () => showDashboardPage(button.dataset.page));
});

function loadProfile() {
  const profile = currentAccount.profile || {};
  document.getElementById('profile-name').value = currentAccount.name || '';
  document.getElementById('profile-age').value = profile.age || '';
  document.getElementById('profile-location').value = profile.location || '';
  document.getElementById('profile-bio').value = profile.bio || '';
  pendingPhoto = profile.photo || '';
  renderProfile();
}
function renderProfile() {
  const name = document.getElementById('profile-name').value || currentAccount.name || 'Nama Pengguna';
  const age = document.getElementById('profile-age').value;
  const location = document.getElementById('profile-location').value;
  const bio = document.getElementById('profile-bio').value;
  document.getElementById('preview-name').textContent = name;
  document.getElementById('preview-username').textContent = '@' + currentAccount.username;
  document.getElementById('preview-location').textContent = location ? '⌖ ' + location : '＋ Tambahkan lokasi';
  document.getElementById('preview-bio').textContent = bio || 'Ceritakan sedikit tentang dirimu...';
  document.getElementById('preview-age').textContent = age ? age + ' tahun' : 'Umur belum diisi';
  document.getElementById('avatar-initial').textContent = initials(name);
  const image = document.getElementById('avatar-image');
  if (pendingPhoto) { image.src = pendingPhoto; image.hidden = false; document.getElementById('avatar-initial').hidden = true; }
  else { image.hidden = true; document.getElementById('avatar-initial').hidden = false; }
}
['profile-name','profile-age','profile-location','profile-bio'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderProfile);
});
document.getElementById('profile-photo').addEventListener('change', event => {
  const file = event.target.files[0];
  const message = document.getElementById('profile-message');
  if (!file) return;
  if (!file.type.startsWith('image/')) { message.textContent = 'Pilih file gambar.'; event.target.value = ''; return; }
  if (file.size > 2 * 1024 * 1024) { message.textContent = 'Ukuran foto maksimal 2 MB.'; event.target.value = ''; return; }
  const reader = new FileReader();
  reader.onload = () => { pendingPhoto = reader.result; message.textContent = ''; renderProfile(); };
  reader.readAsDataURL(file);
});
document.getElementById('profile-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('profile-name').value.trim();
  const age = document.getElementById('profile-age').value;
  const location = document.getElementById('profile-location').value.trim();
  const bio = document.getElementById('profile-bio').value.trim();
  const message = document.getElementById('profile-message');
  if (!name) { message.textContent = 'Nama lengkap wajib diisi.'; return; }
  if (age && (Number(age) < 18 || Number(age) > 100)) { message.textContent = 'Umur harus antara 18–100 tahun.'; return; }
  updateCurrentAccount({ name, profile: { age, location, bio, photo: pendingPhoto } });
  document.getElementById('welcome-name').textContent = name.split(' ')[0];
  document.getElementById('header-greeting').textContent = 'Hi, ' + name.split(' ')[0];
  message.style.color = '#398a64';
  message.textContent = 'Profil berhasil disimpan!';
  renderProfile();
});
document.getElementById('cancel-profile').addEventListener('click', () => {
  loadProfile();
  document.getElementById('profile-message').textContent = '';
});
document.getElementById('logout-button').addEventListener('click', () => {
  currentAccount = null;
  dashboardView.hidden = true;
  authCard.hidden = false;
  document.getElementById('login-form').reset();
  document.title = 'Lovina — Sign In';
  showAuth('login');
});
document.getElementById('forgot-button').addEventListener('click', () => {
  document.getElementById('login-message').textContent = 'Untuk demo ini, silakan hubungi admin atau buat akun baru jika lupa password.';
});
