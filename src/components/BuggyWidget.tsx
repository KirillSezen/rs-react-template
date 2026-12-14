import { useState } from 'react';

export function BuggyWidget() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Simulated render crash from BuggyWidget!');
  }

  return (
    <div>
      <button
        className={
          'rounded-full my-2 px-4 py-2 text-sm font-medium transition bg-[#435C50] text-white hover:bg-[#364B41]'
        }
        type="button"
        onClick={() => setShouldThrow(true)}
      >
        Demo Error Button
      </button>
    </div>
  );
}
