import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../Services/config";
const initialState={
    loading:false,
    products:[],
    error:""
}

const fetchProducts=createAsyncThunk("products/fetchProducts",()=>{
    return api.get("/products")
})

const productsSlice=createSlice({
    name:"products",
    initialState,
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.pending,(state,action)=>{
            state.loading=true;
        })
                builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.loading=false;
            state.products=action.payload;
        })
                builder.addCase(fetchProducts.rejected,(state,action)=>{
            state.loading=false;
            state.products=[];
            state.error=action.error.message;


        })
    }
})

export default productsSlice.reducer
export{fetchProducts}