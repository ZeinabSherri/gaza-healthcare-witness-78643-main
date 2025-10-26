import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/gaza-hero.jpg";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Gaza healthcare crisis"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-charcoal/80 via-deep-charcoal/60 to-deep-charcoal" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <div
          className={`max-w-5xl space-y-8 transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h1 className="text-5xl font-bold leading-tight text-foreground md:text-7xl">
            Attacks on Healthcare
            <br />
            <span className="text-blood-red">Across the Gaza Strip</span>
          </h1>

          <p className="mx-auto max-w-3xl text-lg text-muted-foreground md:text-xl">
            An interactive documentation of the systematic collapse of Gaza's healthcare system,
            preserving the stories of those who dedicated their lives to saving others.
          </p>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-6 pt-8 md:grid-cols-4 md:gap-8">
            <StatCard
              number="36"
              label="Hospitals Damaged or Destroyed"
              delay={200}
            />
            <StatCard
              number="1,049"
              label="Healthcare Workers Killed"
              delay={400}
            />
            <StatCard
              number="310"
              label="Healthcare Workers Detained"
              delay={600}
            />
            <StatCard
              number="162"
              label="Ambulances Destroyed"
              delay={800}
            />
          </div>

          <Button
            onClick={scrollToContent}
            variant="outline"
            size="lg"
            className="mt-8 border-blood-red bg-transparent text-blood-red hover:bg-blood-red hover:text-white"
          >
            Explore the Documentation
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce">
          <ChevronDown className="h-8 w-8 text-blood-red" />
        </div>
      </div>
    </section>
  );
};

interface StatCardProps {
  number: string;
  label: string;
  delay: number;
}

const StatCard = ({ number, label, delay }: StatCardProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`space-y-2 transition-all duration-700 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="text-4xl font-bold text-blood-red md:text-5xl">{number}</div>
      <div className="text-sm text-muted-foreground md:text-base">{label}</div>
    </div>
  );
};

export default Hero;
