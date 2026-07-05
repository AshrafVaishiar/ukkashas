import { Button, Container } from "@ukkashas/ui";

export function Hero() {
  return (
    <section className="relative overflow-hidden">

      <Container>

        <div className="flex min-h-[85vh] flex-col items-center justify-center text-center">

          <p className="mb-4 uppercase tracking-[8px] text-neutral-400">

            Premium Fragrance Collections

          </p>

          <h1
            className="max-w-4xl text-6xl md:text-8xl"
            style={{
              color: "var(--gold)",
              fontFamily: "var(--font-heading)",
            }}
          >
            Luxury Has A Signature.
          </h1>

          <p className="mt-8 max-w-2xl text-lg text-neutral-400">

            Discover carefully curated fragrances
            inspired by elegance,
            craftsmanship,
            and timeless sophistication.

          </p>

          <Button className="mt-10">

            Explore Collection

          </Button>

        </div>

      </Container>

    </section>
  );
}