import { useState, useEffect } from 'react';

const DM_SANS = "'DM Sans', sans-serif";
const CORMORANT = "'Cormorant Garamond', serif";

function useBreakpoint() {
  const [width, setWidth] = useState(() => window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler, { passive: true });
    return () => window.removeEventListener('resize', handler);
  }, []);
  return width;
}

const TESTIMONIALS = [
  {
    imageSrc: '/testimonial1.webp',
    name: 'Aziz K.',
    watch: 'CarbonMaster Ref. 01',
    quote: 'Exactly what I imagined. The finish on the dial is flawless. Wears like a dream.',
  },
  {
    imageSrc: '/testimonial2.webp',
    name: 'Etienne B.',
    watch: 'NTTD V2 Titanium Custom 200m Dive Watch · NH35',
    quote: "The watch is really beautiful ;) Thank you for everything!",
  },
  {
    imageSrc: '/testimonial3.webp',
    name: 'SKLD Watches (@skld.watches)',
    watch: 'Black & Gold Edition · Seikolodi Dial · Custom Build',
    quote: "Another Black and Gold edition. This time with a beautiful dial from @skld.watches. This one is on its way to its new owner. Definitely not the last time I will make a watch with this dial.",
  },
];

function TestimonialCard({ imageSrc, name, watch, quote, isMobile }) {
  return (
    <div style={{
      background: 'var(--bg-elevated)',
      border: '1px solid var(--border)',
      borderRadius: '4px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      transition: 'background 0.35s ease, border-color 0.35s ease',
    }}>
      <div style={{ aspectRatio: isMobile ? '4/3' : '1/1', position: 'relative', overflow: 'hidden' }}>
        <img
          src={imageSrc}
          alt={`${name}'s SKLD ${watch}`}
          style={{ objectFit: 'cover', width: '100%', height: '100%', display: 'block' }}
        />
      </div>
      <div style={{ padding: isMobile ? '20px' : '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontFamily: DM_SANS, fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '2px', display: 'block' }}>
          {name}
        </span>
        <span style={{ fontFamily: DM_SANS, fontSize: '11px', color: 'var(--text-muted)', marginBottom: '12px', display: 'block' }}>
          SKLD {watch}
        </span>
        <p style={{ fontFamily: DM_SANS, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
          {quote}
        </p>
      </div>
    </div>
  );
}

export default function SocialProofSection() {
  const width = useBreakpoint();
  const isMobile = width < 768;
  const isTablet = width < 1024;

  const gridColumns = isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)';
  const gridGap = isMobile ? '24px' : '32px';

  return (
    <div
      id="social-proof-section"
      style={{
        background: 'var(--bg-base)',
        padding: isMobile ? '64px 0' : '100px 0',
        width: '100%',
        transition: 'background 0.35s ease',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 7vw' }}>
        <p style={{ fontFamily: DM_SANS, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-faint)', margin: '0 0 16px 0' }}>
          Built for one person. Loved by everyone.
        </p>
        <h2 style={{ fontFamily: CORMORANT, fontSize: isMobile ? 'clamp(32px, 8vw, 38px)' : '38px', fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1.15, margin: '0 0 12px 0' }}>
          Owners speak.
        </h2>
        <p style={{ fontFamily: DM_SANS, fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: '0 0 48px 0', maxWidth: '500px' }}>
          These are real pieces, worn by real people.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: gridColumns, gap: gridGap }}>
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} {...t} isMobile={isMobile} />
          ))}
        </div>
      </div>
    </div>
  );
}
