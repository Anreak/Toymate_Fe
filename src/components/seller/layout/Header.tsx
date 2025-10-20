import {Button, Grid, Layout, Space, theme} from "antd"
import {LogoutOutlined, MenuFoldOutlined, MenuUnfoldOutlined} from "@ant-design/icons"
import {useDispatch} from "react-redux";
import {logOut} from "../../../store/reducers/auth.ts";
import Avatar from "../../common/Avatar.tsx";

interface HeaderProps {
    collapsed: boolean
    setCollapsed: (collapsed: boolean) => void
}

const {Header: AntHeader} = Layout
const {useBreakpoint} = Grid

const Header = ({collapsed, setCollapsed}: HeaderProps) => {
    const dispatch = useDispatch();
    const {
        token: {colorBgContainer},
    } = theme.useToken();
    const screens = useBreakpoint();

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
                <Space>
                    <Avatar/>
                    {!screens.xs && <span className="font-medium">{user.name}</span>}
                </Space>
            </div>
        </AntHeader>
    )
}

export default Header

