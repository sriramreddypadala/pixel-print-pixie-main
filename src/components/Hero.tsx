import { Button } from "@/components/ui/button";
import { Camera, Printer } from "lucide-react";
import heroKiosk from "@/assets/hero-kiosk.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen gradient-hero pt-20 md:pt-24 overflow-hidden">
      {/* Decorative pixel elements */}
      <div className="absolute top-32 left-10 w-4 h-4 bg-accent animate-pixel-pulse" aria-hidden="true" />
      <div className="absolute top-48 right-20 w-3 h-3 bg-primary animate-pixel-pulse delay-300" aria-hidden="true" />
      <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-secondary animate-pixel-pulse delay-700" aria-hidden="true" />

      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-full mb-6">
              <Camera className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Self-Service Photo Booth</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Capture, Pixelate, Print —{" "}
              <span className="font-pixel text-3xl md:text-4xl lg:text-5xl text-primary">
                Meet pixxel8
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8">
              An Electron-based self-service photo booth app with a pixel-art aesthetic. 
              Snap with a webcam, preview layouts (1 / 4 / 8), get pose suggestions, pay, 
              and print physical photos — all explained here.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="xl" asChild>
                <a href="#contact" className="gap-3">
                  <Camera className="w-5 h-5" />
                  Book a Demo
                </a>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <a href="#packages" className="gap-3">
                  <Printer className="w-5 h-5" />
                  View Packages
                </a>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 justify-center lg:justify-start mt-10 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span>Easy Setup</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span>Instant Prints</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span>Payment Ready</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in">
            <div className="relative z-10">
              <img
                src={heroKiosk}
                alt="pixxel8 kiosk showing 4-photo pixel strip preview in a modern mall setting"
                className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl animate-float"
              />
            </div>
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/20 rounded-3xl -rotate-3 scale-105" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
