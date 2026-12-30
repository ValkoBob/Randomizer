import type { SceneProps } from './EliminationStage';

/** Class list of a participant's place in a scene: `is-target`, `is-out` and `is-winner` drive its look. */
export function cellState(base: string, id: string, { out, target, winnerId, done }: SceneProps): string {
  return [base, id === target && 'is-target', out.includes(id) && 'is-out', done && id === winnerId && 'is-winner']
    .filter(Boolean)
    .join(' ');
}
