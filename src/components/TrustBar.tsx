import { trustHighlights } from "@/lib/site-config";
import { Reveal } from "./ui/Reveal";

export function TrustBar() {
  return (
    <section className="border-y border-ink/10 bg-ivory-deep py-10">
      <Reveal>
        <div className="container-page grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {trustHighlights.map((item, i) => (
            <div
              key={item}
              className={`text-[1.02rem] leading-snug text-ink/80 sm:border-ink/10 lg:pl-6 ${
                i === 0 ? "lg:pl-0" : "lg:border-l"
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
