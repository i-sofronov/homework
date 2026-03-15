import './App.css'
import {MainLayout} from "../shared/layouts/MainLayout/MainLayout.tsx";
import {Header} from "../widgets/LayoutHeader/ui/Header.tsx";
import {Footer} from "../widgets/LayoutFooter/ui/Footer.tsx";
import {PostList} from "../widgets/PostList/ui/PostList.tsx";
import {ThemeProvider} from "../shared/lib/theme/ThemeProvider.tsx";

function App() {
    return (
        <ThemeProvider>
            <MainLayout
                header={Header()}
                footer={Footer()}
                postList={PostList()}
            >
            </MainLayout>
        </ThemeProvider>
    )
}

export default App
