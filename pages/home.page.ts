import { type Page } from '@playwright/test';
import { HeaderComponent } from '../components/header.component';
import { BasePage } from './base.page';

export class AutomationExerciseHomePage extends BasePage {
  constructor(page: Page, header: HeaderComponent) {
    super(page, header);
  }

  async open(): Promise<void> {
    await this.navigateTo('/');
  }
}
