import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PhoneCall, Star } from "lucide-react";
import { restaurantInfo } from "../data/restaurantInfo";
import OpenStatusBadge from "./OpenStatusBadge";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/Bengali Thali.jpg" 
          alt="Authentic Bengali Thali Background" 
          fill 
          className="object-cover object-center scale-105" 
          priority 
        />
        {/* Advanced Gradient Overlay for text readability and premium feel */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
      </div>

      <div className="container relative z-20 mx-auto px-4 md:px-6 md:pl-12">
        <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-forwards">
          
          <div className="inline-flex items-center gap-1 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium border border-white/10 shadow-lg mt-4">
            <Star size={16} className="text-accent fill-accent" />
            <span className="text-white">{restaurantInfo.rating} Rating</span>
            <span className="text-white/70 ml-1">({restaurantInfo.reviewsCount}+ Google Reviews)</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.1] text-white drop-shadow-md">
            {restaurantInfo.tagline}
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed">
            Experience the rich, authentic flavors of home-style Bengali cooking, carefully crafted with traditional spices alongside Indian, Chinese and Tandoor delicacies.
          </p>
          
          <div className="pt-2">
            <OpenStatusBadge />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5 pt-6">
            <Link 
              href="/menu" 
              className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-dark text-white font-medium rounded-full transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(139,46,46,0.4)] hover:shadow-[0_0_30px_rgba(139,46,46,0.6)] transform hover:-translate-y-1"
            >
              View Full Menu <ArrowRight size={20} />
            </Link>
            <a 
              href={`tel:${restaurantInfo.phoneNumbers[0]}`}
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium rounded-full transition-all flex items-center justify-center gap-2 hover:border-white/40"
            >
              <PhoneCall size={20} /> Call to Order
            </a>
          </div>
        </div>
      </div>
      
      {/* Subtle bottom fade instead of aggressive wave for a modern cinematic look */}
    </section>
  );
}
