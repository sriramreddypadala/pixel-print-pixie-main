import { LayoutGrid, UserCheck, CreditCard, Printer } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      step: 1,
      icon: LayoutGrid,
      title: "Choose a Package",
      description: "Select 1, 4, or 8-photo layout and preview the final print.",
    },
    {
      step: 2,
      icon: UserCheck,
      title: "Follow Pose Prompts",
      description: "Live suggestions guide guests to the best shots.",
    },
    {
      step: 3,
      icon: CreditCard,
      title: "Pay & Confirm",
      description: "Secure on-device payments and review shots before printing.",
    },
    {
      step: 4,
      icon: Printer,
      title: "Print & Keep",
      description: "Instant physical prints delivered from your kiosk printer.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="font-pixel text-xs text-primary mb-4 block">HOW IT WORKS</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Four Simple Steps
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From choosing your layout to holding your printed photos — it only takes a moment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map(({ step, icon: Icon, title, description }) => (
            <div
              key={step}
              className="relative group"
            >
              {/* Connector line for desktop */}
              {step < 4 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-border" aria-hidden="true" />
              )}
              
              <div className="relative bg-card rounded-2xl p-8 border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                {/* Step number */}
                <div className="absolute -top-4 left-8 font-pixel text-xs bg-accent text-accent-foreground px-3 py-1 rounded-full">
                  0{step}
                </div>
                
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
                <p className="text-muted-foreground">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
