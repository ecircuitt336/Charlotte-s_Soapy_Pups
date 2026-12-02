import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { policiesData } from "../data/policiesData";

export default function Policies() {
  return (
    <Container className="flex flex-col gap-12">
      <SectionHeading
        id="policies-heading"
        as="h1"
        align="left"
        eyebrow="Salon Policies"
        title="Policies & Privacy"
        description="Please read the sections below before your dog's first visit."
      />

      <div className="flex flex-col gap-6">
        {policiesData.map((policy) => (
          <section
            key={policy.id}
            id={policy.id}
            className="rounded-3xl bg-white p-8"
          >
            <h2 id={`${policy.id}-heading`} className="text-2xl">
              {policy.title}
            </h2>
            <div className="mt-4 flex flex-col gap-4">
              {policy.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
