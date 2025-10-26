import { Link } from "react-router-dom";
import { ExternalLink, Mail, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const sources = [
    {
      name: "Al Jazeera Investigations",
      url: "#",
    },
    {
      name: "World Health Organization",
      url: "#",
    },
    {
      name: "Amnesty International",
      url: "#",
    },
    {
      name: "Palestinian Ministry of Health",
      url: "#",
    },
    {
      name: "Medical Aid for Palestinians",
      url: "#",
    },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-16">
        {/* CTA Section */}
        <div className="mb-12 rounded-lg border border-blood-red bg-blood-red/5 p-8 text-center md:p-12">
          <h3 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
            Support Documentation Efforts
          </h3>
          <p className="mx-auto mb-6 max-w-2xl text-muted-foreground">
            Help us preserve these stories and continue documenting attacks on healthcare. Every
            contribution helps keep this vital record alive.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/contact">
              <Button
                size="lg"
                className="bg-blood-red hover:bg-blood-red-muted text-white"
              >
                <Mail className="mr-2 h-4 w-4" />
                Contact Us
              </Button>
            </Link>
            <Link to="/submit-documentation">
              <Button variant="outline" size="lg">
                <FileText className="mr-2 h-4 w-4" />
                Submit Documentation
              </Button>
            </Link>
          </div>
        </div>

        {/* Sources Section */}
        <div className="mb-12">
          <h4 className="mb-6 text-center text-xl font-bold text-foreground">
            Data Sources & References
          </h4>
          <div className="flex flex-wrap justify-center gap-4">
            {sources.map((source, index) => (
              <a
                key={index}
                href={source.url}
                className="group flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm text-muted-foreground transition-all hover:border-blood-red hover:text-foreground"
              >
                {source.name}
                <ExternalLink className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
            <div>
              © {new Date().getFullYear()} Healthcare Documentation Project. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors">
                Methodology
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Contributors
              </a>
            </div>
          </div>
          <div className="mt-4 text-center text-xs text-muted-foreground">
            This project is dedicated to preserving truth and honoring those who served humanity.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
