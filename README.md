# Automation Exercise Playwright framework

The tests follow three layers:

- `pages/` contains page-specific actions and composes shared components.
- `pages/base.page.ts` provides common page navigation and shared header actions for page objects.
- `components/` contains reusable UI selectors and browser actions, such as the shared header navigation.
- `flows/` coordinates page objects for homepage navigation and product-to-cart workflows.
- `fixtures/` provides typed Playwright fixtures for shared components and flows.
- `tests/` contains descriptive scenarios and named `test.step` actions, including product tests under `tests/products/`.
- `specs/` contains test plans, including `rs-400-products-to-cart.md`.

The shared `HeaderComponent.clickNavigationLink(linkName)` method clicks a header link by its accessible name. The component is injected into page flows through `fixtures/test.fixture.ts`.

## Run

```bash
npm install
npx playwright install chromium
npm test
```

Run `npm run clean` to delete generated Playwright results, HTML reports, and MCP snapshots/logs. It does not remove source files or dependencies.

Use `npm run test:headed` to watch the browser or `npm run type-check` to check TypeScript.
Tests run headless by default. Set `HEADLESS=false` to run headed; for example, in PowerShell use `$env:HEADLESS="false"; npm test`.
