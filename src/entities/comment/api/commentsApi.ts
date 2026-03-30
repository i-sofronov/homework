import { baseApi } from '../../../shared/api/baseApi';
import type {CommentType} from "../model/types.ts";

export const commentsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getCommentsByPostId: builder.query<CommentType[], number>({
            query: (postId) => `/posts/${postId}/comments?_limit=10`,
            providesTags: (result, error, postId) =>
                result
                    ? [
                        ...result.map(({ id }) => ({ type: 'Comment' as const, id })),
                        { type: 'Comment', id: `POST_${postId}` },
                    ]
                    : [{ type: 'Comment', id: `POST_${postId}` }],
        }),
    }),
});

export const { useGetCommentsByPostIdQuery } = commentsApi;