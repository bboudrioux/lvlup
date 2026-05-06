'use client';

import { motion } from 'framer-motion';

const bubbles = [
  { size: 180, left: '4%',  top: '12%', color: 'rgba(249,176,35,0.20)',  dur: 10, delay: 0,  dx: 55,  dy: 65,  blur: 28 },
  { size: 120, left: '72%', top: '6%',  color: 'rgba(13,148,136,0.25)',  dur: 13, delay: 2,  dx: -50, dy: 70,  blur: 20 },
  { size: 220, left: '55%', top: '52%', color: 'rgba(249,176,35,0.14)',  dur: 16, delay: 1,  dx: 45,  dy: -60, blur: 35 },
  { size: 100, left: '18%', top: '62%', color: 'rgba(139,92,246,0.28)',  dur: 9,  delay: 4,  dx: -60, dy: 50,  blur: 18 },
  { size: 150, left: '38%', top: '22%', color: 'rgba(249,115,22,0.22)',  dur: 12, delay: 2,  dx: 55,  dy: -65, blur: 25 },
  { size: 90,  left: '83%', top: '68%', color: 'rgba(13,148,136,0.30)',  dur: 8,  delay: 3,  dx: -45, dy: 55,  blur: 16 },
  { size: 200, left: '8%',  top: '45%', color: 'rgba(249,176,35,0.12)',  dur: 15, delay: 6,  dx: 65,  dy: -45, blur: 38 },
  { size: 110, left: '50%', top: '75%', color: 'rgba(139,92,246,0.22)',  dur: 10, delay: 5,  dx: -40, dy: 60,  blur: 20 },
  { size: 135, left: '28%', top: '3%',  color: 'rgba(249,176,35,0.18)',  dur: 14, delay: 7,  dx: 50,  dy: 70,  blur: 26 },
  { size: 95,  left: '62%', top: '35%', color: 'rgba(249,115,22,0.20)',  dur: 9,  delay: 8,  dx: -55, dy: -50, blur: 18 },
  { size: 160, left: '88%', top: '20%', color: 'rgba(139,92,246,0.18)',  dur: 17, delay: 3,  dx: -60, dy: 55,  blur: 30 },
  { size: 80,  left: '45%', top: '88%', color: 'rgba(13,148,136,0.28)',  dur: 7,  delay: 10, dx: 45,  dy: -60, blur: 15 },
];

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {bubbles.map((b, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: b.size,
            height: b.size,
            left: b.left,
            top: b.top,
            borderRadius: '50%',
            background: b.color,
            filter: `blur(${b.blur}px)`,
          }}
          animate={{
            x: [0, b.dx, -b.dx * 0.6, b.dx * 0.3, 0],
            y: [0, -b.dy, b.dy * 0.4, -b.dy * 0.2, 0],
            scale: [1, 1.15, 0.9, 1.05, 1],
          }}
          transition={{
            duration: b.dur,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
