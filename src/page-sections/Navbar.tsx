import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.png";
import Button from "../components/Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "About Us", href: "/#about" },
    { name: "Why Choose Us", href: "#why-choose" },
  ];
  const navItemsPhn = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "About Us", href: "/#about" },
    { name: "Why Choose Us", href: "#why-choose" },
    { name: "Contact Us", href: "/contactus" },
  ];

  return (
    <nav className="fixed py-2 top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-border shadow-card">
      <div className="flex items-center justify-around h-16 px-4">
        <a href="/">
          <img src={logo} alt="4Lotus-logo" className="h-20 w-30" />
        </a>

        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-foreground hover:text-primary transition-smooth font-medium"
            >
              {item.name}
            </a>
          ))}
          <Button
            btncolor="blue"
            btnhover="blue"
            btntextcol="light"
            rounded="lg"
            onClick={() => (window.location.href = "/contactus")}
            className="py-2 px-6"
          >
            Contact Us
          </Button>
        </div>

        <div className="md:hidden">
          <Button
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="p-2"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </Button>
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-2 bg-background/95 backdrop-blur-md border-t border-border">
          {navItemsPhn.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block py-2 text-foreground hover:text-primary transition-smooth font-medium"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
