import { Button } from "@/components/ui/button";
import { Download, Chrome, Apple } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in duration-1000">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Meet <span className="bg-gradient-hero bg-clip-text text-transparent">Baap Browser</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Experience the web like never before. Fast, secure, and built for the modern internet.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              className="gap-2 shadow-glow hover:scale-105 transition-transform text-lg px-8 py-6"
            >
              <Download className="w-5 h-5" />
              Download for Windows
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            Available for Windows
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};
