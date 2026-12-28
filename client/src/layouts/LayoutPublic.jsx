import { Outlet } from "react-router";

export default function LayoutPublic({ children }) {
    return (

        <main>
            <Outlet />{children}
        </main>
    )
}
