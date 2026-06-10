import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import { Search, ShoppingBag, Check, Zap, Layers, Gem, Sun, Moon } from 'lucide-react';
import LiveDropsSection from './LiveDropsSection';
import BespokeIntakeSection from './BespokeIntakeSection';
import SocialProofSection from './SocialProofSection';
import AIWatchBuilder from './AIWatchBuilder';
import { useTheme } from './ThemeContext';

const DM_SANS = "'DM Sans', sans-serif";
const CORMORANT = "'Cormorant Garamond', serif";

const NAV_LINKS = ['CATALOG', 'DROPS', 'BUILD YOURS', 'BESPOKE', 'ABOUT'];

const NAV_HREFS: Record<string, string> = {
  'CATALOG': '#catalog',
  'DROPS': '#drops',
  'BUILD YOURS': '#ai-builder-section',
  'BESPOKE': '#bespoke-section',
  'ABOUT': '#about',
};

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function HamburgerIcon({ open, color }: { open: boolean; color: string }) {
  return (
    <div style={{ width: '22px', height: '16px', position: 'relative', cursor: 'pointer' }}>
      <span style={{
        position: 'absolute', left: 0, width: '100%', height: '1px', background: color,
        top: open ? '7px' : '0',
        transform: open ? 'rotate(45deg)' : 'none',
        transition: 'top 0.25s ease, transform 0.25s ease 0.1s, background 0.35s ease',
      }} />
      <span style={{
        position: 'absolute', left: 0, width: '100%', height: '1px', background: color,
        top: '7px', opacity: open ? 0 : 1,
        transition: 'opacity 0.15s ease, background 0.35s ease',
      }} />
      <span style={{
        position: 'absolute', left: 0, width: '100%', height: '1px', background: color,
        bottom: open ? '8px' : '0',
        transform: open ? 'rotate(-45deg)' : 'none',
        transition: 'bottom 0.25s ease, transform 0.25s ease 0.1s, background 0.35s ease',
      }} />
    </div>
  );
}

function Navbar() {
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) setMenuOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => scrollTo(href.slice(1)), menuOpen ? 320 : 0);
  };

  return (
    <>
      <nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: isMobile ? '20px 24px' : '28px 48px',
          background: 'var(--nav-bg)',
          borderBottom: '1px solid var(--nav-border)',
          transition: 'background 0.35s ease, border-color 0.35s ease',
        }}
      >
        <a
          href="#"
          style={{
            fontFamily: CORMORANT, fontWeight: 300, fontSize: '18px',
            letterSpacing: '0.3em', color: 'var(--nav-text)',
            textDecoration: 'none', textTransform: 'uppercase', zIndex: 1,
            transition: 'color 0.35s ease',
          }}
        >
          S K L D
        </a>

        {!isMobile && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '40px',
            position: 'absolute', left: '50%', transform: 'translateX(-50%)',
          }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={NAV_HREFS[link]}
                onClick={(e) => { e.preventDefault(); handleNav(NAV_HREFS[link]); }}
                style={{
                  fontFamily: DM_SANS, fontWeight: 300, fontSize: '11px',
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: 'var(--nav-text)', textDecoration: 'none',
                  opacity: 1, whiteSpace: 'nowrap', cursor: 'pointer',
                  transition: 'color 0.35s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.55')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                {link}
              </a>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', zIndex: 1 }}>
          {!isMobile && (
            <>
              <button
                aria-label="Search"
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--nav-text)', padding: 0, display: 'flex', transition: 'color 0.35s ease' }}
              >
                <Search size={20} strokeWidth={1.5} />
              </button>
              <button
                aria-label="Bag"
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--nav-text)', padding: 0, display: 'flex', transition: 'color 0.35s ease' }}
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
              </button>
            </>
          )}
          <button
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggle}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--nav-text)', padding: 0, display: 'flex',
              transition: 'color 0.35s ease',
            }}
          >
            {isDark ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
          </button>
          {isMobile && (
            <button
              aria-label="Menu"
              onClick={() => setMenuOpen((o) => !o)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--nav-text)', padding: 0, display: 'flex', alignItems: 'center' }}
            >
              <HamburgerIcon open={menuOpen} color="var(--nav-text)" />
            </button>
          )}
        </div>
      </nav>

      {isMobile && (
        <div
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99,
            background: 'rgba(10,10,10,0.97)', backdropFilter: 'blur(16px)',
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            alignItems: 'center', gap: '0',
            pointerEvents: menuOpen ? 'all' : 'none',
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? 'translateY(0)' : 'translateY(-12px)',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
          }}
        >
          {NAV_LINKS.map((link, i) => (
            <a
              key={link}
              href={NAV_HREFS[link]}
              onClick={(e) => { e.preventDefault(); handleNav(NAV_HREFS[link]); }}
              style={{
                fontFamily: CORMORANT, fontWeight: 300, fontSize: '32px',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.85)', textDecoration: 'none',
                padding: '18px 0',
                borderBottom: i < NAV_LINKS.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                width: '200px', textAlign: 'center', transition: 'color 0.2s ease',
              }}
              onTouchStart={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
              onTouchEnd={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.85)')}
            >
              {link}
            </a>
          ))}
          <div style={{ display: 'flex', gap: '28px', marginTop: '40px' }}>
            <button aria-label="Search" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', padding: 0, display: 'flex' }}>
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button aria-label="Bag" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', padding: 0, display: 'flex' }}>
              <ShoppingBag size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

const TRUST_ITEMS = [
  { value: '1 of 1', label: 'Every piece is unique' },
  { value: '200m', label: 'Dive-rated builds' },
  { value: '48h', label: 'Consult response time' },
  { value: 'Bespoke', label: 'Full commission available' },
];

function TrustStrip() {
  const [width, setWidth] = useState(() => window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler, { passive: true });
    return () => window.removeEventListener('resize', handler);
  }, []);
  const isMobile = width < 768;

  return (
    <div
      style={{
        background: 'var(--trust-bg)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: isMobile ? '28px 24px' : '0',
        overflowX: isMobile ? 'auto' : 'visible',
        transition: 'background 0.35s ease, border-color 0.35s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1200px', margin: '0 auto', display: 'flex',
          alignItems: 'stretch', flexWrap: isMobile ? 'wrap' : 'nowrap',
          gap: isMobile ? '24px 0' : '0',
          justifyContent: isMobile ? 'space-between' : 'stretch',
        }}
      >
        {TRUST_ITEMS.map((item) => (
          <div
            key={item.value}
            style={{
              flex: isMobile ? '0 0 48%' : '1', display: 'flex',
              flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              padding: isMobile ? '0' : '32px 16px', gap: '5px',
            }}
          >
            <span
              style={{
                fontFamily: CORMORANT, fontWeight: 300,
                fontSize: isMobile ? '20px' : '22px',
                color: 'var(--text-primary)', lineHeight: 1,
                letterSpacing: '0.02em', whiteSpace: 'nowrap',
                transition: 'color 0.35s ease',
              }}
            >
              {item.value}
            </span>
            <span
              style={{
                fontFamily: DM_SANS, fontWeight: 300, fontSize: '9px',
                letterSpacing: '0.18em', textTransform: 'uppercase',
                color: 'var(--text-faint)', whiteSpace: 'nowrap',
                transition: 'color 0.35s ease',
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HeroSection() {
  const { isDark } = useTheme();

  const textPrimary    = isDark ? '#FFFFFF'               : '#0a0a0a';
  const textEyebrow    = isDark ? 'rgba(255,255,255,0.45)': 'rgba(0,0,0,0.45)';
  const textBody       = isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.55)';
  const textStatVal    = isDark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.85)';
  const textStatLabel  = isDark ? 'rgba(255,255,255,0.35)': 'rgba(0,0,0,0.38)';
  const scrollLine     = isDark ? 'rgba(255,255,255,0.25)': 'rgba(0,0,0,0.2)';
  const scrollText     = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)';
  const textShadow     = isDark ? '0 0 80px rgba(0,0,0,1), 0 0 160px rgba(0,0,0,0.8)' : 'none';

  return (
    <section
      style={{
        position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden',
        backgroundImage: isDark ? "url('/SKLD.webp')" : "url('/SKLDHEROWHITE.webp')",
        backgroundSize: 'cover',
        backgroundPosition: 'center center', backgroundRepeat: 'no-repeat',
        transition: 'background-image 0s',
      }}
    >
      <div
        className="hero-content"
        style={{
          position: 'absolute', top: '50%', left: '6%',
          transform: 'translateY(-50%)', display: 'flex',
          flexDirection: 'column', alignItems: 'flex-start',
          textAlign: 'left', maxWidth: '480px',
        }}
      >
        <p
          style={{
            fontFamily: DM_SANS, fontWeight: 300, fontSize: '10px',
            letterSpacing: '0.3em', textTransform: 'uppercase',
            color: textEyebrow, margin: '0 0 20px 0',
            textShadow,
          }}
        >
          Japanese-inspired bespoke mechanical divers
        </p>

        <h1
          style={{
            fontFamily: CORMORANT, fontWeight: 300,
            fontSize: 'clamp(48px, 5.5vw, 76px)', lineHeight: 1.0,
            color: textPrimary, textAlign: 'left', margin: '0 0 16px 0',
            textShadow,
          }}
        >
          Built once.
          <br />
          <em>For you.</em>
        </h1>

        <p
          style={{
            fontFamily: DM_SANS, fontWeight: 300, fontSize: '13px',
            letterSpacing: '0.06em', color: textBody,
            lineHeight: 1.7, maxWidth: '340px', margin: '0 0 32px 0',
          }}
        >
          Every SKLD piece is designed specifically for one person. You.
        </p>

        <div className="hero-buttons" style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '40px' }}>
          <HeroCTAButton variant="primary" label="See current drops" href="drops" isDark={isDark} />
          <HeroCTAButton variant="ghost" label="Build yours" href="ai-builder-section" isDark={isDark} />
        </div>

        <div className="hero-stats" style={{ display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
          {[
            { value: '1 of 1', label: 'every piece' },
            { value: '48h', label: 'avg. consult response' },
            { value: 'MY', label: 'Kuala Lumpur' },
          ].map((stat) => (
            <div key={stat.label} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontFamily: CORMORANT, fontWeight: 300, fontSize: '22px', color: textStatVal, lineHeight: 1 }}>
                {stat.value}
              </span>
              <span style={{ fontFamily: DM_SANS, fontWeight: 300, fontSize: '9px', letterSpacing: '0.18em', textTransform: 'uppercase', color: textStatLabel }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          position: 'absolute', bottom: '28px', left: '6%',
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
        }}
      >
        <div className="scroll-line" style={{ width: '1px', height: '36px', background: scrollLine }} />
        <span style={{ fontFamily: DM_SANS, fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', color: scrollText, marginTop: '6px' }}>
          scroll
        </span>
      </div>
    </section>
  );
}

function HeroCTAButton({ variant, label, href, isDark }: { variant: 'primary' | 'ghost'; label: string; href: string; isDark: boolean }) {
  const isPrimary = variant === 'primary';

  const base: React.CSSProperties = {
    fontFamily: DM_SANS, fontWeight: isPrimary ? 500 : 400, fontSize: '11px',
    letterSpacing: '0.2em', textTransform: 'uppercase',
    padding: '15px 36px', border: 'none', borderRadius: 0,
    cursor: 'pointer', transition: 'all 0.3s ease',
    display: 'inline-block', textDecoration: 'none',
  };

  const primaryBg   = isDark ? '#FFFFFF' : '#0A0A0A';
  const primaryText = isDark ? '#0A0A0A' : '#FFFFFF';
  const primaryHoverBg   = isDark ? '#0A0A0A' : '#FFFFFF';
  const primaryHoverText = isDark ? '#FFFFFF' : '#0A0A0A';
  const ghostColor  = isDark ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.75)';
  const ghostBorder = isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.3)';
  const ghostHoverBg     = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)';
  const ghostHoverBorder = isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.55)';

  const primaryStyle: React.CSSProperties = { ...base, background: primaryBg, color: primaryText };
  const ghostStyle: React.CSSProperties   = { ...base, background: 'transparent', color: ghostColor, border: `1px solid ${ghostBorder}` };

  return (
    <button
      style={isPrimary ? primaryStyle : ghostStyle}
      onClick={() => scrollTo(href)}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        if (isPrimary) { el.style.background = primaryHoverBg; el.style.color = primaryHoverText; }
        else { el.style.background = ghostHoverBg; el.style.borderColor = ghostHoverBorder; }
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        if (isPrimary) { el.style.background = primaryBg; el.style.color = primaryText; }
        else { el.style.background = 'transparent'; el.style.borderColor = ghostBorder; }
      }}
    >
      {label}
    </button>
  );
}

function VideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });

  useEffect(() => {
    let rafId: number;
    let pending = false;
    const unsubscribe = scrollYProgress.on('change', (v) => {
      if (pending) return;
      pending = true;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const video = videoRef.current;
        if (video && video.readyState >= 2 && video.duration) {
          const target = v * video.duration;
          if (Math.abs(video.currentTime - target) > 0.033) video.currentTime = target;
        }
        pending = false;
      });
    });
    return () => { unsubscribe(); cancelAnimationFrame(rafId); };
  }, [scrollYProgress]);

  const overlayOpacity = useTransform(scrollYProgress, [0, 0.05, 0.4, 0.55], [1, 1, 1, 0]);
  const overlayY = useTransform(scrollYProgress, [0.3, 0.55], [0, -40]);
  const progressBarWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={containerRef} style={{ height: '500vh' }}>
      <motion.div className="fixed top-0 left-0 h-[2px] bg-gray-900 z-[100]" style={{ width: progressBarWidth }} />
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          muted playsInline preload="auto"
          onLoadedData={(e) => { e.currentTarget.currentTime = 0; }}
        >
          <source src="/WatchParts.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.18) 100%)' }} />
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-8"
          style={{ opacity: overlayOpacity, y: overlayY }}
        >
          <p style={{ fontFamily: DM_SANS, fontWeight: 300, fontSize: '10px', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '16px' }}>
            New Collection
          </p>
          <h2 style={{ fontFamily: CORMORANT, fontWeight: 300, fontSize: 'clamp(48px, 7vw, 80px)', lineHeight: 1, letterSpacing: '0.08em', color: 'white', marginBottom: '24px' }}>
            SKLD
          </h2>
          <p style={{ fontFamily: DM_SANS, fontWeight: 300, fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '32px' }}>
            Precision. Craft. Time.
          </p>
          <a
            href="#"
            style={{ fontFamily: DM_SANS, fontWeight: 400, fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.9)', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.8)', padding: '13px 32px' }}
          >
            Discover
          </a>
        </motion.div>
      </div>
    </div>
  );
}

function Countdown() {
  const [time, setTime] = useState({ d: 2, h: 14, m: 36, s: 0 });

  useEffect(() => {
    const id = setInterval(() => {
      setTime((prev) => {
        let { d, h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; d--; }
        if (d < 0) return prev;
        return { d, h, m, s };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      {[
        { val: pad(time.d), label: 'D' },
        { val: pad(time.h), label: 'H' },
        { val: pad(time.m), label: 'M' },
        { val: pad(time.s), label: 'S' },
      ].map(({ val, label }, i) => (
        <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            background: 'var(--countdown-cell-bg)',
            border: '1px solid var(--countdown-cell-border)',
            borderRadius: '4px', padding: '6px 10px', textAlign: 'center', minWidth: '44px',
          }}>
            <div style={{ fontFamily: CORMORANT, fontSize: '20px', fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1 }}>{val}</div>
            <div style={{ fontFamily: DM_SANS, fontSize: '8px', letterSpacing: '0.15em', color: 'var(--text-faint)', textTransform: 'uppercase', marginTop: '2px' }}>{label}</div>
          </div>
          {i < 3 && <span style={{ color: 'var(--countdown-sep)', fontFamily: CORMORANT, fontSize: '18px' }}>:</span>}
        </div>
      ))}
    </div>
  );
}

function ChooseYourPath() {
  return (
    <section className="path-section" style={{ background: 'var(--bg-base)', padding: '120px 6% 120px', position: 'relative', overflow: 'hidden', transition: 'background 0.35s ease' }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, var(--surface-overlay) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ textAlign: 'center', marginBottom: '72px', position: 'relative' }}>
        <p style={{ fontFamily: DM_SANS, fontWeight: 300, fontSize: '10px', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'var(--text-faint)', marginBottom: '16px' }}>
          Your path to ownership
        </p>
        <h2 style={{ fontFamily: CORMORANT, fontWeight: 300, fontSize: 'clamp(36px, 4vw, 56px)', lineHeight: 1.05, color: 'var(--text-primary)', margin: '0 0 20px 0' }}>
          Choose your build path.
        </h2>
        <p style={{ fontFamily: DM_SANS, fontWeight: 300, fontSize: '14px', letterSpacing: '0.03em', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '560px', margin: '0 auto' }}>
          Whether you want a watch today, a limited semi-custom drop, or a true one-of-one commission,
          start with the path that fits your style and budget.
        </p>
      </div>

      <div className="path-cards" style={{ display: 'grid', gridTemplateColumns: '1fr 1.08fr 1fr', gap: '20px', maxWidth: '1100px', margin: '0 auto', alignItems: 'stretch' }}>
        <PathCard
          badge="Available Now" badgeColor="var(--surface-overlay)" badgeTextColor="var(--text-secondary)"
          BadgeIcon={Zap} title="Ready-To-Ship Watches" description="For buyers who want a finished piece now."
          image="/watch1.png" featured={false} ctaLabel="Shop Ready-To-Ship" ctaHref="/shop"
        >
          <div style={{ border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden', marginBottom: '24px', background: 'var(--surface-overlay)' }}>
            <div style={{ padding: '14px 16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <p style={{ fontFamily: CORMORANT, fontSize: '16px', fontWeight: 300, color: 'var(--text-primary)', margin: 0 }}>NTTD Diver Build</p>
                <p style={{ fontFamily: CORMORANT, fontSize: '18px', fontWeight: 300, color: 'var(--text-primary)', margin: 0 }}>$640</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {['NH35 Movement', 'Sapphire Crystal', 'Only 1 available'].map((spec) => (
                  <div key={spec} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--border-medium)', flexShrink: 0 }} />
                    <span style={{ fontFamily: DM_SANS, fontSize: '11px', fontWeight: 300, color: 'var(--text-secondary)', letterSpacing: '0.04em' }}>{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PathCard>

        <PathCard
          badge="Most Popular" badgeColor="var(--surface-overlay)" badgeTextColor="var(--text-muted)"
          BadgeIcon={Layers} title="Limited Custom Watch Drops" description="For buyers who want customization without starting from scratch."
          image="/watch2.jpg" featured={true} ctaLabel="Reserve Your Slot" ctaHref="/drops"
        >
          <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '14px 16px', marginBottom: '20px', background: 'var(--surface-overlay)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
              <p style={{ fontFamily: CORMORANT, fontSize: '16px', fontWeight: 300, color: 'var(--text-primary)', margin: 0 }}>Relax Datejust Drop</p>
              <p style={{ fontFamily: CORMORANT, fontSize: '18px', fontWeight: 300, color: 'var(--text-primary)', margin: 0 }}>Starts at $820</p>
            </div>
            <p style={{ fontFamily: DM_SANS, fontSize: '10px', color: 'var(--text-faint)', letterSpacing: '0.1em', margin: '0 0 10px 0' }}>4 of 10 claimed</p>
            <div style={{ height: '2px', background: 'var(--border)', borderRadius: '2px', marginBottom: '14px' }}>
              <div style={{ height: '100%', width: '40%', background: 'var(--text-primary)', borderRadius: '2px' }} />
            </div>
            <p style={{ fontFamily: DM_SANS, fontSize: '9px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-faint)', marginBottom: '8px' }}>Drop closes in</p>
            <Countdown />
          </div>
        </PathCard>

        <PathCard
          badge="1 of 1" badgeColor="var(--surface-overlay)" badgeTextColor="var(--text-secondary)"
          BadgeIcon={Gem} title="Full Bespoke Commission" description="For collectors who want a true one-of-one build."
          image="/watch3.webp" featured={false} ctaLabel="Start a Bespoke Build" ctaHref="/bespoke"
        >
          <div style={{ border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden', marginBottom: '24px', background: 'var(--surface-overlay)' }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: DM_SANS, fontSize: '11px', fontWeight: 300, color: 'var(--text-faint)', letterSpacing: '0.04em' }}>Starting at</span>
              <span style={{ fontFamily: CORMORANT, fontSize: '18px', fontWeight: 300, color: 'var(--text-primary)' }}>From $1,380</span>
            </div>
            {['Mockup before any commitment', 'Deposit only after design approval', 'Build progress updates throughout'].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
                <Check size={11} strokeWidth={2} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                <span style={{ fontFamily: DM_SANS, fontSize: '12px', fontWeight: 300, color: 'var(--text-secondary)', letterSpacing: '0.03em' }}>{item}</span>
              </div>
            ))}
          </div>
        </PathCard>
      </div>
    </section>
  );
}

interface PathCardProps {
  badge: string;
  badgeColor: string;
  badgeTextColor: string;
  BadgeIcon: React.ComponentType<{ size?: number; strokeWidth?: number; color?: string }>;
  title: string;
  description: string;
  image: string;
  featured: boolean;
  ctaLabel: string;
  ctaHref: string;
  children?: React.ReactNode;
}

function PathCard({ badge, badgeColor, badgeTextColor, BadgeIcon, title, description, image, featured, ctaLabel, ctaHref, children }: PathCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="path-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        background: 'var(--bg-elevated)',
        border: `1px solid ${hovered ? 'var(--border-hover)' : 'var(--border)'}`,
        borderRadius: '4px', overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        transition: 'transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, background 0.35s ease',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? '0 20px 60px rgba(0,0,0,0.18)' : '0 4px 20px rgba(0,0,0,0.08)',
      }}
    >
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden', flexShrink: 0, background: '#0a0a0a' }}>
        <img
          src={image} alt={title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.7) 100%)' }} />
        <div style={{
          position: 'absolute', top: '14px', left: '14px',
          display: 'flex', alignItems: 'center', gap: '5px',
          background: badgeColor, border: `1px solid ${badgeTextColor}40`,
          borderRadius: '4px', padding: '5px 10px', backdropFilter: 'blur(8px)',
        }}>
          <BadgeIcon size={10} color={badgeTextColor} strokeWidth={2} />
          <span style={{ fontFamily: DM_SANS, fontWeight: 500, fontSize: '9px', letterSpacing: '0.18em', textTransform: 'uppercase', color: badgeTextColor }}>{badge}</span>
        </div>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{ fontFamily: CORMORANT, fontWeight: 300, fontSize: '22px', lineHeight: 1.15, color: 'var(--text-primary)', margin: '0 0 10px 0' }}>{title}</h3>
        <p style={{ fontFamily: DM_SANS, fontWeight: 300, fontSize: '12px', lineHeight: 1.65, color: 'var(--text-secondary)', margin: '0 0 20px 0', letterSpacing: '0.02em' }}>{description}</p>

        {children}

        <div style={{ marginTop: 'auto' }}>
          <button
            onClick={() => window.location.href = ctaHref}
            className={featured ? 'skld-btn-featured' : 'skld-btn-ghost'}
            style={{
              width: '100%', fontFamily: DM_SANS, fontWeight: 500, fontSize: '12px',
              letterSpacing: '0.06em', textTransform: 'uppercase',
              padding: '14px', cursor: 'pointer', borderRadius: '2px',
            }}
          >
            {ctaLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

const FOOTER_LINKS = {
  'Explore': [
    { label: 'Ready-to-Ship', href: '#catalog' },
    { label: 'Current Drops', href: '#drops' },
    { label: 'Build Yours', href: '#ai-builder-section' },
    { label: 'Bespoke Commission', href: '#bespoke-section' },
  ],
  'Company': [
    { label: 'About', href: '#about' },
    { label: 'Owner Stories', href: '#about' },
    { label: 'Process', href: '#catalog' },
    { label: 'FAQ', href: '#' },
  ],
  'Contact': [
    { label: 'Start a Build', href: '#bespoke-section' },
    { label: 'WhatsApp', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'Email', href: '#' },
  ],
};

function Footer() {
  const [width, setWidth] = useState(() => window.innerWidth);
  useEffect(() => {
    const h = () => setWidth(window.innerWidth);
    window.addEventListener('resize', h, { passive: true });
    return () => window.removeEventListener('resize', h);
  }, []);
  const isMobile = width < 768;

  const handleNav = (href: string) => {
    if (href === '#') return;
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: 'var(--bg-elevated)',
        borderTop: '1px solid var(--border-subtle)',
        padding: isMobile ? '56px 24px 36px' : '80px 0 40px',
        transition: 'background 0.35s ease, border-color 0.35s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: isMobile ? '0' : '0 7vw',
        }}
      >
        {/* Top row: brand + columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1.4fr 1fr 1fr 1fr',
            gap: isMobile ? '48px' : '40px',
            marginBottom: isMobile ? '48px' : '72px',
          }}
        >
          {/* Brand column */}
          <div>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              style={{
                fontFamily: CORMORANT, fontWeight: 300, fontSize: '20px',
                letterSpacing: '0.35em', color: 'var(--text-primary)',
                textDecoration: 'none', textTransform: 'uppercase',
                display: 'block', marginBottom: '20px',
                transition: 'color 0.35s ease',
              }}
            >
              S K L D
            </a>
            <p
              style={{
                fontFamily: DM_SANS, fontWeight: 300, fontSize: '13px',
                lineHeight: 1.75, color: 'var(--text-secondary)',
                maxWidth: '280px', margin: '0 0 28px 0',
                transition: 'color 0.35s ease',
              }}
            >
              Japanese-inspired bespoke mechanical divers. Every piece built once, for one person.
            </p>
            <p
              style={{
                fontFamily: DM_SANS, fontWeight: 300, fontSize: '11px',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: 'var(--text-faint)', margin: 0,
                transition: 'color 0.35s ease',
              }}
            >
              Consult response within 48h
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <p
                style={{
                  fontFamily: DM_SANS, fontWeight: 500, fontSize: '10px',
                  letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: 'var(--text-faint)', margin: '0 0 20px 0',
                  transition: 'color 0.35s ease',
                }}
              >
                {heading}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                      style={{
                        fontFamily: DM_SANS, fontWeight: 300, fontSize: '13px',
                        color: 'var(--text-secondary)', textDecoration: 'none',
                        letterSpacing: '0.02em',
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--border-subtle)', marginBottom: '28px' }} />

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: isMobile ? 'flex-start' : 'center',
            gap: isMobile ? '16px' : '0',
          }}
        >
          <p
            style={{
              fontFamily: DM_SANS, fontWeight: 300, fontSize: '11px',
              color: 'var(--text-faint)', margin: 0, letterSpacing: '0.04em',
              transition: 'color 0.35s ease',
            }}
          >
            © {new Date().getFullYear()} SKLD Watches. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: DM_SANS, fontWeight: 300, fontSize: '11px',
              color: 'var(--text-faint)', margin: 0, letterSpacing: '0.04em',
              transition: 'color 0.35s ease',
            }}
          >
            Handbuilt. One at a time.
          </p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div style={{ background: 'var(--bg-base)', transition: 'background 0.35s ease' }}>
      <Navbar />
      <HeroSection />
      <TrustStrip />
      <VideoSection />
      <div id="catalog"><ChooseYourPath /></div>
      <div id="drops"><LiveDropsSection /></div>
      <AIWatchBuilder />
      <BespokeIntakeSection />
      <div id="about"><SocialProofSection /></div>
      <Footer />
    </div>
  );
}

export default App;
