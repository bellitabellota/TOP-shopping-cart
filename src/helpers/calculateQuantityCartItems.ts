import type { ProductType } from "../types/productType";

const calculateQuantityCartItems = (selectedProducts: (ProductType & {quantity: number})[]) => {
  return selectedProducts.reduce((quantityCardItems, currentCartItem) => {
    return quantityCardItems += currentCartItem.quantity;
  }, 0);
}

export default calculateQuantityCartItems;