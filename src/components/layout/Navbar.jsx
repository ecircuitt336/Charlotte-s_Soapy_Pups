import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { businessInfo } from "../../data/businessInfo";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", to: "/prices" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Reviews", href: "/#testimonials" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300 bg-rose-50/80 backdrop-blur-sm"
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Charlotte's Soapy Pups logo"
              width="48"
              height="48"
              className="h-12 w-12 rounded-full object-cover shadow-soft"
            />
            <span className="font-display text-xl font-semibold text-rose-900 sm:text-2xl">
              {businessInfo.name}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) =>
              link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-[0.95rem] font-medium text-ink-800 transition-colors hover:text-rose-700"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[0.95rem] font-medium text-ink-800 transition-colors hover:text-rose-700"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button
              as="a"
              href={`tel:${businessInfo.groomingPhone}`}
              variant="primary"
              icon={Phone}
              className="text-sm"
            >
              {businessInfo.groomingPhoneDisplay}
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}
