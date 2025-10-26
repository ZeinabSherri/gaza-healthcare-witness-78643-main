import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Calendar, Users, AlertCircle, Briefcase, Heart, Image as ImageIcon, User, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

// Sample data - in production, this would come from a CSV or database
const doctors = {
  "1": {
    id: "1",
    name: "Dr. Ahmed Al-Kahlout",
    arabicName: "د. أحمد الكحلوت",
    role: "Director of Al-Shifa Hospital",
    specialty: "General Surgery",
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
    hospital: "Al-Shifa Hospital",
    fate: "Detained",
    date: "November 23, 2023",
    location: "Gaza City",
    age: 58,
    gender: "Male",
    yearsOfService: 32,
    biography: "Dr. Ahmed Al-Kahlout dedicated over three decades to serving Gaza's healthcare system. As Director of Al-Shifa Hospital, he led the largest medical facility in Gaza through some of its most challenging periods. Known for his unwavering commitment to his patients, he remained at his post even when evacuation was possible, embodying the spirit of medical duty and humanitarian service.",
    story: "Dr. Ahmed Al-Kahlout was arrested during the siege of Al-Shifa Hospital. As the hospital director, he remained with patients until the end, ensuring their safety despite the deteriorating conditions.",
    familyImpact: "His family was also detained during the raid. His wife and two children were held for questioning for several days. His eldest son, also a medical student, continues to advocate for his father's release and the protection of healthcare workers.",
    timeline: [
      { 
        date: "Oct 7, 2023", 
        stage: "Service",
        event: "Continued treating wounded despite siege",
        icon: "briefcase"
      },
      { 
        date: "Nov 15, 2023", 
        stage: "Siege",
        event: "Al-Shifa Hospital surrounded by forces",
        icon: "alert"
      },
      { 
        date: "Nov 23, 2023", 
        stage: "Arrest",
        event: "Arrested during hospital raid",
        icon: "lock"
      },
      { 
        date: "Present", 
        stage: "Detention",
        event: "Currently detained, whereabouts unknown",
        icon: "clock"
      }
    ],
    testimonies: [
      {
        quote: "Dr. Al-Kahlout refused to leave his patients, even when given the chance to evacuate. His dedication was unmatched.",
        source: "Dr. Mahmoud Hassan",
        relation: "Colleague"
      },
      {
        quote: "He always put patients first. Even in the darkest hours, he brought hope to everyone around him.",
        source: "Nurse Fatima Ahmad",
        relation: "Staff Member"
      }
    ],
    media: [
      { url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400", caption: "Dr. Al-Kahlout at work" },
      { url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400", caption: "Al-Shifa Hospital" },
      { url: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=400", caption: "Medical team" }
    ]
  }
};

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctors[id as keyof typeof doctors];
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center">
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-2xl font-semibold mb-2">Profile Not Found</h2>
          <p className="text-muted-foreground mb-4">The healthcare worker profile you're looking for doesn't exist.</p>
          <Link to="/">
            <Button>Return Home</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Memorial Wall
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Header */}
            <Card className="p-8 bg-gradient-to-br from-card to-card/50 border-2 border-primary/20">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <img
                  src={doctor.photo}
                  alt={doctor.name}
                  className="w-48 h-48 rounded-lg object-cover border-4 border-primary/30 shadow-2xl"
                />
                <div className="flex-1 animate-fade-in">
                  <h1 className="text-4xl font-bold mb-2 text-foreground">{doctor.name}</h1>
                  <p className="text-2xl text-muted-foreground mb-4 font-arabic">{doctor.arabicName}</p>
                  
                  <div className="flex flex-wrap gap-3 mb-6">
                    <Badge variant="outline" className="text-base px-4 py-2">
                      <Briefcase className="w-4 h-4 mr-2" />
                      {doctor.role}
                    </Badge>
                    <Badge variant="outline" className="text-base px-4 py-2">
                      <MapPin className="w-4 h-4 mr-2" />
                      {doctor.hospital}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span className="text-foreground">{doctor.date}</span>
                  </div>

                  <Badge 
                    variant="destructive" 
                    className="text-base px-6 py-2 bg-destructive/20 text-destructive border-2 border-destructive/40"
                  >
                    Status: {doctor.fate}
                  </Badge>
                </div>
              </div>
            </Card>

            {/* Biography */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
                <Heart className="w-6 h-6 text-primary" />
                Biography & Summary
              </h2>
              <p className="text-foreground leading-relaxed text-lg">{doctor.biography}</p>
            </Card>

            {/* Timeline of Events */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Timeline of Events</h2>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border"></div>
                <div className="space-y-8">
                  {doctor.timeline.map((item, index) => (
                    <div key={index} className="relative flex gap-6 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                      <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-primary border-4 border-background shadow-lg">
                        <div className="w-2 h-2 rounded-full bg-background"></div>
                      </div>
                      <div className="flex-1 pb-8">
                        <Badge variant="outline" className="mb-2">{item.stage}</Badge>
                        <p className="font-semibold text-primary mb-1">{item.date}</p>
                        <p className="text-foreground">{item.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Family & Personal Story */}
            {doctor.familyImpact && (
              <Card className="p-6 bg-muted/30 border-l-4 border-primary">
                <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
                  <Users className="w-6 h-6 text-primary" />
                  Impact on Family
                </h2>
                <p className="text-foreground leading-relaxed text-lg">{doctor.familyImpact}</p>
              </Card>
            )}

            {/* Testimonies */}
            {doctor.testimonies && doctor.testimonies.length > 0 && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 text-foreground">Testimonies & Witnesses</h2>
                <div className="space-y-6">
                  {doctor.testimonies.map((testimony, index) => (
                    <div 
                      key={index} 
                      className="relative p-6 bg-muted/20 rounded-lg border-l-4 border-primary animate-fade-in"
                      style={{ animationDelay: `${index * 150}ms` }}
                    >
                      <blockquote className="italic text-foreground text-lg mb-4">
                        "{testimony.quote}"
                      </blockquote>
                      <div className="flex items-center gap-2 text-sm">
                        <User className="w-4 h-4 text-primary" />
                        <footer className="text-muted-foreground">
                          <strong className="text-foreground">{testimony.source}</strong>
                          {testimony.relation && ` • ${testimony.relation}`}
                        </footer>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Media Gallery */}
            {doctor.media && doctor.media.length > 0 && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
                  <ImageIcon className="w-6 h-6 text-primary" />
                  Media Gallery
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {doctor.media.map((item, index) => (
                    <div 
                      key={index}
                      className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer border border-border hover:border-primary transition-all duration-300"
                      onClick={() => setSelectedImage(item.url)}
                    >
                      <img 
                        src={item.url} 
                        alt={item.caption}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar - Quick Facts */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 bg-card/80 backdrop-blur-sm">
              <h2 className="text-xl font-bold mb-6 text-foreground border-b border-border pb-3">Quick Facts</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Age</p>
                    <p className="text-foreground font-semibold">{doctor.age} years</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Gender</p>
                    <p className="text-foreground font-semibold">{doctor.gender}</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="text-foreground font-semibold">{doctor.location}</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <Briefcase className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Specialty</p>
                    <p className="text-foreground font-semibold">{doctor.specialty}</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Years of Service</p>
                    <p className="text-foreground font-semibold">{doctor.yearsOfService} years</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">Incident Date</p>
                    <p className="text-foreground font-semibold">{doctor.date}</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Lightbox for Media Gallery */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full">
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 text-white hover:bg-white/20"
              onClick={() => setSelectedImage(null)}
            >
              Close
            </Button>
            <img 
              src={selectedImage} 
              alt="Enlarged view"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </main>
  );
};

export default DoctorProfile;
