import { ImageResponse } from 'next/og';
import { BRAND_BLUE, BrandMark } from '@/lib/brand-mark';
import { SITE_TAGLINE } from '@/lib/site';

// Default 1200×630 social preview image, served at /og.png and generated at build time.
export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: 'linear-gradient(135deg, #ffffff 0%, #eef2ff 100%)',
          color: '#111a33',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 16, background: BRAND_BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BrandMark size={44} />
          </div>
          <div style={{ display: 'flex', fontSize: 44, fontWeight: 700 }}>
            AIWork<span style={{ color: BRAND_BLUE }}>Simple</span>
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, lineHeight: 1.1, maxWidth: 950 }}>{SITE_TAGLINE}</div>
        <div style={{ display: 'flex', fontSize: 30, color: '#4b5675' }}>
          Practical guides and honest comparisons of AI tools for everyday work
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
