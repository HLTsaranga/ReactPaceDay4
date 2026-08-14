import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "./Slices/ProductSlice";
import { usersApi } from "./Slices/UserSlice";


export const Store = configureStore({
    reducer:{
        [productApi.reducerPath]: productApi.reducer,
        [usersApi.reducerPath]: usersApi.reducer,

    },
    middleware:(getDefaultMiddleware) =>
        getDefaultMiddleware()
            .concat(productApi.middleware)
            .concat(usersApi.middleware),
            
});

export default Store;