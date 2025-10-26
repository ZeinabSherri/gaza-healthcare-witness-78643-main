import { useEffect, useRef, useState } from "react";
import { Calendar, MapPin, Users } from "lucide-react";

interface TimelineEvent {
  date: string;
  title: string;
  location: string;
  casualties?: string;
  description: string;
}

const events: TimelineEvent[] = [
  {
    date: "Oct 7, 2023",
    title: "Beginning of the Assault",
    location: "Gaza Strip",
    casualties: "Initial healthcare facilities targeted",
    description:
      "The systematic targeting of Gaza's healthcare infrastructure begins with attacks on multiple medical facilities across the strip.",
  },
  {
    date: "Oct 15, 2023",
    title: "Al-Shifa Hospital Siege Begins",
    location: "Gaza City",
    casualties: "Multiple staff and patients affected",
    description:
      "Israeli forces begin siege operations around Gaza's largest medical complex, cutting off electricity, water, and medical supplies.",
  },
  {
    date: "Nov 11, 2023",
    title: "Al-Shifa Hospital Raided",
    location: "Gaza City",
    casualties: "Hundreds detained, multiple casualties",
    description:
      "Israeli forces storm Al-Shifa Hospital, detaining medical staff and patients. The facility is rendered non-operational.",
  },
  {
    date: "Dec 18, 2023",
    title: "Kamal Adwan Hospital Attacked",
    location: "Northern Gaza",
    casualties: "Staff members killed, facility severely damaged",
    description:
      "Repeated strikes on Kamal Adwan Hospital destroy critical infrastructure including oxygen stations and operating rooms.",
  },
  {
    date: "Jan 22, 2024",
    title: "Nasser Hospital Besieged",
    location: "Khan Younis",
    casualties: "Patients and staff trapped inside",
    description:
      "Israeli forces surround Nasser Hospital, the last major functioning hospital in southern Gaza, trapping patients and medical staff.",
  },
  {
    date: "Mar 18, 2024",
    title: "Second Al-Shifa Raid",
    location: "Gaza City",
    casualties: "Over 200 killed, mass detentions",
    description:
      "Israeli forces launch a second devastating raid on Al-Shifa Hospital, resulting in widespread casualties and the complete destruction of remaining facilities.",
  },
];

const Timeline = () => {
  return (
    <section className="bg-deep-charcoal py-20">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            Chronology of Attacks
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A timeline documenting the systematic targeting of Gaza's healthcare infrastructure
          </p>
        </div>

        <div className="relative mx-auto max-w-5xl">
          {/* Timeline Line */}
          <div className="absolute left-4 top-0 h-full w-0.5 bg-blood-red/30 md:left-1/2" />

          {/* Timeline Events */}
          <div className="space-y-12">
            {events.map((event, index) => (
              <TimelineItem key={index} event={event} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
}

const TimelineItem = ({ event, index }: TimelineItemProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
    };
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div
      ref={itemRef}
      className={`relative flex items-center transition-all duration-700 ${
        isVisible ? "translate-x-0 opacity-100" : isEven ? "-translate-x-10 opacity-0" : "translate-x-10 opacity-0"
      }`}
    >
      {/* Mobile Layout */}
      <div className="ml-12 md:hidden">
        <TimelineCard event={event} />
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex md:w-full md:items-center">
        {isEven ? (
          <>
            <div className="w-1/2 pr-12 text-right">
              <TimelineCard event={event} />
            </div>
            <div className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full bg-blood-red">
              <div className="h-2 w-2 animate-pulse-subtle rounded-full bg-white" />
            </div>
            <div className="w-1/2 pl-12" />
          </>
        ) : (
          <>
            <div className="w-1/2 pr-12" />
            <div className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full bg-blood-red">
              <div className="h-2 w-2 animate-pulse-subtle rounded-full bg-white" />
            </div>
            <div className="w-1/2 pl-12">
              <TimelineCard event={event} />
            </div>
          </>
        )}
      </div>

      {/* Mobile Timeline Dot */}
      <div className="absolute left-4 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-blood-red md:hidden">
        <div className="h-2 w-2 animate-pulse-subtle rounded-full bg-white" />
      </div>
    </div>
  );
};

interface TimelineCardProps {
  event: TimelineEvent;
}

const TimelineCard = ({ event }: TimelineCardProps) => {
  return (
    <div className="group rounded-lg border border-border bg-card p-6 transition-all hover:border-blood-red hover:shadow-lg hover:shadow-blood-red/10">
      <div className="mb-3 flex items-center gap-2 text-sm text-blood-red">
        <Calendar className="h-4 w-4" />
        <span className="font-semibold">{event.date}</span>
      </div>

      <h3 className="mb-3 text-xl font-bold text-foreground">{event.title}</h3>

      <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
        <MapPin className="h-4 w-4" />
        <span>{event.location}</span>
      </div>

      {event.casualties && (
        <div className="mb-3 flex items-center gap-2 text-sm text-blood-red">
          <Users className="h-4 w-4" />
          <span>{event.casualties}</span>
        </div>
      )}

      <p className="text-sm leading-relaxed text-muted-foreground">{event.description}</p>
    </div>
  );
};

export default Timeline;
