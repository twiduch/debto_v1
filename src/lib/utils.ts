import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { DEV_LOGS } from "./constants"
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const devLog = (message: string, ...args: any[]) =>
  DEV_LOGS ? console.log(message, ...args) : null;