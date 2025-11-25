import { Shield, Zap, Lock, Globe, Palette, CloudDownload } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance for instant page loads and smooth browsing experience.",
  },
  {
    icon: Shield,
    title: "Enhanced Security",
    description: "Built-in protection against trackers, malware, and malicious websites.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "Browse privately with advanced tracking protection and data encryption.",
  },
  {
    icon: Globe,
    title: "Universal Compatibility",
    description: "Works seamlessly with all your favorite websites and web apps.",
  },
  {
    icon: Palette,
    title: "Customizable",
    description: "Personalize your browsing experience with themes and extensions.",
  },
  {
    icon: CloudDownload,
    title: "Cloud Sync",
    description: "Sync your bookmarks, history, and preferences across all devices.",
  },
];

export const Features = () => {
  return (
    <section className="py-24 bg-gradient-feature">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Why Choose Baap Browser?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Packed with features designed to enhance your browsing experience
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur"
            >
              <feature.icon className="w-12 h-12 mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
