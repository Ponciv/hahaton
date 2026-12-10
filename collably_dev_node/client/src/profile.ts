(function (): void {
  'use strict';

  const STORAGE_KEY = 'collably_profile';
  const DEFAULT_AVATAR = 'https://i.pravatar.cc/150?img=5';
  const MAX_AVATAR_SIZE = 2 * 1024 * 1024;
  const MAX_TAGS = 10;
  const MAX_TAG_LEN = 20;

  function closeModal(id: string): void {
    document.getElementById(id)?.classList.remove('active');
  }

  function showToast(message: string, type: 'success' | 'error' = 'success'): void {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  function escapeHtml(str: string): string {
    return String(str).replace(/[&<>"']/g, (s) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[s] as string));
  }

  function compressImage(file: File, maxSize = 400): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Ошибка чтения файла'));
      reader.onload = () => {
        const result = reader.result;
        if (typeof result !== 'string') {
          reject(new Error('Не удалось прочитать файл'));
          return;
        }
        const img = new Image();
        img.onerror = () => reject(new Error('Не удалось загрузить изображение'));
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          if (width > maxSize || height > maxSize) {
            const ratio = Math.min(maxSize / width, maxSize / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const context = canvas.getContext('2d');
          if (!context) {
            reject(new Error('Canvas недоступен'));
            return;
          }
          context.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        };
        img.src = result;
      };
      reader.readAsDataURL(file);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // ---------- Elements ----------
    const profileAvatar = document.querySelector<HTMLImageElement>('#profileAvatar');
    const topAvatar = document.querySelector<HTMLImageElement>('#topAvatar');
    const displayName = document.getElementById('displayName');
    const displayHandle = document.getElementById('displayHandle');
    const displayBio = document.getElementById('displayBio');
    const displayTags = document.getElementById('displayTags');
    const displayAbout = document.getElementById('displayAbout');
    const displayLocation = document.getElementById('displayLocation');
    const displayEmail = document.getElementById('displayEmail');
    const displayTelegram = document.getElementById('displayTelegram');
    const profileBanner = document.getElementById('profileBanner');
    const profileSkinPicker = document.querySelector<HTMLDivElement>('#profileSkinPicker');

    if (
      !profileAvatar || !displayName || !displayHandle || !displayBio || !displayTags ||
      !displayAbout || !displayLocation || !displayEmail || !displayTelegram || !profileBanner
    ) {
      console.warn('[collably] Missing required profile elements in DOM');
      return;
    }

    const skinKey = 'collably_profile_skin';
    const allowedSkins = ['cream', 'lavender', 'sky', 'mint', 'rose', 'sand', 'ice', 'peach'] as const;
    type Skin = typeof allowedSkins[number];

    let savedSkin: Skin = 'cream';
    try {
      const stored = localStorage.getItem(skinKey);
      if (stored && (allowedSkins as readonly string[]).includes(stored)) {
        savedSkin = stored as Skin;
      }
    } catch {}
    profileBanner.dataset.profileSkin = savedSkin;

    function selectProfileSkin(skin: string): void {
      const valid: Skin = (allowedSkins as readonly string[]).includes(skin) ? (skin as Skin) : 'cream';
      profileBanner!.dataset.profileSkin = valid;
      profileSkinPicker?.querySelectorAll<HTMLButtonElement>('[data-skin]').forEach((button) => {
        button.classList.toggle('selected', button.dataset.skin === valid);
      });
      try { localStorage.setItem(skinKey, valid); } catch {}
    }

    if (profileSkinPicker) {
      selectProfileSkin(savedSkin);
      profileSkinPicker.addEventListener('click', (e) => {
        if (!(e.target instanceof HTMLElement)) return;      // was HTMLDivElement
        const button = e.target.closest<HTMLButtonElement>('[data-skin]');
        if (!button) return;
        selectProfileSkin(button.dataset.skin ?? '');
      });
    }

    const editModal = document.getElementById('editModal');
    const modalAvatar = document.querySelector<HTMLImageElement>('#modalAvatar');
    const avatarInput = document.querySelector<HTMLInputElement>('#avatarInput');
    const changeAvatarBtn = document.getElementById('changeAvatarBtn');
    const avatarDrop = document.getElementById('avatarDrop');
    const inputName = document.querySelector<HTMLInputElement>('#inputName');
    const inputHandle = document.querySelector<HTMLInputElement>('#inputHandle');
    const inputLocation = document.querySelector<HTMLInputElement>('#inputLocation');
    const inputBio = document.querySelector<HTMLInputElement>('#inputBio');
    const inputAbout = document.querySelector<HTMLInputElement>('#inputAbout');
    const inputEmail = document.querySelector<HTMLInputElement>('#inputEmail');
    const inputTelegram = document.querySelector<HTMLInputElement>('#inputTelegram');
    const inputTags = document.querySelector<HTMLInputElement>('#inputTags');
    const bioCount = document.querySelector<HTMLSpanElement>('#bioCount');    // was 'bioCount'
    const aboutCount = document.getElementById('aboutCount');
    const tagsCount = document.getElementById('tagsCount');
    const editProfileForm = document.getElementById('editProfileForm');
    const editProfileBtn = document.getElementById('editProfileBtn');
    const resetProfileBtn = document.getElementById('resetProfileBtn');

    const errors = {
      name: document.getElementById('nameError'),
      handle: document.getElementById('handleError'),
      email: document.getElementById('emailError'),
      tags: document.getElementById('tagsError'),
      avatar: document.getElementById('avatarError'),
    } as const;
    type ErrorKey = keyof typeof errors;

    if (
      !editModal || !modalAvatar || !avatarInput || !changeAvatarBtn || !avatarDrop ||
      !inputName || !inputHandle || !inputLocation || !inputBio || !inputAbout ||
      !inputEmail || !inputTelegram || !inputTags || !bioCount || !aboutCount || !tagsCount ||
      !editProfileForm || !editProfileBtn || !resetProfileBtn ||
      !errors.name || !errors.handle || !errors.email || !errors.tags || !errors.avatar
    ) {
      console.warn('[collably] Missing required modal/form elements in DOM');
      return;
    }

    let lastFocusedElement: HTMLElement | null = null;   // was: = null
    let pendingAvatar: string | null = null;             // was: = null

    // ---------- Load ----------
    function loadProfile(): void {
      let data: Partial<{
        avatar: string; name: string; handle: string; bio: string; about: string;
        location: string; email: string; telegram: string; tags: string[];
      }> | null = null;
      try { data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null'); } catch (e) {}
      if (!data) return;

      const avatarSrc = data.avatar || DEFAULT_AVATAR;
      profileAvatar!.src = avatarSrc;
      if (topAvatar) topAvatar.src = avatarSrc;
      if (data.name) displayName!.textContent = data.name;
      if (data.handle) displayHandle!.textContent = data.handle;
      if (data.bio) displayBio!.textContent = data.bio;
      if (data.about) displayAbout!.textContent = data.about;
      if (data.location) displayLocation!.textContent = data.location;
      if (data.email) displayEmail!.textContent = data.email;
      if (data.telegram) displayTelegram!.textContent = data.telegram;
      if (Array.isArray(data.tags)) {
        displayTags!.innerHTML = data.tags.length
          ? data.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')
          : '<span class="tag" style="opacity:0.5;">Нет тегов</span>';
      }
    }

    function fillForm(): void {
      pendingAvatar = null;
      modalAvatar!.src = profileAvatar!.src;
      avatarInput!.value = '';
      inputName!.value = displayName!.textContent ?? '';
      inputHandle!.value = displayHandle!.textContent ?? '';
      inputLocation!.value = (displayLocation!.textContent ?? '').trim();
      inputBio!.value = displayBio!.textContent ?? '';
      inputAbout!.value = displayAbout!.textContent ?? '';
      inputEmail!.value = displayEmail!.textContent ?? '';
      inputTelegram!.value = displayTelegram!.textContent ?? '';
      inputTags!.value = [...displayTags!.querySelectorAll('.tag')]
        .map((t) => t.textContent ?? '')
        .join(', ');
      updateCounters();
      clearErrors();
    }

    function clearErrors(): void {
      (Object.keys(errors) as ErrorKey[]).forEach((key) => {
        const el = errors[key];
        if (!el) return;
        el.classList.remove('visible');
        el.textContent = '';
      });
      [inputName, inputHandle, inputEmail, inputTags].forEach((el) =>
        el?.classList.remove('invalid')
      );
    }

    function updateCounters(): void {
      bioCount!.textContent = String(inputBio!.value.length);
      aboutCount!.textContent = String(inputAbout!.value.length);
      tagsCount!.textContent = String(
        inputTags!.value.split(',').map((t) => t.trim()).filter(Boolean).length
      );
    }

    editProfileBtn!.addEventListener('click', () => {
      lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      fillForm();
      editModal!.classList.add('active');
      setTimeout(() => inputName!.focus(), 100);
    });

    function handleClose(): void {
      closeModal('editModal');
      lastFocusedElement?.focus();
    }
    editModal!.querySelector('.modal-close')?.addEventListener('click', handleClose);
    editModal!.addEventListener('click', (e) => { if (e.target === editModal) handleClose(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && editModal!.classList.contains('active')) handleClose();
    });

    // Focus trap
    editModal!.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const focusable = editModal!.querySelectorAll<HTMLElement>(
        'button, input, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    // ---------- Avatar ----------
    async function handleAvatarFile(file: File | undefined | null): Promise<void> {
      errors.avatar!.classList.remove('visible');
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        errors.avatar!.textContent = 'Выберите файл изображения.';
        errors.avatar!.classList.add('visible');
        return;
      }
      if (file.size > MAX_AVATAR_SIZE) {
        errors.avatar!.textContent = 'Файл больше 2 МБ.';
        errors.avatar!.classList.add('visible');
        return;
      }
      changeAvatarBtn!.classList.add('avatar-loading');
      try {
        pendingAvatar = await compressImage(file, 400);
        modalAvatar!.src = pendingAvatar;
      } catch (err) {
        errors.avatar!.textContent = 'Не удалось обработать изображение.';
        errors.avatar!.classList.add('visible');
      } finally {
        changeAvatarBtn!.classList.remove('avatar-loading');
      }
    }

    changeAvatarBtn!.addEventListener('click', () => avatarInput!.click());

    avatarInput!.addEventListener('change', (e) => {
      if (!(e.target instanceof HTMLInputElement)) return;
      const file = e.target.files?.[0];
      if (!file) return;
      void handleAvatarFile(file);
    });

    avatarDrop!.addEventListener('dragover', (e) => {
      e.preventDefault();
      avatarDrop!.classList.add('dragover');
    });
    avatarDrop!.addEventListener('dragleave', () => avatarDrop!.classList.remove('dragover'));
    avatarDrop!.addEventListener('drop', (e) => {
      e.preventDefault();
      avatarDrop!.classList.remove('dragover');
      void handleAvatarFile(e.dataTransfer?.files?.[0]);     // null-safe dataTransfer
    });

    // ---------- Counters & Validation ----------
    inputBio!.addEventListener('input', updateCounters);
    inputAbout!.addEventListener('input', updateCounters);
    inputTags!.addEventListener('input', updateCounters);

    const validators = {
      name: (v: string): boolean => v.length >= 2 && v.length <= 50,
      handle: (v: string): boolean => /^@[A-Za-z0-9_]{2,29}$/.test(v),
      email: (v: string): boolean => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      tags: (v: string): boolean => {
        const tags = v.split(',').map((t) => t.trim()).filter(Boolean);
        if (tags.length > MAX_TAGS) return false;
        if (tags.some((t) => t.length > MAX_TAG_LEN)) return false;
        return true;
      },
    };
    type ValidatorKey = keyof typeof validators;

    function bindValidation(input: HTMLInputElement, key: ValidatorKey): void {
      input.addEventListener('input', () => {
        const ok = validators[key](input.value.trim());
        const errEl = errors[key];
        errEl?.classList.toggle('visible', !ok);
        input.classList.toggle('invalid', !ok);
      });
    }
    bindValidation(inputName!, 'name');
    bindValidation(inputHandle!, 'handle');
    bindValidation(inputEmail!, 'email');
    bindValidation(inputTags!, 'tags');

    // ---------- Reset ----------
    resetProfileBtn!.addEventListener('click', () => {
      if (!confirm('Сбросить профиль к исходному виду?')) return;
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    });

    // ---------- Save ----------
    editProfileForm!.addEventListener('submit', (e) => {
      e.preventDefault();

      const newName = inputName!.value.trim();
      const newHandle = inputHandle!.value.trim();
      const newLocation = inputLocation!.value.trim();
      const newBio = inputBio!.value.trim();
      const newAbout = inputAbout!.value.trim();
      const newEmail = inputEmail!.value.trim();
      const newTelegram = inputTelegram!.value.trim();
      const parsedTags = inputTags!.value.split(',').map((t) => t.trim()).filter(Boolean);
      const uniqueTags = [...new Set(parsedTags)];

      const checks: Array<{ key: ErrorKey; ok: boolean; input: HTMLInputElement }> = [
        { key: 'name',   ok: validators.name(newName),    input: inputName!   },
        { key: 'handle', ok: validators.handle(newHandle), input: inputHandle! },
        { key: 'email',  ok: validators.email(newEmail),  input: inputEmail!  },
        { key: 'tags',   ok: validators.tags(inputTags!.value), input: inputTags! },
      ];

      let hasError = false;
      for (const { key, ok, input } of checks) {
        if (!ok) {
          errors[key]?.classList.add('visible');
          input.classList.add('invalid');
          hasError = true;
        }
      }
      if (hasError) return;

      const newAvatar: string | null =
        pendingAvatar ||
        (modalAvatar!.src && modalAvatar!.src !== DEFAULT_AVATAR ? modalAvatar!.src : null);
      const avatarToUse: string = newAvatar || DEFAULT_AVATAR;

      displayName!.textContent = newName;
      displayHandle!.textContent = newHandle;
      displayLocation!.textContent = newLocation || 'Не указан';
      displayBio!.textContent = newBio || 'Пользователь пока ничего не рассказал о себе.';
      displayAbout!.textContent = newAbout || 'Информация не заполнена.';
      displayEmail!.textContent = newEmail || '—';
      displayTelegram!.textContent = newTelegram || '—';
      displayTags!.innerHTML = uniqueTags.length
        ? uniqueTags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')
        : '<span class="tag" style="opacity:0.5;">Нет тегов</span>';
      profileAvatar!.src = avatarToUse;
      if (topAvatar) topAvatar.src = avatarToUse;

      const data = {
        avatar: newAvatar,
        name: newName,
        handle: newHandle,
        location: newLocation,
        bio: newBio,
        about: newAbout,
        email: newEmail,
        telegram: newTelegram,
        tags: uniqueTags,
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (err) {
        showToast('Не хватает места. Фото не сохранено.', 'error');
        data.avatar = null;
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e2) {}
      }

      profileBanner!.classList.remove('profile-flash');
      void profileBanner!.offsetWidth;
      profileBanner!.classList.add('profile-flash');

      showToast('Профиль сохранён', 'success');
      handleClose();
    });

    // ---------- Cross-tab sync ----------
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY) loadProfile();
    });

    loadProfile();
  });
})();