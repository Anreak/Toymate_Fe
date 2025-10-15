import Header from "./Header.tsx";
import {Outlet} from "react-router-dom";
import Footer from "./Footer.tsx";

const CustomerLayout = () => {
    return <div className="flex flex-col min-h-screen">
        <Header/>
        <main className="flex-1 pt-10">
            <Outlet/>
        </main>
        <Footer/>
    </div>
}
export default CustomerLayout;