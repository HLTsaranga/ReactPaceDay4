
import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "./Slices/ProductSlice";
import { usersApi } from "./Slices/UserSlice";
import { contactSlice } from "./Slices/ContactSlice";

export const Store = configureStore({
    reducer:{
        [productApi.reducerPath]: productApi.reducer,
        [usersApi.reducerPath]: usersApi.reducer,
        contact: contactSlice.reducer,

    },
    middleware:(getDefaultMiddleware) =>
        getDefaultMiddleware()
            .concat(productApi.middleware)
            .concat(usersApi.middleware),
            
});

export default Store;
