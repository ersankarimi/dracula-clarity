// Use the regular TypeScript language and enable parameter hints in its server.
// Labels supplied by the editor are annotations, not text in this source file.
function announce(message: string, repeat: number): string {
  return Array.from({ length: repeat }).fill(message).join(" ");
}

const greeting = announce("Ready", 2);
const message = "Welcome";
const repeated = announce(message, 3);

export { greeting, repeated };
