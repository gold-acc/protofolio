'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
export function Img({ src, label, className = '', style }) {
  return (
    <div className={`slot ${className}`} style={style} role="img" aria-label={label}>
      {src ? <img src={src} alt={label} /> : <span>{label}</span>}
    </div>
  );
}
export function Reveal({ children, delay = 0, y = 28, className, style }) {
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
export function ArchReveal({ children, className = '' }) {
  return (
    <motion.div className={className} initial={{ clipPath: 'inset(100% 0 0 0)' }} whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}>
      {children}
    </motion.div>
  );
}
export function Button({ href, children, ...p }) {
  const inner = <motion.span className="btn" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>{children}</motion.span>;
  return href ? <Link href={href} {...p}>{inner}</Link> : <button type="submit" className="btn-reset" {...p}>{inner}</button>;
}
export function Sticker({ children, rotate = -6, style }) {
  return (
    <motion.span className="sticker" style={style} initial={{ scale: 0, rotate: rotate - 20 }} whileInView={{ scale: 1, rotate }}
      viewport={{ once: true }} transition={{ type: 'spring', stiffness: 220, damping: 12, delay: 0.5 }}>{children}</motion.span>
  );
}
export function Polaroid({ src, label, style }) {
  return (
    <motion.div className="polaroid" style={style} whileHover={{ rotate: 0, scale: 1.02 }} initial={{ rotate: -4 }}>
      <span className="tape" /><Img src={src} label={label} />
    </motion.div>
  );
}
