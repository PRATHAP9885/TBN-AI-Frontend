import { Logo } from "@/components/patterns/logo";
import { NoSpamPromise } from "@/components/patterns/no-spam-promise";

const COLUMNS: { heading: string; links: { label: string; href: string }[] }[] =
  [
    {
      heading: "Explore",
      links: [
        { label: "Buy a home", href: "/search?intent=buy" },
        { label: "Rent a home", href: "/search?intent=rent" },
        { label: "Verified listings", href: "/search" },
        { label: "Your dashboard", href: "/dashboard" },
        { label: "Saved homes", href: "/saved" },
      ],
    },
    {
      heading: "For owners & agents",
      links: [
        { label: "List your property", href: "#transact" },
        { label: "How verification works", href: "#trust" },
        { label: "Become a verified agent", href: "#transact" },
        { label: "For builders", href: "#transact" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "Why The Bharat Nivas", href: "/#why" },
        { label: "Profile & preferences", href: "/profile" },
        { label: "Property alerts", href: "/alerts" },
        { label: "Careers", href: "#" },
      ],
    },
    {
      heading: "Support",
      links: [
        { label: "Help & FAQs", href: "#faq" },
        { label: "Contact support", href: "#" },
        { label: "Grievance redressal", href: "#" },
        { label: "Report a listing", href: "#" },
      ],
    },
  ];

const LEGAL = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Data & your rights", href: "#" },
  { label: "RERA disclosures", href: "#" },
];

/**
 * Trust infrastructure, not a link graveyard (Bible §16). Proves a real,
 * accountable company stands behind the platform, and houses the secondary
 * personas without cluttering the top of the page.
 */
export function SiteFooter() {
  return (
    <footer className="mt-auto bg-primary text-primary-foreground">
      <div className="tbn-container py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)]">
          <div>
            <Logo onDark />
            <p className="mt-5 max-w-sm text-primary-foreground/75">
              India&rsquo;s trust-first, AI-powered real estate platform.
              Verified homes, honest prices, and a search that&rsquo;s finally on
              your side.
            </p>
            <div className="mt-5">
              <NoSpamPromise onDark />
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {COLUMNS.map((column) => (
              <div key={column.heading}>
                <h2 className="text-caption font-semibold uppercase tracking-wider text-primary-foreground/60">
                  {column.heading}
                </h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-small text-primary-foreground/85 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-primary-foreground/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption text-primary-foreground/60">
            © {new Date().getFullYear()} The Bharat Nivas. Built in India, for
            India.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LEGAL.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-caption text-primary-foreground/70 transition-colors hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
