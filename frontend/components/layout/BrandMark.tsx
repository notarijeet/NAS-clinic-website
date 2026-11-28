import Image from "next/image";
import Link from "next/link";
import { CLINIC_CONFIG } from "@/config/clinic";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Official NAS Clinic logo lockup.
 * Logo file: /public/branding/nas-logo.png
 * The logo has a white background, so on dark surfaces we use the
 * dark variant which applies a subtle invert filter + white balance.
 */
export function BrandMark({ variant = "dark", className }: BrandMarkProps) {
  return (
    <Link
      href="/"
      aria-label={`${CLINIC_CONFIG.brand.name} — Home`}
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <Image
        src="/branding/nas-logo.png"
        alt={CLINIC_CONFIG.brand.name}
        width={160}
        height={64}
        priority
        className={cn(
          "h-16 w-auto object-contain",
          variant === "light" && "brightness-0 invert"
        )}
      />
    </Link>
  );
}
