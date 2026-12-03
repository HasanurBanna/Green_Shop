
import Link from "next/link";
import Container from "@/components/common/Container";
import { ArrowUpRight } from "lucide-react";

export default function PromotionalBanner() {
  return (
    <section className="offer_section">
      <Container>
        <div className="offer_content">
          <span className="text_overline">
            Exclusive Collection
          </span>

          <h2 className="heading_lg">
            Elevate Your Everyday Style
          </h2>

          <p className="text_description">
            Discover timeless fashion and explore something
            special for your wardrobe. Find your perfect style
            with our exclusive collection.
          </p>

          <Link href="/shop" className="btn btn_accent">
            Explore Collection
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
