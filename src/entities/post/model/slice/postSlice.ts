import { createSlice, createEntityAdapter, type PayloadAction } from '@reduxjs/toolkit';
import type {Post} from "../types.ts";
import type {RootState} from "../../../../app/providers/store/store.ts";
import {postsApi} from "../../api/postsApi.ts";

export const postsAdapter = createEntityAdapter<Post>({
    selectId: (post: Post) => post.id,
    sortComparer: (a, b) => a.id - b.id,
});

const initialState = postsAdapter.getInitialState();

const postSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        addPosts: (state, action: PayloadAction<Post[]>) => {
            postsAdapter.upsertMany(state, action.payload);
        },
        addPost: (state, action: PayloadAction<Post>) => {
            postsAdapter.upsertOne(state, action.payload);
        },
        removePost: (state, action: PayloadAction<number>) => {
            postsAdapter.removeOne(state, action.payload);
        },
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(
                postsApi.endpoints.getPosts.matchFulfilled,
                (state, { payload }) => {
                    postsAdapter.upsertMany(state, payload);
                }
            )
            .addMatcher(
                postsApi.endpoints.getPostsByUserId.matchFulfilled,
                (state, { payload }) => {
                    postsAdapter.upsertMany(state, payload);
                }
            )
            .addMatcher(
                postsApi.endpoints.getPostById.matchFulfilled,
                (state, { payload }) => {
                    postsAdapter.upsertOne(state, payload);
                }
            );
    },
});

export const { addPosts, addPost, removePost } = postSlice.actions;

export default postSlice.reducer;

export const {
    selectAll: selectAllPosts,
    selectById: selectPostById,
    selectIds: selectPostIds,
} = postsAdapter.getSelectors((state: RootState) => state.posts);