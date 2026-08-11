/*
  Intended for server components
*/
import { UAParser } from "ua-parser-js";
import { headers } from "next/headers";

export async function isMobile() {
  const header = await headers();
  const userAgent = header.get("user-agent") || "";

  if (userAgent) {
    const parser = new UAParser(userAgent);
    return parser.getDevice().type === "mobile";
  }
  return false;
}

export function getLimit(isMobile: boolean) {
  
}