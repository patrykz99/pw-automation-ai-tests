# pw-ai-tests

End-to-end and API test automation built with **Playwright + TypeScript**, developed with AI pair programming in **Claude Code** and **OpenAI Codex**.

The project is built step by step: every step lives on its own branch and is merged into `main` through a pull request, so the history shows how the framework grew.

## What is tested


| Domain     | Demo app                                              | Scope                                                                                        |
| ---------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| E-commerce | [Automation Exercise](https://automationexercise.com) | login, cart, checkout and payment totals, form validation, product search, REST API          |
| Banking    | [ParaBank](https://parabank.parasoft.com)             | money transfers verified through UI and REST API, transaction history, server error handling |


Test cases are derived from written requirements kept in [`specs/`](specs/).

## Tech stack

- **Playwright Test** with TypeScript (`strict` mode)
- **Page Object Model** with custom fixtures
- **Faker** for test data; one test account per parallel worker, created and deleted through the API
- **REST API testing** with Playwright's `request` context (hybrid API + UI tests)
- **Network mocking** with `page.route` for failure scenarios
- **GitHub Actions** for CI
- **AI tooling kept in the repo:** `AGENTS.md` rules, Claude Code and Codex configuration, Playwright MCP and GitHub MCP, custom skills, a test-writer agent and a read-only test-reviewer agent

## Engineering principles

- **Zero flaky tests.** A test is done only when it passes 20 times in a row with 4 parallel workers and no retries.
- **Web-first assertions only.** No hard waits (`waitForTimeout`).
- **Isolated test data.** Every worker has its own account, every test starts with an empty cart and no test depends on test order.
- **No third-party noise.** Ad and consent-banner domains are blocked, so ads never cover the elements under test.
- **Money in cents.** Amounts are compared as integers to avoid floating-point errors.
- **AI writes code, a human owns the test cases.** AI-generated tests go through an AI reviewer, a human review and CI before merge.

## Roadmap


| Step | Branch                     | Status                                                                   |
| ---- | -------------------------- | ------------------------------------------------------------------------ |
| 1    | `feat/01-setup-ai-tools`   | ⬜ Playwright project, Claude Code and Codex config, MCP, skills, plugins |
| 2    | `docs/02-ai-rules`         | ⬜ `AGENTS.md`, `CLAUDE.md`, demo specs                                   |
| 3    | `test/03-login`            | ⬜ Login tests                                                            |
| 4    | `refactor/04-page-objects` | ⬜ Page Objects and fixtures                                              |
| 5    | `test/05-auth-data`        | ⬜ Shop API client, per-worker accounts, data factories                   |
| 6    | `test/06-checkout`         | ⬜ Cart, checkout and payment tests                                       |
| 7    | `test/07-bank-transfer`    | ⬜ Bank API client, hybrid transfer tests                                 |
| 8    | `chore/08-ai-agents`       | ⬜ Test writer and reviewer agents                                        |
| 9    | `chore/09-skills-plugin`   | ⬜ Custom skills, hooks, team plugin                                      |
| 10   | `ci/10-github-actions`     | ⬜ CI: tests, AI config check, burn-in                                    |


Change ⬜ to ✅ when a step's pull request is merged.

## Planned structure

```text
pw-ai-tests/
├── AGENTS.md              # rules for AI agents
├── specs/                 # requirements used to design test cases
├── pages/                 # Page Objects
├── fixtures/              # custom Playwright fixtures
├── api-clients/           # API clients for test setup and verification
├── test-data/             # data factories
├── utils/                 # helpers (e.g. money in cents)
├── tests/
│   ├── shop/              # e-commerce tests
│   └── bank/              # banking tests
└── playwright.config.ts
```

## Getting started

### Prerequisites

- Node.js (LTS) and npm
- An Anthropic API key for Claude Code
- A GitHub Personal Access Token exported as `GITHUB_PAT` (used by the GitHub MCP server in Claude Code and Codex; the token itself is never committed)

### Installation

```bash
npm ci
npx playwright install chromium
cp .env.example .env    # fill in URLs and credentials for the apps under test
npx skills install      # installs AI skills pinned in skills-lock.json
npx playwright test
npx playwright show-report
```

### AI tooling setup

The repository keeps its AI configuration in version control:

- `.claude/settings.json` — shared Claude Code permissions and enabled plugins (`commit-commands`, `pr-review-toolkit`)
- `.codex/config.toml` — Codex sandbox and MCP server config (GitHub MCP reads the token from the `GITHUB_PAT` environment variable)
- `.mcp.json` — Playwright and GitHub MCP servers for Claude Code
- `skills-lock.json` — pinned versions of the AI skills used in this project. The skill files themselves are installed locally (`npx skills install`) and are not committed.

## Commit convention

[Conventional Commits](https://www.conventionalcommits.org): `type(scope): description`, where type is `feat`, `test`, `refactor`, `docs`, `chore` or `ci`.