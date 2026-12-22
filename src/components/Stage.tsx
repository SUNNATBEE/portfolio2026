import Image from 'next/image';
import StageMotion from './StageMotion';

// Rendered width follows the height (see .stage-portrait in globals.css).
const SIZES = '(min-width: 1024px) and (min-aspect-ratio: 5/4) 118vh, 66vh';

// Fixed portrait with two light layers behind the whole home page. All three
// images are 1146x1600 with alpha and share the same box.
export default function Stage({ alt }: { alt: string }) {
  return (
    <div id="stage" className="stage">
      <div aria-hidden="true" className="stage-glow stage-glow-indigo" />
      <div aria-hidden="true" className="stage-glow stage-glow-magenta" />
      <div aria-hidden="true" className="stage-glow stage-glow-crimson" />
      <div className="stage-portrait">
        <Image src="/hero/sunnatbek-yusupov-hero.webp" alt={alt} fill sizes={SIZES} priority />
        <Image src="/hero/light-left.webp" alt="" aria-hidden="true" fill sizes={SIZES} className="stage-light stage-light-left" />
        <Image src="/hero/light-right.webp" alt="" aria-hidden="true" fill sizes={SIZES} className="stage-light stage-light-right" />
      </div>
      <div aria-hidden="true" className="stage-shade" />
      <div aria-hidden="true" className="stage-curtain" />
      <StageMotion />
    </div>
  );
}
