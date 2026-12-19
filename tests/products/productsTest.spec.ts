import { expect, test } from '../../fixtures/test.fixture';
import { type ProductSummary } from '../../pages/products.page';

test.describe('Products and shopping cart', () => {
  test('adds every product priced exactly Rs. 400 to the cart', async ({ productsFlow }) => {
    const targetPrice = 'Rs. 400';
    let matchingProducts: ProductSummary[] = [];

    await test.step('Open the Products catalog', async () => {
      await productsFlow.openProductCatalog();
    });
    await test.step('Find every product priced exactly Rs. 400', async () => {
      matchingProducts = await productsFlow.getProductsByPrice(targetPrice);
      expect(matchingProducts, 'No products priced exactly Rs. 400 were found').not.toHaveLength(0);
    });
    await test.step('Add each matching product to the cart', async () => {
      await productsFlow.addProductsToCart(matchingProducts);
    });
    await test.step('Verify the cart contains each matching product once', async () => {
      const cartItems = await productsFlow.openCartAndGetItems();
      expect(cartItems).toHaveLength(matchingProducts.length);
      expect(cartItems.map(item => item.name).sort()).toEqual(
        matchingProducts.map(product => product.name).sort(),
      );
      expect(cartItems.every(item => item.price === targetPrice && item.quantity === '1')).toBe(true);
    });
  });

  test('adds every product priced below Rs. 400 to the cart', async ({ productsFlow }) => {
    const maxPrice = 400;
    let matchingProducts: ProductSummary[] = [];

    await test.step('Open the Products catalog', async () => {
      await productsFlow.openProductCatalog();
    });
    await test.step('Find every product priced below Rs. 400', async () => {
      matchingProducts = await productsFlow.getProductsBelowPrice(maxPrice);
      expect(matchingProducts, 'No products priced below Rs. 400 were found').not.toHaveLength(0);
    });
    await test.step('Add each matching product to the cart', async () => {
      await productsFlow.addProductsToCart(matchingProducts);
    });
    await test.step('Verify the cart contains each matching product once', async () => {
      const cartItems = await productsFlow.openCartAndGetItems();
      expect(cartItems).toHaveLength(matchingProducts.length);
      expect(cartItems.map(({ name, price }) => ({ name, price })).sort((a, b) => a.name.localeCompare(b.name)))
        .toEqual(
          matchingProducts
            .map(({ name, price }) => ({ name, price }))
            .sort((a, b) => a.name.localeCompare(b.name)),
        );
      expect(cartItems.every(item => item.quantity === '1')).toBe(true);
    });
  });
});
