import { useState } from 'react';
import type { Character } from '../types/Character';

function Portrait({ character, detail = false }: { character: Character; detail?: boolean }) {
  const [failed, setFailed] = useState(false);
  const showFallback = failed || !character.image_url;

  return (
    <div
      className={`relative grid place-items-center overflow-hidden text-white ${detail ? 'aspect-[4/4.3] rounded-xl' : 'aspect-[1.72] sm:aspect-[1.7] lg:aspect-[1.74]'}`}
      style={{ backgroundColor: 'gray' }}
    >
      {showFallback ? (
        <span
          aria-label={`Portrait unavailable for ${character.name.en}`}
          className="grid size-20 place-items-center rounded-full border border-white/80 bg-ocean font-display text-3xl"
        >
          {character.name.en
            .split(' ')
            .map((s) => s[0])
            .join('')}
        </span>
      ) : (
        <img
          src={character.image_url || 'none'}
          alt={detail ? `Portrait of ${character.name.en}` : ''}
          decoding="async"
          onError={() => setFailed(true)}
          className={`absolute inset-0 size-full object-cover ${detail ? 'object-top' : 'object-[center_10%] motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-[1.035]'}`}
        />
      )}
    </div>
  );
}

export default Portrait;
