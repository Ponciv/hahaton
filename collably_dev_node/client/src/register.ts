// Локальная демонстрационная регистрация (без серверной авторизации)
(() => {
  'use strict';
  interface StoredUser {
    id: string;
    email: string;
  }
  document.addEventListener('DOMContentLoaded', (): void => {
    const form = document.getElementById('registerForm') as HTMLFormElement | null;
    const error = document.getElementById('regError');
    const email = document.getElementById('regEmail') as HTMLInputElement | null;
    const password = document.getElementById('regPassword') as HTMLInputElement | null;
    const confirm = document.getElementById('regConfirm') as HTMLInputElement | null;
    if (!form || !error || !email || !password || !confirm) return;
    const showError = (message: string): void => {
      error.textContent = message;
      error.classList.add('visible');
    };
    const clearError = (): void => {
      error.classList.remove('visible');
    };
    form.addEventListener('submit', (event: SubmitEvent): void => {event.preventDefault();
      const address: string = email.value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
        return showError('Введите корректный email.');
      }
      if (password.value.length < 6) {
        return showError('Пароль должен быть не короче 6 символов.');
      }
      if (password.value !== confirm.value) {
        return showError('Пароли не совпадают.');
      }
      try {
        const user: StoredUser = {
          id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          email: address,
        };
        localStorage.setItem('collably_user', JSON.stringify(user));
      } catch {
        return showError('Браузер не разрешил сохранить данные. Проверьте настройки хранилища.');
      }
      clearError();
      location.href = 'index.html';
    });
    [email, password, confirm].forEach((input: HTMLInputElement): void => {input.addEventListener('input', clearError);
    });
  });
})();