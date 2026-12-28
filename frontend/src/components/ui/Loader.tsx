import React from "react";
import "./Loader.css";

interface LoaderProps {
    size?: number;
    color1?: string;
    color2?: string;
    className?: string;
}

const Loader: React.FC<LoaderProps> = ({
    size = 1,
    color1 = "#fff",
    color2 = "#0006FF",
    className = "",
}) => {
    const style = {
        "--size": `${size}px`,
        "--color-1": color1,
        "--color-2": color2,
    } as React.CSSProperties;

    return (
        <div
            role="status"
            aria-label="Loading"
            style={style}
            className={`loader ${className}`.trim()}
        />
    );
};

export default Loader;