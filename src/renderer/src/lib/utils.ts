import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function wordFilter(name: string, query: string): boolean {
  const nameLower = name.toLowerCase();
  const words = query.toLowerCase().trim().split(/\s+/); // split on spaces

  return words.every((word) => nameLower.includes(word));
}

export function bdt(value: number) {
  const floor = Math.floor(value);
  const format = new Intl.NumberFormat("en-US", {
    style: "decimal",
    maximumFractionDigits: 0
  }).format(floor);

  return `${format} ৳`;
}

export const fmtd = (date: string) => date.split("-").reverse().join("-");

export const today = () => new Date().toISOString().split("T")[0];

export const ToggleDarkMode = () => {
  const html = document.documentElement;
  html.classList.toggle("dark");
  localStorage.setItem("theme", html.classList.contains("dark") ? "dark" : "light");
};
