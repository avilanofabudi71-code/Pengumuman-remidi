import React, { useState } from 'react';

interface Smpn4LogoProps {
  className?: string;
}

export const SMPN4_LOGO_PATH = '/assets/aistudio/Logo_sniper_hitam__2__1dd85f5d.png';

export const Smpn4Logo: React.FC<Smpn4LogoProps> = ({ className = 'w-12 h-12' }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        className={`flex items-center justify-center rounded-lg bg-[#143A6E] text-white font-display font-extrabold text-xs tracking-tight ${className}`}
        role="img"
        aria-label="Logo SMP Negeri 4 Jember"
      >
        SMPN 4
      </div>
    );
  }

  return (
    <img
      src={SMPN4_LOGO_PATH}
      alt="Logo SMP Negeri 4 Jember"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`object-contain select-none ${className}`}
    />
  );
};
