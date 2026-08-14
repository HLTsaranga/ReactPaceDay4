import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "./Slices/ProductSlice";


export const Store = configureStore({
    reducer:{
        [productApi.reducerPath]: productApi.reducer,

    },
    middleware:(getDefaultMiddleware) =>
        getDefaultMiddleware().concat(productApi.middleware),

    
});



export default Store;