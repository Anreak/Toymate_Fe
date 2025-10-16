import {Button, Grid, Layout, Space, theme} from "antd";
import {LogoutOutlined, MenuFoldOutlined, MenuUnfoldOutlined} from "@ant-design/icons";
import {useDispatch} from "react-redux";
import {logOut} from "../../../store/reducers/auth.ts";
import Avatar from "../../common/Avatar.tsx";

const {Header: AntdHeader} = Layout;
const {useBreakpoint} = Grid;

const Header = ({collapsed, setCollapsed}: { collapsed: boolean, setCollapsed: (value: boolean) => void }) => {
    const dispatch = useDispatch();
    const {
        token: {colorBgContainer},
    } = theme.useToken();
    const screens = useBreakpoint();

    const user = {
        name: "Admin",
    };

    return (
        <AntdHeader
            style={{
                paddingRight: "16px",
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

            <div className="flex gap-4 items-center">
                <Space>
                    <Avatar/>
                    {!screens.xs && <span className="font-medium">{user.name}</span>}
                </Space>
                <Button
                    danger
                    type="primary"
                    icon={<LogoutOutlined/>}
                    onClick={() => dispatch(logOut())}
                >
                    {!screens.xs && "Đăng xuất"}
                </Button>
            </div>
        </AntdHeader>
    );
};

export default Header;
