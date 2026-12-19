import { type Page } from '@playwright/test';
import { HeaderComponent } from '../components/header.component';
import { CartPage, type CartItem } from '../pages/cart.page';
import { AutomationExerciseHomePage } from '../pages/home.page';
import { ProductsPage, type ProductSummary } from '../pages/products.page';

export class ProductsFlow {
  private readonly homePage: AutomationExerciseHomePage;
  private readonly productsPage: ProductsPage;
  private readonly cartPage: CartPage;

  constructor(page: Page, header: HeaderComponent) {
    this.homePage = new AutomationExerciseHomePage(page, header);
    this.productsPage = new ProductsPage(page, header);
    this.cartPage = new CartPage(page, header);
  }

  async openProductCatalog(): Promise<void> {
    await this.homePage.open();
    await this.homePage.clickNavigationLink('Products');
  }

  async getProductsByPrice(price: string): Promise<ProductSummary[]> {
    return this.productsPage.getProductsByPrice(price);
  }

  async getProductsBelowPrice(maxPrice: number): Promise<ProductSummary[]> {
    return this.productsPage.getProductsBelowPrice(maxPrice);
  }

  async addProductsToCart(products: ProductSummary[]): Promise<void> {
    for (const product of products) {
      await this.productsPage.clickAddToCartForProduct(product.id);
      await this.productsPage.ensureProductAddedConfirmationVisible();
      await this.productsPage.clickContinueShopping();
    }
  }

  async openCartAndGetItems(): Promise<CartItem[]> {
    await this.cartPage.open();
    return this.cartPage.getCartItems();
  }
}
