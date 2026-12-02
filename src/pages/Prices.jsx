import { Phone } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import { pricingData } from "../data/pricingData";
import { businessInfo } from "../data/businessInfo";

export default function Prices() {
  return (
    <Container>
      <SectionHeading
        id="prices-heading"
        as="h1"
        eyebrow="Pricing"
        title="Dog Grooming Prices"
        description="Please note that these are starting prices and may vary depending on your dog's size and temperament. Can't see your dog's breed listed, or have a mixed breed? Get in touch and we'll happily confirm a price."
      />

      <div className="rounded-3xl bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-rose-50">
              <th
                scope="col"
                className="px-6 py-4 text-sm font-semibold uppercase text-rose-800 px-8"
              >
                Breed
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-right text-sm font-semibold uppercase text-rose-800 px-8"
              >
                Price
              </th>
            </tr>
          </thead>
          <tbody>
            {pricingData.map((item, index) => (
              <tr
                key={item.breed}
                className={index % 2 === 0 ? "bg-white" : "bg-rose-50"}
              >
                <th scope="row" className="px-6 py-3.5 font-normal px-8">
                  {item.breed}
                </th>
                <td className="px-6 py-3.5 text-right font-semibold text-rose-800 px-8">
                  {item.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center gap-4 rounded-3xl bg-rose-50 p-8 text-center">
        <p className="max-w-xl text-lg">
          Not sure which price applies to your dog, or want to check
          availability? Call and we'll help you find the right appointment.
        </p>
        <Button
          as="a"
          href={`tel:${businessInfo.groomingPhone}`}
          size="lg"
          icon={Phone}
        >
          Call {businessInfo.groomingPhoneDisplay}
        </Button>
      </div>
    </Container>
  );
}
