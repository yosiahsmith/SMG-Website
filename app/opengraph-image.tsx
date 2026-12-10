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
          background: '#f3efe6',
          color: '#1c1916',
          padding: '72px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 22, letterSpacing: 3, textTransform: 'uppercase', color: '#1a4334' }}>
          Solomon Media Group
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 980 }}>
          <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.05, letterSpacing: -1.5 }}>
            Sarah answers the calls your team cannot get to.
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 28, lineHeight: 1.4, color: '#3a342c' }}>
            An AI receptionist for local businesses. Book a 15-minute discovery call.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#1a4334' }}>solomedia.group</div>
      </div>
    ),
    { ...size },
  );
}
