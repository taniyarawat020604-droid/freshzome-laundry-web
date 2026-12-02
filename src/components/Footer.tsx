import { Logo } from "./ui/Logo";
import { InstagramIcon } from "./ui/InstagramIcon";
import { business, navLinks, services } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="bg-navy-deep py-16 text-ivory/70">
      <div className="container-page grid grid-cols-1 gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo mark="ivory" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Laundry, dry cleaning and fabric care serving Rohini and Begumpur,
            Delhi.
          </p>
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ivory/80 hover:text-ivory"
          >
            <InstagramIcon className="h-4 w-4" />
            {business.instagramHandle}
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ivory">Navigate</h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-ivory">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ivory">Services</h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {services.slice(0, 5).map((s) => (
              <li key={s.id}>{s.name}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ivory">Contact</h4>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {business.phones.map((p) => (
              <li key={p.number}>
                <a href={p.href} className="hover:text-ivory">
                  {p.number}
                </a>
              </li>
            ))}
            <li>{business.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container-page mt-12 border-t border-ivory/10 pt-6 text-xs text-ivory/45">
        © {new Date().getFullYear()} {business.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
