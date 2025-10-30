import {Link} from "react-router-dom";
import type {FC} from "react";
import clsx from "clsx";
import logo from "../../assets/images/logo.png";

interface LogoProps {
    hasTitle?: boolean;
}

const Logo: FC<LogoProps> = ({hasTitle = false}) => {
    return <Link to="/" className="flex items-center gap-2">
        <img src={logo} className={'w-30'}/>
        {hasTitle && <span
            className={clsx("text-2xl font-bold tracking-wide relative text-yellow-500")}>ToyMate</span>}
    </Link>
}

export default Logo;