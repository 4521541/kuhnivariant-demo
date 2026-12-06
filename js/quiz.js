(function () {
  // ===== Квиз =====
  var form = document.getElementById('quizForm');
  var steps = form.querySelectorAll('.quiz__step');
  var total = 5; // вопросов; шаг 6 — контакты
  var current = 1;
  var bar = document.getElementById('quizBar');
  var counter = document.getElementById('quizCounter');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var submitBtn = document.getElementById('submitBtn');
  var errorBox = document.getElementById('formError');

  function stepEl(n) { return form.querySelector('[data-step="' + n + '"]'); }
  function answered(n) { return n > total || !!stepEl(n).querySelector('input[type=radio]:checked'); }

  function render() {
    steps.forEach(function (s) { s.classList.toggle('is-active', +s.dataset.step === current); });
    var last = current > total;
    bar.style.width = (last ? 100 : (current / (total + 1)) * 100) + '%';
    counter.textContent = last ? 'Последний шаг' : 'Шаг ' + current + ' из ' + total;
    prevBtn.hidden = current === 1;
    nextBtn.hidden = last;
    submitBtn.hidden = !last;
    nextBtn.disabled = !answered(current);
  }

  form.addEventListener('change', function (e) {
    if (e.target.type === 'radio') {
      nextBtn.disabled = false;
      // автопереход на следующий шаг
      setTimeout(function () { if (current <= total) { current++; render(); } }, 250);
    }
  });
  nextBtn.addEventListener('click', function () { if (answered(current)) { current++; render(); } });
  prevBtn.addEventListener('click', function () { current--; render(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var phoneDigits = form.elements.phone.value.replace(/\D/g, '');
    if (!name) { errorBox.textContent = 'Укажите имя.'; return; }
    if (phoneDigits.length < 11) { errorBox.textContent = 'Укажите телефон полностью.'; return; }
    if (!form.elements.consent.checked) { errorBox.textContent = 'Нужно согласие на обработку персональных данных.'; return; }
    errorBox.textContent = '';

    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    // TODO (уточнить): отправка заявки — почта / Telegram-бот / CRM.
    // Сейчас демо: данные никуда не уходят.
    // if (window.ym) ym(НОМЕР_СЧЁТЧИКА, 'reachGoal', 'quiz_submit');

    steps.forEach(function (s) { s.classList.remove('is-active'); });
    document.getElementById('quizNav').hidden = true;
    counter.textContent = 'Готово';
    bar.style.width = '100%';
    document.getElementById('quizDone').classList.add('is-active');
  });

  // маска телефона
  form.elements.phone.addEventListener('input', function () {
    var d = this.value.replace(/\D/g, '');
    if (d[0] === '8') d = '7' + d.slice(1);
    if (d && d[0] !== '7') d = '7' + d;
    d = d.slice(0, 11);
    var out = d ? '+7' : '';
    if (d.length > 1) out += ' (' + d.slice(1, 4);
    if (d.length >= 4) out += ')';
    if (d.length > 4) out += ' ' + d.slice(4, 7);
    if (d.length > 7) out += '-' + d.slice(7, 9);
    if (d.length > 9) out += '-' + d.slice(9, 11);
    this.value = out;
  });

  render();

  // ===== Фильтр галереи =====
  var tabs = document.querySelectorAll('.tab');
  var items = document.querySelectorAll('.gallery__item');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
      var f = tab.dataset.filter;
      items.forEach(function (it) { it.hidden = f !== 'all' && it.dataset.cat !== f; });
    });
  });
})();
