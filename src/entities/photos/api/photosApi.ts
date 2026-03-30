import { baseApi } from '../../../shared/api/baseApi';
import type {Photo} from "../model/types.ts";

export const photosApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getPhotosByAlbumId: builder.query<Photo[], number>({
            query: (albumId) => `/albums/${albumId}/photos`,
            providesTags: (result, error, albumId) =>
                result
                    ? [
                        ...result.map(({ id }) => ({ type: 'Photo' as const, id })),
                        { type: 'Photo', id: `ALBUM_${albumId}` },
                    ]
                    : [{ type: 'Photo', id: `ALBUM_${albumId}` }],
        }),
    }),
});

export const { useGetPhotosByAlbumIdQuery } = photosApi;