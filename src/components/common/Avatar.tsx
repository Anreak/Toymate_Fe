import {Avatar as AntdAvatar, Dropdown, Grid, type MenuProps} from "antd";
import {logOut} from "../../store/reducers/auth.ts";
import {useDispatch} from "react-redux";
import {FaUser} from "react-icons/fa";
import {Link} from "react-router-dom";

const Avatar = () => {
    const dispatch = useDispatch();
    const screens = Grid.useBreakpoint();

    const userMenuItems: MenuProps['items'] = [
        {
            key: '1',
            label: <Link to="/my-account">Hồ sơ cá nhân</Link>
        },
        {
            key: '2',
            label: 'Đăng xuất',
            onClick: () => dispatch(logOut()),
            danger: true,
        },
    ];

    // const adminMenuItems: MenuProps['items'] = [];
    const menuItems = userMenuItems;
    // if (roles.includes(ROLES.BUYER)) {
    //     menuItems = userMenuItems;
    // } else if (roles.includes(ROLES.ADMIN)) {
    //     menuItems = adminMenuItems;
    // }

    const placement = screens.lg ? "bottomLeft" : "bottomCenter";

    return <Dropdown
        menu={{items: menuItems}}
        trigger={['click']}
        placement={placement}
        popupRender={(menu) => (
            <div
                className="bg-white backdrop-blur-md rounded-2xl shadow-xl min-w-[220px]
               border border-white/20"
            >
                <div className="p-4 border-b border-white/10">
                    <div className="flex items-center">
                        <AntdAvatar size={40} icon={<FaUser/>}></AntdAvatar>
                    </div>
                </div>
                <div
                    className="">
                    {menu}
                </div>
            </div>
        )}
    >
        <a onClick={(e) => e.preventDefault()}>
            <AntdAvatar className="cursor-pointer !bg-gray-200 !text-black !font-bold" icon={<FaUser/>}/>
        </a>
    </Dropdown>
}

export default Avatar;