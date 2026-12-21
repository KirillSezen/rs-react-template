import type { Character } from '../types/Character';

function Status({ character }: { character: Character }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs leading-4 font-bold tracking-[.055em] uppercase ${character.status === 'Alive' ? 'bg-green-400' : 'bg-gray-300'} ${character.status === 'Deceased' ? 'bg-red-400' : 'bg-gray-300'}`}
    >
      {character.status}
    </span>
  );
}

export default Status;
