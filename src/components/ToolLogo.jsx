import { TOOL_ICONS } from '../data/toolIcons.js'

/**
 * Brand logo as inline SVG on a white tile — zero network requests, so it paints
 * with the page instead of popping in. `name` is a key of TOOL_ICONS.
 * Pass `decorative` when a text label already sits next to it (e.g. the marquee).
 */
export default function ToolLogo({ name, label, decorative = false, className = '' }) {
  const icon = TOOL_ICONS[name]
  if (!icon) return null
  const text = label || icon.title
  return (
    <span
      className={`grid shrink-0 place-items-center bg-white ring-1 ring-white/10 ${className}`}
      {...(decorative ? { 'aria-hidden': 'true' } : { role: 'img', 'aria-label': text, title: text })}
    >
      <svg viewBox="0 0 24 24" fill={icon.color} aria-hidden="true" focusable="false" className="size-[58%]">
        <path d={icon.path} />
      </svg>
    </span>
  )
}
