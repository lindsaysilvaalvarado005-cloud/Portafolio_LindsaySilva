import './Icons.css'

const PALETTE = {
  a: 'currentColor',
  b: '#FFFFFF',
  c: '#F2A65A',
  d: '#993955',
  p: '#A3C3D9',
  l: '#CCD6EB',
}

const ICONS = {
  terminal: [
    '........',
    '.aa.....',
    '..aa....',
    '...aa...',
    '..aa....',
    '.aa.....',
    '........',
    '....aaaa',
  ],
  globe: [
    '..aaaa..',
    '.a....a.',
    'a..aa..a',
    'a.aaaa.a',
    'a.aaaa.a',
    'a..aa..a',
    '.a....a.',
    '..aaaa..',
  ],
  menu: [
    '........',
    '.aaaaaa.',
    '........',
    '.aaaaaa.',
    '........',
    '.aaaaaa.',
    '........',
    '........',
  ],
  close: [
    '........',
    '.a....a.',
    '..a..a..',
    '...aa...',
    '...aa...',
    '..a..a..',
    '.a....a.',
    '........',
  ],
  play: [
    '........',
    '..a.....',
    '..aaa...',
    '..aaaaa.',
    '..aaaaaa',
    '..aaaaa.',
    '..aaa...',
    '..a.....',
  ],
  penguin: [
    '...aaa....',
    '..aaaaa...',
    '..abbba...',
    '..abcba...',
    '..abbba...',
    '..aaaaa...',
    '.aaabbaaa.',
    '.aabbbbaa.',
    '.aabbbbaa.',
    '..cc..cc..',
  ],
  folder: [
    '........',
    '.aaa....',
    '.aaaaaa.',
    '.aaaaaa.',
    '.aaaaaa.',
    '.aaaaaa.',
    '.aaaaaa.',
    '........',
  ],
  mail: [
    '........',
    '.aaaaaa.',
    '.a....a.',
    '.aa..aa.',
    '.a.aa.a.',
    '.a....a.',
    '.aaaaaa.',
    '........',
  ],
  chat: [
    '........',
    '.aaaaa..',
    '.a...a..',
    '.a...a..',
    '.a...a..',
    '.aaaaa..',
    '..aa....',
    '.aa.....',
  ],
  disk: [
    '.aaaaaa.',
    '.abbbba.',
    '.abbbba.',
    '.abbbba.',
    '.aaaaaa.',
    '.a.aa.a.',
    '.a.aa.a.',
    '.aaaaaa.',
  ],
  git: [
    '...aa...',
    '...aa...',
    '...aa...',
    '.a.aa...',
    '.aa.a...',
    '...aaa..',
    '....aa..',
    '........',
  ],
  cup: [
    '........',
    '..aaaa..',
    '..aaaa.a',
    '..aaaa.a',
    '..aaaa.a',
    '..aaaaaa',
    '..aaaa..',
    '.aaaaaa.',
  ],
  braces: [
    '.a....a.',
    '.a....a.',
    '.a......',
    '.a......',
    '.a......',
    '.a......',
    '.a....a.',
    '.a....a.',
  ],
  snake: [
    '..aaaa..',
    '.a....a.',
    '.a......',
    '..aaaa..',
    '.....a..',
    '.....a..',
    '.a....a.',
    '..aaaa..',
  ],
}

export function WindowDots() {
  return (
    <span className="window__dots" aria-hidden="true">
      <span className="window__dot" />
      <span className="window__dot" />
      <span className="window__dot" />
    </span>
  )
}

export function PixelIcon({ name, size = 16, className = '' }) {
  const rows = ICONS[name]
  if (!rows) return null
  const cols = rows[0].length
  return (
    <svg
      className={`pixel-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox={`0 0 ${cols} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {rows.map((row, y) =>
        [...row].map((char, x) => {
          const fill = PALETTE[char]
          if (!fill) return null
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />
        }),
      )}
    </svg>
  )
}
