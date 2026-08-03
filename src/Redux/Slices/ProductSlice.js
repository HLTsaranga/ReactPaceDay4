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