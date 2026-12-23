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

## Jira Cloud launcher prototype

The React and Express prototype provides links to create and track issues in
Jira Cloud. It does not call the Jira API, store credentials or issues, or
require PostgreSQL. Users sign in to Jira itself and need the appropriate Jira
permissions. Only standard `https://<site>.atlassian.net` site URLs are
supported; custom domains are not currently supported.

With Node.js 26.15.1 installed, run the following in PowerShell:

```powershell
cd backend
npm install
npm start
```

In another terminal, from the repository root:

```powershell
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite, enter your Jira Cloud site URL, and choose a
shortcut. The development frontend proxies API requests to the backend on port
3001. Run backend tests with `npm test` from the backend directory. For a
single-server local build, run `npm run build` in the frontend directory, then
start the backend and open `http://127.0.0.1:3001`.

This launcher is a limited prototype, not an implementation of the complete
security, storage, and automation requirements in the specification.

## Review walkthroughs with GitHub Copilot

Install GitHub Copilot CLI, ensure `copilot` is on PATH, and authenticate with `copilot login`. No OpenAI API key or additional Python packages are required.

```powershell
python .\tools\review_walkthroughs.py
```

The script lists `modules/walkthrough-*.md`, sends each file and `instructions/review-pull-request.agent.md` to the authenticated Copilot CLI, and saves Markdown reviews in `review-results/`. Copilot uses its hosted AI service and your Copilot subscription; this is not offline execution. The script makes no direct external API calls, disables built-in MCP servers, and denies shell commands, file reads/writes, memory updates, and URL access.

Use `--input-dir`, `--pattern`, `--instruction`, and `--output-dir` to override the defaults. Each review has a 180-second timeout; errors stop the run, preserving previously saved results.
