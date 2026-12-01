type Product = {
    id: number;
    name: string;
};

type ProductKey = 'BACKPACK_PRODUCT';

export const products = {
    BACKPACK_PRODUCT: {
        id: 4,
        name: 'Sauce Labs Backpack',
    }
} satisfies Record<ProductKey, Product>;

