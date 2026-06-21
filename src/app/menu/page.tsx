"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { menuData } from "@/data/menu";

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(menuData[0].id);

  // Filter menu items across all categories based on search
  const filteredData = menuData.map(category => ({
    ...category,
    items: category.items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  })).filter(category => category.items.length > 0);

  // If searching, we might want to just show all matching items without tabs, or keep tabs if they have matches.
  // For simplicity, if searching, we just list matching categories. If not searching, use tabs.
  const isSearching = searchQuery.trim().length > 0;
  
  const displayData = isSearching 
    ? filteredData 
    : [menuData.find(cat => cat.id === activeCategory)!];

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-4">Our Full Menu</h1>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-8"></div>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={20} className="text-muted-foreground" />
            </div>
            <input
              type="text"
              placeholder="Search for dishes..."
              className="w-full pl-12 pr-4 py-4 rounded-full border border-muted/50 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          
          {/* Categories Sidebar / Top Bar (Desktop / Mobile) */}
          {!isSearching && (
            <div className="w-full lg:w-1/4 lg:sticky lg:top-24 z-10 bg-white p-4 rounded-2xl shadow-sm border border-muted flex lg:flex-col overflow-x-auto lg:overflow-visible gap-2 scrollbar-hide">
              {menuData.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`whitespace-nowrap text-left px-5 py-3 rounded-xl font-medium transition-all ${
                    activeCategory === category.id 
                      ? "bg-primary text-white shadow-md" 
                      : "text-foreground/70 hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          )}

          {/* Menu Items */}
          <div className={`w-full ${!isSearching ? 'lg:w-3/4' : 'max-w-4xl mx-auto'}`}>
            {displayData.length === 0 ? (
              <div className="text-center py-20 text-foreground/50">
                <p className="text-xl">No dishes found matching "{searchQuery}"</p>
              </div>
            ) : (
              <div className="space-y-12">
                {displayData.map((category) => (
                  <div key={category.id} className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-muted">
                    <h2 className="text-3xl font-serif font-bold text-primary mb-8 pb-4 border-b border-muted">
                      {category.name}
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                      {category.items.map((item) => (
                        <div key={item.id} className="group relative flex gap-5 items-start">
                          
                          {/* Thumbnail Image */}
                          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-muted flex-shrink-0 flex items-center justify-center border border-muted-foreground/20 shadow-sm">
                            {item.image ? (
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-muted to-muted-foreground/10 flex items-center justify-center">
                                <span className="text-muted-foreground/40 font-serif text-2xl font-bold">{item.name.substring(0, 1).toUpperCase()}</span>
                              </div>
                            )}
                          </div>

                          <div className="flex-1">
                            <div className="flex justify-between items-start gap-4 mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  {/* Veg/Non-veg Indicator */}
                                  <span className={`w-4 h-4 border flex items-center justify-center flex-shrink-0 ${item.veg ? "border-green-600" : "border-red-700"}`}>
                                    <span className={`w-2 h-2 rounded-full ${item.veg ? "bg-green-600" : "bg-red-700"}`}></span>
                                  </span>
                                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                                    {item.name}
                                  </h3>
                                </div>
                              </div>
                              <div className="font-bold text-xl text-foreground whitespace-nowrap">
                                {typeof item.price === "number" ? `₹${item.price}` : item.price}
                              </div>
                            </div>
                            
                            {(item.description || item.servingSize) && (
                              <div className="pl-6 text-sm text-foreground/60 space-y-1 mt-1">
                                {item.description && <p>{item.description}</p>}
                                {item.servingSize && <p className="font-medium text-foreground/80">Serves: {item.servingSize}</p>}
                              </div>
                            )}
                          </div>
                          
                          {/* Dot leader for styling */}
                          <div className="absolute left-32 right-16 bottom-1 border-b border-dotted border-muted/50 -z-10 opacity-0 md:opacity-100 hidden"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
