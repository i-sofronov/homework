import { baseApi } from '../../../shared/api/baseApi';
import type {Post} from "../model/types.ts";

export const postsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getPosts: builder.query<Post[], void>({
            query: () => '/posts',
            providesTags: (result) =>
                result
                    ? [
                        ...result.map(({ id }) => ({ type: 'Post' as const, id })),
                        { type: 'Post', id: 'LIST' },
                    ]
                    : [{ type: 'Post', id: 'LIST' }],
        }),
        getPostsByUserId: builder.query<Post[], number>({
            query: (userId) => `/posts?userId=${userId}`,
            providesTags: (result, error, userId) =>
                result
                    ? [
                        ...result.map(({ id }) => ({ type: 'Post' as const, id })),
                        { type: 'Post', id: `USER_${userId}` },
                    ]
                    : [{ type: 'Post', id: `USER_${userId}` }],
        }),
        getPostById: builder.query<Post, number>({
            query: (postId) => `/posts/${postId}`,
            providesTags: (result, error, postId) => [{ type: 'Post', id: postId }],
        }),
    }),
    overrideExisting: false,
});

export const { useGetPostsQuery, useGetPostsByUserIdQuery, useGetPostByIdQuery } = postsApi;