(() => {
  const root = document.documentElement;
  const storageKey = 'hk-theme';
  const readSavedTheme = () => {
    try { return localStorage.getItem(storageKey); } catch { return null; }
  };
  const initialTheme = readSavedTheme() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  const applyTheme = (theme, persist = false) => {
    const isDark = theme === 'dark';
    root.dataset.theme = isDark ? 'dark' : 'light';
    root.classList.toggle('dark', isDark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = isDark ? '#0e2027' : '#143b4a';
    const button = document.querySelector('#themeBtn');
    if (button) {
      button.textContent = isDark ? '☀ 淺色模式' : '◐ 深色模式';
      button.setAttribute('aria-pressed', String(isDark));
      button.setAttribute('title', isDark ? '切換為淺色模式' : '切換為深色模式');
    }
    if (persist) {
      try { localStorage.setItem(storageKey, root.dataset.theme); } catch {}
    }
  };

  applyTheme(initialTheme);
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(root.dataset.theme);
    document.querySelector('#themeBtn')?.addEventListener('click', () => {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  });
})();
