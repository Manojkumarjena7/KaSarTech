import { NavbarClient } from "./NavbarClient";
import { SITE_NAME } from "@/lib/constants";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <NavbarClient siteName={SITE_NAME} />
    </header>
  );
}
