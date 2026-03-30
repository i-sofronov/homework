import {createBrowserRouter} from 'react-router-dom';
import {PostsPage} from "../../../pages/PostsPage/ui/PostsPage.tsx";
import {UserAlbumPage} from "../../../pages/UserAlbumPage/ui/UserAlbumPage.tsx";
import {AlbumPhotosPage} from "../../../pages/AlbumPhotosPage/ui/AlbumPhotosPage.tsx";
import {UserTodosPage} from "../../../pages/UserTodosPage/ui/UserTodosPage.tsx";
import {UserPostsPage} from "../../../pages/UserPostsPage/ui/UserPostsPage.tsx";
import {AppLayout} from "./AppLayout.tsx";
import {PostsDetailsPage} from "../../../pages/PostsDetailsPage/ui/PostsDetailsPage.tsx";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <AppLayout/>,
        children: [
            { index: true, element: <PostsPage /> },
            { path: 'posts', element: <PostsPage /> },
            { path: 'posts/:postId', element: <PostsDetailsPage /> },
            { path: 'users/:userId/albums', element: <UserAlbumPage /> },
            { path: 'albums/:albumId/photos', element: <AlbumPhotosPage /> },
            { path: 'users/:userId/todos', element: <UserTodosPage /> },
            { path: 'users/:userId/posts', element: <UserPostsPage /> },
        ],
    },
]);