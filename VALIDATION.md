# Version 10 validation report

GMC Bhavnagar Virtual Museum of Forensic Medicine and Toxicology  
Release prepared 8 December 2026

## Content and imaging

| Gallery | Exhibits | With image |
|---|---:|---:|
| Clinical injuries | 9 | 7 |
| Radiology and skeletal maturity | 5 | 5 |
| Osteology | 4 | 3 |
| Pathology and postmortem changes | 6 | 5 |
| Toxicology specimens | 9 | 7 |
| Forensic evidence | 6 | 4 |
| **Total** | **39** | **31** |

All 31 distributed exhibit images were checked against their individual source descriptions and attribution records. Image types include clinical and specimen photographs, projectional radiographs, an axial CT example, microscopy and a digitised friction ridge impression. Photos of treated wounds, the annotated elbow film and the cropped shoulder film are labelled with the corresponding limits. Graphic injury photographs and selected postmortem specimens are hidden by default and can be displayed with the gallery control. Teaching topics without suitable case images retain written descriptions. The 3D explorer retains orientation models.

## Five supplied references

| Reference | Applied in V10 |
|---|---|
| Gautam Biswas, *Review of Forensic Medicine and Toxicology*, 3rd ed. | Identification and skeletal anatomy, mechanical injuries, postmortem changes, forensic evidence, and a review of interpretation limits |
| V. V. Pillay, *Modern Medical Toxicology*, 4th ed. | Toxicology framework, pesticide and plant topics, toxidrome comparison and gastric decontamination teaching |
| *Toxicology Spotters* by Siddesh R. C. | Specimen categories, plant and seed stations, and discussion of the functions of different tubes and charcoal |
| *X-Rays* | Shoulder, elbow, wrist and pelvis regional structure and terminology in the radiology gallery, table and exercises |
| *Weapons* | Object and wound documentation, broad morphology, and limits of opinion on compatibility and attribution |

The handouts informed the content and station coverage. The V10 wording, questions and tables were authored for this site. Available source permission and de-identification were considered per image. PDF figures were excluded because the supplied copies lacked public redistribution clearance for individual figures. The supplied shared conversation described VIMS as a design reference and reported permission to use its material. Direct access to VIMS could not be verified during this build, and no VIMS material is distributed.

## Selected academic checks

| Teaching point | Release treatment |
|---|---|
| Bruise dating | Reported appearance and source history stay distinct. Age is not inferred from colour. [Maguire et al.](https://pubmed.ncbi.nlm.nih.gov/15665179/) |
| Skeletal maturity | Describe centres and quality first. Clinical reference choice, population variability and uncertainty are explicit. The table avoids universal fusion cut-offs. [Alshamrani et al.](https://pubmed.ncbi.nlm.nih.gov/30617474/) · [Kilborn et al.](https://doi.org/10.4102/sajr.v19i2.881) |
| Gastric decontamination | Discuss selective charcoal use and the infrequent indications for gastric lavage. The equipment exercise provides recognition and clinical context. [Hoffman et al.](https://pubmed.ncbi.nlm.nih.gov/41906697/) · [Benson et al.](https://pubmed.ncbi.nlm.nih.gov/23418938/) |
| Organophosphorus poisoning | Acetylcholinesterase inhibition with cholinergic findings. History and syndrome are interpreted together. [Eddleston et al.](https://pubmed.ncbi.nlm.nih.gov/17706760/) |
| Injury documentation and postmortem interpretation | Record observations separately from inferred timing or cause. The effects of treatment, decomposition and incomplete image coverage are explicit. [Forensic Histopathology](https://pmc.ncbi.nlm.nih.gov/articles/PMC7122801/) |
| Indian medico-legal provisions | Added BNS section 116(h), BNSS sections 194 and 196, and BSA section 39 to the existing law section. [India Code](https://www.indiacode.nic.in/) |
| Curriculum | The existing topic-level curriculum map remains available. Competency certification requires the applicable curriculum and departmental teaching process. [NMC CBME 2024](https://www.nmc.org.in/wp-content/uploads/2026/02/12bCompetencyBasedMedicalEducationCBMECurriculum12092024.pdf) |

## Functional checks

The site was served at a nested project URL in Chromium, with external runtime requests blocked. Touch interaction and layout were checked at 320, 390, 768, 1024 and 1440 CSS pixels using browser emulation.

| Area | Verified |
|---|---|
| Entry and navigation | Guest entry, session persistence, the access dialog, mobile menu, and valid internal link targets |
| Exhibits and atlases | Search and category filters, exhibit dialogs, keyboard closure, clinical image visibility control and working legacy atlas interactions |
| Image stations and case quiz | Correct and incorrect feedback, topic filtering, navigation, reset, exhibit links, required answers, scoring and viva disclosure |
| Existing learning tools | Text spotters, local progress recording, JSON export/import, virtual autopsy, anthropology, case studies, the short quiz and a 20-item configurable paper |
| Local assets | All 31 images decoded successfully. Three bundled models loaded with WebGL and their rotate and reset controls worked. No JavaScript page errors or missing served assets were observed. |
| Static package | JavaScript syntax, required V9 section IDs, 250 original question records, V10 record integrity, image metadata removal, root deployment files and ZIP integrity |

The regression checks corrected local progress capture after an answer, navigation state after a link is selected, and cramped header controls at small viewport widths.

## Publication scope

The package is technically ready for static deployment. Testing uses a nested project URL to reproduce GitHub Pages relative asset paths. No deployment was performed. Departmental academic and institutional publication approval, including local review of the public clinical and postmortem photographs, remains separate from this source and functionality review.
