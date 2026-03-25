import {ThemeProvider} from "../shared/lib/theme/ThemeProvider.tsx";
import {NotificationProvider} from "../shared/lib/notification/NotificationProvider.tsx";
import {NotificationContainer} from "../shared/ui/Notification/NotificationContainer.tsx";
import {AppRouter} from "./providers/router";

function App() {
    return (
        <ThemeProvider>
            <NotificationProvider>
                <AppRouter />
                <NotificationContainer></NotificationContainer>

            </NotificationProvider>
        </ThemeProvider>
    )
}

export default App
