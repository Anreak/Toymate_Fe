import {createBrowserRouter, type RouteObject} from "react-router-dom";
import PublicRoute from "./PublicRoute.tsx";
import CustomerLayout from "../components/buyer/layout/CustomerLayout.tsx";
import AuthRoute from "./AuthRoute.tsx";
import LoginPage from "../pages/auth/LoginPage.tsx";
import Homepage from "../pages/buyer/Homepage.tsx";
import RequireAuth from "./RequireAuth.tsx";
import {ROLES} from "../constants/role.ts";
import AdminLayout from "../components/admin/layout/AdminLayout.tsx";
import CategoryPage from "../pages/admin/CategoryPage.tsx";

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
            },
            {
                element: <AdminLayout/>,
                children: [
                    {
                        path: "/admin/categories",
                        element: <CategoryPage/>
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
    },
    {
        element: <RequireAuth allowedRoles={[ROLES.ADMIN]}/>,
        children: [
            {
                element: <AdminLayout/>,
                children: [
                    {
                        path: "/admin/categories",
                        element: <CategoryPage/>
                    }
                ]
            }
        ]
    }
]
export const router = createBrowserRouter(routes);
