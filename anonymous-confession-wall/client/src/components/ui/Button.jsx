const variants = {
  primary:  "bg-ink text-cream hover:bg-accent dark:bg-cream dark:text-ink dark:hover:bg-accent dark:hover:text-cream",
  outline:  "border border-ink text-ink hover:bg-ink hover:text-cream dark:border-cream dark:text-cream dark:hover:bg-cream dark:hover:text-ink",
  ghost:    "text-muted hover:text-accent dark:hover:text-blush",
  danger:   "bg-accent text-cream hover:bg-red-700",
};

const sizes = {
  sm: "text-xs px-3 py-1.5 rounded-lg",
  md: "text-sm px-5 py-2.5 rounded-xl",
  lg: "text-base px-7 py-3.5 rounded-2xl",
};

const Button = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  className = "",
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        font-body font-medium transition-all duration-200
        active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;