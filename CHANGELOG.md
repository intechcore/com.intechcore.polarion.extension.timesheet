# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Releases before 0.1.4 are listed on the
[GitHub releases page](https://github.com/intechcore/com.intechcore.polarion.extension.timesheet/releases).

## [Unreleased]

## [1.0.1] - 2026-12-12

- Maintenance release: dependency and CI updates.

## [1.0.0] - 2026-12-08

### Changed
- **Breaking:** the extension requires Polarion 2612. It builds on
  `ch.sbb.polarion.extension.generic` 17.0.1. Polarion 2606 gets fixes in the 0.3.x releases.

### Fixed
- A PDF export of the page shows the total of a month once, under its last row. A table that
  continued on the next page showed the total on both pages.

## [0.3.1] - 2026-12-02

### Changed
- The extension builds on `ch.sbb.polarion.extension.generic` 16.3.0.

### Fixed
- A PDF export or a print of the page leaves out the generation time. It showed the time of the
  server, which differs from the one on the page.
- The work items in **Export to PDF** look as in the report: the icon starts the first line and
  the next lines start under it, the title is blue, and a resolved work item has its ID struck
  through. The icon stood in the middle of the cell, with the text in a column beside it.
- **Export to PDF** no longer fails when a work item row does not fit the rest of a page. A row
  that fits a page moves to the next one. A row taller than a page continues on the next page.

## [0.3.0] - 2026-10-12

### Added
- The widget can say below the report how long the report took.

### Changed
- Renovate offers a new TypeScript major on the Dependency Dashboard for approval instead of a pull
  request. TypeScript 7 waits for typescript-eslint, whose peer range ends below 6.1.

### Fixed
- Removing the last user while the report loads no longer leaves "Updating…" on screen next to
  "No users selected", nor an earlier error under it.
- A report of a project group without projects is empty. It failed: the query then held an
  empty `AND ()` group, which Polarion rejects, and so did a PDF export of such a widget.
- The instructions for reviewers and agents match the code: the report tables use `width: 0`,
  not `max-content`; the release needs no approval of an environment; and `bump-version.yml`
  checks out without a credential and hands `PAT_TOKEN` to its push step only.
- The About page in Polarion leaves out the build and contributing sections, which concern
  maintainers only, and links the OpenAPI file, the license, the notice and the security policy
  on GitHub. Its relative links led to error pages under `/polarion/timesheet-app/ui/`.

## [0.2.1] - 2026-10-08

### Added
- The topic **Timesheet** shows the report as a page of a project or of the repository. In a
  project it shows that project only.

### Fixed
- A month that nearly fits the widget fits: the days narrow down to 38px rather than scroll
  for a few pixels. They stay at 48px on a wide widget.
- A work item in the report opens in Polarion, in the whole window. Its link resolved against
  the frame of the report and opened the report again.

## [0.2.0] - 2026-10-07

### Added
- The export button reads **Export to PDF** and shows Polarion's PDF export icon before its label.
- A PDF export of the whole page shows the report as the person exporting last showed it on
  screen, in the controls the widget lets them change.
- The widget option **Show hours of** opens the report on the selected users or on its viewer.
- The widget settings show only what applies: the users, the custom dates and the **Allow
  changing** options appear when they take effect.
- The widget options **Allow changing scope**, **Allow changing users** and **Allow changing
  period** lock a control of the report at what the settings preset. They combine freely.
- The widget option **Period** opens the report on the current month, the previous month or
  a custom range.
- The widget option **Hide controls** shows the tables only.
- A PDF export or a print of a page shows the report of the widget, read on the server, instead of
  an empty frame.

### Changed
- The version bump moves the Unreleased entries of this changelog into a section for
  the new version. The GitHub release takes its notes from that section.
- The release no longer waits for an approval of the `release` environment.
- CI runs actionlint and zizmor in a `lint` job on every pull request, and the commit
  message check as a CI job. CodeQL runs as the GitHub default setup.
- CI installs pre-commit and commitizen from requirements files pinned by hash.
- A release fails early when its GitHub release exists already. Releases are immutable and
  get all their files in one step.
- Renovate refreshes `ui/package-lock.json` through lock file maintenance, reviewed by a person.

### Fixed
- A custom period with a day that does not exist, such as 2026-02-30, opens the report on the
  current month instead of a shifted date.
- A project group with a space in its path, such as `/Demo Projects`, can be the scope of the
  report. The validation no longer filters characters: every id goes into the query quoted, and
  an id or a scope Polarion does not know is answered with 400.
- The tables of a PDF export of the whole page have the columns of the report's own PDF: one
  WorkItem width, the longest month across the page and a shorter month as a shorter table.
- The report a PDF export writes on the server starts with its scope and period, as the PDF
  of the report itself does. An empty month no longer reads as missing hours.
- The WorkItem column has the same width in every table. A long title wraps onto more lines.
- The WorkItem column stays in view while the days scroll.
- The horizontal scrollbar of a report table is visible in Chrome on macOS. It starts after
  the WorkItem column, and the table has no vertical scrollbar.
- A failed request shows its error alone. The users no longer read "total: 0 h" under it,
  nor the answer of the previous request, and Export PDF is disabled.
- The scope list leaves out the projects the user may not read. One such project made the
  list fail, and the Scope field stayed empty.

## [0.1.4] - 2026-09-24

### Security
- OpenSSF Scorecard runs weekly and on every push to `main`. The README shows its badge.
- CodeQL also analyzes the GitHub Actions workflows.
- zizmor audits the workflows next to actionlint.
- The release creates the GitHub release with the `gh` CLI instead of a third-party action.
- Renovate pins every GitHub Action by its commit digest.
- GitHub releases from now on carry the pom and a signed build provenance bundle (`*.intoto.jsonl`).
- Renovate takes its common rules from the shared preset `github>intechcore/renovate-config`, which also turns on OSV vulnerability alerts.
