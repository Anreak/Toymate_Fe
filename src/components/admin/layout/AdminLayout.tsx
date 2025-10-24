import { Suspense, useState } from "react"
import { Grid, Layout, Menu, theme } from "antd"
import { Outlet, useLocation, useNavigate } from "react-router-dom"
import Header from "./Header.jsx"
import Logo from "../../common/Logo.tsx"
// import { LuLayoutDashboard } from "react-icons/lu";
import { BiBook } from "react-icons/bi";
import { FaUserCheck } from "react-icons/fa6";
import { RiDiscountPercentLine, RiProductHuntLine, RiRefund2Fill } from "react-icons/ri";
import { MdCategory } from "react-icons/md";
import { AiOutlineTransaction } from "react-icons/ai";
import { FaClipboardList, FaRegUser } from "react-icons/fa";
import { LuTicket } from "react-icons/lu";



const { Sider } = Layout
const { useBreakpoint } = Grid

const adminMenuItems = [
    // {
    //     key: "1",
    //     label: "DASHBOARD",
    //     path: "/admin/dashboard",
    //     icon: <LuLayoutDashboard size={20} />
    // },
    {
        key: "2",
        label: "CATEGORY",
        path: "/admin/categories",
        icon: <MdCategory size={20} />
    },
    {
        key: "3",
        label: "DISCOUNT",
        path: "/admin/discounts",
        icon: <RiDiscountPercentLine size={20} />
    },
    {
        key: "4",
        label: "ORDER",
        path: "/admin/orders",
        icon: <BiBook size={20} />
    },
    {
        key: "5",
        label: "TRANSACTION",
        path: "/admin/transactions",
        icon: <AiOutlineTransaction size={20} />
    },
    {
        key: "6",
        label: "VERIFY SELLER",
        path: "/admin/sellers",
        icon: <FaUserCheck size={20} />
    },
    {
        key: "7",
        label: "BLACKLIST",
        path: "/admin/blacklistedenty",
        icon: <FaClipboardList size={20} />
    },
    {
        key: "8",
        label: "USER",
        path: "/admin/users",
        icon: <FaRegUser size={20} />
    },
    {
        key: "9",
        label: "PRODUCT",
        path: "/admin/product",
        icon: <RiProductHuntLine size={20} />
    },
    {
        key: "10",
        label: "SUPPORT TICKET",
        path: "/admin/support-ticket",
        icon: <LuTicket size={20} />
    },
    {
        key: "11",
        label: "Refund",
        path: "/admin/refund",
        icon: <RiRefund2Fill size={20} />
    },
]

const AdminLayout = () => {
    const [collapsed, setCollapsed] = useState(false)
    const navigate = useNavigate()
    const location = useLocation()
    const {
        token: { colorBgContainer },
    } = theme.useToken()

    const screens = useBreakpoint()

    const selectedKey =
        adminMenuItems.find(item =>
            location.pathname.startsWith(item.path)
        )?.key || ""

    return (
        <Layout className="h-screen">
            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
                width={300}
                collapsedWidth={0}
                style={{
                    background: colorBgContainer,
                    position: screens.xs ? "fixed" : "relative",
                    height: "100vh",
                    zIndex: 1000,
                    left: collapsed ? "-250px" : 0,
                    transition: "left 0.3s ease",
                }}>
                <div className="flex justify-center my-5">
                    <Logo />
                </div>
                <Menu
                    theme="light"
                    mode="inline"
                    selectedKeys={[selectedKey]}
                    onClick={({ key }) => {
                        const target = adminMenuItems.find(item => item.key === key)
                        if (target) navigate(target.path)
                        if (screens.xs) setCollapsed(true)
                    }}
                    items={adminMenuItems}
                />
            </Sider>

            <Layout className="overflow-y-auto">
                <Header collapsed={collapsed} setCollapsed={setCollapsed} />
                <Suspense fallback={<div>Loading...</div>}>
                    <Outlet />
                </Suspense>
            </Layout>
        </Layout>
    )
}

export default AdminLayout
