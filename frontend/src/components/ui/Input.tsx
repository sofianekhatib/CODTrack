import React from "react";
interface InputProps {
    id: string;
    type?: string;
    disabled?: boolean;
    name?: string;
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    className?: string;
    accept?: string;
}
const Input: React.FC<InputProps> = ({
    id,
    type = "text",
    name,
    accept = "image/",
    disabled = false,
    placeholder,
    value,
    onChange,
    required = false,
    className = "",
}) => {
    return (
        <input
            id={id}
            type={type}
            name={name}
            disabled={disabled}
            placeholder={placeholder}
            value={value}
            accept={accept}
            onChange={onChange}
            required={required}
            className={`
        w-full px-4 py-3
        border border-gray-300 rounded-lg
        text-sm text-gray-900
        placeholder:text-gray-400
        outline-none
        focus:border-black
        ${className}
      `}
        />
    );
};

export default Input;
