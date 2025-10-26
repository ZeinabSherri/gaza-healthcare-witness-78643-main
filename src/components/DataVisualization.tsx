import { useEffect, useRef, useState } from "react";
import { Building2, Bed, Users, Activity } from "lucide-react";

interface HospitalStats {
  total: number;
  destroyed: number;
  partiallyFunctional: number;
  nonFunctional: number;
}

const DataVisualization = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const hospitalStats: HospitalStats = {
    total: 36,
    destroyed: 19,
    partiallyFunctional: 12,
    nonFunctional: 5,
  };

  return (
    <section ref={sectionRef} className="bg-card py-20">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            Gaza's Healthcare Network
            <br />
            <span className="text-blood-red">Before the War</span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            A comprehensive healthcare infrastructure that once served 2.3 million people,
            now systematically destroyed
          </p>
        </div>

        {/* Hospital Categories */}
        <div className="mx-auto mb-16 max-w-4xl">
          <div className="grid gap-6 md:grid-cols-3">
            <CategoryCard
              title="Governmental Hospitals"
              count="13"
              description="Run by Ministry of Health"
              isVisible={isVisible}
              delay={100}
            />
            <CategoryCard
              title="UNRWA Facilities"
              count="18"
              description="Primary healthcare centers"
              isVisible={isVisible}
              delay={200}
            />
            <CategoryCard
              title="Private Hospitals"
              count="5"
              description="NGO and private sector"
              isVisible={isVisible}
              delay={300}
            />
          </div>
        </div>

        {/* Infrastructure Stats */}
        <div className="mx-auto mb-16 max-w-6xl">
          <h3 className="mb-8 text-center text-2xl font-bold text-foreground">
            Pre-War Medical Capacity
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={<Bed className="h-6 w-6" />}
              value="3,500"
              label="Hospital Beds"
              isVisible={isVisible}
              delay={400}
            />
            <StatCard
              icon={<Activity className="h-6 w-6" />}
              value="200"
              label="ICU Beds"
              isVisible={isVisible}
              delay={500}
            />
            <StatCard
              icon={<Users className="h-6 w-6" />}
              value="15,000"
              label="Healthcare Workers"
              isVisible={isVisible}
              delay={600}
            />
            <StatCard
              icon={<Building2 className="h-6 w-6" />}
              value="400"
              label="Medical Clinics"
              isVisible={isVisible}
              delay={700}
            />
          </div>
        </div>

        {/* Destruction Visualization */}
        <div className="mx-auto max-w-4xl">
          <h3 className="mb-8 text-center text-2xl font-bold text-foreground">
            Current Status of Hospitals
          </h3>

          <div className="rounded-lg border border-border bg-secondary p-8">
            <div className="mb-8 space-y-4">
              <ProgressBar
                label="Completely Destroyed"
                value={hospitalStats.destroyed}
                total={hospitalStats.total}
                color="bg-blood-red"
                isVisible={isVisible}
                delay={800}
              />
              <ProgressBar
                label="Non-Functional"
                value={hospitalStats.nonFunctional}
                total={hospitalStats.total}
                color="bg-destructive"
                isVisible={isVisible}
                delay={900}
              />
              <ProgressBar
                label="Partially Functional"
                value={hospitalStats.partiallyFunctional}
                total={hospitalStats.total}
                color="bg-yellow-600"
                isVisible={isVisible}
                delay={1000}
              />
            </div>

            <div className="border-t border-border pt-6 text-center">
              <p className="text-2xl font-bold text-blood-red">
                {Math.round((hospitalStats.destroyed / hospitalStats.total) * 100)}%
              </p>
              <p className="text-sm text-muted-foreground">
                of Gaza's hospitals have been completely destroyed
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface CategoryCardProps {
  title: string;
  count: string;
  description: string;
  isVisible: boolean;
  delay: number;
}

const CategoryCard = ({ title, count, description, isVisible, delay }: CategoryCardProps) => {
  return (
    <div
      className={`rounded-lg border border-border bg-background p-6 text-center transition-all duration-700 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="mb-2 text-3xl font-bold text-blood-red">{count}</div>
      <div className="mb-1 text-lg font-semibold text-foreground">{title}</div>
      <div className="text-sm text-muted-foreground">{description}</div>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  isVisible: boolean;
  delay: number;
}

const StatCard = ({ icon, value, label, isVisible, delay }: StatCardProps) => {
  return (
    <div
      className={`rounded-lg border border-border bg-background p-6 text-center transition-all duration-700 ${
        isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="mb-3 flex justify-center text-blood-red">{icon}</div>
      <div className="mb-2 text-3xl font-bold text-foreground">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
};

interface ProgressBarProps {
  label: string;
  value: number;
  total: number;
  color: string;
  isVisible: boolean;
  delay: number;
}

const ProgressBar = ({ label, value, total, color, isVisible, delay }: ProgressBarProps) => {
  const percentage = (value / total) * 100;

  return (
    <div
      className={`transition-all duration-700 ${
        isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-foreground">{label}</span>
        <span className="font-semibold text-foreground">
          {value} / {total}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full ${color} transition-all duration-1000 ease-out`}
          style={{
            width: isVisible ? `${percentage}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
};

export default DataVisualization;
