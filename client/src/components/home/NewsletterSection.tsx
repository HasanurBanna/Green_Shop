import Container from "@/components/common/Container";

export default function NewsletterSection() {
  return (
    <section className="newsletter-section">
      <Container>
        <div className="newsletter-content">
          <span>STAY CONNECTED</span>

          <h2>Join Our Newsletter</h2>

          <p>
            Subscribe to receive updates about new collections and exclusive
            offers.
          </p>

          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              required
            />

            <button type="submit" className="btn btn-accent">
              Subscribe
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
