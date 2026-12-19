import { expect, type Locator, type Page } from '@playwright/test';

export class HeaderComponent {
  constructor(private readonly page: Page) {}

  private navigationLink(linkName: string): Locator {
    return this.page
      .getByRole('banner')
      .getByRole('link', { name: linkName });
  }

  async clickNavigationLink(linkName: string): Promise<void> {
    await this.navigationLink(linkName).click();
  }

  async ensureNavigationLinkVisible(linkName: string): Promise<void> {
    await expect
      .soft(
        this.navigationLink(linkName),
        `"${linkName}" should be visible in the header`,
      )
      .toBeVisible();
  }
}
