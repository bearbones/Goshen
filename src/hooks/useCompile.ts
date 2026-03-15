import { useCallback } from "react";
import { useProjectStore, useUIStore } from "@/store";
import { compile } from "@/compiler";

/**
 * Hook that triggers compilation and stores the result in UI state.
 */
export function useCompile() {
  const getProject = useProjectStore((s) => s.getProject);
  const setCompiledSource = useUIStore((s) => s.setCompiledSource);

  const doCompile = useCallback(() => {
    const project = getProject();
    const result = compile(project);
    setCompiledSource(result.source);
    return result;
  }, [getProject, setCompiledSource]);

  return doCompile;
}
