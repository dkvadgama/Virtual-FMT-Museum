# GMC Bhavnagar – Virtual Museum of Forensic Medicine and Toxicology

An open-access, English-language starter website for MBBS learners. It is a static site and can be hosted on GitHub Pages without a backend.

## Files
- `index.html` – page structure and content sections
- `styles.css` – responsive visual design
- `app.js` – 38 exhibit records, search/filter, exhibit dialogs, 100 interactive spotter stations, topic-level curriculum map, guided autopsy workflow, case studies and quiz logic
- `spotters-data.js` – 100 interactive MBBS-level spotter questions with explanations
- `three-explorer.js` – interactive Three.js GLB viewer for a skull, pelvis and femur, with drag rotation, zoom and auto-rotate

## Run locally
A modern browser and internet connection are required for the Three.js module and Google Fonts. Because the 3D viewer uses JavaScript modules, serve the folder over HTTP rather than opening the HTML file directly. From this folder, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in a modern browser. No build step or backend is required.

## Deploy to GitHub Pages
1. Create a GitHub repository (for example `gmcb-virtual-fmt-museum`).
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. In **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Wait for GitHub Pages to publish the site. A project URL will be shown in repository settings.

## Academic and institutional release checklist
- Obtain written approval from the competent institutional authority before representing this as an official college resource.
- Have the Department of Forensic Medicine and Toxicology review every exhibit, quiz, legal summary and clinical statement.
- Verify current statutory texts, amendments, rules and local protocols before publication; links to India Code and NMC are provided as starting points.
- Add only photographs, specimens, videos and 3D models for which the institution has documented consent/authority, privacy clearance and reuse rights.
- Do not upload identifiable patient/deceased-person material, police records, MLC records or autopsy reports without appropriate lawful authority and safeguards.
- Keep a content-review date, reviewer and source record for each exhibit.

## Current scope and limitations
This release contains 38 curated exhibits (including 12 toxicology topics), three guided learning activities, 100 spotter stations, three fictional case studies and a five-question formative quiz. It also includes an interactive Three.js viewer loading three CC0 1.0 GLB models (skull, pelvis and femur) from 3DAssets.dev. The source pages identify the assets as AI-assisted models; they are useful for visual familiarisation but require faculty comparison with standard anatomical references and physical specimens. The asset pages describe the models as CC0 1.0 Universal; check the individual source pages before any future asset replacement. They must not be used for measurements, clinical decisions or forensic identification. A simplified procedural fallback is displayed if a model cannot load. The 3D module imports Three.js from jsDelivr and GLB files from the asset CDN, so an internet connection is required.

3D asset sources and licence records:
- Skull With Jaw: https://3dassets.dev/assets/human-anatomy-and-education-kit-skull-with-jaw-f8a2f789 (CC0 1.0 Universal)
- Pelvis: https://3dassets.dev/assets/human-anatomy-and-education-kit-pelvis-9560fc48 (CC0 1.0 Universal)
- Femur: https://3dassets.dev/assets/human-anatomy-and-education-kit-femur-e326b7f6 (CC0 1.0 Universal) The NMC curriculum reference is the 12 September 2024 revised CBME curriculum; verify later clarifications or updates before academic sign-off.

## Quality checks performed for this build
- JavaScript syntax checked with Node.js.
- HTML parsed and duplicate HTML IDs checked.
- All local stylesheet/script references and JavaScript DOM selectors checked against the page.
- Exhibit codes and titles checked for duplicates.
- ZIP archive integrity checked.
- Browser-level testing with external CDN assets still requires deployment or a local browser with internet access.

## Academic basis
National Medical Commission. Competency Based Medical Education Curriculum 2024, Volume I, Forensic Medicine & Toxicology. Official PDF: https://www.nmc.org.in/wp-content/uploads/2026/02/12bCompetencyBasedMedicalEducationCBMECurriculum12092024.pdf

This website is an educational aid and does not replace the prescribed curriculum, practical training, faculty supervision, institutional protocols, current law or clinical judgement.


## Version 3.0 additions
- 100 distinct interactive spotter questions grouped into ten subject domains, each with four answer choices and explanatory feedback.
- A 14-area topic-level curriculum navigation map. It deliberately does not assert exact competency-code mapping; faculty must cross-check the official NMC document and local teaching plan before formal use.
- An eight-stage high-level autopsy learning pathway, explicitly not an operational SOP.
- Updated responsive styles and navigation.

## Version 3.0 validation status
The 100-item dataset is checked for count, required fields and duplicate question text. JavaScript syntax, HTML parsing, duplicate IDs, local script/style references and ZIP integrity are checked. External CDN/GLB loading and browser interaction require a real browser/network test after deployment. All academic content remains subject to faculty review before institutional publication.


## Version 4.0 additions
- Expanded toxicology learning atlas with 25 profiles across plants, pesticides, chemicals, drugs and venom. Each profile includes mechanism, clinical features, diagnostic approach, high-level management principles and medico-legal relevance. No dose regimens are provided.
- Original schematic injury atlas with 12 categories, searchable/filterable cards, accessible SVG illustrations and structured description/interpretation prompts. Illustrations are conceptual and explicitly not clinical photographs.
- Responsive layouts, keyboard Escape handling for dialogs, search and filter controls.

## Version 4.0 validation
- JavaScript syntax checked with Node.js.
- HTML parsed; script/style references and required atlas containers checked.
- Toxicology records checked for count, completeness and duplicate names. Injury records checked for count and completeness.
- ZIP integrity checked. Live browser interaction and faculty content review remain required before public institutional use.

## Version 5.0 additions
- Guided virtual autopsy laboratory with five staged learning units: legal documentation, external examination, internal review, specimen planning and synthesis. The module is conceptual and intentionally not a procedural dissection manual or institutional SOP.
- Forensic anthropology case-workbench covering skeletal inventory, age estimation, sex estimation, stature, taphonomy and identification. It provides reasoning prompts and limitations rather than unsupported numerical estimates or automated identification.
- MBBS formative examination centre using the 100-item existing spotter bank in a self-assessment interface, with instant explanations and a 50-prompt viva/short-discussion bank.
- Responsive layouts and progress indicators for the new learning modules.

## Version 5.0 validation
- Node.js syntax checks passed for all JavaScript files.
- HTML parsed; duplicate IDs and missing local script/style references checked.
- Spotter bank count checked at 100; viva prompt bank checked at 50.
- Browser interaction, mobile-device testing and external CDN/3D asset loading still require a real-browser test. Academic content must undergo departmental review before institutional release.

## Important academic and governance limitation
The assessment centre is formative and not psychometrically validated. It does not issue certificates or record student performance on a server. The anthropology module does not calculate a biological profile or identify a person. The virtual autopsy module does not replace supervised practical training, legal authorisation or the institution's current SOPs. The institution should appoint content reviewers, record review dates and approve the site before presenting it as an official GMC Bhavnagar resource.


## Version 6.0 additions

- Expanded the spotter bank from 100 to 250 MCQ stations (150 additional question variants across core FMT domains).
- Added browser-local learning progress: attempted stations, correct responses, accuracy, JSON export/import and reset.
- Added a local formative-paper configuration panel: 20/30/50/100/250 items, domain selection, learning/exam mode and question randomisation.
- Assessment attempts are stored only in the current browser; no names or student identifiers are collected.

### Important implementation limitation
The faculty panel is a local configuration utility, not authenticated faculty access. Browser storage and client-side JavaScript cannot provide secure role-based access, centralised student records, invigilation, audit trails or tamper-resistant examination delivery. Those functions require an institutionally managed backend, authentication, access controls, privacy review and hosting approval. The question bank is formative and requires faculty content review before summative use.

## V7.0 guest access
The landing access screen offers **Continue as Guest** without registration or personal details. Guest mode allows access to the public learning material and formative activities. The guest-session flag is held in the current browser tab's `sessionStorage`; learning progress remains browser-local and is not transmitted to an institutional server.

This is a static-site guest entry experience only. It is not authentication or secure authorization and must not be used to protect restricted content. Student/faculty login, role-based permissions, central records and audit trails are not implemented. These require an institutionally approved backend and security review.

## Version 8.0 visual update
See `RELEASE_NOTES_V8.md`. The added forensic anthropology image is AI-generated for educational illustration only; it is not an actual specimen or forensic case photograph. Authentic clinical/forensic images should be added only after institutional approval and verification of consent, lawful authority, privacy and licensing.
