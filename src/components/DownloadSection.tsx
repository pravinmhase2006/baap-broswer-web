import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, MonitorSmartphone, Apple, Chrome } from "lucide-react";

const platforms = [
  {
    name: "Windows",
    icon: MonitorSmartphone,
    version: "Version 2.0.1",
    size: "89 MB",
  },
];

export const DownloadSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Download Baap Browser
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose your platform and start browsing faster today
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {platforms.map((platform, index) => (
            <Card
              key={index}
              className="p-8 text-center space-y-6 hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur"
            >
              <platform.icon className="w-16 h-16 mx-auto text-primary" />
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold">{platform.name}</h3>
                <p className="text-sm text-muted-foreground">{platform.version}</p>
                <p className="text-xs text-muted-foreground">{platform.size}</p>
              </div>
              <Button
                className="w-full gap-2 hover:scale-105 transition-transform"
                size="lg"
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
            </Card>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          By downloading, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </section>
  );
};
