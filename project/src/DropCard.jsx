import { useState, useEffect } from 'react';
import { useTheme } from './ThemeContext';

const DM_SANS = "'DM Sans', sans-serif";
const CORMORANT = "'Cormorant Garamond', serif";

function useCountdown(deadlineDate) {
  const getTimeLeft = () => {
    const diff = new Date(deadlineDate) - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, [deadlineDate]);

  return timeLeft;
}

export default function DropCard({ name, tagline, imageSrc, totalSlots, claimedSlots, priceFrom, deadlineDate, status }) {
  const { isDark } = useTheme();
  const timeLeft = useCountdown(deadlineDate);
  const [hovered, setHovered] = useState(false);

  const badgeStyle = {
    position: 'absolute', top: '16px', left: '16px',
    fontFamily: DM_SANS, fontSize: '11px', fontWeight: 500,
    padding: '4px 10px', borderRadius: '2px',
    letterSpacing: '0.06em', textTransform: 'uppercase',
    ...(status === 'live'
      ? { background: '#ffffff', color: '#000000' }
      : status === 'sold-out'
      ? { background: 'var(--surface-overlay)', color: 'var(--text-faint)' }
      : { background: 'var(--surface-overlay)', color: 'var(--text-primary)' }),
  };

  const badgeLabel = status === 'live' ? 'Live drop' : status === 'sold-out' ? 'Sold out' : 'Coming soon';

  const ctaStyle = {
    width: '100%', marginTop: '16px', fontFamily: DM_SANS, fontSize: '13px',
    fontWeight: 500, padding: '14px', borderRadius: '2px', cursor: 'pointer',
    letterSpacing: '0.04em', transition: 'background 0.25s ease, color 0.25s ease, opacity 0.2s ease',
    ...(status === 'live'
      ? {
          background: hovered ? (isDark ? 'rgba(255,255,255,0.88)' : 'rgba(0,0,0,0.82)') : 'var(--cta-primary-bg)',
          color: 'var(--cta-primary-text)',
          border: 'none',
        }
      : {
          background: hovered ? 'var(--surface-overlay)' : 'transparent',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-medium)',
        }),
  };

  const ctaLabel = status === 'live' ? 'Reserve this build' : status === 'sold-out' ? 'Join waitlist' : 'Notify me';
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div
      style={{
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        borderRadius: '4px', overflow: 'hidden', width: '100%',
        transition: 'background 0.35s ease, border-color 0.35s ease',
      }}
    >
      <div style={{ aspectRatio: '4/3', position: 'relative', overflow: 'hidden' }}>
        <img src={imageSrc} alt={name} style={{ objectFit: 'cover', width: '100%', height: '100%', display: 'block' }} />
        <div style={badgeStyle}>{badgeLabel}</div>
      </div>

      <div style={{ padding: '24px', background: 'var(--bg-elevated)', transition: 'background 0.35s ease' }}>
        <h3 style={{ fontFamily: CORMORANT, fontSize: '24px', fontWeight: 300, color: 'var(--text-primary)', margin: '0 0 6px 0' }}>
          {name}
        </h3>
        <p style={{ fontFamily: DM_SANS, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 20px 0' }}>
          {tagline}
        </p>

        {status === 'live' && (
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontFamily: DM_SANS, fontSize: '11px', color: 'var(--text-muted)' }}>Slots remaining</span>
              <span style={{ fontFamily: DM_SANS, fontSize: '11px', fontWeight: 500, color: 'var(--text-primary)' }}>
                {totalSlots - claimedSlots} of {totalSlots}
              </span>
            </div>
            <div style={{ width: '100%', height: '3px', background: 'var(--border)', borderRadius: '99px', overflow: 'hidden' }}>
              <div style={{ width: `${(claimedSlots / totalSlots) * 100}%`, background: 'var(--text-primary)', height: '100%', borderRadius: '99px', transition: 'width 0.5s ease' }} />
            </div>
          </div>
        )}

        {status === 'live' && (
          <div style={{ display: 'flex', gap: '16px', marginTop: '16px', marginBottom: '20px' }}>
            {[{ val: pad(timeLeft.d), label: 'D' }, { val: pad(timeLeft.h), label: 'H' }, { val: pad(timeLeft.m), label: 'M' }, { val: pad(timeLeft.s), label: 'S' }].map(({ val, label }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontFamily: CORMORANT, fontSize: '28px', fontWeight: 300, color: 'var(--text-primary)' }}>{val}</span>
                <span style={{ fontFamily: DM_SANS, fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '2px' }}>{label}</span>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
          <span style={{ fontFamily: DM_SANS, fontSize: '13px', color: 'var(--text-secondary)' }}>From {priceFrom}</span>
          <span />
        </div>

        <button
          style={ctaStyle}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={() => console.log('CTA clicked:', name, status)}
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}
