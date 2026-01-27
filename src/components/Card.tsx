import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "rounded-[var(--radius-xl)] bg-white/80 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur",
        "dark:bg-white/[0.03] dark:ring-white/10",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

