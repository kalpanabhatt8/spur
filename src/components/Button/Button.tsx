import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "../Icon/Icon";
import "./Button.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  icon?: IconName;
  iconPosition?: "start" | "end";
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "sm",
  icon,
  iconPosition = "start",
  children,
  type = "button",
  className,
  ...props
}: ButtonProps) {
  const classes = ["button", `button--${variant}`, `button--${size}`, className]
    .filter(Boolean)
    .join(" ");
  const iconSize = size === "sm" ? 14 : 16;

  return (
    <button className={classes} type={type} {...props}>
      {icon && iconPosition === "start" ? <Icon name={icon} size={iconSize} /> : null}
      <span>{children}</span>
      {icon && iconPosition === "end" ? <Icon name={icon} size={iconSize} /> : null}
    </button>
  );
}
