import type {InputProps} from "antd";
import AntdInput from "antd/es/input";
import React from "react";
import clsx from "clsx";

interface MyInputProps extends InputProps {
    label?: string;
    customVariant?: "borderBottom"
}

const Input: React.FC<MyInputProps> = ({
                                           label,
                                           customVariant,
                                           ...rest
                                       }) => {
    let customVariantClass
    if (customVariant === "borderBottom") {
        customVariantClass = "!border-0 !border-b-1 !border-gray-500";
    }
    return (
        <>
            {label && (
                <label
                    className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
            )}
            <AntdInput
                {...rest}
                className={clsx(
                    "!rounded-none h-10",
                    rest.className, customVariantClass
                )}
            />
        </>
    );
};

export default Input;
