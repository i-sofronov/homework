import type {Album} from "../model/types.ts";
import {apiClient} from "../../../shared/api/client.ts";

export const fetchAlbums = async (userId: number): Promise<Album[]> => {
    const response = await apiClient.get<Album[]>(`/users/${userId}/albums`);
    return response.data;
};