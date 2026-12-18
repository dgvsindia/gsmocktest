/* Home page: exam index, latest tests and the live palette demo. */
(function () {
  'use strict';
  var G = window.GS, cat = null;

  /* ---------- demo: a one-question taste of the test screen ---------- */
  var DEMO_OPTS = {
    en: ['Article 14', 'Article 15', 'Article 17', 'Article 21'],
    hi: ['अनुच्छेद 14', 'अनुच्छेद 15', 'अनुच्छेद 17', 'अनुच्छेद 21']
  };
  var N = 15, STATUS = {}, cur = 1, picked = null;
  STATUS[1] = 'notans';

  function demoPaint() {
    var q = document.getElementById('demoQ'), ol = document.getElementById('demoOpts'), pal = document.getElementById('demoPal');
    if (!q) return;
    q.textContent = G.t('demo_q');
    ol.innerHTML = DEMO_OPTS[G.lang].map(function (o, i) {
      return '<li><label class="opt' + (picked === i ? ' on' : '') + '"><input type="radio" name="demo" value="' + i + '"' + (picked === i ? ' checked' : '') + '><span>' + G.esc(o) + '</span></label></li>';
    }).join('');
    var h = '';
    for (var n = 1; n <= N; n++) {
      var s = STATUS[n] || '';
      h += '<button type="button" class="pq' + (s ? ' s-' + s : '') + (n === cur ? ' current' : '') + '" data-n="' + n + '" aria-label="' + n + '">' + n + '</button>';
    }
    pal.innerHTML = h;
    document.getElementById('demoNo').textContent = G.t('q_no', { n: cur });
  }
  function demoGo(save, mark) {
    if (picked != null) STATUS[cur] = mark ? 'ansmark' : 'ans'; else STATUS[cur] = mark ? 'mark' : 'notans';
    cur = cur % N + 1; picked = null;
    if (!STATUS[cur]) STATUS[cur] = 'notans';
    demoPaint();
  }
  function demoInit() {
    var d = document.getElementById('demo'); if (!d) return;
    d.addEventListener('change', function (e) { if (e.target.name === 'demo') { picked = +e.target.value; demoPaint(); } });
    d.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-n')) {
        if (picked != null && !(STATUS[cur] === 'ans' || STATUS[cur] === 'ansmark')) STATUS[cur] = 'ans';
        cur = +b.getAttribute('data-n'); picked = null; if (!STATUS[cur]) STATUS[cur] = 'notans'; demoPaint();
      } else if (b.id === 'demoSave') demoGo(true, false);
      else if (b.id === 'demoMark') demoGo(true, true);
      else if (b.id === 'demoClear') { picked = null; STATUS[cur] = 'notans'; demoPaint(); }
    });
    demoPaint();
  }

  /* ---------- catalog ---------- */
  function countFor(tests, id) { return tests.filter(function (t) { return t.cat === id; }).length; }

  function renderIndex(c) {
    var ul = document.getElementById('examIndex'); if (!ul) return;
    ul.innerHTML = c.categories.map(function (k) {
      var n = countFor(c.tests, k.id);
      var label = n === 0 ? G.t('tests_soon') : n === 1 ? G.t('tests_count1') : G.t('tests_count', { n: n });
      return '<li><a class="ix-row" href="tests.html?cat=' + encodeURIComponent(k.id) + '"><span class="ix-tag" aria-hidden="true">' + G.esc(k.icon) + '</span>' +
        '<span><span class="ix-name">' + G.esc(G.pick(k.name)) + '</span><span class="ix-sub">' + G.esc(k.exams) + '</span></span>' +
        '<span class="ix-count' + (n ? '' : ' soon') + '">' + label + '</span></a></li>';
    }).join('');
  }
  function renderLatest(c) {
    var box = document.getElementById('latest'); if (!box) return;
    var list = c.tests.slice(0, 6);
    box.innerHTML = '<div class="trow head" role="row"><span>' + G.t('th_test') + '</span><span>' + G.t('th_q') + '</span><span>' + G.t('th_min') + '</span><span>' + G.t('th_marks') + '</span><span></span></div>' +
      list.map(function (t) {
        var run = G.session.get(t.id);
        return '<div class="trow"><div><div class="t-title">' + G.esc(G.pick(t.title)) + '</div>' +
          '<div class="t-meta">' + (t.free ? '<span class="badge free">' + G.t('free') + '</span>' : '') + '<span>' + G.esc(t.exam) + '</span><span class="badge">' + G.typeLabel(t.type) + '</span></div>' +
          '<div class="t-sub">' + t.questions + ' ' + G.t('q_short') + ', ' + t.minutes + ' ' + G.t('min_short') + ', ' + G.num(t.marks) + ' ' + G.t('marks_short') + '</div></div>' +
          '<span class="t-num">' + t.questions + '</span><span class="t-num">' + t.minutes + '</span><span class="t-num">' + G.num(t.marks) + '</span>' +
          '<div class="t-act"><a class="btn small" href="exam.html?t=' + encodeURIComponent(t.id) + '">' + G.t(run && !run.done ? 'resume' : 'start') + '</a></div></div>';
      }).join('');
    var cta = document.getElementById('heroStart');
    if (cta && list.length) cta.href = 'exam.html?t=' + encodeURIComponent(list[0].id);
  }
  function render() { if (cat) { renderIndex(cat); renderLatest(cat); } demoPaint(); }

  G.chrome('home');
  demoInit();
  G.loadCatalog().then(function (c) { cat = c; render(); }).catch(function () {
    var n = document.getElementById('loadErr'); if (n) { n.hidden = false; n.textContent = G.t('load_err'); }
  });
  document.addEventListener('gs:lang', render);
})();
