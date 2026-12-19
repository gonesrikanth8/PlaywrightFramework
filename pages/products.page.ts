import { expect, type Locator, type Page } from '@playwright/test';
import { HeaderComponent } from '../components/header.component';
import { BasePage } from './base.page';

export type ProductSummary = {
  id: string;
  name: string;
  price: string;
};

export class ProductsPage extends BasePage {
  constructor(page: Page, header: HeaderComponent) {
    super(page, header);
  }

  private get productCards(): Locator {
    return this.page.locator('.features_items .single-products');
  }

  async getProductsByPrice(price: string): Promise<ProductSummary[]> {
    return this.getProductsMatchingPrice(productPrice => productPrice === price);
  }

  async getProductsBelowPrice(maxPrice: number): Promise<ProductSummary[]> {
    return this.getProductsMatchingPrice(productPrice => {
      const amount = Number(productPrice.replace(/^Rs\.\s*/, ''));
      return Number.isFinite(amount) && amount < maxPrice;
    });
  }

  private async getProductsMatchingPrice(
    matchesPrice: (productPrice: string) => boolean,
  ): Promise<ProductSummary[]> {
    const products: ProductSummary[] = [];
    await expect(this.productCards.first()).toBeVisible();
    const productCount = await this.productCards.count();

    for (let index = 0; index < productCount; index += 1) {
      const productCard = this.productCards.nth(index);
      const productInfo = productCard.locator('.productinfo');
      const productPrice = (await productInfo.locator('h2').innerText()).trim();

      if (!matchesPrice(productPrice)) continue;

      const addToCart = productInfo.locator('a.add-to-cart');
      const id = await addToCart.getAttribute('data-product-id');
      const name = (await productCard.locator('.product-overlay .overlay-content p').textContent())?.trim();

      if (!id || !name) {
        throw new Error(`Could not read product details for a product priced "${productPrice}".`);
      }

      products.push({ id, name, price: productPrice });
    }

    return products;
  }

  async clickAddToCartForProduct(productId: string): Promise<void> {
    const addToCart = this.productCards.locator(
      `.productinfo a.add-to-cart[data-product-id="${productId}"]`,
    );
    const buttonCount = await addToCart.count();

    if (buttonCount !== 1) {
      throw new Error(`Expected one Add to cart button for product "${productId}", found ${buttonCount}.`);
    }

    await addToCart.click();
  }

  async ensureProductAddedConfirmationVisible(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Added!' })).toBeVisible();
  }

  async clickContinueShopping(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue Shopping' }).click();
  }
}
