"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall } from "lucide-react";
import { restaurantInfo } from "../data/restaurantInfo";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  
  const isHomePage = pathname === "/";
  const isSolid = isScrolled || !isHomePage;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "About", href: "/#about" },
    { name: "Thali", href: "/#thali" },
    { name: "Gallery", href: "/#gallery" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolid ? "bg-background/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="relative w-40 h-14 md:w-56 md:h-20">
            <Image 
              src={isSolid ? "/images/Logo.png" : "/images/Logo white.png"} 
              alt="Panchphoron Logo" 
              fill 
              style={{ objectFit: "contain", objectPosition: "left" }} 
              priority
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isSolid ? "text-foreground" : "text-white hover:text-accent"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <a 
            href={`tel:${restaurantInfo.phoneNumbers[0]}`}
            className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-full font-medium transition-colors shadow-md hover:shadow-lg"
          >
            <PhoneCall size={18} />
            Call Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <a 
            href={`tel:${restaurantInfo.phoneNumbers[0]}`}
            className={`p-2 rounded-full ${isSolid ? "bg-primary text-white" : "bg-white text-primary"}`}
            aria-label="Call Now"
          >
            <PhoneCall size={20} />
          </a>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`p-2 ${isSolid ? "text-foreground" : "text-white"}`}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-t border-muted shadow-lg py-4 px-6 flex flex-col gap-4">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  className="block text-lg font-medium text-foreground hover:text-primary"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="pt-4 mt-2 border-t border-muted">
            <a 
              href={`tel:${restaurantInfo.phoneNumbers[0]}`}
              className="flex items-center justify-center gap-2 w-full bg-primary text-white py-3 rounded-xl font-medium"
            >
              <PhoneCall size={20} />
              Call to Order
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
