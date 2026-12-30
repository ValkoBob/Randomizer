import type { Famous } from '../../themes/famous';

export function FamousLogo({ famous }: { famous: Famous }) {
  if (!famous.logo) return <>{famous.name}</>;
  return (
    <img
      className={famous.logoLook ? `famous-logo is-${famous.logoLook}` : 'famous-logo'}
      // The logo's own brightness is its mask, so the black box around the letters goes away.
      style={famous.logoLook === 'glow' ? { maskImage: `url("${famous.logo}")` } : undefined}
      src={famous.logo}
      alt={famous.name}
      draggable={false}
    />
  );
}

export function FamousPhoto({ src }: { src: string }) {
  return (
    <>
      <img className="famous-photo" src={src} alt="" draggable={false} />
      <span className="famous-shade" />
    </>
  );
}

export function FamousCardBack({ famous }: { famous: Famous }) {
  const picture = famous.card ?? famous.photo;
  return (
    <div className={picture ? 'famous-card-back has-picture' : 'famous-card-back'}>
      {picture && <FamousPhoto src={picture} />}
      <span className="famous-card-title">
        <FamousLogo famous={famous} />
      </span>
    </div>
  );
}

/** The free licences ask for the author, a link to the licence and a note that the photo was changed. */
export function FamousCredits({ famous }: { famous: Famous }) {
  if (famous.credits.length === 0) return null;
  return (
    <p className="famous-credits">
      Фото (зменшені, обрізані й притемнені):{' '}
      {famous.credits.map((credit, i) => (
        <span key={credit.source}>
          {i > 0 && '; '}
          <a href={credit.source} target="_blank" rel="noreferrer">
            {credit.author}
          </a>
          ,{' '}
          <a href={credit.licenseUrl} target="_blank" rel="noreferrer">
            {credit.license}
          </a>
        </span>
      ))}
    </p>
  );
}
