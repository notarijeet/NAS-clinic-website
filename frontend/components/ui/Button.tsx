import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "md" | "lg";

interface SharedButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

type AnchorButtonProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: never;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;
export type VariantButtonProps =
  | Omit<AnchorButtonProps, "variant">
  | Omit<NativeButtonProps, "variant">;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-teal)] text-white shadow-[var(--shadow-cta)] hover:bg-[var(--color-teal-dark)] hover:-translate-y-0.5",
  secondary:
    "border border-[var(--color-navy)]/20 bg-white text-[var(--color-navy)] hover:bg-[var(--color-clinical-blue)]/50 hover:border-[var(--color-navy)]/40",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "px-5 py-2.5 text-[14px] leading-5",
  lg: "px-7 py-3.5 text-[14px] leading-5",
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    leftIcon,
    rightIcon,
    ...rest
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2.5 rounded-full font-[family-name:var(--font-manrope)] font-semibold tracking-[0.03em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-teal)] disabled:pointer-events-none disabled:opacity-50",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const content = (
    <>
      {leftIcon ? <span className="shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorRest } = rest as Omit<
      AnchorButtonProps,
      keyof SharedButtonProps
    >;

    if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          className={classes}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          {...anchorRest}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorRest}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(rest as Omit<NativeButtonProps, keyof SharedButtonProps>)}
    >
      {content}
    </button>
  );
}

export function PrimaryButton(props: VariantButtonProps) {
  return <Button {...(props as ButtonProps)} variant="primary" />;
}

export function SecondaryButton(props: VariantButtonProps) {
  return <Button {...(props as ButtonProps)} variant="secondary" />;
}
