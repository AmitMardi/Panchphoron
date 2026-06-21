import { Star, Quote } from "lucide-react";
import { restaurantInfo } from "../data/restaurantInfo";

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Suman M.",
      text: "The best Bengali food in Buniadpur! The Niramis Thali is totally worth it, and the ambiance makes you feel right at home.",
      rating: 5,
    },
    {
      id: 2,
      name: "Priya D.",
      text: "We celebrated our daughter's birthday here. The staff was very accommodating, and the Chinese items were a big hit with the kids.",
      rating: 4,
    },
    {
      id: 3,
      name: "Rahul S.",
      text: "Authentic taste. The Mutton Kosha was perfectly cooked, just like how it's made at home. Highly recommend for family dinners.",
      rating: 5,
    }
  ];

  return (
    <section className="py-20 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">What Our Guests Say</h2>
            <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
              <div className="text-5xl font-bold text-primary">{restaurantInfo.rating}</div>
              <div className="flex flex-col text-left">
                <div className="flex text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className={i < Math.floor(restaurantInfo.rating) ? "fill-accent" : "fill-muted text-muted"} />
                  ))}
                </div>
                <span className="text-foreground/70 text-sm">Based on {restaurantInfo.reviewsCount}+ Reviews</span>
              </div>
            </div>
            <a 
              href={restaurantInfo.googleMapsLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block border border-primary text-primary hover:bg-primary hover:text-white px-6 py-2 rounded-full font-medium transition-colors"
            >
              Write a Review
            </a>
          </div>

          <div className="flex-[2] grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {reviews.map((review, idx) => (
              <div key={review.id} className={`bg-white p-8 rounded-2xl shadow-sm border border-muted/50 relative ${idx === 2 ? 'sm:col-span-2 md:col-span-1' : ''}`}>
                <Quote className="absolute top-6 right-6 text-muted/30" size={40} />
                <div className="flex text-accent mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-accent" />
                  ))}
                </div>
                <p className="text-foreground/80 italic mb-6 relative z-10">"{review.text}"</p>
                <div className="font-semibold text-foreground">{review.name}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
