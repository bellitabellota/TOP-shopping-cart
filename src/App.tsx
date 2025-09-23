
import useFakeStoreAPI from "./helpers/useFakeStoreAPI";
import { useState } from "react";
import NavBar from "./sections/NavBar";
import { Outlet } from "react-router-dom";

import type { ProductType } from "./types/productType";
import type { OutletContextType } from "./types/OutletContextType";
import type { selectedProductsTypes } from "./types/selectedProductsType";

function App() {
  const [selectedProducts, setSelectedProducts] = useState<selectedProductsTypes>([]);

  const addProductToCart = (product: ProductType) => {
    const productCard = document.querySelector(`[data-product-id="${product.id}"]`);
    if (!productCard) return;
    const inputField = productCard.querySelector<HTMLInputElement>("input[type='number']");
    if (!inputField) return;
    const quantityToAdd = Number(inputField.value);

    setSelectedProducts(prevProducts => {
      const index = prevProducts.findIndex((selectedProduct) =>  selectedProduct.id === product.id);

      const selectedProductsNew = prevProducts.map(product => ({...product}));

      if(index === -1) {
        selectedProductsNew.push({...product, quantity: quantityToAdd});
      } else {
        selectedProductsNew[index].quantity += quantityToAdd;
      }

      return selectedProductsNew;
    });
  }

  const { products, error, loading } = useFakeStoreAPI();
  
  if(loading) return <p>Products loading...</p>;
  if(error) return <p>{error.message}</p>;
  
  return (
    <>
      <NavBar selectedProducts={selectedProducts} />
      <Outlet context={[products, addProductToCart, selectedProducts] satisfies OutletContextType}/>
    </>
  )
}

export default App;