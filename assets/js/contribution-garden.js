(() => {
  const root = document.querySelector('[data-github-garden]');
  if (!root) return;

  const grid = root.querySelector('[data-garden-grid]');
  const username = root.dataset.githubUser;

  if (!grid || !username) return;

  const parseDate = (value) => new Date(`${value}T12:00:00Z`);
  const weekStart = (date) => Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate() - date.getUTCDay()
  );

  const enableSeagrassSway = (tufts) => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let bending = new Set();
    let pointer = null;
    let frame = null;

    const release = (cell) => {
      cell.classList.remove('is-bending');
      cell.style.removeProperty('--grass-lean');
      cell.style.removeProperty('--grass-fold');
    };

    const reset = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      pointer = null;
      bending.forEach(release);
      bending.clear();
    };

    const moveTufts = () => {
      frame = null;
      const bounds = grid.getBoundingClientRect();
      const styles = getComputedStyle(grid);
      const cellSize = parseFloat(styles.getPropertyValue('--garden-cell'));
      const spacing = cellSize + parseFloat(styles.columnGap);
      const radius = spacing * 3.25;
      const nearby = new Set();

      for (const { cell, week, weekday } of tufts) {
        const offsetX = bounds.left + week * spacing + cellSize / 2 - pointer.x;
        const offsetY = bounds.top + weekday * spacing + cellSize - pointer.y;
        const distance = Math.hypot(offsetX, offsetY);
        if (distance >= radius) continue;

        const distanceRatio = distance / radius;
        const strength = 1 - distanceRatio ** 2 * (3 - 2 * distanceRatio);
        const direction = Math.tanh(-offsetX / (spacing * 0.45));
        cell.classList.add('is-bending');
        cell.style.setProperty('--grass-lean', `${direction * strength * 49}deg`);
        cell.style.setProperty('--grass-fold', String(1 - strength * 0.48));
        nearby.add(cell);
      }

      for (const cell of bending) {
        if (!nearby.has(cell)) release(cell);
      }
      bending = nearby;
    };

    grid.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch' || reducedMotion.matches) return;
      pointer = { x: event.clientX, y: event.clientY };

      if (frame === null) frame = requestAnimationFrame(moveTufts);
    }, { passive: true });

    grid.addEventListener('pointerleave', reset);
    grid.addEventListener('pointercancel', reset);
    root.addEventListener('scroll', reset, { capture: true, passive: true });
    reducedMotion.addEventListener('change', reset);
  };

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
    const tufts = [];
    let maxWeek = 0;

    contributions.forEach((day) => {
      const date = parseDate(day.date);
      const week = Math.floor((weekStart(date) - firstWeek) / 604800000);
      const weekday = date.getUTCDay();
      const count = Math.max(0, Number(day.count) || 0);
      const level = Math.max(0, Math.min(4, Number(day.level) || 0));
      maxWeek = Math.max(maxWeek, week);

      const cell = document.createElement('span');
      cell.className = 'github-garden-cell';
      cell.dataset.level = String(level);
      cell.style.gridColumn = String(week + 1);
      cell.style.gridRow = String(weekday + 1);
      cell.title = `${new Intl.DateTimeFormat(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC'
      }).format(date)}: ${count} contribution${count === 1 ? '' : 's'}`;
      grid.append(cell);
      tufts.push({ cell, week, weekday });
    });

    const totalFromDays = contributions.reduce((sum, day) => sum + (Number(day.count) || 0), 0);
    const reportedTotal = payload.total && Number(payload.total.lastYear);
    const total = Number.isFinite(reportedTotal) ? reportedTotal : totalFromDays;
    const weekCount = maxWeek + 1;

    grid.style.setProperty('--garden-weeks', String(weekCount));
    grid.setAttribute('aria-label', `${total.toLocaleString()} GitHub contributions by day for @${username} in the last year. Taller seagrass marks busier days.`);
    root.dataset.gardenState = 'loaded';
    enableSeagrassSway(tufts);
  };

  render().catch(() => {
    root.dataset.gardenState = 'unavailable';
  });
})();
