// Общие функции интерфейса Collably
(() => {
  'use strict';

  const THEME_KEY = 'collably_theme';
  const baseColors = [
    ['white', 'Белый', '#ffffff'],
    ['gray', 'Светло-серый', '#6f6f6f'],
    ['black', 'Чёрный', '#202124']
  ];
  const accentColors = [
    ['orange', 'Оранжевый', '#ff4b2b'],
    ['purple', 'Фиолетовый', '#9b6bff'],
    ['blue', 'Синий', '#3987f7'],
    ['green', 'Зелёный', '#20a879'],
    ['pink', 'Розовый', '#e84f91'],
    ['teal', 'Бирюзовый', '#16a6a1'],
    ['red', 'Красный', '#660000'],
    ['gold', 'Золотой', '#c99a2e'],
    ['yellow', 'Жёлтый', '#f2c94c'],
    ['lime', 'Лаймовый', '#a3d900'],
    ['mint', 'Мятный', '#75d9b2'],
    ['emerald', 'Изумрудный', '#087f5b'],
    ['forest', 'Лесной', '#245b3c'],
    ['sky', 'Небесный', '#65c7f2'],
    ['cyan', 'Голубой', '#00bcd4'],
    ['navy', 'Тёмно-синий', '#173b73'],
    ['indigo', 'Индиго', '#4b4ca8'],
    ['lavender', 'Лавандовый', '#b69cff'],
    ['plum', 'Сливовый', '#713b72'],
    ['magenta', 'Маджента', '#d0008f'],
    ['coral', 'Коралловый', '#ff786b'],
    ['salmon', 'Лососёвый', '#fa927d'],
    ['peach', 'Персиковый', '#ffb07c'],
    ['chocolate', 'Шоколадный', '#80502f'],
    ['copper', 'Медный', '#b86b3d'],
    ['bronze', 'Бронзовый', '#98713c'],
    ['silver', 'Серебристый', '#aeb8c2'],
    ['steel', 'Стальной', '#647b91'],
    ['slate', 'Сланцевый', '#65758b'],
    ['rose', 'Пыльная роза', '#c77b91'],
    ['wine', 'Бордовый', '#800f36'],
    ['cherry', 'Вишнёвый', '#b51f45'],
    ['khaki', 'Хаки', '#8a8b45'],
    ['olive', 'Оливковый', '#737b28'],
    ['turquoise', 'Бирюза', '#35c6bd'],
    ['ice', 'Ледяной', '#a6e3e9']
  ];
  const themeValue = (base, accent) => `${base}-${accent}`;

  const darkenHex = (hex, amount = 0.18) => {
    const value = hex.replace('#', '');
    const channels = [0, 2, 4].map(i => Math.max(0, Math.round(parseInt(value.slice(i, i + 2), 16) * (1 - amount))));
    return `#${channels.map(channel => channel.toString(16).padStart(2, '0')).join('')}`;
  };

  const safeGet = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const safeSet = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

  function applyTheme(theme) {
    const parts = String(theme || '').split('-');
    const base = ['white','gray','black'].includes(parts[0]) ? parts[0] : 'black';
    const selectedAccent = accentColors.find(([id]) => id === parts[1]) || accentColors[0];
    const accent = selectedAccent[0];
    const accentHex = selectedAccent[2];
    const value = themeValue(base, accent);
    document.documentElement.dataset.theme = value;
    // Применяем любой выбранный дополнительный цвет, а не только цвета из CSS-списка.
    document.documentElement.style.setProperty('--accent', accentHex);
    document.documentElement.style.setProperty('--accent-hover', darkenHex(accentHex));
    safeSet(THEME_KEY, value);
    document.querySelectorAll('[data-theme-base]').forEach(el => el.classList.toggle('selected', el.dataset.themeBase === base));
    document.querySelectorAll('[data-theme-accent]').forEach(el => el.classList.toggle('selected', el.dataset.themeAccent === accent));
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(safeGet(THEME_KEY) || 'black-orange');

    const topbar = document.querySelector('.topbar');
    const themeHost = topbar || document.querySelector('.auth-right');
    if (themeHost && !document.getElementById('themePicker')) {
      const wrap = document.createElement('div');
      wrap.className = 'theme-control';
      wrap.innerHTML = `<button type="button" class="icon-btn theme-trigger" aria-label="Цвет и оформление" aria-expanded="false" title="Цвет и оформление">◉</button>
        <div class="theme-popover"><strong class="theme-popover-title">Цвет и оформление</strong>
        <div class="theme-columns"><section><b>Основной цвет</b><div class="swatch-list">${baseColors.map(([id,label,color]) => `<button type="button" class="theme-swatch" data-theme-base="${id}" title="${label}" aria-label="${label}" style="--swatch:${color}"></button>`).join('')}</div></section>
        <section><b>Дополнительный цвет</b><div class="swatch-list">${accentColors.map(([id,label,color]) => `<button type="button" class="theme-swatch" data-theme-accent="${id}" title="${label}" aria-label="${label}" style="--swatch:${color}"></button>`).join('')}</div></section></div></div>`;
      const trigger = wrap.querySelector('.theme-trigger');
      trigger.addEventListener('click', () => {
        const opened = wrap.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(opened));
      });
      wrap.addEventListener('click', event => {
        const baseBtn = event.target.closest('[data-theme-base]');
        const accentBtn = event.target.closest('[data-theme-accent]');
        const current = (document.documentElement.dataset.theme || 'black-orange').split('-');
        if (baseBtn) applyTheme(themeValue(baseBtn.dataset.themeBase, current[1]));
        if (accentBtn) applyTheme(themeValue(current[0], accentBtn.dataset.themeAccent));
      });
      document.addEventListener('click', event => {
        if (!wrap.contains(event.target)) { wrap.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); }
      });
      if (topbar) topbar.insertBefore(wrap, topbar.querySelector('.dropdown') || null);
      else { wrap.classList.add('auth-theme-control'); themeHost.prepend(wrap); }
      applyTheme(document.documentElement.dataset.theme);
    }

    // Демо-уведомления: статические примеры без backend.
    const bell = document.querySelector('.topbar .icon-btn[aria-label="Уведомления"]');
    if (bell) {
      bell.classList.add('notification-trigger');
      bell.setAttribute('aria-expanded', 'false');
      const panel = document.createElement('div');
      panel.className = 'notification-panel';
      panel.innerHTML = '<strong>Уведомления</strong><article><span class="notification-dot"></span><div><b>Вас приняли в проект «Редизайн лендинга»</b><small>Только что</small></div></article><article><span class="notification-dot"></span><div><b>Вас пригласили в команду «Мобильное приложение»</b><small>2 часа назад</small></div></article><article><span class="notification-dot"></span><div><b>Ваш отклик на проект рассмотрен</b><small>Вчера</small></div></article>';
      bell.insertAdjacentElement('afterend', panel);
      bell.addEventListener('click', event => { event.stopPropagation(); panel.classList.toggle('is-open'); bell.setAttribute('aria-expanded', String(panel.classList.contains('is-open'))); });
      document.addEventListener('click', event => { if (!panel.contains(event.target) && event.target !== bell) { panel.classList.remove('is-open'); bell.setAttribute('aria-expanded','false'); } });
    }

    const sidebar = document.getElementById('sidebar');
    const main = document.getElementById('main');
    const toggle = document.getElementById('sidebarToggle');
    if (toggle && sidebar && main) {
      toggle.addEventListener('click', () => {
        const collapsed = sidebar.classList.toggle('collapsed');
        main.classList.toggle('expanded', collapsed);
        toggle.setAttribute('aria-expanded', String(!collapsed));
      });
    }

    document.querySelectorAll('[data-dropdown]').forEach(dropdown => {
      const trigger = dropdown.querySelector('[data-dropdown-toggle]');
      if (!trigger) return;
      const toggleDropdown = event => {
        event?.stopPropagation();
        document.querySelectorAll('[data-dropdown].is-open').forEach(item => {
          if (item !== dropdown) item.classList.remove('is-open');
        });
        dropdown.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(dropdown.classList.contains('is-open')));
      };
      trigger.addEventListener('click', toggleDropdown);
      trigger.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleDropdown(event);
        }
      });
    });

    document.addEventListener('click', event => {
      document.querySelectorAll('[data-dropdown].is-open').forEach(item => {
        if (!item.contains(event.target)) item.classList.remove('is-open');
      });
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        document.querySelectorAll('[data-dropdown].is-open').forEach(item => item.classList.remove('is-open'));
      }
    });

    const profileKey = 'collably_profile';
    const updateAvatar = value => {
      const avatar = document.getElementById('topAvatar');
      if (!avatar) return;
      try {
        const data = JSON.parse(value || 'null');
        if (data?.avatar) avatar.src = data.avatar;
      } catch {}
    };
    updateAvatar(safeGet(profileKey));
    window.addEventListener('storage', event => {
      if (event.key === profileKey) updateAvatar(event.newValue);
      if (event.key === THEME_KEY && event.newValue) applyTheme(event.newValue);
    });

    ['logoutLink', 'dropdownLogout'].forEach(id => {
      document.getElementById(id)?.addEventListener('click', event => {
        event.preventDefault();
        try { localStorage.removeItem('collably_user'); } catch {}
        location.href = 'register.html';
      });
    });
  });
})();
