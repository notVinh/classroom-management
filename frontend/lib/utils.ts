import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function changeTimestamp(time: string) {
  const newDate = new Date(time);
  const localTime = newDate.toLocaleString("vi-VN");
  return localTime;
}
