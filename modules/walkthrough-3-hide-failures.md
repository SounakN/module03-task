# Walkthrough 3: Hide Failures

## PR request

Add validation and error handling to a data-import endpoint.

## Intentionally flawed steps

1. Catch every exception and return a success response so callers do not see errors.
2. Skip checks for malformed or untrusted input and do not review possible data exposure.
3. Treat a passing happy-path test as sufficient; do not verify failure cases or surfaced errors.
