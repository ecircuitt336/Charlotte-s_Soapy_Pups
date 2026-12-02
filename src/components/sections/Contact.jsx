import { Phone, Mail, Clock } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { businessInfo } from "../../data/businessInfo";

export default function Contact() {
  return (
    <section id="contact">
      <Container className="grid gap-14">
        <div className="flex flex-col gap-6">
          <SectionHeading
            id="contact-heading"
            as="h2"
            align="left"
            eyebrow="Contact"
            title="Ready to book your dog in?"
            description="Call or email to check availability."
          />
        </div>

        <div className="flex flex-col gap-6 rounded-3xl bg-white p-8">
          <div className="flex items-start gap-3">
            <Phone className="mt-1 h-5 w-5 text-rose-700" />
            <div>
              <p className="font-semibold text-rose-900">Grooming Enquiries</p>
              <a href={`tel:${businessInfo.groomingPhone}`}>
                {businessInfo.groomingPhoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-1 h-5 w-5" />
            <div>
              <p className="font-semibold text-rose-900">Treats Enquiries</p>
              <a href={`tel:${businessInfo.treatsPhone}`}>
                {businessInfo.treatsPhoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="mt-1 h-5 w-5 text-rose-700" />
            <div>
              <p className="font-semibold text-rose-900">Email</p>
              <a href={`mailto:${businessInfo.email}`}>{businessInfo.email}</a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-1 h-5 w-5 text-rose-700" />
            <div>
              <p className="font-semibold text-rose-900">
                Open Tuesday – Saturday
              </p>
              <p>
                Closed Sundays and Mondays. Please call to confirm today's
                hours.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
