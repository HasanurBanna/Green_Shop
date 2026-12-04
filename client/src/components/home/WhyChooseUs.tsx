import Container from "@/components/common/Container";
import { Gem, ShieldCheck, Truck, Headset, ArrowUpRight } from "lucide-react";

const benefits = [
  {
    id: 1,
    icon: Gem,
    number: "01",
    title: "Premium Quality",
    description:
      "We carefully select quality products to make sure you get great value with every purchase.",
  },
  {
    id: 2,
    icon: ShieldCheck,
    number: "02",
    title: "Secure Shopping",
    description:
      "Enjoy a smooth and secure shopping experience while protecting your personal information.",
  },
  {
    id: 3,
    icon: Truck,
    number: "03",
    title: "Reliable Delivery",
    description:
      "We make getting your favorite products easy with a convenient delivery experience.",
  },
  {
    id: 4,
    icon: Headset,
    number: "04",
    title: "Customer Support",
    description:
      "Have a question? Our support team is ready to help you throughout your shopping journey.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why_choose_us section_spacing">
      <Container>
        <div className="why_choose_header">
          <div className="section_title-group">
            <span className="text_overline">THE GREENSHOP DIFFERENCE</span>

            <h2 className="heading_lg">
              Shopping Made Better, <br />
              Every Step of the Way.
            </h2>

            <p className="text_description">
              We believe shopping should be simple, enjoyable, and reliable.
              Discover what makes GreenShop a better place to shop.
            </p>
          </div>
        </div>

        <div className="why_choose_grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article className="why_choose_card" key={benefit.id}>
                <div className="why_choose_card_top">
                  <div className="why_choose_icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <span className="why_choose_number">{benefit.number}</span>
                </div>

                <h3 className="heading_sm">{benefit.title}</h3>

                <p className="text_description">{benefit.description}</p>

                <div className="why_choose_card_line">
                  <span />
                  <ArrowUpRight size={17} />
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
