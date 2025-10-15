import {Link} from "react-router-dom";
import type {FC} from "react";
import clsx from "clsx";

interface LogoProps {
    hasTitle?: boolean;
    mode?: "light" | "dark";
}

const Logo: FC<LogoProps> = ({hasTitle, mode = "dark"}) => {
    return <Link to="/" className="flex items-center gap-2">
        {hasTitle && <span
            className={clsx("text-2xl font-bold tracking-wide hidden lg:flex", mode === "dark" ? "text-primary" : "text-primary")}>ToyMate</span>}
    </Link>
}

export default Logo;