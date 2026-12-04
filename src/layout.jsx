import { Outlet } from "react-router";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { VougeAPI } from "./api/axios";

export function Layout() {
    // fetch("https://ecommerce-backend-pgic.onrender.com").then((res) => {
    //     const response = res.json()
    //     response.then((data) => {
    //         console.log(data)
    //     })
    // }).catch(() => {
    //     console.log("error")
    // })

    // async function FetchUser() {
    //     const res = await fetch("https://ecommerce-backend-pgic.onrender.com")
    //     console.log(res)
    //     const data = await res.json();
    //     console.log(data)
    // }

    // FetchUser()

    //using axios
    // async function FetchUser() {
    //     const res = await VougeAPI.get('api/v1/health');

    //     // const data = await res.json();
    //     console.log(res.data)
    // }

    // FetchUser()

    return (
        <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-primary font-sans text-[#191919]">
            {/* Navbar */}
            <Header />
            <Outlet />
            < Footer />
        </section>
    )
}