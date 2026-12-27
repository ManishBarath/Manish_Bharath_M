import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const GMAIL_COMPOSE_URL =
    "https://mail.google.com/mail/?view=cm&fs=1&to=barath04.11.05@gmail.com";

export function isTouchDevice(): boolean {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: coarse)").matches;
}

export function handleEmailClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!isTouchDevice()) {
        event.preventDefault();
        window.open(GMAIL_COMPOSE_URL, "_blank", "noopener,noreferrer");
    }
}
