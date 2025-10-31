import { createBrowserRouter, type RouteObject } from "react-router-dom";
import PublicRoute from "./PublicRoute.tsx";
import CustomerLayout from "../components/buyer/layout/CustomerLayout.tsx";
import AuthRoute from "./AuthRoute.tsx";
import LoginPage from "../pages/auth/LoginPage.tsx";
import Homepage from "../pages/buyer/Homepage.tsx";
import RequireAuth from "./RequireAuth.tsx";
import { ROLES } from "../constants/role.ts";
import AdminLayout from "../components/admin/layout/AdminLayout.tsx";
import CategoryPage from "../pages/admin/CategoryPage.tsx";
import ProductListingPage from "../pages/buyer/ProductListingPage.tsx";
import ProductDetailPage from "../pages/buyer/ProductDetailPage.tsx";
import DiscountPage from "../pages/admin/DiscountPage.tsx";
import RegisterPage from "../pages/auth/RegisterPage.tsx";
import VerifyEmailPage from "../pages/auth/VerifyEmailPage.tsx";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage.tsx";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage.tsx";
import CartPage from "../pages/buyer/CartPage.tsx";
import TransactionPage from "../pages/admin/TransactionPage.tsx";
import BlacklistedentryPage from "../pages/admin/BlacklistedentryPage.tsx";
import OrderPage from "../pages/admin/OrderPage.tsx";
import SellerLayout from "../components/seller/layout/SellerLayout.tsx";
// import SellerDashboard from "../pages/seller/SellerDashboard.tsx";
import SellerShopPage from "../pages/seller/SellerShopPage.tsx";
import SellerShopDetailPage from "../pages/seller/SellerShopDetailPage.tsx";
import MyAccountPage from "../pages/buyer/MyAccountPage.tsx";
import StaffSellerPage from "../pages/staff/SellerPage.tsx";
import StaffLayout from "../components/staff/layout/StaffLayout.tsx";
import SellerDetailPage from "../pages/staff/SellerDetailPage.tsx";
import SellerProductPage from "../pages/seller/SellerProductPage.tsx";
import SellerOrderPage from "../pages/seller/SellerOrderPage.tsx";
import CheckoutPage from "../pages/buyer/CheckoutPage.tsx";
import ContactPage from "../pages/buyer/ContactPage.tsx";
import VerifySellerPage from "../pages/admin/VerifySellerPage.tsx";
import SellerDetailPageOfAdmin from "../pages/admin/SellerDetailPageOfAdmin.tsx";
import UserPage from "../pages/admin/UserPage.tsx";
import ChatPage from "../pages/buyer/ChatPage.tsx";
import ProductPage from "../pages/admin/ProductPage.tsx";
import SupportTicketPage from "../pages/admin/SupportTicketPage.tsx";
import RefundPage from "../pages/admin/RefundPage.tsx";
import RegisterSellerPage from "../pages/buyer/RegisterSellerPage.tsx";

export const routes: RouteObject[] = [
    {
        element: <PublicRoute />,
        children: [
            {
                element: <CustomerLayout />,
                children: [
                    {
                        path: "/",
                        element: <Homepage />
                    },
                    {
                        path: "/products",
                        element: <ProductListingPage />
                    },
                    {
                        path: "/products/:id",
                        element: <ProductDetailPage />
                    },
                    {
                        path: "/contact",
                        element: <ContactPage />
                    },
                    {
                        path: '/register-seller',
                        element: <RegisterSellerPage />
                    }
                ]
            },

        ]
    },
    {
        element: <RequireAuth allowedRoles={[ROLES.BUYER]} />,
        children: [{
            element: <CustomerLayout />,
            children: [
                {
                    path: '/cart',
                    element: <CartPage />
                },
                {
                    path: '/checkout',
                    element: <CheckoutPage />
                },
                {
                    path: '/my-account',
                    element: <MyAccountPage />
                },
                {
                    path: '/my-account/addresses',
                    element: <MyAccountPage />
                },
                {
                    path: '/my-account/orders',
                    element: <MyAccountPage />
                },
                {
                    path: '/my-account/refunds',
                    element: <MyAccountPage />
                },
                {
                    path: '/chat',
                    element: <ChatPage />
                }
            ]
        }]
    },
    // {
    //     element: <RequireAuth allowedRoles={[ROLES.BUYER, ROLES.SELLER]} />,
    //     children: [{
    //         element: <CustomerLayout />,
    //         children: [
    //             {
    //                 path: '/register-seller',
    //                 element: <RegisterSellerPage />
    //             }
    //         ]
    //     }]
    // },
    {
        element: <AuthRoute />,
        children: [
            {
                element: <CustomerLayout />,
                children: [
                    {
                        path: '/login',
                        element: <LoginPage />
                    },
                    {
                        path: '/signup',
                        element: <RegisterPage />
                    },
                    {
                        path: '/verify-email',
                        element: <VerifyEmailPage />
                    },
                    {
                        path: '/forgot-password',
                        element: <ForgotPasswordPage />
                    },
                    {
                        path: '/reset-password',
                        element: <ResetPasswordPage />
                    },
                ]
            }

        ]
    },
    {
        element: <RequireAuth allowedRoles={[ROLES.ADMIN]} />,
        children: [
            {
                element: <AdminLayout />,
                children: [
                    {
                        path: "/admin/categories",
                        element: <CategoryPage />
                    },
                    {
                        path: "/admin/discounts",
                        element: <DiscountPage />
                    },
                    {
                        path: "/admin/transactions",
                        element: <TransactionPage />
                    },
                    {
                        path: "/admin/blacklistedenty",
                        element: <BlacklistedentryPage />
                    },
                    {
                        path: "/admin/orders",
                        element: <OrderPage />
                    },
                    {
                        path: "/admin/sellers",
                        element: <VerifySellerPage />
                    },
                    {
                        path: "/admin/sellers/:id",
                        element: <SellerDetailPageOfAdmin />
                    },
                    {
                        path: "/admin/users",
                        element: <UserPage />
                    },
                    {
                        path: "/admin/product",
                        element: <ProductPage />
                    },
                    {
                        path: "/admin/support-ticket",
                        element: <SupportTicketPage />
                    },
                    {
                        path: "/admin/refund",
                        element: <RefundPage />
                    },
                ]
            }
        ]
    },
    {
        element: <RequireAuth allowedRoles={[ROLES.STAFF]} />,
        children: [
            {
                element: <StaffLayout />,
                children: [
                    {
                        path: "/staff/dashboard",
                        element: <SellerProductPage />
                    },
                    {
                        path: "/staff/sellers",
                        element: <StaffSellerPage />
                    },
                    {
                        path: "/staff/sellers/:id",
                        element: <SellerDetailPage />
                    }
                ]
            }
        ]
    },
    {
        element: <RequireAuth allowedRoles={[ROLES.SELLER]} />,
        children: [
            {
                element: <SellerLayout />,
                children: [
                    {
                        path: "/seller/shop",
                        element: <SellerShopPage />
                    },
                    {
                        path: "/seller/shop/detail",
                        element: <SellerShopDetailPage />
                    },
                    {
                        path: "/seller/products",
                        element: <SellerProductPage />
                    },
                    {
                        path: "/seller/orders",
                        element: <SellerOrderPage />
                    },
                    {
                        path: "/seller/chat",
                        element: <ChatPage />
                    }
                ]
            }
        ]
    },

]
export const router = createBrowserRouter(routes);
