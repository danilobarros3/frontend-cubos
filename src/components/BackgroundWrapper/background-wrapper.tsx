import type { ReactNode } from "react";

interface BackgroundWrapperProps {
  children: ReactNode;
  className?: string;
}

export function BackgroundWrapper({ children, className = "" }: BackgroundWrapperProps) {
  return (
    <div
      className={`flex-1 flex items-center justify-center px-4 relative ${className}`}
      style={{
        background: `linear-gradient(
          0deg,
          rgba(18, 17, 19, 1) 0%,
          rgba(18, 17, 19, 0.46) 49%,
          rgba(18, 17, 19, 1) 100%
        ), url('/src/assets/login-background.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {children}
    </div>
  );
}
