import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";



export const usersApi = createApi({
    reducerPath: "usersApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://jsonplaceholder.typicode.com/",
    }),

    endpoints: (builder) =>({
        getUsers: builder.query({
            query: () => "users",
        }),
        
        getUserPosts: builder.query({
            query: (userId) => `posts?userId=${userId}`,
        }),
    }),
});

//export the generated hook for the getUsers query
const {useGetUsersQuery, useGetUserPostsQuery } = usersApi;
export {useGetUsersQuery, useGetUserPostsQuery};
