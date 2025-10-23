import {Suspense, useState} from "react"
import {Grid, Layout, Menu, theme} from "antd"
import {Outlet, useLocation, useNavigate} from "react-router-dom"
import Header from "./Header.tsx"
import Logo from "../../common/Logo.tsx"
import {BiUser} from "react-icons/bi";

const {Sider} = Layout
const {useBreakpoint} = Grid

const staffMenuItems = [
    {
        key: "1",
        label: "SELLER",
        path: "/staff/sellers",
        icon: <BiUser size={20}/>
    },
]

const StaffLayout = () => {
    const [collapsed, setCollapsed] = useState(false)
    const navigate = useNavigate()
    const location = useLocation()
    const {
        token: {colorBgContainer},
    } = theme.useToken()

    const screens = useBreakpoint()

    const selectedKey =
        staffMenuItems.find(item =>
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
                        const target = staffMenuItems.find(item => item.key === key)
                        if (target) navigate(target.path)
                        if (screens.xs) setCollapsed(true)
                    }}
                    items={staffMenuItems}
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

export default StaffLayout
