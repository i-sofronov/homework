import type {ReactElement, ReactNode} from "react";
import styles from './MainLayout.module.css';
import {useTheme} from "../../lib/theme/useTheme.ts";


interface MainLayoutProps {
    header: ReactElement;
    footer: ReactElement;
    children: ReactNode; // вместо postList
}

export const MainLayout = ({ header, footer, children }: MainLayoutProps) => {
    const { theme } = useTheme();
    return (
        <div id='app' className={`${styles.wrapper} ${theme}`}>
            <div className={styles.container}>
                {header}
                <main className={styles.main}>{children}</main>
                {footer}
            </div>
        </div>
    );
};