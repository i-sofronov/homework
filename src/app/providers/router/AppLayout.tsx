import { Header } from '../../../widgets/LayoutHeader/ui/Header';
import { Footer } from '../../../widgets/LayoutFooter/ui/Footer';
import { Outlet } from 'react-router-dom';
import {MainLayout} from "../../../shared/layouts/MainLayout/MainLayout.tsx";

export const AppLayout = () => {
    return (
        <MainLayout
            header={<Header />}
            footer={<Footer />}
        >
            <Outlet />
        </MainLayout>
    );
};