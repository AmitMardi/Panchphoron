import { restaurantInfo } from "../data/restaurantInfo";
import { Utensils, Users, Cake, ConciergeBell } from "lucide-react";

export default function About() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "thali": return <Utensils size={32} className="text-primary mb-4" />;
      case "cake": return <Cake size={32} className="text-accent mb-4" />;
      case "utensils": return <ConciergeBell size={32} className="text-primary mb-4" />;
      case "users": return <Users size={32} className="text-accent mb-4" />;
      default: return <Utensils size={32} className="text-primary mb-4" />;
    }
  };

  return (
    <section id="about" className="py-20 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          {/* Text Content */}
          <div className="flex-1 space-y-6">
            <div className="inline-block">
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-2">Our Story</h2>
              <div className="w-20 h-1 bg-accent rounded-full"></div>
            </div>
            
            <p className="text-lg text-foreground/80 leading-relaxed">
              Named after the quintessential five-spice blend that forms the soul of Bengali cooking, <span className="font-semibold text-primary">Panchphoron</span> brings you an authentic culinary experience right in the heart of Buniadpur.
            </p>
            
            <p className="text-lg text-foreground/80 leading-relaxed">
              Beyond our signature Bengali dishes, we offer a carefully curated selection of Indian, Chinese, and Tandoor delicacies. Our cozy, cane-furnished interior provides a warm and welcoming atmosphere, making it the perfect spot for family dinners, catching up with friends, or celebrating your little one&apos;s birthday.
            </p>
          </div>

          {/* Interior Image */}
          <div className="flex-1 w-full">
            <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-muted">
              <img 
                src="/images/Interiour.png" 
                alt="Restaurant Interior" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Service Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {restaurantInfo.services.map((service) => (
            <div key={service.id} className="bg-white p-8 rounded-2xl shadow-sm border border-muted/50 text-center hover:shadow-md transition-shadow hover:-translate-y-1 transform duration-300">
              <div className="flex justify-center">{getIcon(service.icon)}</div>
              <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
