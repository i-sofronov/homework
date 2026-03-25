import {PostList} from "../../../widgets/PostList/ui/PostList.tsx";
import {withLoading} from "../../../shared/lib/hoc/withLoading.tsx";
import {fetchPosts} from "../../../entities/post/api/fetchPosts.ts";

export const PostsPage = withLoading(PostList, fetchPosts)