<<<<<<< HEAD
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
=======
import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "./Slices/ProductSlice";

export const store = configureStore({
    reducer:{
        [productApi.reducerPath]: productApi.reducer,

    },
    middleware:(getDefaultMiddleware) =>{
        getDefaultMiddleware().concat(productApi.middleware),

    }
});
>>>>>>> 99d425f944da479de494a2395898c6440fdd2e8c
