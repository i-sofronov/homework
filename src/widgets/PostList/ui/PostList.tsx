import {PostCard} from "../../../entities/post/ui/PostCard.tsx";
import type {Post} from "../../../entities/post/types.ts";
import styles from "./PostList.module.css"
import {Fragment} from "react";

export const PostList = () => {
    const posts:Post[] = [
        {
            id: 1,
            title: 'Post №1',
            text: 'Но высококачественный прототип будущего проекта позволяет оценить значение новых предложений. Прежде всего, современная методология разработки обеспечивает широкому кругу (специалистов) участие в формировании приоретизации разума над эмоциями.'
        },
        {
            id: 2,
            title: 'Post №2',
            text: 'Картельные сговоры не допускают ситуации, при которой непосредственные участники технического прогресса призывают нас к новым свершениям, которые, в свою очередь, должны быть своевременно верифицированы!'
        },
        {
            id: 3,
            title: 'Post №3',
            text: 'Лишь действия представителей оппозиции формируют глобальную экономическую сеть и при этом — объявлены нарушающими общечеловеческие нормы этики и морали.'
        },
    ];

    return (
        <div className={styles.posts}>
            {
                posts.map(post => (
                    <Fragment key={post.id}>
                        <PostCard
                            id={post.id}
                            title={post.title}
                            text={post.text}
                        ></PostCard>
                    </Fragment>
                ))
            }
        </div>
    )
}