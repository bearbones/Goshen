export const DIRECTIONS = [
  "north", "south", "east", "west",
  "northeast", "northwest", "southeast", "southwest",
  "up", "down", "inside", "outside",
] as const;

export type Direction = (typeof DIRECTIONS)[number];

export const REVERSE_DIRECTION: Record<Direction, Direction> = {
  north: "south",
  south: "north",
  east: "west",
  west: "east",
  northeast: "southwest",
  southwest: "northeast",
  northwest: "southeast",
  southeast: "northwest",
  up: "down",
  down: "up",
  inside: "outside",
  outside: "inside",
};

export const DIRECTION_INFORM7: Record<Direction, string> = {
  north: "north",
  south: "south",
  east: "east",
  west: "west",
  northeast: "northeast",
  northwest: "northwest",
  southeast: "southeast",
  southwest: "southwest",
  up: "up",
  down: "down",
  inside: "inside",
  outside: "outside",
};
