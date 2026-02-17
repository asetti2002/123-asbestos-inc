/* Industrial Modernism: Professional intake form with structured layout */
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    propertyType: "",
    serviceNeeded: "",
    location: "",
    urgency: "",
    description: "",
    contactMethod: "",
    bestTime: "",
    hearAbout: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! We'll contact you within 24 hours.");
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      propertyType: "",
      serviceNeeded: "",
      location: "",
      urgency: "",
      description: "",
      contactMethod: "",
      bestTime: "",
      hearAbout: "",
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6">Get Your Free Quote</h1>
            <p className="text-xl opacity-90 leading-relaxed">
              Fill out the form below and our team will contact you within 24 hours to discuss your environmental consulting needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="font-heading flex items-center gap-2">
                    <Phone className="w-5 h-5 text-accent" />
                    24/7 Emergency Line
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <a href="tel:+15312396678" className="font-mono text-2xl font-bold text-primary hover:text-accent transition-colors">
                    531.239.6678
                  </a>
                  <p className="text-sm text-muted-foreground mt-2">Available around the clock for urgent situations</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="font-heading flex items-center gap-2">
                    <Mail className="w-5 h-5 text-accent" />
                    Email Us
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <a href="mailto:help@go123asbestos.com" className="text-primary hover:text-accent transition-colors">
                    help@go123asbestos.com
                  </a>
                  <p className="text-sm text-muted-foreground mt-2">We respond to all emails within 24 hours</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="font-heading flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-accent" />
                    Service Area
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-medium mb-2">Serving the Midwest Region</p>
                  <p className="text-sm text-muted-foreground">
                    Illinois, Indiana, Iowa, Michigan, Minnesota, Missouri, Ohio, Wisconsin
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 bg-accent text-accent-foreground">
                <CardHeader>
                  <CardTitle className="font-heading flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">Monday - Friday:</span>
                    <span>7:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Saturday:</span>
                    <span>8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Sunday:</span>
                    <span>Emergency Only</span>
                  </div>
                  <p className="pt-2 border-t border-accent-foreground/20 font-medium">24/7 Emergency Service Available</p>
                </CardContent>
              </Card>
            </div>

            {/* Intake Form */}
            <div className="lg:col-span-2">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="font-heading text-3xl">Project Intake Form</CardTitle>
                  <CardDescription>Please provide as much detail as possible to help us serve you better</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Contact Information */}
                    <div className="space-y-4">
                      <h3 className="font-heading font-bold text-xl border-b pb-2">Contact Information</h3>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            placeholder="John Doe"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>

                    {/* Project Details */}
                    <div className="space-y-4">
                      <h3 className="font-heading font-bold text-xl border-b pb-2">Project Details</h3>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="propertyType">Property Type *</Label>
                          <Select value={formData.propertyType} onValueChange={(value) => handleChange("propertyType", value)}>
                            <SelectTrigger id="propertyType">
                              <SelectValue placeholder="Select property type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="residential">Residential</SelectItem>
                              <SelectItem value="commercial">Commercial</SelectItem>
                              <SelectItem value="industrial">Industrial</SelectItem>
                              <SelectItem value="government">Government/Municipal</SelectItem>
                              <SelectItem value="educational">Educational Facility</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="serviceNeeded">Service Needed *</Label>
                          <Select value={formData.serviceNeeded} onValueChange={(value) => handleChange("serviceNeeded", value)}>
                            <SelectTrigger id="serviceNeeded">
                              <SelectValue placeholder="Select service" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="asbestos-testing">Asbestos Testing</SelectItem>
                              <SelectItem value="asbestos-removal">Asbestos Removal</SelectItem>
                              <SelectItem value="asbestos-abatement">Asbestos Abatement</SelectItem>
                              <SelectItem value="mold-remediation">Mold Remediation</SelectItem>
                              <SelectItem value="lead-paint">Lead Paint Removal</SelectItem>
                              <SelectItem value="air-quality">Air Quality Testing</SelectItem>
                              <SelectItem value="site-assessment">Environmental Site Assessment</SelectItem>
                              <SelectItem value="consultation">General Consultation</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="location">Project Location/Address *</Label>
                        <Input
                          id="location"
                          required
                          value={formData.location}
                          onChange={(e) => handleChange("location", e.target.value)}
                          placeholder="City, State or Full Address"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="urgency">Project Urgency *</Label>
                        <Select value={formData.urgency} onValueChange={(value) => handleChange("urgency", value)}>
                          <SelectTrigger id="urgency">
                            <SelectValue placeholder="Select urgency level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="emergency">Emergency (Within 24 hours)</SelectItem>
                            <SelectItem value="urgent">Urgent (Within 1 week)</SelectItem>
                            <SelectItem value="normal">Normal (Within 2-4 weeks)</SelectItem>
                            <SelectItem value="flexible">Flexible (Planning ahead)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Project Description</Label>
                        <Textarea
                          id="description"
                          value={formData.description}
                          onChange={(e) => handleChange("description", e.target.value)}
                          placeholder="Please provide details about your project, concerns, or any specific requirements..."
                          rows={5}
                        />
                      </div>
                    </div>

                    {/* Contact Preferences */}
                    <div className="space-y-4">
                      <h3 className="font-heading font-bold text-xl border-b pb-2">Contact Preferences</h3>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="contactMethod">Preferred Contact Method *</Label>
                          <Select value={formData.contactMethod} onValueChange={(value) => handleChange("contactMethod", value)}>
                            <SelectTrigger id="contactMethod">
                              <SelectValue placeholder="Select method" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="phone">Phone Call</SelectItem>
                              <SelectItem value="email">Email</SelectItem>
                              <SelectItem value="text">Text Message</SelectItem>
                              <SelectItem value="any">Any Method</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="bestTime">Best Time to Contact</Label>
                          <Select value={formData.bestTime} onValueChange={(value) => handleChange("bestTime", value)}>
                            <SelectTrigger id="bestTime">
                              <SelectValue placeholder="Select time" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="morning">Morning (8 AM - 12 PM)</SelectItem>
                              <SelectItem value="afternoon">Afternoon (12 PM - 5 PM)</SelectItem>
                              <SelectItem value="evening">Evening (5 PM - 8 PM)</SelectItem>
                              <SelectItem value="anytime">Anytime</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="hearAbout">How did you hear about us?</Label>
                        <Select value={formData.hearAbout} onValueChange={(value) => handleChange("hearAbout", value)}>
                          <SelectTrigger id="hearAbout">
                            <SelectValue placeholder="Select option" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="google">Google Search</SelectItem>
                            <SelectItem value="referral">Referral from Friend/Colleague</SelectItem>
                            <SelectItem value="social">Social Media</SelectItem>
                            <SelectItem value="previous">Previous Customer</SelectItem>
                            <SelectItem value="contractor">Contractor/Builder Recommendation</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-heading font-bold text-lg">
                        Submit Request
                      </Button>
                      <p className="text-sm text-muted-foreground text-center mt-4">
                        By submitting this form, you agree to be contacted by 123 Asbestos Inc regarding your inquiry.
                      </p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
