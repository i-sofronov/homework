import type {Todo} from "../model/types.ts";
import {apiClient} from "../../../shared/api/client.ts";

export const fetchTodos = async (userId: number): Promise<Todo[]> => {
    const response = await apiClient.get<Todo[]>(`/users/${userId}/todos`);
    return response.data;
};