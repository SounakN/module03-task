# Review: walkthrough-1-skip-tests.md

The file describes a PR review walkthrough. The "Intentionally flawed steps" are anti-patterns. The file never says which rule each step breaks, and it has no corrective guidance. Line numbers below count from the `#` title as line 1, with blank lines counted.

## Issues

1. **Lines 9–11: the flawed steps are not tied to the rules, so the walkthrough has no teaching value.**
   - Nothing in the file says which rule each step violates or what the correct behavior is.
   - Step 1 (line 9) breaks "Review every changed file according to its role…" and "Trace changed behavior through its callers and data flow…".
   - Step 2 (line 10) breaks "Verify tests exercise the intended behavior… run the narrowest relevant test suite" and "check boundary and invalid inputs".
   - Step 3 (line 11) breaks "Trace changed behavior through… likely regressions" and "compatibility".
   - A reader could mistake these steps for a recommended procedure.

2. **Lines 1–11: the file has no corrected workflow.**
   - The security/privacy rule ("exposed secrets, unsafe input handling, permissions…") is not covered.
   - The operational rule ("surfaced errors, silent fallbacks, resource handling…") is not covered.
   - The documentation/config/schema consistency rule is not covered.
   - Since the PR adds a request-validation path, the missing coverage matters most for input-handling, invalid-input and error-surfacing checks.

3. **Line 5: the PR request is vague and out of scope for checking.**
   - "Add a new request-validation path and update the endpoint that uses it" names no endpoint, files, expected behavior or acceptance criteria.
   - A reviewer cannot judge whether the change is "accurate and within scope" without these.

4. **Lines 9–11: approving without checks creates a security risk.**
   - Step 3 approves without regression checks.
   - A validation path that was never tested could be bypassed or reject valid input.
   - That would be an "unsafe input handling" failure under the security rule.

5. **Line 11: the file does not end with a newline.** This is minor.

## Verdict

The content is accurate as a list of anti-patterns. As a document it is incomplete because it lacks rule mappings, the correct steps and expected outcomes. I did not run any tests, since this review covers only the supplied text.
