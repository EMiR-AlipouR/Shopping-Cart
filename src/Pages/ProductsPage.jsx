import React, { useEffect, useState } from "react";
// import { useProducts } from "../context/ProductsContext";
import Card from "../Components/Card";
import Loader from "../Components/Loader";
import {
  filterProducts,
  getInitialParams,
  searchProducts,
} from "../helpers/helper";
import { useSearchParams } from "react-router-dom";
import SearchBox from "../Components/searchBox";
import SideBar from "../Components/SideBar";
// ---------------------redux----------------------
import { useSelector } from "react-redux";
// import { useDispatch } from "react-redux";
import { useDispatch } from "react-redux";
import { fetchProducts } from "../feature/products/productsSlice";
// ---------------------redux/----------------------

// ---------------------------function---------------------------------------
function ProductsPage() {
  // ---------------------redux----------------------
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

const {loading,products,error}=useSelector(state=>state.products)

console.log("product-Redux",products)
  // ---------------------redux/----------------------

  // const products = useProducts();
  // const products = [];
  const [search, setSearch] = useState([]);
  const [displayed, setDisplayed] = useState([]);
  const [query, setQuery] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  // ------------------------------------------------------------------

  useEffect(() => {
    setDisplayed(products);
    setQuery(getInitialParams(searchParams));
    setSearch(query.search || "");
  }, [products]); //[products] in this []

  //Query useEffect
  useEffect(() => {
    setSearchParams(query);
    let finalProducts = searchProducts(products, query.search);
    finalProducts = filterProducts(finalProducts, query.category);
    setDisplayed(finalProducts);
    // console.log("finalSearch : ", finalProducts);
  }, [query]);

  // ------------------------------------------------------------------

  // ------------------------------------------------------------------

  return (
    <>
      <SearchBox
        search={search}
        setSearch={setSearch}
        query={query}
        setQuery={setQuery}
      />
      <div className="flex justify-between ">
        <div className="w-full flex  flex-wrap justify-stat gap-1.5">
          {loading && <Loader />}
          {/* {!displayed.length && <Loader />} */}
          {displayed.map((product) => (
            <Card key={product.id} data={product} />
          ))}
        </div>
        <div>
          <SideBar query={query} setQuery={setQuery} />
        </div>
      </div>
    </>
  );
}

export default ProductsPage;

// myApi
// https://fakestoreapi.com/products/1
