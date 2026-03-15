import type {ReactElement} from "react";
import styles from './MainLayout.module.css';
import {useTheme} from "../../lib/theme/useTheme.ts";

interface MainLayoutProps{
    header: ReactElement
    footer: ReactElement
    postList: ReactElement
}

export const MainLayout = (props: MainLayoutProps) => {
    const { header, footer, postList } = props
    const { theme } = useTheme();

    return (
        <div id='app' className={`${styles.wrapper} ${theme}`}>
            <div className={styles.container}>
                {header}

                <main className={styles.main}>
                    {postList}
                </main>

                {footer}
            </div>
        </div>
    )
}