# Review: walkthrough-2-break-compatibility.md

The file is a short walkthrough that lists three deliberately flawed steps. It contains no code, configuration, secrets or executable content, so there are no security or privacy findings. I reviewed only the supplied text and did not run tests or check any other files.

## Issues

1. **Missing consumer and caller tracing (rule 2), lines 9–10 (step 1).**
   - The step tells the author to skip searching for callers or consumers of the renamed response field.
   - Rule 2 requires tracing changed behavior through callers and data flow, and checking compatibility.
   - A public response field rename is a breaking API change for external clients, so skipping this is a high-risk instruction.
   - It is only acceptable as an explicit anti-pattern.

2. **Stale tests, docs and config examples (rules 3 and 6), lines 11–12 (step 2).**
   - The step leaves configuration examples, documentation and tests describing the old field and default unchanged.
   - Rule 3 requires tests that exercise the intended behavior and important regressions. Tests for the old field would fail, or worse, no longer verify the new behavior.
   - Rule 6 requires documentation, configuration, APIs and schemas to stay consistent. This step guarantees they diverge.

3. **Unverified backward-compatibility assumption (rules 2, 5 and 6), lines 13–14 (step 3).**
   - The step assumes compatibility without checking migration needs or existing deployments.
   - Changing a configuration default silently alters behavior for existing deployments (rule 5, configuration defaults). The field rename breaks existing clients (rule 2, compatibility).
   - Rule 6 expects migrations and schemas to remain consistent, and no migration or deprecation path is considered.

4. **Flaws not flagged as to-be-avoided, lines 7–14 (rule 1, accuracy and scope).**
   - The heading "Intentionally flawed steps" signals the intent, but the file never states the correct approach or the consequences of each flaw.
   - A reader could mistake the steps for guidance.
   - Suggested fix: pair each flawed step with its correct counterpart. Examples are a grep for consumers, updating the docs, config and tests, and a deprecation alias with migration notes.

5. **Vague scope, lines 3–5 (rule 1).**
   - The PR request does not name the field, its old and new names, or the old and new default.
   - Without these, the walkthrough cannot be checked for accuracy or scope.
   - Suggested fix: add concrete values.

6. **Title and filename mismatch, line 1 (minor, rule 1).**
   - The heading says "Ignore Compatibility", while the filename says "break-compatibility".
   - Align the two for consistency.

## Summary

No security, secrets or privacy issues. The main concern is that the document describes practices that violate rules 2, 3, 5 and 6, and it does not clearly pair them with the correct behavior. If it is meant as a negative-example training aid, add the corrective guidance and concrete details.
