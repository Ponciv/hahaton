interface ApplyResponse {
  success: boolean;
  message: string;
}

type Recommendation = {
  id: string;
  title: string;
  meta: string;
  description: string;
};

document.addEventListener('DOMContentLoaded', () => {
  const RESPONSE_KEY = 'collably_responses';

  const recommendations: Recommendation[] = [
    { id: 'frontend-react',  title: 'Frontend-разработчик', meta: 'Удалённо • React',            description: 'Помоги развивать интерфейс продукта и улучшать пользовательский опыт.' },
    { id: 'ux-design',       title: 'UX/UI-дизайнер',       meta: 'Удалённо • Figma',            description: 'Продумай удобные сценарии и создай визуальную систему проекта.' },
    { id: 'content-manager', title: 'Контент-менеджер',     meta: 'Гибкий график • Контент',     description: 'Помоги команде с публикациями, текстами и развитием сообщества.' },
  ];

  const readResponses = (): string[] => {
    try {
      const data: unknown = JSON.parse(localStorage.getItem(RESPONSE_KEY) ?? '[]');
      return Array.isArray(data) ? (data as string[]) : [];
    } catch {
      return [];
    }
  };

  const saveResponses = (data: string[]): boolean => {
    try {
      localStorage.setItem(RESPONSE_KEY, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  };

  const card        = document.getElementById('recommendationCard');
  const title       = document.getElementById('recommendationTitle');
  const meta        = document.getElementById('recommendationMeta');
  const description = document.getElementById('recommendationDescription');
  const applybutton = document.querySelector<HTMLButtonElement>('#applyRecommendation');
  const skipButton  = document.querySelector<HTMLButtonElement>('#skipRecommendation');
  const counter     = document.getElementById('recommendationCounter');
  const message     = document.getElementById('recommendationEnd');

  let responded: string[] = readResponses();
  let skipped: string[] = [];                   

  const remaining = (): Array<{ item: Recommendation; i: number }> =>
    recommendations
      .map((item, i) => ({ item, i }))
      .filter(({ item }) => !responded.includes(item.id) && !skipped.includes(item.id));

  function showNext(): void {
    let available = remaining();
    if (!available.length && recommendations.some((item) => !responded.includes(item.id))) {
      skipped = [];
      available = remaining();
    }

    if (!available.length) {
      card?.classList.add('recommendation-finished');
      if (title) title.textContent = 'Рекомендации закончились';
      if (meta) meta.textContent = 'Пока больше нет доступных проектов';
      if (description) description.textContent = 'Новые предложения появятся здесь позже.';
      if (applybutton) applybutton.hidden = true;
      if (skipButton) {
        skipButton.hidden = true;
        skipButton.disabled = true;
      }
      if (counter) counter.textContent = `${recommendations.length} / ${recommendations.length}`;
      if (message) message.hidden = false;
      return;
    }

    const current = available[0];

    if (title) title.textContent = current.item.title;
    if (meta) meta.textContent = current.item.meta;
    if (description) description.textContent = current.item.description;

    if (skipButton) {
      skipButton.hidden = false;
      skipButton.disabled = false;
    }

    if (applybutton) {
      applybutton.hidden = false;
      applybutton.disabled = false;
      applybutton.textContent = 'Откликнуться';
      applybutton.dataset.projectId = current.item.id;
    }

    if (counter) counter.textContent = `${responded.length + skipped.length + 1} / ${recommendations.length}`;
    if (message) message.hidden = true;
    card?.classList.remove('recommendation-finished');
  }

  skipButton?.addEventListener('click', () => {
    const id = applybutton?.dataset.projectId;
    if (!id || !skipButton || skipButton.disabled) return;
    skipButton.disabled = true;
    skipped.push(id);
    card?.classList.add('recommendation-slide-out');
    window.setTimeout(() => {
      card?.classList.remove('recommendation-slide-out');
      showNext();
    }, 260);
  });

  applybutton?.addEventListener('click', async () => {
    // Re-bind to a local non-null alias so the rest of the handler type-checks
    const btn = applybutton;
    const id = btn.dataset.projectId;
    if (!id || responded.includes(id)) return;

    btn.disabled = true;
    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId: id }),
      });
      const result = await response.json() as ApplyResponse;

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Не удалось отправить отклик');
      }

      const next: string[] = [...responded, id];
      if (!saveResponses(next)) {
        throw new Error('Не удалось сохранить отклик');
      }

      responded = next;
      btn.textContent = 'Отклик отправлен ✓';
      card?.classList.add('recommendation-slide-out');
      window.setTimeout(() => {
        card?.classList.remove('recommendation-slide-out');
        showNext();
      }, 320);
    } catch (error) {
      btn.disabled = false;
      btn.textContent = error instanceof Error ? error.message : 'Не удалось отправить отклик';
    }
  });

  showNext();

  document.getElementById('openMyProject')?.addEventListener('click', () => {
    location.href = 'projects.html';
  });

  // #homeSearch is a text input, not a button
  const search = document.querySelector<HTMLInputElement>('#homeSearch');

  if (search) {
    const suggestionBox = document.createElement('div');
    suggestionBox.className = 'search-suggestions';
    search.parentElement?.append(suggestionBox);

    const sampleProjects = [
      'Редизайн лендинга', 'Аналитика приложения', 'Мобильное приложение',
      'Платформа для фрилансеров', 'Frontend-разработчик', 'UX/UI-дизайнер',
    ];

    search.addEventListener('input', () => {
      const q = search.value.trim().toLocaleLowerCase('ru');
      suggestionBox.replaceChildren();
      if (!q) {
        suggestionBox.classList.remove('is-open');
        return;
      }
      const matches = sampleProjects.filter((name) =>
        name.toLocaleLowerCase('ru').includes(q)
      );
      (matches.length ? matches : ['Ничего не найдено']).forEach((name) => {
        const item = document.createElement('button');
        item.textContent = name;
        item.disabled = name === 'Ничего не найдено';
        item.addEventListener('click', () => {
          location.href = `projects.html?q=${encodeURIComponent(name)}`;
        });
        suggestionBox.append(item);
      });
      suggestionBox.classList.add('is-open');
    });

    document.addEventListener('click', (event) => {
      if (!search.parentElement?.contains(event.target as Node)) {
        suggestionBox.classList.remove('is-open');
      }
    });
  }

  search?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      const query = search.value.trim();
      location.href = `projects.html${query ? `?q=${encodeURIComponent(query)}` : ''}`;
    }
  });
});