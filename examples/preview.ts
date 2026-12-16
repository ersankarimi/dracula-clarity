/** Public sample: lavender comments and Dracula-inspired syntax. */
interface Appointment { patient: string; status: "confirmed" | "pending" }

export const appointments: Appointment[] = [
  { patient: "Alex", status: "confirmed" },
  { patient: "Sam", status: "pending" },
];

export function confirmedCount(items = appointments): number {
  return items.filter(item => item.status === "confirmed").length;
}

const sql = (parts: TemplateStringsArray): string => parts.join("");
export const query = sql`SELECT patient, status FROM appointments`;
