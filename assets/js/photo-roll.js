(() => {
  document.querySelectorAll('[data-photo-gallery]').forEach((gallery) => {
    const cards = Array.from(gallery.querySelectorAll('[data-photo-item]'));
    const count = gallery.querySelector('[data-photo-count]');
    const next = gallery.querySelector('[data-photo-next]');
    const caption = gallery.querySelector('[data-photo-caption]');

    if (!cards.length || !count || !next || !caption) return;

    const slots = [
      { x: 0, y: 8, rotate: 0 },
      { x: 27, y: 2, rotate: 7 },
      { x: -27, y: 4, rotate: -7 },
      { x: 47, y: 12, rotate: 13 },
      { x: -47, y: 13, rotate: -13 },
    ];
    const order = cards.map((_, index) => index);
    const formatNumber = (value) => String(value).padStart(2, '0');

    const render = () => {
      cards.forEach((card, cardIndex) => {
        const slot = order.indexOf(cardIndex);
        const visible = slot < slots.length;
        const pose = visible ? slots[slot] : slots[slots.length - 1];

        card.classList.toggle('is-visible', visible);
        card.classList.toggle('is-front', slot === 0);
        card.style.setProperty('--photo-x', `${pose.x}px`);
        card.style.setProperty('--photo-y', `${pose.y}px`);
        card.style.setProperty('--photo-rotate', `${pose.rotate}deg`);
        card.style.zIndex = visible ? String(slots.length - slot) : '0';
        card.setAttribute('aria-hidden', String(!visible));
        card.tabIndex = visible ? 0 : -1;
      });

      count.textContent = `${formatNumber(order[0] + 1)} / ${formatNumber(cards.length)}`;
    };

    const showCaption = (card) => {
      caption.textContent = card.dataset.caption || '';
      caption.hidden = !caption.textContent;
    };

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const cardIndex = Number(card.dataset.photoIndex);
        const slot = order.indexOf(cardIndex);

        if (slot > 0 && slot < slots.length) {
          order.splice(slot, 1);
          order.unshift(cardIndex);
          render();
        }

        showCaption(card);
      });
    });

    next.addEventListener('click', () => {
      order.push(order.shift());
      render();
      caption.hidden = true;
    });

    render();
  });
})();
