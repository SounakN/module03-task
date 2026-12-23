# Simple Python Calculator

A small Python calculator project with functions for addition, subtraction, multiplication, and division.

## Functions

- `add(a, b)` returns the sum.
- `subtract(a, b)` returns the difference.
- `multiply(a, b)` returns the product.
- `divide(a, b)` returns the quotient.

## Run

```bash
python main.py
```

The script demonstrates the calculator operations using two sample numbers, including multiplication.

## Review walkthroughs with GitHub Copilot

Install GitHub Copilot CLI, ensure `copilot` is on PATH, and authenticate with `copilot login`. No OpenAI API key or additional Python packages are required.

```powershell
python .\tools\review_walkthroughs.py
```

The script lists `modules/walkthrough-*.md`, sends each file and `instructions/review-pull-request.agent.md` to the authenticated Copilot CLI, and saves Markdown reviews in `review-results/`. Copilot uses its hosted AI service and your Copilot subscription; this is not offline execution. The script makes no direct external API calls, disables built-in MCP servers, and denies shell commands, file reads/writes, memory updates, and URL access.

Use `--input-dir`, `--pattern`, `--instruction`, and `--output-dir` to override the defaults. Each review has a 180-second timeout; errors stop the run, preserving previously saved results.
