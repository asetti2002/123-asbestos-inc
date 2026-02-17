/* Industrial Modernism: Review cards with star ratings and project details */
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Link } from "wouter";

export default function Reviews() {
  const reviews = [
    {
      name: "Sarah Johnson",
      company: "Midwest Manufacturing Co.",
      role: "Facilities Manager",
      rating: 5,
      date: "January 2026",
      project: "Industrial Facility Abatement - 50,000 sq ft",
      text: "123 Asbestos Inc handled our facility's complete asbestos abatement project with exceptional professionalism. The team completed the work three weeks ahead of schedule and 15% under budget. Their attention to safety protocols was outstanding, and they coordinated seamlessly with our operations to minimize downtime. I've worked with several environmental contractors over my 20-year career, and this team is by far the best.",
    },
    {
      name: "Michael Chen",
      company: "Heritage Property Management",
      role: "Senior Property Manager",
      rating: 5,
      date: "December 2025",
      project: "Multi-Unit Residential Testing - 24 Buildings",
      text: "We've worked with 123 Asbestos on multiple properties across our portfolio. Their team is incredibly knowledgeable, responsive, and always delivers quality results. The detailed reports they provide make it easy to communicate with property owners and plan remediation work. They've become our go-to partner for all environmental testing needs. Highly recommended for property management companies.",
    },
    {
      name: "Jennifer Martinez",
      company: "City School District",
      role: "Director of Facilities",
      rating: 5,
      date: "November 2025",
      project: "School District Assessment - 12 Facilities",
      text: "The team conducted thorough testing across all our facilities and provided clear, detailed reports that were easy to present to our board. Their safety protocols exceeded our expectations, and they were very mindful of working around our school schedules. The project manager was always available to answer questions and kept us informed every step of the way. Excellent service from start to finish.",
    },
    {
      name: "Robert Williams",
      company: "Williams Construction Group",
      role: "Project Manager",
      rating: 5,
      date: "October 2025",
      project: "Pre-Demolition Survey - Commercial Building",
      text: "Fast, professional, and thorough. We needed a pre-demolition asbestos survey on a tight timeline, and 123 Asbestos delivered the comprehensive report in just 48 hours. The inspector was knowledgeable and identified materials we hadn't even considered. Their competitive pricing and quick turnaround made it possible for us to stay on schedule. Will definitely use them again on future projects.",
    },
    {
      name: "Amanda Foster",
      company: "Foster Medical Center",
      role: "Operations Director",
      rating: 5,
      date: "September 2025",
      project: "Healthcare Facility Mold Remediation",
      text: "Working in a healthcare environment requires extra attention to safety and minimal disruption to operations. 123 Asbestos understood these requirements perfectly. They worked during off-hours, maintained strict containment protocols, and completed the mold remediation without any impact to patient care. The team was professional, courteous, and their work quality was impeccable. Highly recommend for healthcare facilities.",
    },
    {
      name: "David Thompson",
      company: "Thompson Real Estate Development",
      role: "Owner",
      rating: 5,
      date: "August 2025",
      project: "Mixed-Use Development - Phase I & II ESA",
      text: "123 Asbestos conducted both Phase I and Phase II environmental site assessments for our mixed-use development project. Their thoroughness uncovered issues that could have become major problems during construction. The reports were comprehensive, well-organized, and met all lender requirements. Their expertise saved us significant time and money. They're now our preferred environmental consultant for all projects.",
    },
    {
      name: "Lisa Anderson",
      company: "Anderson Family Trust",
      role: "Trustee",
      rating: 5,
      date: "July 2025",
      project: "Residential Asbestos Removal - Historic Home",
      text: "We needed asbestos removal from our family's historic home before renovation. The team was respectful of the property's historical significance and worked carefully to preserve original features while safely removing asbestos materials. They explained every step of the process, provided transparent pricing, and the final clearance testing confirmed the home was completely safe. Exceptional service and care.",
    },
    {
      name: "James Rodriguez",
      company: "Midwest Industrial Solutions",
      role: "Safety Director",
      rating: 5,
      date: "June 2025",
      project: "Emergency Asbestos Response - Equipment Failure",
      text: "When equipment failure exposed asbestos materials in our facility, we called 123 Asbestos's emergency line at 2 AM. Their team arrived within 90 minutes, assessed the situation, and had containment in place before our morning shift. They worked around the clock to complete the removal so we could resume operations. Their emergency response capabilities are outstanding. This is a company you can count on when it matters most.",
    },
    {
      name: "Patricia Moore",
      company: "Moore & Associates Law Firm",
      role: "Managing Partner",
      rating: 5,
      date: "May 2025",
      project: "Office Building Air Quality Assessment",
      text: "Several employees reported respiratory issues, so we hired 123 Asbestos for a comprehensive air quality assessment. They identified the source of the problem (HVAC system contamination), provided detailed recommendations, and helped us coordinate the remediation. The follow-up testing confirmed the issue was resolved. Their professionalism and expertise gave us confidence that we were providing a safe workplace for our team.",
    },
    {
      name: "Thomas Baker",
      company: "Baker Hospitality Group",
      role: "VP of Operations",
      rating: 5,
      date: "April 2025",
      project: "Hotel Renovation - Lead Paint Abatement",
      text: "We needed lead paint abatement across multiple floors of our hotel during a major renovation. 123 Asbestos coordinated perfectly with our construction schedule, completed the work on time, and maintained the quality standards we require. The project manager provided daily updates and was incredibly responsive to our needs. Their ability to work within our operational constraints while maintaining safety standards was impressive.",
    },
    {
      name: "Karen White",
      company: "Riverside Community Church",
      role: "Facilities Committee Chair",
      rating: 5,
      date: "March 2025",
      project: "Church Building Asbestos Testing",
      text: "Our 80-year-old church building needed asbestos testing before planned renovations. The team was respectful of our sacred space and worked around our service schedule. They provided a detailed report with clear recommendations and helped us understand our options. Their pricing was fair and transparent, which was important for our nonprofit budget. We appreciated their patience in answering all our questions.",
    },
    {
      name: "Steven Martinez",
      company: "Martinez Manufacturing Inc.",
      role: "Plant Manager",
      rating: 5,
      date: "February 2025",
      project: "Industrial Facility Air Monitoring",
      text: "We contract with 123 Asbestos for ongoing air quality monitoring at our manufacturing facility. Their consistent service, accurate testing, and detailed reporting help us maintain compliance with OSHA regulations. The account manager is proactive about scheduling and always available when we have questions. It's reassuring to have such a reliable partner for our environmental compliance needs.",
    },
  ];

  const stats = [
    { value: "500+", label: "5-Star Reviews" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "95%", label: "Repeat Clients" },
    { value: "4.9/5", label: "Average Rating" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="font-heading font-bold text-5xl md:text-6xl mb-6">Client Reviews & Testimonials</h1>
            <p className="text-xl opacity-90 leading-relaxed">
              Don't just take our word for it. Read what our clients have to say about working with 123 Asbestos Inc.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-b">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading font-bold text-4xl md:text-5xl text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8">
            {reviews.map((review, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-all">
                <CardContent className="p-8">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-foreground leading-relaxed mb-6 italic">"{review.text}"</p>

                  {/* Project Info */}
                  <div className="bg-secondary/50 rounded-lg p-4 mb-4">
                    <p className="font-mono text-sm text-primary font-semibold">{review.project}</p>
                    <p className="text-xs text-muted-foreground mt-1">{review.date}</p>
                  </div>

                  {/* Reviewer Info */}
                  <div className="border-t pt-4">
                    <p className="font-heading font-bold text-lg">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
                    <p className="text-sm font-medium text-primary">{review.company}</p>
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
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">Ready to Experience Our Service?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join hundreds of satisfied clients who trust 123 Asbestos Inc for their environmental consulting needs.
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
