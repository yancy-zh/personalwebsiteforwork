import { domains, stacks } from './data';

const searchKey = (text: string) => text.normalize('NFKC').toLowerCase().trim();
const facetNames = ['domain', 'stack'] as const;
const validFacets = { domain: domains, stack: stacks };
const readUrl = () => new URL(window.location.href);

function copyFilters(from: URL, to: URL, includeSearch = false) {
  to.search = '';
  for (const name of facetNames) {
    const values = [...new Set(from.searchParams.getAll(name))].filter(id => Object.hasOwn(validFacets[name], id));
    for (const id of values.sort()) to.searchParams.append(name, id);
  }
  const value = from.searchParams.get('q')?.slice(0, 100);
  if (includeSearch && value?.trim()) to.searchParams.set('q', value);
}

function updateLanguageLinks() {
  const current = readUrl();
  const projectPath = /\/projects\/(?:[^/]+\/)?$/.test(current.pathname);
  document.querySelectorAll<HTMLAnchorElement>('[data-language]').forEach(link => {
    const target = new URL(link.href);
    target.search = '';
    if (projectPath) copyFilters(current, target);
    target.hash = current.hash;
    link.href = target.href;
  });
}

const form = document.querySelector<HTMLFormElement>('[data-filter-form]');
if (form) {
  const filterForm = form;
  const search = filterForm.elements.namedItem('q') as HTMLInputElement;
  const inputs = [...filterForm.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-project-index] [data-project-card]')];
  const indexed = cards.map(card => ({
    card,
    text: searchKey(card.textContent || ''),
    link: card.querySelector<HTMLAnchorElement>('[data-case-link]'),
  }));
  const count = document.querySelector<HTMLElement>('[data-count]');
  const empty = document.querySelector<HTMLElement>('[data-empty]');
  const panel = document.querySelector<HTMLDetailsElement>('[data-filter-panel]');
  let editingSearch = false;

  if (panel) {
    panel.hidden = false;
    panel.open = window.matchMedia('(min-width: 768px)').matches;
  }
  if (count) count.hidden = false;

  function render() {
    const current = readUrl();
    for (const input of inputs) input.checked = current.searchParams.getAll(input.name).includes(input.value);
    const value = (current.searchParams.get('q') || '').slice(0, 100);
    if (search.value !== value) search.value = value;
    const terms = searchKey(search.value).split(/\s+/).filter(Boolean);
    const selections = facetNames.map(name => ({
      name,
      values: inputs.filter(input => input.name === name && input.checked).map(input => input.value),
    }));
    const matchesFacet = (card: HTMLElement, name: string, values: string[]) =>
      !values.length || values.some(value => (card.dataset[name] || '').split(' ').includes(value));
    const matchesText = (text: string) => terms.every(term => text.includes(term));
    let total = 0;
    for (const { card, text, link } of indexed) {
      const visible = matchesText(text) && selections.every(({ name, values }) => matchesFacet(card, name, values));
      card.hidden = !visible;
      if (visible) total += 1;
      if (link) {
        const target = new URL(link.href);
        copyFilters(current, target, true);
        link.href = target.href;
      }
    }
    for (const input of inputs) {
      const other = selections.find(selection => selection.name !== input.name);
      const matches = indexed.filter(({ card, text }) => matchesText(text) &&
        matchesFacet(card, input.name, [input.value]) && (!other || matchesFacet(card, other.name, other.values)));
      input.closest('label')?.querySelector('[data-facet-count]')?.replaceChildren(String(matches.length));
    }
    count?.querySelector('strong')?.replaceChildren(String(total));
    if (empty) empty.hidden = total !== 0;
    updateLanguageLinks();
  }

  function commit(replace = false) {
    const target = readUrl();
    for (const name of facetNames) {
      target.searchParams.delete(name);
      const values = inputs.filter(input => input.name === name && input.checked).map(input => input.value).sort();
      for (const value of values) target.searchParams.append(name, value);
    }
    target.searchParams.delete('q');
    if (search.value.trim()) target.searchParams.set('q', search.value);
    if (target.href !== window.location.href) {
      if (replace) history.replaceState(null, '', target);
      else history.pushState(null, '', target);
    }
    render();
  }

  search.addEventListener('input', () => {
    commit(editingSearch);
    editingSearch = true;
  });
  search.addEventListener('blur', () => { editingSearch = false; });
  filterForm.addEventListener('submit', event => { event.preventDefault(); commit(true); });
  filterForm.addEventListener('change', event => {
    if (event.target !== search) commit();
  });
  filterForm.addEventListener('reset', event => {
    event.preventDefault();
    search.value = '';
    for (const input of inputs) input.checked = false;
    commit();
  });
  for (const card of cards) {
    card.querySelectorAll<HTMLAnchorElement>('[data-facet]').forEach(link => link.addEventListener('click', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const input = inputs.find(input => input.name === link.dataset.facet && input.value === link.dataset.value);
      if (!input) return;
      event.preventDefault();
      input.checked = !input.checked;
      commit();
      if (card.hidden) document.querySelector<HTMLElement>('#results')?.focus();
    }));
  }
  window.addEventListener('popstate', render);
  render();
}

const returnLink = document.querySelector<HTMLAnchorElement>('[data-return-index]');
if (returnLink) {
  const target = new URL(returnLink.href);
  copyFilters(readUrl(), target, true);
  returnLink.href = target.href;
}
window.addEventListener('hashchange', updateLanguageLinks);
updateLanguageLinks();

const copy = document.querySelector<HTMLButtonElement>('[data-copy-email]');
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = document.querySelector('[data-copy-status]');
    try {
      await navigator.clipboard.writeText(copy.value);
      if (status) status.textContent = copy.dataset.success || '';
    } catch {
      if (status) status.textContent = copy.dataset.failure || '';
    }
  });
}

const imagePreview = document.querySelector<HTMLDialogElement>('[data-image-preview]');
const previewImage = imagePreview?.querySelector<HTMLImageElement>('[data-preview-image]');
if (imagePreview && previewImage && typeof imagePreview.showModal === 'function') {
  let opener: HTMLAnchorElement | undefined;
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-image-alt]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      opener = link;
      previewImage.alt = link.dataset.imageAlt || '';
      previewImage.src = link.href;
      imagePreview.showModal();
    });
  }
  imagePreview.addEventListener('close', () => {
    previewImage.removeAttribute('src');
    opener?.focus({ preventScroll: true });
  });
}

for (const dialog of document.querySelectorAll<HTMLDialogElement>('[data-viewer]')) {
  const kind = dialog.dataset.viewer;
  const trigger = document.querySelector<HTMLElement>(`[data-open="${kind}"]`);
  const video = dialog.querySelector<HTMLVideoElement>('video');
  const diagram = dialog.querySelector<HTMLImageElement>('[data-diagram]');
  const scroll = dialog.querySelector<HTMLElement>('.diagram-scroll');
  let scale = 1;
  if (trigger) trigger.hidden = false;
  trigger?.addEventListener('click', event => {
    if (event instanceof MouseEvent && (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)) return;
    event.preventDefault();
    if (video?.dataset.src && !video.getAttribute('src')) video.src = video.dataset.src;
    if (diagram?.dataset.src && !diagram.getAttribute('src')) diagram.src = diagram.dataset.src;
    dialog.showModal();
  });
  dialog.addEventListener('close', () => { video?.pause(); trigger?.focus(); });
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-zoom]')) {
    button.addEventListener('click', () => {
      const operation = button.dataset.zoom;
      scale = operation === 'fit' ? 1 : Math.max(1, Math.min(4, scale * (operation === 'in' ? 1.25 : 0.8)));
      if (diagram) diagram.style.width = `${scale * 100}%`;
      if (operation === 'fit') scroll?.scrollTo(0, 0);
    });
  }
}
