import { animate, hover, press, stagger } from 'motion';

export function initStoresDirectoryMotion(): void {
  const page = document.querySelector<HTMLElement>('[data-lojas-page]');
  if (!page) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = page.querySelector<HTMLElement>('[data-lojas-header]');
  const toolbar = page.querySelector<HTMLElement>('[data-lojas-toolbar]');
  const tabsContainer = page.querySelector<HTMLElement>('[data-lojas-tabs]');
  const indicator = page.querySelector<HTMLElement>('[data-lojas-indicator]');
  const tabs = Array.from(page.querySelectorAll<HTMLButtonElement>('[data-lojas-tab]'));
  const searchInput = page.querySelector<HTMLInputElement>('[data-lojas-search]');
  const clearBtn = page.querySelector<HTMLButtonElement>('[data-lojas-clear]');
  const grid = page.querySelector<HTMLElement>('[data-bento-grid]');
  const cards = Array.from(page.querySelectorAll<HTMLElement>('[data-bento-card]'));
  const bannerCard = page.querySelector<HTMLElement>('[data-bento-banner]');
  const emptyState = page.querySelector<HTMLElement>('[data-lojas-empty]');
  const emptyQuery = page.querySelector<HTMLElement>('[data-lojas-query]');
  const resetBtn = page.querySelector<HTMLButtonElement>('[data-lojas-reset]');

  let activeCategory = 'Todas';

  const syncIndicator = (activeTab: HTMLButtonElement, immediate = false): void => {
    if (!indicator || !tabsContainer) return;
    const containerRect = tabsContainer.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    const x = tabRect.left - containerRect.left;

    if (immediate || prefersReduced) {
      indicator.style.width = `${tabRect.width}px`;
      indicator.style.transform = `translateX(${x}px)`;
      return;
    }

    animate(
      indicator,
      {
        width: `${tabRect.width}px`,
        x,
      },
      {
        duration: 0.36,
        ease: [0.22, 1, 0.36, 1],
      },
    );
  };

  const applyFilters = (animateCards = true): void => {
    const query = searchInput?.value.trim().toLowerCase() ?? '';
    const isFiltered = activeCategory !== 'Todas' || query.length > 0;

    if (clearBtn) {
      clearBtn.hidden = query.length === 0;
    }
    if (grid) {
      grid.classList.toggle('is-filtered', isFiltered);
    }

    const visibleStoreCards: HTMLElement[] = [];

    cards.forEach((card) => {
      if (card === bannerCard) {
        card.hidden = query.length > 0;
        return;
      }

      const category = card.dataset.bentoCategory ?? '';
      const haystack = card.dataset.bentoSearch ?? '';
      const matchesCategory = activeCategory === 'Todas' || category === activeCategory;
      const matchesQuery = query.length === 0 || haystack.includes(query);
      const isVisible = matchesCategory && matchesQuery;

      card.hidden = !isVisible;
      if (isVisible) visibleStoreCards.push(card);
    });

    if (emptyState && emptyQuery) {
      const noMatches = visibleStoreCards.length === 0;
      emptyState.hidden = !noMatches;
      emptyQuery.textContent = query ? `“${searchInput?.value.trim()}”` : activeCategory;
    }

    if (animateCards && !prefersReduced && visibleStoreCards.length > 0) {
      const toAnimate = bannerCard && !bannerCard.hidden
        ? [...visibleStoreCards, bannerCard]
        : visibleStoreCards;

      animate(
        toAnimate,
        {
          opacity: [0, 1],
          y: [18, 0],
          scale: [0.97, 1],
        },
        {
          duration: 0.48,
          delay: stagger(0.038),
          ease: [0.22, 1, 0.36, 1],
        },
      );
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.lojasTab ?? 'Todas';
      tabs.forEach((t) => {
        const isMatch = t === tab;
        t.classList.toggle('is-active', isMatch);
        t.setAttribute('aria-selected', String(isMatch));
      });
      syncIndicator(tab, false);
      applyFilters(true);
    });
  });

  searchInput?.addEventListener('input', () => applyFilters(false));

  clearBtn?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    applyFilters(true);
  });

  resetBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    activeCategory = 'Todas';
    const allTab = tabs[0];
    if (allTab) {
      tabs.forEach((t) => {
        const isMatch = t === allTab;
        t.classList.toggle('is-active', isMatch);
        t.setAttribute('aria-selected', String(isMatch));
      });
      syncIndicator(allTab, false);
    }
    applyFilters(true);
  });

  const initialTab = tabs.find((t) => t.classList.contains('is-active'));
  if (initialTab) {
    window.requestAnimationFrame(() => syncIndicator(initialTab, true));
  }

  window.addEventListener('resize', () => {
    const current = tabs.find((t) => t.classList.contains('is-active'));
    if (current) syncIndicator(current, true);
  }, { passive: true });

  if (prefersReduced) {
    page.classList.add('is-revealed');
    return;
  }

  // Delicate, smooth & premium page opening choreography via Motion
  window.setTimeout(() => page.classList.add('is-revealed'), 1400);

  if (header) {
    animate(
      header,
      {
        opacity: [0, 1],
        y: [16, 0],
      },
      {
        duration: 0.62,
        ease: [0.22, 1, 0.36, 1],
      },
    );
  }

  if (toolbar) {
    animate(
      toolbar,
      {
        opacity: [0, 1],
        y: [14, 0],
      },
      {
        duration: 0.56,
        delay: 0.08,
        ease: [0.22, 1, 0.36, 1],
      },
    );
  }

  if (cards.length > 0) {
    animate(
      cards,
      {
        opacity: [0, 1],
        y: [28, 0],
        scale: [0.965, 1],
      },
      {
        duration: 0.68,
        delay: stagger(0.052, { startDelay: 0.14 }),
        ease: [0.22, 1, 0.36, 1],
      },
    ).then(() => {
      page.classList.add('is-revealed');
    });
  } else {
    page.classList.add('is-revealed');
  }

  // Tactile hover & press micro-interactions + radial spotlight
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  cards.forEach((card) => {
    hover(card, (element) => {
      animate(
        element,
        { y: -4 },
        { duration: 0.26, ease: [0.22, 1, 0.36, 1] },
      );

      return () => {
        animate(
          element,
          { y: 0 },
          { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
        );
      };
    });

    press(card, (element) => {
      animate(
        element,
        { scale: 0.985 },
        { duration: 0.12, ease: [0.22, 1, 0.36, 1] },
      );

      return () => {
        animate(
          element,
          { scale: 1 },
          { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
        );
      };
    });

    if (hasFinePointer) {
      const core = card.querySelector<HTMLElement>('.bento-card__core');
      if (!core) return;
      card.addEventListener('pointermove', (event) => {
        const rect = core.getBoundingClientRect();
        core.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
        core.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
      });
    }
  });
}
