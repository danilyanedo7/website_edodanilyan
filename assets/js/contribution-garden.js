(() => {
  const root = document.querySelector('[data-github-garden]');
  if (!root) return;

  const grid = root.querySelector('[data-garden-grid]');
  const monthsRow = root.querySelector('[data-garden-months]');
  const username = root.dataset.githubUser;

  if (!grid || !monthsRow || !username) return;

  const parseDate = (value) => new Date(`${value}T12:00:00Z`);
  const weekStart = (date) => Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate() - date.getUTCDay()
  );

  const render = async () => {
    const url = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`;
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      credentials: 'omit',
      cache: 'force-cache',
      referrerPolicy: 'no-referrer'
    });

    if (!response.ok) throw new Error(`Contribution request failed (${response.status}).`);

    const payload = await response.json();
    const contributions = Array.isArray(payload.contributions)
      ? payload.contributions.filter((day) => day && day.date)
      : [];

    if (!contributions.length) throw new Error('No contribution data was returned.');

    const firstDate = parseDate(contributions[0].date);
    const firstWeek = weekStart(firstDate);
    let maxWeek = 0;
    let activeMonth = -1;

    contributions.forEach((day) => {
      const date = parseDate(day.date);
      const week = Math.floor((weekStart(date) - firstWeek) / 604800000);
      const count = Math.max(0, Number(day.count) || 0);
      const level = Math.max(0, Math.min(4, Number(day.level) || 0));
      maxWeek = Math.max(maxWeek, week);

      if (date.getUTCMonth() !== activeMonth) {
        activeMonth = date.getUTCMonth();
        const label = document.createElement('span');
        label.textContent = new Intl.DateTimeFormat(undefined, {
          month: 'short',
          timeZone: 'UTC'
        }).format(date);
        label.style.gridColumnStart = String(week + 1);
        monthsRow.append(label);
      }

      const cell = document.createElement('span');
      cell.className = 'github-garden-cell';
      cell.dataset.level = String(level);
      cell.style.gridColumn = String(week + 1);
      cell.style.gridRow = String(date.getUTCDay() + 1);
      cell.title = `${new Intl.DateTimeFormat(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC'
      }).format(date)}: ${count} contribution${count === 1 ? '' : 's'}`;
      grid.append(cell);
    });

    const totalFromDays = contributions.reduce((sum, day) => sum + (Number(day.count) || 0), 0);
    const reportedTotal = payload.total && Number(payload.total.lastYear);
    const total = Number.isFinite(reportedTotal) ? reportedTotal : totalFromDays;
    const weekCount = maxWeek + 1;

    grid.style.setProperty('--garden-weeks', String(weekCount));
    monthsRow.style.setProperty('--garden-weeks', String(weekCount));
    grid.setAttribute('aria-label', `${total.toLocaleString()} GitHub contributions by day for @${username} in the last year. Teal growth marks activity.`);
    root.dataset.gardenState = 'loaded';
  };

  render().catch(() => {
    grid.setAttribute('aria-label', 'GitHub contribution data is temporarily unavailable. Use the GitHub link to view the profile.');
    root.dataset.gardenState = 'unavailable';
  });
})();
