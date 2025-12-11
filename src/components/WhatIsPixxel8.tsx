import { Monitor, Sparkles, Printer, CreditCard } from "lucide-react";

const WhatIsPixxel8 = () => {
  const highlights = [
    { icon: Monitor, label: "Desktop App" },
    { icon: Sparkles, label: "Pixel Filters" },
    { icon: Printer, label: "Instant Prints" },
    { icon: CreditCard, label: "Payments" },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-pixel text-xs text-primary mb-4 block">WHAT IS PIXXEL8?</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Your Complete Photo Booth Solution
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
            pixxel8 is a desktop (Electron) photo booth application built for self-service kiosks 
            and event PCs. It provides webcam capture, pixel-themed photo filters, live layout 
            previews (1, 4, or 8-photo formats), intelligent pose suggestions, on-device payments, 
            and instant printing support. This website explains the app and how it works — to try 
            the software or install it at your venue, please book a demo or contact our team.
          </p>

          {/* Feature highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-3 p-6 bg-background rounded-xl border border-border hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <span className="font-medium text-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsPixxel8;
