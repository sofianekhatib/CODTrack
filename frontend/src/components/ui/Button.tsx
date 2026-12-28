import React from "react";
interface ButtonProps {
    children: React.ReactNode;
    type?: "submit" | "reset" | "button";
    disabled?: boolean;
    onClick?: () => void;
    className?: string
}
const Button: React.FC<ButtonProps> = ({ children, type = "button", disabled = false, onClick, className = "" }) => {
    return (
        <button type={type} disabled={disabled} onClick={onClick} className={`
        w-full bg-black text-white
        px-4 py-3 rounded-lg
        font-medium text-sm
        cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
            {children}
        </button>
    )
}
export default Button