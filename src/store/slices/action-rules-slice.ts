import type { EntityId, ActionRule } from "@/domain";

export interface ActionRulesSlice {
  actionRules: Record<EntityId, ActionRule>;
  addActionRule: (rule: ActionRule) => void;
  updateActionRule: (id: EntityId, patch: Partial<ActionRule>) => void;
  removeActionRule: (id: EntityId) => void;
}

export type ActionRulesSliceCreator = (
  set: (fn: (state: { actionRules: Record<EntityId, ActionRule> }) => { actionRules: Record<EntityId, ActionRule> }) => void,
  get: () => { actionRules: Record<EntityId, ActionRule> },
) => ActionRulesSlice;

export const createActionRulesSlice: ActionRulesSliceCreator = (set, _get) => ({
  actionRules: {},
  addActionRule: (rule) =>
    set((state) => ({
      actionRules: { ...state.actionRules, [rule.id]: rule },
    })),
  updateActionRule: (id, patch) =>
    set((state) => {
      const existing = state.actionRules[id];
      if (!existing) return state;
      return {
        actionRules: { ...state.actionRules, [id]: { ...existing, ...patch } },
      };
    }),
  removeActionRule: (id) =>
    set((state) => {
      const { [id]: _, ...rest } = state.actionRules;
      return { actionRules: rest };
    }),
});
