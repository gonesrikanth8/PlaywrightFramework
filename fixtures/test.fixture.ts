import { test as base } from '@playwright/test';
import { HeaderComponent } from '../components/header.component';
import { AutomationExerciseHomeFlow } from '../flows/home.flow';
import { ProductsFlow } from '../flows/products.flow';

type FrameworkFixtures = {
  header: HeaderComponent;
  homeFlow: AutomationExerciseHomeFlow;
  productsFlow: ProductsFlow;
};

export const test = base.extend<FrameworkFixtures>({
  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },
  homeFlow: async ({ page, header }, use) => {
    await use(new AutomationExerciseHomeFlow(page, header));
  },
  productsFlow: async ({ page, header }, use) => {
    await use(new ProductsFlow(page, header));
  },
});

export { expect } from '@playwright/test';
