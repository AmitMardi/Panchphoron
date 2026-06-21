import { menuData } from "../data/menu";
import { PhoneCall } from "lucide-react";
import { restaurantInfo } from "../data/restaurantInfo";

export default function ThaliSpecial() {
  const thaliCategory = menuData.find(cat => cat.id === "thali");
  const thalis = thaliCategory?.items || [];

  const niramis = thalis.find(t => t.id === "t1");
  const aiburo = thalis.filter(t => t.id === "t6" || t.id === "t7");
  const nonVegThalis = thalis.filter(t => t.id !== "t1" && t.id !== "t6" && t.id !== "t7");

  return (
    <section id="thali" className="py-20 bg-primary text-white relative overflow-hidden">
      {/* Decorative background pattern (Panchphoron motif abstract) */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="motif" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill="white"/>
              <path d="M20 10 Q25 20 20 30 Q15 20 20 10" stroke="white" fill="none"/>
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#motif)"/>
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-2 block">Our Signature</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Thali Specials</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Experience the complete Bengali meal. Served fresh and hot, available from {restaurantInfo.hours.thaliLunch}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Vegetarian Thali */}
          {niramis && (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 transform transition hover:-translate-y-1">
              <h3 className="text-2xl font-serif font-bold text-accent mb-2">{niramis.name}</h3>
              <p className="text-3xl font-bold mb-4">₹{niramis.price}</p>
              <div className="w-full h-px bg-white/20 mb-6"></div>
              <p className="text-white/90 leading-relaxed mb-6">
                A wholesome all-you-can-eat spread: <br/> {niramis.description}
              </p>
            </div>
          )}

          {/* Non-Veg Options */}
          <div className="bg-white rounded-2xl p-8 text-foreground shadow-xl lg:scale-105 transform transition hover:-translate-y-1 z-10">
            <h3 className="text-2xl font-serif font-bold text-primary mb-6 text-center">Add Non-Veg (Side)</h3>
            <ul className="space-y-4">
              {nonVegThalis.map(thali => (
                <li key={thali.id} className="flex justify-between items-center border-b border-muted pb-3 last:border-0 last:pb-0">
                  <span className="font-medium">{thali.name}</span>
                  <span className="font-bold text-primary">₹{thali.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 text-center text-sm text-foreground/60 bg-muted p-3 rounded-lg">
              *Prices are for the complete non-veg thali set.
            </div>
          </div>

          {/* Occasion Booking */}
          <div className="bg-white/10 backdrop-blur-md border border-accent/30 rounded-2xl p-8 transform transition hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-accent text-primary text-xs font-bold px-3 py-1 rounded-bl-lg">PRE-BOOKING</div>
            <h3 className="text-2xl font-serif font-bold text-accent mb-4">Book for Occasions</h3>
            <p className="text-white/90 mb-6">Celebrate special moments with our premium customized thalis.</p>
            
            <ul className="space-y-4 mb-8">
              {aiburo.map(thali => (
                <li key={thali.id} className="flex justify-between items-center">
                  <div>
                    <span className="font-medium block">{thali.name}</span>
                    {thali.description && <span className="text-xs text-white/70">{thali.description}</span>}
                  </div>
                  <span className="font-bold text-accent">₹{thali.price}</span>
                </li>
              ))}
            </ul>

            <a 
              href={`tel:${restaurantInfo.phoneNumbers[0]}`}
              className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-primary font-bold py-3 px-4 rounded-xl transition-colors"
            >
              <PhoneCall size={18} /> Call to Book
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
