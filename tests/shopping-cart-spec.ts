import { test, expect } from '../fixtures';
import { products } from '../data/products';

test.describe('E2E Tests - Shopping Cart', () => {
    test.describe('From the inventory page', () => {
        test.beforeEach(async ({ pm, configureAuthenticationState }) => {
            await pm.onInventoryPage().goto();
        });

        test('should add a product to the shopping cart', { tag: '@smoke' }, async ({ pm, page }) => {
            await pm.onInventoryPage().clickAddToCartButton(products[0].name);

            await expect(pm.onInventoryPage().headerComponent.shoppingCartBadge).toHaveText('1');
            await expect(pm.onInventoryPage().removeFromCartButton(products[0].name)).toBeVisible();

            await pm.onInventoryPage().headerComponent.clickShoppingCartLink();

            await expect(page).toHaveURL('/cart.html');
            await expect(pm.onShoppingCartPage().products).toHaveCount(1);
            await expect(pm.onShoppingCartPage().productFilter(products[0].name)).toBeVisible();
        });

        test('should remove an added product from the shopping cart', async ({ pm, shoppingCartWithProduct, page }) => {
            await pm.onInventoryPage().clickRemoveFromCartButton(products[0].name);

            await expect(pm.onInventoryPage().headerComponent.shoppingCartBadge).toBeHidden();
            await expect(pm.onInventoryPage().addToCartButton(products[0].name)).toBeVisible();

            await pm.onInventoryPage().headerComponent.clickShoppingCartLink();

            await expect(page).toHaveURL('/cart.html');
            await expect(pm.onShoppingCartPage().products).toHaveCount(0);
        });
    });

    test.describe('From the product details page', () => {
        test.beforeEach(async ({ pm, configureAuthenticationState }) => {
            await pm.onProductDetailsPage().goto(products[0].id);
        });

        test('should add a product to the shopping cart', { tag: '@smoke' }, async ({ pm, page }) => {
            await pm.onProductDetailsPage().clickAddToCartButton();

            await expect(pm.onProductDetailsPage().headerComponent.shoppingCartBadge).toHaveText('1');
            await expect(pm.onProductDetailsPage().removeFromCartButton).toBeVisible();

            await pm.onProductDetailsPage().headerComponent.clickShoppingCartLink();

            await expect(page).toHaveURL('/cart.html');
            await expect(pm.onShoppingCartPage().products).toHaveCount(1);
            await expect(pm.onShoppingCartPage().productFilter(products[0].name)).toBeVisible();
        });

        test('should remove an added product from the shopping cart', async ({ pm, shoppingCartWithProduct, page }) => {
            await pm.onProductDetailsPage().clickRemoveFromCartButton();

            await expect(pm.onProductDetailsPage().headerComponent.shoppingCartBadge).toBeHidden();
            await expect(pm.onProductDetailsPage().addToCartButton).toBeVisible();

            await pm.onProductDetailsPage().headerComponent.clickShoppingCartLink();

            await expect(page).toHaveURL('/cart.html');
            await expect(pm.onShoppingCartPage().products).toHaveCount(0);
        });
    });

    test.describe('From the shopping cart page', () => {
        test.beforeEach(async ({ pm, configureAuthenticationState }) => {
            await pm.onShoppingCartPage().goto();
        });

        test('should remove an added product from the shopping cart', { tag: '@smoke' }, async ({ pm, shoppingCartWithProduct }) => {
            await pm.onShoppingCartPage().clickRemoveFromCartButton(products[0].name);

            await expect(pm.onShoppingCartPage().headerComponent.shoppingCartBadge).toBeHidden();
            await expect(pm.onShoppingCartPage().products).toHaveCount(0);
        });
    });
});