import type { CSSProperties } from 'react'

/**
 * The ORBIT logo, rebuilt from the official SVGs (D:\Projects\ORBIT\logo\svg) so its parts can move:
 * ring, teal orbit arc and gold satellite are separate pieces.
 */

// geometry in the mark's own 120 × 120 box
export const MARK = { cx: 60, cy: 60, outer: 42, holeX: 66, holeY: 55, hole: 28 }
const RING = 'M18 60a42 42 0 1 0 84 0a42 42 0 1 0 -84 0ZM38 55a28 28 0 1 0 56 0a28 28 0 1 0 -56 0Z'
const ARC = 'M50.7 11.9A49 49 0 0 1 97.5 28.5'
const LETTERS = [
  ['translate(87.286 0) scale(0.05 -0.05)', 'M140 0V1440H748Q769 1440 804.5 1438.5Q840 1437 868 1432Q997 1412 1079.5 1347.0Q1162 1282 1201.0 1183.5Q1240 1085 1240 964Q1240 783 1150.0 654.5Q1060 526 868 496L748 488H412V0ZM952 0 668 586 948 640 1260 0ZM412 742H736Q757 742 782.0 744.0Q807 746 828 752Q883 767 913.0 802.5Q943 838 954.5 881.5Q966 925 966 964Q966 1003 954.5 1046.5Q943 1090 913.0 1125.5Q883 1161 828 1176Q807 1182 782.0 1184.0Q757 1186 736 1186H412Z'],
  ['translate(154.286 0) scale(0.05 -0.05)', 'M140 0V1440H716Q870 1440 965.0 1378.5Q1060 1317 1104.0 1224.0Q1148 1131 1148 1036Q1148 915 1093.5 835.0Q1039 755 944 728V778Q1079 750 1146.5 653.0Q1214 556 1214 436Q1214 307 1166.5 209.0Q1119 111 1022.0 55.5Q925 0 778 0ZM416 256H750Q805 256 848.0 279.5Q891 303 915.5 345.5Q940 388 940 446Q940 497 919.0 537.0Q898 577 855.5 600.5Q813 624 750 624H416ZM416 878H712Q758 878 794.0 894.0Q830 910 851.0 943.5Q872 977 872 1030Q872 1096 831.0 1141.0Q790 1186 712 1186H416Z'],
  ['translate(217.986 0) scale(0.05 -0.05)', 'M160 0V1440H432V0Z'],
  ['translate(247.586 0) scale(0.05 -0.05)', 'M474 0V1186H20V1440H1200V1186H746V0Z'],
] as const

type MarkProps = { className?: string; spin?: 'off' | 'slow' | 'fast'; title?: string; hideRing?: boolean }

/** Mark parts as an SVG group in the 120-box, for embedding inside other SVGs. */
export function MarkParts({ spin = 'slow', hideRing }: Pick<MarkProps, 'spin' | 'hideRing'>) {
  return <>
    {!hideRing && <path className="orb-ring" fillRule="evenodd" d={RING} />}
    <g className="orb-sat-group">
      {/* same turn as the official animated SVG; paused for reduced motion in Layout */}
      {spin !== 'off' && <animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur={spin === 'fast' ? '3.2s' : '10s'} repeatCount="indefinite" />}
      <path className="orb-arc" d={ARC} fill="none" strokeWidth="3" strokeLinecap="round" pathLength={1} />
      <circle className="orb-dot" cx="97.5" cy="28.5" r="5" />
    </g>
  </>
}

export function OrbitMark({ className = '', spin = 'slow', title }: MarkProps) {
  return (
    <svg className={`orb-mark ${className}`} viewBox="0 0 120 120" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <MarkParts spin={spin} />
    </svg>
  )
}

/** Full lockup: mark + RBIT wordmark (the ring is the O). */
export function OrbitWordmark({ className = '', spin = 'slow' }: Pick<MarkProps, 'className' | 'spin'>) {
  return (
    <svg className={`orb-wordmark ${className}`} viewBox="-14.286 -86.286 326.871 100.571" aria-hidden="true">
      <g transform="translate(-15.429 -87.429) scale(0.85714)"><MarkParts spin={spin} /></g>
      {LETTERS.map(([transform, d], i) => <g key={i} className="orb-letter" style={{ '--i': i } as CSSProperties}><path transform={transform} d={d} /></g>)}
    </svg>
  )
}
