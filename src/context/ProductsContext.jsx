import  { createContext, useEffect, useState } from "react";
import { useContext } from "react";
import api from "../Services/config";
const productsContext = createContext();
function ProductsProvider({children}) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setProducts(await api.get("/products"));
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchProducts();
  }, []);
  
  return (
    <>
      <productsContext.Provider value={products}>
        {children}
      </productsContext.Provider>
    </>
  );
}
const useProducts=()=>{
    // const products=
    return useContext(productsContext);
    // return products;
}
const useProductsDetails=(id)=>{
  const products=useContext(productsContext);
  const result=products.find(item=>item.id===id)
  return result
}
  
export  {useProducts,ProductsProvider,useProductsDetails};


