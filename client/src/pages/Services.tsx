/* Industrial Modernism: Service cards with hexagonal accents and structured layout */
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, CheckCircle2, FileText, Phone, Shield, TestTube } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      icon: TestTube,
      title: "Asbestos Testing & Inspection",
      description: "Comprehensive testing and laboratory analysis to identify asbestos-containing materials in your property.",
      features: [
        "EPA-certified inspectors",
        "NIST-accredited laboratory analysis",
        "Detailed written reports within 48 hours",
        "Pre-renovation/demolition surveys",
        "Air monitoring and clearance testing",
      ],
      process: "Our certified inspectors collect samples from suspected materials, which are analyzed in our accredited laboratory. You receive a comprehensive report with recommendations.",
    },
    {
      icon: Shield,
      title: "Asbestos Removal",
      description: "Safe, compliant removal of asbestos materials by fully trained and certified professionals.",
      features: [
        "Licensed asbestos contractors",
        "Negative air pressure containment",
        "HEPA filtration systems",
        "Proper disposal at approved facilities",
        "Post-removal air quality verification",
      ],
      process: "We establish containment areas, use specialized equipment to safely remove asbestos materials, and conduct thorough cleanup with air quality testing to ensure safety.",
    },
    {
      icon: AlertTriangle,
      title: "Asbestos Abatement",
      description: "Complete abatement services following all federal, state, and local regulations.",
      features: [
        "Full regulatory compliance",
        "Project design and planning",
        "Worker and area protection",
        "Waste transportation and disposal",
        "Final clearance certification",
      ],
      process: "Our team develops a comprehensive abatement plan, implements all safety protocols, removes or encapsulates asbestos materials, and provides certification upon completion.",
    },
    {
      icon: TestTube,
      title: "Mold Remediation",
      description: "Professional mold inspection, testing, and complete remediation services.",
      features: [
        "Moisture source identification",
        "Mold species identification",
        "Containment and removal",
        "HEPA air filtration",
        "Prevention recommendations",
      ],
      process: "We identify the moisture source, contain affected areas, remove contaminated materials, treat surfaces with antimicrobial solutions, and implement prevention strategies.",
    },
    {
      icon: Shield,
      title: "Lead Paint Removal",
      description: "Safe removal and disposal of lead-based paint from residential and commercial properties.",
      features: [
        "EPA Lead-Safe certified",
        "Dust containment systems",
        "HEPA vacuum cleanup",
        "Proper waste disposal",
        "Clearance testing available",
      ],
      process: "Using EPA-approved methods, we contain work areas, safely remove lead paint, thoroughly clean all surfaces, and verify that lead levels are safe.",
    },
    {
      icon: TestTube,
      title: "Air Quality Testing",
      description: "Comprehensive indoor air quality assessments to ensure a safe environment.",
      features: [
        "VOC and chemical testing",
        "Particulate matter analysis",
        "Carbon monoxide detection",
        "Radon testing available",
        "Detailed analysis reports",
      ],
      process: "We deploy monitoring equipment, collect air samples over appropriate time periods, analyze results in our laboratory, and provide recommendations for improvements.",
    },
    {
      icon: FileText,
      title: "Environmental Site Assessments",
      description: "Phase I and Phase II environmental site assessments for property transactions.",
      features: [
        "ASTM-compliant assessments",
        "Historical research",
        "Site inspections",
        "Soil and groundwater testing",
        "Comprehensive reporting",
      ],
      process: "We conduct thorough research, inspect the property, perform necessary testing, and deliver a comprehensive report identifying potential environmental concerns.",
    },
    {
      icon: Phone,
      title: "Emergency Response Services",
      description: "24/7 emergency response for urgent environmental hazards and disasters.",
      features: [
        "Rapid response team",
        "Available 24/7/365",
        "Immediate hazard assessment",
        "Temporary containment",
        "Coordination with authorities",
      ],
      process: "Contact our emergency line anytime. Our rapid response team arrives quickly to assess the situation, implement immediate safety measures, and develop an action plan.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/nJmufiPMv9024nBQHRJbRa/sandbox/CqydHoQtgPZ0R9SZPd8q0C-img-4_1771190123000_na1fn_aW5kdXN0cmlhbC1idWlsZGluZy1leHRlcmlvcg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbkptdWZpUE12OTAyNG5CUUhSSmJSYS9zYW5kYm94L0NxeWRIb1F0Z1BaMFI5U1pQZDhxMEMtaW1nLTRfMTc3MTE5MDEyMzAwMF9uYTFmbl9hVzVrZFhOMGNtbGhiQzFpZFdsc1pHbHVaeTFsZUhSbGNtbHZjZy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=cJyLKzq1WO9Hzf8g8p7ubIgtWUCWGfrxlbfHz17rvq626XA3hI5OHXDYZ~dqWpNK5RvjMKPIdQ~8VK37H5LO4jDv5JxmuBMYihGxjFpbow8MmCTWdeayT7l7Dlz8ivWysAkdHckaYxenETBzyoPjNvlMUZjMvGxjqBQJeF2JZl9i-wEUAcHSekkN10BWH-O3-Nf~o0YXw7LtqdhaWf5OHt54Cnb-gITV-NrxDVLC6Pk6JKieAafWlzIMXBc7xMhdNUtl5izJ~QSaE6eQoaXr91DGKisNPLL2xQ7jG2SOMsI4Dpp-Le7rBZGCCDkuYOL9M~VBOGD7scYwtukxXa-fhQ__')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 to-foreground/70"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-heading font-bold text-6xl md:text-7xl text-background mb-6 leading-tight">
              Comprehensive Environmental Services
            </h1>
            <p className="text-xl text-background/90 leading-relaxed">
              From testing to complete remediation, we provide full-spectrum environmental consulting services with unwavering commitment to safety and compliance.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-2 hover:border-primary transition-all duration-300 group">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="hexagon w-16 h-16 bg-primary/10 group-hover:bg-primary transition-colors flex items-center justify-center flex-shrink-0">
                        <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                      </div>
                      <div>
                        <CardTitle className="font-heading text-2xl mb-2">{service.title}</CardTitle>
                        <CardDescription className="text-base">{service.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-heading font-semibold mb-3 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        Key Features
                      </h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="border-t pt-4">
                      <h4 className="font-heading font-semibold mb-2 text-sm">Our Process</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{service.process}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent text-accent-foreground py-20">
        <div className="container text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">Need Environmental Services?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Contact us today for a free consultation and quote. Our experts are ready to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 font-heading font-bold">
                Request Free Quote
              </Button>
            </Link>
            <a href="tel:+15312396678">
              <Button size="lg" variant="outline" className="bg-accent-foreground/10 text-accent-foreground border-accent-foreground/30 hover:bg-accent-foreground/20 font-heading font-semibold">
                <Phone className="w-5 h-5 mr-2" />
                531.239.6678
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
