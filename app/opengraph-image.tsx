import { ImageResponse } from 'next/og';

export const alt = 'Solomon Media Group — Sarah, an AI receptionist for local businesses';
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
          background: '#070707',
          color: '#f5f5f3',
          padding: '72px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 22, letterSpacing: 3, textTransform: 'uppercase', color: '#a4a4a0' }}>
          Solomon Media Group
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 980 }}>
          <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.05, letterSpacing: -1.5 }}>
            Sarah answers the calls your team cannot get to.
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 28, lineHeight: 1.4, color: '#c8c8c4' }}>
            An AI receptionist for local businesses. Book a 15-minute discovery call.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#f5f5f3' }}>solomedia.group</div>
      </div>
    ),
    { ...size },
  );
}
