import { useEffect, useMemo, useState } from 'react';
import Snowfall from 'react-snowfall';

// Set to false to disable the seasonal December snow effect.
export const ENABLE_DECEMBER_SNOW = true;

function createCrystalFlakeCanvas(): HTMLCanvasElement {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const center = size / 2;
  const armLength = 26;
  const branchOffset = 16;
  const branchLength = 8;

  ctx.translate(center, center);
  ctx.strokeStyle = '#93B4F5';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (let i = 0; i < 6; i += 1) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);

    // Main crystal arm
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -armLength);
    ctx.stroke();

    // Side crystal branches
    ctx.beginPath();
    ctx.moveTo(-branchLength * 0.75, -branchOffset - branchLength * 0.55);
    ctx.lineTo(0, -branchOffset);
    ctx.lineTo(branchLength * 0.75, -branchOffset - branchLength * 0.55);
    ctx.stroke();

    ctx.restore();
  }

  return canvas;
}

interface DecemberSnowProps {
  visible: boolean;
}

export function DecemberSnow({ visible }: DecemberSnowProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const crystalImages = useMemo(() => {
    if (typeof document === 'undefined') return undefined;
    return [createCrystalFlakeCanvas()];
  }, []);

  const isDecember = new Date().getMonth() === 11;
  if (!ENABLE_DECEMBER_SNOW || !isDecember || !visible || reducedMotion || !crystalImages) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <Snowfall
        snowflakeCount={25}
        color="#93B4F5"
        images={crystalImages}
        radius={[18, 28]}
        speed={[0.4, 1.1]}
        wind={[-0.3, 0.5]}
        rotationSpeed={[-0.6, 0.6]}
        opacity={[0.4, 0.6]}
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
