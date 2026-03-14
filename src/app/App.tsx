import './App.css'
import {MainLayout} from "../shared/layouts/MainLayout/MainLayout.tsx";
import {Header} from "../widgets/LayoutHeader/ui/Header.tsx";
import {Footer} from "../widgets/LayoutFooter/ui/Footer.tsx";
import {PostList} from "../widgets/PostList/ui/PostList.tsx";

function App() {
    return (
        <div id={'app'}>
            <MainLayout
                header={Header()}
                footer={Footer()}
                postList={PostList()}
            >
            </MainLayout>
        </div>
    )
}

export default App
