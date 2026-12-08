# GMC Bhavnagar Virtual Museum of Forensic Medicine and Toxicology

Version 10 is an English-language, open-access learning resource for MBBS students. Use **Continue as Guest** to enter. The site runs on static hosting with guest access.

## Explore the release

| Module | Content |
|---|---|
| Specimen galleries | 39 exhibits across six galleries, with 31 credited photographs, radiographs, micrographs and impressions |
| Radiology | Shoulder, elbow, hand/wrist and pelvis exercises with a separate head CT exhibit |
| Tables and workflows | Four comparison tables, two reporting workflows and a chart showing two skeletal age estimates and chronological age for one source case |
| Practical assessment | 28 image-based stations, 10 case questions and eight new viva prompts |
| V9 learning tools | Searchable exhibit museum, injury and toxicology atlases, 250 text spotters, configurable exam centre, viva bank, short quiz, case studies, simulations and browser-local progress |
| 3D explorer | Three local orientation models with rotation and zoom, using a browser that supports WebGL |

Injury and selected postmortem photographs are hidden by default. The gallery display control also applies to image-based spotters and related photographs in the original exhibits and atlases. Original V9 study progress stored in the same browser and site origin remains compatible. Image spotter and case quiz attempts run in the current page.

## Run locally

From the extracted folder, serve the files over HTTP to load JavaScript modules and 3D models.

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). A direct double-click on `index.html` can be restricted by the browser for ES modules.

## Update the existing GitHub Pages site

1. Extract the ZIP. `index.html`, JavaScript, styles, `media/` and `vendor/` are at the ZIP root.
2. In the existing **Virtual-FMT-Museum** repository, commit those extracted files and folders to the branch and folder currently used for Pages. For a `main` / root configuration, copy them to the root of `main`.
3. Wait for the Pages deployment to finish, then open the site and test guest entry, a photograph and a radiology spotter. [Existing GMC Bhavnagar Pages address](https://dkvadgama.github.io/Virtual-FMT-Museum/) · [GitHub Pages configuration documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

The included `.nojekyll` file serves the release as ordinary static files. All exhibit media and 3D dependencies ship with the package. Existing external reading links require internet access.

## Academic and media records

- [Validation report](VALIDATION.md) documents the checks performed, sources consulted and remaining institutional review.
- [Media credits](MEDIA_CREDITS.md) identifies each distributed asset, its source, reuse terms and changes.

Photographs are public teaching materials from their cited sources. The 3D models illustrate orientation and the case exercises use fictional scenarios. The exhibits are intended for formative learning with departmental teaching and current clinical and legal references.
