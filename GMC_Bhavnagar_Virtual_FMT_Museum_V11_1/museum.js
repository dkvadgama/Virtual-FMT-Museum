(() => {
  const $ = id => document.getElementById(id);
  const media = window.FMT_MEDIA;
  const sources = window.FMT_SOURCES;
  const entries = window.FMT_SPECIMENS;
  const dialog = $('exhibit-dialog');
  const search = $('search');
  const clinical = $('clinical-toggle');
  const galleryLinks = [...$('galleries').querySelectorAll('a')];
  const byId = new Map(entries.map(item => [item[0], item]));
  const weaponIds = ['met-mace', 'met-axe', 'museum-object', 'object-exhibit'];
  const galleries = {
    weapons: ['Weapons and injury documentation', 'Catalogue objects and compare findings using a qualified forensic opinion.',
      weaponIds.map(id => byId.get(id))],
    xrays: ['X-rays and age estimation', 'Read the film, follow the reasoning, and separate skeletal maturity from chronological age.',
      entries.filter(item => item[1] === 'radiology')],
    poisons: ['Poisons and toxicology specimens', 'Identify plants, seeds, and equipment. Review the clinical relevance within each exhibit.',
      entries.filter(item => item[1] === 'toxicology')],
    specimens: ['Anatomy, pathology and laboratory specimens', 'Browse skeletal material, tissue specimens, and forensic evidence.',
      entries.filter(item => ['osteology', 'pathology', 'evidence'].includes(item[1]) && !weaponIds.includes(item[0]))],
    injuries: ['Injury photographs', 'Compare visible morphology, documentation points, and the limits of interpretation.',
      entries.filter(item => item[1] === 'injury')]
  };

  const ageCases = {
    'hand-film': [
      'Published skeletal age approximately 13 years',
      'In the source case, the automated Greulich–Pyle result was 13.49 years and the Tanner–Whitehouse 3 result was 13.21 years. The recorded chronological age was 16.27 years.',
      'The methods use the pattern of maturation across multiple hand and wrist bones. Compare epiphyseal development and fusion across the distal radius, ulna and short bones. The difference between the two results and the clinical history of delayed puberty illustrate why method and context matter.',
      ['Annotated radiograph and original results', 'https://commons.wikimedia.org/wiki/File:X-ray_of_a_hand_with_automatic_bone_age_calculation.jpg']
    ],
    'elbow-film': [
      'Infant skeletal appearance · source age 6 months',
      'Scant elbow ossification is compatible with an infant film. The exact age was provided by the source.',
      'The capitellum is only faintly ossified. Much of the immature elbow remains cartilaginous and is poorly seen on plain radiography. The dark overlay is the anterior humeral line, which is an alignment aid.',
    ],
    'pelvis-film': [
      'Early-childhood pelvic appearance · source age 3 years',
      'The immature hip appearance is compatible with early childhood. The three-year age comes from the source record.',
      'Compare the proximal femoral ossification centres and the open triradiate cartilage region. These findings occur across a range of ages, so a single AP image cannot supply a precise chronological estimate.'
    ],
    'shoulder-film': [
      'Paediatric shoulder orientation',
      'The source view supports a broad immature skeletal appearance. A numerical estimate requires a suitable view and a validated reference.',
      'Check the proximal humeral epiphysis and physis first. If assessing coracoid or acromial centres, confirm that the projection shows them adequately. The image is cropped from a whole-body study.'
    ]
  };

  const escape = value => String(value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
  const link = (label, url) => `<a href="${escape(url)}">${escape(label)}</a>`;
  const ageGuide = `<details class="guide"><summary>What to record for an age opinion</summary>
    <p>Record projection, image quality and the visible centres. State the reference method, relevance to the individual, and limits of the opinion.</p>
    <div class="table-scroll" tabindex="0"><table><thead><tr><th scope="col">Region</th><th scope="col">Key observations</th></tr></thead><tbody>
    <tr><th scope="row">Hand and wrist</th><td>Carpal maturation and epiphyseal growth and fusion in the short bones and distal forearm.</td></tr>
    <tr><th scope="row">Elbow</th><td>Appearance of ossification centres and whether projection or cartilage limits their assessment.</td></tr>
    <tr><th scope="row">Pelvis</th><td>Proximal femoral epiphyses and acetabular maturation, including the triradiate cartilage region.</td></tr>
    <tr><th scope="row">Shoulder</th><td>Proximal humeral epiphysis and physis, with acromial and coracoid centres if visible.</td></tr>
    </tbody></table></div><p>${link('Greulich–Pyle population review', sources.AGE[1])} · Brogdon, <i>Forensic Radiology</i>, chapter 5.</p></details>`;
  let category;
  let selected;
  let opener;

  function render() {
    const [title, summary, collection] = galleries[category];
    $('gallery-title').textContent = title;
    $('gallery-summary').textContent = summary;
    $('gallery-guide').innerHTML = category === 'xrays' ? ageGuide : '';
    clinical.closest('label').hidden = !collection.some(item => media[item[3]]?.sensitive);
    const query = search.value.trim().toLowerCase();
    const results = collection.filter(item =>
      item.slice(2, 7).join(' ').toLowerCase().includes(query));
    $('result-count').textContent = results.length ? `${results.length} ${results.length === 1 ? 'exhibit' : 'exhibits'}` : 'No exhibits match your search.';
    $('exhibit-grid').innerHTML = results.map(([id, , title, key, observation], index) => {
      const image = media[key];
      const thumb = !image ? ''
        : image.sensitive && !clinical.checked
          ? '<div class="thumb">Graphic photograph hidden</div>'
          : `<div class="thumb"><img src="${escape(image.path)}" alt="" loading="${index < 4 ? 'eager' : 'lazy'}" decoding="async"></div>`;
      return `<article class="card"><button type="button" data-exhibit="${escape(id)}">${thumb}
        <span class="card-copy"><strong>${escape(title)}</strong><small>${escape(observation)}</small></span>
      </button></article>`;
    }).join('');
    for (const anchor of galleryLinks) {
      if (anchor.hash === '#' + category) anchor.setAttribute('aria-current', 'page');
      else anchor.removeAttribute('aria-current');
    }
  }

  function route() {
    const next = location.hash.slice(1);
    const key = Object.hasOwn(galleries, next) ? next : 'weapons';
    if (category !== key) search.value = '';
    category = key;
    render();
  }

  function showDetails(id) {
    const [, , title, key, observation, interpretation, limit, refs] = byId.get(id);
    const image = media[key];
    const age = ageCases[id];
    const note = window.FMT_RELATED_NOTES[id];
    const references = new Set((refs + (note ? " " + note[4] : "")).split(" "));
    $('detail-title').textContent = title;
    $('detail-body').innerHTML = `
      ${image ? image.sensitive && !clinical.checked
        ? '<p><button type="button" id="show-medical">Show medical photograph</button></p>'
        : `<figure><img src="${escape(image.path)}" alt="${escape(image.alt)}"><figcaption>
          ${escape(image.caption)}<br>${link(image.author, image.page)} · ${image.licenseUrl ? link(image.license, image.licenseUrl) : escape(image.license)} · ${escape(image.changes)}</figcaption></figure>` : ''}
      ${age ? `<section class="age"><h3>${escape(age[0])}</h3><p>${escape(age[1])}</p>
          <p><strong>Justification</strong> ${escape(age[2])}</p>${age[3] ? `<p>${link(...age[3])}</p>` : ''}</section>` : ''}
      <dl><dt>What you see</dt><dd>${escape(observation)}</dd><dt>Forensic relevance</dt><dd>${escape(interpretation)}</dd>
      <dt>What you can conclude</dt><dd>${escape(limit)}</dd></dl>
      ${note ? `<details><summary>Related teaching note · ${escape(note[0])}</summary>
        ${note.slice(1, 4).map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}</details>` : ''}
      <details><summary>References</summary><ul>${[...references].map(key => {
        const [title, url] = sources[key];
        return `<li>${url ? link(title, url) : escape(title)}</li>`;
      }).join('')}</ul></details>`;
  }

  $('exhibit-grid').addEventListener('click', e => {
    opener = e.target.closest('[data-exhibit]');
    if (!opener) return;
    selected = opener.dataset.exhibit;
    showDetails(selected);
    dialog.showModal();
  });
  $('detail-body').addEventListener('click', e => {
    if (!e.target.closest('#show-medical')) return;
    clinical.checked = true;
    render();
    showDetails(selected);
    $('close-dialog').focus();
  });
  dialog.addEventListener('close', () => {
    (opener?.isConnected ? opener : $('exhibit-grid').querySelector(`[data-exhibit="${CSS.escape(selected)}"]`))?.focus();
    $('detail-body').replaceChildren();
  });
  clinical.addEventListener('change', render);
  search.addEventListener('input', render);
  window.addEventListener('hashchange', route);
  route();
})();
