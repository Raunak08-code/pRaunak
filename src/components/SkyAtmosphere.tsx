const STARS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 97}%`,
  top: `${(i * 23 + 7) % 88}%`,
  size: i % 5 === 0 ? 3.2 : 2,
  dur: `${2.8 + (i % 5) * 0.8}s`,
  delay: `${(i % 7) * 0.45}s`,
}));

const FIREFLIES = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 12) % 90}%`,
  top: `${(i * 29 + 14) % 82}%`,
  gdur: `${3.2 + (i % 4) * 0.7}s`,
  wdur: `${9 + (i % 4) * 2.5}s`,
  delay: `${i * 0.6}s`,
}));

export default function SkyAtmosphere() {
  return (
    <>
      <div className="sky-stars" aria-hidden="true">
        {STARS.map((star) => (
          <span
            key={star.id}
            className="sky-star"
            style={
              {
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                "--dur": star.dur,
                "--delay": star.delay,
              } as React.CSSProperties
            }
          />
        ))}
        <span
          className="sky-meteor"
          style={
            {
              left: "78%",
              top: "14%",
              "--dur": "11s",
              "--delay": "1.2s",
            } as React.CSSProperties
          }
        />
        <span
          className="sky-meteor"
          style={
            {
              left: "42%",
              top: "8%",
              "--dur": "14s",
              "--delay": "6.5s",
            } as React.CSSProperties
          }
        />
      </div>
      <div className="sky-fireflies" aria-hidden="true">
        {FIREFLIES.map((ff) => (
          <span
            key={ff.id}
            className="firefly"
            style={
              {
                left: ff.left,
                top: ff.top,
                "--gdur": ff.gdur,
                "--wdur": ff.wdur,
                "--delay": ff.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </>
  );
}
