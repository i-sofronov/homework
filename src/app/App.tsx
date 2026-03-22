import {MainLayout} from "../shared/layouts/MainLayout/MainLayout.tsx";
import PostList from "../widgets/PostList/ui/PostList.tsx";
import {ThemeProvider} from "../shared/lib/theme/ThemeProvider.tsx";
import {NotificationProvider} from "../shared/lib/notification/NotificationProvider.tsx";
import {NotificationContainer} from "../shared/ui/Notification/NotificationContainer.tsx";

function App() {
    return (
        <ThemeProvider>
            <NotificationProvider>
                <MainLayout
                    postList={<PostList/>}
                >
                </MainLayout>

                <NotificationContainer></NotificationContainer>

            </NotificationProvider>
        </ThemeProvider>
    )
}

export default App
