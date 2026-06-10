import { useState, useEffect } from 'react';

const DM_SANS = "'DM Sans', sans-serif";
const CORMORANT = "'Cormorant Garamond', serif";

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < breakpoint);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener('resize', handler, { passive: true });
    return () => window.removeEventListener('resize', handler);
  }, [breakpoint]);
  return isMobile;
}

function FieldInput({ type = 'text', placeholder, value, onChange, hasError, minHeight }) {
  const [focused, setFocused] = useState(false);
  return (
    <>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          background: 'transparent',
          border: 'none',
          borderBottom: `1px solid ${focused ? 'var(--input-border-focus)' : 'var(--input-border)'}`,
          width: '100%',
          color: 'var(--input-text)',
          fontFamily: DM_SANS,
          fontSize: '14px',
          padding: '10px 0',
          outline: 'none',
          transition: 'border-bottom-color 0.2s',
          minHeight: minHeight || undefined,
        }}
      />
      {hasError && (
        <span style={{ fontFamily: DM_SANS, fontSize: '12px', color: 'rgba(255,100,100,0.8)', marginTop: '4px', display: 'block' }}>
          This field is required
        </span>
      )}
    </>
  );
}

function FieldTextarea({ rows, placeholder, value, onChange, minHeight }) {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      rows={rows}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        background: 'transparent',
        border: 'none',
        borderBottom: `1px solid ${focused ? 'var(--input-border-focus)' : 'var(--input-border)'}`,
        width: '100%',
        color: 'var(--input-text)',
        fontFamily: DM_SANS,
        fontSize: '14px',
        padding: '10px 0',
        outline: 'none',
        resize: 'none',
        transition: 'border-bottom-color 0.2s',
        minHeight: minHeight || undefined,
      }}
    />
  );
}

function PillGroup({ options, selected, onSelect }) {
  const [hovered, setHovered] = useState(null);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
      {options.map((option) => {
        const isSelected = selected === option;
        const isHovered = hovered === option;
        return (
          <button
            key={option}
            onClick={() => onSelect(option)}
            onMouseEnter={() => setHovered(option)}
            onMouseLeave={() => setHovered(null)}
            style={{
              fontFamily: DM_SANS,
              fontSize: '12px',
              padding: '8px 16px',
              border: `1px solid ${isSelected ? 'var(--input-border-focus)' : isHovered ? 'var(--border-strong)' : 'var(--border-medium)'}`,
              borderRadius: '2px',
              cursor: 'pointer',
              background: isSelected ? 'var(--surface-overlay)' : 'transparent',
              color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
              transition: 'border-color 0.2s, color 0.2s, background 0.2s',
            }}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function FieldLabel({ children }) {
  return (
    <span style={{
      display: 'block',
      fontFamily: DM_SANS,
      fontSize: '12px',
      fontWeight: 500,
      color: 'var(--text-muted)',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      marginBottom: '8px',
    }}>
      {children}
    </span>
  );
}

export default function BespokeIntakeSection() {
  const isMobile = useIsMobile(768);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('');
  const [inspiration, setInspiration] = useState('');
  const [complications, setComplications] = useState('');
  const [timeline, setTimeline] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({ name: false, email: false });
  const [submitHovered, setSubmitHovered] = useState(false);

  const handleSubmit = () => {
    const nameEmpty = name.trim() === '';
    const emailEmpty = email.trim() === '';
    if (nameEmpty || emailEmpty) {
      setErrors({ name: nameEmpty, email: emailEmpty });
      return;
    }
    setErrors({ name: false, email: false });
    setSubmitted(true);
    console.log({ name, email, budget, inspiration, complications, timeline, notes });
  };

  const fieldBlock = { marginBottom: '32px' };
  const minHeight = isMobile ? '44px' : undefined;

  return (
    <div
      id="bespoke-section"
      style={{
        background: 'var(--bg-base)',
        padding: isMobile ? '80px 0' : '120px 0',
        width: '100%',
        transition: 'background 0.35s ease',
      }}
    >
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '0 7vw' }}>
        {!submitted ? (
          <>
            <p style={{ fontFamily: DM_SANS, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-faint)', margin: '0 0 16px 0' }}>
              Full bespoke commission
            </p>
            <h2 style={{ fontFamily: CORMORANT, fontSize: isMobile ? 'clamp(32px, 8vw, 40px)' : '40px', fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1.15, margin: '0 0 20px 0' }}>
              Tell us about the watch you're imagining.
            </h2>
            <p style={{ fontFamily: DM_SANS, fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: '0 0 40px 0', maxWidth: '560px' }}>
              We'll review your brief and respond within 48 hours with a build proposal and first quote.
            </p>

            <div style={fieldBlock}>
              <FieldLabel>Your name</FieldLabel>
              <FieldInput type="text" placeholder="How should we address you?" value={name} onChange={(e) => setName(e.target.value)} hasError={errors.name} minHeight={minHeight} />
            </div>

            <div style={fieldBlock}>
              <FieldLabel>Email address</FieldLabel>
              <FieldInput type="email" placeholder="We'll send the proposal here" value={email} onChange={(e) => setEmail(e.target.value)} hasError={errors.email} minHeight={minHeight} />
            </div>

            <div style={fieldBlock}>
              <FieldLabel>Budget range</FieldLabel>
              <PillGroup options={['$690 – $1,150', '$1,150 – $1,840', '$1,840 – $3,450', '$3,450+']} selected={budget} onSelect={setBudget} />
            </div>

            <div style={fieldBlock}>
              <FieldLabel>Inspiration</FieldLabel>
              <FieldTextarea rows={3} placeholder="Reference watches, styles, designers, images you love. Links are welcome." value={inspiration} onChange={(e) => setInspiration(e.target.value)} minHeight={minHeight} />
            </div>

            <div style={fieldBlock}>
              <FieldLabel>Complications or features</FieldLabel>
              <FieldInput type="text" placeholder="Date, GMT, exhibition caseback, specific bezel, lume level…" value={complications} onChange={(e) => setComplications(e.target.value)} minHeight={minHeight} />
            </div>

            <div style={fieldBlock}>
              <FieldLabel>Ideal timeline</FieldLabel>
              <PillGroup options={['No rush (3–6 months)', 'Within 3 months', 'ASAP']} selected={timeline} onSelect={setTimeline} />
            </div>

            <div style={fieldBlock}>
              <FieldLabel>Anything else</FieldLabel>
              <FieldTextarea rows={2} placeholder="Wrist size, allergies to materials, gifting occasion, anything relevant." value={notes} onChange={(e) => setNotes(e.target.value)} minHeight={minHeight} />
            </div>

            <div style={{ marginTop: '48px', paddingTop: '32px', borderTop: '1px solid var(--border-subtle)' }}>
              <p style={{ fontFamily: DM_SANS, fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                Your commission brief will be reviewed by the maker personally.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <button
                  onClick={handleSubmit}
                  onMouseEnter={() => setSubmitHovered(true)}
                  onMouseLeave={() => setSubmitHovered(false)}
                  style={{
                    background: submitHovered ? 'var(--cta-primary-bg)' : 'var(--cta-primary-bg)',
                    color: 'var(--cta-primary-text)',
                    fontFamily: DM_SANS, fontSize: '13px', fontWeight: 500,
                    padding: '15px 40px', borderRadius: '2px', border: 'none',
                    cursor: 'pointer', opacity: submitHovered ? 0.85 : 1,
                    transition: 'opacity 0.2s',
                  }}
                >
                  Send my brief →
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <h2 style={{ fontFamily: CORMORANT, fontSize: '36px', fontWeight: 300, color: 'var(--text-primary)', marginBottom: '20px' }}>
              Brief received.
            </h2>
            <p style={{ fontFamily: DM_SANS, fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '480px' }}>
              We'll review your build and come back with a proposal within 48 hours. Check your inbox at {email}.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
