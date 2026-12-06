import { playCue } from './interaction-sound';

for (const root of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>(':scope > [role=tablist] > [role=tab]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls') ?? ''));
  if (!tabs.length || panels.some(panel => !panel)) continue;
  const isWorkflow = root.hasAttribute('data-workflow');
  const next = root.querySelector<HTMLButtonElement>('[data-next-stage]');
  const reset = root.querySelector<HTMLButtonElement>('[data-reset-stage]');
  let current = -1;
  function select(index: number, cue?: string) {
    const changed = index !== current;
    current = index;
    tabs.forEach((tab, i) => {
      tab.tabIndex = i === index ? 0 : -1;
      tab.setAttribute('aria-selected', String(i === index));
      tab.classList.toggle('complete-stage', i < index);
      const panel = panels[i];
      if (panel) panel.hidden = i !== index;
    });
    if (!changed && isWorkflow && index === 0) {
      delete root.dataset.activeStage;
      void root.offsetWidth;
    }
    root.dataset.activeStage = String(index);
    if (next) next.textContent = (index === tabs.length - 1 ? next.dataset.replay : next.dataset.next) ?? '';
    if (cue || changed && index !== 0) void playCue(cue ?? tabs[index].dataset.cue, true);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index, tab.dataset.cue));
    tab.addEventListener('keydown', event => {
      const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 :
        event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
      const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 :
        direction ? (index + direction + tabs.length) % tabs.length : null;
      if (nextIndex === null) return;
      event.preventDefault();
      tabs[nextIndex].focus();
      select(nextIndex, tabs[nextIndex].dataset.cue);
    });
  });
  next?.addEventListener('click', () => {
    const i = (current + 1) % tabs.length;
    select(i, i === 0 ? 'docmint-logo' : tabs[i].dataset.cue);
  });
  reset?.addEventListener('click', () => select(0, 'docmint-reset'));
  select(0);
  if (isWorkflow) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      root.dataset.ready = 'true';
      observer.disconnect();
    });
    observer.observe(root.querySelector('.workflow-invoice') ?? root);
  }
}
