// Local coordinates describe a 120-unit square projected onto each slab.
function Surface({ index }: { index: number }) {
  if (index === 0) return (
    <g transform="matrix(1 -.4 1 .4 -120 0)">
      <rect x="10" y="10" width="100" height="100" rx="5" fill="var(--surface)" />
      <path d="M10 28H110M35 28V110M18 39H27M18 47H27M18 55H24" />
      {[18, 24, 30].map(x => <circle key={x} cx={x} cy="19" r="1.6" fill="currentColor" />)}
      <path d="M46 40H78M46 46H94" strokeWidth="2" />
      <rect x="46" y="55" width="53" height="23" rx="2" fill="var(--shade)" />
      <path d="M46 86H69V99H46ZM76 86H99V99H76Z" />
    </g>
  )
  if (index === 1) return (
    <>
      <g transform="matrix(1 -.4 1 .4 -120 0)">
        {[0,90,180,270].map(angle => (
          <g key={angle} transform={`rotate(${angle} 60 60)`}>
            <path d="M35 45H22L13 36V22M35 55H8M35 65H20L13 72M35 75H25L19 81V93" />
            <circle cx="13" cy="22" r="2.5" /><circle cx="8" cy="55" r="2" /><circle cx="13" cy="72" r="2" />
          </g>
        ))}
      </g>
      <path d="M-58 -9L0 -32L58 -9V2L0 25L-58 2Z" fill="var(--edge)" />
      <path d="M-58 -9L0 -32L58 -9L0 14Z" fill="currentColor" />
      <path d="M-12 -16L-30 -9L-12 -2M12 -16L30 -9L12 -2M6 -19L-6 1" stroke="var(--surface)" strokeWidth="3" />
    </>
  )
  if (index === 2) return (
    <>
      {[-54,0,54].map(x => (
        <g key={x} transform={`translate(${x} ${x === 0 ? 13 : 0})`}>
          {[0,-8,-16].map(y => <path key={y} transform={`translate(0 ${y})`} d="M-21 -8V0A21 8 0 0 0 21 0V-8" fill="var(--edge)" />)}
          <ellipse cy="-24" rx="21" ry="8" fill="var(--surface)" />
        </g>
      ))}
    </>
  )
  return (
    <g transform="matrix(1 -.4 1 .4 -120 0)">
      {[14, 46, 78].map(y => <g key={y} transform={`translate(14 ${y})`}>
        <rect width="92" height="24" rx="2" fill="var(--edge)" />
        <path d="M9 8V16M14 8V16M19 8V16M24 8V16M29 8V16M34 8V16M39 8V16M44 8V16" />
        <circle cx="81" cy="12" r="3" fill="currentColor" />
      </g>)}
    </g>
  )
}

export function StackDrawing({ selected, previous, onSelect }: {
  selected: number
  previous?: number
  onSelect: (index: number) => void
}) {
  return (
    <svg aria-hidden="true" className="stack-drawing" viewBox="0 0 500 344" fill="none"
      stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.4">
      <defs>
        <pattern id="hatch" patternUnits="userSpaceOnUse" width="4" height="5">
          <path d="M0 0V5" strokeWidth="1" />
        </pattern>
      </defs>
      <path d="M164 6V334M44 25V310M284 25V310" stroke="var(--interactive)" strokeDasharray="2 6" strokeWidth="1"/>
      {[0, 1, 2].map(i => {
        const traversed = previous !== undefined && Math.min(previous, selected) === i && previous !== selected
        const active = previous === undefined && (selected === i + 1 || (i < 2 && selected === i))
        const connection = `M44 ${62+i*72}H30Q18 ${62+i*72} 18 ${74+i*72}v48q0 12 12 12H44`
        return (
          <g key={i} className="connection">
            <path d={connection} pathLength="1" className={traversed ? (previous > selected ? 'return-path' : 'send-path') : undefined}
            stroke={active || traversed ? 'var(--accent)' : 'var(--interactive)'}
            strokeWidth={traversed ? 3 : 2} strokeDasharray={i === 2 ? '.034 .043' : undefined} />
            {i < 2 && <path className="packet" d={connection} pathLength="1" strokeDasharray=".08 1"
              strokeWidth="4" stroke="var(--accent-ink)" opacity="0" />}
          </g>
        )
      })}
      {[3, 2, 1, 0].map(i => (
        <g key={i} transform={`translate(164 ${62+i*72})`} className="slab"
          data-active={selected === i} onClick={() => onSelect(i)}>
          <path d="M120 0H170" strokeDasharray={selected === i ? undefined : '3 4'} />
          <circle cx="170" r="3" fill="currentColor" />
          <g transform="scale(1 .84)"><g className="plate">
            <path fill="var(--edge)" d="M-120 0L0 48L120 0V12L0 60L-120 12Z" />
            <path d="M-120 0L0 48V60L-120 12Z" fill="url(#hatch)" />
            <path d="M15 48L37 39M44 36L48 34M55 32L59 30" strokeWidth="2.5" />
            <path fill="var(--face)" d="M-120 0L0 -48L120 0L0 48Z" />
            <Surface index={i} />
          </g></g>
        </g>
      ))}
    </svg>
  )
}
