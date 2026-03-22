import { type ComponentType, useCallback, useEffect, useRef, useState } from "react";
import { useNotification } from "../notification/useNotification.ts";
import { LoadingSpinner } from "../../ui/LoadingSpinner/LoadingSpinner.tsx";

interface WithLoadingProps<T> {
    data: T[];
    loading: boolean;
    error: string | null;
}

type FetchDataFn<P, T> = (props: P) => Promise<T[]>;
type ShouldLoadFn<P> = (props: P) => boolean;

export function withLoading<T, P>(
    WrappedComponent: ComponentType<P & WithLoadingProps<T>>,
    fetchData: FetchDataFn<Omit<P, keyof WithLoadingProps<T>>, T>,
    shouldLoad?: ShouldLoadFn<Omit<P, keyof WithLoadingProps<T>>>
) {
    return (props: Omit<P, keyof WithLoadingProps<T>>) => {
        const [isLoading, setLoading] = useState(false);
        const [error, setError] = useState<string | null>(null);
        const [data, setData] = useState<T[]>([]);

        const { showNotification } = useNotification();
        const notificationShown = useRef(false);

        const fetchDataCallback = useCallback(() => {
            if (typeof shouldLoad === 'function' && !shouldLoad(props)) return;

            setLoading(true)

            fetchData(props)
                .then((result) => {
                    setData(result);
                    setLoading(false);
                })
                .catch(() => {
                    setError('Ошибка! Невозможно загрузить данные');
                    setLoading(false);
                })
                .finally(() => setLoading(false));
        }, [fetchData, props, shouldLoad]);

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
            <WrappedComponent
                {...(props as P)}
                data={data}
                loading={isLoading}
                error={error}
            />
        );
    };
}