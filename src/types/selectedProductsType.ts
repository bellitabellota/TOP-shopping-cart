import type { ProductType } from "./productType";

export type selectedProductsTypes = (ProductType & { quantity: number })[];