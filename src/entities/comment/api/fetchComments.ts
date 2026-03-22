import type {CommentType} from "../model/types.ts";
import {apiClient} from "../../../shared/api/client.ts";

export const fetchComments = async (postId: number): Promise<CommentType[]> => {
    const response = await apiClient.get<CommentType[]>(`/posts/${postId}/comments?_limit=10`);//лимит по комментам пока захардкодил
    return response.data;
};