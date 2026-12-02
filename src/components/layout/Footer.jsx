import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import Container from "../ui/Container";
import { businessInfo } from "../../data/businessInfo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-rose-950 text-rose-100">
      <Container className="grid gap-12 py-16 grid-cols-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Charlotte's Soapy Pups logo"
              width="40"
              height="40"
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="font-display text-lg font-semibold">
              {businessInfo.name}
            </span>
          </div>
          <p className="text-sm text-rose-200">{businessInfo.tagline}.</p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold uppercase text-white">
            Contact
          </h3>
          <a
            href={`tel:${businessInfo.groomingPhone}`}
            className="flex items-start gap-2 text-sm text-rose-200"
          >
            <Phone className="mt-0.5 h-4 w-4" />
            Grooming: {businessInfo.groomingPhoneDisplay}
          </a>
          <a
            href={`tel:${businessInfo.treatsPhone}`}
            className="flex items-start gap-2 text-sm text-rose-200"
          >
            <Phone className="mt-0.5 h-4 w-4" />
            Treats: {businessInfo.treatsPhoneDisplay}
          </a>
          <a
            href={`mailto:${businessInfo.email}`}
            className="flex items-start gap-2 text-sm text-rose-200"
          >
            <Mail className="mt-0.5 h-4 w-4" />
            {businessInfo.email}
          </a>
          <p className="flex items-start gap-2 text-sm text-rose-200">
            <MapPin className="mt-0.5 h-4 w-4" />
            {businessInfo.address}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold uppercase text-white">
            Opening Days
          </h3>
          <ul className="flex flex-col gap-1 text-sm text-rose-200">
            {businessInfo.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span
                  className={
                    h.status === "Open" ? "text-white" : "text-rose-400"
                  }
                >
                  {h.status}
                </span>
              </li>
            ))}
          </ul>
          <p className="pt-1 text-xs text-rose-300">
            Please call to confirm today's hours.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold uppercase text-white">
            Explore
          </h3>
          <Link to="/prices" className="text-sm text-rose-200">
            Grooming Prices
          </Link>
          <a
            href={businessInfo.treatsStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-rose-200"
          >
            Shop Dog Treats
          </a>
          <Link to="/policies" className="text-sm text-rose-200">
            Salon Policies
          </Link>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-rose-300">
          <p>
            &copy; {year} {businessInfo.name}. All rights reserved.
          </p>
          <p>Toddington, Bedfordshire</p>
        </Container>
      </div>
    </footer>
  );
}
