
"use client";

import { useState } from "react";
import { ArrowRight, Mail, Send } from "lucide-react";
import Container from "@/components/common/Container";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    // TODO: Connect newsletter subscription API here.
    console.log("Newsletter email:", email);

    setEmail("");
  };

  return (
    <section className="newsletter_section section_spacing">
      <Container>
        <div className="newsletter_wrapper">
          <div className="newsletter_content">
            <span className="text_overline">
              STAY IN THE LOOP
            </span>

            <h2 className="heading_lg">
              A Little Inspiration, <br />
              Straight to Your Inbox.
            </h2>

            <p className="text_description">
              Subscribe to our newsletter for the latest collections,
              product updates, and shopping inspiration.
            </p>

            <form
              className="newsletter_form"
              onSubmit={handleSubmit}
            >
              <div className="newsletter_input_wrapper">
                <Mail size={19} />

                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  required
                />
              </div>

              <button type="submit" className="btn btn_primary">
                Subscribe
                <ArrowRight size={17} />
              </button>
            </form>

            <p className="newsletter_note">
              <Send size={14} />
              No spam. Just updates worth opening.
            </p>
          </div>

          <div className="newsletter_visual">
            <div className="newsletter_visual_inner">
              <span className="newsletter_visual_label">
                THE GREENSHOP EDIT
              </span>

              <div className="newsletter_visual_text">
                <span>Discover.</span>
                <span>Explore.</span>
                <span className="newsletter_accent_text">
                  Enjoy.
                </span>
              </div>

              <div className="newsletter_visual_footer">
                <span>NEW IDEAS. NEW FINDS.</span>
                <span>GREENSHOP</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
