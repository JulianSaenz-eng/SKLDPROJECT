import { useState, useEffect } from 'react';
import BuildQuiz from './BuildQuiz';

const CORMORANT = "'Cormorant Garamond', serif";
const DM_SANS = "'DM Sans', sans-serif";

export default function QuizSection() {
  const [mobile, setMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const handler = () => setMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  return (
    <div
      id="quiz-section"
      style={{
        background: '#0a0a0a',
        padding: mobile ? '80px 0' : '120px 0',
        width: '100%',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '0 7vw',
          display: 'flex',
          gap: mobile ? '48px' : '80px',
          alignItems: 'flex-start',
          flexDirection: mobile ? 'column' : 'row',
        }}
      >
        <div
          style={{
            maxWidth: '400px',
            paddingRight: mobile ? '0' : '60px',
            marginBottom: mobile ? '32px' : '0',
          }}
        >
          <div
            style={{
              fontFamily: DM_SANS,
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'rgba(255,255,255,0.35)',
              marginBottom: '16px',
            }}
          >
            The build quiz
          </div>
          <div
            style={{
              fontFamily: CORMORANT,
              fontSize: '38px',
              fontWeight: 300,
              color: '#ffffff',
              lineHeight: 1.15,
              marginBottom: '20px',
            }}
          >
            Most watches are made for everyone. Yours won't be.
          </div>
          <div
            style={{
              fontFamily: DM_SANS,
              fontSize: '14px',
              color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.7,
              marginBottom: '20px',
            }}
          >
            Two questions is all it takes. We'll route you to the right tier — semi-custom drop or full bespoke commission — and send your options directly.
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <div
              style={{
                width: '4px',
                height: '4px',
                background: 'rgba(255,255,255,0.35)',
                borderRadius: '50%',
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: DM_SANS,
                fontSize: '12px',
                color: 'rgba(255,255,255,0.35)',
              }}
            >
              Responded to within 48 hours. No spam.
            </span>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: mobile ? 'auto' : '300px',
            width: mobile ? '100%' : 'auto',
          }}
        >
          <BuildQuiz />
        </div>
      </div>
    </div>
  );
}
