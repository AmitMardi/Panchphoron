import Image from "next/image";
import Link from "next/link";
import { restaurantInfo } from "../data/restaurantInfo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-white/10 pb-12">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="relative w-56 h-20 mb-6">
              <Image 
                src="/images/Logo white.png" 
                alt="Panchphoron Logo" 
                fill
                style={{ objectFit: "contain", objectPosition: "left" }} 
              />
            </div>
            <p className="text-white/70 max-w-sm mb-6 leading-relaxed">
              {restaurantInfo.tagline}. We bring the authentic flavors of home-style Bengali cooking to your table.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl hover:bg-primary transition-colors">
                <i className="fa-brands fa-square-facebook"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl hover:bg-primary transition-colors">
                <i className="fa-brands fa-square-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl hover:bg-primary transition-colors">
                <i className="fa-brands fa-square-x-twitter"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-accent">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-white/70 hover:text-white hover:underline transition-all">Home</Link></li>
              <li><Link href="/menu" className="text-white/70 hover:text-white hover:underline transition-all">Full Menu</Link></li>
              <li><Link href="/#about" className="text-white/70 hover:text-white hover:underline transition-all">About Us</Link></li>
              <li><Link href="/#thali" className="text-white/70 hover:text-white hover:underline transition-all">Thali Specials</Link></li>
              <li><Link href="/#contact" className="text-white/70 hover:text-white hover:underline transition-all">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-accent">Contact</h4>
            <address className="not-italic space-y-3 text-white/70">
              <p>{restaurantInfo.address}</p>
              <div className="pt-2">
                <a href={`tel:${restaurantInfo.phoneNumbers[0]}`} className="block hover:text-white">+91 {restaurantInfo.phoneNumbers[0]}</a>
                <a href={`tel:${restaurantInfo.phoneNumbers[1]}`} className="block hover:text-white">+91 {restaurantInfo.phoneNumbers[1]}</a>
              </div>
            </address>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-white/50 text-sm">
          <p>&copy; {currentYear} {restaurantInfo.name}. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with modern web standards</p>
        </div>
      </div>
    </footer>
  );
}
