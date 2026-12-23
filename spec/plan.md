# Implementation Plan: Jira/Confluence Automation

**Status:** Provisional roadmap — implementation is blocked pending the
prerequisite gate.

**Inputs:** [Constitution](./constitution.md),
[specification](./specification.md), and
[clarification review](./clarify.md).

The specification now identifies a draft first automation: creating a Jira
issue from a form. Roles and the integration method remain undecided. This plan
therefore describes phases and gates, not an approved implementation design.

## Prerequisite Gate — Resolve and Approve the MVP

1. Confirm the selected Jira issue-creation draft, including its users, trigger,
   inputs, target resources, side effects, results, exclusions, and acceptance
   tests.
2. Resolve the P0 questions in the clarification review: ownership and roles;
   deployment and supported sites; user authentication and authorization;
   integration identity and permissions; trigger and approval model; and exact
   technology versions.
3. Agree on the workflow-specific P1 decisions needed for design, including
   validation, action confirmation, partial results, retries, audit, data
   retention, security, and accessibility.
4. Update and obtain approval for the specification, acceptance-test matrix,
   implementation design, and remaining release decisions.

**Gate — Ready for implementation:** An owner approves an
implementation-ready specification for the first workflow, all P0 blockers
are resolved, and required access to a safe test environment is available.
Do not begin implementation until this gate passes.

## Phase 1 — Backend Setup

**Depends on:** The prerequisite gate.

1. Initialize the Node.js/Express backend using approved exact versions and a
   dependency lockfile. Create an API skeleton without implementing unapproved
   features.
2. Configure PostgreSQL 15 in Docker Compose with the approved pinned image;
   document setup, environment variables, and local start/stop commands without
   committing secrets.
3. Establish database migrations, parameterized access, and development/test
   configuration. Define which data must persist before creating its schema.
4. Configure backend linting, formatting, test commands, and service startup
   checks; document how to run them locally.

**Milestone 1 — Backend foundation:** A developer can start the API and
database, apply migrations, and run the backend checks successfully.

## Phase 2 — Frontend Setup

**Depends on:** Milestone 1.

1. Initialize the React 18/Vite frontend with approved exact versions and a
   dependency lockfile.
2. Create an accessible UI shell and routing for the approved application
   structure, without inventing feature workflows.
3. Configure the frontend API boundary and local development connection to the
   backend; do not expose integration credentials to the browser.
4. Configure frontend linting, formatting, test commands, and basic shell and
   routing checks. Document local startup and testing.

**Milestone 2 — Frontend foundation:** The UI shell starts, its approved routes
are reachable, and frontend checks pass.

## Phase 3 — Feature Implementation

**Depends on:** Milestone 2 and an approved specification for each feature.

1. Implement approved authentication, session handling, and per-operation and
   per-resource authorization. Ensure shared integration credentials cannot
   grant users broader access.
2. Implement the approved Jira/Confluence connection and credential lifecycle
   behind the backend integration boundary, with least-privilege permissions
   and safe operational logging.
3. Implement one approved automation at a time as a vertical slice: its
   accessible React flow, backend execution path, input validation, target
   selection, action scope, and approved confirmation rules.
4. For each feature, implement and test the agreed success, failure, partial,
   and uncertain outcomes, including duplicate-prevention and retry behavior.
   Do not silently retry potentially duplicating changes.
5. Add focused tests and demonstrate each feature in a controlled test
   environment against its acceptance criteria before starting the next.

**Milestone 3 — Approved features demonstrated:** Each selected feature has
passed its own acceptance cases, including relevant authorization and failure
scenarios.

## Phase 4 — Integration and Testing

**Depends on:** Milestone 3 and resolution of all P1 decisions applicable to
the release.

1. Integrate and test the frontend, backend, database, and approved external
   connections together in a controlled environment.
2. Run the agreed end-to-end acceptance matrix for permissions, validation,
   outcome reporting, and credential exposure against the defined test
   population (SC-001 through SC-005).
3. Complete accessibility, supported-browser, security, and resilience checks
   against the approved standards and operational targets.
4. Verify approved deployment configuration, secret provisioning, migration
   procedure, monitoring, backup and restore, and incident/recovery guidance.
5. Review data retention and deletion, run history, logging, and documentation
   against the approved policies.
6. Obtain product and operational approval; record unresolved risks and defer
   any additional automations to separately approved specifications.

**Milestone 4 — Release candidate:** The approved acceptance and operational
checks pass, known risks are dispositioned, and the designated owners approve
release.

## Requirements Traceability

| Requirement | Primary phases |
|---|---|
| FR-001, FR-004, FR-005: workflow, scope, validation | Prerequisite gate, 3, 4 |
| FR-002, FR-003, FR-012: identity, authorization, least privilege | Prerequisite gate, 3, 4 |
| FR-006, FR-007: results, retries and idempotency | Prerequisite gate, 3, 4 |
| FR-008, FR-009, FR-011: credentials, logs and data protection | Prerequisite gate, 1, 2, 3, 4 |
| FR-010: accessible interface | Prerequisite gate, 2, 3, 4 |
| SC-001 through SC-005: acceptance outcomes | Prerequisite gate, 3, 4 |

## Dependencies and Risks

- Product owners must confirm the selected first workflow and approve its scope
  and acceptance criteria.
- Administrators must provide an appropriate Jira/Confluence test environment,
  permissions, and a supported integration method.
- The identity model must support checking each user's access to each target;
  a broad service account alone is not sufficient.
- Timeouts after external writes can leave outcomes unknown; workflow-specific
  reconciliation must be agreed before implementation.
- No timeline is estimated until the MVP scope, team capacity, and operational
  constraints are known.
