# Walkthrough 2: Ignore Compatibility

## PR request

Rename a public response field and change its default value in configuration.

## Intentionally flawed steps

1. Update the implementation only; do not search for callers or consumers of the response field.
2. Do not update configuration examples, documentation, or tests that describe the old field or default.
3. Assume the change is backward-compatible without checking migration needs or existing deployments.
