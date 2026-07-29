import { useMemo, useState } from 'react'
import { CATEGORIES } from './categories'

const SIZE = 220
const RADIUS = 100
const CENTER = SIZE / 2
const GAP_DEG = 1.2 // schmaler Surface-Gap zwischen den Segmenten

function polarToCartesian(angleDeg) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: CENTER + RADIUS * Math.cos(angleRad),
    y: CENTER + RADIUS * Math.sin(angleRad),
  }
}

function arcPath(startAngle, endAngle) {
  const start = polarToCartesian(endAngle)
  const end = polarToCartesian(startAngle)
  const largeArc = endAngle - startAngle > 180 ? 1 : 0
  return `M ${CENTER} ${CENTER} L ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 ${largeArc} 0 ${end.x} ${end.y} Z`
}

export default function ExpensePieChart({ expenses }) {
  const [hovered, setHovered] = useState(null)

  const totals = useMemo(() => {
    const byCategory = CATEGORIES.map((cat) => ({
      ...cat,
      total: 0,
    }))
    for (const expense of expenses) {
      const entry = byCategory.find((c) => c.id === expense.categoryId)
      if (entry) entry.total += expense.amount
    }
    return byCategory.filter((c) => c.total > 0)
  }, [expenses])

  const grandTotal = totals.reduce((sum, c) => sum + c.total, 0)

  if (grandTotal === 0) {
    return (
      <div className="chart-empty">
        Noch keine Ausgaben erfasst. Trage oben deine erste Ausgabe ein.
      </div>
    )
  }

  let cursor = 0
  const slices = totals.map((cat) => {
    const fraction = cat.total / grandTotal
    const startAngle = cursor * 360
    const endAngle = startAngle + fraction * 360
    cursor += fraction
    const gap = Math.min(GAP_DEG, (endAngle - startAngle) / 4)
    return {
      ...cat,
      fraction,
      path: arcPath(startAngle + gap, endAngle - gap),
    }
  })

  return (
    <div className="chart-wrap">
      <svg
        className="pie-chart"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-label={`Ausgaben nach Kategorie, Gesamt ${grandTotal.toFixed(2)} Euro`}
      >
        {slices.map((slice) => (
          <path
            key={slice.id}
            d={slice.path}
            fill={slice.color}
            stroke="var(--surface-1)"
            strokeWidth={hovered === slice.id ? 3 : 1}
            opacity={hovered && hovered !== slice.id ? 0.55 : 1}
            onMouseEnter={() => setHovered(slice.id)}
            onMouseLeave={() => setHovered(null)}
            onTouchStart={() => setHovered(slice.id)}
          />
        ))}
      </svg>

      {hovered && (
        <div className="chart-tooltip">
          {(() => {
            const s = slices.find((x) => x.id === hovered)
            return (
              <>
                <strong>{s.label}</strong>: {s.total.toFixed(2)} € ({Math.round(s.fraction * 100)}%)
              </>
            )
          })()}
        </div>
      )}

      <ul className="chart-legend">
        {slices.map((slice) => (
          <li
            key={slice.id}
            onMouseEnter={() => setHovered(slice.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="swatch" style={{ background: slice.color }} />
            <span className="legend-label">{slice.label}</span>
            <span className="legend-value">
              {slice.total.toFixed(2)} € · {Math.round(slice.fraction * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
