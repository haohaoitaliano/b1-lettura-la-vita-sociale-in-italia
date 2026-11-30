(() => {
  'use strict';

  const answers = {
    1: {
      correct: 'B',
      evidence: 'Le vie e le piazze sono piene di persone che passeggiano, s’incontrano per trascorrere una serata insieme e chiacchierano.',
      note: '夏天晚饭后，人们常去街道和广场散步、见朋友、聊天。'
    },
    2: {
      correct: 'B',
      evidence: 'La piazza rappresenta il luogo centrale di incontro della vita sociale e culturale italiana.',
      note: '广场是意大利社会和文化生活中的核心会面场所。'
    },
    3: {
      correct: 'C',
      evidence: 'Gruppi di persone che parlano dei temi più vari, dalla famiglia al lavoro, alla politica, cibi e bevande, moda, viaggi, sport (in particolare il calcio), musica, spettacoli, e pettegolezzi vari.',
      note: '人们谈论的话题很多，包括家庭、工作、政治、饮食、时尚、旅行和运动等。'
    }
  };

  const vocabulary = [
    ['aperto ed espansivo', '开朗、外向的', 'Mia sorella è molto <strong>aperta ed espansiva</strong> e fa amicizia facilmente.'],
    ['le abitudini del passato', '过去的习惯', 'Con l’arrivo di Internet, molte <strong>abitudini del passato</strong> sono cambiate.'],
    ['essere pieno di', '充满……', 'La sala d’attesa <strong>è piena di</strong> persone.'],
    ['trascorrere una serata insieme', '一起度过一个晚上', 'Sabato abbiamo deciso di <strong>trascorrere una serata insieme</strong>.'],
    ['basta + infinito', '只需要做……；做……就可以了', 'Per prenotare una visita, <strong>basta chiamare</strong> questo numero.'],
    ['i temi più vari', '各种各样的话题', 'Durante le lezioni parliamo <strong>dei temi più vari</strong>.'],
    ['i pettegolezzi', '闲话、八卦', 'Non mi piace ascoltare <strong>i pettegolezzi</strong> sui colleghi.'],
    ['sia… che… / sia… sia…', '既……又……；……和……都', [
      'Mi piace <strong>sia</strong> cucinare <strong>che</strong> mangiare fuori.',
      'Mi piace <strong>sia</strong> cucinare <strong>sia</strong> mangiare fuori.',
      '<strong>Sia</strong> in Italia <strong>che</strong> in Cina ci sono molte tradizioni legate al cibo.',
      '<strong>Sia</strong> in Italia <strong>sia</strong> in Cina ci sono molte tradizioni legate al cibo.'
    ]],
    ['i paesi di villeggiatura', '度假小镇', 'In estate molti turisti soggiornano <strong>nei paesi di villeggiatura</strong>.'],
    ['rappresentare', '代表、意味着、是', 'Per me il lavoro <strong>rappresenta</strong> un’opportunità di crescita.'],
    ['non importa se…', '……也没关系；……并不重要', '<strong>Non importa se</strong> fai qualche errore, l’importante è continuare a parlare.'],
    ['svolgersi', '举行、进行、发生', 'La riunione <strong>si svolgerà</strong> domani alle 15.']
  ];

  let currentPage = 1;
  let checked = false;

  function renderVocabulary() {
    const list = document.getElementById('vocabulary-list');
    list.innerHTML = vocabulary.map((item, index) => {
      const examples = Array.isArray(item[2])
        ? `<ul class="examples">${item[2].map(example => `<li>${example}</li>`).join('')}</ul>`
        : `<p class="example">${item[2]}</p>`;
      return `<article class="vocab-card">
        <div class="vocab-main">
          <div class="vocab-title-row"><span class="vocab-index">${String(index + 1).padStart(2, '0')}</span><div><h3>${item[0]}</h3>${examples}
          <button class="vocab-toggle" type="button" aria-expanded="false" aria-controls="meaning-${index}">Mostra il significato</button></div></div>
        </div>
        <div class="meaning" id="meaning-${index}" hidden><strong>中文释义</strong>${item[1]}</div>
      </article>`;
    }).join('');
  }

  function showPage(pageNumber) {
    document.querySelectorAll('.page').forEach(page => {
      const visible = Number(page.dataset.page) === pageNumber;
      page.hidden = !visible;
      page.classList.toggle('is-visible', visible);
    });
    document.querySelectorAll('.progress li').forEach(item => {
      const step = Number(item.dataset.step);
      item.classList.toggle('is-active', step === pageNumber);
      item.classList.toggle('is-complete', step < pageNumber);
    });
    document.getElementById('progress-fill').style.width = `${(pageNumber - 1) * 50}%`;
    document.getElementById('progress-text').textContent = `Parte ${pageNumber} di 3`;
    currentPage = pageNumber;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => document.querySelector(`#parte-${pageNumber} h2`).focus?.({ preventScroll: true }), 350);
  }

  function selectedAnswers() {
    return [1, 2, 3].map(number => document.querySelector(`input[name="q${number}"]:checked`)?.value || null);
  }

  function checkQuiz() {
    const selections = selectedAnswers();
    const alert = document.getElementById('quiz-alert');
    if (selections.some(answer => !answer)) {
      alert.hidden = false;
      return;
    }
    alert.hidden = true;
    let score = 0;
    selections.forEach((selection, index) => {
      const number = index + 1;
      const data = answers[number];
      const card = document.querySelector(`[data-question="${number}"]`);
      card.querySelectorAll('label').forEach(label => {
        const input = label.querySelector('input');
        label.classList.remove('is-correct', 'is-wrong');
        if (input.value === data.correct) label.classList.add('is-correct');
        if (input.checked && input.value !== data.correct) label.classList.add('is-wrong');
      });
      if (selection === data.correct) score += 1;
      const explanation = card.querySelector('.explanation');
      explanation.innerHTML = `<strong>Risposta corretta: ${data.correct}</strong><p class="evidence">“${data.evidence}”</p><p>${data.note}</p>`;
      explanation.hidden = false;
    });
    const result = document.getElementById('quiz-result');
    result.innerHTML = `<strong>Risultato: ${score}/3</strong><p>${score === 3 ? 'Ottimo lavoro! Tutto corretto! 🎉' : 'Rileggi le spiegazioni e osserva le risposte corrette.'}</p>`;
    result.hidden = false;
    document.getElementById('restart-button').hidden = false;
    document.getElementById('to-part-3').hidden = false;
    document.getElementById('check-button').textContent = 'Controlla di nuovo';
    checked = true;
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function restartQuiz() {
    document.getElementById('quiz-form').reset();
    document.querySelectorAll('.question-card label').forEach(label => label.classList.remove('is-correct', 'is-wrong'));
    document.querySelectorAll('.explanation').forEach(explanation => { explanation.hidden = true; explanation.innerHTML = ''; });
    document.getElementById('quiz-alert').hidden = true;
    document.getElementById('quiz-result').hidden = true;
    document.getElementById('quiz-result').innerHTML = '';
    document.getElementById('restart-button').hidden = true;
    document.getElementById('to-part-3').hidden = true;
    document.getElementById('check-button').textContent = 'Controlla';
    checked = false;
    document.querySelector('[data-question="1"]').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function toggleMeaning(button) {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    const meaning = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-expanded', String(!expanded));
    button.textContent = expanded ? 'Mostra il significato' : 'Nascondi il significato';
    meaning.hidden = expanded;
    syncShowAllButton();
  }

  function syncShowAllButton() {
    const toggles = [...document.querySelectorAll('.vocab-toggle')];
    const allExpanded = toggles.every(button => button.getAttribute('aria-expanded') === 'true');
    const allButton = document.getElementById('show-all-meanings');
    allButton.setAttribute('aria-expanded', String(allExpanded));
    allButton.textContent = allExpanded ? 'Nascondi tutti i significati' : 'Mostra tutti i significati';
  }

  function toggleAllMeanings() {
    const button = document.getElementById('show-all-meanings');
    const expand = button.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.vocab-toggle').forEach(toggle => {
      toggle.setAttribute('aria-expanded', String(expand));
      toggle.textContent = expand ? 'Nascondi il significato' : 'Mostra il significato';
      document.getElementById(toggle.getAttribute('aria-controls')).hidden = !expand;
    });
    syncShowAllButton();
  }

  async function initializeAudio() {
    const audio = document.getElementById('lesson-audio');
    const panel = document.getElementById('audio-panel');
    const source = audio.querySelector('source');
    try {
      const response = await fetch(source.src, { method: 'HEAD', cache: 'no-store' });
      if (!response.ok) return;
      panel.hidden = false;
      audio.load();
    } catch (_) {
      panel.hidden = true;
    }
  }

  renderVocabulary();
  initializeAudio();

  document.addEventListener('click', event => {
    const navigation = event.target.closest('[data-go]');
    if (navigation) showPage(Number(navigation.dataset.go));
    const vocabToggle = event.target.closest('.vocab-toggle');
    if (vocabToggle) toggleMeaning(vocabToggle);
  });
  document.getElementById('check-button').addEventListener('click', checkQuiz);
  document.getElementById('restart-button').addEventListener('click', restartQuiz);
  document.getElementById('show-all-meanings').addEventListener('click', toggleAllMeanings);
  document.getElementById('quiz-form').addEventListener('submit', event => event.preventDefault());
  document.getElementById('quiz-form').addEventListener('keydown', event => {
    if (event.key === 'Enter') event.preventDefault();
  });
  document.getElementById('quiz-form').addEventListener('change', () => {
    document.getElementById('quiz-alert').hidden = true;
    if (checked) checkQuiz();
  });
})();
