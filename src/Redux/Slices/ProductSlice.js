import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://fakestoreapi.com/' }), // Your base URL
  endpoints: (builder) => ({
    // 👇 The name here determines the hook name: "getProduct" -> "useGetProductQuery"
    getProduct: builder.query({
      query: () => 'products',
    }),
  }),
});

// 👇 CRITICAL: You must export the generated hook like this:
export const { useGetProductQuery } = productApi;