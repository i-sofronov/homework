import { baseApi } from '../../../shared/api/baseApi';
import type {Todo} from "../model/types.ts";

export const todosApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getTodosByUserId: builder.query<Todo[], number>({
            query: (userId) => `/users/${userId}/todos`,
            providesTags: (result, error, userId) =>
                result
                    ? [
                        ...result.map(({ id }) => ({ type: 'Todo' as const, id })),
                        { type: 'Todo', id: `USER_${userId}` },
                    ]
                    : [{ type: 'Todo', id: `USER_${userId}` }],
        }),
    }),
});

export const { useGetTodosByUserIdQuery } = todosApi;