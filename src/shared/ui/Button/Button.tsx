import type { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary";
    size?: "sm" | "md" | "lg";
    fullWidth?: boolean;
}

export const Button = ({
   children,
   variant = "primary",
   size = "md",
   fullWidth = false,
   className,
   ...props
}: ButtonProps) => {
    const classNames = [
        styles.btn,
        styles[variant],
        styles[size],
        fullWidth && styles.fullWidth,
        className,
    ]
    .filter(Boolean)
    .join(" ");

    return (
        <button className={classNames} {...props}>
            {children}
        </button>
    );
};