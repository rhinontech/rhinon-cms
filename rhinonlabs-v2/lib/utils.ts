import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const COUNT_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** "in six answers." for the real count, so the heading never promises answers the page doesn't have. */
export function inAnswers(count: number): string {
  if (count === 1) return "in one answer.";
  return `in ${COUNT_WORDS[count] ?? count} answers.`;
}

/** Offices shown on the site: only Bengaluru for now, whatever else the CMS lists. */
export function visibleOffices<T extends { city: string }>(offices: T[] = []): T[] {
  return offices.filter((o) => /bengaluru|bangalore/i.test(o.city));
}
