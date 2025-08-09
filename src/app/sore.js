import { configureStore } from "@reduxjs/toolkit";
import productReducer from"../feature/products/productsSlice"
import cartReducer from "../feature/cart/cartSlice"
const store=configureStore({
    reducer:{
        products:productReducer,
        cart:cartReducer
    }
})

export default store