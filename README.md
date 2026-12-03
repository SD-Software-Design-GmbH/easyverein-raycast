# easyVerein for Raycast

Search [easyVerein](https://easyverein.com) from Raycast: pages, settings and actions, plus members, addresses,
events, invoices and more. Results open in your browser.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Setup

1. You need board permissions in easyVerein.
2. Create an API key in easyVerein under Settings → easyVerein API.
3. Paste the key into the extension preferences.

All pages are listed; easyVerein checks your permissions when you open one.

## Usage

- Type to search pages and records, or start with a prefix like `M:` or `RECHNUNG:` to
  search one type only. The dropdown next to the search bar does the same.
- Enter opens the entry, Cmd+Enter opens the linked record, Cmd+Shift+C copies the link.
- Recently opened entries show first. Ctrl+X removes one, Ctrl+Shift+X clears the list.

## Release

1. Add a section at the top of `CHANGELOG.md`: `## [x.y.z] - {PR_MERGE_DATE}` with `### Added`, `### Changed`, `### Fixed` or `### Removed` and one `- ` line per change, written for users. Raycast fills in the date when the store PR is merged.
2. Publish to the Raycast Store as before.
3. Push the tag `vx.y.z`. The `GitHub Release` workflow creates the GitHub release with the notes of that version, and easyVerein shows them in its public changelog.

---

[easyVerein](https://easyverein.com) is a product of [SD Software-Design GmbH](https://software-design.de) · [MIT License](LICENSE)
