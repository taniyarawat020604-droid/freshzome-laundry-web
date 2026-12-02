import { MapPin, Phone, Clock } from "lucide-react";
import { business } from "@/lib/site-config";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { ContactForm } from "./ContactForm";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";
import { InstagramIcon } from "./ui/InstagramIcon";

export function ContactLocations() {
  const whatsappHref = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    business.whatsappMessage
  )}`;

  return (
    <section id="contact" className="bg-ivory-deep py-24 md:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <Reveal>
            <h2 className="balance font-display text-4xl leading-[1.08] text-ink sm:text-5xl">
              Visit us, or let us come to you
            </h2>
            <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-ink/70">
              Reach Freshzone directly by phone or WhatsApp, or request a
              pickup through the form.
            </p>
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-ivory shadow-soft transition-transform duration-200 hover:-translate-y-0.5 hover:bg-sage-deep"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            {business.phones.map((p) => (
              <a
                key={p.number}
                href={p.href}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-ink/5"
              >
                <Phone size={16} />
                {p.number}
              </a>
            ))}
          </div>

          <RevealGroup stagger={0.1} className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {business.locations.map((loc) => (
              <RevealItem key={loc.name}>
                <div className="h-full rounded-[1.5rem] border border-ink/10 bg-ivory p-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 shrink-0 text-sage-deep" size={20} />
                    <div>
                      <h3 className="font-semibold text-ink">{loc.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink/60">
                        {loc.address}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-sm text-ink/70">
                    <Phone size={15} />
                    <a href={loc.phone.href} className="hover:text-ink">
                      {loc.phone.number}
                    </a>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      loc.mapsQuery
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm font-semibold text-sage-deep underline underline-offset-4"
                  >
                    View on Google Maps
                  </a>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-ink/60">
            <span className="inline-flex items-center gap-2">
              <Clock size={16} />
              {business.hours}
            </span>
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-ink"
            >
              <InstagramIcon className="h-4 w-4" />
              {business.instagramHandle}
            </a>
          </div>
        </div>

        <Reveal delay={0.08} className="rounded-[1.75rem] bg-ivory p-8 shadow-card md:p-10">
          <h3 className="font-display text-2xl text-ink">Request a pickup</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/60">
            Tell us what you need and we will confirm the details by phone.
          </p>
          <div className="mt-7">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
