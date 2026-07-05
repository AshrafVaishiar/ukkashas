import { Container } from "../../container";
import { HeaderNavigation } from "./HeaderNavigation";
import { HeaderActions } from "./HeaderActions";
import { Logo } from "@ukkashas/ui";

export function Header() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl border-b
border-[#C8A96A]/40
bg-black/80
backdrop-blur-xl"
    >
      <Container>
        <div className="flex h-24 items-center justify-between">
          <Logo src="/branding/logo-primary.png" width={320} height={80} />
          <HeaderNavigation />

          <HeaderActions />
        </div>
      </Container>
    </header>
  );
}
