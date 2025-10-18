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
import ProductListingPage from "../pages/buyer/ProductListingPage.tsx";
import ProductDetailPage from "../pages/buyer/ProductDetailPage.tsx";
<<<<<<< HEAD
import DiscountPage from "../pages/admin/DiscountPage.tsx";
=======
import RegisterPage from "../pages/auth/RegisterPage.tsx";
import VerifyEmailPage from "../pages/auth/VerifyEmailPage.tsx";
>>>>>>> 43b7a7ce4a9a4ea9052ad98b7e07016b16727a02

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
                    },
                    {
                        path: "/products",
                        element: <ProductListingPage/>
                    },
                    {
                        path: "/products/:id",
                        element: <ProductDetailPage/>
                    }
                ]
            },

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
                    {
                        path: '/signup',
                        element: <RegisterPage/>
                    },
                    {
                        path: '/verify-email',
                        element: <VerifyEmailPage/>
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
                    },
                    {
                        path: "/admin/discounts",
                        element: <DiscountPage/>
                    }
                ]
            }
        ]
    }
]
export const router = createBrowserRouter(routes);
