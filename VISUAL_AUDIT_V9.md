# GMCB Virtual Museum — Visual Audit and V9 Image Upgrade

## Scope reviewed
The V8 package was inspected across the homepage, digital exhibit collection, interactive 3D explorer, toxicology atlas, injury atlas, virtual autopsy laboratory, forensic anthropology laboratory, spotters, case studies, and learning/assessment sections.

## Findings

| Section | Existing visual approach in V8 | Assessment / action |
|---|---|---|
| Homepage hero | Photorealistic AI-generated skull, pelvis and femur laboratory image | Retained; caption/alt text identifies educational use |
| Forensic anthropology laboratory | Photorealistic AI-generated skeletal display | Retained; explicit notice that it is not an actual forensic specimen |
| 3D specimen explorer | Procedurally generated schematic models (skull, pelvis, femur) | Not photographic. Keep as interactive orientation models; replace only after obtaining validated, correctly licensed 3D anatomical models |
| General exhibit cards | Text/icon-based cards; no verified clinical photograph collection | Requires curated image set with individual source and licence records |
| Toxicology atlas | Text cards and explanatory profiles | No specimen photographs in V8; needs verified plant, chemical-container and toxicology laboratory visuals |
| Injury atlas | Twelve custom schematic SVG illustrations | Explicitly schematic, not photographs. Needs faculty-approved clinical/forensic photographs or clearly labelled illustrative images for each injury type |
| Forensic pathology / virtual autopsy | Primarily text-led guided pathway | V9 adds a photorealistic AI-generated organ-laboratory educational image; it is not an autopsy photograph or specimen record |
| Case studies, spotters, quizzes and curriculum | Primarily text-based | Photographs should be added only where they improve the learning objective and have verified rights/permissions |

## V9 changes in this package
- Added `forensic-pathology-lab.png` to the virtual autopsy / organ-review learning section.
- Retained the forensic anthropology laboratory image.
- Added responsive styling and explicit captions/alternative text distinguishing AI-generated educational illustrations from actual clinical or forensic photographs.
- Preserved existing JavaScript learning activities, quizzes, guest access and assessment features.

## Important limitation
This is a staged visual upgrade, not a completed conversion of every exhibit to authentic medical photography. The injury atlas remains schematic; the toxicology profiles remain text-based; and the 3D explorer remains schematic. No synthetic image is represented as an actual patient, autopsy or forensic case photograph.

## Recommended sources for authentic reusable images
- CDC Public Health Image Library (PHIL): check the copyright status on each individual image page. Public-domain images can be reused with appropriate attribution; protected images require permission. See https://wwwn.cdc.gov/PHIL/FAQ.aspx and https://www.cdc.gov/Other/imagereuse.html.
- Wikimedia Commons: each file has its own licence and attribution requirements; verify the individual file page before reuse. See https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia.
- NLM Visible Human Project: public-domain cross-sectional anatomical image datasets are available for educational and research uses; these are imaging datasets rather than a ready-made forensic injury photo library. See https://www.nlm.nih.gov/research/visible/index.html.

## Institutional safeguards before publishing authentic clinical/forensic photographs
Obtain written institutional approval; verify patient/deceased-person consent or other lawful authority as applicable; remove identifying metadata; protect faces, tattoos, labels and other identifiers where required; document image source, photographer, licence and attribution; and apply appropriate content warnings and access controls. A public educational website should not host identifiable or unauthorised case material.

## Validation performed
- JavaScript syntax checks for the supplied JavaScript files.
- HTML parsing and local image-reference checks.
- ZIP archive integrity check.
- Full browser interaction, mobile-device and faculty academic validation remain pending.
