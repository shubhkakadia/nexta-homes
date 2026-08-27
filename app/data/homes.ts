/**
 * The nine homes on /homes, exactly as the Our Homes canvas lists them.
 *
 * `type` drives the filter chips; `feature` marks the two cards that span two
 * columns and switch to a 16/10 crop. Names stay as the canvas's placeholder
 * until real ones are supplied.
 */

export type HomeType = "custom" | "rebuild" | "reno";

export interface Home {
  slot: string;
  name: string;
  suburb: string;
  descriptor: string;
  year: string;
  type: HomeType;
  feature?: boolean;
}

export const HOME_FILTERS: { key: HomeType | "all"; label: string }[] = [
  { key: "all", label: "All homes" },
  { key: "custom", label: "New custom" },
  { key: "rebuild", label: "Knock-down rebuild" },
  { key: "reno", label: "Renovation" },
];

const NAME = "[Project name]";

export const HOMES: Home[] = [
  { slot: "oh-1", name: NAME, suburb: "Unley", descriptor: "Two-storey custom", year: "2026", type: "custom" },
  { slot: "oh-2", name: NAME, suburb: "Stirling", descriptor: "Hills residence", year: "2025", type: "custom" },
  { slot: "oh-3", name: NAME, suburb: "Norwood", descriptor: "Heritage renovation", year: "2025", type: "reno" },
  { slot: "oh-4", name: NAME, suburb: "Burnside", descriptor: "Knock-down rebuild", year: "2026", type: "rebuild", feature: true },
  { slot: "oh-5", name: NAME, suburb: "Glenelg", descriptor: "Coastal build", year: "2024", type: "custom" },
  { slot: "oh-6", name: NAME, suburb: "Prospect", descriptor: "Knock-down rebuild", year: "2024", type: "rebuild" },
  { slot: "oh-7", name: NAME, suburb: "Walkerville", descriptor: "Full renovation", year: "2023", type: "reno" },
  { slot: "oh-8", name: NAME, suburb: "Aldgate", descriptor: "Hills residence", year: "2023", type: "custom", feature: true },
  { slot: "oh-9", name: NAME, suburb: "Henley Beach", descriptor: "Coastal build", year: "2023", type: "custom" },
];

/** "Nine homes", "One home" — the canvas spells the count out below ten. */
const WORDS = [
  "Zero",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
];

export function countLabel(n: number) {
  return `${WORDS[n] ?? n} ${n === 1 ? "home" : "homes"}`;
}
