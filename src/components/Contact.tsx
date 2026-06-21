import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { restaurantInfo } from "../data/restaurantInfo";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Visit Us</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            We are located in the heart of Buniadpur. Dine in with us or order for takeaway.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 shadow-2xl rounded-3xl overflow-hidden bg-background">
          
          {/* Map */}
          <div className="h-[400px] lg:h-auto w-full bg-muted relative">
            {/* Embedded Google Map */}
            {/* NOTE: Please generate a real Google Maps embed iframe code for "Panchphoron Restaurant Buniadpur" and replace this placeholder. */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115454.12051664188!2d88.30752531393663!3d25.35706915309322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fa894080a2baf1%3A0x6b9cc4bafe73b640!2sBuniadpur%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1709123456789!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location"
            ></iframe>
          </div>

          {/* Details */}
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <h3 className="text-2xl font-serif font-bold text-primary mb-8">Contact Information</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Address</h4>
                  <a 
                    href="https://maps.app.goo.gl/iuHekrXJjyrU2Kqd6" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-foreground/80 leading-relaxed hover:text-primary transition-colors block"
                  >
                    {restaurantInfo.address}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Phone</h4>
                  <div className="flex flex-col gap-1">
                    {restaurantInfo.phoneNumbers.map(phone => (
                      <a key={phone} href={`tel:${phone}`} className="text-foreground/80 hover:text-primary transition-colors">
                        +91 {phone.substring(0,5)} {phone.substring(5)}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Opening Hours</h4>
                  <p className="text-foreground/80">Everyday: {restaurantInfo.hours.restaurant}</p>
                  <p className="text-foreground/80 text-sm mt-1">Thali Lunch: {restaurantInfo.hours.thaliLunch}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a 
                href={`https://wa.me/91${restaurantInfo.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md hover:shadow-lg"
              >
                <MessageCircle size={20} /> WhatsApp Us
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
