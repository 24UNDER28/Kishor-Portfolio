import Link from "next/link";
import type { ReactNode } from "react";

interface BaseProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  showArrow?: boolean;
}

type ButtonProps =
  | (BaseProps & { href: string; type?: never; disabled?: never; onClick?: never })
  | (BaseProps & {
      href?: never;
      type?: "button" | "submit";
      disabled?: boolean;
      onClick?: () => void;
    });

export default function Button({
  children,
  variant = "primary",
  className = "",
  showArrow = false,
  ...rest
}: ButtonProps) {
  const classes = `btn btn-${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        >
          <path
            d="M3.5 8h9m0 0-3.5-3.5M12.5 8 9 11.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}
    </>
  );

  if ("href" in rest && rest.href) {
    return (
      <Link href={rest.href} className={`group ${classes}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      disabled={rest.disabled}
      onClick={rest.onClick}
      className={`group ${classes}`}
    >
      {content}
    </button>
  );
}
