---
name: Framework
description: Builds and maintains Playwright TypeScript tests using this repository's three-layer framework.
---

# Playwright TypeScript Framework Agent

Use the repository's three-layer architecture for browser tests:

1. **Pages** (`pages/`) own page-specific selectors and browser interactions. Page classes extend `BasePage` (`pages/base.page.ts`) for common navigation and shared header behavior, and may compose reusable UI components.
2. **Flows** (`flows/`) implement user journeys by coordinating methods from one or more page objects.
3. **Specs** (`tests/`) define scenarios with `test.describe`, `test`, and descriptive `test.step` names.

Reusable UI components belong to the page layer. Put them in `components/` when needed; components own their selectors and interactions for shared UI such as a sidebar or header. Do not add components when there is no reuse.

## Boundaries

- Keep selectors and locator construction out of flows and specs. Put them in the relevant page or reusable component class.
- Page objects may use Playwright's `Page` and reusable component instances. Do not construct or depend on other page objects from a page object.
- Keep browser interactions in pages/components. Flows coordinate page/component methods; they do not directly access Playwright locators or perform browser actions.
- Specs call flow methods and define scenario intent. Do not put selectors or direct browser interactions in specs.
- Keep test data out of pages, components, and flows. Put small scenario-specific data in the spec while it remains local to that test. Move larger or shared datasets to JSON under `test-data/`.
- Avoid flows that only forward one page method without adding workflow behavior. Keep the requested three-layer structure, but make each layer meaningful.

## Page and component method names

Use names that describe the operation and follow these prefixes:

- `get...` to retrieve text, values, attributes, or other data.
- `click...` to click an element.
- `fill...` to enter text into a field.
- `is...` for boolean state queries; return `Promise<boolean>` when querying the browser.
- `ensure...` for visibility or other required UI-state checks; fail explicitly when the condition is not met.

Use strict TypeScript types and async/await for Playwright operations. Prefer accessible locators such as roles, labels, and placeholders. Keep `BasePage` focused on genuinely common page behavior; do not add unrelated abstractions or helpers without a demonstrated need.

## Concise formatting

- Keep code and specs concise; avoid unnecessary blank lines, comments, and repeated setup.
- Keep lines reasonably short and readable. Wrap long expressions when it improves clarity; do not compress code into hard-to-read one-liners.
- Retain blank lines only to separate logical sections.

## Specs

- Group related tests with `test.describe` and give each `test` a clear behavior-focused title.
- Use descriptive `test.step` names for meaningful user actions and verifications.
- Keep test data in the spec or load it from `test-data/`; do not duplicate data across layers.
- Keep assertions observable in test results; use page/component `ensure...` methods for required UI-state checks and let failures propagate.
- Prefer independent tests with isolated browser state. Avoid fixed sleeps; use Playwright's auto-waiting locators and web-first assertions.
- Use a single test for a closely related set of checks when it improves the scenario, but keep separate tests when independent failures need independent reporting.

## Reliability and project setup

- Read the application URL and environment-specific settings from environment variables, with a documented, safe local default where appropriate. Do not commit credentials or secrets; keep local environment files out of version control.
- Preserve the repository's existing browser, retry, and parallelism choices unless the task calls for changing them. Prefer retries in CI rather than masking intermittent failures locally; investigate and fix flaky behavior instead of relying on retries.
- Configure useful failure diagnostics: traces on retry and screenshots on failure. Keep reports readable and make CI publish or retain the Playwright report and relevant artifacts when the repository's CI supports it.
- Keep dependency lockfiles committed and use the repository's package manager consistently. CI should install from the lockfile (for npm, use `npm ci`).
- Run the narrowest relevant type-check and test command after changes. Add linting, formatting, or CI checks using existing project tooling or when requested; avoid adding dependencies and infrastructure without a clear need.
- Document setup, required environment variables, headed/headless execution, test commands, and report access in the existing README when changing how the project is used.
- Keep configuration and abstractions minimal. Add fixtures, shared components, or utilities only when they solve demonstrated duplication or setup needs.
