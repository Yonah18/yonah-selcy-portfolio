import { memo } from 'react'

/*
 * Premium animated gradient blob background.
 * Pure CSS keyframe animations — zero React re-renders after mount.
 * GPU-accelerated via will-change + translate3d.
 * Responsive: fewer blobs + lighter blur on mobile.
 */

// ── Blob definitions ────────────────────────────────────────────────
interface BlobDef {
  /** CSS class that controls the blob's unique keyframe */
  id: string
  /** Tailwind color / raw hex */
  color: string
  /** Position from top (%) */
  top: string
  /** Position from left (%) */
  left: string
  /** Size — desktop (rem) */
  size: string
  /** Animation duration (s) */
  duration: number
  /** Animation delay (s) */
  delay: number
  /** Opacity (0–1) */
  opacity: number
  /** Hide on mobile (<768 px) */
  hideOnMobile?: boolean
}

const BLOBS: BlobDef[] = [
  {
    id: 'blob-a',
    color: '#F97345',          // Orange
    top: '-6%',
    left: '-4%',
    size: '38rem',
    duration: 28,
    delay: 0,
    opacity: 0.14,
  },
  {
    id: 'blob-b',
    color: '#6D4AFF',          // Purple
    top: '2%',
    left: '68%',
    size: '34rem',
    duration: 34,
    delay: -8,
    opacity: 0.12,
  },
  {
    id: 'blob-c',
    color: '#3B82F6',          // Blue Accent
    top: '55%',
    left: '-8%',
    size: '30rem',
    duration: 26,
    delay: -4,
    opacity: 0.10,
  },
  {
    id: 'blob-d',
    color: '#E65B2A',          // Dark Orange
    top: '62%',
    left: '72%',
    size: '32rem',
    duration: 38,
    delay: -12,
    opacity: 0.13,
  },
  {
    id: 'blob-e',
    color: '#4A2A8A',          // Deep Purple
    top: '35%',
    left: '38%',
    size: '22rem',
    duration: 32,
    delay: -6,
    opacity: 0.09,
  },
  {
    id: 'blob-f',
    color: '#F97345',          // Orange (small accent)
    top: '80%',
    left: '25%',
    size: '18rem',
    duration: 24,
    delay: -16,
    opacity: 0.08,
    hideOnMobile: true,
  },
]

// ── Component ───────────────────────────────────────────────────────
function BackgroundBlobs() {
  return (
    <>
      {/* Keyframe definitions — injected once */}
      <style>{`
        @keyframes bg-blob-a {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
          25%      { transform: translate3d(60px, -40px, 0) scale(1.08) rotate(4deg); }
          50%      { transform: translate3d(-30px, 50px, 0) scale(0.95) rotate(-3deg); }
          75%      { transform: translate3d(40px, 20px, 0) scale(1.04) rotate(2deg); }
        }
        @keyframes bg-blob-b {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
          20%      { transform: translate3d(-50px, 30px, 0) scale(1.06) rotate(-5deg); }
          45%      { transform: translate3d(40px, -60px, 0) scale(0.93) rotate(3deg); }
          70%      { transform: translate3d(-20px, -20px, 0) scale(1.02) rotate(-2deg); }
        }
        @keyframes bg-blob-c {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
          30%      { transform: translate3d(70px, 30px, 0) scale(1.07) rotate(6deg); }
          60%      { transform: translate3d(-40px, -50px, 0) scale(0.96) rotate(-4deg); }
          85%      { transform: translate3d(20px, 40px, 0) scale(1.03) rotate(2deg); }
        }
        @keyframes bg-blob-d {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
          35%      { transform: translate3d(-60px, -30px, 0) scale(1.05) rotate(-3deg); }
          65%      { transform: translate3d(50px, 40px, 0) scale(0.94) rotate(5deg); }
          90%      { transform: translate3d(-20px, -10px, 0) scale(1.01) rotate(-1deg); }
        }
        @keyframes bg-blob-e {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
          40%      { transform: translate3d(30px, -50px, 0) scale(1.09) rotate(4deg); }
          70%      { transform: translate3d(-50px, 30px, 0) scale(0.92) rotate(-6deg); }
        }
        @keyframes bg-blob-f {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
          50%      { transform: translate3d(-40px, -40px, 0) scale(1.06) rotate(5deg); }
          80%      { transform: translate3d(30px, 20px, 0) scale(0.97) rotate(-3deg); }
        }
      `}</style>

      {/* Fixed full-screen container behind everything */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      >
        {BLOBS.map((blob) => (
          <div
            key={blob.id}
            className={blob.hideOnMobile ? 'hidden md:block' : undefined}
            style={{
              position: 'absolute',
              top: blob.top,
              left: blob.left,
              width: blob.size,
              height: blob.size,
              background: blob.color,
              opacity: blob.opacity,
              borderRadius: '9999px',
              filter: 'blur(120px)',
              mixBlendMode: 'screen',
              willChange: 'transform',
              animation: `${blob.id} ${blob.duration}s ease-in-out ${blob.delay}s infinite`,
            }}
          />
        ))}
      </div>
    </>
  )
}

// memo prevents any re-render — this component is 100 % static after mount
export default memo(BackgroundBlobs)
