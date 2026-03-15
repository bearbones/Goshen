import type { PropertyDefinition } from "@/domain";

export interface PropertiesSlice {
  propertyDefinitions: PropertyDefinition[];
  addPropertyDefinition: (def: PropertyDefinition) => void;
  removePropertyDefinition: (key: string) => void;
}

export type PropertiesSliceCreator = (
  set: (fn: (state: { propertyDefinitions: PropertyDefinition[] }) => { propertyDefinitions: PropertyDefinition[] }) => void,
  get: () => { propertyDefinitions: PropertyDefinition[] },
) => PropertiesSlice;

export const createPropertiesSlice: PropertiesSliceCreator = (set, _get) => ({
  propertyDefinitions: [],
  addPropertyDefinition: (def) =>
    set((state) => ({
      propertyDefinitions: [...state.propertyDefinitions, def],
    })),
  removePropertyDefinition: (key) =>
    set((state) => ({
      propertyDefinitions: state.propertyDefinitions.filter((d) => d.key !== key),
    })),
});
