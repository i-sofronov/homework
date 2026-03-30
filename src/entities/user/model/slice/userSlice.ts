import { createSlice, createEntityAdapter, type PayloadAction } from '@reduxjs/toolkit';
import type {User} from "../types.ts";
import type {RootState} from "../../../../app/providers/store/store.ts";
import {usersApi} from "../../api/usersApi.ts";

export const usersAdapter = createEntityAdapter<User>({
    selectId: (user:User) => user.id,
});

const initialState = usersAdapter.getInitialState();

const userSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        addUsers: (state, action: PayloadAction<User[]>) => {
            usersAdapter.upsertMany(state, action.payload);
        },
        addUser: (state, action: PayloadAction<User>) => {
            usersAdapter.upsertOne(state, action.payload);
        },
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(
                usersApi.endpoints.getUsers.matchFulfilled,
                (state, { payload }) => {
                    usersAdapter.upsertMany(state, payload);
                }
            )
            .addMatcher(
                usersApi.endpoints.getUserById.matchFulfilled,
                (state, { payload }) => {
                    usersAdapter.upsertOne(state, payload);
                }
            );
    },
});

export const { addUsers, addUser } = userSlice.actions;

export default userSlice.reducer;

export const {
    selectAll: selectAllUsers,
    selectById: selectUserById,
} = usersAdapter.getSelectors((state: RootState) => state.users);