import { Outlet } from "react-router-dom";
import HomeFooter from "../components/shared/HomeFooter";
import HomeTopNav from "../components/shared/Hometopbar";

export default function Homelayout(){
    return(
        <div className="d-flex flex-column min-vh-100">
            {/* Top Navigation */}
            <HomeTopNav />

            {/* Main Content */}
            <main className="flex-grow-1">
                <Outlet />
            </main>

            {/* Footer */}
            <HomeFooter />
        </div>
    )
}