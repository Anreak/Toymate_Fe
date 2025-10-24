import Header from "./Header.tsx";
import {Outlet, useLocation} from "react-router-dom";
import Footer from "./Footer.tsx";

const CustomerLayout = () => {
    const location = useLocation();
    return <div className="flex flex-col min-h-screen">
        <Header/>
        <main className="flex-1 pt-20">
            <Outlet/>
        </main>
        {!location.pathname.includes("/chat") && <Footer/>}
    </div>
}
export default CustomerLayout;