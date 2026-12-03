import Link from "next/link";
import Container from "@/components/common/Container";
import Image from "next/image";
import SectionTitle from "../common/SectionTitle";


const categories = [
  {
    name: "Men",
    slug: "men",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700",
  },
  {
    name: "Women",
    slug: "women",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
  },
  {
    name: "Shoes",
    slug: "shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
  },
  {
    name: "Accessories",
    slug: "accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
  },
];

export default function CategorySection() {
  return (
    <section className="section_spacing">
      <Container>
        <SectionTitle
          subtitle="Explore Categories"
          title="Shop By Category"
          description="Find your perfect style from our exclusive collections."
        />

        <div className="category_grid">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="category_card"
            >
              <Image
                src={category.image}
                alt={category.name}
                width={600}
                height={600}
                className="category_card_image"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />

              <div className="category_card_content">
                <h3>{category.name}</h3>
                <span>Explore Collection →</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
