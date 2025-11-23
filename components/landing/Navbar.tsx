import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button } from "@heroui/react";

export default function LandingNavbar() {
  return (
    <Navbar
      isBordered
      shouldHideOnScroll
      maxWidth="xl"
      className="fixed top-0 bg-black/60 backdrop-blur-lg border-white/5 z-50"
    >
      <NavbarBrand>
        <Link href="/" className="text-white">
          <span className="font-bold text-xl tracking-tight">SOUNDSCRIBE</span>
        </Link>
      </NavbarBrand>

      <NavbarContent justify="end" className="gap-6">

        {/* Text Links - Hidden on small mobile */}
        <NavbarItem className="hidden sm:flex">
          <Link href="/pricing" className="text-zinc-400 hover:text-white text-sm">
            Pricing
          </Link>
        </NavbarItem>

        <NavbarItem className="hidden sm:flex">
          <Link href="/docs" className="text-zinc-400 hover:text-white text-sm">
            Docs
          </Link>
        </NavbarItem>

        {/* Action Buttons */}
        <NavbarItem>
          <Button as={Link} href="/login" variant="light" className="text-white font-medium">
            Login
          </Button>
        </NavbarItem>
        <NavbarItem>
          <Button as={Link} href="/signup" color="primary" variant="shadow" className="font-bold">
            Sign Up Free
          </Button>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}
