import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** The standard shadcn/ui helper: clsx for conditional classes, then
 * tailwind-merge to resolve conflicting Tailwind utilities (e.g. a
 * caller's `h-10` overriding a component's own default `h-auto`) by
 * source order, instead of leaving the outcome to depend on Tailwind's
 * internal stylesheet order. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
