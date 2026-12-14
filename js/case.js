// Case-study pages: theme toggle + illustrative preview
import { renderPreview } from './projects.js';

const root = document.documentElement;
function setTheme(t, persist = true) {
  root.dataset.theme = t;
  if (persist) localStorage.setItem('theme', t);
  document.querySelectorAll('[data-theme-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeSet === t)));
}
document.querySelectorAll('[data-theme-set]').forEach((b) => b.addEventListener('click', () => setTheme(b.dataset.themeSet)));
setTheme(root.dataset.theme, false);

const preview = document.getElementById('casePreview');
if (preview) preview.innerHTML = renderPreview(preview.dataset.project);

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
