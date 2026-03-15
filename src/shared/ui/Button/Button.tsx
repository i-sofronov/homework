import type {ButtonHTMLAttributes} from "react";

export const Button = ({children, ...props}: ButtonHTMLAttributes<HTMLButtonElement>) => {
    return (
        <button className="btn" { ...props }>
            {children}
        </button>
    )
}