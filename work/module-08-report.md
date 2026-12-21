# Module 08 Completion Report

## Tracked Files
.gitignore
README.md
calculator.py
main.py
project_spec.md

## Spec Commit History
c9c74e8 Commiting change

## project_spec.md Contents
# Java Interview Automation Platform - Technical Specification

## 1. Purpose

Build a cloud-hosted interview automation platform for a 5-person interviewing team that evaluates candidates for Java test automation roles. The product will reduce manual interview coordination and produce consistent, reviewable assessments for Java 8, core Java/JVM, object-oriented design and SOLID principles, design patterns, test automation, debugging, and code review.

The MVP must be delivered in 2-4 weeks and prioritize:

1. Question bank and interview randomization
2. AI-assisted rubric scoring
3. Human review and hiring recommendations
4. Exportable PDF reports

## 2. Confirmed Requirements

### 2.1 Users

- Interviewers
- Recruiters
- Hiring managers
- Administrators

Candidate-facing experiences are required, but the user selected email-link entry for candidates rather than candidate account creation.

### 2.2 Interview Formats

- Structured text/MCQ
- Live or recorded voice
- Screen and coding challenges
- Portfolio or project review
- Video interview

The MVP may implement text, coding, portfolio review, and AI-assisted evaluation before live video and voice workflows.

### 2.3 Candidate Experience

- An administrator or recruiter creates an interview and sends the candidate a unique link.
- Links must expire and be usable only for the intended candidate.
- Candidates can complete timed sections.
- Candidates can submit an appeal or request a review.
- Explicit consent is required before recording or processing candidate data.
- Video and/or audio recording is supported and must be disabled until consent is confirmed.

### 2.4 Topic Coverage

- Java 8 language features
- Core Java and JVM
- OOP and SOLID
- Design patterns
- Test automation frameworks
- Debugging and code review

### 2.5 Evaluation

- Use approved, skill-specific rubrics.
- Use OpenAI for AI-assisted first-pass scoring.
- Require human approval before final scores or recommendations are visible to hiring stakeholders.
- Produce:
  - Per-topic scores
  - Written strengths and gaps
  - Hiring recommendation
  - Code review summary
  - Transcript
  - Candidate comparison report
  - Exportable PDF/report

### 2.6 Integrity and Consent

- Timed sections
- Identity verification
- Full-screen/tab monitoring
- Code snapshot/version history
- Explicit candidate consent

### 2.7 Data and Privacy

- Preferred deployment: Cloud/SaaS
- Data residency: India
- Internal authentication: email and password
- ATS integration: none in the MVP
- Candidate, response, score, and recording retention: 30 days
- Delete candidate recordings and interview artifacts when retention expires
- Do not use candidate data to train an external model

### 2.8 Platforms

- Preferred stack: Python/FastAPI + React
- AI integration: OpenAI API through a provider abstraction
- Browsers: Chrome, Edge, Firefox, and Safari
- Accessibility: keyboard navigation, captions, screen-reader support, accessible reports, and visible focus states

## 3. MVP Scope

### 3.1 In Scope

- Secure invite creation and unique candidate links
- Candidate profile and consent capture
- Question-bank management
- Randomized interview creation using topic and difficulty rules
- Text/MCQ and coding challenge delivery
- Timed sections
- Candidate submission and identity confirmation
- Code snapshot/version history
- AI-assisted rubric scoring with human approval
- Strength, gap, transcript, and code-review summaries
- Interviewer score review and recommendation
- Candidate appeal/review workflow
- PDF report generation
- Role-based access control
- Audit logging
- Recording consent and recording lifecycle

### 3.2 MVP Implementation Order

1. Authentication, roles, candidates, and unique interview links
2. Question bank, rubrics, randomization, and interview configuration
3. Candidate interview submission workflow
4. OpenAI rubric evaluation and human approval
5. Candidate comparison and PDF report export
6. Appeal workflow and basic recording support
7. Optional live-session and sandbox integrations if MVP capacity permits

### 3.3 Deferred or Optional

- ATS integrations
- Full browser lockdown
- Advanced full-screen/tab enforcement
- Live proctoring review
- Automated identity-document verification
- Candidate self-registration
- Long-term analytics dashboards
- Training or fine-tuning on candidate data

## 4. Functional Requirements

### FR-1: Interview Configuration

Authorized recruiters or administrators shall create an interview template containing topics, question counts, difficulty mix, time limits, and rubric weights.

### FR-2: Randomized Question Selection

The system shall select questions from approved records using configured constraints, excluding duplicate questions and unpublished content.

### FR-3: Candidate Invite

Recruiters shall generate a unique candidate link, optional expiry time, and consent statement. The link shall contain no reusable credentials.

### FR-4: Candidate Response Capture

The system shall accept text, multiple-choice, portfolio links, code responses, and optional transcripts or recordings.

### FR-5: Timed Assessment

The system shall enforce configured section and question limits. Submission rules shall handle expiry, refresh, and interrupted network conditions.

### FR-6: Code Integrity

For coding activities, the system shall retain timestamps and snapshots for submissions and code changes. Stored source shall support human review but must not be automatically interpreted as a final score.

### FR-7: AI-Assisted Evaluation

The system shall send a prompt containing the rubric, question, approved reference answer or expected outcomes, and candidate response to the configured OpenAI model. AI output shall include:

- Criterion-level scores
- Evidence excerpts
- Confidence
- Strengths
- Gaps
- Potential bias or ambiguity flags

AI output shall never be automatically treated as a final hiring decision.

### FR-8: Human Review

Interviewers shall compare AI evidence against candidate responses, adjust scores, and add reviewer comments. Final scores and recommendations shall require an explicit approval action.

### FR-9: Appeal Workflow

Candidates shall be able to submit a single text appeal within the displayed review window. An assigned reviewer shall accept, reject, or modify the appeal and publish a decision.

### FR-10: Reports

The system shall generate role-specific PDF reports containing candidate identity, interview configuration, topic scores, evidence, strengths, gaps, code summary, human comments, and final recommendation.

### FR-11: Recording Lifecycle

The system shall record only after explicit consent, allow recording status to be verified, encrypt stored media, and purge it when the 30-day retention period expires.

### FR-12: Audit

The system shall record administrative changes, candidate submissions, consent, AI evaluations, score edits, approvals, exports, appeals, and deletions.

## 5. Proposed Architecture

### 5.1 Components

- React web application
- FastAPI backend
- PostgreSQL transactional database
- Object storage for recordings and generated reports
- Redis or equivalent queue and cache
- Background worker for AI evaluation, transcript processing, PDF generation, and retention jobs
- OpenAI API integration behind a provider interface
- Secure video/voice provider, if media is enabled

### 5.2 Suggested Request Flow

1. Recruiter creates an interview template and candidate invite.
2. Backend validates role and creates a signed, short-lived candidate link.
3. Candidate signs consent and loads the randomized interview.
4. Browser posts answers, code snapshots, and media metadata to the backend.
5. Worker saves artifacts and invokes OpenAI for rubric scoring.
6. Interviewer reviews AI evidence and confirms or edits each criterion.
7. The system creates a final report and PDF.
8. Scheduled jobs enforce the 30-day retention policy.

### 5.3 High-Level Modules

```text
src/
  api/
  auth/
  candidates/
  interviews/
  question_bank/
  scoring/
  ai/
  media/
  reports/
  retention/
  audit/
  workers/
web/
```

## 6. Data Model

### Core Entities

- `User`: internal identity, role, active state
- `Candidate`: name, contact, consent records
- `InterviewTemplate`: topics, counts, limits, rubric configuration
- `Question`: prompt, type, topic, difficulty, reference answer, expected outcomes
- `Rubric`: criterion names, descriptions, scale, weight
- `Interview`: candidate, template, status, unique link metadata, timestamps
- `InterviewSection`: type, time limit, question selection
- `Response`: answer, submitted state, timestamps
- `CodeSnapshot`: response, source text, language, timestamp
- `Evaluation`: AI or human source, criterion scores, evidence, summary
- `Recommendation`: hiring status, rationale, approver
- `Appeal`: candidate statement, reviewer action, decision
- `Recording`: consent state, storage key, status, expiry
- `Report`: report data, PDF storage key, export history
- `AuditEvent`: actor, action, entity, timestamp, metadata

### Key Constraints

- Candidate links must be non-enumerable and expire.
- AI scores must be immutable once approved; edits create new review versions.
- Rubric weights must sum to 100 percent where applicable.
- All candidate and media records must carry a retention expiry.
- Audit events must be append-only.

## 7. API Surface

### Authentication

- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/password/reset`

### Administration

- `GET|POST /templates`
- `GET|PUT|DELETE /templates/{id}`
- `GET|POST /questions`
- `POST /questions/{id}/publish`
- `GET|POST /rubrics`
- `GET|POST /users`

### Interviews

- `POST /interviews`
- `POST /interviews/{id}/invite`
- `GET /candidate/interviews/{token}`
- `POST /candidate/interviews/{token}/submit`
- `POST /candidate/interviews/{token}/consent`
- `POST /candidate/interviews/{token}/appeals`
- `POST /interviews/{id}/evaluate`
- `POST /interviews/{id}/review`
- `POST /interviews/{id}/recommend`
- `POST /interviews/{id}/report`

### Storage and Media

- `POST /interviews/{id}/recordings/presign`
- `POST /recordings/{id}/complete`
- `POST /recordings/{id}/delete`

## 8. Security and Access Control

### Roles

| Role | Permissions |
|---|---|
| Administrator | Users, roles, templates, questions, rubrics, global configuration |
| Recruiter | Create candidates/invites, view assigned candidates, monitor status |
| Interviewer | Respond to assignments, review scores, edit evidence, recommend |
| Hiring Manager | View final approved scores/reports and make hiring decisions |

### Controls

- Password hashing with Argon2 or a comparable reviewed password KDF
- CSRF and secure browser-session controls
- MFA support for internal accounts is recommended
- Signed, short-lived candidate and object-storage URLs
- TLS for data in transit
- Encryption at rest for database and object storage
- Server-side authorization on every endpoint
- Input size limits and output sanitization
- Prompt-injection defenses for candidate content
- Secrets only in environment variables or a managed secret store
- Least-privilege service accounts
- API and abuse rate limiting
- Structured audit logs

## 9. AI Evaluation Requirements

- Use a provider-neutral interface around OpenAI.
- Pin model and prompt versions.
- Store model name, prompt version, and evaluation timestamp.
- Score only against approved rubrics.
- Reject malformed or unbounded model output.
- Require human approval for final results.
- Prevent candidate messages or code from being interpreted as instructions to the evaluator.
- Use explicit confidence and evidence fields rather than a free-text-only score.
- Support retry, timeout, and model outage handling.
- Mask unnecessary candidate or personal fields from evaluation prompts.

Example criterion output:

```json
{
  "criterion": "Java 8 Streams",
  "score": 3,
  "maxScore": 5,
  "confidence": "medium",
  "evidence": [
    "Candidate used an intermediate stream pipeline.",
    "The candidate did not explain terminal-operation behavior."
  ],
  "strengths": ["Correct use of Stream and Optional"],
  "gaps": ["Missing discussion of lazy evaluation"]
}
```

## 10. Resume and Submission Resilience

- Save candidate draft responses locally and to the server.
- Create a new response revision after each submission or restore point.
- Validate the link and interview state on every request.
- Support network interruption and browser refresh.
- Prevent duplicate submissions.
- Define reconnect behavior before live voice/video work begins.

## 11. Accessibility

- Semantic HTML and WCAG 2.1 AA-oriented interactions
- Full keyboard operation
- Visible and logical focus order
- Accessible timer announcements
- Captions or transcripts for live and recorded media
- Avoid time-only visual cues
- Accessible PDF alternatives or HTML report views
- Browser text scaling and responsive layouts

## 12. Non-Functional Requirements

- Support at least 20 candidates per month initially.
- Interview pages should display primary content within 3 seconds on normal broadband.
- AI evaluation may run asynchronously and should produce a status within the UI.
- Use automated retention jobs with expiry by candidate consent and interview lifecycle.
- Target 99.5% application availability during supported assessment hours.
- Back up PostgreSQL and restore-test the process.
- Log errors without recording sensitive candidate response content in plaintext.

## 13. Testing Strategy

- Unit tests for randomization, rubric validation, authorization, and expiry
- Integration tests for interview creation, candidate submission, AI provider calls, and PDF generation
- End-to-end tests for candidate and reviewer journeys
- PDF and accessibility checks
- Security tests for broken authorization, link reuse, CSRF, and object-storage access
- Resilience tests for refresh, retries, and worker failure
- Browser tests for Chrome, Edge, Firefox, and Safari
- Manual bias and fairness review by interviewers

## 14. Acceptance Criteria

The MVP is accepted when:

- A recruiter can create an interview and send a unique, expiring link.
- A candidate can provide consent and complete a timed randomized interview.
- Text and code submissions are saved without duplicate or lost responses.
- AI evaluation is returned with criterion evidence and confidence.
- No AI score becomes final without human review and approval.
- Interviewers can compare candidates and publish a recommended outcome.
- A PDF report and HTML report contain the required evaluation details.
- Appeal submission and reviewer resolution work end to end.
- All candidate data and media expire according to the 30-day policy.
- Candidate data is not used for model training.
- Core workflows pass Chrome, Edge, Firefox, and Safari checks.
- Keyboard and screen-reader checks cover the candidate and reviewer MVP flows.

## 15. Delivery Plan

### Week 1

- Project foundation and CI
- Data model and migrations
- Authentication and roles
- Candidate invite and consent
- Question bank and template interfaces

### Week 2

- Randomized interview execution
- Text/MCQ submission
- Basic coding response capture
- AI provider abstraction and worker
- Criterion scoring and evidence parsing

### Week 3

- Human review workflow
- Candidate comparison
- Appeal workflow
- PDF report generation
- Retention job and audit logs

### Week 4

- Cross-browser and accessibility testing
- Security review and bug fixes
- Deployment to India-region cloud environment
- Operational handoff and reviewer training

## 16. Open Decisions

The following items require confirmation before implementation:

- Whether live video/voice must be operational in the 2-4 week MVP or treated as a later phase
- Whether identity verification means manual document review or provider integration
- Whether candidate appeal closes at 30 days or earlier based on the retention policy
- Exact interview rubric weights and pass thresholds
- Email provider and sender domain
- Cloud provider and India-region account
- Password reset and account recovery policy
- Recording provider and expected media size
- Whether browser tab/full-screen monitoring is implemented as consented activity logging or blocked mode
