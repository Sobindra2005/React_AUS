import { Outlet } from "react-router";
import { Header } from "./components/header";
import { Footer } from "./components/footer";

export function Layout() {
    return (
        <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-primary font-sans text-[#191919]">
            {/* Navbar */}
            <Header />
            <Outlet />
            < Footer />
        </section>
    )
}