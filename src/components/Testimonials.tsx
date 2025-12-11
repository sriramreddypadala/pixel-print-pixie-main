import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Event Planner",
      content: "pixxel8 was the highlight of our corporate event! Guests loved the pixel art filters and we had a queue all night.",
      rating: 5,
    },
    {
      name: "Mike Rodriguez",
      role: "Mall Operations Manager",
      content: "Setup was incredibly easy and the prints look amazing. Our visitors keep coming back for more photos.",
      rating: 5,
    },
    {
      name: "Emma Thompson",
      role: "Wedding Coordinator",
      content: "The pose suggestions helped shy guests get perfect shots. A unique addition to every wedding we plan.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="font-pixel text-xs text-primary mb-4 block">TESTIMONIALS</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Loved by Event Planners
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our partners say about pixxel8.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map(({ name, role, content, rating }) => (
            <div
              key={name}
              className="bg-background rounded-2xl p-8 border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">"{content}"</p>
              <div>
                <p className="font-bold text-foreground">{name}</p>
                <p className="text-sm text-muted-foreground">{role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-8 mt-16 pt-16 border-t border-border">
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">500+</p>
            <p className="text-sm text-muted-foreground">Events Served</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">50K+</p>
            <p className="text-sm text-muted-foreground">Photos Printed</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">99%</p>
            <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
