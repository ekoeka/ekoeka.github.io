(() => {
  const section = document.getElementById('github-activity');
  const results = document.getElementById('github-repositories');
  let state = '';
  const setState = value => {
    state = value;
    results.textContent = value ? t(value) : '';
  };
  document.addEventListener('portfolio-language', () => { if (state) setState(state); });
  async function load() {
    setState('Memuat repositori…');
    try {
      const response = await fetch('https://api.github.com/users/ekoeka/repos?type=owner&sort=updated&per_page=30', {
        signal: AbortSignal.timeout(8000)
      });
      if (!response.ok) throw Error('GitHub response');
      const repositories = (await response.json()).filter(repo => !repo.fork && !repo.archived && !repo.private &&
        typeof repo.name === 'string' && typeof repo.html_url === 'string' && safeURL(repo.html_url) &&
        new URL(repo.html_url).hostname === 'github.com').slice(0,6);
      if (!repositories.length) { setState('Belum ada repositori untuk ditampilkan.'); return; }
      setState('');
      for (const repo of repositories) {
        const article = element('article','kartu-proyek');
        const title = element('h3');
        const link = element('a','',repo.name);
        link.href = safeURL(repo.html_url);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        title.append(link);
        article.append(title);
        if (repo.description) article.append(element('p','',repo.description));
        const details = [repo.language, '★ ' + repo.stargazers_count, '⑂ ' + repo.forks_count, repo.updated_at?.slice(0,10)];
        article.append(element('span','',details.filter(Boolean).join(' · ')));
        results.append(article);
      }
    } catch (_) { setState('Repositori tidak dapat dimuat.'); }
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); load(); }
    }, {rootMargin:'150px'});
    observer.observe(section);
  } else load();
})();
