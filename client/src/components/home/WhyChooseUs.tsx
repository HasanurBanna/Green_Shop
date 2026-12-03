import Container from "@/components/common/Container";


const features = [
  {
    icon: "✦",
    title: "Premium Quality",
    description: "Carefully selected products with quality in mind.",
  },
  {
    icon: "♧",
    title: "Easy Shopping",
    description: "A simple and convenient shopping experience.",
  },
  {
    icon: "↗",
    title: "Fast Delivery",
    description: "Reliable delivery for your orders.",
  },
  {
    icon: "♡",
    title: "Customer Support",
    description: "We're here to help with your shopping needs.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-spacing">
      <Container>
        {/* <SectionTitle
          subtitle="The Green Shop Experience"
          title="Why Shop With Us?"
          description="We focus on making your shopping experience simple and enjoyable."
        /> */}

        <div className="feature-grid">
          {features.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <span className="feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
