import { Container } from "../../container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <Container>

        <div className="text-center text-neutral-500">

          © {new Date().getFullYear()} Ukkasha's.

          Crafted with elegance.

        </div>

      </Container>
    </footer>
  );
}