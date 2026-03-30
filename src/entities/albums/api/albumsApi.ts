import { baseApi } from '../../../shared/api/baseApi';
import type {Album} from "../model/types.ts";

export const albumsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getAlbumsByUserId: builder.query<Album[], number>({
            query: (userId) => `/users/${userId}/albums`,
            providesTags: (result, error, userId) =>
                result
                    ? [
                        ...result.map(({ id }) => ({ type: 'Album' as const, id })),
                        { type: 'Album', id: `USER_${userId}` },
                    ]
                    : [{ type: 'Album', id: `USER_${userId}` }],
        }),
    }),
});

export const { useGetAlbumsByUserIdQuery } = albumsApi;