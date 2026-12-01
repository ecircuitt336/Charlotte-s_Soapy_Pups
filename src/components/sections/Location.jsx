import { MapPin } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { businessInfo } from "../../data/businessInfo";

export default function Location() {
  return (
    <Container className="grid gap-12">
      <div className="flex flex-col gap-6">
        <SectionHeading
          id="location-heading"
          as="h2"
          align="left"
          eyebrow="Location"
          title="Find us on Toddington High Street"
        />
        <div className="flex gap-3 text-lg">
          <MapPin className="mt-1 h-5 w-5 text-rose-700" />
          <address className="not-italic leading-relaxed">
            {businessInfo.address}
          </address>
        </div>
      </div>
    </Container>
  );
}
