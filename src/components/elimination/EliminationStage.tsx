import type { CSSProperties } from 'react';
import type { Participant } from '../../participants/types';
import type { EliminationKind } from '../../themes/themes';
import { ChaseScene } from './ChaseScene';
import { DecodeScene } from './DecodeScene';
import { FlaskScene } from './FlaskScene';
import { CloneScene } from './CloneScene';
import { PortraitScene } from './PortraitScene';
import { PotionScene } from './PotionScene';
import { NoticeScene } from './NoticeScene';
import { GrappleScene } from './GrappleScene';
import { DustScene } from './DustScene';
import { WorldsScene } from './WorldsScene';
import { WormScene } from './WormScene';
import { DogfightScene } from './DogfightScene';
import { EyeScene } from './EyeScene';
import { GobletScene } from './GobletScene';
import { HopakScene } from './HopakScene';
import { LaserScene } from './LaserScene';
import { PlankScene } from './PlankScene';
import { PumpkinScene } from './PumpkinScene';
import { RaceScene } from './RaceScene';
import { ShieldScene } from './ShieldScene';
import { ShootingScene } from './ShootingScene';
import { TreeScene } from './TreeScene';
import { TwisterScene } from './TwisterScene';

export type SceneProps = {
  /** Everyone in the round, in the shuffled order. */
  participants: Participant[];
  /** Knocked-out ids, in the order they went. */
  out: string[];
  /** The one about to go (aimed at, shaken, stumbling, worn out, trembling). */
  target: string | null;
  winnerId: string | null;
  /** Only the winner is left. */
  done: boolean;
  /** Length of one knock-out step, for the CSS timings. */
  stepMs: number;
};

const SCENES: Record<EliminationKind, (props: SceneProps) => JSX.Element> = {
  tree: TreeScene,
  shooting: ShootingScene,
  race: RaceScene,
  hopak: HopakScene,
  goblet: GobletScene,
  pumpkins: PumpkinScene,
  shields: ShieldScene,
  eye: EyeScene,
  lasers: LaserScene,
  twister: TwisterScene,
  dogfight: DogfightScene,
  plank: PlankScene,
  chase: ChaseScene,
  worm: WormScene,
  worlds: WorldsScene,
  dust: DustScene,
  grapple: GrappleScene,
  notices: NoticeScene,
  potions: PotionScene,
  portraits: PortraitScene,
  clones: CloneScene,
  flasks: FlaskScene,
  decode: DecodeScene,
};

/** Replaces the dealt-out cards with the theme's "last one standing" scene. */
export function EliminationStage({ kind, ...props }: SceneProps & { kind: EliminationKind }) {
  const Scene = SCENES[kind];
  return (
    <div className={`scene scene-${kind} ${props.done ? 'is-done' : ''}`} style={{ '--step': `${props.stepMs}ms` } as CSSProperties}>
      <Scene {...props} />
    </div>
  );
}
