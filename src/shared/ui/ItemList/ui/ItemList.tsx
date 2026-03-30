import React from 'react';
import {EmptyListSign} from "../../EmptyListSign/EmptyListSign.tsx";

interface ItemListProps<T> {
    items: T[];
    renderItem: (item: T, index: number) => React.ReactNode;
    keyExtractor: (item: T, index: number) => string | number;
    emptyMessage?: string;
}

export function ItemList<T>({
    items,
    renderItem,
    keyExtractor,
    emptyMessage = 'Список пуст',
}: ItemListProps<T>) {
    if (!items.length) {
        return <EmptyListSign sign={emptyMessage}></EmptyListSign>;
    }

    return (
        <>
            {items.map((item, index) => (
                <React.Fragment key={keyExtractor(item, index)}>
                    {renderItem(item, index)}
                </React.Fragment>
            ))}
        </>
    );
}