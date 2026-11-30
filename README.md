# Principle

*Reinventing the Architecture of Scientific Knowledge*

An independent open-science flagship journal dedicated to scientific methodology, Human & AI collaborative validation, reproducible evidence, and evolving knowledge infrastructure.

## Portfolio Architecture

- **Flagship Journal**: *Principle* (`iss-or-jp/principle`, Public / Published by ISS)
- **Editorial Office**: `iss-or-jp/principle-editorial` (Private)
- **Planned Specialty Journals (Stage 2)**: *Principle Medicine* / *Principle Policy*

## Repository Structure

- `docs/` — Public web portal (GitHub Pages root, Google Scholar Highwire metadata)
- `articles/` — Published articles (HTML, print-ready PDF, BibTeX, Scientific Knowledge Units, and open validation records)
- `editorial/` — Public editorial charter, AI governance, COI policy, and errata/versioning standards

## Local preview

Run `python3 -m http.server --bind 127.0.0.1 --directory docs 8000` from this repository, then open `http://127.0.0.1:8000/`. The static landing page and editorial overview also work under a GitHub Pages project path such as `/principle/`.

- `docs/assets/brand/` — logo mark and evidence illustration
- `docs/editorial/` — opening-phase editorial overview
