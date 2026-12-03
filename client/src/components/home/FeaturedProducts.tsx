import Link from "next/link";
import Container from "@/components/common/Container";
import SectionTitle from "../common/SectionTitle";
import { ProductCard } from "../cart/ProductCard";
import { demoProducts } from "@/data/Products";

export default function FeaturedProducts() {
  return (
    <section className="section_spacing">
      <Container>
        <SectionTitle
          subtitle="Handpicked For You"
          title="Featured Products"
          description="Discover our most loved fashion pieces."
          action={
            <Link href="/shop" className="btn btn_outline">
              View All
            </Link>
          }
        />

        <div className="product_grid">
          {demoProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
