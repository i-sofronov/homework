import { useState, useEffect } from 'react';
import { fetchPosts, fetchPostsByUserId } from '../../../../entities/post/api/fetchPosts.ts';
import type { Post } from '../../../../entities/post/model/types.ts';
import {useParams} from "react-router-dom";

export const usePosts = (userId?: number) => {
    const [data, setData] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const params = useParams();

    let currentUserId = userId;

    if(!currentUserId){
        const id = params.userId;
        currentUserId = id !== undefined ? Number(id) : undefined
    }

    useEffect(() => {
        setLoading(true);
        const fetchPromise = currentUserId !== undefined
            ? fetchPostsByUserId(currentUserId)
            : fetchPosts();

        fetchPromise
            .then(posts => {
                setData(posts);
                setError(null);
            })
            .catch(err => {
                setError(err.message);
            })
            .finally(() => setLoading(false));
    }, [userId]);

    return { data, loading, error };
};