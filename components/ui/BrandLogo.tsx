import Image from "next/image";
import { BRAND_NAME } from "@/lib/constants";

type LogoSize = "nav" | "footer" | "loader";

export function BrandLogo({
  size = "nav",
  className = "",
  priority = false,
}: {
  size?: LogoSize;
  className?: string;
  priority?: boolean;
}) {
  if (size === "nav") {
    return (
      <Image
        src="/images/logo-nav.png"
        alt={BRAND_NAME}
        width={297}
        height={94}
        quality={100}
        priority={priority}
        sizes="(max-width: 768px) 150px, 180px"
        className={`h-10 w-auto object-contain object-left md:h-11 ${className}`}
      />
    );
  }

  if (size === "footer") {
    return (
      <Image
        src="/images/logo-nav.png"
        alt={BRAND_NAME}
        width={396}
        height={125}
        quality={100}
        priority={priority}
        sizes="220px"
        className={`mx-auto h-12 w-auto object-contain md:h-14 ${className}`}
      />
    );
  }

  return (
    <Image
      src="/images/logo-nav.png"
      alt={BRAND_NAME}
      width={594}
      height={188}
      quality={100}
      priority={priority}
      className={`mx-auto h-16 w-auto object-contain md:h-20 ${className}`}
    />
  );
}
