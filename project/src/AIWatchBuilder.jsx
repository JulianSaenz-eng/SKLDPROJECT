import { useState, useEffect, useRef } from 'react';
import WatchPreview from './WatchPreview';

const DM_SANS = "'DM Sans', sans-serif";
const CORMORANT = "'Cormorant Garamond', serif";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

function useIsMobile(bp = 768) {
  const [v, setV] = useState(() => window.innerWidth < bp);
  useEffect(() => {
    const h = () => setV(window.innerWidth < bp);
    window.addEventListener('resize', h, { passive: true });
    return () => window.removeEventListener('resize', h);
  }, [bp]);
  return v;
}

const TOTAL_STEPS = 5;

const DIAL_SWATCHES = {
  REDS:     ['#8B0000','#C0392B','#922B21','#641E16'],
  ORANGES:  ['#D35400','#CA6F1E','#935116','#7E5109'],
  YELLOWS:  ['#D4AC0D','#B7950B','#F0E68C','#C8A951'],
  GREENS:   ['#1E8449','#196F3D','#4B6043','#556B2F'],
  BLUES:    ['#1B4F72','#1A5276','#2E86C1','#1B2631'],
  PURPLES:  ['#6C3483','#4A235A','#7D3C98','#512E5F'],
  NEUTRALS: ['#F5F5F5','#C0C0C0','#808080','#2C2C2C','#0A0A0A','#1C1C1C'],
};

function Tile({ label, selected, onClick, height = 80, children, subText, alignStart }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`skld-tile${selected ? ' selected' : ''}${hovered ? ' hovered' : ''}`}
      style={{
        height,
        display: 'flex',
        alignItems: alignStart ? 'flex-start' : 'center',
        justifyContent: alignStart ? 'flex-start' : 'center',
        flexDirection: 'column',
        padding: alignStart ? '16px' : '0 12px',
        borderRadius: 0,
        cursor: 'pointer',
        fontSize: '15px',
        fontFamily: DM_SANS,
        userSelect: 'none',
        textAlign: alignStart ? 'left' : 'center',
        gap: '4px',
        boxSizing: 'border-box',
      }}
    >
      {children || (
        <>
          <span style={{ color: 'var(--tile-text)' }}>{label}</span>
          {subText && (
            <span style={{ fontFamily: DM_SANS, fontSize: '11px', color: 'var(--tile-subtext)', marginTop: '2px' }}>{subText}</span>
          )}
        </>
      )}
    </div>
  );
}

function StepHeader({ label, description }) {
  return (
    <div style={{ marginBottom: '32px' }}>
      <h3 style={{ fontFamily: CORMORANT, fontSize: '36px', fontWeight: 400, color: 'var(--text-primary)', margin: '0 0 8px 0', lineHeight: 1.1 }}>
        {label}
      </h3>
      <p style={{ fontFamily: DM_SANS, fontSize: '13px', color: 'var(--tile-subtext)', margin: 0 }}>
        {description}
      </p>
    </div>
  );
}

function Step1({ value, onChange }) {
  const opts = ['Brushed Steel', 'Polished Steel', 'PVD Black', 'Two-Tone'];
  return (
    <>
      <StepHeader label="Case Finish" description="The foundation of your build." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {opts.map(o => <Tile key={o} label={o} selected={value === o} onClick={() => onChange(o)} />)}
      </div>
    </>
  );
}

function Step2({ value, onChange }) {
  const opts = ['Ceramic', 'Aluminium', 'Sapphire'];
  return (
    <>
      <StepHeader label="Bezel Insert" description="Choose your insert material and color." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {opts.map(o => <Tile key={o} label={o} selected={value === o} onClick={() => onChange(o)} />)}
      </div>
    </>
  );
}

function Step3({ colorValue, finishValue, onColorChange, onFinishChange }) {
  const finishOpts = ['Sunburst', 'Matte', 'Gloss', 'Guilloché', 'Fumé', 'Carbon Fibre'];
  return (
    <>
      <StepHeader label="Dial" description="Select a base color then a finish." />
      {Object.entries(DIAL_SWATCHES).map(([group, colors]) => (
        <div key={group} style={{ marginBottom: '12px' }}>
          <p style={{ fontFamily: DM_SANS, fontSize: '10px', color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 6px 0' }}>
            {group}
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {colors.map(hex => (
              <div
                key={hex}
                onClick={() => onColorChange(hex)}
                style={{
                  width: '44px', height: '44px', borderRadius: '4px', background: hex,
                  cursor: 'pointer',
                  outline: colorValue === hex ? '2px solid var(--tile-border-active)' : '2px solid transparent',
                  outlineOffset: '3px', transition: 'outline 0.15s',
                  border: (hex === '#0A0A0A' || hex === '#1C1C1C' || hex === '#2C2C2C') ? '1px solid var(--tile-border)' : 'none',
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        </div>
      ))}
      {colorValue && (
        <div style={{ marginTop: '24px', animation: 'skld-fade 0.25s ease' }}>
          <p style={{ fontFamily: DM_SANS, fontSize: '13px', color: 'var(--tile-subtext)', margin: '0 0 12px 0' }}>Dial Finish</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
            {finishOpts.map(o => <Tile key={o} label={o} height={60} selected={finishValue === o} onClick={() => onFinishChange(o)} />)}
          </div>
        </div>
      )}
    </>
  );
}

const HAND_IMAGES = {
  'Mercedes': '/watch-parts/hands/mercedeshand.webp',
  'Sword': '/watch-parts/hands/swordshand.webp',
  'Dauphine': '/watch-parts/hands/dauphinehand.webp',
  'Alpha': '/watch-parts/hands/alphahands.webp',
};

function Step4({ value, onChange }) {
  const opts = ['Mercedes', 'Sword', 'Dauphine', 'Alpha'];
  return (
    <>
      <StepHeader label="Hand Style" description="Choose your hand shape." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {opts.map(o => (
          <Tile key={o} label={o} selected={value === o} onClick={() => onChange(o)} height={140} alignStart>
            <img src={HAND_IMAGES[o]} alt={o} style={{ width: '100%', height: '80px', objectFit: 'contain', marginBottom: '8px' }} />
            <span style={{ fontFamily: DM_SANS, fontSize: '13px', color: 'var(--tile-text)' }}>{o}</span>
          </Tile>
        ))}
      </div>
    </>
  );
}

function Step5({ value, onChange }) {
  const opts = ['Oyster Bracelet', 'Jubilee Bracelet', 'NATO Strap', 'Rubber Strap', 'Leather Strap'];
  return (
    <>
      <StepHeader label="Strap & Bracelet" description="How it sits on the wrist." />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {opts.map(o => <Tile key={o} label={o} height={64} selected={value === o} onClick={() => onChange(o)} />)}
      </div>
    </>
  );
}

function SelectionCard({ stepIndex, currentStep, label, value, dialColor }) {
  const isActive = currentStep === stepIndex + 1;
  const isComplete = Boolean(value);
  return (
    <div style={{
      background: 'var(--selection-card-bg)',
      border: `1px solid ${isActive ? 'var(--tile-border-active)' : isComplete ? 'var(--tile-border-hover)' : 'var(--tile-border)'}`,
      padding: '14px 16px',
      transition: 'border-color 0.2s, background 0.35s ease',
    }}>
      <p style={{ fontFamily: DM_SANS, fontSize: '10px', color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 6px 0' }}>
        {label}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        {label === 'Dial' && dialColor && isComplete && (
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: dialColor, flexShrink: 0 }} />
        )}
        <span style={{
          fontFamily: CORMORANT, fontSize: '18px', fontStyle: 'italic',
          color: isComplete ? 'var(--text-primary)' : 'var(--tile-border)',
        }}>
          {isComplete ? value : '—'}
        </span>
      </div>
    </div>
  );
}

export default function AIWatchBuilder() {
  const isMobile = useIsMobile(768);

  const [step, setStep] = useState(1);
  const [slideDir, setSlideDir] = useState('next');
  const [animKey, setAnimKey] = useState(0);

  const [caseFinish, setCaseFinish] = useState('Brushed Steel');
  const [bezel, setBezel] = useState('');
  const [dialColor, setDialColor] = useState('');
  const [dialFinish, setDialFinish] = useState('');
  const [hands, setHands] = useState('');
  const [strap, setStrap] = useState('');

  const [generatedImageUrl, setGeneratedImageUrl] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genFailed, setGenFailed] = useState(false);
  const [genError, setGenError] = useState('');
  const [showResult, setShowResult] = useState(false);

  const latestGenRef = useRef(0);
  const logoCacheRef = useRef(null);

  const goTo = (n, dir) => { setSlideDir(dir); setAnimKey(k => k + 1); setStep(n); };

  const stepValue = (s) => {
    switch (s) {
      case 1: return caseFinish;
      case 2: return bezel;
      case 3: return dialColor && dialFinish ? dialFinish : '';
      case 4: return hands;
      case 5: return strap;
      default: return '';
    }
  };

  const canAdvance = () => Boolean(stepValue(step));

  const buildPrompt = () => {
    const strapMaterial = {
      'Oyster Bracelet': 'three-link Oyster metal bracelet with brushed center links and polished outer links',
      'Jubilee Bracelet': 'five-link Jubilee metal bracelet with alternating brushed and polished links',
      'NATO Strap': 'woven nylon NATO fabric strap with metal hardware',
      'Rubber Strap': 'vulcanized rubber strap with signed deployment buckle',
      'Leather Strap': 'smooth calf leather strap with deployment clasp',
    }[strap] || strap;

    const bezelInsert = `${bezel} insert`;
    const logoColor = ['#0A0A0A','#1C1C1C','#2C2C2C','#1B2631','#4A235A','#512E5F','#641E16'].includes(dialColor) ? 'white' : 'black';

    return `Photorealistic studio product photo of a luxury mechanical wristwatch on pure matte black background. Overhead view, straight down, showing the ENTIRE watch from lug to lug including the full case, bezel, dial, crown, and strap/bracelet — nothing cropped. The complete watch must be fully visible in frame. Soft diffused three-point lighting, ultra-sharp focus, no people, no props.

BRANDING: Reproduce the SKLD logo from the reference image on the dial below 12 o'clock — all three elements (diamond-crown icon, "SKLD" text, katakana "ウォッチズ") stacked vertically. Render in ${logoColor} against the dial. Copy exactly, do not alter.

SPECS:
- Case: ${caseFinish}
- Bezel: ${bezel}, ${bezelInsert}
- Dial: ${dialColor}, ${dialFinish} finish
- Hands: ${hands}, steel
- Lume: Super-LumiNova C3 Green on hands and hour markers
- Strap: ${strapMaterial}
- Complications: date at 3, elapsed time bezel
- Profile: 300m diver, screw-down crown, uni-directional bezel

Photorealism only. No illustration, no artistic effects, no watermarks.`;
  };

  const fetchLogoBase64 = async () => {
    if (logoCacheRef.current) return logoCacheRef.current;
    try {
      const resp = await fetch('/SKLDLOGO.png');
      const blob = await resp.blob();
      const base64 = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(blob);
      });
      logoCacheRef.current = base64;
      return base64;
    } catch { return null; }
  };

  const generate = async () => {
    setShowResult(true); setIsGenerating(true);
    setGenFailed(false); setGenError(''); setGeneratedImageUrl(null);
    const genId = ++latestGenRef.current;
    try {
      const logoBase64 = await fetchLogoBase64();
      const res = await fetch(`${SUPABASE_URL}/functions/v1/generate-watch-image`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${SUPABASE_ANON_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: buildPrompt(), logoBase64 }),
      });
      const data = await res.json();
      if (genId !== latestGenRef.current) return;
      if (data.imageUrl) { setGeneratedImageUrl(data.imageUrl); }
      else { setGenFailed(true); setGenError(JSON.stringify(data?.error ?? data, null, 2)); }
    } catch (e) {
      if (genId === latestGenRef.current) { setGenFailed(true); setGenError(String(e)); }
    } finally {
      if (genId === latestGenRef.current) setIsGenerating(false);
    }
  };

  const goNext = () => { if (step < TOTAL_STEPS) goTo(step + 1, 'next'); else generate(); };
  const goBack = () => { if (step > 1) goTo(step - 1, 'back'); };
  const reset = () => {
    setCaseFinish('Brushed Steel'); setBezel(''); setDialColor(''); setDialFinish('');
    setHands(''); setStrap('');
    setGeneratedImageUrl(null); setIsGenerating(false); setGenFailed(false); setGenError('');
    setShowResult(false); goTo(1, 'back');
  };

  const selectionCards = [
    { label: 'Case Finish', value: caseFinish },
    { label: 'Bezel', value: bezel },
    { label: 'Dial', value: dialColor && dialFinish ? dialFinish : '' },
    { label: 'Hands', value: hands },
    { label: 'Strap', value: strap },
  ];

  const renderStep = () => {
    switch (step) {
      case 1: return <Step1 value={caseFinish} onChange={setCaseFinish} />;
      case 2: return <Step2 value={bezel} onChange={setBezel} />;
      case 3: return <Step3 colorValue={dialColor} finishValue={dialFinish} onColorChange={setDialColor} onFinishChange={setDialFinish} />;
      case 4: return <Step4 value={hands} onChange={setHands} />;
      case 5: return <Step5 value={strap} onChange={setStrap} />;
      default: return null;
    }
  };

  const animClass = slideDir === 'next' ? 'skld-slide-next' : 'skld-slide-back';

  return (
    <>
      <style>{`
        @keyframes skld-fade { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
        @keyframes skld-slide-in-next { from { opacity:0; transform:translateX(32px); } to { opacity:1; transform:translateX(0); } }
        @keyframes skld-slide-in-back { from { opacity:0; transform:translateX(-32px); } to { opacity:1; transform:translateX(0); } }
        @keyframes skld-spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        @keyframes skld-img-in { from { opacity:0; } to { opacity:1; } }
        .skld-slide-next { animation: skld-slide-in-next 0.3s ease both; }
        .skld-slide-back { animation: skld-slide-in-back 0.3s ease both; }
      `}</style>

      <div
        id="ai-builder-section"
        style={{ background: 'var(--bg-base)', padding: isMobile ? '80px 0' : '120px 0', width: '100%', transition: 'background 0.35s ease' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '80px', padding: '0 40px' }}>
          <h2 style={{ fontFamily: CORMORANT, fontSize: isMobile ? '40px' : '56px', fontWeight: 400, fontStyle: 'italic', color: 'var(--text-primary)', margin: '0 0 12px 0', lineHeight: 1.1 }}>
            Build your perfect watch
          </h2>
          <p style={{ fontFamily: DM_SANS, fontSize: '16px', color: 'var(--tile-subtext)', margin: '0 0 8px 0' }}>
            Configure your ideal build.
          </p>
          <p style={{ fontFamily: DM_SANS, fontSize: '14px', color: 'var(--text-faint)', margin: 0 }}>
            Choose your components. See it rendered in real time.
          </p>
        </div>

        <div style={{
          maxWidth: '1400px', margin: '0 auto', padding: '0 40px',
          display: isMobile ? 'flex' : 'grid',
          flexDirection: isMobile ? 'column' : undefined,
          gridTemplateColumns: isMobile ? undefined : '1fr 1fr',
          gap: isMobile ? '32px' : '60px',
          alignItems: 'start',
        }}>

          {isMobile && (
            <div style={{ position: 'sticky', top: '0px', zIndex: 10, background: 'var(--bg-base)', paddingBottom: '16px' }}>
              <div style={{
                height: '420px', background: 'var(--bg-elevated)',
                border: '1px solid var(--tile-border)', position: 'relative',
                display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
              }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: generatedImageUrl && !isGenerating ? 0 : 1, transition: 'opacity 0.5s ease', pointerEvents: generatedImageUrl ? 'none' : 'auto' }}>
                  <WatchPreview caseFinish={caseFinish} bezel={bezel} dialColor={dialColor} dialFinish={dialFinish} hands={hands} strap={strap} />
                </div>
                {showResult && isGenerating && (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(10,10,10,0.7)', zIndex: 2 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ width: '28px', height: '28px', border: '1px solid #ffffff', borderTop: '1px solid transparent', borderRadius: '50%', animation: 'skld-spin 1s linear infinite', margin: '0 auto' }} />
                      <p style={{ fontFamily: DM_SANS, fontSize: '11px', color: 'var(--tile-subtext)', margin: '10px 0 0 0' }}>Generating...</p>
                    </div>
                  </div>
                )}
                {showResult && genFailed && !isGenerating && (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-base)', zIndex: 2, padding: '20px' }}>
                    <div style={{ textAlign: 'center', maxWidth: '100%', overflow: 'auto' }}>
                      <p style={{ fontFamily: DM_SANS, fontSize: '12px', color: 'var(--tile-subtext)', margin: '0 0 8px 0' }}>Generation failed.</p>
                      {genError && (<pre style={{ fontFamily: 'monospace', fontSize: '9px', color: '#ff6b6b', background: '#1a0a0a', border: '1px solid #3a1a1a', padding: '8px', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all', maxHeight: '120px', overflow: 'auto' }}>{genError}</pre>)}
                    </div>
                  </div>
                )}
                {generatedImageUrl && !isGenerating && (
                  <img src={generatedImageUrl} alt="Your custom SKLD watch" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', animation: 'skld-img-in 0.5s ease', zIndex: 1 }} />
                )}
              </div>
            </div>
          )}

          <div>
            <div style={{ marginBottom: '48px' }}>
              <p style={{ fontFamily: DM_SANS, fontSize: '11px', color: 'var(--tile-subtext)', textAlign: 'right', margin: '0 0 8px 0' }}>
                Step {step} of {TOTAL_STEPS}
              </p>
              <div style={{ width: '100%', height: '1px', background: 'var(--progress-track)', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: `${(step / TOTAL_STEPS) * 100}%`, background: 'var(--text-primary)', transition: 'width 0.3s ease' }} />
              </div>
            </div>

            <div key={animKey} className={animClass}>{renderStep()}</div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px' }}>
              {step > 1 && (
                <button
                  onClick={goBack}
                  style={{ background: 'transparent', border: '1px solid var(--tile-border)', color: 'var(--tile-subtext)', fontFamily: DM_SANS, fontSize: '13px', padding: '12px 24px', borderRadius: 0, cursor: 'pointer' }}
                >
                  Back
                </button>
              )}
              <button
                onClick={goNext}
                disabled={!canAdvance()}
                style={{ background: 'var(--cta-primary-bg)', color: 'var(--cta-primary-text)', fontFamily: DM_SANS, fontSize: '13px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '12px 32px', borderRadius: 0, border: 'none', cursor: canAdvance() ? 'pointer' : 'not-allowed', opacity: canAdvance() ? 1 : 0.3, transition: 'opacity 0.2s' }}
              >
                {step === TOTAL_STEPS ? 'Generate My Watch \u2192' : 'Next \u2192'}
              </button>
            </div>
          </div>

          {!isMobile && (
            <div style={{ position: 'sticky', top: '40px' }}>
              <div style={{ height: '560px', background: 'var(--bg-elevated)', border: '1px solid var(--tile-border)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', transition: 'background 0.35s ease, border-color 0.35s ease' }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: generatedImageUrl && !isGenerating ? 0 : 1, transition: 'opacity 0.5s ease', pointerEvents: generatedImageUrl ? 'none' : 'auto' }}>
                  <WatchPreview caseFinish={caseFinish} bezel={bezel} dialColor={dialColor} dialFinish={dialFinish} hands={hands} strap={strap} />
                </div>
                {showResult && isGenerating && (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(10,10,10,0.7)', zIndex: 2 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ width: '32px', height: '32px', border: '1px solid #ffffff', borderTop: '1px solid transparent', borderRadius: '50%', animation: 'skld-spin 1s linear infinite', margin: '0 auto' }} />
                      <p style={{ fontFamily: DM_SANS, fontSize: '12px', color: 'var(--tile-subtext)', margin: '12px 0 0 0', animation: 'skld-fade 0.4s ease 0.4s both' }}>Generating your watch...</p>
                    </div>
                  </div>
                )}
                {showResult && genFailed && !isGenerating && (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-base)', zIndex: 2, padding: '20px' }}>
                    <div style={{ maxWidth: '100%', overflow: 'auto' }}>
                      <p style={{ fontFamily: DM_SANS, fontSize: '12px', color: 'var(--tile-subtext)', textAlign: 'center', margin: '0 0 12px 0' }}>Generation failed.</p>
                      {genError && (<pre style={{ fontFamily: 'monospace', fontSize: '10px', color: '#ff6b6b', background: '#1a0a0a', border: '1px solid #3a1a1a', padding: '10px', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all', maxHeight: '200px', overflow: 'auto' }}>{genError}</pre>)}
                    </div>
                  </div>
                )}
                {generatedImageUrl && !isGenerating && (
                  <img src={generatedImageUrl} alt="Your custom SKLD watch" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', animation: 'skld-img-in 0.5s ease', zIndex: 1 }} />
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', marginTop: '24px' }}>
                {selectionCards.map((card, i) => (
                  <SelectionCard key={card.label} stepIndex={i} currentStep={step} label={card.label} value={card.value} dialColor={i === 2 ? dialColor : null} />
                ))}
              </div>

              {showResult && !isGenerating && (generatedImageUrl || genFailed) && (
                <div style={{ display: 'flex', gap: '12px', marginTop: '20px', animation: 'skld-fade 0.4s ease' }}>
                  <button
                    onClick={() => { const el = document.getElementById('bespoke-section'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }}
                    style={{ flex: 1, background: 'var(--cta-primary-bg)', color: 'var(--cta-primary-text)', fontFamily: DM_SANS, fontSize: '13px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '14px', border: 'none', borderRadius: 0, cursor: 'pointer' }}
                  >
                    Start a commission
                  </button>
                  <button
                    onClick={reset}
                    style={{ flex: 1, background: 'transparent', color: 'var(--text-primary)', fontFamily: DM_SANS, fontSize: '13px', fontWeight: 500, padding: '14px', border: '1px solid var(--border-medium)', borderRadius: 0, cursor: 'pointer' }}
                  >
                    Try again
                  </button>
                </div>
              )}
            </div>
          )}

          {isMobile && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {selectionCards.map((card, i) => (
                  <SelectionCard key={card.label} stepIndex={i} currentStep={step} label={card.label} value={card.value} dialColor={i === 2 ? dialColor : null} />
                ))}
              </div>
              {showResult && !isGenerating && (generatedImageUrl || genFailed) && (
                <div style={{ display: 'flex', gap: '12px', marginTop: '20px', animation: 'skld-fade 0.4s ease' }}>
                  <button
                    onClick={() => { const el = document.getElementById('bespoke-section'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }}
                    style={{ flex: 1, background: 'var(--cta-primary-bg)', color: 'var(--cta-primary-text)', fontFamily: DM_SANS, fontSize: '13px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '14px', border: 'none', borderRadius: 0, cursor: 'pointer' }}
                  >
                    Start a commission
                  </button>
                  <button
                    onClick={reset}
                    style={{ flex: 1, background: 'transparent', color: 'var(--text-primary)', fontFamily: DM_SANS, fontSize: '13px', fontWeight: 500, padding: '14px', border: '1px solid var(--border-medium)', borderRadius: 0, cursor: 'pointer' }}
                  >
                    Try again
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
