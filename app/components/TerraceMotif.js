// Motif garis kontur terasering sawah — elemen visual khas desa ini,
// dipakai sebagai signature di hero section.
export default function TerraceMotif() {
  return (
    <svg
      className="hero-terrace"
      viewBox="0 0 1200 500"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path
          key={i}
          d={`M -50 ${420 - i * 55} C 250 ${380 - i * 55}, 350 ${470 - i * 55}, 650 ${400 - i * 55} S 1050 ${330 - i * 55}, 1250 ${400 - i * 55}`}
          fill="none"
          stroke={i % 2 === 0 ? '#35502f' : '#b07f26'}
          strokeOpacity={0.16 + i * 0.02}
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}
