const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

const getPreferredTheme = () => {
  return localStorage.getItem('color-theme') || 'light';
};

const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  themeToggle.textContent = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  themeToggle.setAttribute('aria-pressed', String(isDark));
};

const toggleTheme = () => {
  const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('color-theme', nextTheme);
  applyTheme(nextTheme);
};

themeToggle.addEventListener('click', toggleTheme);

const savedTheme = getPreferredTheme();
applyTheme(savedTheme);
