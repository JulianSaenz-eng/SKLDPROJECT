import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const DM_SANS = "'DM Sans', sans-serif";

const CASE_IMAGES = {
  'Brushed Steel': '/watch-parts/case/casefinishBRUSHEDSTEEL.webp',
  'Polished Steel': '/watch-parts/case/CASEFINISHPOLISHEDSTEEL.webp',
  'PVD Black': '/watch-parts/case/casefinishpvdblack.webp',
  'Two-Tone': '/watch-parts/case/casefinishtwotone.webp',
};

const BEZEL_IMAGES = {
  'Ceramic': '/watch-parts/bezel/ceramicbezelinsert.webp',
  'Aluminium': '/watch-parts/bezel/ALLUMINIUM_BEZEL_INSERT.webp',
  'Sapphire': '/watch-parts/bezel/sapphireBezelInsert_.webp',
};

const FINISH_IMAGES = {
  'Sunburst': '/watch-parts/finish/dialsunburst copy.webp',
  'Matte': '/watch-parts/finish/dialmatte copy.webp',
  'Gloss': '/watch-parts/finish/dialgloss copy.webp',
  'Guilloché': '/watch-parts/finish/guilloche.webp',
  'Fumé': '/watch-parts/finish/dialfume copy.webp',
  'Carbon Fibre': '/watch-parts/finish/carbonfiberdial.webp',
};

const HANDS_IMAGES = {
  'Mercedes': '/watch-parts/hands/mercedeshand.webp',
  'Sword': '/watch-parts/hands/swordshand.webp',
  'Dauphine': '/watch-parts/hands/dauphinehand.webp',
  'Alpha': '/watch-parts/hands/alphahands.webp',
};

const STRAP_IMAGES = {
  'Oyster Bracelet': '/watch-parts/strap/oyster_strap.webp',
  'Jubilee Bracelet': '/jubilee.webp',
  'NATO Strap': '/nato.webp',
  'Rubber Strap': '/rubber.webp',
  'Leather Strap': '/leather.webp',
};

const IMG_NATURAL_RATIO = 1;

function useImageBounds(containerRef) {
  const [bounds, setBounds] = useState(null);

  const calculate = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const { width: cw, height: ch } = el.getBoundingClientRect();
    const ratio = IMG_NATURAL_RATIO;
    let renderW, renderH;
    if (cw / ch > ratio) {
      renderH = ch;
      renderW = ch * ratio;
    } else {
      renderW = cw;
      renderH = cw / ratio;
    }
    const offsetX = (cw - renderW) / 2;
    const offsetY = (ch - renderH) / 2;
    setBounds({ width: renderW, height: renderH, left: offsetX, top: offsetY });
  }, [containerRef]);

  useEffect(() => {
    calculate();
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(calculate);
    ro.observe(el);
    return () => ro.disconnect();
  }, [calculate, containerRef]);

  return bounds;
}

function Layer({ src, visible, zIndex, scale }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return null;

  return (
    <img
      src={src}
      alt=""
      onError={() => setFailed(true)}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        opacity: visible ? 1 : 0.08,
        transition: 'opacity 0.4s ease',
        transform: scale ? `scale(${scale})` : undefined,
        zIndex,
        pointerEvents: 'none',
      }}
    />
  );
}

export default function WatchPreview({ caseFinish, bezel, dialColor, dialFinish, hands, strap }) {
  const containerRef = useRef(null);
  const bounds = useImageBounds(containerRef);

  const glowColor = useMemo(() => {
    if (dialColor && dialColor !== '#0A0A0A' && dialColor !== '#1C1C1C' && dialColor !== '#2C2C2C') {
      return dialColor;
    }
    return '#222222';
  }, [dialColor]);

  const dialOverlayStyle = useMemo(() => {
    if (!dialColor || !bounds) return null;
    const size = bounds.width * 0.38;
    return {
      position: 'absolute',
      top: bounds.top + bounds.height * 0.5 - size / 2,
      left: bounds.left + bounds.width * 0.5 - size / 2,
      width: size,
      height: size,
      borderRadius: '50%',
      overflow: 'hidden',
      background: dialColor,
      mixBlendMode: 'color',
      opacity: 0.7,
      transition: 'background 0.3s ease, top 0.2s ease, left 0.2s ease, width 0.2s ease, height 0.2s ease',
      zIndex: 5,
      pointerEvents: 'none',
    };
  }, [dialColor, bounds]);

  return (
    <div style={{
      width: '100%',
      height: '100%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Ambient glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(ellipse at center, ${glowColor}20 0%, transparent 65%)`,
        transition: 'background 0.8s ease',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Photo composite */}
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
        }}
      >
        <Layer
          src={caseFinish ? CASE_IMAGES[caseFinish] : null}
          visible={Boolean(caseFinish)}
          zIndex={2}
        />
        <Layer
          src={strap ? STRAP_IMAGES[strap] : null}
          visible={Boolean(strap)}
          zIndex={3}
        />
        <Layer
          src={dialFinish ? FINISH_IMAGES[dialFinish] : null}
          visible={Boolean(dialFinish)}
          zIndex={4}
        />
        {dialOverlayStyle && <div style={dialOverlayStyle} />}
        <Layer
          src={bezel ? BEZEL_IMAGES[bezel] : null}
          visible={Boolean(bezel)}
          zIndex={5}
        />
        <Layer
          src={hands ? HANDS_IMAGES[hands] : null}
          visible={Boolean(hands)}
          zIndex={6}
          scale={hands && hands !== 'Mercedes' ? 0.6 : undefined}
        />
      </div>

      {/* Live Preview label */}
      <div style={{
        position: 'absolute',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: DM_SANS,
        fontSize: '10px',
        color: '#555555',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        zIndex: 10,
      }}>
        Live Preview
      </div>
    </div>
  );
}
