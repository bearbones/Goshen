import { nanoid } from "nanoid";

export type EntityId = string;

export function generateId(): EntityId {
  return nanoid();
}
