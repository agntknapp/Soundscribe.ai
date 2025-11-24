import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Link,
  Button
} from "@heroui/react";

export default function LandingNavbar() {
  const menuItems = [
    { label: "Pricing", href: "/pricing" },
    { label: "Docs", href: "/docs" },
    { label: "Login", href: "/login" },
    { label: "Sign Up Free", href: "/signup" },
  ];

  return (
    <Navbar
      isBordered
      maxWidth="xl"
      className="fixed top-0 bg-black/60 backdrop-blur-lg border-white/5 z-50"
    >
      <NavbarContent>
        <NavbarMenuToggle className="sm:hidden text-white" />
        <NavbarBrand>
          <Link href="/" className="text-white">
            <span className="font-bold text-xl tracking-tight">SOUNDSCRIBE</span>
          </Link>
        </NavbarBrand>
      </NavbarContent>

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
        <NavbarItem className="hidden sm:flex">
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

      {/* Mobile Menu */}
      <NavbarMenu className="bg-black/95 backdrop-blur-lg border-white/5 pt-6">
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={`${item.label}-${index}`}>
            <Link
              className="w-full text-white hover:text-primary text-lg"
              href={item.href}
              size="lg"
            >
              {item.label}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
}
