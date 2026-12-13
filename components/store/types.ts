/** A store catalog as the store pieces read it. Prices are in whole currency units (4.5 is $4.50). */
export type StoreVariant = { title: string; price: number; available: boolean };
export type StoreProduct = { handle: string; title: string; collection: string; image: string | null; variants: StoreVariant[] };
export type StoreCollection = { handle: string; name: string };
export type StoreCatalog = { currency: string; collections: StoreCollection[]; products: StoreProduct[] };

/** One line in the cart: a product in one size. */
export type CartLine = { key: string; handle: string; title: string; variant: string; price: number; image: string | null; qty: number };
