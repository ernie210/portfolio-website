# Ernesto Gutierrez — Portfolio

A static, multipage portfolio based on the approved charcoal-and-blue mockup.
It includes Home, Selected Work, Experience, About, Contact, and four project
detail pages. There is no server-side application or required build step.

## Local work and CSUB hosting

Work on this project locally, preview changes, then upload the **contents of
`site/`** into your CSUB `public_html/` directory. Keep the folder hierarchy
intact. Your `index.html` should be directly inside `public_html`, not inside a
second `site` folder. Do not upload the whole development project.

Your existing address remains:
https://www.cs.csub.edu/~egutierrez2/

The website uses relative paths, including on project pages, so it works under
the `~egutierrez2/` subdirectory without URL rewrites. Before replacing anything
on the school server, back up the existing `public_html` files. Uploading is a
separate step; this local project does not connect to or modify the CSUB account.

## Publish updates from Windows

From the project folder in your laptop's PowerShell, run:

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\publish.ps1
```

This uploads only the contents of `site/`, then restores web-readable file and
folder permissions. You may be prompted for your Odin password twice: once for
the transfer and once for the permission step. Recursive SCP uploads can reset
folder permissions, so run both steps on every upload. This script does not
delete unrelated files or school assignment folders.

If the files are already uploaded and the site shows 403 errors, repair the
permissions without uploading again:

```powershell
ssh egutierrez2@odin.cs.csub.edu 'chmod 755 ~/public_html; find ~/public_html/assets ~/public_html/projects -type d -exec chmod 755 {} +; find ~/public_html/assets ~/public_html/projects -type f -exec chmod 644 {} +'
```

## Preview locally

With Node.js installed, open a terminal in this project folder and run:

```powershell
npm run dev
```

Then visit http://127.0.0.1:4173. No `npm install` is needed. To choose another
port, set `$env:PORT = '4174'` before starting the server. Stop with Ctrl+C.
The preview server supports video byte ranges for seeking in future demos.

You can alternatively serve `site/` with any static web server. Use HTTP for
preview rather than opening the HTML directly, because GPU rendering can behave
differently on `file:` URLs.

## Structure

```text
originals/                  Local original photos/posters; ignored by Git
site/                       Complete website; upload its contents
  index.html                Home
  work.html                 Selected Work
  experience.html
  about.html
  contact.html
  projects/                 Four project detail pages
  assets/
    css/styles.css          Shared theme, layout and responsive styling
    css/projects.css        Project page and gallery styling
    js/main.js              Mobile menu
    js/glass.js             liquidGL enhancement and fallbacks
    js/project-media.js     Gallery image/video configuration
    js/gallery.js           Gallery, image preview and video rendering
    vendor/liquidgl/        Pinned library, license and source information
    projects/               Web-ready media, grouped by project
    documents/resume.pdf
    images/                 Favicon and future profile portrait
tools/                      Optional preview/check/media preparation tools
```

Pages contain editable HTML. Shared colors, spacing, typography, and responsive
rules live in `styles.css`. Update the navigation/footer in all nine HTML pages
when changing those shared links; they are deliberately native HTML links and
remain available without JavaScript.

## Reconstruction and lattice media

The Reconstruction card uses the supplied title logo. Its project gallery includes
three gameplay recordings and six screenshots covering menus, keybinding settings,
the game screen, combat, exploration, interaction prompts, and villager dialogue.
The project page focuses on combat, input/UI, and screen flow using the supplied
Combat, InputAndUI, and GameContexts documentation. Menu and gameplay PNGs are
copied from reconstruction/docs/screenshots; Load World is labeled as unfinished.
The LLNL gallery
opens with the TIFF lattice scan and defect-detection recording.

Web copies use H.264 video, original AAC audio, and fast-start MP4 metadata.
Videos play on demand with controls. Logo margins are cropped for readability;
screenshots are lossless WebP. Original copies stay in ignored originals/ folders.

To recreate these assets with an existing FFmpeg installation:

```powershell
node tools/prepare_project_media.mjs 'C:/path/to/ffmpeg.exe'
```

The script reuses saved originals, or imports from the supplied local paths if
an original is missing. Edit project-media.js to change gallery captions or order.

## Add CV Path images and videos

Copy files into `site/assets/projects/cv-path/`. Add objects to the `'cv-path'`
array in `project-media.js`:

```js
{
  type: 'image',
  src: 'assets/projects/cv-path/robot.webp',
  alt: 'JetRacer on the test track during an obstacle detection experiment.',
  caption: 'Testing the vision pipeline on the autonomous JetRacer.'
}
```

Videos use the same structure as the RPG example, with a CV Path file path.
All media paths are relative to `site/`, regardless of which page uses them.
Use short lowercase filenames with hyphens. The gallery opens images in a
keyboard-accessible dialog and shows video players only for configured entries.
Empty galleries are hidden. There are no references to nonexistent media files.

## Update your portrait / résumé

- Your portrait is installed at `site/assets/images/profile/portrait.webp` and
  displayed using `.profile-portrait` in `site/about.html`. Replace that image
  to update it. The original `Portraits_08.jpg` stays in ignored `originals/profile/`.
- Replace `site/assets/documents/resume.pdf` to update every résumé link.
- Contact links currently use the email, GitHub, and LinkedIn from the supplied
  résumé. The public site does not display your phone number.

## Media sources and credits

- LLNL: user's supplied Agentic Atoms poster and photos; direct visualization
  export from `ernie210/LLNL_DSC_2026` at commit
  `403302ffaf4f959c7bf25720e5fd8a5890d8fb29`, under
  `data/missing_struts/scan_outputs/210127_Brian_Tran_strut_lattices_0point5dash1_1_Slices/crosshair/lattice_panel_verified.png`.
  Team: Charles Gannon, Shir-Ling Sally Jin, Ernesto Gutierrez. The original
  poster retains its institutional credits and DOE acknowledgment.
- CV Path: the supplied research presentation photograph and two JetRacer course
  demonstration videos (`20250626_144003.mp4` and `20250626_151233.mp4`).
  The photograph shows a poster presentation, not a separately downloadable
  digital poster. The full video clips have no audio tracks and are optimized to H.264,
  30 fps, and a maximum 1280-pixel dimension with fast-start MP4 metadata.
  Website video copies total approximately 4.3 MB; the 305 MB original clips
  remain in ignored `originals/cv-path/` and are not uploaded.
- Profile: user-supplied `Portraits_08.jpg`, resized to a 960 × 1440 WebP.
- SURE: supplied `1.png` team overview and `3.png` sparsity poster. Chart preview
  is extracted from the overview without redrawing or changing the data.
- The generated mockup's imaginary robot/game/lattice artwork is not presented
  as evidence of real project work. The site uses supplied project materials.
- liquidGL: MIT license, preserved in `site/assets/vendor/liquidgl/LICENSE`.
  `SOURCE.txt` records the pinned upstream commit. Its CSS fallback remains
  usable without GPU support; mobile and reduced-motion layouts use CSS glass.

The SURE overview poster gives July 8–August 1, 2024; the résumé gives July 2024.
The website currently says “Summer 2024” until the exact personal participation
dates are confirmed. Reconstruction gameplay and screenshots are included.

## Checks

```powershell
npm run check
```

This checks local page links, subdirectory-safe asset paths, and configured
gallery files. After changing visuals or media, also preview desktop and phone
widths and test the menu, image dialogs, résumé links, and videos.

`tools/prepare_media.py` is an optional Pillow-based script to recreate the
optimized assets from `originals/`; it is not required to run or deploy the site.

To recreate the compressed JetRacer clips, install FFmpeg locally and run:

```powershell
python tools/prepare_videos.py --ffmpeg "C:\path\to\ffmpeg.exe"
```

This creates the MP4 files and poster frames from the original clips in
`originals/cv-path/`. It is an optional maintenance step, not a deployment step.
