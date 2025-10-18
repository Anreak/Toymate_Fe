import type {ButtonProps} from "antd";
import AntdButton from "antd/es/button";
import React, {type ReactNode} from "react";
import clsx from "clsx";

interface MyButtonProps extends ButtonProps {
    children?: ReactNode;
    customVariant?: "orange" | "white";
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
        case "orange":
            bgColor = "bg-primary !text-white";
            break;
        case "white":
            bgColor = "!bg-transparent !text-black";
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
