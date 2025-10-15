import {createBrowserRouter, type RouteObject} from "react-router-dom";
import PublicRoute from "./PublicRoute.tsx";
import CustomerLayout from "../components/buyer/layout/CustomerLayout.tsx";
import AuthRoute from "./AuthRoute.tsx";
import LoginPage from "../pages/auth/LoginPage.tsx";
import Homepage from "../pages/buyer/Homepage.tsx";

export const routes: RouteObject[] = [
    {
        element: <PublicRoute/>,
        children: [
            {
                element: <CustomerLayout/>,
                children: [
                    {
                        path: "/",
                        element: <Homepage/>
                    }
                ]
            }
        ]
    },
    {
        element: <AuthRoute/>,
        children: [
            {
                element: <CustomerLayout/>,
                children: [
                    {
                        path: '/login',
                        element: <LoginPage/>
                    },
                ]
            }

        ]
    }
]
export const router = createBrowserRouter(routes);
