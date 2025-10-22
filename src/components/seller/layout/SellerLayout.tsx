import {Suspense, useState} from "react"
import {Grid, Layout, Menu, theme} from "antd"
import {Outlet, useLocation, useNavigate} from "react-router-dom"
import Header from "./Header.tsx"
import Logo from "../../common/Logo.tsx"
import {
    DashboardOutlined,
    ShoppingOutlined,
    ShoppingCartOutlined,
    DollarOutlined,
    StarOutlined,
    ShopOutlined
} from "@ant-design/icons"

const {Sider} = Layout
const {useBreakpoint} = Grid

const sellerMenuItems = [
    {
        key: "1",
        label: "TỔNG QUAN",
        path: "/seller/dashboard",
        icon: <DashboardOutlined style={{fontSize: '20px'}}/>
    },
    {
        key: "2",
        label: "Cửa hàng",
        path: "/seller/shop",
        icon: <ShopOutlined style={{fontSize: '20px'}}/>
    },
    {
        key: "3",
        label: "SẢN PHẨM",
        path: "/seller/products",
        icon: <ShoppingOutlined style={{fontSize: '20px'}}/>
    },
    {
        key: "4",
        label: "ĐƠN HÀNG",
        path: "/seller/orders",
        icon: <ShoppingCartOutlined style={{fontSize: '20px'}}/>
    },
    {
        key: "5",
        label: "TÀI CHÍNH",
        path: "/seller/financials",
        icon: <DollarOutlined style={{fontSize: '20px'}}/>
    },
    {
        key: "6",
        label: "ĐÁNH GIÁ",
        path: "/seller/reviews",
        icon: <StarOutlined style={{fontSize: '20px'}}/>
    }
]

const SellerLayout = () => {
    const [collapsed, setCollapsed] = useState(false)
    const navigate = useNavigate()
    const location = useLocation()
    const {
        token: {colorBgContainer},
    } = theme.useToken()

    const screens = useBreakpoint()

    const selectedKey =
        sellerMenuItems.find(item =>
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
                    <Logo/>
                </div>
                <Menu
                    theme="light"
                    mode="inline"
                    selectedKeys={[selectedKey]}
                    onClick={({key}) => {
                        const target = sellerMenuItems.find(item => item.key === key)
                        if (target && target.path) navigate(target.path)
                        if (screens.xs) setCollapsed(true)
                    }}
                    items={sellerMenuItems}
                />
            </Sider>

            <Layout className="overflow-y-auto">
                <Header collapsed={collapsed} setCollapsed={setCollapsed}/>
                <Suspense fallback={<div>Loading...</div>}>
                    <Outlet/>
                </Suspense>
            </Layout>
        </Layout>
    )
}

export default SellerLayout

