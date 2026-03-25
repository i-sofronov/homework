import type {Photo} from "../model/types.ts";
import {apiClient} from "../../../shared/api/client.ts";

export const fetchPhotos = async (albumId: number): Promise<Photo[]> => {
    const response = await apiClient.get<Photo[]>(`/albums/${albumId}/photos`);
    return response.data;
};