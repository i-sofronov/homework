import type { Post } from '../model/types';
import {apiClient} from "../../../shared/api/client.ts";

export const fetchPosts = async (): Promise<Post[]> => {
    const response = await apiClient.get<Post[]>('/posts');
    return response.data;
};