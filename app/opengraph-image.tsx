import { ImageResponse } from 'next/og';

export const alt = 'Svastha One: The front desk for dental clinics in India';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#EBF0F1',
          color: '#0E1E27',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid #C5D1D6',
            paddingBottom: 28,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 8,
                background: '#1C46C8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3C8.5 3 6 5.5 6 8.5C6 12 7.5 14.5 8 18.5C8.2 20 9 21 10 21C11 21 11.4 17 12 17C12.6 17 13 21 14 21C15 21 15.8 20 16 18.5C16.5 14.5 18 12 18 8.5C18 5.5 15.5 3 12 3Z"
                  stroke="#F8FAFA"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1 }}>Svastha One</div>
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: 2,
              color: '#1C46C8',
              background: '#DCE4FA',
              padding: '10px 18px',
              borderRadius: 4,
            }}
          >
            For dental clinics in India
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: -2.5,
            }}
          >
            <span>Stop losing patients</span>
            <span style={{ color: '#1C46C8' }}>between visits.</span>
          </div>
          <div style={{ fontSize: 32, color: '#2C404A', lineHeight: 1.35 }}>
            Booking, patient records, billing and WhatsApp follow-ups in one calm workspace.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 24,
            fontSize: 24,
            fontWeight: 600,
            color: '#0E1E27',
            background: '#F8FAFA',
            border: '2px solid #C5D1D6',
            borderRadius: 10,
            padding: '20px 28px',
          }}
        >
          <span>Flat fee per branch</span>
          <span style={{ color: '#7D9099' }}>·</span>
          <span>0% commission</span>
          <span style={{ color: '#7D9099' }}>·</span>
          <span>14-day free trial</span>
        </div>
      </div>
    ),
    size,
  );
}
