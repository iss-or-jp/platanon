# PLATANON

*A new dawn for science.*

An independent, Diamond Open Access, AI-native journal dedicated to scientific methodology, reproducibility, and transparent Human–AI collaborative validation.

- **Website (EN)**: https://platanon.org/
- **Website (JP)**: https://platanon.org/ja/
- **Editorial Charter & Policies**: https://platanon.org/editorial/
- **Publisher**: ISS (Institute for Sustainable Society)

## Repository Structure

- `docs/` — Public web portal (GitHub Pages root for `platanon.org`, English & Japanese)
- `articles/` — Published articles (HTML, print-ready PDF, BibTeX, Scientific Knowledge Units, and open validation records)
- `docs/spec/` and `docs/ja/spec/` — Paper-as-Code design specification (HTML, PDF and shared JSON)
- `docs/editorial/` and `docs/ja/editorial/` — Public editorial charter, AI governance, COI policy, and versioning/retraction standards

## Local Preview

Run `python3 -m http.server --bind 127.0.0.1 --directory docs 8000` from this repository, then open `http://127.0.0.1:8000/` (English) or `http://127.0.0.1:8000/ja/` (Japanese).

## Musubi Relay 0.1

[Paper-as-Code v0.3](https://platanon.org/spec/#relay) defines the exchange of study claims with CAUSALIUM. The [contract](docs/spec/relay/README.md), [JSON Schema](docs/spec/relay/relay.schema.json) and [synthetic example](docs/spec/relay/example.json) describe the format. The [research feed](docs/spec/relay/feed.json) contains only released research records. A missing estimate or a withdrawn claim must never be interpreted as a zero effect.

[Musubi Relay 0.2](docs/spec/relay/v0.2/README.md) adds sample sizes, reported intervals, explicit probability models and revision-bound calculation plans. [The uncertainty example](https://platanon.org/spec/#uncertainty) uses fictional data. Its [research feed](docs/spec/relay/v0.2/feed.json) is separate from 0.1.
