// ID, gallery, title, media key, observation, reasoning, reporting limit, source keys.
window.FMT_SPECIMENS = [
  ['graze','injury','Knee abrasion','abrasion','Superficial loss of skin with crusting over the knee.','Describe surface loss, shape, measurements and adjacent changes.','The source provides the case history. Appearance alone cannot reproduce the reported interval.','BIS BRU'],
  ['bruise','injury','Ecchymosis after venepuncture','contusion','Patchy discoloration on the arm with no obvious surface break in the displayed view.','Assess colour in context, including lighting, skin pigmentation and possible non-traumatic causes.','Colour cannot establish bruise age. This view does not establish a specific impact or mechanism.','BIS BRU'],
  ['tear','injury','Linear leg wound described as a laceration','laceration','The source describes a linear leg wound as a laceration. The full wound base is difficult to assess from this image.','Compare margin abrasion and tissue bridging with the full wound assessment and account for site and treatment.','Split lacerations over bone can mimic incised wounds. An individual sign is insufficient to classify every case.','BIS'],
  ['cut','injury','Open surgical incision','incised','This is an open surgical wound after removal of a negative-pressure dressing.','Use the known surgical context to separate iatrogenic changes from trauma during documentation.','A treated operative wound is a poor substitute for the untreated margins of a traumatic incised wound.','BIS'],
  ['burn-case','injury','Healing scald of the foot','burn','The photograph shows a healing scald. The source describes partial-thickness injury from hot water.','Report heel and foot involvement, and seek serial examination for changes in burn depth and healing.','No exact burn age, depth at presentation, or total body surface area can be derived from the photograph.','BIS'],
  ['stab-case','injury','Treated chest stab injuries','stab','This case photograph shows chest wounds together with treatment-related changes and equipment.','Relate the documented wounds to the clinical record, imaging and any operative findings.','Surface views do not establish depth, track or exact object. Clinical treatment can alter visible injury morphology.','BIS WPN'],
  ['electric-case','injury','Electrical injury','electric','The source identifies an electrical burn on the palm. Record appearance and clinical and scene findings separately.','Surface marks may be absent despite systemic effects.','A lesion alone cannot establish current pathway or type of exposure.','BIS'],
  ['hand-film','radiology','Hand and wrist radiograph','hand','The source radiograph shows the hand and distal forearm with visible growth plates.','Assess maturation across the carpus, phalanges, metacarpals and distal radius and ulna with the chosen reference method.','This case illustrates delayed maturation. Skeletal age and chronological age may differ substantially.','XR BRG AGE'],
  ['elbow-film','radiology','Infant elbow radiograph','elbow','Lateral projection of an infant elbow with an existing anterior humeral line annotation.','Separate an annotation from anatomy and look for ossification appropriate to maturity and projection.','The anterior humeral line is an alignment aid. Scant ossification limits its interpretation in this infant.','XR BRG ELB AGE'],
  ['pelvis-film','radiology','Paediatric pelvis radiograph','pelvis','AP pelvis showing the proximal femora and an immature acetabular region.','Locate the acetabula, proximal femoral heads and triradiate cartilage region. Record visible centres and union by site.','This is an orientation exercise. The published age cannot be generalised to another person with similar appearances.','XR BRG AGE'],
  ['shoulder-film','radiology','Shoulder maturity assessment','shoulder','Review the proximal humeral epiphysis, tubercles and physis when they are visible.','Include views and projection limitations. Interpret acromial and coracoid centres with a protocol suited to the question.','Appearance and fusion ranges vary with method, population and individual development.','XR BRG AGE'],
  ['head-ct','radiology','Acute epidural haematoma on CT','ct','This axial slice shows a high-attenuation, lentiform extra-axial collection adjacent to the right frontotemporal skull.','Examine the full study, including bone windows and signs of mass effect, and correlate with clinical and operative information.','One slice does not define total extent or determine the sequence of events.','BIS CT'],
  ['skull-specimen','osteology','Human cranium in posterior view','skull','This view shows the parietal and occipital bones and the lambdoid sutures.','Orient the specimen before documenting landmarks and preservation.','One view or suture does not establish sex, age, ancestry or identity.','BIS'],
  ['superior-cranium','osteology','Cranial sutures from above','skull-superior','The superior view shows the coronal and sagittal sutures.','Trace the midline between the parietal bones and identify its junction with the coronal suture.','Suture closure varies widely and cannot establish an exact age.','BIS'],
  ['femora','osteology','Paired human femora','femur','Anterior views show the femoral heads, greater trochanters, shafts and condyles.','Identify the medial direction of each femoral head and orient both bones before measurement.','Stature estimation requires measured length, a suitable equation and an uncertainty interval.','BIS'],
  ['hip-bone','osteology','Paired human hip bones','hip','Identify the iliac wings and obturator foramina. Note which articular surfaces are visible on this view.','Validated adult sex-estimation methods use multiple features of the os coxae and consider preservation.','Generic visual resemblance cannot establish an individual biological profile.','BIS'],
  ['hyoid','osteology','Hyoid bone on a teaching model','hyoid-model','The body and paired greater and lesser horns are orientation landmarks.','When examining the neck, correlate any fracture with adjacent soft tissues, age, handling and the account of events.','An isolated hyoid finding cannot establish cause or manner of death.','BIS'],
  ['infarct','pathology','Myocardial infarct, gross specimen','heart','The source identifies an infarct in a gross heart specimen. Inspect the cut myocardium and regional colour changes.','Relate location to coronary findings and histology. Consider alternative causes of discoloration.','Gross appearance in one specimen cannot assign an exact infarct age or establish the cause of death.','BIS HIST'],
  ['myocardium','pathology','Myocardial injury on H&E','micro','The source describes loss of nuclei in myocardial fibres in this autopsy micrograph.','Compare nuclear detail and staining with nearby tissue and consider autolysis or processing artefact.','The age reported for the source case is contextual. Avoid precise dating from one field.','BIS HIST'],
  ['fibrosis','pathology','Cirrhosis, gross liver specimen','liver','Pale fibrous tissue separates nodules on the cut liver surface.','Use histology and clinical evidence to address chronic liver disease and its complications.','The source identifies alcohol-related disease. Gross morphology alone cannot establish aetiology.','BIS HIST'],
  ['chest','pathology','Pulmonary oedema on chest radiography','lung','The source identifies interstitial and air-space changes in this clinical radiograph.','Correlate with symptoms, cardiovascular findings and circumstances.','A chest film is an imaging example. Pulmonary oedema is a finding with multiple causes.','BIS'],
  ['hypostasis','pathology','Postmortem hypostasis','livor','The source identifies dependent postmortem discoloration.','Document distribution and areas of pressure pallor with body position. Compare any suspected bruising with deeper findings where appropriate.','An image cannot show fixation reliably or provide a precise postmortem interval.','BIS HIST'],
  ['rosary','toxicology','Rosary pea seeds','abrus','The reference shows red seeds with a distinctly dark region.','Abrus precatorius contains abrin. Use botanical and laboratory confirmation when identification matters.','Colour or seed count cannot establish systemic exposure.','PIL TX'],
  ['thorn-apple','toxicology','Thorn apple fruit','datura','The specimen shows the spiny fruit of Datura stramonium and pale immature seeds.','Tropane alkaloids can produce an antimuscarinic syndrome. Botanical identification and clinical interpretation answer different questions.','A photographed plant cannot prove ingestion or poisoning.','PIL TX'],
  ['castor','toxicology','Castor seeds','ricinus','The seeds have mottled surfaces and a conspicuous caruncle at one end in suitable views.','Ricin is a ribosome-inactivating protein. Separate a botanical finding from an exposure conclusion.','Visual similarity alone cannot establish the identity of a recovered seed.','PIL TX'],
  ['oleander','toxicology','Oleander flowers','nerium','The source identifies Nerium oleander. Observe the floral arrangement and leaves where visible.','Cardiac glycoside toxicity may produce conduction disturbances and dysrhythmias.','The plant image alone cannot explain ECG changes or confirm exposure.','PIL TX'],
  ['yellow-oleander','toxicology','Yellow oleander flowers','yellow','The photograph shows Cascabela thevetia, also known as Thevetia peruviana.','Compare the funnel-shaped yellow flowers with the Nerium exhibit. Both genera are relevant to cardiac glycoside poisoning.','Common names can overlap. Record the scientific name when verified.','PIL TX'],
  ['calotropis-flowers','toxicology','Calotropis flowers','calotropis','The reference identifies Calotropis gigantea. Observe the clustered flowers and central floral structures.','The latex can irritate skin and eyes. Record route and clinical findings separately from specimen identity.','Flower colour is variable and is insufficient for definitive field identification.','PIL TX'],
  ['carbon','toxicology','Activated carbon','charcoal','The photograph shows powder and block forms of activated carbon as material examples.','Activated charcoal works by adsorption. Clinical use is selective and requires an intact or protected airway.','The photographed material is not a clinical formulation. Charcoal is unsuitable for many exposures and is not routine.','PIL TX AC'],
  ['lavage','toxicology','Tubes on a chest radiograph','tubes','An orogastric lavage tube, a nasogastric tube and an endotracheal tube have different functions.','Gastric lavage is rarely indicated in poisoning and carries important risks. The two visible tubes are an endotracheal tube and a nasogastric tube.','Availability of a tube is no indication to perform lavage. Use current local clinical guidance.','PIL TX GL AC'],
  ['airway-tube','toxicology','Cuffed endotracheal tube','et-tube','The specimen shows a curved airway tube with an inflatable cuff and a pilot line.','Distinguish airway equipment from tubes used for gastric access.','An equipment photograph alone cannot establish an indication for use.','PIL TX'],
  ['printing','evidence','Friction ridge impression','fingerprint','Inspect the visible friction ridge flow and regions of legible detail.','Consider the substrate, distortion, partial recovery and quality before comparing to an exemplar.','One image or pattern class is not a source attribution.','BIS NIST'],
  ['met-mace','evidence','Historical mace','met-mace','The museum catalogue identifies this intact object as a mace.','Use the catalogue specimen to practise describing overall form and the visible surface.','The catalogue photograph supplies provenance and appearance. It cannot establish a link to any injury.','WPN BIS'],
  ['met-axe','evidence','Historical axe head','met-axe','The museum catalogue identifies the pictured artefact as an axe head.','Describe the object separately from the wound record. Include measurements only if a verified scale or catalogue dimensions are available.','A photograph of either the object or an injury alone cannot establish attribution.','WPN BIS'],
  ['object-exhibit','evidence','Historical antler axe handle','object','The source museum catalogues this artefact as an antler axe handle.','Use catalogue information to separate confirmed provenance from features visible in the image. Document scale and surface only where visible.','This archaeological specimen has no connection to the clinical images or an investigated incident.','WPN BIS'],
  ['museum-object','evidence','Historical dagger-axe','dagger','The museum exhibit shows contrasting materials and a characteristic object outline.','A specimen description can document appearance and provenance while leaving questions about historical use to qualified interpretation.','Visual similarity does not link the object to an injury or an incident.','WPN BIS'],
  ['hair-shaft','evidence','Human hair shaft micrograph','hair','Overlapping surface scales are visible along the shaft.','Record shaft characteristics, quality and limitations. Evidentiary comparison requires appropriate reference material and validated laboratory methods.','Microscopic similarity alone cannot identify a source person.','BIS'],
  ['custody','evidence','Specimen continuity and seal','seal','Document the identifier, seal status and each custody transfer on the relevant record.','Compare the requisition, container, seal and transfer record before interpreting laboratory results.','A missing transfer cannot be reconstructed from an intact seal alone.','BIS'],
];

window.FMT_SOURCES = {
  BIS:['Gautam Biswas. Review of Forensic Medicine and Toxicology, 3rd ed. Identification, postmortem changes, mechanical injuries and forensic toxicology. Uploaded teaching reference.'],
  PIL:['V. V. Pillay. Modern Medical Toxicology, 4th ed. General management, pesticides and plant poisons. Uploaded teaching reference.'],
  TX:['Siddesh R. C. Toxicology Spotters. Uploaded handout, pp. 1–10. Specimen and equipment teaching prompts.'],
  XR:['X-Rays. Uploaded teaching handout, pp. 1–6. Shoulder, elbow, wrist and pelvis examples.'],
  BRG:['Brogdon BG. Forensic Radiology. CRC Press, 1998. Chapter 5, Radiological Identification: Anthropological Parameters, Age Determination. Uploaded textbook.'],
  WPN:['Weapons. Uploaded blunt and sharp weapons handout, pp. 1–8. Used for documentation and comparison topics.'],
  BRU:['Maguire S et al. Can you age bruises accurately in children? Arch Dis Child. 2005. PMID 15665179.','https://pubmed.ncbi.nlm.nih.gov/15665179/'],
  AGE:['Alshamrani K et al. Is the Greulich and Pyle atlas applicable to all ethnicities? Eur Radiol. 2019. PMID 30617474.','https://pubmed.ncbi.nlm.nih.gov/30617474/'],
  ELB:['Kilborn T, Moodley H, Mears S. Elbow your way into reporting paediatric elbow fractures. S Afr J Radiol. 2015.','https://doi.org/10.4102/sajr.v19i2.881'],
  CT:['Wikimedia Commons. Jpogi, Traumatically acquired acute epidural haematoma, explanatory source record.','https://commons.wikimedia.org/wiki/File:Traumatic_acute_epidual_hematoma.jpg'],
  HIST:['Forensic Histopathology. Histological ageing and interpretive limits.','https://pmc.ncbi.nlm.nih.gov/articles/PMC7122801/'],
  OP:['Eddleston M et al. Management of acute organophosphorus pesticide poisoning. Lancet. 2008. PMID 17706760.','https://pubmed.ncbi.nlm.nih.gov/17706760/'],
  AC:['Hoffman RS et al. Clinical Toxicology Recommendations Collaborative guidance on activated charcoal in acute oral overdose. Clin Toxicol. 2026.','https://pubmed.ncbi.nlm.nih.gov/41906697/'],
  GL:['Benson BE et al. Position paper update: Gastric lavage for gastrointestinal decontamination. Clin Toxicol. 2013. PMID 23418938.','https://pubmed.ncbi.nlm.nih.gov/23418938/'],
  BNS:['India Code. Bharatiya Nyaya Sanhita, 2023, section 116.','https://www.mha.gov.in/files/documents/250883_english_01042024.pdf'],
  NIST:['NIST. Latent Print Examination and Human Factors: Improving the Practice through a Systems Approach.','https://doi.org/10.6028/NIST.IR.7842'],
};

window.FMT_RELATED_NOTES = {
  "stab-case": [
    "Sharp-force morphology",
    "Describe margin regularity, ends and the relationship between skin dimensions and deep findings.",
    "An incised wound usually has greater surface length than depth. A stab wound typically has the opposite relationship. A chop injury may involve bone.",
    "Appearance can support a broad class of injury. Exact object, sequence and manner require independent evidence.",
    "BIS WPN"
  ],
  "bruise": [
    "Patterned and protection-related injuries",
    "Record each mark separately with its location, orientation and dimensions.",
    "A pattern or distribution can guide comparison with independently obtained evidence.",
    "Pattern similarity and hand or forearm location are insufficient to identify a specific event.",
    "BIS WPN"
  ],
  "hypostasis": [
    "Rigor, cooling and decomposition",
    "Document stiffness by region, body temperature with conditions and visible decomposition.",
    "Integrate last known alive, scene, ambient history and biological variation.",
    "These overlapping signs support an interval with uncertainty. Universal clock times are unsuitable.",
    "BIS HIST"
  ],
  "airway-tube": [
    "Organophosphorus toxidrome",
    "Look for secretions, bronchospasm, fasciculations, weakness and altered sensorium in the exposure context.",
    "Acetylcholinesterase inhibition explains accumulation of acetylcholine. Exposure history and laboratory findings aid interpretation.",
    "Individual signs are nonspecific. Product identity does not determine severity on its own.",
    "PIL TX OP"
  ],
  "met-axe": [
    "Object and injury documentation",
    "Record the recovered object and the injury independently, including dimensions, surface characteristics and condition.",
    "Compare documented findings for compatibility after preserving the evidence and accounting for alternative explanations.",
    "Morphology supports qualified opinions. Final weapon attribution and legal classification require additional evidence.",
    "WPN BIS BNS"
  ]
};
