import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Stethoscope, Heart, Ambulance, UserRound } from "lucide-react";

interface HealthcareWorker {
  id: number;
  name: string;
  role: "Doctor" | "Nurse" | "Paramedic" | "Administrator";
  specialty?: string;
  hospital: string;
  fate: "Killed" | "Detained" | "Missing";
  date: string;
}

// Static data array - always available
const HEALTHCARE_WORKERS: HealthcareWorker[] = [
  {
    id: 1,
    name: "Dr. Ahmed Al-Kahlot",
    role: "Doctor",
    specialty: "Director, Kamal Adwan Hospital",
    hospital: "Kamal Adwan Hospital",
    fate: "Detained",
    date: "Dec 27, 2023",
  },
  {
    id: 2,
    name: "Dr. Muhammad Abu Salmiya",
    role: "Doctor",
    specialty: "Director, Al-Shifa Hospital",
    hospital: "Al-Shifa Hospital",
    fate: "Detained",
    date: "Nov 23, 2023",
  },
  {
    id: 3,
    name: "Hind Rajab",
    role: "Paramedic",
    specialty: "Emergency Medical Technician",
    hospital: "Palestinian Red Crescent",
    fate: "Killed",
    date: "Jan 29, 2024",
  },
  {
    id: 4,
    name: "Dr. Hammam Alloh",
    role: "Doctor",
    specialty: "Nephrologist",
    hospital: "Al-Shifa Hospital",
    fate: "Killed",
    date: "Nov 21, 2023",
  },
  {
    id: 5,
    name: "Nurse Fatima Hassan",
    role: "Nurse",
    specialty: "ICU Specialist",
    hospital: "Al-Aqsa Hospital",
    fate: "Killed",
    date: "Oct 17, 2023",
  },
  {
    id: 6,
    name: "Dr. Iyad Al-Rantisi",
    role: "Doctor",
    specialty: "Pediatrician",
    hospital: "Rantisi Hospital",
    fate: "Detained",
    date: "Mar 18, 2024",
  },
  {
    id: 7,
    name: "Ahmad Al-Madhoun",
    role: "Paramedic",
    specialty: "Ambulance Driver",
    hospital: "Al-Amal Hospital",
    fate: "Killed",
    date: "Dec 1, 2023",
  },
  {
    id: 8,
    name: "Dr. Yasser Al-Shurfa",
    role: "Doctor",
    specialty: "Surgeon",
    hospital: "Nasser Hospital",
    fate: "Detained",
    date: "Feb 15, 2024",
  },
];

type FilterOption = "All" | "Doctor" | "Nurse" | "Paramedic" | "Administrator";

const FILTER_OPTIONS: FilterOption[] = ["All", "Doctor", "Nurse", "Paramedic", "Administrator"];

const getRoleIcon = (role: string) => {
  switch (role) {
    case "Doctor":
      return <Stethoscope className="h-4 w-4" />;
    case "Nurse":
      return <Heart className="h-4 w-4" />;
    case "Paramedic":
      return <Ambulance className="h-4 w-4" />;
    default:
      return <UserRound className="h-4 w-4" />;
  }
};

const MemorialWall = () => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  // Pure filtering function - always returns a new array
  const getFilteredWorkers = (): HealthcareWorker[] => {
    if (activeFilter === "All") {
      return [...HEALTHCARE_WORKERS];
    }
    return HEALTHCARE_WORKERS.filter((worker) => worker.role === activeFilter);
  };

  const filteredWorkers = getFilteredWorkers();

  const handleFilterChange = (filter: FilterOption) => {
    setActiveFilter(filter);
  };

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            Honoring the Fallen
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Remembering the healthcare workers who gave their lives in service to humanity
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {FILTER_OPTIONS.map((filter) => (
            <button
              key={filter}
              onClick={() => handleFilterChange(filter)}
              className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                activeFilter === filter
                  ? "bg-blood-red text-white shadow-lg shadow-blood-red/30"
                  : "border border-border bg-card text-muted-foreground hover:border-blood-red hover:text-foreground"
              }`}
              aria-label={`Filter by ${filter}`}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Memorial Grid - min-height prevents layout shift */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" style={{ minHeight: "400px" }}>
          {filteredWorkers.map((worker) => (
            <MemorialCard key={worker.id} worker={worker} />
          ))}
        </div>

        {/* Footer Stats */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            {HEALTHCARE_WORKERS.length} healthcare workers documented. Many more remain unnamed.
          </p>
        </div>
      </div>
    </section>
  );
};

interface MemorialCardProps {
  worker: HealthcareWorker;
}

const MemorialCard = ({ worker }: MemorialCardProps) => {
  return (
    <Link to={`/doctor/${worker.id}`} className="block h-full">
      <div
        className="group relative h-full overflow-hidden rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-blood-red hover:shadow-xl hover:shadow-blood-red/10 cursor-pointer animate-fade-in"
      >
        {/* Fate Badge */}
        <div className="absolute right-4 top-4">
          <Badge
            variant={worker.fate === "Killed" ? "destructive" : "secondary"}
            className="text-xs"
          >
            {worker.fate}
          </Badge>
        </div>

        {/* Avatar Placeholder */}
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
          {getRoleIcon(worker.role)}
        </div>

        {/* Worker Info */}
        <h3 className="mb-2 text-xl font-bold text-foreground group-hover:text-blood-red transition-colors">
          {worker.name}
        </h3>

        <div className="mb-3 flex items-center gap-2 text-sm text-blood-red">
          {getRoleIcon(worker.role)}
          <span>{worker.role}</span>
        </div>

        {worker.specialty && (
          <p className="mb-2 text-sm text-muted-foreground">{worker.specialty}</p>
        )}

        <p className="mb-2 text-sm text-muted-foreground">{worker.hospital}</p>

        <div className="mt-4 border-t border-border pt-3">
          <p className="text-xs text-muted-foreground">{worker.date}</p>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-blood-red/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none" />
      </div>
    </Link>
  );
};

export default MemorialWall;
