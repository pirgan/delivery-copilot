import { readFile, writeFile } from "node:fs/promises";

export type TicketType = "Bug" | "Story" | "Task";
export type TicketState = "New" | "Ready" | "Active" | "Blocked" | "In Review" | "Done";
export type Severity = "P1" | "P2" | "P3" | "P4";

export interface Ticket {
  id: string;
  title: string;
  type: TicketType;
  squad: "Web" | "App" | "Platform";
  area: string;
  state: TicketState;
  severity: Severity | null;
  release: string | null;
  assignee: string | null;
  points: number | null;
  flag: string | null;
  blockedBy: string[];
  labels: string[];
  created: string;
  updated: string;
  description: string;
  acceptanceCriteria: string[];
}

export interface Release {
  id: string;
  squad: "Web" | "App";
  kind: "scheduled" | "hotfix";
  codeFreeze: string;
  cab: string;
  releaseDate: string;
  status: string;
  owner: string;
}

export interface ReleaseCalendar {
  changeFreeze: { from: string; to: string };
  releases: Release[];
}

// data/ sits two folders up from this file (src/lib/data.ts -> data/).
const DATA_DIR = new URL("../../data/", import.meta.url);

export async function loadTickets(): Promise<Ticket[]> {
  return JSON.parse(await readFile(new URL("tickets.json", DATA_DIR), "utf8"));
}

export async function saveTickets(tickets: Ticket[]): Promise<void> {
  await writeFile(new URL("tickets.json", DATA_DIR), JSON.stringify(tickets, null, 2) + "\n");
}

export async function loadReleases(): Promise<ReleaseCalendar> {
  return JSON.parse(await readFile(new URL("releases.json", DATA_DIR), "utf8"));
}

export async function loadPlaybook(): Promise<string> {
  return readFile(new URL("playbook.md", DATA_DIR), "utf8");
}
