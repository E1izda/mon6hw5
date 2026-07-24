import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import { Header } from '../components/header/header'

export const Layout = () => {
    return (
        <>
            <Header />
            <main className="wrapper">
                <Outlet />
            </main>
            <Toaster richColors position="top-right" />
        </>
    )
}