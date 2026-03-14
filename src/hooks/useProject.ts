import { useProjectStore } from "@/store";

/**
 * Convenience hook for accessing the project store.
 */
export function useProject() {
  return useProjectStore();
}
