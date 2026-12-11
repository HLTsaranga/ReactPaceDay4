<<<<<<< HEAD
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://fakestoreapi.com/' }), // Your base URL
  endpoints: (builder) => ({
    //  The name here determines the hook name: "getProduct" -> "useGetProductQuery"
    getProduct: builder.query({
      query: () => 'products',
    }),
  }),
});

// CRITICAL: You must export the generated hook like this:
export const { useGetProductQuery } = productApi;
=======
import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
    reducerPath: "productApi",
    baseQuery: fetchBaseQuery({ baseUrl: "https://fakestoreapi.com" }),
    endpoints: (builder) => ({
        getPrducts: builder.query({
            query: () => "products",
        }),
    }),
});

//expoert hools generated for the query endpoint
export const {useGetProductQuery} = productApi;
>>>>>>> 99d425f944da479de494a2395898c6440fdd2e8c
