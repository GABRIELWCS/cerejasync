import { ButtonProps } from "./Button.types";

export function Button({
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}