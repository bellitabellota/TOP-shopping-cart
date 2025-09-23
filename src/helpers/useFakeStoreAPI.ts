import { useState, useEffect } from "react";
import type { ProductType } from "../types/productType";
import type { ErrorType } from "../types/errorType";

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
      return response.json() as Promise<ProductType[]>
    })
    .then((data) => {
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