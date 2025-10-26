import Hero from "@/components/Hero";
import DataVisualization from "@/components/DataVisualization";
import Timeline from "@/components/Timeline";
import MemorialWall from "@/components/MemorialWall";
import StoriesCarousel from "@/components/StoriesCarousel";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen overflow-hidden">
      <Hero />
      <DataVisualization />
      <Timeline />
      <MemorialWall />
      <StoriesCarousel />
      <Footer />
    </main>
  );
};

export default Index;
