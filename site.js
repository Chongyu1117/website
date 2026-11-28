/* Keep the page useful without JavaScript or GitHub API availability. */
(() => {
  const maxAge = 60 * 60 * 1000;
  for (const badge of document.querySelectorAll('[data-repo]')) {
    const repo = badge.dataset.repo;
    const key = `github-stars:${repo}`;
    const show = count => {
      badge.querySelector('[data-stars]').textContent = Number(count).toLocaleString('en-US');
      badge.title = `${count} stars on GitHub · ${repo}`;
    };
    try {
      const cached = JSON.parse(localStorage.getItem(key));
      if (cached && Number.isInteger(cached.count) && Date.now() - cached.saved < maxAge) {
        show(cached.count);
        continue;
      }
    } catch (_) { /* Storage may be disabled. The static badge still works. */ }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    fetch(`https://api.github.com/repos/${repo}`, {signal: controller.signal})
      .then(response => {
        if (!response.ok) throw new Error('GitHub API unavailable');
        return response.json();
      })
      .then(data => {
        if (!Number.isInteger(data.stargazers_count)) return;
        show(data.stargazers_count);
        try { localStorage.setItem(key, JSON.stringify({count: data.stargazers_count, saved: Date.now()})); } catch (_) {}
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer));
  }
})();
