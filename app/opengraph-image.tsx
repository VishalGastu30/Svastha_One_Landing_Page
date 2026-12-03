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
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #F6F8FB 0%, #E6F7F4 100%)',
          color: '#0B1B2B',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: '#0A7F72',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3C8.5 3 6 5.5 6 8.5C6 12 7.5 14.5 8 18.5C8.2 20 9 21 10 21C11 21 11.4 17 12 17C12.6 17 13 21 14 21C15 21 15.8 20 16 18.5C16.5 14.5 18 12 18 8.5C18 5.5 15.5 3 12 3Z"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div style={{ fontSize: 40, fontWeight: 800 }}>Svastha One</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Stop losing patients between visits.
          </div>
          <div style={{ fontSize: 34, color: '#3B4A5C' }}>
            Booking, records, billing and WhatsApp follow-ups for dental clinics.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 26, fontWeight: 600, color: '#0A7F72' }}>
          <span>Flat monthly fee</span>
          <span>·</span>
          <span>No commission per patient</span>
          <span>·</span>
          <span>14-day free trial</span>
        </div>
      </div>
    ),
    size,
  );
}
