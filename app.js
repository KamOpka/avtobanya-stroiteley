/* ==========================================================================
   Автобаня (филиал на Строителей) — Interactive Behavior & Mercury Motion
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Adaptive Navigation Polarity (dark over charcoal, light over lavender)
     ------------------------------------------------------------------------ */
  const siteNav = document.getElementById('siteNav');
  const navBurger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const themedSections = Array.prototype.slice.call(document.querySelectorAll('[data-nav-theme]'));

  function updateNavTheme() {
    if (!siteNav || themedSections.length === 0) return;
    const probeY = 40;
    let theme = 'dark';
    for (let i = 0; i < themedSections.length; i++) {
      const rect = themedSections[i].getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        theme = themedSections[i].dataset.navTheme || 'dark';
        break;
      }
    }
    siteNav.classList.toggle('is-light', theme === 'light' && !siteNav.classList.contains('is-menu-open'));
  }

  window.addEventListener('scroll', updateNavTheme, { passive: true });
  window.addEventListener('resize', updateNavTheme, { passive: true });
  updateNavTheme();

  function setMobileMenu(open) {
    if (!siteNav || !navBurger || !mobileMenu) return;
    siteNav.classList.toggle('is-menu-open', open);
    mobileMenu.classList.toggle('is-open', open);
    navBurger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    updateNavTheme();
  }

  if (navBurger) {
    navBurger.addEventListener('click', function () {
      setMobileMenu(!siteNav.classList.contains('is-menu-open'));
    });
  }

  document.querySelectorAll('.mobile-menu-link').forEach(function (link) {
    link.addEventListener('click', function () {
      setMobileMenu(false);
    });
  });

  /* ------------------------------------------------------------------------
     2. Interactive Mercury Service Tabs (Section 2)
     ------------------------------------------------------------------------ */
  const TAB_DATA = {
    wash: {
      label: 'Мойка и комплекс',
      kpis: [
        { label: 'Стоимость от', value: '600 ₽' },
        { label: 'Мойка кузова', value: '2–3 фазы' },
        { label: 'Классы авто', value: 'От седана до SUV' }
      ],
      rows: [
        { badge: '01', name: 'Комплексная мойка автомобиля', sub: 'Кузов, арки, диски, коврики, пылесос салона, стёкла', price: 'от 1 250 ₽', service: 'Комплексная мойка (кузов и салон)' },
        { badge: '02', name: 'Двухфазная мойка кузова', sub: 'Бесконтактная и ручная фазы, пороги, коврики, сушка', price: 'от 600 ₽', service: 'Двухфазная мойка кузова' },
        { badge: '03', name: 'Мойка двигателя и радиатора', sub: 'Безопасная очистка подкапотного пространства', price: 'от 1 350 ₽', service: 'Мойка двигателя и радиатора' },
        { badge: '04', name: 'Удаление битума и колодочной пыли', sub: 'Битум — от 250 ₽ · очистка колёсных дисков — от 300 ₽', price: 'от 250 ₽', service: 'Удаление битума и колодочной пыли' }
      ]
    },
    interior: {
      label: 'Химчистка и салон',
      kpis: [
        { label: 'Локально от', value: '500 ₽' },
        { label: 'Полная от', value: '16 000 ₽' },
        { label: 'Оборудование', value: 'Торнадор / пар' }
      ],
      rows: [
        { badge: '01', name: 'Полная химчистка салона', sub: 'Сиденья, потолок, пол, багажник, карты дверей и ремни', price: 'от 16 000 ₽', service: 'Полная химчистка салона' },
        { badge: '02', name: 'Локальная химчистка элементов', sub: 'Дверная карта — от 500 ₽ · сиденье — от 1 750 ₽', price: 'от 500 ₽', service: 'Локальная химчистка (сиденье / карта)' },
        { badge: '03', name: 'Уборка пылесосом и торнадором', sub: 'Выдувка стыков, чистка ворсовых ковриков и ниш', price: 'от 650 ₽', service: 'Уборка салона пылесосом и торнадором' },
        { badge: '04', name: 'Устранение запахов «сухим туманом»', sub: 'Свежий салон без табака и посторонних запахов', price: 'от 1 000 ₽', service: 'Обработка «сухой туман»' }
      ]
    },
    polish: {
      label: 'Полировка кузова и фар',
      kpis: [
        { label: 'Оптика от', value: '2 700 ₽' },
        { label: 'Кузов от', value: '19 500 ₽' },
        { label: 'Результат', value: 'Глубокий глянец' }
      ],
      rows: [
        { badge: '01', name: 'Полировка кузова (комплексная)', sub: 'Устранение царапин, голограмм и матовости ЛКП', price: 'от 19 500 ₽', service: 'Полировка кузова' },
        { badge: '02', name: 'Полировка фар и фонарей', sub: 'Возвращение прозрачности оптики и яркости света', price: 'от 2 700 ₽', service: 'Полировка фар' },
        { badge: '03', name: 'Снятие водного камня со стёкол', sub: 'Очистка известковых следов и улучшение обзора', price: 'от 1 000 ₽', service: 'Обработка стёкол «антидождь»' }
      ]
    },
    protect: {
      label: 'Защита и уход',
      kpis: [
        { label: 'Покрытия от', value: '1 000 ₽' },
        { label: 'Составы', value: 'Воск / кварц' },
        { label: 'Эффект', value: 'Гидрофоб' }
      ],
      rows: [
        { badge: '01', name: 'Твёрдый воск и кварцевое покрытие', sub: 'Блеск, защита от реагентов и быстрая сушка кузова', price: 'от 1 000 ₽', service: 'Защитное покрытие (твёрдый воск / кварц)' },
        { badge: '02', name: 'Обработка стёкол «антидождь»', sub: 'Уверенный обзор в дождь и мокрый снег на трассе', price: 'от 1 000 ₽', service: 'Обработка стёкол «антидождь»' },
        { badge: '03', name: 'Кондиционер и защита кожи салона', sub: 'Матовость, мягкость и защита сидений от трещин', price: 'от 1 000 ₽', service: 'Защитное покрытие (твёрдый воск / кварц)' }
      ]
    }
  };

  const tabBtns = document.querySelectorAll('.mercury-tab');
  const panelTabLabel = document.getElementById('panelTabLabel');
  const panelKpi1Label = document.getElementById('panelKpi1Label');
  const panelKpi1Val = document.getElementById('panelKpi1Val');
  const panelKpi2Label = document.getElementById('panelKpi2Label');
  const panelKpi2Val = document.getElementById('panelKpi2Val');
  const panelKpi3Label = document.getElementById('panelKpi3Label');
  const panelKpi3Val = document.getElementById('panelKpi3Val');
  const panelRows = document.getElementById('panelRows');

  function renderProgramTab(key) {
    const data = TAB_DATA[key];
    if (!data || !panelRows) return;

    tabBtns.forEach(function (btn) {
      const active = btn.dataset.tab === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (panelTabLabel) panelTabLabel.textContent = data.label;
    if (panelKpi1Label) panelKpi1Label.textContent = data.kpis[0].label;
    if (panelKpi1Val) panelKpi1Val.textContent = data.kpis[0].value;
    if (panelKpi2Label) panelKpi2Label.textContent = data.kpis[1].label;
    if (panelKpi2Val) panelKpi2Val.textContent = data.kpis[1].value;
    if (panelKpi3Label) panelKpi3Label.textContent = data.kpis[2].label;
    if (panelKpi3Val) panelKpi3Val.textContent = data.kpis[2].value;

    panelRows.innerHTML = '';
    data.rows.forEach(function (item) {
      const row = document.createElement('div');
      row.className = 'panel-row';
      row.setAttribute('role', 'button');
      row.setAttribute('tabindex', '0');

      row.innerHTML =
        '<div class="panel-row-left">' +
          '<span class="panel-row-icon">' + item.badge + '</span>' +
          '<div>' +
            '<div class="panel-row-name">' + item.name + '</div>' +
            '<div class="panel-row-sub">' + item.sub + '</div>' +
          '</div>' +
        '</div>' +
        '<span class="panel-row-price">' + item.price + '</span>';

      function openRow() {
        openBookingModal({
          service: item.service,
          format: selectedFormat
        });
      }

      row.addEventListener('click', openRow);
      row.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openRow();
        }
      });

      panelRows.appendChild(row);
    });
  }

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      renderProgramTab(btn.dataset.tab);
    });
  });

  renderProgramTab('wash');

  /* ------------------------------------------------------------------------
     3. Price Catalog Filtering
     ------------------------------------------------------------------------ */
  const filterPills = document.querySelectorAll('.filter-pill');
  const catalogRows = document.querySelectorAll('.catalog-row');

  function applyFilter(category) {
    filterPills.forEach(function (pill) {
      const active = pill.dataset.filter === category;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-selected', String(active));
    });

    catalogRows.forEach(function (row) {
      const match = category === 'all' || row.dataset.category === category;
      row.classList.toggle('is-hidden', !match);
    });
  }

  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      applyFilter(pill.dataset.filter || 'all');
    });
  });

  document.querySelectorAll('[data-jump-filter]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (link.dataset.jumpFilter) {
        applyFilter(link.dataset.jumpFilter);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive Booking Modal & Hero Capsule
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('bookingModal');
  const modalClose = document.getElementById('bookingModalClose');
  const serviceSelect = document.getElementById('bookingService');
  const formatPills = document.querySelectorAll('.format-pill');
  const summaryTitle = document.getElementById('summaryTitle');
  const summaryDetails = document.getElementById('summaryDetails');
  const heroQuickForm = document.getElementById('heroQuickForm');
  const heroQuickInput = document.getElementById('heroQuickInput');

  let selectedFormat = 'Легковой авто';

  function updateSummary() {
    if (!serviceSelect || !summaryTitle || !summaryDetails) return;
    const opt = serviceSelect.options[serviceSelect.selectedIndex];
    const name = opt ? opt.value : 'Комплексная мойка (кузов и салон)';
    const price = opt ? opt.dataset.price : 'от 1 250 ₽';
    summaryTitle.textContent = name;
    summaryDetails.textContent = selectedFormat + ' · ' + price + ' · Ежедневно 09:00–21:00';
  }

  function setFormat(fmt) {
    selectedFormat = fmt || 'Легковой авто';
    formatPills.forEach(function (pill) {
      pill.classList.toggle('is-active', pill.dataset.formatOpt === selectedFormat);
    });
    updateSummary();
  }

  function openBookingModal(opts) {
    if (!modal) return;
    setMobileMenu(false);

    if (opts && opts.service && serviceSelect) {
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].value === opts.service) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
    setFormat(opts && opts.format ? opts.format : selectedFormat);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalClose) modalClose.focus();
  }

  function closeBookingModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-open-booking]').forEach(function (el) {
    el.addEventListener('click', function () {
      openBookingModal({
        service: el.dataset.service || null,
        format: el.dataset.format || selectedFormat
      });
    });
  });

  catalogRows.forEach(function (row) {
    function openCat() {
      openBookingModal({
        service: row.dataset.service || null,
        format: selectedFormat
      });
    }
    row.addEventListener('click', openCat);
    row.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCat();
      }
    });
  });

  if (heroQuickForm) {
    heroQuickForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = heroQuickInput ? heroQuickInput.value.trim().toLowerCase() : '';
      let matchedService = null;
      if (val.indexOf('химчист') !== -1 || val.indexOf('салон') !== -1) {
        matchedService = 'Полная химчистка салона';
      } else if (val.indexOf('фар') !== -1) {
        matchedService = 'Полировка фар';
      } else if (val.indexOf('полиров') !== -1) {
        matchedService = 'Полировка кузова';
      } else if (val.indexOf('воск') !== -1 || val.indexOf('кварц') !== -1 || val.indexOf('покрыт') !== -1) {
        matchedService = 'Защитное покрытие (твёрдый воск / кварц)';
      } else if (val.indexOf('антидожд') !== -1 || val.indexOf('стек') !== -1 || val.indexOf('стёк') !== -1) {
        matchedService = 'Обработка стёкол «антидождь»';
      } else if (val.indexOf('двигат') !== -1 || val.indexOf('мотор') !== -1) {
        matchedService = 'Мойка двигателя и радиатора';
      } else if (val.indexOf('битум') !== -1 || val.indexOf('диск') !== -1) {
        matchedService = 'Удаление битума и колодочной пыли';
      } else if (val.indexOf('туман') !== -1 || val.indexOf('запах') !== -1) {
        matchedService = 'Обработка «сухой туман»';
      } else if (val.indexOf('двухфаз') !== -1 || val.indexOf('кузов') !== -1) {
        matchedService = 'Двухфазная мойка кузова';
      }
      openBookingModal({
        service: matchedService,
        format: selectedFormat
      });
    });
  }

  if (serviceSelect) serviceSelect.addEventListener('change', updateSummary);
  formatPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      setFormat(pill.dataset.formatOpt);
    });
  });
  if (modalClose) modalClose.addEventListener('click', closeBookingModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeBookingModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeBookingModal();
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     6. Luxury Editorial Typography & Scroll Motion
     ------------------------------------------------------------------------ */
  function splitWords(el, baseDelay, step) {
    if (!el || el.dataset.splitDone === 'true') return;
    const text = (el.textContent || '').trim();
    if (!text) return;
    el.setAttribute('aria-label', text);

    const words = text.split(/\s+/);
    const frag = document.createDocumentFragment();
    words.forEach(function (word, idx) {
      const mask = document.createElement('span');
      mask.className = 'word-mask';
      mask.setAttribute('aria-hidden', 'true');

      const inner = document.createElement('span');
      inner.className = 'word-inner';
      inner.textContent = word;
      inner.style.setProperty('--word-delay', baseDelay + idx * step + 'ms');

      mask.appendChild(inner);
      frag.appendChild(mask);
      if (idx < words.length - 1) frag.appendChild(document.createTextNode(' '));
    });

    el.textContent = '';
    el.appendChild(frag);
    el.dataset.splitDone = 'true';
  }

  document.querySelectorAll('.split-heading').forEach(function (heading) {
    const isHero = !!heading.closest('.hero');
    splitWords(heading, isHero ? 80 : 60, isHero ? 55 : 42);
  });

  document.querySelectorAll('.capability-card').forEach(function (card, idx) {
    card.style.setProperty('--stagger-delay', (idx % 2) * 110 + 'ms');
  });

  document.querySelectorAll('.proof-cell').forEach(function (cell, idx) {
    cell.style.setProperty('--stagger-delay', idx * 90 + 'ms');
  });

  document.querySelectorAll('.dark-card').forEach(function (card, idx) {
    card.style.setProperty('--stagger-delay', idx * 120 + 'ms');
  });

  document.documentElement.classList.add('js-motion-ready');
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.documentElement.classList.add('is-hero-loaded');
    });
  });

  const revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const pending = [];

    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top <= vh * 0.9) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('is-pending');
        pending.push(el);
      }
    });

    if (pending.length > 0) {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('is-pending');
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
      );

      pending.forEach(function (el) { obs.observe(el); });

      function revealFallback() {
        const curH = window.innerHeight || document.documentElement.clientHeight;
        pending.forEach(function (el) {
          if (!el.classList.contains('is-pending')) return;
          if (el.getBoundingClientRect().top <= curH * 0.94) {
            el.classList.remove('is-pending');
            el.classList.add('is-visible');
            obs.unobserve(el);
          }
        });
      }

      window.addEventListener('scroll', revealFallback, { passive: true });
      window.addEventListener('resize', revealFallback, { passive: true });
    }
  }
})();
