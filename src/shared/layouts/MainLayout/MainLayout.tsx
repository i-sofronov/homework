import type {ReactElement} from "react";
import styles from './MainLayout.module.css';

interface MainLayoutProps{
    header: ReactElement
    footer: ReactElement
    postList: ReactElement
}

export const MainLayout = (props: MainLayoutProps) => {
    const { header, footer, postList } = props

    return (
        <div className={styles.wrapper}>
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