import { Eye, Lightbulb, Palette, Printer, Settings } from "lucide-react";
import photoStrip from "@/assets/photo-strip.png";

const Features = () => {
  const features = [
    {
      icon: Eye,
      title: "Visual Layout Previews",
      description: "Live mockups show exactly how prints will look for 1 / 4 / 8 photo options.",
    },
    {
      icon: Lightbulb,
      title: "Pose Suggestion System",
      description: "Dynamic text + icon prompts tailored to layout and group size (optional toggle).",
    },
    {
      icon: Palette,
      title: "Pixel-Themed Filters",
      description: "Retro pixel-art effects with print-quality rendering for unique keepsakes.",
    },
    {
      icon: Printer,
      title: "Instant Printing & Payments",
      description: "Integrates with local print drivers and supports on-device payment workflows.",
    },
    {
      icon: Settings,
      title: "Operator Tools",
      description: "White-label options, hardware compatibility notes, settings for retakes, and print format config.",
    },
  ];

  return (
    <section id="features" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="font-pixel text-xs text-primary mb-4 block">CORE FEATURES</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Everything You Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed for seamless photo booth experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Features list */}
          <div className="space-y-6">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex gap-4 p-6 bg-card rounded-xl border border-border hover:border-primary/50 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1">{title}</h3>
                  <p className="text-muted-foreground">{description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Feature image */}
          <div className="relative">
            <img
              src={photoStrip}
              alt="Printed photo strip with pixel border"
              className="w-full max-w-md mx-auto rounded-2xl shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/30 rounded-full blur-3xl" aria-hidden="true" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
