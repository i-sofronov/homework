import {ThemeProvider} from "../shared/lib/theme/ThemeProvider.tsx";
import {NotificationProvider} from "../shared/lib/notification/NotificationProvider.tsx";
import {NotificationContainer} from "../shared/ui/Notification/NotificationContainer.tsx";
import {AppRouter} from "./providers/router";
import {Provider} from "react-redux";
import {store} from "./providers/store/store.ts";

function App() {
    return (
        <Provider store={store}>
            <ThemeProvider>
                <NotificationProvider>
                    <AppRouter />
                    <NotificationContainer></NotificationContainer>

                </NotificationProvider>
            </ThemeProvider>
        </Provider>
    )
}

export default App
