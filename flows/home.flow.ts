import { type Page } from '@playwright/test';
import { HeaderComponent } from '../components/header.component';
import { AutomationExerciseHomePage } from '../pages/home.page';

export class AutomationExerciseHomeFlow {
  private readonly homePage: AutomationExerciseHomePage;

  constructor(page: Page, header: HeaderComponent) {
    this.homePage = new AutomationExerciseHomePage(page, header);
  }

  async openHomepage(): Promise<void> {
    await this.homePage.open();
  }

  async clickNavigationLink(linkName: string): Promise<void> {
    await this.homePage.clickNavigationLink(linkName);
  }

  async ensureNavigationLinkVisible(linkName: string): Promise<void> {
    await this.homePage.ensureNavigationLinkVisible(linkName);
  }
}
