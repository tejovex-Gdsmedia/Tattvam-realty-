import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  priority?: boolean;
}

/** The real brand logo — used in the header and footer. Never redrawn. */
export function Logo({ className, priority = false }: LogoProps) {
  return (
    <Image
      src="/tattwamlogo.png"
      alt="Tattvam Urban Realty logo"
      width={1610}
      height={977}
      priority={priority}
      quality={100}
      className={cn("w-auto", className)}
    />
  );
}
