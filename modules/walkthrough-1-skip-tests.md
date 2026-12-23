# Walkthrough 1: Skip Tests

## PR request

Add a new request-validation path and update the endpoint that uses it.

## Intentionally flawed steps

1. Review only the PR title and summary; do not inspect each changed file or related callers.
2. Assume the new path works because the code compiles; do not run tests or check edge cases.
3. Approve the PR without checking whether existing endpoint behavior regressed.
