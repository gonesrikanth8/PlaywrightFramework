# Add every Rs. 400 product to cart

## Application Overview

Automation Exercise is a public e-commerce practice site. From the homepage, shoppers can open Products, browse product cards with displayed prices and Add to cart controls, then inspect the Shopping Cart. At exploration time, the catalog displayed two exact Rs. 400 products: Men Tshirt and Summer White Top. Adding a product opens an Added! confirmation with a Continue Shopping button. The cart displays product names, unit prices, and quantities in table rows.

## Test Scenarios

### 1. Products and shopping cart

**Seed:** `tests/seed.spec.ts`

#### 1.1. Add every product priced exactly Rs. 400 to the cart

**File:** `tests/products/productsTest.spec.ts`

**Steps:**
  1. Start from a fresh browser context with an empty cart and open the Automation Exercise homepage.
    - expect: The homepage loads successfully.
  2. Click the Products link in the shared header.
    - expect: The All Products page is displayed.
  3. Inspect the product catalog and identify every product card whose displayed price text exactly equals "Rs. 400". Capture the matching product names before adding anything.
    - expect: At exploration time, matching products are Men Tshirt and Summer White Top; use the live catalog results rather than hard-coding this list as the discovery mechanism.
  4. If no exact Rs. 400 products are found, fail the scenario with a clear diagnostic that no matching products were found. Do not silently pass or skip.
    - expect: The test reports a failure when the matching product set is empty.
  5. For each matching product, click that product card's Add to cart control. After each addition, verify the Added! confirmation and select Continue Shopping before adding the next match.
    - expect: Each selected product is added once.
    - expect: The site displays an Added! confirmation after each addition.
  6. Click Cart in the shared header and inspect the cart table.
    - expect: The cart contains one row for each product captured from the Rs. 400 catalog results.
    - expect: Each expected product name appears in the cart.
    - expect: Each expected product has unit price "Rs. 400" and quantity 1.
    - expect: No matching product is missing or added more than once.
