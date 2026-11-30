/* Shared script for every page. Each feature checks for its own elements first,
 * so one file can serve all five pages. Loaded with `defer`, so the DOM is ready. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Essay: reading progress bar ---------- */
  var bar = document.querySelector('.progress');
  var article = document.querySelector('.prose');
  if (bar && article) {
    var ticking = false;
    var update = function () {
      var rect = article.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var done = total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 1;
      bar.style.transform = 'scaleX(' + done + ')';
      ticking = false;
    };
    // requestAnimationFrame throttling: at most one update per frame while scrolling
    var onScroll = function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ---------- Shared: render one annotation ---------- */
  var PLACEMENT_LABEL = { positive: 'Positive', negative: 'Negative', neutral: 'Neutral' };

  function annotationHTML(s) {
    return (
      '<p class="citation">' + s.citation + '</p>' +
      '<dl>' +
      '<dt>Summary</dt><dd>' + s.summary + '</dd>' +
      '<dt>Conversation Placement</dt><dd>' + s.placementText + '</dd>' +
      '<dt>Credibility Note</dt><dd>' + s.credibility + '</dd>' +
      '</dl>'
    );
  }

  function badges(s) {
    var html = '<span class="badge ' + s.placement + '">' + PLACEMENT_LABEL[s.placement] + '</span>';
    if (s.newSinceMap) html += ' <span class="badge new">New since source map</span>';
    return html;
  }

  /* ---------- Sources page: cards + filter + search ---------- */
  var list = document.getElementById('source-list');
  if (list && typeof SOURCES !== 'undefined') {
    var count = document.getElementById('result-count');
    var search = document.getElementById('source-search');
    var filterGroup = document.getElementById('placement-filter');
    var state = { placement: 'all', query: '' };

    list.innerHTML = SOURCES.map(function (s) {
      return (
        '<li class="source-card" id="' + s.id + '" data-placement="' + s.placement + '">' +
        '<article aria-labelledby="h-' + s.id + '">' +
        '<h2 id="h-' + s.id + '">' + s.name + ' ' + badges(s) + '</h2>' +
        annotationHTML(s) +
        '</article></li>'
      );
    }).join('');

    // Search against the visible text of each card (textContent strips the tags)
    var cards = Array.prototype.slice.call(list.querySelectorAll('.source-card'));
    var haystack = cards.map(function (c) { return c.textContent.toLowerCase(); });

    var apply = function () {
      var q = state.query.trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card, i) {
        var okPlacement = state.placement === 'all' || card.dataset.placement === state.placement;
        var okQuery = !q || haystack[i].indexOf(q) !== -1;
        var visible = okPlacement && okQuery;
        card.hidden = !visible;
        if (visible) shown++;
      });
      count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' sources';
    };

    // Event delegation: one listener on the group handles every filter button
    filterGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-placement]');
      if (!btn) return;
      state.placement = btn.dataset.placement;
      filterGroup.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      apply();
    });

    search.addEventListener('input', function () {
      state.query = search.value;
      apply();
    });

    apply();

    // Cards are built after load, so jump to a #hash target ourselves
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  /* ---------- Source map: open annotations in a <dialog> ---------- */
  var dialog = document.getElementById('annotation');
  if (dialog && typeof SOURCES !== 'undefined' && typeof dialog.showModal === 'function') {
    var title = document.getElementById('annotation-title');
    var content = document.getElementById('annotation-content');
    var byId = {};
    SOURCES.forEach(function (s) { byId[s.id] = s; });
    var opener = null;

    document.addEventListener('click', function (e) {
      var link = e.target.closest('[data-source]');
      if (!link) return;
      var s = byId[link.dataset.source];
      if (!s) return; // fall back to following the link
      e.preventDefault();
      opener = link;
      title.innerHTML = s.name + ' ' + badges(s);
      var mapCat = link.dataset.mapCategory;
      var meta = '';
      if (mapCat && mapCat.toLowerCase() !== s.placement) {
        meta = '<p class="map-meta">On the source map: ' + mapCat +
          '. In the revised bibliography: ' + PLACEMENT_LABEL[s.placement] + '.</p>';
      }
      content.innerHTML = annotationHTML(s) + meta +
        '<p class="map-meta"><a href="sources.html#' + s.id + '">View on the Sources page</a></p>';
      dialog.showModal();
    });

    dialog.addEventListener('click', function (e) {
      // Close on the ✕ button or a click on the backdrop (the dialog element itself)
      if (e.target.closest('[data-close]') || e.target === dialog) dialog.close();
    });

    // Return focus to whatever opened the dialog (focus management)
    dialog.addEventListener('close', function () {
      if (opener) opener.focus();
    });
  }
})();
