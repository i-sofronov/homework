import {PostCard} from "../../../entities/post/ui/PostCard.tsx";
import type {Post} from "../../../entities/post/model/types.ts";
import styles from "./PostList.module.css"
import {Fragment, useCallback, useMemo, useState} from "react";
import {filterByLength} from "../../../features/PostLengthFilter/lib/filterByLength.ts";
import {PostLengthFilter} from "../../../features/PostLengthFilter/ui/PostLengthFilter.tsx";
import {EmptyListSign} from "../../../shared/ui/EmptyListSign/EmptyListSign.tsx";

interface PostListProps {
    data: Post[] | null;
    loading?: boolean;
    error?: Error | null;
}

export const PostList = ({ data }: PostListProps ) => {
    const [minLength, setMinLength] = useState(0);

    const filteredPosts = useMemo(() => {
        return filterByLength(data || [], minLength);
    }, [data, minLength]);

    const handleMinLengthChange = useCallback((value: number) => {
        setMinLength(value);
    }, []);

    return (
        <div className={styles.posts}>

            <div className={styles.filter}>
                <div className={styles.filter__content}>
                    <div className={styles.filter__header}>
                        <p className={styles.filter__title}>
                            Фильтр
                        </p>
                    </div>
                    <div className={styles.filter_body}>
                        <PostLengthFilter
                            minLength={minLength}
                            onMinLengthChange={handleMinLengthChange}
                        />
                    </div>
                </div>
            </div>

            {
                (filteredPosts && filteredPosts.length > 0) ?
                    filteredPosts.map(post => (
                        <Fragment key={post.id}>
                            <PostCard
                                {...post}
                            ></PostCard>
                        </Fragment>
                    ))
                : <EmptyListSign sign={'Список пуст'}></EmptyListSign>
            }
        </div>
    )
}