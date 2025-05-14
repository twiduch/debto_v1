import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const devLog = (message: string, ...args: any[]) =>
  process.env.DEV_LOGS === "true" ? console.log(message, ...args) : null;