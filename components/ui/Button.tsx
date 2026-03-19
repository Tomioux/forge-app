interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-bold rounded-xl transition-colors";
  const variants = {
    primary: "bg-[#0A0A0A] text-white hover:bg-[#1a1a1a]",
    secondary:
      "bg-transparent border-[1.5px] border-gray-200 text-gray-700 hover:border-gray-400",
  };
  const sizes = {
    sm: "py-2 px-4 text-sm",
    md: "py-3 px-6 text-base",
    lg: "py-4 px-8 text-lg",
  };

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return <button className={classes}>{children}</button>;
}
