import { toolRegistry } from "./tool-registry";

let initialized = false;

export async function initializeToolRegistry(): Promise<void> {
  if (initialized) return;
  initialized = true;
  await import("@/tools/server");
}
