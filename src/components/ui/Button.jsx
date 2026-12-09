
const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover",
    secondary: "bg-surface-secondary text-text-primary hover:opacity-80",
    outline: "border border-border bg-transparent text-text-primary hover:bg-surface-secondary",
    ghost: "bg-transparent text-text-secondary hover:bg-surface-secondary hover:text-text-primary",
};

const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
};

export default function Button({
    as: Component = "button",
    children,
    variant = "primary",
    size = "md",
    className = "",
    ...props
}) {
    return (
        <Component
            className={`
                inline-flex items-center justify-center gap-2
                rounded-button font-semibold
                transition-all duration-200
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
                disabled:pointer-events-none disabled:opacity-50
                ${variants[variant]}
                ${sizes[size]}
                ${className}
            `}
            {...props}
        >
            {children}
        </Component>
    );
}
