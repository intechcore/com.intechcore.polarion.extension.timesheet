# Copilot instructions

`com.intechcore.polarion.extension.timesheet` is a Polarion ALM extension: a Java backend on the
`ch.sbb.polarion.extension.generic` parent, and a React/Vite report UI served from the
`timesheet-app` webapp. It targets Polarion 2606, Tomcat 11 and Jakarta EE 11.

Most traps of this repository are invisible in a diff. The rules below are the ones a review has to
carry; `CLAUDE.md` holds the full picture of the architecture.

## Style of a review comment

Be direct and concise. No preamble, no praise. One idea per sentence. Never use an em-dash.

## Java, `src/main/java/**`

- Everything is on `jakarta.*`. A `javax.*` EE import fails the build through
  `polarion-compatibility-maven-plugin`, which reproduces Polarion 2606's own gate. Flag one even
  when the code compiles locally.
- `Require-Bundle` is generated from the `maven-jar-plugin.*` properties of the generic parent. Flag
  any attempt to hardcode it in `META-INF/MANIFEST.MF`, which keeps only `Bundle-Name`,
  `Export-Package` and `Support-Email`.
- `docs/openapi.json` is regenerated on every build and CI fails when the build changes it. A
  changed REST signature has to arrive with the regenerated file.
- Report parameters reach a Polarion Lucene query. A value goes in as a quoted term
  (`TimesheetReportManager.term`), never as it is. `util/RequestValidator` bounds a request, and the
  controller checks that each user and the scope exist. No regular expression filters characters.

## Java tests, `src/test/java/**`

- Do not assert log output. A behavior is pinned through what it changes, not through the logger.
- `*SystemTest.java` talks to a running Polarion. Surefire excludes it by default and the
  `system-tests` profile includes only those, so CI never runs them.

## UI, `ui/src/**`

- The report renders in an iframe inside a Live Report column, about 690px wide. A change that
  assumes more width is a page-layout change, not a code one.
- The report tables need both `table-layout: fixed` and `width: 0`. A fixed table is never narrower
  than its columns, so it comes out at their sum. `auto` or `max-content` lets the browser size the
  columns per block.
- `useIframeAutoHeight` must keep measuring the picker popups. They are `position: fixed` portals on
  `<body>`, so they add nothing to `body.scrollHeight` and the iframe would cut the option list off.
  Measure the popups only, never a full-viewport overlay.
- The height message is addressed to `window.location.origin`, and the widget listener answers its
  own frame only. Neither side goes back to `'*'`.
- Server HTML written into the DOM goes through `sanitizeWorkItemHtml` first.
- `exportPdf` imports `jspdf-autotable/es` on purpose. The CommonJS entry resolves to the module
  namespace under the browser-mode test transform.
- `autoTable` applies `columnStyles` to body cells only. A per-column width that must reach the head
  and foot rows belongs in `didParseCell`.
- No bundled font. `GenericUiServlet` does not serve `.ttf` and Polarion's CSP blocks `data:` fonts,
  so a web font would have to be a served woff2.

## UI tests, `ui/test/**` and `ui/e2e/**`

- A test that renders the report must pin the clock, with `vi.useFakeTimers({ toFake: ['Date'] })`
  or `page.clock.setFixedTime`. The period defaults to the current month, so a fixture in a fixed
  month stops rendering once the month rolls over.
- The visual references in `ui/test/expected` are pixel-locked to the pinned Playwright Docker
  image. Regenerate them with `npm run test:update:docker`, never by hand.
- A visual test that resizes the viewport or parks the pointer must run last in its file. One
  browser page runs the whole file, so both outlive the test.
- Coverage is gated at 100% on all four metrics.

## Build, `pom.xml`

- Build-log noise counts as an error here. `frontend-maven-plugin` labels everything npm and Vite
  write to stderr as `[ERROR]`, so the filters in `ui/.npmrc` and `vite.config.js` must stay narrow.
- Each suite has its own skip flag: `-DskipTests` for Java, `-Dui.tests.skip` for the UI unit tests,
  `-Dui.tests.e2e.skip` for Playwright.

## Workflows, `.github/workflows/**`

- Every action is pinned by full commit SHA with a version comment, never a floating tag. The
  repository enforces this.
- Pass `github.head_ref` and `github.base_ref` through `env`, never inline in a `run` block.
- A checkout carries no credential: `persist-credentials: false`, and a token reaches the one step
  that pushes.
- The publish job runs on a `v*` tag without an approval: no environment gates it, on purpose since
  0.2.0. Do not ask for one back.

## Documentation, `**/*.md`

- No em-dashes. American spelling. Active voice, one idea per sentence.
- `README.md` is converted to the About page shown inside Polarion. It carries what an administrator
  needs and nothing that concerns only maintainers.
