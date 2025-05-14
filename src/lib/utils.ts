import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const devLog = (message: string, ...args: string[]) =>
  process.env.DEV_LOGS === "true" ? console.log(message, ...args) : null;