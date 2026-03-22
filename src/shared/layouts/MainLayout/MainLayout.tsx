import type {ReactElement} from "react";
import styles from './MainLayout.module.css';
import {useTheme} from "../../lib/theme/useTheme.ts";
import {Header} from "../../../widgets/LayoutHeader/ui/Header.tsx";
import {Footer} from "../../../widgets/LayoutFooter/ui/Footer.tsx";

interface MainLayoutProps{
    postList: ReactElement
}

export const MainLayout = (props: MainLayoutProps) => {
    const { postList } = props
    const { theme } = useTheme();

    return (
        <div id='app' className={`${styles.wrapper} ${theme}`}>
            <div className={styles.container}>
                <Header></Header>

                <main className={styles.main}>
                    {postList}
                </main>

                <Footer></Footer>
            </div>
        </div>
    )
}