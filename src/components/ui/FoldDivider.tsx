type Tone = "ivory" | "ivory-deep" | "sand" | "navy" | "navy-deep";

type FoldDividerProps = {
  from: Tone;
  to: Tone;
  flip?: boolean;
  className?: string;
};

const bgClass: Record<Tone, string> = {
  ivory: "bg-ivory",
  "ivory-deep": "bg-ivory-deep",
  sand: "bg-sand",
  navy: "bg-navy",
  "navy-deep": "bg-navy-deep",
};

const fill: Record<Tone, string> = {
  ivory: "#faf7f0",
  "ivory-deep": "#f3ede0",
  sand: "#efe6d6",
  navy: "#1c2f42",
  "navy-deep": "#101a26",
};

// A recurring signature motif across the page: a soft, folded-fabric crease
// used in place of a hard straight line between sections. `from` paints the
// strip in the section above's color; the curve reveals the section below.
export function FoldDivider({ from, to, flip = false, className }: FoldDividerProps) {
  return (
    <div className={`relative w-full overflow-hidden leading-none ${bgClass[from]} ${className ?? ""}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className={`block h-[34px] w-full md:h-[48px] ${flip ? "-scale-x-100" : ""}`}
      >
        <path
          d="M0 0C150 46 300 46 450 20C600 -6 750 -6 900 20C1000 37 1100 46 1200 30V60H0V0Z"
          fill={fill[to]}
        />
      </svg>
    </div>
  );
}
