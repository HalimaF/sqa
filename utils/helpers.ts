// Reusable helpers shared by tests.

/** Returns a string of exactly `length` letters (used for Boundary Value Analysis). */
export function stringOfLength(length: number, char = 'a'): string {
  return char.repeat(length);
}

/** Returns a short unique suffix so data created on the shared demo site does not clash. */
export function uniqueSuffix(): string {
  return Date.now().toString().slice(-6);
}

/** Returns a numeric ID of exactly `length` digits. */
export function numericIdOfLength(length: number): string {
  let id = '';
  while (id.length < length) id += Math.floor(Math.random() * 10).toString();
  return id;
}
