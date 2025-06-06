import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { DEV_LOGS } from "./constants"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const devLog = (message: string, ...args: any[]) =>
  DEV_LOGS ? console.log(message, ...args) : null;

// Production logging function that always outputs to stdout
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const prodLog = (level: 'info' | 'warn' | 'error', message: string, ...args: any[]) => {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${level.toUpperCase()}: ${message}`;
  
  switch (level) {
    case 'error':
      console.error(logMessage, ...args);
      break;
    case 'warn':
      console.warn(logMessage, ...args);
      break;
    default:
      console.log(logMessage, ...args);
  }
};