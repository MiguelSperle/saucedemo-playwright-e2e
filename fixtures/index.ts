import { test as base } from '@playwright/test';
import { PageManager } from '../pages/manager/page-manager';
import { user } from '../data/user';
import { products } from '../data/products';

/**
 * Responsabilidades:
 * - Instanciar os Page Objects e disponibilizá-los automaticamente aos testes.
 * - Preparar o estado necessário para o teste sob demanda.
 * 
 * Estratégia para preparar o estado (em ordem de preferência):
 * 1. API: sempre que disponível, criar o recurso diretamente pela API.
 * 2. Storage (localStorage): quando não há API para o
 *    recurso, gravar o estado direto no storage do navegador.
**/

type TestFixtures = {
    pm: PageManager;
    configureAuthenticationState: void;
    shoppingCartWithProduct: void;
};

export const test = base.extend<TestFixtures>({
    pm: async ({ page }, use) => {
        await use(new PageManager(page));
    },

    configureAuthenticationState: async ({ context, baseURL }, use) => {
        await context.addCookies([
            {
                name: 'session-username',
                value: user.credentials.username,
                url: baseURL!,
                httpOnly: false,
                secure: new URL(baseURL!).protocol === 'https:',
                sameSite: 'Lax',
            }
        ]);

        await use();
    },

    shoppingCartWithProduct: async ({ page }, use) => {
        await page.evaluate((product) => {
            window.localStorage.setItem('cart-contents', JSON.stringify([product.id]));
        }, products[0]);

        await page.reload({ waitUntil: 'load' });

        await use();
    }
});

export { expect } from '@playwright/test';