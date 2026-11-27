// InuaHub logo — transparent PNG (no white box). Used in nav, sidebar, footer, auth, etc.
const HEIGHTS = {
  plain: { sm: 'h-12', md: 'h-16', lg: 'h-[5.25rem]', xl: 'h-28' },
  tagline: { sm: 'h-14', md: 'h-[4.5rem]', lg: 'h-24', xl: 'h-32' },
  mark: { sm: 'h-11', md: 'h-14', lg: 'h-16', xl: 'h-[4.5rem]' },
};

export default function Logo({ light = false, tagline = false, markOnly = false, size = 'md', className = '' }) {
  const kind = markOnly ? 'mark' : tagline ? 'tagline' : 'plain';
  const h = HEIGHTS[kind][size] || HEIGHTS[kind].md;
  const src = markOnly ? '/brand/inuahub-mark.png' : '/brand/inuahub-logo.png';
  return (
    <span className={`inline-flex items-center ${className}`} translate="no">
      <img
        src={src}
        alt="InuaHub"
        className={`${h} w-auto max-w-none object-contain object-left select-none transition-[height] duration-300 bg-transparent drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] ${light ? 'brightness-125 contrast-125' : 'brightness-110 contrast-110'}`}
        draggable="false"
      />
    </span>
  );
}

export function LogoMark({ size = 40, light = false, className = '' }) {
  return (
    <img
      src="/brand/inuahub-mark.png"
      alt=""
      aria-hidden="true"
      style={{ height: size, width: 'auto' }}
      className={`object-contain bg-transparent ${light ? 'brightness-110' : ''} ${className}`}
    />
  );
}
