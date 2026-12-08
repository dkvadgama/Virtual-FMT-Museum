(() => {
  const { FMT_GALLERIES: galleries, FMT_SPECIMENS: specimens, FMT_MEDIA: media,
    FMT_SOURCES: sources, FMT_VISUAL_STATIONS: stationBank, FMT_V10_CASES: cases,
    FMT_VIVA_V10: viva } = window;
  const $ = id => document.getElementById(id);
  const exhibitById = new Map(specimens.map(specimen => [specimen[0], specimen]));
  const galleryById = new Map(galleries);
  const escape = value => String(value).replace(/[&<>"']/g, char =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  let showSensitive = false;

  function credit(asset) {
    return `<span class="v10-credit"><a href="${escape(asset.page)}">${escape(asset.name)}</a> · ${escape(asset.author)} · ${asset.licenseUrl ? `<a href="${escape(asset.licenseUrl)}">${escape(asset.license)}</a>` : escape(asset.license)} · ${escape(asset.changes)}</span>`;
  }

  function photo(key, { neutral = false, thumbnail = false } = {}) {
    const asset = media[key];
    if (!asset) return '';
    if (asset.sensitive && !showSensitive) {
      return '<div class="v10-cover">Medical image hidden. Use the display control to view it.</div>';
    }
    const img = `<img src="${escape(asset.path)}" alt="${escape(neutral ? asset.neutralAlt : asset.alt)}" loading="lazy" decoding="async">`;
    if (thumbnail) return img;
    return `<figure class="v10-figure">${img}${neutral ? '' : `<figcaption>${escape(asset.caption)} ${credit(asset)}</figcaption>`}</figure>`;
  }

  function references(keys) {
    return `<ul class="v10-references">${keys.split(' ').map(key => {
      const [label, link] = sources[key];
      return `<li>${link ? `<a href="${escape(link)}">${escape(label)}</a>` : escape(label)}</li>`;
    }).join('')}</ul>`;
  }

  function renderGallery() {
    const filter = $('v10-gallery-filter').value;
    const query = $('v10-search').value.trim().toLowerCase();
    const items = specimens.filter(entry => (filter === 'all' || entry[1] === filter)
      && entry.slice(1, 7).join(' ').toLowerCase().includes(query));
    $('v10-count').textContent = `${items.length} ${items.length === 1 ? 'exhibit' : 'exhibits'}`;
    $('v10-grid').innerHTML = items.map(([id, category, title, key, observation]) => `
      <article class="v10-card">
        ${photo(key, { thumbnail: true })}
        <div><span class="atlas-kicker">${escape(galleryById.get(category))}</span>
          <h3><button type="button" data-exhibit="${escape(id)}">${escape(title)}</button></h3>
          <p>${escape(observation)}</p>
        </div>
      </article>`).join('');
  }

  const exhibitDialog = $('v10-exhibit');
  let activeExhibit;
  let exhibitTrigger;
  function renderExhibit(id) {
    const [, , title, key, observation, interpretation, limit, refs] = exhibitById.get(id);
    const reveal = media[key]?.sensitive && !showSensitive;
    $('v10-exhibit-title').textContent = title;
    $('v10-exhibit-body').innerHTML = `${photo(key)}
      ${reveal ? '<button class="btn btn-ghost v10-reveal" type="button" data-reveal>Show medical images</button>' : ''}
      <dl class="v10-observations"><dt>Observe</dt><dd>${escape(observation)}</dd>
      <dt>Interpret</dt><dd>${escape(interpretation)}</dd>
      <dt>Report the limitation</dt><dd>${escape(limit)}</dd></dl>
      <h3>Reading</h3>${references(refs)}`;
  }
  function openExhibit(id) {
    activeExhibit = id;
    renderExhibit(id);
    if (!exhibitDialog.open) {
      exhibitTrigger = document.activeElement;
      exhibitDialog.showModal();
    }
    $('v10-exhibit-close').focus();
  }

  function updateImages(show) {
    showSensitive = show;
    $('v10-sensitive').checked = show;
    renderGallery();
    if (exhibitDialog.open) renderExhibit(activeExhibit);
    renderStation();
    document.dispatchEvent(new Event('fmt:images-changed'));
  }

  const galleryOptions = galleries.map(([key, name]) =>
    `<option value="${escape(key)}">${escape(name)}</option>`).join('');
  $('v10-gallery-filter').insertAdjacentHTML('beforeend', galleryOptions);
  const stations = stationBank.filter(station => media[exhibitById.get(station[1])[3]]);
  const stationCategories = new Set(stations.map(station => exhibitById.get(station[1])[1]));
  $('v10-station-filter').insertAdjacentHTML('beforeend', galleries.filter(([id]) =>
    stationCategories.has(id)).map(([key, name]) =>
    `<option value="${escape(key)}">${escape(name)}</option>`).join(''));
  $('v10-gallery-filter').addEventListener('change', renderGallery);
  $('v10-search').addEventListener('input', renderGallery);
  document.querySelectorAll('[data-gallery-link]').forEach(link => link.addEventListener('click', () => {
    $('v10-gallery-filter').value = link.dataset.galleryLink;
    $('v10-search').value = '';
    renderGallery();
  }));
  $('v10-sensitive').addEventListener('change', event => updateImages(event.target.checked));
  $('v10-grid').addEventListener('click', event => {
    const trigger = event.target.closest('[data-exhibit]');
    if (trigger) openExhibit(trigger.dataset.exhibit);
  });
  $('v10-exhibit-body').addEventListener('click', event => {
    if (event.target.closest('[data-reveal]')) {
      updateImages(true);
      $('v10-exhibit-close').focus();
    }
  });
  exhibitDialog.addEventListener('close', () => {
    $('v10-exhibit-body').replaceChildren();
    const fallback = $('v10-grid').querySelector(`[data-exhibit="${CSS.escape(activeExhibit)}"]`);
    (exhibitTrigger?.isConnected ? exhibitTrigger : fallback)?.focus();
  });
  exhibitDialog.addEventListener('click', event => {
    if (event.target === exhibitDialog) exhibitDialog.close();
  });

  function stationAnswerIndex(id, distractors) {
    return (Number(id.slice(1)) * 3) % (distractors.length + 1);
  }

  function caseAnswerIndex(index, distractors) {
    return (index * 3 + 2) % (distractors.length + 1);
  }

  function choices(answer, distractors, correctIndex, group) {
    const ordered = [...distractors];
    ordered.splice(correctIndex, 0, answer);
    return ordered.map((option, index) => `<label class="v10-choice">
      <input type="radio" name="${group}" value="${index}" required> <span>${escape(option)}</span>
    </label>`).join('');
  }

  let activeStations = stations;
  let position = 0;
  const responses = new Map();
  function renderStation() {
    const [id, exhibit, prompt, answer, distractors, explanation] = activeStations[position];
    const mediaKey = exhibitById.get(exhibit)[3];
    const result = responses.get(id);
    const locked = result !== undefined;
    const hidden = media[mediaKey].sensitive && !showSensitive;
    $('v10-station-count').textContent = `Station ${position + 1} of ${activeStations.length}`;
    $('v10-station-img').innerHTML = photo(mediaKey, { neutral: !locked }) +
      (hidden ? '<button type="button" class="btn btn-ghost v10-reveal" data-reveal>Show medical images</button>' : '');
    $('v10-station-question').textContent = prompt;
    $('v10-station-options').innerHTML = choices(answer, distractors, stationAnswerIndex(id, distractors), 'station-answer');
    $('v10-station-options').disabled = locked || hidden;
    if (locked) $('v10-station-options').querySelectorAll('input')[result].checked = true;
    $('v10-station-check').disabled = locked || hidden;
    $('v10-station-prev').disabled = position === 0;
    $('v10-station-next').disabled = position === activeStations.length - 1;
    $('v10-station-feedback').textContent = locked
      ? `${result === stationAnswerIndex(id, distractors) ? 'Correct.' : 'Review this answer.'} ${explanation}` : '';
    $('v10-station-exhibit').hidden = !locked;
    $('v10-station-exhibit').dataset.exhibit = exhibit;
    const answered = activeStations.filter(item => responses.has(item[0]));
    const correct = answered.filter(item => responses.get(item[0]) === stationAnswerIndex(item[0], item[4]));
    $('v10-station-score').textContent = `${answered.length} of ${activeStations.length} answered · ${correct.length} correct`;
  }

  $('v10-station-filter').addEventListener('change', event => {
    const category = event.target.value;
    activeStations = stations.filter(station => category === 'all' || exhibitById.get(station[1])[1] === category);
    position = 0;
    renderStation();
  });
  $('v10-station-form').addEventListener('submit', event => {
    event.preventDefault();
    const choice = new FormData(event.currentTarget).get('station-answer');
    if (choice === null) return;
    responses.set(activeStations[position][0], Number(choice));
    renderStation();
    $('v10-station-feedback').focus();
  });
  $('v10-station-img').addEventListener('click', event => {
    if (event.target.closest('[data-reveal]')) {
      updateImages(true);
      $('v10-station-question').focus();
    }
  });
  $('v10-station-prev').addEventListener('click', () => { position--; renderStation(); });
  $('v10-station-next').addEventListener('click', () => { position++; renderStation(); });
  $('v10-station-exhibit').addEventListener('click', event => openExhibit(event.currentTarget.dataset.exhibit));
  $('v10-station-reset').addEventListener('click', () => { responses.clear(); position = 0; renderStation(); });

  const quiz = $('v10-quiz');
  const caseQuestions = $('v10-case-questions');
  function renderQuiz() {
    caseQuestions.innerHTML = cases.map(([id, prompt, answer, distractors], index) => `
      <fieldset class="v10-case"><legend>${index + 1}. ${escape(prompt)}</legend>
      ${choices(answer, distractors, caseAnswerIndex(index, distractors), id)}<div class="v10-case-feedback"></div></fieldset>`).join('');
    $('v10-quiz-result').textContent = '';
    $('v10-quiz-submit').disabled = false;
  }
  quiz.addEventListener('submit', event => {
    event.preventDefault();
    const answers = new FormData(quiz);
    let score = 0;
    cases.forEach(([id, , , distractors, explanation, refs], index) => {
      const correct = answers.has(id) && Number(answers.get(id)) === caseAnswerIndex(index, distractors);
      if (correct) score++;
      const fieldset = caseQuestions.children[index];
      fieldset.disabled = true;
      fieldset.querySelector('.v10-case-feedback').innerHTML = `
        <p><strong>${correct ? 'Correct.' : 'Review this answer.'}</strong> ${escape(explanation)}</p>
        ${references(refs)}`;
    });
    $('v10-quiz-result').textContent = `Score ${score} of ${cases.length}`;
    $('v10-quiz-submit').disabled = true;
    $('v10-quiz-result').focus();
  });
  $('v10-quiz-reset').addEventListener('click', renderQuiz);
  $('v10-viva').innerHTML = viva.map(([prompt, notes]) =>
    `<details><summary>${escape(prompt)}</summary><p>${escape(notes)}</p></details>`).join('');
  $('v10-media-credits').innerHTML = Object.values(media).map(asset => `<li>${credit(asset)}</li>`).join('');

  // The existing atlases use the same registry and content preference.
  window.FMT_PHOTO = { photo };
  renderGallery();
  renderStation();
  renderQuiz();
})();
