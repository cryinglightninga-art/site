/* ============================================================================
   Wildberries — two departments on one page: WB Partners (the seller photo
   editor and the media projects around it, as one longread) and WB Bank.
   Tabs swap the panel below the title; the cover collage, the badge and the
   title stay put.
   ========================================================================== */

(function () {
  'use strict';

  var el = PF.el;
  var ui = PF.ui;

  /* Two AI Studio screens. The blur is baked into the exported files, not
     applied in CSS: the work is under NDA, so no stylesheet or devtools
     toggle can bring the pixels back. */
  var AI_STUDIO_SHOTS = [
    { src: 'assets/wb-ai-studio-1.webp', w: 1440, h: 1024 },
    { src: 'assets/wb-ai-studio-2.webp', w: 1440, h: 1024 }
  ];

  var EDITOR_SHOTS = [
    { src: 'assets/wb-editor-panels.webp', w: 1170, h: 1170 },
    { src: 'assets/wb-editor-services.webp', w: 1800, h: 1280 },
    { src: 'assets/wb-editor-service-card.webp', w: 1800, h: 1280 }
  ];

  var AB_SHOTS = [
    { src: 'assets/wb-ab-1.webp', w: 1440, h: 1047 },
    { src: 'assets/wb-ab-2.webp', w: 1440, h: 1047 }
  ];

  /* The cover is one Figma frame, 1836×700, cut into the pieces it is made of
     so each can arrive on its own. Values are per cent of that frame. */
  var COLLAGE = [
    { src: 'wb-c-editor',   left: 4.085,  top: 5.286,  w: 33.061, h: 61.714, i: 0 },
    { src: 'wb-c-services', left: 31.754, top: 69.429, w: 10.784, h: 30.571, i: 1 },
    { src: 'wb-c-style',    left: 44.499, top: 0,      w: 10.784, h: 36.143, i: 2 },
    { src: 'wb-c-vase',     left: 44.499, top: 69.429, w: 10.784, h: 30.571, i: 2 },
    { src: 'wb-c-logo',     left: 44.608, top: 42.143, w: 10.784, h: 15.857, i: 3 },
    { src: 'wb-c-ab',       left: 57.244, top: 0,      w: 30.501, h: 36.143, i: 4 },
    { src: 'wb-c-rich',     left: 57.244, top: 69.429, w: 30.501, h: 30.571, i: 4 },
    { src: 'wb-c-text',     left: 61.111, top: 42.429, w: 13.017, h: 21.000, i: 5 },
    { src: 'wb-c-partners', left: 89.052, top: 5.286,  w: 10.948, h: 52.286, i: 6 }
  ];

  var COPY = {
    ru: {
      typeLabel: 'Компания',
      title: 'Wildberries — крупнейший маркетплейс\u00A0СНГ',
      tabs: { partners: 'WB Partners', bank: 'WB Bank' },

      partners: {
        meta: [
          { label: 'Продукт', value: 'Портал для продавцов маркетплейса' },
          { label: 'Роль', value: 'Старший продуктовый дизайнер' },
          { label: 'Годы', value: '2024–2026' },
          { label: 'Команда', value: 'Более 2 дизайнеров' },
          { label: 'Формат', value: 'B2B' }
        ],
        introLabel: 'Фоторедактор',
        introText: 'Фоторедактор — встроенный в портал продавца Wildberries инструмент для подготовки изображений карточки товара. Продавец собирает карточку прямо в кабинете: холст, шаблон, текст, фигуры, иконки, фон — без Photoshop и без подрядчика.',
        contextText: 'Я пришла в проект в октябре 2025 года. Редактор уже работал, но инструментов в нём было немного, поэтому задача была не собрать с нуля, а развивать. Я инициировала редизайн ради удобства, и дальше мы последовательно добавляли функциональность, в том числе AI-инструменты.',
        doneLabel: 'Что сделала',
        done: [
          'редизайн интерфейса редактора;',
          'шаблоны карточек товара, которые применяются в один клик;',
          'AI-инструменты в общем потоке редактирования: генерация композиции, удаление фона, улучшение качества, ластик;',
          'фоторедактор в мобильном приложении WB Partners: дополнила функциональность и сделала редизайн;',
          'проверяла решения на коридорных тестах и интервью с продавцами;',
          'выступала спикером на лекциях RWB Университета про создание продающей карточки товара.'
        ],
        resultLabel: 'Результат',
        stats: [
          { value: '+32,7%', label: 'Конверсия в сохранение после редактирования' },
          { value: '+12%', label: 'Карточки с изменёнными фото при создании' },
          { value: '+47,9%', label: 'Средний DAU мобильного приложения' }
        ],
        beforeCaption: 'До',
        afterCaption: 'После'
      },

      other: {
        items: [
          {
            heading: 'А/Б-тесты',
            paras: [
              'Раздел помогает проверить, какое главное фото в карточке работает лучше: два варианта показываются разным покупателям, а система считает, какой чаще доводит до заказа. Я отрисовала редизайн раздела и отдельно — маркетинговый лендинг, который объясняет, зачем запускать тест и что продавец получит на выходе.'
            ],
            shots: AB_SHOTS
          },
          {
            heading: 'AI Студия',
            paras: [
              'Медиасервисы для карточек росли по отдельности: фоторедактор, фотостудия, видеообложки, отметки на фото — прежде чем что-то сделать, продавец должен сам догадаться, какой из них подойдёт под задачу. Вместе с продуктовой командой мы решили собрать всё в один продукт, AI Студию, где начинают не с выбора инструмента, а с того, что нужно получить. Я собрала концепцию и прототип.'
            ],
            shots: AI_STUDIO_SHOTS
          },
          {
            heading: 'Фотостудия',
            paras: [
              'В исследованиях я увидела, что продавцы путаются при выборе типа генерации: «заменить лицо и фон» и «заменить одежду на человеке» выглядят как два разных продукта, хотя для человека это одна задача — получить нужное фото. Я предложила свести фотостудии к одному входу: генерация начинается с запроса, а инструменты показываются под цель — вырезать фон, надеть одежду на человека, заменить окружение.'
            ]
          }
        ]
      },

      bank: {
        meta: [
          { label: 'Продукт', value: 'Мобильное банковское приложение' },
          { label: 'Роль', value: 'Старший продуктовый дизайнер' },
          { label: 'Год', value: '2026 — сейчас' },
          { label: 'Формат', value: 'B2C' }
        ],
        paras: [
          'С августа 2026 работаю в WB Bank над банковскими продуктами: платежи и переводы, апгрейд WB Кошелька, ЦФА и Инвесткопилка.'
        ]
      }
    },

    en: {
      typeLabel: 'Company',
      title: 'Wildberries — the largest marketplace in\u00A0the\u00A0CIS',
      tabs: { partners: 'WB Partners', bank: 'WB Bank' },

      partners: {
        meta: [
          { label: 'Product', value: 'Portal for marketplace sellers' },
          { label: 'Role', value: 'Senior Product Designer' },
          { label: 'Years', value: '2024–2026' },
          { label: 'Team', value: 'More than 2 designers' },
          { label: 'Format', value: 'B2B' }
        ],
        introLabel: 'Photo editor',
        introText: 'The photo editor is a tool built into the Wildberries seller portal for preparing product card images. A seller puts the whole card together inside the account: canvas, template, text, shapes, icons, background — no Photoshop and no contractor.',
        contextText: 'I joined the project in October 2025. The editor already worked, but it had few tools, so the task was not to build it from scratch but to grow it. I initiated a redesign for usability, and from there we kept adding functionality, AI tools among them.',
        doneLabel: 'What I did',
        done: [
          'redesigned the editor interface;',
          'product card templates that apply in one click;',
          'AI tools inside the editing flow: composition generation, background removal, quality upscaling, eraser;',
          'the photo editor in the WB Partners mobile app: extended the functionality and redesigned it;',
          'tested decisions in hallway testing and interviews with sellers;',
          'spoke at RWB University lectures on building a product card that sells.'
        ],
        resultLabel: 'Result',
        stats: [
          { value: '+32.7%', label: 'Conversion to save after editing' },
          { value: '+12%', label: 'Cards with edited photos at creation' },
          { value: '+47.9%', label: 'Average DAU of the mobile app' }
        ],
        beforeCaption: 'Before',
        afterCaption: 'After'
      },

      other: {
        items: [
          {
            heading: 'A/B tests',
            paras: [
              'The section helps check which main photo on a card works better: two versions are shown to different shoppers, and the system counts which one leads to an order more often. I drew up a redesign of the section and, separately, a marketing landing page that explains why to run a test and what the seller gets out of it.'
            ],
            shots: AB_SHOTS
          },
          {
            heading: 'AI Studio',
            paras: [
              'The media services around a product card had grown separately: the photo editor, the photo studio, video covers, photo tags — before doing anything, a seller has to work out which one fits the task. With the product team we decided to pull everything into one product, AI Studio, where you start from what you need to get rather than from which tool to open. I put together the concept and the prototype.'
            ],
            shots: AI_STUDIO_SHOTS
          },
          {
            heading: 'Photo studio',
            paras: [
              'Research showed that sellers get lost choosing a generation type: "replace face and background" and "change the clothes on a person" read as two different products, while to a person it is one task — get the photo they need. I proposed bringing the photo studios down to one entry point: generation starts from the request, and the tools are shown by goal — cut out the background, dress a person, replace the surroundings.'
            ]
          }
        ]
      },

      bank: {
        meta: [
          { label: 'Product', value: 'Mobile banking app' },
          { label: 'Role', value: 'Senior Product Designer' },
          { label: 'Year', value: '2026 — now' },
          { label: 'Format', value: 'B2C' }
        ],
        paras: [
          'Since August 2026 I have been working at WB Bank on banking products: payments and transfers, the WB Wallet upgrade, digital financial assets (DFA) and InvestJar.'
        ]
      }
    }
  };

  var TAB_KEYS = ['partners', 'bank'];
  var active = 'partners';

  // Each tab is a department; its chip carries the same logo as the sidebar.
  var TAB_LOGO = {
    partners: 'assets/logo-wb-partners-icon.svg',
    bank: 'assets/logo-wb-bank.svg'
  };

  var content = document.querySelector('[data-content]');
  var panel = null;

  /* ── Pieces ───────────────────────────────────────────────────────────── */

  // The cover, rebuilt from its parts so they can arrive one after another.
  function buildHero() {
    var hero = el('div', 'hero is-collage');
    var stage = el('div', 'collage');
    COLLAGE.forEach(function (part, index) {
      var img = el('img', '', {
        src: 'assets/' + part.src + '.webp', alt: '',
        fetchpriority: index === 0 ? 'high' : 'auto'
      });
      img.style.left = part.left + '%';
      img.style.top = part.top + '%';
      img.style.width = part.w + '%';
      img.style.height = part.h + '%';
      img.style.setProperty('--i', String(part.i));
      stage.appendChild(img);
    });
    hero.appendChild(stage);
    return hero;
  }

  function list(items) {
    var ul = el('ul', 'block-list');
    items.forEach(function (text) {
      var li = el('li');
      li.textContent = text;
      ul.appendChild(li);
    });
    return ul;
  }

  // «What I did» ends with the numbers: the same list, the figure in bold
  // and full colour so it reads first, the caption after it.
  function doneList(done, stats) {
    var ul = el('ul', 'block-list');
    var total = done.length + stats.length;
    function tail(i) { return i === total - 1 ? '.' : ';'; }
    done.forEach(function (text, i) {
      var li = el('li');
      li.textContent = text.replace(/[;.]$/, '') + tail(i);
      ul.appendChild(li);
    });
    stats.forEach(function (item, j) {
      var li = el('li');
      var num = el('strong', 'li-num');
      num.textContent = item.value;
      li.appendChild(num);
      var label = item.label.charAt(0).toLowerCase() + item.label.slice(1);
      li.appendChild(document.createTextNode(' \u2014 ' + label + tail(done.length + j)));
      ul.appendChild(li);
    });
    return ul;
  }

  var LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
    + '<path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0'
    + ' 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5zm0 2a3 3 0 0 1 3 3v3H9V7a3 3 0 0 1'
    + ' 3-3zm0 10a2 2 0 0 1 1 3.73V19a1 1 0 0 1-2 0v-1.27A2 2 0 0 1 12 14z"/></svg>';

  // The badge only says why the shot is unreadable; the blur itself lives in
  // the file, so there is nothing here to switch off.
  function ndaShot(shot) {
    var wrap = el('div', 'nda-shot');
    wrap.appendChild(el('img', 'gallery-img', {
      src: shot.src, alt: 'NDA', loading: 'lazy',
      width: String(shot.w), height: String(shot.h)
    }));
    var badge = el('div', 'nda-badge');
    badge.innerHTML = LOCK;
    var word = el('span');
    word.textContent = 'NDA';
    badge.appendChild(word);
    wrap.appendChild(badge);
    return wrap;
  }

  function ndaPair(shots) {
    var pair = el('div', 'shot-pair is-rail');
    shots.forEach(function (shot) { pair.appendChild(ndaShot(shot)); });
    return pair;
  }

  /* ── Panels ───────────────────────────────────────────────────────────── */

  // WB Partners is one longread: the photo editor first, then the media
  // projects around it. Each project is its own section, so its text and
  // shots read as one piece and the gap between sections is the widest.
  function fillPartners(t) {
    var c = t.partners;
    panel.appendChild(ui.metaGrid(c.meta, 'is-product'));

    var editor = el('section', 'project');
    editor.appendChild(ui.block(c.introLabel, c.introText + ' ' + c.contextText, 'is-large'));
    editor.appendChild(ui.sectionHeading(c.doneLabel));
    editor.appendChild(doneList(c.done, c.stats));
    editor.appendChild(editorRail(c));
    panel.appendChild(editor);

    t.other.items.forEach(function (item) {
      var section = el('section', 'project');
      var blocks = [ui.block(item.heading, item.paras[0], 'is-large')];
      item.paras.slice(1).forEach(function (text) {
        blocks.push(ui.block(null, text));
      });
      blocks.forEach(function (node) { section.appendChild(node); });
      if (item.shots) {
        blocks[blocks.length - 1].classList.add('is-tight');
        section.appendChild(ndaPair(item.shots));
      }
      panel.appendChild(section);
    });
  }

  /* ── Photo editor strip: before/after slider first, then the screens ──── */

  var CHEVRONS = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
    + '<path d="M9.5 7 4.5 12l5 5M14.5 7l5 5-5 5" fill="none" stroke="currentColor"'
    + ' stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // One screen, two states: «after» underneath, «before» on top clipped at
  // the handle. Only the handle drags on touch, so a swipe anywhere else
  // still scrolls the strip; with a mouse a press anywhere moves it.
  function compare(c) {
    var box = el('div', 'compare');
    box.style.setProperty('--pos', '50%');
    box.appendChild(el('img', 'compare-img', {
      src: 'assets/wb-editor-after.webp', alt: c.afterCaption, width: '1440', height: '1024', draggable: 'false'
    }));
    box.appendChild(el('img', 'compare-img is-before', {
      src: 'assets/wb-editor-before.webp', alt: c.beforeCaption, width: '1440', height: '1024', draggable: 'false'
    }));
    var tagBefore = el('span', 'compare-tag is-before');
    tagBefore.textContent = c.beforeCaption;
    var tagAfter = el('span', 'compare-tag is-after');
    tagAfter.textContent = c.afterCaption;
    box.appendChild(tagBefore);
    box.appendChild(tagAfter);

    var line = el('div', 'compare-line');
    var knob = el('button', 'compare-knob', {
      type: 'button', role: 'slider', 'aria-label': c.beforeCaption + ' / ' + c.afterCaption,
      'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '50'
    });
    knob.innerHTML = CHEVRONS;
    line.appendChild(knob);
    box.appendChild(line);

    var pos = 50;
    function set(p) {
      pos = Math.max(0, Math.min(100, p));
      box.style.setProperty('--pos', pos + '%');
      knob.setAttribute('aria-valuenow', String(Math.round(pos)));
      tagBefore.classList.toggle('is-hidden', pos < 18);
      tagAfter.classList.toggle('is-hidden', pos > 82);
    }
    function fromEvent(e) {
      var r = box.getBoundingClientRect();
      set((e.clientX - r.left) / r.width * 100);
    }
    var dragging = false;
    function start(e) {
      dragging = true;
      box.classList.add('is-dragging');
      box.setPointerCapture(e.pointerId);
      fromEvent(e);
      e.preventDefault();
    }
    knob.addEventListener('pointerdown', start);
    box.addEventListener('pointerdown', function (e) {
      if (dragging || e.pointerType !== 'mouse' || e.target === knob || knob.contains(e.target)) return;
      start(e);
    });
    box.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
    function stop() { dragging = false; box.classList.remove('is-dragging'); }
    box.addEventListener('pointerup', stop);
    box.addEventListener('pointercancel', stop);
    knob.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { set(pos - 5); e.preventDefault(); }
      if (e.key === 'ArrowRight') { set(pos + 5); e.preventDefault(); }
    });
    return box;
  }

  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
    + '<path d="M10 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"'
    + ' stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function editorRail(c) {
    var wrap = el('div', 'edit-rail-wrap');
    var rail = el('div', 'edit-rail');
    rail.appendChild(compare(c));
    EDITOR_SHOTS.forEach(function (shot) {
      var img = el('img', 'edit-shot', {
        src: shot.src, alt: '', loading: 'lazy', draggable: 'false',
        width: String(shot.w), height: String(shot.h)
      });
      img.style.aspectRatio = shot.w + ' / ' + shot.h;
      rail.appendChild(img);
    });
    wrap.appendChild(rail);

    // Arrows for a mouse without a sideways wheel; each hides at its end.
    var prev = el('button', 'edit-rail-btn is-prev', { type: 'button', 'aria-label': 'Prev' });
    var next = el('button', 'edit-rail-btn is-next', { type: 'button', 'aria-label': 'Next' });
    prev.innerHTML = ARROW;
    next.innerHTML = ARROW;
    wrap.appendChild(prev);
    wrap.appendChild(next);
    function step(dir) {
      rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: 'smooth' });
    }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    function sync() {
      var max = rail.scrollWidth - rail.clientWidth - 2;
      prev.classList.toggle('is-off', rail.scrollLeft <= 2);
      next.classList.toggle('is-off', rail.scrollLeft >= max);
    }
    rail.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    rail.querySelectorAll('img').forEach(function (img) { img.addEventListener('load', sync); });
    requestAnimationFrame(sync);
    return wrap;
  }

  function fillBank(t) {
    panel.appendChild(ui.metaGrid(t.bank.meta, 'is-product'));
    t.bank.paras.forEach(function (text) {
      panel.appendChild(ui.block(null, text));
    });
  }

  function fillPanel(t) {
    panel.textContent = '';
    if (active === 'partners') fillPartners(t);
    else fillBank(t);
  }

  /* ── Tabs ─────────────────────────────────────────────────────────────── */

  function buildTabs(t) {
    var row = el('div', 'tabs');
    TAB_KEYS.forEach(function (key) {
      var btn = el('button', 'tab' + (key === active ? ' is-active' : ''), {
        type: 'button'
      });
      var logo = el('span', 'tab-logo');
      logo.style.backgroundImage = 'url("' + TAB_LOGO[key] + '")';
      btn.appendChild(logo);
      btn.appendChild(document.createTextNode(t.tabs[key]));
      // The current place carries a pulsing green dot, like a live activity,
      // instead of a word in the label.
      if (key === 'bank') {
        var live = el('span', 'tab-live', { role: 'img', 'aria-label': 'now' });
        btn.appendChild(live);
      }
      btn.addEventListener('click', function () {
        if (active === key) return;
        active = key;
        // Only the panel is rebuilt: the cover keeps its place and does not
        // replay its entrance on every tab.
        row.querySelectorAll('.tab').forEach(function (other) {
          other.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        fillPanel(PF.localize(COPY));
      });
      row.appendChild(btn);
    });
    return row;
  }

  /* ── Render ───────────────────────────────────────────────────────────── */

  function render() {
    var t = PF.localize(COPY);

    content.textContent = '';
    content.appendChild(buildHero());
    content.appendChild(ui.badge(t.typeLabel));
    content.appendChild(ui.title(t.title));
    content.appendChild(buildTabs(t));

    panel = el('div', 'tab-panel');
    content.appendChild(panel);
    fillPanel(t);
  }

  function init() {
    PF.init('sub');
    render();
    PF.onChange(function (reason) { if (reason === 'lang') render(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
