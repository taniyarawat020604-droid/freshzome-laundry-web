type LogoProps = {
  className?: string;
  mark?: "navy" | "ivory";
};

// Original wordmark + fold-inspired mark for Freshzone, built from the brand's
// verified sage/sky palette. Swap for the business's official vector logo
// once supplied.
export function Logo({ className, mark = "navy" }: LogoProps) {
  const tone = mark === "navy" ? "#1c2f42" : "#faf7f0";
  return (
    <div className={`flex items-center gap-2.5 ${className ?? ""}`}>
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <path
          d="M4 20.5C4 13.6 9.6 8 16.5 8c1.4 0 2.5 1.1 2.5 2.5S17.9 13 16.5 13C12.4 13 9 16.4 9 20.5S12.4 28 16.5 28c3.6 0 6.6-2.5 7.3-5.9"
          stroke="#8aacc9"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M30 13.5C30 20.4 24.4 26 17.5 26 16.1 26 15 24.9 15 23.5s1.1-2.5 2.5-2.5c4.1 0 7.5-3.4 7.5-7.5S21.6 6 17.5 6c-3.6 0-6.6 2.5-7.3 5.9"
          stroke="#56724f"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[1.55rem] italic tracking-tight"
          style={{ color: tone }}
        >
          Freshzone
        </span>
        <span
          className="text-[0.62rem] font-medium tracking-[0.14em]"
          style={{ color: tone, opacity: 0.6 }}
        >
          Laundry &amp; Dry Cleaning
        </span>
      </span>
    </div>
  );
}
