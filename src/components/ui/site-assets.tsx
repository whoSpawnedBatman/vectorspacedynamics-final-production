/* eslint-disable @next/next/no-img-element */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { brandFonts } from '../../content/media';
import { assetCdn, brand, partnerMarks } from '../../content/site';

function vendorSource(localName: string, fallback: string) {
  return existsSync(join(process.cwd(), 'public', 'media', 'vendor', localName))
    ? '/media/vendor/' + localName : fallback;
}

export function logoSource() {
  return vendorSource('company-logo.svg', assetCdn + brand.logoFile);
}

export function PartnerMarks({ marks, variant }: { marks: number[]; variant: 'row' | 'grid' }) {
  const renderSlots = (keyPrefix: string, list: number[], hidden = false) =>
    list.map((mark, index) => {
      const asset = partnerMarks[mark];
      if (!asset) return null;
      const src = '/media/partners/optimized/' + asset.filename;
      const aspect = asset.width / asset.height;
      const isGrid = variant === 'grid';
      const targetArea = isGrid ? 7800 : 5200;
      const maxH = isGrid ? 72 : 58;
      const minH = isGrid ? 38 : 30;
      const maxW = isGrid ? 210 : 195;
      const opticalH = Math.min(maxH, Math.max(minH, Math.sqrt(targetArea / aspect)));
      const finalH = Math.round(opticalH * aspect > maxW ? maxW / aspect : opticalH);
      return (
        <div className="partner-slot" key={`${keyPrefix}-${asset.filename}-${index}`} aria-hidden={hidden || undefined}>
          <img
            src={src}
            alt={hidden ? '' : asset.name}
            width={asset.width}
            height={asset.height}
            style={{
              height: finalH,
              width: 'auto',
              maxWidth: maxW,
            }}
          />
        </div>
      );
    });

  if (variant === 'row') {
    const mid = Math.ceil(marks.length / 2);
    const topRow = marks.slice(0, mid);
    const bottomRow = marks.slice(mid);

    return (
      <div className="partner-marquee-stack">
        <div className="partner-marquee">
          <div className="partner-marquee__track">
            <div className="partner-marquee__group">{renderSlots('a', topRow)}</div>
            <div className="partner-marquee__group" aria-hidden="true">{renderSlots('b', topRow, true)}</div>
            <div className="partner-marquee__group" aria-hidden="true">{renderSlots('c', topRow, true)}</div>
            <div className="partner-marquee__group" aria-hidden="true">{renderSlots('d', topRow, true)}</div>
          </div>
        </div>
        <div className="partner-marquee partner-marquee--reverse">
          <div className="partner-marquee__track partner-marquee__track--reverse">
            <div className="partner-marquee__group">{renderSlots('ra', bottomRow)}</div>
            <div className="partner-marquee__group" aria-hidden="true">{renderSlots('rb', bottomRow, true)}</div>
            <div className="partner-marquee__group" aria-hidden="true">{renderSlots('rc', bottomRow, true)}</div>
            <div className="partner-marquee__group" aria-hidden="true">{renderSlots('rd', bottomRow, true)}</div>
          </div>
        </div>
      </div>
    );
  }

  return <div className={`partner-marks partner-marks--${variant}`}>{renderSlots('g', marks)}</div>;
}

export function fontFaceRules() {
  return brandFonts.map(({ family, file, weight, url }) =>
    '@font-face{font-family:"' + family + '";src:url("' + vendorSource(file, url) + '") format("woff2");font-weight:' + weight + ';font-display:swap;}'
  ).join('\n');
}
