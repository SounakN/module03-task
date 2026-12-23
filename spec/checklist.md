# Specification Implementation Checklist

**Reviewed:** [specification.md](./specification.md) against the current
React/Express launcher.

**Summary:** The redirect launcher works locally for preparing Jira Cloud
links. It is not the in-app issue-creation and authorization system described
by the broader draft specification. The specification itself notes this
prototype distinction.

## Verification Performed

- Backend: `npm test` in `backend` — **3 tests passed**. These check generated
  links, invalid/unsafe site URLs, and malformed JSON.
- Frontend: `npm run build` in `frontend` — **passed**.
- Browser: with the built frontend served locally, a test site produced the
  expected create and issue-search link addresses; an invalid site produced an
  error. Keyboard submission and tabbing from the site field to the Continue
  button and first link worked in the tested browser.
- No real Jira site, Jira login, issue creation, tracking, permissions, external
  failure, database, or deployed environment was tested. The generated link
  addresses were inspected but not followed to a live Jira account.
- Evidence: [backend API](../backend/src/app.js),
  [backend tests](../backend/tests/jira-links.test.js),
  [frontend](../frontend/src/App.jsx), and [setup documentation](../README.md).

**Legend:** “Partial” means only a narrower launcher behavior exists or was
tested. “Not verified” is not a pass.

## Functional Requirements

| Requirement | Implemented? | Does it work? | Evidence and gap |
|---|---|---|---|
| FR-001 — Present approved automations and collect required inputs | Partial | Launcher links work locally; full requirement not verified. | The UI offers create/tracking links and collects a site URL, but has no approved-automation access model or issue-detail form. |
| FR-002 — Authenticate application users | No | Not applicable to the local launcher; requirement not met. | No application sign-in or session exists. Jira sign-in is delegated to Jira and was not tested. |
| FR-003 — Authorize every operation and target | No | Not verified; requirement not met. | The launcher checks URL format, not a user's Jira permissions. It makes no Jira API calls. |
| FR-004 — Identify action and scope before external changes | Partial | Link labels identify the action and entered site; full requirement not verified. | The launcher does not select or display a Jira project, create an issue, or control Jira's subsequent flow. |
| FR-005 — Validate inputs and reject invalid requests | Partial | Invalid launcher site URLs return an error in tests and the browser. | Issue fields and issue-creation requests are not implemented or validated by the launcher. |
| FR-006 — Communicate success, failure, partial or uncertain outcomes | Partial | Link preparation success and invalid-site errors were observed. | The launcher does not create issues or receive Jira operation outcomes. |
| FR-007 — Define safe retry and idempotency behavior | Partial | No automatic Jira write or retry exists in the launcher. | The specified issue-creation workflow, duplicate handling, and uncertain-write recovery are not implemented or tested. |
| FR-008 — Protect integration credentials | Partial | The launcher does not accept or store Jira credentials. | There is no credential-based integration or secret-store lifecycle to verify; no comprehensive credential-exposure audit was performed. |
| FR-009 — Record safe operational events and errors | No | Not verified; requirement not met. | Startup is logged, but the specified event/error logging, redaction, access, and retention are not implemented. |
| FR-010 — Keyboard, semantic controls, and UI states | Partial | Basic keyboard navigation, validation error, and success state worked in one browser. | Loading state and semantic controls exist in code; full accessibility and assistive-technology testing were not performed. |
| FR-011 — Protect data in transit and at rest; use migrations and parameterized access | No | Requirement not met for the broader system. | Local application traffic uses HTTP; generated Jira links use HTTPS. There is no application database, migration system, or at-rest protection implementation. |
| FR-012 — Least-privilege Jira/Confluence access | Partial | Not verified against Jira or Confluence. | The launcher requests no Jira API permissions and delegates navigation and access to Jira; there is no application integration authorization to assess. |

## User Story Acceptance Scenarios

| Scenario | Implemented? | Verification |
|---|---|---|
| Story 1.1 — Create one issue and show its key and link | No | The launcher links to Jira; no issue was created or result returned to the app. |
| Story 1.2 — Show action and target project before creation | Partial | The action and Jira site are shown; the app does not collect or show a target project. |
| Story 1.3 — Reject invalid issue inputs without creation | No | Invalid *site URLs* were tested; there is no in-app issue form or issue-input validation. |
| Story 1.4 — Deny an unauthorized project operation | No | The application does not check project permissions; no Jira permission test was performed. |
| Story 1.5 — Report an uncertain creation result without silent retry | No | The application does not send creation requests or receive their outcomes; it does not automatically retry Jira writes. |
| Story 2.1 — Deny an unauthorized operation or target | No | No application authorization is implemented or verified. |
| Story 2.2 — Keep integration credentials out of browser and logs | Partial | The launcher does not collect integration credentials; no credential-based integration or comprehensive exposure test exists. |
| Story 3.1 — Report external rejection | No | Jira operation errors are not received by the launcher. |
| Story 3.2 — Distinguish partial results | No | No multi-action workflow or partial-result reporting exists. |
| Story 3.3 — Avoid silently retrying an uncertain change | Partial | The launcher performs no Jira writes or retries; uncertain write handling is not implemented. |

## Success Criteria

| Criterion | Result | Reason |
|---|---|---|
| SC-001 — Unauthorized attempts denied | Not met / not tested | Application authorization and a Jira permission test are absent. |
| SC-002 — Invalid submissions rejected | Not met / partially tested | Invalid site URLs are rejected; issue-form submissions do not exist. |
| SC-003 — Success, failure, and partial outcomes reported | Not met / not tested | Jira operation outcomes are not collected or simulated. |
| SC-004 — No credential exposure | Not verified | The launcher does not handle integration credentials, but no comprehensive browser, repository, and log exposure checks were run. |
| SC-005 — Each approved automation has acceptance and permission/retry documentation | Not met | The first workflow is a draft with unresolved permissions, retry behavior, and approval; no completed automation exists. |

## First Workflow and Prototype Scope

- The selected draft workflow calls for an in-app issue form with project,
  issue type, summary, and required fields. **Not implemented.**
- The implemented prototype instead prepares links to Jira's create and issue
  search pages. **Locally verified as link generation only.**
- The launcher supports standard `https://<site>.atlassian.net` URLs, not
  custom domains. Actual destination behavior and Jira permissions require a
  live, authorized Jira test.
- User roles, integration method, confirmation, duplicate handling, retention,
  and deployment remain open decisions; do not treat this checklist as
  approval of the broader specification.
