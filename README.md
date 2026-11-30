# Bhattacherjee Lab website

A static website for GitHub Pages. Plain HTML, CSS and JavaScript: no build step, no Jekyll, nothing to install.

## Edit content

Almost everything lives in **`data/lab.js`**:

| What | Where in `data/lab.js` |
|---|---|
| Lab name, email, Scholar/ORCID/GitHub links | `site` |
| PI bio, career, honours | `pi` |
| Current members | `people` (add `photo: "assets/img/people/name.jpg"`) |
| Alumni | `alumni` |
| News | `news` (sorted by date automatically) |
| Publications | `pubs` (add `doi:` to link straight to the paper; `tags:` drive the filters) |
| Grants | `funding` |
| Gallery photos | `data/gallery.js` (images go in `assets/img/gallery/`) |

Page text (research descriptions, LifeTwin-AI page, join-us text) is in the matching `.html` file.

### Add a gallery photo
1. Upload the image to `assets/img/gallery/` (GitHub: Add file → Upload files).
2. In `data/gallery.js`, set `src` on a placeholder line or add a new line:
   `{ src: "assets/img/gallery/retreat-2026.jpg", caption: "Lab retreat", date: "2026-12" },`
Photos go in `assets/img/people/` (square, about 600×600 px, JPG).

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy on GitHub Pages

1. Create a repository, e.g. `<your-username>.github.io` (site at `https://<your-username>.github.io`) or any name such as `lab` (site at `https://<your-username>.github.io/lab`).
2. Upload all files in this folder to the repository root (drag-and-drop in the GitHub web UI works) and commit.
3. Repository **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`. Save.
4. Wait a minute; the URL appears at the top of the Pages settings.
5. Optional custom domain: add it under Settings → Pages and create a `CNAME` DNS record pointing to `<your-username>.github.io`.

## Files

```
index.html  research.html  ai.html  publications.html  people.html  news.html  gallery.html  join.html
data/lab.js            content
data/gallery.js        gallery photos and captions
assets/css/style.css   design
assets/js/site.js      header, footer, lists, filters
assets/js/demos.js     interactive simulations (canvas, no libraries)
```
