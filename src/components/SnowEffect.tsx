export function SnowEffect() {
  return (
    <div className="snow-effect" aria-hidden="true">
      {Array.from({ length: 34 }, (_, index) => (
        <span
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            animationDuration: `${9 + (index % 7)}s`,
            animationDelay: `${-(index % 12)}s`,
            fontSize: `${7 + (index % 5)}px`,
            opacity: 0.35 + (index % 5) * 0.12,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  )
}
