import {useParams} from "react-router-dom";
import {useCallback, useEffect, useRef, useState} from "react";
import {useNotification} from "../../../shared/lib/notification/useNotification.ts";
import {fetchAlbums} from "../../../entities/albums/api/fetchAlbums.ts";
import {LoadingSpinner} from "../../../shared/ui/LoadingSpinner/LoadingSpinner.tsx";
import styles from "./UserTodosPage.module.css";
import {UserTabs} from "../../../widgets/UserTabs/ui/UserTabs.tsx";
import {UserTodo} from "../../../entities/todo/ui/UserTodo.tsx";
import type {Todo} from "../../../entities/todo/model/types.ts";
import {fetchTodos} from "../../../entities/todo/api/fetchTodos.ts";
import {EmptyListSign} from "../../../shared/ui/EmptyListSign/EmptyListSign.tsx";

export const UserTodosPage = ()=> {
    const params = useParams<{ userId: string }>();
    const userId = Number(params.userId)

    const [isLoading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [data, setData] = useState<Todo[]>([]);

    const notificationShown = useRef(false);
    const { showNotification } = useNotification();

    const fetchDataCallback = useCallback(() => {
        setLoading(true)

        fetchTodos(userId)
            .then((result) => {
                setData(result);
                setLoading(false);
            })
            .catch(() => {
                setError('Ошибка! Невозможно загрузить данные');
                setLoading(false);
            })
            .finally(() => setLoading(false));
    }, [fetchAlbums, userId]);

    useEffect(() => {
        fetchDataCallback();
    }, [fetchDataCallback]);

    useEffect(() => {
        if (error && !notificationShown.current) {
            notificationShown.current = true;
            showNotification('error', 'Не удалось загрузить данные', 'Беда!', 5000);
        }
    }, [error, showNotification]);

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className={styles.todo}>
            <UserTabs userId={userId} />
            <div className={styles.todo__list}>
                {data.length > 0 ? data.map(todo => (
                    <UserTodo
                        key={todo.id}
                        {...todo}
                    ></UserTodo>
                )) : <EmptyListSign sign={'Список пуст'}></EmptyListSign>}
            </div>
        </div>
    );
}