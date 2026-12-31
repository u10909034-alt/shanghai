const folders = document.querySelectorAll('.day-folder');

function openFolder(id, trigger) {
  const panel = document.getElementById(id);
  if (!panel) return;
  const isOpen = !panel.hasAttribute('hidden');
  document.querySelectorAll('.detail').forEach((item) => item.setAttribute('hidden', ''));
  folders.forEach((item) => item.setAttribute('aria-expanded', 'false'));
  if (!isOpen) {
    panel.removeAttribute('hidden');
    trigger.setAttribute('aria-expanded', 'true');
    window.setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
  }
}

folders.forEach((folder) => {
  folder.addEventListener('click', () => openFolder(folder.dataset.target, folder));
});

document.querySelectorAll('[data-close]').forEach((button) => {
  button.addEventListener('click', (event) => {
    event.stopPropagation();
    const panel = document.getElementById(button.dataset.close);
    panel.setAttribute('hidden', '');
    const folder = document.querySelector(`[data-target="${button.dataset.close}"]`);
    if (folder) folder.setAttribute('aria-expanded', 'false');
    document.getElementById('day-folders').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

