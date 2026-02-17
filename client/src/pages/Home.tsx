/* Industrial Modernism: Asymmetric layouts, diagonal sections, hexagonal accents
   Color palette: Deep forest green (primary), warm industrial gray, safety orange (accent) */
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Award, CheckCircle2, Clock, Phone, Shield, Star } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const services = [
    {
      title: "Asbestos Testing",
      description: "Comprehensive testing and analysis to identify asbestos-containing materials in your property.",
      icon: AlertTriangle,
    },
    {
      title: "Asbestos Removal",
      description: "Safe, EPA-compliant removal of asbestos materials by certified professionals.",
      icon: Shield,
    },
    {
      title: "Asbestos Abatement",
      description: "Complete abatement services following all federal and state regulations.",
      icon: CheckCircle2,
    },
    {
      title: "Mold Remediation",
      description: "Professional mold inspection, testing, and complete remediation services.",
      icon: AlertTriangle,
    },
    {
      title: "Lead Paint Removal",
      description: "Safe removal and disposal of lead-based paint from residential and commercial properties.",
      icon: Shield,
    },
    {
      title: "Air Quality Testing",
      description: "Comprehensive air quality assessments to ensure a safe environment.",
      icon: CheckCircle2,
    },
  ];

  const stats = [
    { value: "30+", label: "Years Experience", icon: Clock },
    { value: "5,000+", label: "Projects Completed", icon: CheckCircle2 },
    { value: "100%", label: "EPA Certified", icon: Award },
    { value: "24/7", label: "Emergency Service", icon: Phone },
  ];

  const reviews = [
    {
      name: "Sarah Johnson",
      company: "Midwest Manufacturing Co.",
      rating: 5,
      text: "123 Asbestos Inc handled our facility's asbestos abatement project with exceptional professionalism. They completed the work ahead of schedule and under budget.",
      project: "Industrial Facility Abatement",
    },
    {
      name: "Michael Chen",
      company: "Heritage Property Management",
      rating: 5,
      text: "We've worked with 123 Asbestos on multiple properties. Their team is knowledgeable, responsive, and always delivers quality results. Highly recommended.",
      project: "Multi-Unit Residential Testing",
    },
    {
      name: "Jennifer Martinez",
      company: "City School District",
      rating: 5,
      text: "The team conducted thorough testing across all our facilities and provided clear, detailed reports. Their safety protocols exceeded our expectations.",
      project: "School District Assessment",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Asymmetric 60/40 split */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/nJmufiPMv9024nBQHRJbRa/sandbox/CqydHoQtgPZ0R9SZPd8q0C-img-1_1771190127000_na1fn_aGVyby1lbnZpcm9ubWVudGFsLXNhZmV0eQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbkptdWZpUE12OTAyNG5CUUhSSmJSYS9zYW5kYm94L0NxeWRIb1F0Z1BaMFI5U1pQZDhxMEMtaW1nLTFfMTc3MTE5MDEyNzAwMF9uYTFmbl9hR1Z5YnkxbGJuWnBjbTl1YldWdWRHRnNMWE5oWm1WMGVRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=PossJJzXdjgzXw40sOaaJcLb~C2WnaK2iYqWKeWm0kSmfNXTbNtlOf7p6MM4cwt2~CwMExkuXrqAy46NOYmrnd86lh9MHrLOt~HmuhXpmnTErwjr4YUdFDj1bdMnFo6nGiUiFJm0I8wm7MBDyD4pRaZe9PsnKKYaNB0iLgFesAzVpnP5cRZQB8XyhdfWnHm2LQFN9xq-gM~vJOELfsAVK3-cOJC7c67b52aZtwDF5kxN9u1AQhLmTH4ajyCSBXzcpkOl56yAQen1WoAuIoIa9tuzQwJDYT8iJhpuC4L1aRWSsJ0UyJWiqBBfDdQYs~p7IjnVBgD2Z6YWSWpi8HTCkg__')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/80 to-transparent"></div>
          <div className="absolute inset-0 noise-texture"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-6">
              <div className="flex items-center gap-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full border border-accent/30">
                <Shield className="w-4 h-4 text-accent" />
                <span className="font-mono text-sm text-background font-medium">EPA CERTIFIED • FULLY INSURED</span>
              </div>
            </div>
            
            <h1 className="font-heading font-bold text-6xl md:text-7xl lg:text-8xl text-background mb-6 leading-[0.95]">
              BE CONFIDENT<br />IN YOUR<br />
              <span className="text-accent">ENVIRONMENT</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-background/90 mb-8 leading-relaxed max-w-2xl">
              Professional asbestos testing, removal, and environmental consulting services serving the Midwest for over 30 years.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-heading font-bold text-lg px-8 py-6 h-auto">
                  Get Free Quote
                </Button>
              </Link>
              <a href="tel:+15312396678">
                <Button size="lg" variant="outline" className="bg-background/10 backdrop-blur-sm text-background border-background/30 hover:bg-background/20 font-heading font-semibold text-lg px-8 py-6 h-auto">
                  <Phone className="w-5 h-5 mr-2" />
                  531.239.6678
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Diagonal top */}
      <section className="bg-primary text-primary-foreground diagonal-top relative">
        <div className="container py-20 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 mb-4 hexagon bg-accent">
                    <Icon className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <div className="font-heading font-bold text-5xl mb-2">{stat.value}</div>
                  <div className="font-mono text-sm tracking-wider opacity-90">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="max-w-3xl mb-16">
            <h2 className="font-heading font-bold text-5xl md:text-6xl mb-6">
              Comprehensive Environmental Services
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              From initial testing to complete remediation, we provide end-to-end environmental consulting services with a focus on safety, compliance, and efficiency.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary overflow-hidden">
                  <CardContent className="p-8">
                    <div className="hexagon w-16 h-16 bg-primary/10 group-hover:bg-primary transition-colors flex items-center justify-center mb-6">
                      <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="font-heading font-bold text-2xl mb-4">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link href="/services">
              <Button size="lg" variant="outline" className="font-heading font-semibold">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Diagonal bottom */}
      <section className="bg-secondary diagonal-bottom relative py-24">
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading font-bold text-5xl mb-8">
                Why Choose 123 Asbestos Inc?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "EPA Certified Professionals",
                    description: "All our technicians are EPA certified and undergo continuous training to stay current with regulations.",
                  },
                  {
                    title: "Comprehensive Insurance",
                    description: "Fully insured with general liability and workers' compensation for your protection.",
                  },
                  {
                    title: "24/7 Emergency Response",
                    description: "Environmental emergencies don't wait. Neither do we. Available around the clock for urgent situations.",
                  },
                  {
                    title: "State-of-the-Art Equipment",
                    description: "We invest in the latest testing and removal equipment to ensure accuracy and safety.",
                  },
                  {
                    title: "Transparent Pricing",
                    description: "Detailed quotes with no hidden fees. You'll know exactly what to expect before we begin.",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="hexagon w-12 h-12 bg-primary flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-primary-foreground" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-xl mb-2">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/nJmufiPMv9024nBQHRJbRa/sandbox/CqydHoQtgPZ0R9SZPd8q0C-img-2_1771190132000_na1fn_c2VydmljZXMtdGVzdGluZy1lcXVpcG1lbnQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbkptdWZpUE12OTAyNG5CUUhSSmJSYS9zYW5kYm94L0NxeWRIb1F0Z1BaMFI5U1pQZDhxMEMtaW1nLTJfMTc3MTE5MDEzMjAwMF9uYTFmbl9jMlZ5ZG1salpYTXRkR1Z6ZEdsdVp5MWxjWFZwY0cxbGJuUS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=RfVb-M8Eg0QaJ~Ucr-B9qaZ6vPh42fuSl5kHWBhqiUnc2J5chFa8uBXCR5TXdEdrJupEVjDlbA-WCDqDAhls2hJunahvXYJysT0S4SPjxeQ9vVhmYZAXPZcjpE-xaYMVzZRpDIgumuFo~V6UY9dEo234OFepQpLIFjB8ab-4PQ75lzH7Si6aZojESygqhsz52Ykisn9wiEoT5sLDzKVl6h1WfydE7fUFdGoqcg1TOORA1ZfY04Wz6EzzipaFc90HupeTS9Tur9l~TNSuZLt~nRjCZCCsTg0IEritKmrjBECS~XkIncNUULMUdlEXJpGBTjtp0ys1xJuGwdw7SYg4iA__"
                alt="Professional testing equipment"
                className="rounded-lg shadow-2xl w-full"
              />
              <div className="absolute -bottom-8 -right-8 hexagon w-32 h-32 bg-accent opacity-20 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-5xl md:text-6xl mb-6">
              What Our Clients Say
            </h2>
            <p className="text-xl text-muted-foreground">
              Don't just take our word for it. Here's what our clients have to say about working with 123 Asbestos Inc.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground leading-relaxed mb-6 italic">"{review.text}"</p>
                  <div className="border-t pt-4">
                    <p className="font-heading font-bold">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.company}</p>
                    <p className="text-xs text-primary font-mono mt-2">{review.project}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/reviews">
              <Button size="lg" variant="outline" className="font-heading font-semibold">
                Read More Reviews
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section - Diagonal top */}
      <section className="bg-accent text-accent-foreground diagonal-top relative py-24">
        <div className="container relative z-10 text-center">
          <h2 className="font-heading font-bold text-5xl md:text-6xl mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Contact us today for a free consultation and quote. Our team is ready to help you with all your environmental consulting needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 font-heading font-bold text-lg px-8 py-6 h-auto">
                Request Free Quote
              </Button>
            </Link>
              <a href="tel:+15312396678">
                <Button size="lg" variant="outline" className="bg-accent-foreground/10 backdrop-blur-sm text-accent-foreground border-accent-foreground/30 hover:bg-accent-foreground/20 font-heading font-semibold text-lg px-8 py-6 h-auto">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now: 531.239.6678
                </Button>
              </a>
          </div>
        </div>
      </section>
    </div>
  );
}
