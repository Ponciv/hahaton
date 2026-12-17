@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

:root {
  --bg-body: #141414;
  --bg-sidebar: #1A1A1A;
  --bg-card: #242424;
  --bg-hover: #2E2E2E;
  --text-main: #F5F5F5;
  --text-muted: #888888;
  --accent: #FF4B2B;
  --accent-hover: #E03E20;
  --cream: #FDF6E3;
  --cream-text: #1A1A1A;
  --border: #333333;
  --radius-lg: 24px;
  --radius-md: 16px;
  --radius-sm: 12px;
  --sidebar-w: 240px;
  --sidebar-w-collapsed: 80px;
  --nav-h: 72px;
  --transition-speed: 0.3s;
}

* { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Inter', sans-serif; }
body { background: var(--bg-body); color: var(--text-main); display: flex; min-height: 100vh; overflow-x: hidden; }
a { text-decoration: none; color: inherit; }
ul { list-style: none; }
button { cursor: pointer; border: none; background: none; font-family: inherit; }
input, textarea, select { font-family: inherit; }

/* --- Модальные окна --- */
.modal-overlay {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center;
  z-index: 2000; opacity: 0; visibility: hidden; transition: all 0.3s;
}
.modal-overlay.active { opacity: 1; visibility: visible; }
.modal-content {
  background: var(--bg-card); border-radius: var(--radius-lg); padding: 32px;
  width: 100%; max-width: 500px; border: 1px solid var(--border);
  max-height: 90vh; overflow-y: auto;
  transform: translateY(20px); transition: transform 0.3s;
}
.modal-overlay.active .modal-content { transform: translateY(0); }
.modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.modal-header h2 { font-size: 24px; }
.modal-close { color: var(--text-muted); font-size: 24px; line-height: 1; }
.modal-close:hover { color: var(--text-main); }

/* --- Sidebar --- */
.sidebar {
  width: var(--sidebar-w); background: var(--bg-sidebar); border-right: 1px solid var(--border);
  position: fixed; top: 0; left: 0; bottom: 0; padding: 32px 16px;
  display: flex; flex-direction: column; z-index: 1000;
  transition: width var(--transition-speed) ease, padding var(--transition-speed) ease;
  overflow: hidden;
}
.sidebar.collapsed { width: var(--sidebar-w-collapsed); padding: 32px 12px; }
.sidebar.collapsed .logo span, .sidebar.collapsed .nav-item span, .sidebar.collapsed .logout span, .sidebar.collapsed .sidebar-toggle span { display: none; }
.sidebar.collapsed .logo, .sidebar.collapsed .nav-item, .sidebar.collapsed .logout, .sidebar.collapsed .sidebar-toggle { justify-content: center; padding: 14px 0; }
.sidebar.collapsed .logo { margin-bottom: 30px; }
.sidebar.collapsed .nav-item svg, .sidebar.collapsed .logout svg, .sidebar.collapsed .sidebar-toggle svg { margin: 0; }

.logo { display: flex; align-items: center; gap: 12px; font-size: 20px; font-weight: 700; margin-bottom: 40px; padding-left: 12px; white-space: nowrap; transition: all var(--transition-speed); }
.logo svg { width: 24px; height: 24px; color: var(--accent); flex-shrink: 0; }
.nav-links { display: flex; flex-direction: column; gap: 6px; flex-grow: 1; }
.nav-item {
  display: flex; align-items: center; gap: 14px; padding: 14px 16px;
  border-radius: var(--radius-sm); color: var(--text-muted); font-size: 15px; font-weight: 500;
  transition: all 0.2s; white-space: nowrap;
}
.nav-item svg { width: 20px; height: 20px; flex-shrink: 0; }
.nav-item:hover { background: var(--bg-hover); color: var(--text-main); }
.nav-item.active { background: var(--accent); color: #fff; }
.sidebar-decor { position: relative; height: 150px; margin-top: auto; overflow: hidden; pointer-events: none; transition: opacity 0.3s; }
.sidebar.collapsed .sidebar-decor { opacity: 0; }
.sidebar-decor svg { position: absolute; bottom: -20px; left: 0; width: 200px; opacity: 0.9; }
.logout { display: flex; align-items: center; gap: 14px; padding: 14px 16px; color: var(--text-muted); font-size: 15px; margin-top: 10px; white-space: nowrap; }
.logout:hover { color: var(--text-main); }
.logout svg { flex-shrink: 0; }

.sidebar-toggle {
  display: flex; align-items: center; gap: 14px; padding: 14px 16px;
  color: var(--text-muted); font-size: 15px; margin-top: auto; white-space: nowrap; cursor: pointer;
  border-top: 1px solid var(--border); border-radius: 0; width: 100%; text-align: left;
}
.sidebar-toggle:hover { color: var(--text-main); }
.sidebar-toggle svg { width: 20px; height: 20px; flex-shrink: 0; transition: transform 0.3s; }
.sidebar.collapsed .sidebar-toggle svg { transform: rotate(180deg); }

/* --- Main --- */
.main { margin-left: var(--sidebar-w); flex-grow: 1; display: flex; flex-direction: column; transition: margin-left var(--transition-speed) ease; min-height: 100vh; }
.main.expanded { margin-left: var(--sidebar-w-collapsed); }

.topbar {
  height: var(--nav-h); display: flex; align-items: center; justify-content: flex-end; gap: 20px;
  padding: 0 40px; position: sticky; top: 0; background: var(--bg-body); z-index: 900;
}
.search { position: relative; width: 300px; }
.search svg { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: var(--text-muted); width: 18px; }
.search input {
  width: 100%; background: var(--bg-card); border: 1px solid var(--border);
  border-radius: 30px; padding: 12px 16px 12px 46px; color: var(--text-main); outline: none;
}
.search input:focus { border-color: var(--accent); }
.icon-btn { width: 40px; height: 40px; border-radius: 50%; background: var(--bg-card); color: var(--text-muted); display: flex; align-items: center; justify-content: center; }
.icon-btn:hover { background: var(--bg-hover); color: var(--text-main); }
.avatar { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 2px solid var(--accent); cursor: pointer; }

.content { padding: 0 40px 40px; flex-grow: 1; }

/* --- Dropdown --- */
.dropdown { position: relative; }
.dropdown-menu {
  position: absolute; top: 120%; right: 0; min-width: 200px;
  background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-sm);
  padding: 8px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);
  opacity: 0; visibility: hidden; transform: translateY(-10px);
  transition: opacity 0.2s, transform 0.2s, visibility 0.2s; z-index: 1000;
}
.dropdown.is-open .dropdown-menu { opacity: 1; visibility: visible; transform: translateY(0); }
.dropdown-item { display: block; padding: 12px 16px; border-radius: 8px; color: var(--text-main); font-size: 14px; transition: background 0.2s; }
.dropdown-item:hover { background: var(--bg-hover); }
.dropdown-divider { height: 1px; background: var(--border); margin: 6px 0; }

/* --- UI --- */
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 14px 24px; border-radius: 30px; font-size: 15px; font-weight: 500; transition: 0.2s; white-space: nowrap; }
.btn-primary { background: var(--accent); color: #fff; }
.btn-primary:hover { background: var(--accent-hover); }
.btn-outline { border: 1px solid var(--border); color: var(--text-main); background: transparent; }
.btn-outline:hover { border-color: var(--text-main); }
.btn-cream { background: var(--cream); color: var(--cream-text); }
.btn-cream:hover { background: #fff; }
.btn-sm { padding: 8px 16px; font-size: 13px; }
.btn-ghost { color: var(--text-muted); padding: 8px; border-radius: 50%; }
.btn-ghost:hover { color: var(--text-main); background: var(--bg-hover); }
.btn-danger-outline { border: 1px solid var(--border); color: var(--text-muted); background: transparent; }
.btn-danger-outline:hover { border-color: #e5484d; color: #e5484d; }

.card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 24px; }
.card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.card-title { font-size: 22px; font-weight: 600; }
.link-all { color: var(--accent); font-size: 14px; font-weight: 500; display: flex; align-items: center; gap: 4px; cursor: pointer; }

/* --- Формы --- */
.form-group { margin-bottom: 16px; }
.form-group label { display: block; font-size: 13px; color: var(--text-muted); margin-bottom: 6px; }
.form-control { width: 100%; background: var(--bg-body); border: 1px solid var(--border); padding: 14px 16px; border-radius: var(--radius-sm); color: var(--text-main); outline: none; font-size: 14px; }
.form-control:focus { border-color: var(--accent); }
.form-control.invalid { border-color: #e5484d; }
textarea.form-control { resize: vertical; min-height: 80px; }
.field-error { color: #e5484d; font-size: 12px; margin-top: 4px; display: none; }
.field-error.visible { display: block; }
.form-hint { font-size: 12px; color: var(--text-muted); margin-top: 4px; }

/* --- Баннер --- */
.banner { background: var(--cream); color: var(--cream-text); border-radius: var(--radius-lg); padding: 48px; position: relative; overflow: hidden; margin-bottom: 40px; }
.banner-content { position: relative; z-index: 2; max-width: 550px; }
.banner h1 { font-size: 40px; font-weight: 700; line-height: 1.2; margin-bottom: 16px; }
.banner h1 span { color: var(--accent); }
.banner p { font-size: 16px; color: #555; margin-bottom: 32px; line-height: 1.5; }
.banner-decor { position: absolute; right: -20px; bottom: -30px; width: 350px; opacity: 0.9; }

/* --- Проекты --- */
.projects-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; gap: 16px; flex-wrap: wrap; }
.projects-header h1 { font-size: 40px; font-weight: 700; }
.projects-header h1 span { color: var(--accent); }
.projects-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.project-card { padding: 24px; display: flex; flex-direction: column; transition: transform 0.2s, border-color 0.2s; }
.project-card:hover { transform: translateY(-2px); border-color: var(--text-muted); }
.project-card.hidden { display: none; }
.project-card-top { display: flex; gap: 16px; margin-bottom: 20px; }
.project-icon { width: 56px; height: 56px; border-radius: 14px; background: var(--accent); display: flex; align-items: center; justify-content: center; color: #fff; flex-shrink: 0; }
.project-icon.cream { background: var(--cream); color: var(--accent); }
.project-info h3 { font-size: 16px; font-weight: 600; margin-bottom: 6px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.project-info p { font-size: 13px; color: var(--text-muted); line-height: 1.4; }
.project-card-footer { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 16px; margin-top: auto; gap: 12px; }
.status { font-size: 12px; padding: 6px 12px; border-radius: 20px; display: flex; align-items: center; gap: 6px; }
.status.active { background: rgba(76, 175, 80, 0.15); color: #4CAF50; }
.status.archive { background: var(--bg-body); color: var(--text-muted); }
.status.done { background: var(--bg-body); color: var(--text-main); }
.status-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.avatars { display: flex; align-items: center; }
.avatars img, .avatars span { width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--bg-card); margin-left: -8px; }
.avatars span { background: var(--bg-body); color: var(--text-main); font-size: 11px; display: flex; align-items: center; justify-content: center; font-weight: 600; }
.project-date { font-size: 13px; color: var(--text-muted); }

.applications-badge {
  background: var(--accent); color: white; font-size: 11px; padding: 2px 8px; border-radius: 10px;
  font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;
  transition: background 0.2s; margin-left: 8px;
}
.applications-badge:hover { background: var(--accent-hover); }
.btn-archive-toggle { font-size: 12px; color: var(--text-muted); background: transparent; padding: 4px 8px; border-radius: 4px; border: 1px solid var(--border); white-space: nowrap; }
.btn-archive-toggle:hover { color: var(--text-main); border-color: var(--text-main); }

/* --- Иконки --- */
.icon-picker { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-bottom: 20px; }
.icon-option {
  width: 48px; height: 48px; border-radius: 12px; border: 2px solid var(--border);
  display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.2s;
  color: var(--text-muted);
}
.icon-option:hover { border-color: var(--text-muted); }
.icon-option.selected { border-color: var(--accent); background: rgba(255, 75, 43, 0.1); color: var(--accent); }
.icon-option svg { width: 24px; height: 24px; }

/* --- Регистрация --- */
.auth-page { display: flex; width: 100%; min-height: 100dvh; padding: 40px; justify-content: center; align-items: center; background: var(--bg-body); }
.auth-card { display: flex; width: 1000px; height: 700px; background: var(--bg-card); border-radius: var(--radius-lg); overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
.auth-left { flex: 1; background: var(--cream); padding: 48px; color: var(--cream-text); position: relative; display: flex; flex-direction: column; }
.auth-left .logo { color: var(--cream-text); margin-bottom: 60px; }
.auth-left h2 { font-size: 48px; line-height: 1.1; margin-bottom: 16px; }
.auth-left h2 span { color: var(--accent); }
.auth-left p { font-size: 16px; color: #555; line-height: 1.5; max-width: 300px; }
.auth-left .auth-decor { position: absolute; bottom: -20px; left: -20px; width: 120%; opacity: 0.9; }
.auth-right { flex: 1; padding: 48px; display: flex; flex-direction: column; justify-content: center; }
.auth-right h1 { font-size: 32px; margin-bottom: 12px; }
.auth-sub { color: var(--text-muted); margin-bottom: 32px; font-size: 14px; }
.auth-sub a { color: var(--accent); font-weight: 500; }
.auth-form { display: flex; flex-direction: column; gap: 16px; }
.input-group { position: relative; }
.input-group svg { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: var(--text-muted); width: 18px; }
.input-group input { width: 100%; background: var(--bg-body); border: 1px solid var(--border); padding: 16px 16px 16px 48px; border-radius: var(--radius-sm); color: var(--text-main); outline: none; }
.input-group input:focus { border-color: var(--accent); }
.auth-form .btn { width: 100%; margin-top: 8px; }
.divider { display: flex; align-items: center; gap: 16px; margin: 24px 0; color: var(--text-muted); font-size: 13px; }
.divider::before, .divider::after { content: ''; flex-grow: 1; height: 1px; background: var(--border); }
.social-btn { width: 100%; padding: 14px; background: transparent; border: 1px solid var(--border); border-radius: var(--radius-sm); color: var(--text-main); display: flex; align-items: center; justify-content: center; gap: 12px; font-weight: 500; margin-bottom: 12px; }
.social-btn:hover { background: var(--bg-body); }
.auth-terms { text-align: center; color: var(--text-muted); font-size: 12px; margin-top: 24px; }
.auth-terms a { color: var(--accent); }

/* --- Профиль --- */
.profile-banner { 
  background: linear-gradient(135deg, #FDF6E3 50%, #FFD6C9 100%); 
  border-radius: var(--radius-lg); padding: 48px; display: flex; flex-direction: column; align-items: center; text-align: center;
  color: var(--cream-text); margin-bottom: 40px; position: relative; 
}
.profile-avatar-wrap { position: relative; margin-bottom: 24px; }
.profile-avatar { width: 140px; height: 140px; border-radius: 50%; border: 4px solid var(--accent); object-fit: cover; }
.profile-info h1 { font-size: 32px; margin-bottom: 6px; font-weight: 700; color: #1A1A1A; }
.profile-info .handle { color: #555; font-size: 16px; margin-bottom: 12px; }
.profile-info p { max-width: 500px; line-height: 1.5; margin-bottom: 24px; font-size: 15px; color: #333; }
.tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 32px; }
.tag { background: rgba(0,0,0,0.08); padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: 500; color: #1A1A1A; transition: transform 0.2s; }
.tag:hover { transform: translateY(-1px); }

.stats { display: flex; justify-content: center; gap: 80px; margin-bottom: 40px; }
.stat { text-align: center; }
.stat h2 { font-size: 28px; font-weight: 700; margin-bottom: 4px; }
.stat p { font-size: 14px; color: var(--text-muted); }

.profile-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
.list-item { display: flex; align-items: center; gap: 16px; padding: 16px 0; border-bottom: 1px solid var(--border); }
.list-item:last-child { border-bottom: none; }
.list-item .project-icon { width: 48px; height: 48px; border-radius: 12px; }
.list-item .info { flex-grow: 1; }
.list-item .info h4 { font-size: 15px; margin-bottom: 4px; }
.list-item .info p { font-size: 13px; color: var(--text-muted); }
.about-text { font-size: 14px; color: var(--text-muted); line-height: 1.6; margin-bottom: 24px; }
.contact-item { display: flex; align-items: center; gap: 12px; font-size: 14px; color: var(--text-muted); margin-bottom: 16px; }
.contact-item svg { width: 18px; height: 18px; color: var(--text-main); }
.socials { display: flex; gap: 12px; margin-top: 20px; }
.socials svg { width: 24px; height: 24px; color: var(--text-main); }

.avatar-upload { display: none; }

/* --- Toast --- */
.toast-container {
  position: fixed; bottom: 24px; right: 24px; z-index: 3000;
  display: flex; flex-direction: column; gap: 10px;
}
.toast {
  background: var(--bg-card); color: var(--text-main);
  border: 1px solid var(--border); border-left: 4px solid var(--accent);
  padding: 14px 20px; border-radius: var(--radius-sm);
  box-shadow: 0 10px 30px rgba(0,0,0,0.5); font-size: 14px;
  animation: toastIn 0.3s ease; max-width: 320px;
}
.toast.error { border-left-color: #e5484d; }
.toast.success { border-left-color: #4CAF50; }
@keyframes toastIn { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }

.profile-flash { animation: flash 0.6s ease; }
@keyframes flash { 0% { opacity: 0.4; } 100% { opacity: 1; } }

.modal-actions { display: flex; gap: 8px; margin-top: 16px; }
.modal-actions .btn { flex: 1; }
.count-hint { font-size: 12px; color: var(--text-muted); margin-top: 4px; }

@media (max-width: 1024px) {
  .projects-grid, .profile-grid { grid-template-columns: 1fr; }
  .auth-card { flex-direction: column; height: auto; }
  .auth-left { padding: 32px; }
  .profile-banner { padding: 32px 16px; }
  .icon-picker { grid-template-columns: repeat(4, 1fr); }
  .content { padding: 0 20px 20px; }
  .topbar { padding: 0 20px; }
  .search { width: 200px; }
  .projects-header h1 { font-size: 28px; }
  .banner { padding: 32px 24px; }
  .banner h1 { font-size: 28px; }
}
/* Темы: переключаются через data-theme на корневом элементе */
:root { color-scheme: dark; }
html[data-theme^="light"] { color-scheme: light; }
html[data-theme^="light"] {
  --bg-body:#f4f5f8; --bg-sidebar:#ffffff; --bg-card:#ffffff; --bg-hover:#edf0f5;
  --text-main:#202432; --text-muted:#697386; --border:#e0e4eb;
  --cream:#fff4e8; --cream-text:#24242a;
}
html[data-theme^="dark"] {
  --bg-body:#141414; --bg-sidebar:#1a1a1a; --bg-card:#242424; --bg-hover:#303030;
  --text-main:#f5f5f5; --text-muted:#999999; --border:#373737;
}
html[data-theme$="orange"] { --accent:#ff4b2b; --accent-hover:#e03e20; }
html[data-theme$="purple"] { --accent:#9b6bff; --accent-hover:#8050e8; }
html[data-theme$="blue"] { --accent:#3987f7; --accent-hover:#246bd0; }
html[data-theme$="green"] { --accent:#20a879; --accent-hover:#16845e; }
html[data-theme$="pink"] { --accent:#e84f91; --accent-hover:#c93676; }
html[data-theme^="light"] .topbar { background:var(--bg-body); }
html[data-theme^="light"] .dropdown-menu,
html[data-theme^="light"] .toast { box-shadow:0 10px 30px rgba(25,35,55,.12); }
.theme-control { display:flex; align-items:center; gap:8px; color:var(--text-muted); font-size:12px; white-space:nowrap; }
.theme-control select {
  max-width:180px; padding:9px 28px 9px 11px; border:1px solid var(--border);
  border-radius:10px; color:var(--text-main); background:var(--bg-card); outline:none;
}
.theme-control select:focus { border-color:var(--accent); }
button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {
  outline:2px solid var(--accent); outline-offset:2px;
}
@media (max-width:640px) {
  .topbar { gap:10px; padding:0 14px; }
  .theme-control span { display:none; }
  .theme-control select { max-width:132px; font-size:11px; padding:8px 5px; }
  .content { padding:0 14px 24px; }
  .stats { gap:24px; flex-wrap:wrap; }
  .auth-page { padding:14px; }
  .auth-right { padding:28px 22px; }
}

.project-heading-row{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;width:100%}.project-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}

.auth-theme-control{align-self:flex-end;margin:-18px 0 18px}.auth-theme-control span{display:inline}


/* Компактное меню выбора темы рядом с уведомлениями */
.theme-control { position:relative; display:flex; align-items:center; }
.theme-trigger { flex:0 0 40px; }
.theme-popover { position:absolute; top:calc(100% + 12px); right:0; z-index:1100; width:230px; padding:14px; border:1px solid var(--border); border-radius:14px; background:var(--bg-card); box-shadow:0 14px 36px rgba(0,0,0,.22); display:none; }
.theme-control.is-open .theme-popover { display:block; }
.theme-popover-title { display:block; color:var(--text-main); font-size:13px; font-weight:600; margin-bottom:9px; }
.theme-popover select, .profile-skin-control select { width:100%; border:1px solid var(--border); border-radius:9px; padding:9px 10px; color:var(--text-main); background:var(--bg-body); }
.theme-popover select:focus, .profile-skin-control select:focus { outline:2px solid var(--accent); outline-offset:2px; }

/* Иконки в выборе проекта выглядят так же, как на карточках */
.icon-option { background:var(--cream); color:var(--accent); border-color:transparent; }
.icon-option.selected { background:var(--cream); border-color:var(--accent); color:var(--accent); box-shadow:0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent); }
.icon-option svg { width:24px; height:24px; }
.profile-skin-control { position:absolute; top:16px; right:18px; z-index:2; display:flex; align-items:center; gap:8px; padding:7px 9px; border-radius:10px; background:rgba(255,255,255,.65); color:#333; font-size:12px; }
.profile-skin-control select { width:auto; min-width:112px; background:rgba(255,255,255,.8); color:#222; border-color:rgba(0,0,0,.12); padding:6px 8px; }
.profile-banner[data-profile-skin="cream"] { background:linear-gradient(135deg,#fdf6e3 50%,#ffd6c9 100%); }
.profile-banner[data-profile-skin="lavender"] { background:linear-gradient(135deg,#f1eaff 0%,#d9c8ff 100%); }
.profile-banner[data-profile-skin="sky"] { background:linear-gradient(135deg,#e8f4ff 0%,#c7e4ff 100%); }
.profile-banner[data-profile-skin="mint"] { background:linear-gradient(135deg,#e6f7ef 0%,#bdebd5 100%); }
.profile-banner[data-profile-skin="rose"] { background:linear-gradient(135deg,#fff0f3 0%,#ffd0dc 100%); }
.profile-banner[data-profile-skin="sand"] { background:linear-gradient(135deg,#f7eddf 0%,#e8d2b5 100%); }
@media(max-width:600px) { .profile-skin-control { position:static; align-self:flex-end; margin-bottom:12px; } }


/* Единый размер и визуальный масштаб пиктограмм проектов */
.project-icon { width:56px; height:56px; min-width:56px; min-height:56px; }
.project-icon svg { display:block; width:26px !important; height:26px !important; flex:0 0 26px; }
.icon-option { width:48px; height:48px; min-width:48px; min-height:48px; }
.icon-option svg { display:block; width:24px !important; height:24px !important; flex:0 0 24px; }
.profile-skin-edit select { width:100%; border:1px solid var(--border); border-radius:9px; padding:10px 12px; color:var(--text-main); background:var(--bg-body); }


/* Сохранённые проекты и рекомендации */
.project-heading-row { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; width:100%; }
.project-actions { display:flex; align-items:center; justify-content:flex-end; gap:6px; flex-wrap:wrap; }
.btn-project-edit { font-size:12px; color:var(--text-muted); background:transparent; padding:4px 8px; border:1px solid var(--border); border-radius:4px; white-space:nowrap; }
.btn-project-edit:hover { color:var(--text-main); border-color:var(--text-main); }
.project-owner-avatar { object-fit:cover; }
.recommendation-card { position:relative; overflow:hidden; transition:transform .32s ease, opacity .32s ease; }
.recommendation-card.recommendation-slide-out { transform:translateX(45px); opacity:0; }
.recommendation-card.recommendation-finished { min-height:120px; }
.recommendation-counter { color:var(--text-muted); font-size:12px; white-space:nowrap; }
.recommendation-end { width:100%; color:var(--text-muted); font-size:13px; margin-top:10px; }
@media (max-width: 700px) { .project-heading-row { flex-direction:column; } .project-actions { justify-content:flex-start; } }


/* Палитра темы: два независимых столбца */
.theme-control { position:relative; }
.theme-trigger { font-size:20px; line-height:1; }
.theme-popover { width:310px; }
.theme-columns { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
.theme-columns section { min-width:0; }
.theme-columns b { display:block; font-size:12px; color:var(--text-muted); margin:4px 0 10px; }
.swatch-list { display:grid; grid-template-columns:repeat(3, 30px); gap:9px; }
.theme-swatch { width:28px; height:28px; border-radius:50%; border:2px solid var(--border); background:var(--swatch); cursor:pointer; padding:0; }
.theme-swatch.selected { outline:2px solid var(--accent); outline-offset:3px; border-color:#fff; }
.theme-swatch[data-theme-base="black"] { box-shadow:inset 0 0 0 1px #555; }
.theme-popover-title { margin-bottom:14px; }

/* Три базовых оттенка поверхности */
html[data-theme^="white"] { color-scheme:light; --bg-body:#ffffff; --bg-sidebar:#f8f8f8; --bg-card:#ffffff; --bg-hover:#f2f3f5; --text-main:#202124; --text-muted:#70757d; --border:#e4e6e9; --cream:#fff4e8; --cream-text:#24242a; }
html[data-theme^="gray"] { color-scheme:dark; --bg-body:#6f6f6f; --bg-sidebar:#646464; --bg-card:#5c5c5c; --bg-hover:#535353; --text-main:#ffffff; --text-muted:#f0f0f0; --border:#808080; --cream:#fff4e8; --cream-text:#24242a; }
html[data-theme^="black"] { color-scheme:dark; --bg-body:#141414; --bg-sidebar:#1a1a1a; --bg-card:#242424; --bg-hover:#303030; --text-main:#f5f5f5; --text-muted:#999999; --border:#373737; --cream:#fff4e8; --cream-text:#24242a; }
html[data-theme$="teal"] { --accent:#16a6a1; --accent-hover:#10847f; }
html[data-theme$="red"] { --accent:#660000; --accent-hover:#4d0000; }
html[data-theme$="gold"] { --accent:#c99a2e; --accent-hover:#a77d1e; }

/* Демо-уведомления */
.notification-trigger { position:relative; }
.notification-panel { display:none; position:absolute; z-index:1200; top:68px; right:74px; width:min(340px, calc(100vw - 28px)); padding:16px; border:1px solid var(--border); border-radius:14px; background:var(--bg-card); color:var(--text-main); box-shadow:0 16px 40px rgba(0,0,0,.24); }
.notification-panel.is-open { display:block; }
.notification-panel > strong { display:block; margin-bottom:12px; }
.notification-panel article { display:flex; gap:10px; padding:11px 0; border-top:1px solid var(--border); font-size:13px; line-height:1.4; }
.notification-panel small { display:block; color:var(--text-muted); margin-top:4px; }
.notification-dot { width:8px; height:8px; flex:0 0 8px; border-radius:50%; background:var(--accent); margin-top:5px; }

/* Живые подсказки поиска */
.search { position:relative; }
.search-suggestions { display:none; position:absolute; top:calc(100% + 8px); left:0; right:0; z-index:1150; padding:6px; border:1px solid var(--border); border-radius:12px; background:var(--bg-card); box-shadow:0 12px 30px rgba(0,0,0,.18); }
.search-suggestions.is-open { display:block; }
.search-suggestions button { display:block; width:100%; padding:10px; border:0; border-radius:8px; background:transparent; color:var(--text-main); text-align:left; cursor:pointer; }
.search-suggestions button:hover { background:var(--bg-hover); }
.search-suggestions button:disabled { color:var(--text-muted); cursor:default; }

/* Палитра независимого фона профиля */
.profile-skin-swatches { display:flex; flex-wrap:wrap; gap:10px; margin-top:8px; }
.profile-skin-swatch { width:30px; height:30px; border-radius:50%; border:2px solid rgba(0,0,0,.12); background:var(--skin); cursor:pointer; padding:0; }
.profile-skin-swatch.selected { outline:2px solid var(--accent); outline-offset:3px; }
.profile-banner[data-profile-skin="ice"] { background:linear-gradient(135deg,#f3f5f8,#dce2ea); }
.profile-banner[data-profile-skin="peach"] { background:linear-gradient(135deg,#fff0e7,#ffc9a9); }
@media(max-width:600px) { .theme-popover { right:-42px; width:290px; } .notification-panel { right:10px; top:62px; } }
