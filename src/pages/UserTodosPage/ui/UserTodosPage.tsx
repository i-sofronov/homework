import { useParams } from 'react-router-dom';
import { useGetTodosByUserIdQuery } from '../../../entities/todo/api/todosApi';
import { UserTabs } from '../../../widgets/UserTabs/ui/UserTabs';
import { UserTodo } from '../../../entities/todo/ui/UserTodo';
import { LoadingSpinner } from '../../../shared/ui/LoadingSpinner/LoadingSpinner';
import { EmptyListSign } from '../../../shared/ui/EmptyListSign/EmptyListSign';
import styles from './UserTodosPage.module.css';
import {useNotification} from "../../../shared/lib/notification/useNotification.ts";
import {useEffect, useRef} from "react";

export const UserTodosPage = () => {
    const { userId } = useParams<{ userId: string }>();
    const { data: todos, isLoading, error } = useGetTodosByUserIdQuery(Number(userId));
    const { showNotification } = useNotification();
    const errorShown = useRef(false);

    useEffect(() => {
        if (error && !errorShown.current) {
            errorShown.current = true;
            showNotification('error', 'Не удалось загрузить посты пользователя', 'Ошибка', 5000);
        }
    }, [error, showNotification]);

    if (isLoading) return <LoadingSpinner />;
    if (error) return <EmptyListSign sign="Не удалось получить данные" />;

    return (
        <div className={styles.todo}>
            <UserTabs userId={Number(userId)} />
            <div className={styles.todo__list}>
                {todos && todos.length > 0 ? (
                    todos.map((todo) => <UserTodo key={todo.id} {...todo} />)
                ) : (
                    <EmptyListSign sign="Список пуст" />
                )}
            </div>
        </div>
    );
};