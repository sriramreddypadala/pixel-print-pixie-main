import { Cpu, CreditCard, Zap, Brush } from "lucide-react";

const Benefits = () => {
  const benefits = [
    {
      icon: Cpu,
      title: "Hardware Compatible",
      description: "Works with popular thermal and dye-sublimation printers. Runs on standard PCs and kiosk hardware.",
    },
    {
      icon: CreditCard,
      title: "Payment Ready",
      description: "Integrated payment support for Razorpay and Stripe. Accept payments directly at the kiosk.",
    },
    {
      icon: Zap,
      title: "Quick Setup",
      description: "Get up and running in minutes. Our team guides you through installation and configuration.",
    },
    {
      icon: Brush,
      title: "White-Label Options",
      description: "Customize branding, colors, and layouts to match your venue or event theme.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="font-pixel text-xs text-primary mb-4 block">FOR OPERATORS</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Built for Your Business
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything operators need to run a successful photo booth experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="text-center p-8 bg-card rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
              <p className="text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
