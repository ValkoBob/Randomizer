import { memo } from 'react';
import type { ThemeId } from '../../themes/themes';
import { getFamous, useFamous } from '../../themes/famous';
import { useTheme } from '../../themes/ThemeContext';
import { AgentBackdrop, AgentCardBack } from './agent';
import { FamousCardBack, FamousLogo, FamousPhoto } from './FamousArt';
import { HalloweenBackdrop, HalloweenCardBack } from './halloween';
import { MafiaBackdrop, MafiaCardBack } from './mafia';
import { MaskBackdrop, MaskCardBack } from './mask';
import { MedievalBackdrop, MedievalCardBack } from './medieval';
import { NewYearBackdrop, NewYearCardBack } from './newyear';
import { DinoBackdrop, DinoCardBack } from './dino';
import { MatrixBackdrop, MatrixCardBack } from './matrix';
import { ChemBackdrop, ChemCardBack } from './chem';
import { NinjaBackdrop, NinjaCardBack } from './ninja';
import { RavenBackdrop, RavenCardBack } from './raven';
import { CovenBackdrop, CovenCardBack } from './coven';
import { HunterBackdrop, HunterCardBack } from './hunter';
import { VigilBackdrop, VigilCardBack } from './vigil';
import { HeroesBackdrop, HeroesCardBack } from './heroes';
import { DoomBackdrop, DoomCardBack } from './doom';
import { DuneBackdrop, DuneCardBack } from './dune';
import { PiratesBackdrop, PiratesCardBack } from './pirates';
import { RingsBackdrop, RingsCardBack } from './rings';
import { SpaceBackdrop, SpaceCardBack } from './space';
import { UkrainianBackdrop, UkrainianCardBack } from './ukrainian';
import { WildWestBackdrop, WildWestCardBack } from './wildwest';
import { WizardBackdrop, WizardCardBack } from './wizard';

type ThemeArt = { Backdrop: () => JSX.Element; CardBack: () => JSX.Element };

const ART: Record<ThemeId, ThemeArt> = {
  halloween: { Backdrop: HalloweenBackdrop, CardBack: HalloweenCardBack },
  mafia: { Backdrop: MafiaBackdrop, CardBack: MafiaCardBack },
  newyear: { Backdrop: NewYearBackdrop, CardBack: NewYearCardBack },
  medieval: { Backdrop: MedievalBackdrop, CardBack: MedievalCardBack },
  wildwest: { Backdrop: WildWestBackdrop, CardBack: WildWestCardBack },
  ukrainian: { Backdrop: UkrainianBackdrop, CardBack: UkrainianCardBack },
  wizard: { Backdrop: WizardBackdrop, CardBack: WizardCardBack },
  agent: { Backdrop: AgentBackdrop, CardBack: AgentCardBack },
  mask: { Backdrop: MaskBackdrop, CardBack: MaskCardBack },
  rings: { Backdrop: RingsBackdrop, CardBack: RingsCardBack },
  space: { Backdrop: SpaceBackdrop, CardBack: SpaceCardBack },
  pirates: { Backdrop: PiratesBackdrop, CardBack: PiratesCardBack },
  matrix: { Backdrop: MatrixBackdrop, CardBack: MatrixCardBack },
  chem: { Backdrop: ChemBackdrop, CardBack: ChemCardBack },
  ninja: { Backdrop: NinjaBackdrop, CardBack: NinjaCardBack },
  raven: { Backdrop: RavenBackdrop, CardBack: RavenCardBack },
  coven: { Backdrop: CovenBackdrop, CardBack: CovenCardBack },
  hunter: { Backdrop: HunterBackdrop, CardBack: HunterCardBack },
  vigil: { Backdrop: VigilBackdrop, CardBack: VigilCardBack },
  heroes: { Backdrop: HeroesBackdrop, CardBack: HeroesCardBack },
  doom: { Backdrop: DoomBackdrop, CardBack: DoomCardBack },
  dune: { Backdrop: DuneBackdrop, CardBack: DuneCardBack },
  dino: { Backdrop: DinoBackdrop, CardBack: DinoCardBack },
};

/** Full-screen scenery behind the app. */
export function ThemeBackdrop() {
  const { Backdrop } = ART[useTheme().id];
  const photo = useFamous()?.photo;
  return (
    <div className="backdrop" aria-hidden="true">
      {photo ? <FamousPhoto src={photo} /> : <Backdrop />}
    </div>
  );
}

/** The same scenery shrunk to a still tile for the theme menu. */
export const ThemeThumb = memo(function ThemeThumb({ id, famous = false }: { id: ThemeId; famous?: boolean }) {
  const { Backdrop } = ART[id];
  const known = famous ? getFamous(id) : null;
  return (
    <span className="theme-thumb" aria-hidden="true">
      {known?.photo ? <img className="famous-photo" src={known.photo} alt="" loading="lazy" /> : <Backdrop />}
      {known?.logo && (
        <span className="theme-thumb-logo">
          <FamousLogo famous={known} />
        </span>
      )}
    </span>
  );
});

export function CardBackArt() {
  const { CardBack } = ART[useTheme().id];
  const famous = useFamous();
  if (famous) return <FamousCardBack famous={famous} />;
  return <CardBack />;
}
