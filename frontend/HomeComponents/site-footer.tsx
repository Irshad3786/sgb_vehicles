import Link from "next/link";
import Logo from "./logo";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: "instagram",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    icon: "youtube",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: "facebook",
  },
  {
    name: "X",
    href: "https://x.com/",
    icon: "x",
  },
  {
    name: "WhatsApp",
    href: "https://www.whatsapp.com/",
    icon: "whatsapp",
  },
];

const footerLinkClass =
  "text-sm text-white/65 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B388EB]";

function SocialIcon({ name }: { name: string }) {
  const commonProps = {
    "aria-hidden": true as const,
    className: "size-[18px]",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
  };

  if (name === "instagram") {
    return (
      <svg {...commonProps}>
        <rect height="18" rx="5" width="18" x="3" y="3" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" fill="currentColor" r="1" stroke="none" />
      </svg>
    );
  }

  if (name === "youtube") {
    return (
      <svg {...commonProps}>
        <path d="M21.2 7.2a2.6 2.6 0 0 0-1.8-1.8C17.8 5 12 5 12 5s-5.8 0-7.4.4a2.6 2.6 0 0 0-1.8 1.8A27 27 0 0 0 2.4 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.4.4 7.4.4s5.8 0 7.4-.4a2.6 2.6 0 0 0 1.8-1.8 27 27 0 0 0 .4-4.8 27 27 0 0 0-.4-4.8Z" />
        <path d="m10 15.5 5-3.5-5-3.5v7Z" />
      </svg>
    );
  }

  if (name === "facebook") {
    return (
      <svg {...commonProps}>
        <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9a1 1 0 0 1 1-1Z" />
      </svg>
    );
  }

  if (name === "whatsapp") {
    return (
      <svg {...commonProps}>
        <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.5-4.7a8.5 8.5 0 1 1 16-4.2Z" />
        <path d="M8.5 8.2c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.7 1.2 1.7 2.1 3 2.7.3.1.5.1.7-.1l.8-.9c.2-.2.4-.3.7-.2l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.4-.8 1.9-.5.5-1.2.7-2 .6-1.1-.2-2.5-.7-4.1-2.1-1.2-1-2.1-2.3-2.5-3.3-.4-1-.4-1.8.2-2.7Z" />
      </svg>
    );
  }

  return (
    <svg {...commonProps} className="size-[17px]" fill="currentColor" stroke="none">
      <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.63L5.37 22H2.24l7.25-8.29L1.8 2h6.4l4.43 6.96L18.9 2Zm-1.1 17.9h1.73L7.27 4.02H5.41L17.8 19.9Z" />
    </svg>
  );
}

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#100d17] text-white">
      <div className="mx-auto max-w-[1500px] px-5 pb-8 pt-12 sm:px-8 sm:pt-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:gap-12">
          <div className="max-w-sm">
            <div className="inline-flex rounded-xl bg-white px-3 py-1.5">
              <Logo size="sm" />
            </div>
            <p className="mt-5 text-sm leading-6 text-white/65">
              Your next ride starts here. Explore quality used motorcycles and
              discover the latest electric bikes with SGB Vehicles.
            </p>
          </div>

          <nav aria-label="Explore vehicles">
            <h2 className="text-sm font-semibold text-white">Explore</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <Link className={footerLinkClass} href="#vehicles-heading">
                  Used motorcycles
                </Link>
              </li>
              <li>
                <Link className={footerLinkClass} href="#new-ev-heading">
                  New electric bikes
                </Link>
              </li>
              <li>
                <Link className={footerLinkClass} href="#account-actions">
                  Sell your vehicle
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Quick links">
            <h2 className="text-sm font-semibold text-white">Quick links</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <Link className={footerLinkClass} href="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className={footerLinkClass} href="#vehicles-heading">
                  Browse all vehicles
                </Link>
              </li>
              <li>
                <Link className={footerLinkClass} href="#account-actions">
                  Sign in or register
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-white">Stay connected</h2>
            <p className="mt-4 text-sm leading-6 text-white/65">
              Follow SGB Vehicles for new rides and updates.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {socialLinks.map(({ name, href, icon }) => (
                <li key={name}>
                  <a
                    aria-label={`Open ${name}`}
                    className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-white/75 transition hover:-translate-y-0.5 hover:border-[#B388EB]/60 hover:bg-[#B388EB]/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B388EB]"
                    href={href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <SocialIcon name={icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SGB Vehicles. All rights reserved.</p>
          <a
            className="w-fit transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B388EB]"
            href="#top"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
