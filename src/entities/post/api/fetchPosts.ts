import type { Post } from '../model/types';
import {apiClient} from "../../../shared/api/client.ts";

export const fetchPosts = async (): Promise<Post[]> => {
    const response = await apiClient.get<Post[]>('/posts');
    return response.data;
};

export const fetchPostsByUserId = async (userId: number): Promise<Post[]> => {
    const response = await apiClient.get<Post[]>('/posts', {
        params: { userId }
    });
    return response.data;
};

export const fetchPostById = async (postId: number): Promise<Post> => {
    const response = await apiClient.get<Post>('/posts/' + postId);
    return response.data;
};