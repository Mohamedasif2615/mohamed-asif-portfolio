import { useRef } from 'react';

/** Card with a soft electric-blue glow that follows the pointer. */
export default function SpotlightCard({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      className={`group/spot relative overflow-hidden rounded-2xl border border-line bg-ink-850/70 transition-colors duration-300 hover:border-electric/40 ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), rgb(59 139 255 / 0.12), transparent 45%)' }}
      />
      <div className="relative h-full">{children}</div>
    </Tag>
  );
}
