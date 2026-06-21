import Image from "next/image";

export default function Gallery() {
  // Placeholders for the gallery images.
  // NOTE: Swap the src paths with real images when available in public/images/
  const images = [
    { id: 1, src: "/images/Bengali Thali.jpg", alt: "Delicious Bengali Thali", className: "col-span-2 row-span-1", hasImage: true },
    { id: 2, src: "/images/Chicken Kosha.jpg", alt: "Chicken Kosha", className: "col-span-1 row-span-1", hasImage: true },
    { id: 3, src: "/images/Paneer Tikka.jpg", alt: "Paneer Tikka", className: "col-span-1 row-span-1", hasImage: true },
    { id: 4, src: "/images/Biryani.jpg", alt: "Mutton Biryani", className: "col-span-1 row-span-1", hasImage: true },
    { id: 5, src: "/images/Crispy Chilli Baby Corn.jpg", alt: "Crispy Chilli Baby Corn", className: "col-span-1 row-span-1", hasImage: true },
    { id: 6, src: "/images/Interiour.png", alt: "Restaurant Interior", className: "col-span-1 row-span-1", hasImage: true },
  ];

  return (
    <section id="gallery" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">A Feast for the Eyes</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Glimpses of our vibrant dishes and cozy dining space.
          </p>
        </div>

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[150px] md:auto-rows-[200px]">
          {images.map((img) => (
            <div key={img.id} className={`relative rounded-2xl overflow-hidden group bg-muted min-h-[150px] md:min-h-[200px] ${img.className}`}>
              {/* Fallback text when image is missing/loading */}
              <div className="absolute inset-0 flex items-center justify-center text-foreground/40 text-sm font-medium z-0">
                [Image: {img.alt}]
              </div>
              
              {img.hasImage && (
                <Image 
                  src={img.src} 
                  alt={img.alt} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-500 z-10 relative" 
                /> 
              )}
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-end">
                <span className="text-white font-medium p-4">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
