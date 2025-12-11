import { Button } from "@/components/ui/button";
import { Check, User, Users, PartyPopper } from "lucide-react";

const Packages = () => {
  const packages = [
    {
      name: "Single",
      photos: "1 Photo",
      icon: User,
      description: "Quick portrait for IDs and single keepsakes.",
      features: ["Perfect for solo shots", "ID-ready format", "Quick turnaround"],
      popular: false,
    },
    {
      name: "Mini Strip",
      photos: "4 Photos",
      icon: Users,
      description: "Classic vertical strip for friends & couples.",
      features: ["Traditional photo strip", "Great for couples", "Multiple poses", "Most popular choice"],
      popular: true,
    },
    {
      name: "Party Pack",
      photos: "8 Photos",
      icon: PartyPopper,
      description: "Extended sessions for groups and events.",
      features: ["Extended session time", "Perfect for groups", "Maximum variety", "Best value"],
      popular: false,
    },
  ];

  return (
    <section id="packages" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="font-pixel text-xs text-primary mb-4 block">PACKAGES</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Choose Your Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From quick portraits to full party packs — we have the perfect option for every occasion.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map(({ name, photos, icon: Icon, description, features, popular }) => (
            <div
              key={name}
              className={`relative bg-background rounded-2xl p-8 border-2 transition-all duration-300 hover:shadow-xl ${
                popular ? "border-primary shadow-lg scale-105" : "border-border hover:border-primary/50"
              }`}
            >
              {popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 font-pixel text-xs bg-primary text-primary-foreground px-4 py-1 rounded-full">
                  POPULAR
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`w-16 h-16 rounded-xl mx-auto mb-4 flex items-center justify-center ${
                  popular ? "bg-primary/20" : "bg-primary/10"
                }`}>
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-1">{name}</h3>
                <p className="font-pixel text-sm text-accent">{photos}</p>
              </div>

              <p className="text-muted-foreground text-center mb-6">{description}</p>

              <ul className="space-y-3 mb-8">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">Contact for pricing</p>
                <Button variant={popular ? "hero" : "outline"} className="w-full" asChild>
                  <a href="#contact">Get Quote</a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
