/* Industrial Modernism: Project portfolio with case studies and outcomes */
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { Link } from "wouter";

export default function Projects() {
  const projects = [
    {
      title: "Midwest Manufacturing Facility Abatement",
      client: "Midwest Manufacturing Co.",
      location: "Chicago, IL",
      date: "January 2026",
      category: "Industrial",
      service: "Asbestos Abatement",
      scope: "50,000 sq ft facility",
      duration: "6 weeks",
      description: "Complete asbestos abatement project for a large manufacturing facility undergoing renovation. The project involved removing asbestos-containing materials from ceiling tiles, pipe insulation, and floor tiles across multiple production areas.",
      challenges: [
        "Maintaining production in adjacent areas during abatement",
        "Coordinating with multiple contractors on tight timeline",
        "Managing complex containment requirements",
      ],
      outcomes: [
        "Completed 3 weeks ahead of schedule",
        "Zero safety incidents",
        "15% under budget",
        "Passed all clearance testing on first attempt",
      ],
    },
    {
      title: "Heritage Property Portfolio Assessment",
      client: "Heritage Property Management",
      location: "Multiple locations, IN & OH",
      date: "December 2025",
      category: "Commercial",
      service: "Asbestos Testing",
      scope: "24 buildings, 500+ units",
      duration: "8 weeks",
      description: "Comprehensive asbestos testing across a portfolio of multi-family residential buildings built between 1960-1980. The assessment included sampling of common areas, mechanical rooms, and representative units.",
      challenges: [
        "Coordinating access across 24 properties",
        "Minimizing disruption to residents",
        "Managing large sample volume",
      ],
      outcomes: [
        "Tested 1,200+ samples",
        "Detailed reports for each property",
        "Prioritized remediation recommendations",
        "Established ongoing monitoring program",
      ],
    },
    {
      title: "City School District Safety Assessment",
      client: "City School District",
      location: "Springfield, IL",
      date: "November 2025",
      category: "Educational",
      service: "Environmental Assessment",
      scope: "12 school facilities",
      duration: "10 weeks",
      description: "District-wide environmental assessment including asbestos, lead paint, and air quality testing across elementary, middle, and high school buildings. The project required careful coordination to avoid disruption to educational activities.",
      challenges: [
        "Working around school schedules",
        "Ensuring minimal disruption to students",
        "Coordinating with multiple stakeholders",
      ],
      outcomes: [
        "Comprehensive safety assessment completed",
        "Clear prioritization of remediation needs",
        "Board-ready presentation materials",
        "5-year maintenance plan developed",
      ],
    },
    {
      title: "Downtown Office Tower Renovation",
      client: "Williams Construction Group",
      location: "Detroit, MI",
      date: "October 2025",
      category: "Commercial",
      service: "Pre-Demolition Survey",
      scope: "15-story office building",
      duration: "2 weeks",
      description: "Comprehensive pre-demolition asbestos survey for a 15-story office building scheduled for renovation. The survey identified all asbestos-containing materials and provided detailed abatement specifications for the construction team.",
      challenges: [
        "Tight timeline for survey completion",
        "Access to occupied building",
        "Coordination with demolition schedule",
      ],
      outcomes: [
        "Detailed survey completed in 48 hours",
        "Comprehensive abatement specifications",
        "Cost estimates for all identified materials",
        "Project stayed on schedule",
      ],
    },
    {
      title: "Medical Center Mold Remediation",
      client: "Foster Medical Center",
      location: "Minneapolis, MN",
      date: "September 2025",
      category: "Healthcare",
      service: "Mold Remediation",
      scope: "3,000 sq ft affected area",
      duration: "3 weeks",
      description: "Emergency mold remediation in a healthcare facility following water damage from a roof leak. The project required strict containment protocols and coordination with hospital operations to ensure no disruption to patient care.",
      challenges: [
        "Working in active healthcare environment",
        "Maintaining infection control protocols",
        "Off-hours work requirements",
      ],
      outcomes: [
        "Zero impact to patient care",
        "Strict containment maintained",
        "Post-remediation testing passed",
        "Preventive measures implemented",
      ],
    },
    {
      title: "Mixed-Use Development Site Assessment",
      client: "Thompson Real Estate Development",
      location: "Milwaukee, WI",
      date: "August 2025",
      category: "Commercial",
      service: "Phase I & II ESA",
      scope: "5-acre development site",
      duration: "6 weeks",
      description: "Comprehensive Phase I and Phase II Environmental Site Assessments for a proposed mixed-use development. The assessment identified historical contamination and provided recommendations for remediation prior to construction.",
      challenges: [
        "Complex site history",
        "Multiple potential contamination sources",
        "Tight financing timeline",
      ],
      outcomes: [
        "Identified all environmental concerns",
        "Detailed remediation plan developed",
        "Met lender requirements",
        "Project financing approved",
      ],
    },
    {
      title: "Historic Home Restoration",
      client: "Anderson Family Trust",
      location: "Ann Arbor, MI",
      date: "July 2025",
      category: "Residential",
      service: "Asbestos Removal",
      scope: "Victorian-era home, 4,500 sq ft",
      duration: "4 weeks",
      description: "Careful asbestos removal from a historic Victorian home undergoing restoration. The project required special attention to preserving original architectural features while safely removing asbestos materials from plaster, insulation, and floor tiles.",
      challenges: [
        "Preserving historical features",
        "Working in occupied residence",
        "Complex material removal",
      ],
      outcomes: [
        "All historical features preserved",
        "Complete asbestos removal",
        "Clearance testing passed",
        "Homeowners highly satisfied",
      ],
    },
    {
      title: "Industrial Emergency Response",
      client: "Midwest Industrial Solutions",
      location: "Gary, IN",
      date: "June 2025",
      category: "Industrial",
      service: "Emergency Asbestos Response",
      scope: "Equipment failure incident",
      duration: "72 hours",
      description: "Emergency response to equipment failure that exposed asbestos-containing materials in an active industrial facility. The team mobilized within 90 minutes, established containment, and completed removal to allow facility operations to resume.",
      challenges: [
        "Immediate response required",
        "Active facility operations",
        "Round-the-clock work schedule",
      ],
      outcomes: [
        "90-minute response time",
        "Containment established within 4 hours",
        "Removal completed in 72 hours",
        "Facility operations resumed safely",
      ],
    },
  ];

  const categories = ["All", "Industrial", "Commercial", "Educational", "Healthcare", "Residential"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6">Our Project Portfolio</h1>
            <p className="text-xl opacity-90 leading-relaxed">
              Explore our recent projects and see how we've helped clients across the Midwest solve their environmental consulting challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-b">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="font-heading font-bold text-4xl md:text-5xl text-primary mb-2">5,000+</div>
              <div className="text-muted-foreground font-medium">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-4xl md:text-5xl text-primary mb-2">100%</div>
              <div className="text-muted-foreground font-medium">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-4xl md:text-5xl text-primary mb-2">8</div>
              <div className="text-muted-foreground font-medium">States Served</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-4xl md:text-5xl text-primary mb-2">30+</div>
              <div className="text-muted-foreground font-medium">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="space-y-12">
            {projects.map((project, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-all overflow-hidden">
                <CardHeader className="bg-secondary/50">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="font-heading text-3xl mb-3">{project.title}</CardTitle>
                      <CardDescription className="text-base">{project.description}</CardDescription>
                    </div>
                    <Badge className="bg-accent text-accent-foreground font-mono">{project.category}</Badge>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <div className="flex items-center gap-2 text-sm">
                      <Building2 className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{project.client}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{project.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{project.duration}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-3 gap-8">
                    <div>
                      <h4 className="font-heading font-semibold text-lg mb-3">Project Details</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Service:</span>
                          <span className="ml-2 font-medium">{project.service}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Scope:</span>
                          <span className="ml-2 font-medium">{project.scope}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Duration:</span>
                          <span className="ml-2 font-medium">{project.duration}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-lg mb-3">Key Challenges</h4>
                      <ul className="space-y-2">
                        {project.challenges.map((challenge, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-accent mt-1">•</span>
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-lg mb-3">Project Outcomes</h4>
                      <ul className="space-y-2">
                        {project.outcomes.map((outcome, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent text-accent-foreground py-20">
        <div className="container text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let us bring the same level of expertise and dedication to your environmental consulting needs.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 font-heading font-bold">
              Get Your Free Quote
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
