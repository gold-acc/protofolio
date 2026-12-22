'use client';
import { motion } from 'framer-motion';
const q = 'M50 50C50 36 46 28 50 4C54 28 50 36 50 50M50 30C40 30 30 24 31 16C32 9 42 10 41 16C40 20 35 19 36 16M50 22C45 18 43 13 46 10M46 46C36 40 20 44 12 36C6 30 10 22 17 23C23 24 23 32 18 32C15 32 14 29 16 28M46 46C40 34 28 34 26 27M30 42C27 49 18 50 14 46';
export function Filigree({ size = 160, style, spin = 160 }) {
  return (
    <motion.svg className="orn" aria-hidden width={size} height={size} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth=".8" style={style}
      animate={{ rotate: 360 }} transition={{ duration: spin, ease: 'linear', repeat: Infinity }}>
      {[0, 90, 180, 270].map((a) => <path key={a} d={q} transform={`rotate(${a} 50 50)`} />)}
      <circle cx="50" cy="50" r="5" /><circle cx="50" cy="50" r="10" strokeDasharray="1 3" />
    </motion.svg>
  );
}
export function Bow({ style }) {
  return (
    <motion.svg aria-hidden width="52" height="40" viewBox="0 0 52 40" fill="none" stroke="#B9776A" strokeWidth="2" style={{ display: 'block', ...style }}
      initial={{ rotate: -8 }} animate={{ rotate: [-8, 6, -8] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M26 14C14 0 2 4 5 13S19 19 26 14C38 0 50 4 47 13S33 19 26 14M24 16L14 36M28 16l10 20" />
    </motion.svg>
  );
}
export function Divider() {
  return (
    <svg className="divider" aria-hidden width="180" height="24" viewBox="0 0 200 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M4 12H70C82 12 88 4 82 3C76 2 76 12 90 12M196 12H130C118 12 112 4 118 3C124 2 124 12 110 12M100 5l7 7-7 7-7-7z" />
    </svg>
  );
}
