import { Link } from "react-router-dom";
import { ArrowLeft, Upload, FileText, Image, Video, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { useState } from "react";

const SubmitDocumentation = () => {
  const [formData, setFormData] = useState({
    submitterName: "",
    submitterEmail: "",
    submitterOrganization: "",
    incidentDate: "",
    location: "",
    victimName: "",
    victimRole: "",
    hospital: "",
    description: "",
    agreeTOS: false
  });
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreeTOS) {
      toast.error("Please agree to the terms before submitting");
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast.success("Documentation submitted successfully", {
      description: "Thank you for contributing to this important record."
    });

    // Reset form
    setFormData({
      submitterName: "",
      submitterEmail: "",
      submitterOrganization: "",
      incidentDate: "",
      location: "",
      victimName: "",
      victimRole: "",
      hospital: "",
      description: "",
      agreeTOS: false
    });
    setFiles([]);
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Submit Documentation</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Help us preserve the truth by submitting documents, testimonies, photos, or videos 
              related to attacks on healthcare workers and facilities in Gaza.
            </p>
          </div>

          {/* Important Notice */}
          <Card className="p-6 mb-8 bg-primary/5 border-primary/20">
            <div className="flex gap-4">
              <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2 text-foreground">Important Information</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• All submissions are reviewed and verified before publication</li>
                  <li>• Your contact information will remain confidential</li>
                  <li>• Submissions may be redacted to protect identities</li>
                  <li>• Accepted file types: PDF, DOC, JPG, PNG, MP4 (max 50MB each)</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Submission Form */}
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Submitter Information */}
              <div>
                <h2 className="text-2xl font-bold mb-4 text-foreground">Your Information</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="submitterName">Your Name *</Label>
                    <Input
                      id="submitterName"
                      name="submitterName"
                      value={formData.submitterName}
                      onChange={handleChange}
                      required
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="submitterEmail">Email Address *</Label>
                    <Input
                      id="submitterEmail"
                      name="submitterEmail"
                      type="email"
                      value={formData.submitterEmail}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="submitterOrganization">Organization (Optional)</Label>
                    <Input
                      id="submitterOrganization"
                      name="submitterOrganization"
                      value={formData.submitterOrganization}
                      onChange={handleChange}
                      placeholder="If applicable"
                    />
                  </div>
                </div>
              </div>

              {/* Incident Details */}
              <div>
                <h2 className="text-2xl font-bold mb-4 text-foreground">Incident Details</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="incidentDate">Date of Incident *</Label>
                    <Input
                      id="incidentDate"
                      name="incidentDate"
                      type="date"
                      value={formData.incidentDate}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      placeholder="City, area, or hospital"
                    />
                  </div>
                  <div>
                    <Label htmlFor="victimName">Healthcare Worker Name</Label>
                    <Input
                      id="victimName"
                      name="victimName"
                      value={formData.victimName}
                      onChange={handleChange}
                      placeholder="If known"
                    />
                  </div>
                  <div>
                    <Label htmlFor="victimRole">Role/Specialty</Label>
                    <Input
                      id="victimRole"
                      name="victimRole"
                      value={formData.victimRole}
                      onChange={handleChange}
                      placeholder="Doctor, nurse, paramedic, etc."
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="hospital">Hospital/Facility</Label>
                    <Input
                      id="hospital"
                      name="hospital"
                      value={formData.hospital}
                      onChange={handleChange}
                      placeholder="Name of healthcare facility"
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Detailed Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={8}
                  placeholder="Provide as much detail as possible about the incident, including what happened, who was involved, and any other relevant context..."
                />
              </div>

              {/* File Upload */}
              <div>
                <Label htmlFor="files">Supporting Documents/Media</Label>
                <div className="mt-2 flex items-center gap-2">
                  <Input
                    id="files"
                    name="files"
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.mp4,.mov"
                    className="flex-1"
                  />
                  <Upload className="w-5 h-5 text-muted-foreground" />
                </div>
                {files.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {files.map((file, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                        {file.type.includes('image') ? <Image className="w-4 h-4" /> :
                         file.type.includes('video') ? <Video className="w-4 h-4" /> :
                         <FileText className="w-4 h-4" />}
                        <span>{file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                <Checkbox
                  id="agreeTOS"
                  checked={formData.agreeTOS}
                  onCheckedChange={(checked) => 
                    setFormData(prev => ({ ...prev, agreeTOS: checked as boolean }))
                  }
                />
                <Label htmlFor="agreeTOS" className="text-sm leading-relaxed cursor-pointer">
                  I confirm that the information provided is accurate to the best of my knowledge. 
                  I understand that my contact information will be kept confidential and that 
                  submitted materials may be used for documentation and advocacy purposes.
                </Label>
              </div>

              {/* Submit Button */}
              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Documentation"}
              </Button>
            </form>
          </Card>

          {/* Additional Information */}
          <Card className="mt-8 p-6 bg-muted/50">
            <h3 className="font-semibold text-lg mb-3 text-foreground">Questions?</h3>
            <p className="text-muted-foreground mb-4">
              If you have questions about the submission process or need assistance, 
              please don't hesitate to contact us.
            </p>
            <Link to="/contact">
              <Button variant="outline">Contact Us</Button>
            </Link>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default SubmitDocumentation;
