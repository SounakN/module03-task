# QA Report: IssueLink Jira Cloud Launcher

**Date:** 2026-12-23  
**Scope:** Local React/Express launcher prototype, tested in Chrome and through
backend tests. This report records the checks performed during this session;
it is not a full release certification.

## Pages Visited

| Page | Result |
|---|---|
| Local application overview (`http://127.0.0.1:3001/`) | Loaded successfully. A full-page screenshot was displayed in the chat using Chrome DevTools. |
| Earlier local application build (`http://127.0.0.1:31781/`) | Loaded successfully during implementation and specification verification. This temporary server has since been stopped. |
| Jira create and issue-search destinations | Not visited. The generated addresses were inspected using a sample site, but no real Jira account or site was used. |

The application has one main page; the create and tracking shortcuts navigate
to Jira rather than to additional application pages.

## Interactive Tests Performed

| Element or flow | Result |
|---|---|
| Overview, headings, explanatory text, and shortcut cards | Visible in the page snapshot and screenshot. |
| Jira Cloud URL field and Continue button | A sample `https://example.atlassian.net` URL was entered and submitted successfully. |
| Create in Jira and View issues in Jira links | Both appeared after submission with the expected sample-site URLs. Destination behavior was not verified on a live Jira site. |
| Invalid URL feedback | An invalid site was rejected with an explanatory error during browser testing. Backend tests also cover invalid and unsafe URLs. |
| Editing the site after successful submission | Previously generated links disappeared when the site field was changed during implementation testing. |
| Keyboard interaction | Keyboard submission and tabbing from the site field to Continue and the first link worked in the tested browser. This was not a comprehensive accessibility audit. |
| Narrow viewport | A 375-pixel viewport check during implementation found no horizontal overflow in the reported page measurements. |
| Application API | The successful browser submission returned HTTP 200 from `POST /api/jira/links`. |
| Backend automated tests | `npm test` passed all 3 tests: link generation, invalid/unsafe site URLs, and malformed JSON. |
| Frontend build | `npm run build` passed. |
| Browser console | No errors or warnings were present during the latest successful flow and subsequent console check. |

## Bugs and Observations

| Finding | Severity | Status | Screenshot evidence |
|---|---|---|---|
| An unidentified resource returned HTTP 404 when Chrome DevTools first opened the app. A later navigation showed no console errors or warnings. | Undetermined: the resource and impact were not identified. | Unresolved; not diagnosed or confirmed as an application bug. | No screenshot of the error was captured. The main-page screenshot displayed earlier in chat does not document the 404. |

The broader specification is not implemented: the launcher does not provide an
in-app issue form, application authentication or authorization, Jira API
integration, or a database. This is a documented prototype limitation, not a
demonstrated failure of the redirect flow. See the
[specification checklist](../spec/checklist.md).

Invalid site submissions returned HTTP 400 and displayed an error; this was
expected validation behavior, not a defect.

**Screenshot availability:** Full-page screenshots of the overview were shown
in the chat during testing. They were not saved as files. An attempt to save a
new screenshot in this report's directory was denied by the MCP server's
configured workspace-root restriction.

## Changes and Fixes Applied

- During implementation, the site field was disabled while link preparation
  was in progress, and changing the field clears previously generated links.
  The latter behavior was verified in the browser.
- UI text colors were adjusted and the field was given an `aria-invalid` state
  for validation errors. A subsequent frontend build passed; full accessibility
  compliance was not assessed.
- These implementation changes are included in commit `37817fc`
  (`feat: add Jira Cloud launcher prototype`). They were preventative
  improvements; no specific previously observed defect was established for
  them.
- No fix was made for the unidentified 404. No application changes were made
  as part of this QA report.

## Current Status and Remaining Checks

The executed backend tests and frontend build passed, and the local launcher
flow passed the checks above. The earlier unidentified 404 remains unresolved;
not all possible application tests have been run. This does **not** establish
that Jira issue creation or tracking works end to end. Remaining checks include
opening both links with an authorized real Jira Cloud account, verifying Jira
sign-in and permissions, testing external failures, and conducting broader
browser and accessibility testing. The in-app workflow and security requirements
in the draft specification remain incomplete or unverified.
