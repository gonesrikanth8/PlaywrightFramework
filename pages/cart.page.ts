import { type Page } from '@playwright/test';
import { HeaderComponent } from '../components/header.component';
import { BasePage } from './base.page';

export type CartItem = {
  name: string;
  price: string;
  quantity: string;
};

export class CartPage extends BasePage {
  constructor(page: Page, header: HeaderComponent) {
    super(page, header);
  }

  async open(): Promise<void> {
    await this.clickNavigationLink('Cart');
  }

  async getCartItems(): Promise<CartItem[]> {
    const rows = this.page.getByRole('table').getByRole('row');
    const cartItems: CartItem[] = [];
    const rowCount = await rows.count();

    for (let index = 1; index < rowCount; index += 1) {
      const cells = rows.nth(index).getByRole('cell');
      cartItems.push({
        name: (await cells.nth(1).locator('h4').innerText()).trim(),
        price: (await cells.nth(2).innerText()).trim(),
        quantity: (await cells.nth(3).innerText()).trim(),
      });
    }

    return cartItems;
  }
}
