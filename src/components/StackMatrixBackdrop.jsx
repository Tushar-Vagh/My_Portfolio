import { useId } from 'react';

// Centered around a 440x410 card sitting at x: 240..680, y: 175..585 inside a 920x760 viewBox
const PCB_TRACES = [
  // Top pins fanning upward
  { d: 'M 290 185 V 125 L 245 80 V 30', pulse: false },
  { d: 'M 322 185 V 110 L 284 72 V 25', pulse: true, delay: '0s' },
  { d: 'M 360 185 V 95 L 338 73 V 22', pulse: false },
  { d: 'M 405 185 V 70 L 390 55 V 18', pulse: false },
  { d: 'M 460 185 V 20', pulse: true, delay: '1.1s' },
  { d: 'M 515 185 V 75 L 542 48 V 18', pulse: false },
  { d: 'M 560 185 V 105 L 605 60 V 22', pulse: true, delay: '0.5s' },
  { d: 'M 600 185 V 120 L 648 72 H 715', pulse: false },
  { d: 'M 634 185 V 136 L 682 88 H 760', pulse: false },

  // Right pins fanning outward
  { d: 'M 675 215 H 742 L 792 165 H 875', pulse: true, delay: '0.2s' },
  { d: 'M 675 245 H 758 L 814 189 H 885', pulse: false },
  { d: 'M 675 280 H 778 L 832 226 H 895', pulse: false },
  { d: 'M 675 318 H 805 L 842 281 H 898', pulse: true, delay: '1.5s' },
  { d: 'M 675 358 H 900', pulse: false },
  { d: 'M 675 396 H 790 L 822 428 H 898', pulse: false },
  { d: 'M 675 434 H 775 L 828 487 H 892', pulse: true, delay: '0.9s' },
  { d: 'M 675 470 H 758 L 818 530 H 880', pulse: false },
  { d: 'M 675 508 H 740 L 802 570 H 865', pulse: false },
  { d: 'M 675 544 H 724 L 782 602 L 835 602', pulse: false },

  // Bottom pins fanning downward
  { d: 'M 630 575 V 625 L 680 675 H 755', pulse: true, delay: '1.4s' },
  { d: 'M 592 575 V 638 L 644 690 H 720', pulse: false },
  { d: 'M 548 575 V 655 L 586 693 V 738', pulse: false },
  { d: 'M 505 575 V 678 L 530 703 V 740', pulse: true, delay: '0.4s' },
  { d: 'M 460 575 V 740', pulse: false },
  { d: 'M 414 575 V 675 L 386 703 V 740', pulse: false },
  { d: 'M 370 575 V 652 L 326 696 V 738', pulse: true, delay: '1.9s' },
  { d: 'M 328 575 V 636 L 274 690 H 205', pulse: false },
  { d: 'M 290 575 V 620 L 242 668 H 170', pulse: false },

  // Left pins fanning softly without reaching text column
  { d: 'M 245 220 H 182 L 136 174 H 70', pulse: true, delay: '0.7s' },
  { d: 'M 245 256 H 168 L 116 204 H 55', pulse: false },
  { d: 'M 245 298 H 150 L 106 254 H 45', pulse: false },
  { d: 'M 245 342 H 125 L 92 309 H 35', pulse: false },
  { d: 'M 245 388 H 128 L 88 428 H 35', pulse: true, delay: '1.3s' },
  { d: 'M 245 432 H 152 L 104 480 H 50', pulse: false },
  { d: 'M 245 474 H 170 L 118 526 H 65', pulse: false },
  { d: 'M 245 516 H 186 L 138 564 H 85', pulse: true, delay: '2.0s' },
];

const PCB_GLOW_NODES = [
  { x: 284, y: 72, r: 3.5 },
  { x: 390, y: 55, r: 3 },
  { x: 542, y: 48, r: 3.5 },
  { x: 648, y: 72, r: 3.5 },
  { x: 792, y: 165, r: 4 },
  { x: 842, y: 281, r: 4 },
  { x: 822, y: 428, r: 3.5 },
  { x: 828, y: 487, r: 4 },
  { x: 680, y: 675, r: 3.5 },
  { x: 530, y: 703, r: 3.5 },
  { x: 326, y: 696, r: 3.5 },
  { x: 182, y: 174, r: 3.5 },
  { x: 125, y: 309, r: 3 },
  { x: 128, y: 428, r: 3.5 },
  { x: 170, y: 526, r: 3.5 },
];

const VIA_CLUSTERS = [
  { x: 708, y: 118, cols: 4, rows: 2 },
  { x: 742, y: 615, cols: 4, rows: 3 },
  { x: 178, y: 102, cols: 3, rows: 3 },
  { x: 158, y: 605, cols: 3, rows: 3 },
];

/**
 * Motherboard PCB trace & luminous node ray field centered directly behind
 * its target card/portrait so traces emerge cleanly from the perimeter.
 */
export function StackMatrixBackdrop({ variant = 'card' }) {
  const glowId = `pcb-node-${useId().replace(/:/g, '')}`;
  const sizeClass =
    variant === 'portrait'
      ? 'h-[420px] w-[460px] sm:h-[680px] sm:w-[760px] lg:h-[760px] lg:w-[840px]'
      : 'h-[760px] w-[920px]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 ${sizeClass}`}
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse 48% 46% at 50% 50%, #000 30%, rgba(0,0,0,0.6) 62%, transparent 94%)',
        maskImage:
          'radial-gradient(ellipse 48% 46% at 50% 50%, #000 30%, rgba(0,0,0,0.6) 62%, transparent 94%)',
      }}
    >
      {/* Core blue backlight directly behind element */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.28) 0%, rgba(61, 90, 254, 0.1) 36%, transparent 66%)',
        }}
      />

      <svg
        viewBox="0 0 920 760"
        fill="none"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="1" />
            <stop offset="42%" stopColor="#38BDF8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#3D5AFE" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Base PCB circuit bus traces */}
        <g
          stroke="#2563EB"
          strokeOpacity="0.48"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {PCB_TRACES.map((trace, i) => (
            <path key={`base-${i}`} d={trace.d} />
          ))}
        </g>

        {/* Animated bright cyan-blue data pulses traveling outward */}
        <g
          stroke="#60A5FA"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {PCB_TRACES.filter((t) => t.pulse).map((trace, i) => (
            <path
              key={`pulse-${i}`}
              d={trace.d}
              className="pcb-pulse-line"
              style={{ animationDelay: trace.delay }}
            />
          ))}
        </g>

        {/* Micro solder via-pin matrix clusters */}
        {VIA_CLUSTERS.map((cluster, idx) => (
          <g key={`cluster-${idx}`} fill="#38BDF8" fillOpacity="0.34">
            {Array.from({ length: cluster.rows }).map((_, r) =>
              Array.from({ length: cluster.cols }).map((__, c) => (
                <circle
                  key={`${r}-${c}`}
                  cx={cluster.x + c * 10}
                  cy={cluster.y + r * 10}
                  r="1.9"
                />
              )),
            )}
          </g>
        ))}

        {/* Luminous PCB junction pads */}
        {PCB_GLOW_NODES.map((node, idx) => (
          <g key={`node-${idx}`}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r * 4.5}
              fill={`url(#${glowId})`}
            />
            <circle cx={node.x} cy={node.y} r={node.r * 0.8} fill="#7DD3FC" />
          </g>
        ))}
      </svg>
    </div>
  );
}
