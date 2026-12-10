"use client";
import { formatInTimeZone } from "date-fns-tz";
import { parseISO } from "date-fns";

export function displayDate(date: string) {
  if (!date) return null;

  const dateObject = parseISO(date);
  const formattedDate = formatInTimeZone(
    dateObject,
    "Asia/Manila",
    "MMMM d, yyyy"
  );

  return formattedDate;
}
