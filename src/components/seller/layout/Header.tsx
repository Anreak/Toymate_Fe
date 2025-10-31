import {Button, Grid, Layout, Space, theme} from "antd"
import {MenuFoldOutlined, MenuUnfoldOutlined, HomeOutlined} from "@ant-design/icons"
import {useNavigate} from "react-router-dom";
import Avatar from "../../common/Avatar.tsx";

interface HeaderProps {
    collapsed: boolean
    setCollapsed: (collapsed: boolean) => void
}

const {Header: AntHeader} = Layout
const {useBreakpoint} = Grid

const Header = ({collapsed, setCollapsed}: HeaderProps) => {
    const {
        token: {colorBgContainer},
    } = theme.useToken();
    const screens = useBreakpoint();
    const navigate = useNavigate();

    const user = {
        name: "Seller",
    };

    return (
        <AntHeader
            style={{
                paddingRight: "40px",
                paddingLeft: "0",
                background: colorBgContainer,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                position: "sticky",
                top: 0,
                zIndex: 10,
            }}
        >
            <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined/> : <MenuFoldOutlined/>}
                onClick={() => setCollapsed(!collapsed)}
                style={{
                    fontSize: "16px",
                    width: 48,
                    height: 48,
                }}
            />

            <div className="flex gap-4 items-center ">
                <Button
                    type="default"
                    icon={<HomeOutlined />}
                    onClick={() => navigate('/')}
                    className="!flex items-center gap-2"
                >
                    Trở về trang chủ
                </Button>
                <Space>
                    <Avatar/>
                    {!screens.xs && <span className="font-medium">{user.name}</span>}
                </Space>
            </div>
        </AntHeader>
    )
}

export default Header

