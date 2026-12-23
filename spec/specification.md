# Feature Specification: Jira/Confluence Automation

**Feature Branch**: Not assigned

**Created**: 2026-12-23

**Status**: Draft — first workflow selected; implementation blocked on
integration, access, and remaining design decisions

**Input**: Build a Jira/Confluence automation web application using the stack
and principles in [constitution.md](./constitution.md).

**Launcher prototype:** The user subsequently selected Jira Cloud redirects
for both issue creation and tracking. The current launcher accepts a Jira Cloud
site URL and links to Jira; issue creation, tracking, sign-in, and permissions
remain in Jira. It does not implement the in-app form or other broader
requirements below. Those requirements and the implementation gate remain
open pending a specification update and approval.

## Scope and Clarifications

The application is intended for people authorized to use an organization's Jira
and Confluence systems. The selected first workflow is creating a Jira issue
from a form. The requester is the initial intended user; additional roles and
access rules remain undefined. Workflow details below are a draft for
confirmation, not approval to implement.

**In scope for specification**: access control, interaction with authorized
Jira/Confluence operations, clear outcomes, error handling, and safe handling
of credentials and data.

**Not yet defined**: the Jira deployment and project, specific permissions,
additional workflows, and whether other automations run on a schedule or in
response to events. No integration deployment is approved by this document.

### First Workflow — Create a Jira Issue

- **Goal and user**: The requester, subject to the approved access rules,
  creates a Jira issue without leaving the application.
- **Trigger**: The user manually submits an issue-creation form.
- **Proposed inputs**: Target Jira project, issue type, summary, and any
  additional fields required for that project and issue type. The exact fields
  and how they are selected require confirmation.
- **Target and side effect**: Create one issue in the selected authorized Jira
  project. The target Jira site and allowed projects remain to be decided.
- **Result**: On confirmed success, show the issue key and a link. On rejection,
  show an error; if the outcome is uncertain, make that uncertainty clear and
  do not silently retry.
- **Exclusions for this first workflow**: Editing existing issues, bulk
  creation, scheduled creation, and creating or modifying Confluence pages.
  These exclusions do not decide the scope of later features.
- **Open decisions**: Authentication and authorization, exact field
  requirements, confirmation behavior, duplicate handling, and safe recovery
  from an uncertain result remain subject to T002–T005 and approval.

## User Scenarios & Testing

The priorities below are provisional. Each scenario must be refined for a
specific approved automation before it can become an implementation-ready
feature.

### User Story 1 - Create a Jira Issue (Priority: P1)

An authorized user enters issue details and submits the form. The application
identifies the intended action and project before creating the issue and
reports the outcome.

**Why this priority**: An authorized, understandable operation is the core
value of the application.

**Independent test**: With a controlled Jira test project and authorized test
account, submit valid issue details and verify the resulting issue and the
displayed key and link.

**Acceptance scenarios**:

1. **Given** a user authorized to create issues in a test project, **When** the
   user submits valid issue details, **Then** one issue is created in that
   project and its key and link are displayed.
2. **Given** issue details ready to submit, **When** the user initiates
   creation, **Then** the application makes the intended action and target
   project explicit before creating the issue.
3. **Given** invalid or incomplete inputs, **When** the user submits them,
   **Then** the application explains the problem and creates no issue.
4. **Given** a user without permission to create an issue in the selected
   project, **When** they attempt submission, **Then** access is denied and no
   issue is created.
5. **Given** a timeout after Jira may have received the request, **When** the
   outcome is unknown, **Then** the application reports uncertainty and does
   not silently retry.

### User Story 2 - Protect Access and Credentials (Priority: P1)

A user can access only operations and resources they are authorized to use.
Integration credentials remain protected from the browser and unauthorized
users.

**Why this priority**: Automation must not broaden access to organizational
data or expose credentials.

**Independent test**: Attempt the same approved operation with authorized and
unauthorized test identities and inspect responses and logs for secrets.

**Acceptance scenarios**:

1. **Given** a user without permission for an operation or target,
   **When** they attempt it, **Then** access is denied and no external change
   is made.
2. **Given** an integration credential, **When** a user interacts with the
   application, **Then** that credential is not sent to the browser or exposed
   in logs.

### User Story 3 - Understand Failures and Partial Results (Priority: P2)

A user can distinguish a successful operation from a failure or partial result
and understand what happened without exposing sensitive information.

**Why this priority**: External services may reject requests or fail after
processing some work.

**Independent test**: Simulate an external failure and, where an approved
workflow supports multiple actions, a partial result. Verify the reported
outcomes and any workflow-specific retry behavior.

**Acceptance scenarios**:

1. **Given** an external service rejects a request, **When** the operation
   completes, **Then** the application reports the failure rather than
   presenting it as successful.
2. **Given** only some actions in a multi-action workflow succeed, **When**
   results are available, **Then** the application distinguishes successful,
   failed, and unknown outcomes.
3. **Given** an outcome is uncertain, **When** retrying could repeat a change,
   **Then** the application does not silently retry that change.

### Edge Cases

- The user's access is revoked between starting an operation and its execution.
- A Jira or Confluence resource is missing or inaccessible.
- An external service times out after possibly applying a change.
- A rate limit or service outage prevents completion.
- An automation includes several actions and only some complete.
- A user submits the same operation more than once.
- A credential expires or an integration is not configured.

Each approved workflow must define how these cases apply and how users can
recover, including any safe retry or duplicate-prevention behavior.

## Requirements

### Functional Requirements

- **FR-001**: The application MUST present approved automations and collect
  their required inputs. [NEEDS CLARIFICATION: automation list and inputs]
- **FR-002**: The application MUST authenticate users using an approved
  mechanism. [NEEDS CLARIFICATION: identity provider and authentication method]
- **FR-003**: The application MUST authorize every operation and target
  resource before execution. [NEEDS CLARIFICATION: roles and permission model]
- **FR-004**: The application MUST identify the intended action and scope
  before changing an external system.
- **FR-005**: The application MUST validate inputs and reject invalid requests
  without performing the requested external operation.
- **FR-006**: The application MUST communicate success, failure, and, where
  relevant, partial or uncertain outcomes.
- **FR-007**: Each workflow MUST define safe retry and idempotency behavior;
  potentially duplicating changes MUST NOT be retried silently.
- **FR-008**: Jira and Confluence credentials MUST remain on the backend or in
  an appropriate secret store and MUST NOT be exposed to the browser or
  committed to the repository.
- **FR-009**: Operational events and errors MUST be recorded without
  credentials or unnecessary Jira/Confluence content. [NEEDS CLARIFICATION:
  event details, access, and retention]
- **FR-010**: The user interface MUST support keyboard operation, semantic
  controls, and clear loading, success, and error states.
- **FR-011**: Data MUST be protected in transit and at rest; database changes
  MUST use versioned migrations and parameterized access.
- **FR-012**: Jira/Confluence access MUST follow least privilege and the
  selected integration's authorization rules. [NEEDS CLARIFICATION: Cloud or
  Data Center, connection method, and delegated or service-account access]

### Key Entities

These are conceptual entities, not a prescribed database schema.

- **User**: A person authorized to use the application, with permissions to be
  defined.
- **Integration connection**: The configuration and protected credentials
  needed to access an approved Jira or Confluence deployment.
- **Automation**: An approved operation with defined inputs, scope, permissions,
  and outcome.
- **Operation result**: The outcome of an automation request, including any
  known failure or partial result.
- **Operational event**: A security-conscious record of relevant activity or
  errors, subject to a retention policy yet to be defined.

## Success Criteria

### Measurable Outcomes

- **SC-001**: In acceptance tests, 100% of unauthorized operation attempts are
  denied without the requested external change.
- **SC-002**: In acceptance tests, 100% of invalid submissions result in
  actionable feedback and no requested external change.
- **SC-003**: In simulated success, failure, and partial-result cases, 100% of
  tested outcomes are reported according to the approved workflow.
- **SC-004**: Credential-exposure checks find no integration credentials in
  browser responses, committed files, or application logs.
- **SC-005**: Every approved automation has independently testable acceptance
  scenarios and documented permissions, retry behavior, and failure handling.

## Assumptions and Dependencies

- Users have appropriate organizational access to the relevant Jira or
  Confluence resources.
- The selected deployment exposes supported integration interfaces.
- The constitution specifies React 18 with Vite, Node.js with Express, and
  PostgreSQL 15 via Docker; exact versions remain to be selected.
- No additional user roles or workflows, content retention period, or external
  integration permissions are assumed beyond the draft workflow above.

## Open Decisions

1. What are the target users and their roles?
2. Which additional Jira and Confluence workflows are required, and which
   actions may each role perform? Confirm the proposed inputs and exclusions
   for the first workflow.
3. Is the target Jira/Confluence Cloud or Data Center, and how will the
   application connect and authenticate?
4. How are application users authenticated, and how are their permissions
   mapped to external resources?
5. Are automations interactive, scheduled, or event-driven? What confirmation
   is required for changes?
6. What operation history, logging, and retention rules are required?
7. What are the expected usage levels, availability, and response-time targets?
8. Which exact dependency and PostgreSQL image versions are approved?
