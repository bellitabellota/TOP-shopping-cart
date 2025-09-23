import { useState, useEffect } from "react";
import type { ProductType } from "../types/productType";
import type { ErrorType } from "../types/errorType";

function isProduct(product: any): product is ProductType {
  return (
    product &&
    typeof product.id === "number" &&
    typeof product.title === "string" &&
    typeof product.price === "number" &&
    typeof product.description === "string" &&
    typeof product.category === "string" &&
    typeof product.image === "string"
  );
}

function isProductArray(data: any): data is ProductType[] {
  return Array.isArray(data) && data.every(isProduct);
}

const useFakeStoreAPI = () => {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [error, setError] = useState<ErrorType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products', { mode: "cors" })
    .then(response => {
      if(!response.ok) {
        throw new Error("server error")
      }
      return response.json()
    })
    .then((data) => {
      if (!isProductArray(data)) {
        throw new Error("Invalid product data from API");
      }
      setProducts(data)}
    )
    .catch(error => {
      setError(error)
    })
    .finally(()=> setLoading(false))
    
  }, []);

  return { products, error, loading };
}

export default useFakeStoreAPI;