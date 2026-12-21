// Seven segments, reading clockwise from the top, then the center bar.
const segments = [
  "M1.6 0H12.4L10 2.5H4Z",
  "M13 .6V9.75L11.65 11L10.35 9.75V3.25Z",
  "M13 12.25V21.4L10.35 18.75V12.25L11.65 11Z",
  "M1.6 22L4 19.5H10L12.4 22Z",
  "M1 12.25L2.35 11L3.65 12.25V18.75L1 21.4Z",
  "M1 .6L3.65 3.25V9.75L2.35 11L1 9.75Z",
  "M3 11L4.3 9.75H9.7L11 11L9.7 12.25H4.3Z",
];

const digits = ["012345", "12", "01643", "01623", "5612", "05623", "056234", "012", "0123456", "012356"]
  .map((mask) => Array.from(mask, (segment) => segments[Number(segment)]).join(""));

export default function RingClock({ hour }: { hour?: string }) {
  const value = hour?.trim();
  if (!value || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return value || "Consultar";

  return (
    <time className="ring-clock" dateTime={value}>
      <span className="sr-only">{value}</span>
      <svg aria-hidden="true" viewBox="0 0 70 22" width="70" height="22" fill="currentColor">
        <path d="M33.5 5h3v3h-3zM33.5 14h3v3h-3z" />
        {[0, 1, 3, 4].map((position, index) => (
          <path key={position} d={digits[Number(value[position])]} transform={`translate(${[0, 16, 40, 56][index]})`} />
        ))}
      </svg>
    </time>
  );
}
