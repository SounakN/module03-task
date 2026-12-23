# Jira/Confluence Automation Constitution

## Project

**Name:** Jira/Confluence Automation

**Purpose:** Build maintainable automation for Jira and Confluence through a web
application.

**Target users:** People authorized to use the organization's Jira and
Confluence systems. Specific user roles and workflows must be defined in feature
specifications.

Feature specifications must define the users, workflows, permissions, and
acceptance criteria before implementation.

## Technology Versions

- Frontend: React 18; exact React and Vite versions are not yet selected.
- Backend: Node.js and Express; exact project versions are not yet selected.
  Node.js 26.15.1 and Express 5.3.0 were observed in the development environment,
  but are not yet approved as project requirements.
- Database: PostgreSQL 15, run locally through Docker; the exact image version
  is not yet selected.
- Select and document exact versions before implementation; record installed
  dependencies in lockfiles and pin the PostgreSQL image.
- Any change to this stack requires an explicit, documented decision.

## Folder Structure

- `frontend/src/features/`: React feature-specific components and logic.
- `frontend/src/components/`: reusable UI components.
- `frontend/src/api/`: backend API client code.
- `frontend/src/tests/`: frontend tests.
- `backend/src/`: backend code organized by feature or responsibility.
- `backend/migrations/`: versioned database migrations.
- `backend/tests/`: backend tests.
- `tests/`: cross-application end-to-end and accessibility tests.
- `infrastructure/`: deployment configuration.
- `docker-compose.yml`: local service configuration.

## Coding Standards

- Use PascalCase for React component names and component files, camelCase for
  variables and functions, and `use`-prefixed camelCase for custom hooks.
- Use consistent, descriptive names for other files and folders; keep related
  feature code together and shared code separate.
- Keep modules focused, validate inputs at boundaries, and handle errors
  explicitly.
- Place tests in the relevant test directory and name them after the behavior or
  module they cover.

## Principles

### 1. User Control and Safety

- Define the intended Jira or Confluence operation and its scope clearly.
- Require authorization for every operation; do not assume all users have the
  same permissions.
- Make changes to external systems explicit and report their outcomes. Do not
  silently retry operations that could create duplicate or unintended changes.

### 2. Secure Integration

- Keep Jira, Confluence, database, and application credentials on the backend
  or in an appropriate secret store; never commit them or expose them to the
  browser.
- Use least-privilege access, validate inputs, and protect sensitive data in
  transit and at rest.
- Log operational events and errors without recording credentials or unnecessary
  Jira and Confluence content.

### 3. Clear Boundaries and Reliable Data

- Keep UI concerns in the frontend and integration, authorization, and business
  logic in the backend.
- Use versioned database migrations and parameterized database access.
- Surface external API failures and partial results clearly; define retry and
  idempotency behavior for each automation.

### 4. Quality and Accessibility

- Add focused tests for new behavior and relevant failure cases, including
  integration boundaries and authorization.
- Keep workflows keyboard accessible, use semantic UI, and provide clear loading,
  success, and error states.
- Keep setup and operational documentation current with implementation changes.

### 5. Incremental, Spec-Driven Delivery

- Resolve material ambiguities before implementation, including the target
  Jira/Confluence deployment and integration permissions.
- Translate approved specifications into an implementation plan and small,
  verifiable tasks.
- Prefer the simplest solution that satisfies the specification; avoid
  unrequested features and document significant deviations.

## Governance

All feature specifications, plans, implementation, and reviews must follow this
constitution. Changes to these principles or the technology stack require
documented approval and corresponding updates to affected project artifacts.
