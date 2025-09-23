import type { ProductType } from "./productType"

export type OutletContextType = [ 
  ProductType[], 
  (product: ProductType) => void, 
  (ProductType & { quantity: number })[]
]