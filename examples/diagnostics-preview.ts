// Intentional TypeScript errors for theme screenshots. Do not execute this file.
interface PreviewProfile {
  displayName: string;
  status: "active" | "paused";
}

const profile: PreviewProfile = {
  displayName: "Dracula Clarity",
  status: "active",
};

// Type mismatch: a number is expected here.
const retryCount: number = "three";

// Misspelled property: hover to see the suggested correction.
const displayName = profile.dispayName;

// Invalid option: only "active" and "paused" are accepted.
const nextStatus: PreviewProfile["status"] = "archived";

export { displayName, nextStatus, profile, retryCount };
