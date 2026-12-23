# Pull Request Review Instructions

- Review every changed file according to its role, including source, tests, documentation, configuration, and generated files; confirm each change is accurate and within scope.
- Trace changed behavior through its callers and data flow; check boundary and invalid inputs, compatibility, and likely regressions.
- Verify tests exercise the intended behavior and important regressions; run the narrowest relevant test suite and inspect failures.
- Check security and privacy implications in every file type, including exposed secrets, unsafe input handling, permissions, and unintended data disclosure.
- Inspect failure and operational behavior, including surfaced errors, silent fallbacks, resource handling, and configuration defaults.
- Confirm related documentation, configuration, APIs, schemas, and migrations remain consistent, and flag unrelated or unnecessary generated changes.
