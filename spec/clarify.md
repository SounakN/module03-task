# Specification Clarification Review

**Reviewed:** [constitution.md](./constitution.md) and
[specification.md](./specification.md)

**Assessment:** The documents establish useful safeguards, but do not yet
define a deliverable Jira/Confluence automation. Resolve the P0 questions before
planning or implementing a feature. P1 items must be resolved before releasing
the affected functionality; P2 items can be agreed during planning.

**Status note:** This is the original review snapshot. The specification now
selects a draft Jira issue-creation workflow; its details and the remaining P0
decisions still require approval.

## Contradictions and Tensions

There are no clear direct contradictions between the two documents. The
following tensions need clarification:

1. **Interactive flow versus unknown execution mode (P0).** User Story 1
   assumes a person selects and submits an automation, but Scope and Open
   Decision 5 leave scheduled and event-driven execution open. Does the MVP
   include a manual interface only, or also unattended execution? For
   unattended runs, who approves the action and what identity authorizes it?
2. **Resource authorization versus integration identity (P0).** FR-003 requires
   per-user, per-resource authorization; FR-012 leaves delegated versus shared
   service-account access undecided. How will the application verify the
   initiating user's actual resource permissions when a shared identity has
   broader access, particularly for background runs?
3. **Independent stories versus shared prerequisites (P1).** The scenarios are
   described as independently testable, yet User Story 1 depends on the
   authentication, authorization, and integration setup described in other
   stories. What minimum vertical slice and test fixtures make each story
   independently demonstrable?
4. **No external change versus uncertain results (P1).** FR-005 and SC-002
   require invalid input to cause no external change; User Story 3 permits
   partial and unknown outcomes. Is validation required for the entire batch
   before *any* write? How are failures discovered only by Jira/Confluence
   distinguished from invalid input rejected locally?
5. **Explicit action before changes versus consent (P1).** FR-004 requires
   action and scope to be identified before a change, but does not state
   whether users must explicitly confirm, whether confirmation expires, or
   whether displaying a scope is sufficient. Define this for manual and any
   unattended execution.

## P0 — Product and Integration Blockers

1. **Target users and ownership.** Which personas use the product, who owns
   each integration and automation, and which actions may each persona
   perform? Are administrators, operators, and read-only users distinct?
2. **First deliverable and scope.** Which exact Jira and/or Confluence
   automations are required for the MVP? For each, specify the user goal,
   triggering action, inputs, target resources, external changes, output, and
   exclusions. Must the first release support both products?
3. **Deployment and compatibility.** Are Jira and Confluence Cloud, Data
   Center, or a mixture? Which deployment versions, sites, projects, and
   spaces must be supported? Can users connect more than one organization or
   site?
4. **Identity and authentication.** How do users sign in, sign out, recover
   access, and establish sessions? Is organizational SSO required? What
   happens when a session expires or a user is deactivated?
5. **Authorization source and granularity.** Which system is authoritative
   for application and resource permissions? Define roles, per-operation and
   per-resource rules, tenant boundaries, revocation behavior, and whether
   permission is checked again immediately before each external action.
6. **Integration authentication and setup.** What connection method and
   credentials are supported, who provisions and approves them, and are they
   per user or shared? Define permission scopes, storage, rotation, expiry,
   revocation, and handling of a disconnected integration.
7. **Approval and trigger model.** Who defines and approves an automation,
   who can run it, and how is it triggered? If scheduled or event-driven
   execution is in scope, define approval, execution identity, reauthorization,
   and what happens when the original user's access is revoked.
8. **Version decisions.** The constitution selects React 18 and PostgreSQL 15
   but leaves exact versions of React, Vite, Node.js, Express, and the
   PostgreSQL image open. Which versions are approved and supported? Previously
   observed local versions are not project requirements.

## P1 — Behavior, Safety, and Release Criteria

9. **Operation contract.** For each automation, define required and optional
   fields, input formats and limits, defaults, source and destination,
   supported actions, expected external side effects, and validation rules.
10. **Scope selection and confirmation.** How are projects, spaces, issues,
    pages, and bulk targets selected and displayed? Is a preview or explicit
    confirmation required, and how are stale previews handled?
11. **Authorization failures.** Should nonexistent and unauthorized resources
    be distinguishable to users? What happens when access changes during a
    multi-step operation, or when some resources are permitted and others are
    not?
12. **Execution and status.** Are requests synchronous or background jobs?
    Define states, status visibility, timeouts, cancellation, progress,
    retention, and what users see after refresh or disconnection.
13. **Partial and uncertain outcomes.** Define per-item results, how to
    reconcile a timeout after a possible write, whether completed actions are
    compensated, and what guidance users receive when the outcome is unknown.
14. **Retries and duplicate submissions.** Define idempotency boundaries,
    duplicate detection, safe automatic retries, backoff and rate-limit
    handling. Can a user manually retry a failed or uncertain run, and with
    what confirmation?
15. **Concurrent changes.** What happens when multiple users or external
    processes change the same Jira issue or Confluence page during an
    automation? Define conflict detection and whether overwrites are allowed.
16. **Audit and operation history.** Which events and fields are required,
    including actor, target, time, action, result, and correlation ID? Who may
    view or export them? Define retention, deletion, tamper protections, and
    whether users need a run history separate from operational logs.
17. **Sensitive data and privacy.** What Jira/Confluence content or personal
    data may be read, cached, stored, displayed, or logged? Define data
    classification, minimization, retention, deletion, residency, and
    encryption and key-management requirements.
18. **Application security.** Define session lifetime, CSRF protections where
    applicable, access-token handling, validation and output encoding, request
    limits, dependency maintenance, and any organizational security standards.
19. **External API behavior.** Which API versions and permissions are
    supported? Define pagination, rate limits, unsupported or changing APIs,
    webhook verification if events are used, and behavior during outages.
20. **UI and accessibility.** Which browsers and devices are supported? What
    accessibility standard and verification method apply? Define navigation,
    input feedback, status updates, screen-reader announcements, and recovery
    flows for the selected automations.
21. **Performance and availability.** Define expected users, request and bulk
    sizes, response-time targets, availability, and capacity. Which operations
    may be asynchronous and how long can they remain pending?
22. **Acceptance coverage.** Define concrete acceptance cases and test data for
    every approved automation, role, target type, validation rule, and failure
    mode. Specify test environments, representative permission combinations,
    and who approves the results.
23. **Measurability of success criteria.** SC-001 through SC-003 say “100%”
    but do not define the test population or coverage; SC-004 does not define
    how credential exposure is checked. What exact cases, environments, and
    verification methods establish a pass?
24. **Operational deployment and recovery.** Where will the application run,
    and who operates it? Define environment separation, secrets provisioning,
    database backups and restore testing, migration rollback, monitoring,
    incident handling, and recovery expectations.
25. **Data model and lifecycle.** Which conceptual entities actually need to
    persist? Define ownership, relationships, uniqueness, lifecycle, retention,
    and deletion for users, connections, automations, results, and events.

## P2 — Planning and Conventions

26. **Repository and delivery boundaries.** Is the existing repository and
    skeleton the intended home for this project? Define ownership of the
    frontend, backend, worker processes if needed, infrastructure, and
    environment configuration.
27. **Coding conventions.** The constitution leaves non-component file and
    folder naming open. Choose conventions for backend modules, API contracts,
    tests, formatting, linting, and whether JavaScript or TypeScript is used.
28. **Local development.** Which services must Docker Compose start besides
    PostgreSQL? Define local setup, example configuration without secrets,
    migration and test commands, and integration test accounts or mocks.
29. **Change governance.** Who approves constitution and stack changes, and
    how are approved specifications, version decisions, and implementation
    changes reviewed and tracked?
30. **Dependencies and boundaries.** Identify the Jira/Confluence instances,
    administrative approvals, third-party access, and test environments
    required before work can begin. Confirm explicit exclusions and any
    external compliance obligations.

## Recommended Next Step

Agree on one concrete MVP workflow and answer P0 questions for that workflow.
Then update the specification with its roles, inputs, authorization,
side effects, failure cases, and testable acceptance criteria before creating
an implementation plan.
