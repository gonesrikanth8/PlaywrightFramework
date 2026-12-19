import { type Page } from '@playwright/test';
import { HeaderComponent } from '../components/header.component';

export abstract class BasePage {
  protected constructor(
    protected readonly page: Page,
    private readonly header: HeaderComponent,
  ) {}

  protected async navigateTo(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async clickNavigationLink(linkName: string): Promise<void> {
    await this.header.clickNavigationLink(linkName);
  }

  async ensureNavigationLinkVisible(linkName: string): Promise<void> {
    await this.header.ensureNavigationLinkVisible(linkName);
  }
}
