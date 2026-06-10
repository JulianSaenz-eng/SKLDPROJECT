import { useState, useEffect } from 'react';
import DropCard from './DropCard';

const DM_SANS = "'DM Sans', sans-serif";
const CORMORANT = "'Cormorant Garamond', serif";

function useBreakpoint() {
  const getBreakpoints = () => ({
    isTablet: window.innerWidth < 1024,
    isMobile: window.innerWidth < 640,
  });

  const [bp, setBp] = useState(getBreakpoints);

  useEffect(() => {
    const handler = () => setBp(getBreakpoints());
    window.addEventListener('resize', handler, { passive: true });
    return () => window.removeEventListener('resize', handler);
  }, []);

  return bp;
}

export default function LiveDropsSection() {
  const { isTablet, isMobile } = useBreakpoint();

  const gridColumns = isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)';
  const sectionPadding = isMobile ? '64px 0' : '100px 0';
  const containerPadding = isMobile ? '0 5vw' : '0 7vw';
  const headingSize = isMobile ? 'clamp(28px, 8vw, 38px)' : '38px';

  return (
    <div
      id="drops-section"
      style={{
        background: 'var(--bg-base)',
        padding: sectionPadding,
        width: '100%',
        transition: 'background 0.35s ease',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: containerPadding }}>
        <p style={{ fontFamily: DM_SANS, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-faint)', margin: '0 0 16px 0' }}>
          Current drops
        </p>
        <h2 style={{ fontFamily: CORMORANT, fontSize: headingSize, fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1.15, margin: '0 0 12px 0', maxWidth: '600px' }}>
          A limited number of builds are open now.
        </h2>
        <p style={{ fontFamily: DM_SANS, fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: '0 0 48px 0', maxWidth: '500px' }}>
          Each run is a fixed number of pieces. When slots close, they close.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: gridColumns, gap: '24px' }}>
          <DropCard
            name="CarbonMaster Ref. 01"
            tagline="Carbon fibre dial. NH35A movement. 200m diver."
            imageSrc="/Carbon_master.jpg"
            totalSlots={5} claimedSlots={3} priceFrom="$730"
            deadlineDate="2025-10-01T00:00:00" status="live"
          />
          <DropCard
            name="NTTD Homage Build"
            tagline="Ceramic insert. Seiko NH70 movement. Lume-heavy."
            imageSrc="/NTTD_Homage_Build.webp"
            totalSlots={3} claimedSlots={3} priceFrom="$640"
            deadlineDate="2025-09-15T00:00:00" status="sold-out"
          />
          <DropCard
            name="Relax Datejust Ref. 03"
            tagline="Sunburst silver dial. Exhibition caseback. Dress diver."
            imageSrc="/Relax_Datejust_Ref._03.webp"
            totalSlots={5} claimedSlots={0} priceFrom="$820"
            deadlineDate="2025-11-01T00:00:00" status="upcoming"
          />
        </div>
      </div>
    </div>
  );
}
