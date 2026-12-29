// The published content, paper links and expandable citations also work without JS.
const page = document.documentElement;
const themeSwitch = document.querySelector('#theme');
function setTheme(mode) {
  page.dataset.theme = mode;
  themeSwitch.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  themeSwitch.title = themeSwitch.getAttribute('aria-label');
}
let initial = 'light';
try { if (localStorage.getItem('theme') === 'dark') initial = 'dark'; } catch {}
setTheme(initial);
themeSwitch.hidden = false;
themeSwitch.addEventListener('click', () => {
  setTheme(page.dataset.theme === 'light' ? 'dark' : 'light');
  try { localStorage.setItem('theme', page.dataset.theme); } catch {}
});

const papers = document.querySelector('#publications');
const sections = document.querySelectorAll('nav a[href^="#"]');
function updateNav() {
  const end = window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 3;
  const active = papers.getBoundingClientRect().top <= 110 || end ? '#publications' : '#about';
  for (const link of sections) {
    if (link.hash === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
updateNav();
window.addEventListener('scroll', updateNav, {passive:true});
window.addEventListener('resize', updateNav);

for (const article of document.querySelectorAll('article')) {
  const pre = article.querySelector('pre');
  const code = pre.querySelector('code');
  article.querySelector('summary').setAttribute('aria-label', 'BibTeX for ' + article.querySelector('h3').textContent);
  const copy = document.createElement('button');
  copy.className = 'copy';
  copy.textContent = 'Copy citation';
  copy.setAttribute('aria-live', 'polite');
  pre.prepend(copy);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      copy.textContent = 'Copied';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(code);
      copy.textContent = 'Selected – press Ctrl/Cmd+C';
    }
    setTimeout(() => { copy.textContent = 'Copy citation'; }, 2400);
  });
}
