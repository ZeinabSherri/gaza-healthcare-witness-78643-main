import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Story {
  id: number;
  quote: string;
  author: string;
  role: string;
  context: string;
}

const stories: Story[] = [
  {
    id: 1,
    quote:
      "We operated without anesthesia. Children screamed. We had to choose who would live and who would die. This is not medicine—this is survival.",
    author: "Dr. Khaled Al-Serr",
    role: "Surgeon, Nasser Hospital",
    context: "Testimony from December 2023",
  },
  {
    id: 2,
    quote:
      "I watched them arrest my colleagues one by one. They stripped them, humiliated them. These are people who dedicated their lives to saving others.",
    author: "Nurse Maryam Abu Safiya",
    role: "Emergency Room Nurse",
    context: "Witness account from Al-Shifa Hospital raid",
  },
  {
    id: 3,
    quote:
      "The ambulance was clearly marked. We were transporting a pregnant woman. They shot at us anyway. My partner died in my arms.",
    author: "Ahmad Darwish",
    role: "Paramedic, Palestinian Red Crescent",
    context: "Survivor testimony, January 2024",
  },
  {
    id: 4,
    quote:
      "Children arrive with burns covering 70% of their bodies. We have no skin grafts, no proper pain medication. We can only hold their hands as they cry.",
    author: "Dr. Fadel Naim",
    role: "Pediatric Surgeon",
    context: "Interview from field hospital, February 2024",
  },
];

const StoriesCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      nextStory();
    }, 8000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const nextStory = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % stories.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const prevStory = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const currentStory = stories[currentIndex];

  return (
    <section className="bg-deep-charcoal py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            Stories That Must Be Told
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            First-hand testimonies from healthcare workers on the ground
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-lg border border-border bg-card p-8 shadow-2xl shadow-blood-red/5 md:p-12">
            {/* Quote Icon */}
            <Quote className="absolute left-8 top-8 h-12 w-12 text-blood-red/20" />

            {/* Story Content */}
            <div
              className={`relative z-10 transition-all duration-600 ${
                isAnimating ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100"
              }`}
            >
              <blockquote className="mb-8 text-xl leading-relaxed text-foreground md:text-2xl">
                "{currentStory.quote}"
              </blockquote>

              <div className="space-y-1 border-l-4 border-blood-red pl-4">
                <div className="font-bold text-foreground">{currentStory.author}</div>
                <div className="text-sm text-blood-red">{currentStory.role}</div>
                <div className="text-xs text-muted-foreground">{currentStory.context}</div>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="outline"
                size="icon"
                onClick={prevStory}
                disabled={isAnimating}
                className="border-blood-red hover:bg-blood-red hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              {/* Progress Dots */}
              <div className="flex gap-2">
                {stories.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      if (!isAnimating) {
                        setIsAnimating(true);
                        setCurrentIndex(index);
                        setTimeout(() => setIsAnimating(false), 600);
                      }
                    }}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-8 bg-blood-red"
                        : "w-2 bg-muted hover:bg-muted-foreground"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextStory}
                disabled={isAnimating}
                className="border-blood-red hover:bg-blood-red hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoriesCarousel;
