import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { menuData } from "../data/menu";

export default function MenuSection() {
  // Select a few popular categories for the homepage preview
  const previewCategories = menuData.filter(cat => 
    ["kabab-tandoor", "indian-nonveg", "chinese"].includes(cat.id)
  );

  return (
    <section id="menu-preview" className="py-20 bg-white relative">
      {/* Subtle top divider pattern */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-muted to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Discover Our Menu</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A sneak peek at some of our most loved dishes. Explore our full menu for our complete selection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {previewCategories.map((category) => (
            <div key={category.id} className="space-y-6">
              <h3 className="text-2xl font-serif font-semibold text-primary border-b-2 border-muted pb-2">
                {category.name}
              </h3>
              <ul className="space-y-6">
                {category.items.slice(0, 4).map((item) => (
                  <li key={item.id} className="flex justify-between items-start gap-4 group">
                    <div className="flex-1 flex gap-4 items-start">
                      {/* Thumbnail Image */}
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-muted flex-shrink-0 flex items-center justify-center border border-muted-foreground/20">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        ) : (
                          <span className="text-muted-foreground/50 text-xs text-center px-1 font-medium">{item.name.substring(0, 2).toUpperCase()}</span>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`w-3 h-3 min-w-[12px] border ${item.veg ? "border-green-600" : "border-red-700"} flex items-center justify-center`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${item.veg ? "bg-green-600" : "bg-red-700"}`}></span>
                          </span>
                          <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">{item.name}</h4>
                        </div>
                        {item.servingSize && (
                          <p className="text-sm text-foreground/60 mt-0.5 ml-5">{item.servingSize}</p>
                        )}
                      </div>
                    </div>
                    <div className="font-semibold text-foreground whitespace-nowrap mt-1">
                      {typeof item.price === "number" ? `₹${item.price}` : item.price}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link 
            href="/menu" 
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1"
          >
            Explore Full Menu <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
