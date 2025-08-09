import { useEffect, useState } from "react";

const shortenText = (text) => {
  return text.split(" ").slice(0, 3).join("");
};
//rendering : false ====>
// for search==>
const searchProducts = (products, search) => {
  if (!search) return products;
  const searchedProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search)
  );
  return searchedProducts;
};
//for category
const filterProducts = (products, category) => {
  if (!category) return products;
  const filteredProducts = products.filter((c) => c.category == category);
  return filteredProducts;
};

const createQueryObject = (currentQuery, newQuery) => {
  if (newQuery.category === "all") {
    const { category, ...res } = currentQuery;
    return res;
  }
  if (newQuery.search === "") {
    const { search, ...res } = currentQuery;
    return res;
  }
  return { ...currentQuery, ...newQuery };
};

const getInitialParams = (searchParams) => {
  const query = {};
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  if (category) query.category = category;
  if (search) query.search = search;
  return query;
};

// const sumProducts = (products) => {
//   const itemsCounter = products.reduce(
//     (counter, product) => counter + product.quantity,
//     0
//   );
//   const total = products
//     .reduce((total, product) => total + product.price * product.quantity, 0)
//     .toFixed(2);
//   return { itemsCounter, total };
// };
  const sumPrice=(products)=>{
      return products
    .reduce((total, product) => total + product.price * product.quantity, 0)
    .toFixed(2);
  }
  const sumQuantity=(products)=>{
      return products.reduce(
    (counter, product) => counter + product.quantity,
    0
  )
  }

const productQuantity = (state, id) => {
  const index = state.selectedItems.findIndex((item) => item.id === id);
  // console.log("index found: ", index ," state.id",state.selectedItems.id," id : ",id);
  if (index === -1) {
    // console.log(index ,"index")
    return 0;
  } else {
    // console.log(index ,"index")

    return state.selectedItems[index].quantity;
  }
};

  const useLocalStorage=(key,initialValue)=>{
    const[value,setValue]=useState(()=>{
      const keyItem=localStorage.getItem(key);
      return keyItem?JSON.parse(keyItem):initialValue;
    })
    useEffect(()=>{
      localStorage.setItem(key,JSON.stringify(value))

    },[value])
    return [value,setValue];
  }

export {
  useLocalStorage,
  productQuantity,
  sumPrice,
  shortenText,
  searchProducts,
  filterProducts,
  createQueryObject,
  getInitialParams,
  sumQuantity
};
