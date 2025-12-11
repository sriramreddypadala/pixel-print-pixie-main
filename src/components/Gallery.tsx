import heroKiosk from "@/assets/hero-kiosk.png";
import photoStrip from "@/assets/photo-strip.png";
import poseSuggestion from "@/assets/pose-suggestion.png";

const Gallery = () => {
  const images = [
    {
      src: heroKiosk,
      alt: "pixxel8 kiosk showing 4-photo pixel strip preview",
      caption: "Modern kiosk design",
    },
    {
      src: poseSuggestion,
      alt: "User selfie with pose suggestion overlay",
      caption: "Smart pose suggestions",
    },
    {
      src: photoStrip,
      alt: "Printed photo strip with pixel border",
      caption: "Premium printed strips",
    },
  ];

  return (
    <section id="gallery" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="font-pixel text-xs text-primary mb-4 block">GALLERY</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            See pixxel8 in Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From kiosk to print — explore what makes pixxel8 special.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {images.map(({ src, alt, caption }) => (
            <div
              key={alt}
              className="group relative overflow-hidden rounded-2xl bg-background border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-foreground/80 to-transparent">
                <p className="text-background font-medium text-center">{caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
