import type { ReactNode } from "react";
import "./Button.css";

export interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
}

export default function Button({ children, onClick, variant = "primary" }: ButtonProps) {
  return (
    <button type="button" className={`button button--${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}
