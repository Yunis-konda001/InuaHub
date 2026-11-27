// InuaHub logo — transparent PNG (no white box). Used in nav, sidebar, footer, auth, etc.
const HEIGHTS = {
  plain: { sm: 'h-11', md: 'h-14', lg: 'h-[4.5rem]', xl: 'h-24' },
  tagline: { sm: 'h-12', md: 'h-16', lg: 'h-20', xl: 'h-28' },
  mark: { sm: 'h-10', md: 'h-12', lg: 'h-14', xl: 'h-16' },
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
        className={`${h} w-auto max-w-none object-contain object-left select-none transition-[height] duration-300 bg-transparent ${light ? 'brightness-110' : ''}`}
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
