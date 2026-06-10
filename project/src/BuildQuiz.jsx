import { useState, useEffect } from 'react';

const CORMORANT = "'Cormorant Garamond', serif";
const DM_SANS = "'DM Sans', sans-serif";

const q2Options = [
  { value: 'semi-custom', title: 'Under $690', subtitle: 'Semi-custom from our drop catalog' },
  { value: 'mid', title: '$690 – $1,380', subtitle: 'Semi-custom or entry bespoke' },
  { value: 'bespoke', title: '$1,380+', subtitle: 'Full bespoke commission' },
];

const q1Options = [
  { value: 'catalog', title: 'I love a specific design', subtitle: 'Something in the catalog caught my eye' },
  { value: 'vision', title: 'I have a vision', subtitle: 'I want something built from scratch' },
  { value: 'exploring', title: "I'm still exploring", subtitle: "Show me what's possible" },
];

export default function BuildQuiz() {
  const [mobile, setMobile] = useState(() => window.innerWidth < 768);
  const [step, setStep] = useState(0);
  const [q1Answer, setQ1Answer] = useState('');
  const [q2Answer, setQ2Answer] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handler = () => setMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  return (
    <div style={{
      background: '#111111',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '4px',
      padding: mobile ? '24px 16px' : '48px 40px',
      maxWidth: '560px',
      margin: '0 auto',
    }}>
      {step > 0 && (
        <span
          onClick={() => setStep(step - 1)}
          style={{
            fontFamily: DM_SANS,
            fontSize: '12px',
            color: 'rgba(255,255,255,0.4)',
            cursor: 'pointer',
            marginBottom: '24px',
            display: 'block',
          }}
        >
          ← Back
        </span>
      )}

      {step === 0 && (
        <div style={{ transition: 'opacity 0.2s ease', opacity: 1 }}>
          <div style={{
            fontFamily: DM_SANS,
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'rgba(255,255,255,0.4)',
            marginBottom: '10px',
          }}>
            Find your build
          </div>
          <div style={{
            fontFamily: CORMORANT,
            fontSize: '32px',
            fontWeight: 300,
            color: '#ffffff',
            lineHeight: 1.2,
          }}>
            Two questions. We'll show you the right piece.
          </div>
          <button
            onClick={() => setStep(1)}
            style={{
              marginTop: '28px',
              background: '#ffffff',
              color: '#000000',
              fontFamily: DM_SANS,
              fontSize: '13px',
              fontWeight: 500,
              padding: '12px 32px',
              borderRadius: '2px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Start
          </button>
        </div>
      )}

      {step === 1 && (
        <div style={{ transition: 'opacity 0.2s ease', opacity: 1 }}>
          <div style={{
            fontFamily: CORMORANT,
            fontSize: '26px',
            fontWeight: 300,
            color: '#ffffff',
            marginBottom: '20px',
          }}>
            What brings you here?
          </div>
          {q1Options.map((opt) => (
            <OptionCard
              key={opt.value}
              option={opt}
              selected={q1Answer === opt.value}
              onSelect={() => {
                setQ1Answer(opt.value);
                setTimeout(() => setStep(2), 300);
              }}
            />
          ))}
        </div>
      )}

      {step === 2 && (
        <div style={{ transition: 'opacity 0.2s ease', opacity: 1 }}>
          <div style={{
            fontFamily: CORMORANT,
            fontSize: '26px',
            fontWeight: 300,
            color: '#ffffff',
            marginBottom: '20px',
          }}>
            What's your budget for this build?
          </div>
          {q2Options.map((opt) => (
            <OptionCard
              key={opt.value}
              option={opt}
              selected={q2Answer === opt.value}
              onSelect={() => {
                setQ2Answer(opt.value);
                setTimeout(() => setStep(3), 300);
              }}
            />
          ))}
        </div>
      )}

      {step === 3 && (
        <div style={{ transition: 'opacity 0.2s ease', opacity: 1 }}>
          {!submitted ? (
            <>
              <div style={{
                fontFamily: CORMORANT,
                fontSize: '26px',
                fontWeight: 300,
                color: '#ffffff',
              }}>
                We'll match you with the right build.
              </div>
              <div style={{
                fontFamily: DM_SANS,
                fontSize: '13px',
                color: 'rgba(255,255,255,0.5)',
                marginTop: '8px',
                marginBottom: '24px',
              }}>
                No newsletter. Just your build options, curated for you.
              </div>
              <EmailInput value={email} onChange={setEmail} />
              <button
                onClick={() => {
                  if (email.trim()) {
                    setSubmitted(true);
                    console.log({ q1Answer, q2Answer, email });
                  }
                }}
                style={{
                  width: '100%',
                  background: '#ffffff',
                  color: '#000000',
                  fontFamily: DM_SANS,
                  fontSize: '13px',
                  fontWeight: 500,
                  padding: '14px',
                  borderRadius: '2px',
                  border: 'none',
                  cursor: 'pointer',
                  marginTop: '16px',
                  minHeight: '44px',
                }}
              >
                Show my builds →
              </button>
              <div style={{
                fontFamily: DM_SANS,
                fontSize: '11px',
                color: 'rgba(255,255,255,0.3)',
                textAlign: 'center',
                marginTop: '12px',
              }}>
                We respect your privacy. Unsubscribe anytime.
              </div>
            </>
          ) : (
            <>
              <div style={{
                fontFamily: CORMORANT,
                fontSize: '28px',
                fontWeight: 300,
                color: '#ffffff',
              }}>
                Check your inbox.
              </div>
              <div style={{
                fontFamily: DM_SANS,
                fontSize: '13px',
                color: 'rgba(255,255,255,0.5)',
                marginTop: '12px',
              }}>
                We're pulling your options now. Usually a few hours.
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function EmailInput({ value, onChange }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type="email"
      placeholder="Your email address"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: '100%',
        background: 'transparent',
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
        borderBottom: `1px solid ${focused ? '#ffffff' : 'rgba(255,255,255,0.3)'}`,
        color: '#ffffff',
        fontFamily: DM_SANS,
        fontSize: '14px',
        padding: '12px 0',
        outline: 'none',
        boxSizing: 'border-box',
        minHeight: '44px',
        transition: 'border-bottom-color 0.2s ease',
      }}
    />
  );
}

function OptionCard({ option, selected, onSelect }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${selected ? '#ffffff' : hovered ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.15)'}`,
        borderRadius: '3px',
        padding: '16px 20px',
        marginBottom: '10px',
        cursor: 'pointer',
        background: selected ? 'rgba(255,255,255,0.06)' : hovered ? 'rgba(255,255,255,0.04)' : 'transparent',
        transition: 'border-color 0.2s ease, background 0.2s ease',
      }}
    >
      <div style={{ fontFamily: DM_SANS, fontSize: '14px', fontWeight: 500, color: '#ffffff' }}>
        {option.title}
      </div>
      <div style={{ fontFamily: DM_SANS, fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
        {option.subtitle}
      </div>
    </div>
  );
}
