import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizeEndpoint(endpoint: string) {
  if (endpoint.startsWith("/")) {
    return endpoint.slice(1);
  }
  return endpoint;
}
