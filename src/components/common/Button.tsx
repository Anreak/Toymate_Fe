import type {ButtonProps} from "antd";
import AntdButton from "antd/es/button";
import React, {type ReactNode} from "react";
import clsx from "clsx";

interface MyButtonProps extends ButtonProps {
    children?: ReactNode;
    customVariant?: "primary" | "secondary";
    customClass?: string
}

const Button: React.FC<MyButtonProps> = ({
                                             children,
                                             customVariant,
                                             customClass,
                                             ...rest
                                         }) => {
    let bgColor;
    switch (customVariant) {
        case "primary":
            bgColor = "!bg-yellow-400 !text-blue-900";
            break;
        case "secondary":
            bgColor = "!bg-blue-900 !text-yellow-400";
            break;
    }
    return (
        <AntdButton
            {...rest}
            className={clsx(
                "!rounded-[3px] min-h-[40px]",
                rest.className, bgColor, customClass
            )}
        >
            {children}
        </AntdButton>
    );
};

export default Button;
