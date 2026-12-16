// Логика проектов: локальное сохранение, редактирование и архив.
(() => {
  'use strict';

  type IconKey = 'laptop' | 'chart' | 'phone' | 'box' | 'star';
  type ProjectStatus = 'active' | 'archive';
  type ProjectCreateResponse = { success: boolean; message: string };

  const ICON_TYPES: IconKey[] = ['laptop', 'chart', 'phone', 'box', 'star'];

  interface Project {
    id: string;
    title: string;
    description: string;
    icon: IconKey;
    status: ProjectStatus;
    responses: number;
    createdAt: number;
    updatedAt?: number;
  }

  interface UserProfile {
    avatar?: string;
  }

  interface StoredUser {
    id?: string;
    email?: string;
  }

  const PROJECTS_KEY = 'collably_projects';

  const getUserId = (): string => {
    try {
      const stored = localStorage.getItem('collably_user');
      const user = JSON.parse(stored || '{}') as StoredUser;
      const userId = user.id || user.email;
      if (userId) return userId;

      const fallbackId = `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem('collably_user', JSON.stringify({ id: fallbackId, email: '' }));
      return fallbackId;
    } catch {
      return `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    }
  };

  const ICONS: Record<IconKey, string> = {
    laptop:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    chart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V9M12 20V4M20 20v-9"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></svg>',
    box:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8l-9-5-9 5v8l9 5 9-5Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/></svg>'
  };

  const isIconKey = (key: string | undefined): key is IconKey =>
    typeof key === 'string' && key in ICONS;

  const safeRead = (): Project[] => {
    try {
      const v: unknown = JSON.parse(localStorage.getItem(PROJECTS_KEY) || '[]');
      return Array.isArray(v) ? (v as Project[]) : [];
    } catch {
      return [];
    }
  };

  const safeWrite = (items: Project[]): boolean => {
    try {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(items));
      return true;
    } catch {
      return false;
    }
  };

  const profileAvatar = (): string => {
    try {
      const profile = JSON.parse(localStorage.getItem('collably_profile') || '{}') as UserProfile;
      return profile.avatar || '';
    } catch {
      return '';
    }
  };

  const closeModal = (modal: HTMLElement | null): void => {
    modal?.classList.remove('active');
  };

  function makeProject(data: Project): HTMLElement {
    const card = document.createElement('article');
    card.className = 'card project-card';
    card.dataset.status = data.status || 'active';
    card.dataset.owner = 'self';
    card.dataset.projectId = data.id;

    const top = document.createElement('div');
    top.className = 'project-card-top';

    const iconBox = document.createElement('div');
    iconBox.className = 'project-icon cream';
    iconBox.innerHTML = ICONS[data.icon] || ICONS.laptop;

    const info = document.createElement('div');
    info.className = 'project-info';
    info.style.flexGrow = '1';

    const headingRow = document.createElement('div');
    headingRow.className = 'project-heading-row';

    const heading = document.createElement('h3');
    heading.textContent = data.title;

    const count = document.createElement('span');
    count.className = 'applications-badge';
    count.title = 'Подано заявок';
    count.textContent = String(data.responses || 0);
    heading.append(count);

    const actions = document.createElement('div');
    actions.className = 'project-actions';

    const status = document.createElement('span');
    status.className = `status ${data.status === 'archive' ? 'archive' : 'active'} status-badge`;

    const dot = document.createElement('span');
    dot.className = 'status-dot';
    status.append(dot, document.createTextNode(data.status === 'archive' ? ' Архив' : ' Активен'));

    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'btn-project-edit';
    edit.textContent = 'Изменить';

    const archive = document.createElement('button');
    archive.type = 'button';
    archive.className = 'btn-archive-toggle';
    archive.textContent = data.status === 'archive' ? 'Восстановить' : 'В архив';

    actions.append(status, edit, archive);
    headingRow.append(heading, actions);

    const desc = document.createElement('p');
    desc.textContent = data.description;
    desc.style.marginTop = '6px';
    info.append(headingRow, desc);
    top.append(iconBox, info);

    const footer = document.createElement('div');
    footer.className = 'project-card-footer';

    const avatars = document.createElement('div');
    avatars.className = 'avatars';

    const avatarSrc = profileAvatar();
    if (avatarSrc) {
      const img = document.createElement('img');
      img.src = avatarSrc;
      img.alt = 'Ваш аватар';
      img.className = 'project-owner-avatar';
      avatars.append(img);
    }

    const date = document.createElement('span');
    date.className = 'project-date';
    date.textContent = data.updatedAt ? 'Обновлён недавно' : 'Только что';

    footer.append(avatars, date);
    card.append(top, footer);
    return card;
  }

  document.addEventListener('DOMContentLoaded', (): void => {
    const grid = document.getElementById('projectsGrid');
    const search = document.getElementById('projectSearch') as HTMLInputElement | null;
    const modal = document.getElementById('createModal');
    const form = document.getElementById('createProjectForm') as HTMLFormElement | null;
    const error = document.getElementById('createError');
    const titleInput = document.getElementById('projectTitle') as HTMLInputElement | null;
    const descInput = document.getElementById('projectDesc') as HTMLTextAreaElement | null;
    const statusInput = document.getElementById('projectStatus') as HTMLSelectElement | null;
    const openButton = document.getElementById('openCreateModal');
    const modalTitle = modal?.querySelector<HTMLElement>('.modal-header h2') ?? null;
    const submitButton = form?.querySelector<HTMLButtonElement>('[type="submit"]') ?? null;

    let selectedIcon: IconKey = 'laptop';
    let editingId: string | null = null;
    let projects: Project[] = safeRead();

    const fetchSavedProjects = async (): Promise<void> => {
      const userId = getUserId();
      try {
        const response = await fetch(`/api/projects?userId=${encodeURIComponent(userId)}`);
        const result = await response.json() as { success: boolean; projects?: Array<{ id: number | string; title: string; description: string; icon: IconKey; status: ProjectStatus; responses?: number; created_at?: string; updated_at?: string }> };
        if (!response.ok || !result.success || !result.projects) return;
        projects = result.projects.map((project) => ({
          id: String(project.id),
          title: project.title,
          description: project.description,
          icon: project.icon,
          status: project.status,
          responses: project.responses ?? 0,
          createdAt: project.created_at ? Date.parse(project.created_at) : Date.now(),
          updatedAt: project.updated_at ? Date.parse(project.updated_at) : undefined,
        }));
        safeWrite(projects);
        renderSaved();
      } catch {
        projects = safeRead();
        renderSaved();
      }
    };

    function renderSaved(): void {
      grid?.querySelectorAll('.project-card[data-owner="self"]').forEach((card) => card.remove());
      projects
        .slice()
        .reverse()
        .forEach((project) => grid?.prepend(makeProject(project)));
      refreshProfileAvatars();
    }

    function refreshProfileAvatars(): void {
      const src = profileAvatar();
      grid?.querySelectorAll<HTMLImageElement>('.project-owner-avatar').forEach((img) => {
        if (src) img.src = src;
        else img.remove();
      });
    }

    function filterProjects(value: string): void {
      const query = value.trim().toLocaleLowerCase('ru');
      grid?.querySelectorAll<HTMLElement>('.project-card').forEach((card) => {
        const text = (card.textContent || '').toLocaleLowerCase('ru');
        card.classList.toggle('hidden', !text.includes(query));
      });
    }

    function resetForm(): void {
      editingId = null;
      form?.reset();
      selectedIcon = 'laptop';
      if (statusInput) statusInput.value = 'active';
      if (modalTitle) modalTitle.textContent = 'Создать проект';
      if (submitButton) submitButton.textContent = 'Создать проект';
      document.querySelectorAll<HTMLElement>('.icon-option').forEach((item) => {
        item.classList.toggle('selected', item.dataset.icon === 'laptop');
      });
      error?.classList.remove('visible');
    }

    function openEditor(project: Project): void {
      editingId = project.id;
      if (titleInput) titleInput.value = project.title;
      if (descInput) descInput.value = project.description;
      selectedIcon = project.icon || 'laptop';
      if (statusInput) statusInput.value = project.status || 'active';

      document.querySelectorAll<HTMLElement>('.icon-option').forEach((item) => {
        item.classList.toggle('selected', item.dataset.icon === selectedIcon);
      });
      if (modalTitle) modalTitle.textContent = 'Редактировать проект';
      if (submitButton) submitButton.textContent = 'Сохранить изменения';
      modal?.classList.add('active');
    }

    if (search && grid) {
      search.addEventListener('input', (): void => filterProjects(search.value));
      const initialQuery = new URLSearchParams(location.search).get('q');
      if (initialQuery) {
        search.value = initialQuery;
        filterProjects(initialQuery);
      }
    }

    openButton?.addEventListener('click', (): void => {
      resetForm();
      modal?.classList.add('active');
    });

    modal?.addEventListener('click', (event: MouseEvent): void => {
      if (event.target === modal) {
        closeModal(modal);
        resetForm();
      }
    });

    document.addEventListener('keydown', (event: KeyboardEvent): void => {
      if (event.key === 'Escape' && modal?.classList.contains('active')) {
        closeModal(modal);
        resetForm();
      }
    });

    modal?.querySelector('.modal-close')?.addEventListener('click', (): void => {
      closeModal(modal);
      resetForm();
    });

    document.querySelectorAll<HTMLElement>('.icon-option').forEach((option) => {
      option.addEventListener('click', (): void => {
        document.querySelectorAll('.icon-option').forEach((item) => item.classList.remove('selected'));
        option.classList.add('selected');
        const iconKey = option.dataset.icon;
        selectedIcon = isIconKey(iconKey) ? iconKey : 'laptop';
      });
    });

    grid?.addEventListener('click', (event: MouseEvent): void => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const card = target.closest<HTMLElement>('.project-card');
      if (!card || card.dataset.owner !== 'self') return;

      const project = projects.find((item) => item.id === card.dataset.projectId);
      if (!project) return;

      if (target.closest('.btn-archive-toggle')) {
      project.status = project.status === 'archive' ? 'active' : 'archive';
      project.updatedAt = Date.now();
      void fetch('/api/projects', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ projectId: project.id, userId: getUserId(), name: project.title, description: project.description, iconTypeIndex: ICON_TYPES.indexOf(project.icon), stateIndex: project.status === 'active' ? 0 : 1 }) });
      safeWrite(projects);
      renderSaved();
      filterProjects(search?.value || '');
      } else if (target.closest('.btn-project-edit')) {
      openEditor(project);
      }
      });
    form?.addEventListener('submit', async (event: SubmitEvent): Promise<void> => {
      event.preventDefault();
      const title = titleInput?.value.trim() || '';
      const description = descInput?.value.trim() || '';
      if (!title || !description) {
        if (error) {
          error.textContent = 'Заполните название и описание.';
          error.classList.add('visible');
        }
        return;
      }

      const nextStatus: ProjectStatus = statusInput?.value === 'archive' ? 'archive' : 'active';
      const isEditing = editingId !== null;
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = isEditing ? 'Сохранение...' : 'Создание...';
      }
      try {
        const response = await fetch('/api/projects', {
          method: isEditing ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            projectId: isEditing ? editingId : undefined,
            userId: getUserId(),
            name: title,
            description,
            iconTypeIndex: ICON_TYPES.indexOf(selectedIcon),
            stateIndex: nextStatus === 'active' ? 0 : 1,
          }),
        });
        const result = await response.json() as ProjectCreateResponse & { projectId?: string };
        if (!response.ok || !result.success) {
          throw new Error(result.message || `Не удалось ${isEditing ? 'обновить' : 'создать'} проект.`);
        }

        if (!isEditing && result.projectId) {
          editingId = null;
          projects.unshift({
            id: result.projectId,
            title,
            description,
            icon: selectedIcon,
            status: nextStatus,
            responses: 0,
            createdAt: Date.now(),
          });
          if (safeWrite(projects)) {
            renderSaved();
            filterProjects(search?.value || '');
            closeModal(modal);
            resetForm();
            return;
          }
        }
      } catch (requestError) {
        if (error) {
          error.textContent = requestError instanceof Error
            ? requestError.message
            : 'Не удалось отправить проект на сервер.';
          error.classList.add('visible');
        }
        return;
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = isEditing ? 'Сохранить изменения' : 'Создать проект';
        }
      }

      if (editingId) {
        const project = projects.find((item) => item.id === editingId);
        if (project) {
          Object.assign(project, {
            title,
            description,
            icon: selectedIcon,
            status: nextStatus,
            updatedAt: Date.now(),
          });
        }
      } else {
        projects.unshift({
          id: `p_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          title,
          description,
          icon: selectedIcon,
          status: nextStatus,
          responses: 0,
          createdAt: Date.now(),
        });
      }

      if (!safeWrite(projects)) {
        if (error) {
          error.textContent = 'Не удалось сохранить. Возможно, хранилище браузера заполнено.';
          error.classList.add('visible');
        }
        return;
      }
      renderSaved();
      filterProjects(search?.value || '');
      closeModal(modal);
      resetForm();
    });
      void fetchSavedProjects();
      renderSaved();
      window.addEventListener('storage', (event: StorageEvent): void => {
      if (event.key === 'collably_profile') refreshProfileAvatars();
      if (event.key === PROJECTS_KEY) {
      projects = safeRead();
      renderSaved();
      }
    });
  });
})();     