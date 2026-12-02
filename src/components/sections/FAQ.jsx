import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FAQAccordion from "../ui/FAQAccordion";
import { faqData } from "../../data/faqData";

export default function FAQ() {
  return (
    <section id="faq">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="faq-heading"
          eyebrow="Frequently Asked Questions"
          title="Everything you need to know before you visit"
        />

        <FAQAccordion items={faqData} />
      </Container>
    </section>
  );
}
