import type { Character } from '../types/Character';

export default function isCharacter(value: unknown): value is Character {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const obj = value as Record<string, unknown>;
  const name = obj.name as Record<string, unknown> | null | undefined;

  return (
    typeof obj.id === 'string' &&
    typeof name === 'object' &&
    name !== null &&
    typeof name.en === 'string'
  );
}
