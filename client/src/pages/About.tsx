/* Industrial Modernism: Company story with certifications and team showcase */
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award, CheckCircle2, MapPin, Shield, Users } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  const certifications = [
    "EPA Lead-Safe Certified",
    "OSHA 40-Hour Hazwoper",
    "AHERA Accredited",
    "State Licensed Asbestos Contractors",
    "IICRC Certified",
    "NIST-Accredited Laboratory",
  ];

  const serviceAreas = [
    "Illinois",
    "Indiana",
    "Iowa",
    "Michigan",
    "Minnesota",
    "Missouri",
    "Ohio",
    "Wisconsin",
  ];

  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Safety is our top priority in every project. We maintain the highest safety standards to protect our team, your property, and the environment.",
    },
    {
      icon: CheckCircle2,
      title: "Quality Assurance",
      description: "We never compromise on quality. Every project undergoes rigorous quality control and verification to ensure complete compliance and safety.",
    },
    {
      icon: Users,
      title: "Client Partnership",
      description: "We build lasting relationships with our clients through transparent communication, reliable service, and consistent results.",
    },
    {
      icon: Award,
      title: "Continuous Excellence",
      description: "Our team undergoes ongoing training and certification to stay current with the latest techniques, regulations, and best practices.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/nJmufiPMv9024nBQHRJbRa/sandbox/CqydHoQtgPZ0R9SZPd8q0C-img-3_1771190127000_na1fn_dGVhbS1jb25zdWx0YXRpb24.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbkptdWZpUE12OTAyNG5CUUhSSmJSYS9zYW5kYm94L0NxeWRIb1F0Z1BaMFI5U1pQZDhxMEMtaW1nLTNfMTc3MTE5MDEyNzAwMF9uYTFmbl9kR1ZoYlMxamIyNXpkV3gwWVhScGIyNC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=RlWiotlq~x5AT4Qqn7a3FTFV9QJlIXpGTQ34-E79WRswgKTP5ZutJatfCQuM6Xzd3VgiwSgfWHFvQdZvEWQdYrlafp4ZYyQ67x0r7V~80dc7kVxDYCI0KMqRETWMjyMZ9BO88O9-po44HRBkHalDLbd-8hYV5jWI2tEeYxjRJUxQISW08qlD3uNKzi40somCJWCTDZS0VFsyqEkTry9YxalypvCECHTDj0gJ0hYetmbSlctoIf80zSR7ypB-3q8J2mve90Ux3Z62QpugNPxG3tQVfafYfTXAIOu3S6yDnXIBM3VNyqnU7uvzs~2ga8fDvisTnkbMqRo0ZUedK5yD6g__')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 to-foreground/70"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-heading font-bold text-6xl md:text-7xl text-background mb-6 leading-tight">
              30 Years of Environmental Excellence
            </h1>
            <p className="text-xl text-background/90 leading-relaxed">
              A trusted partner for environmental consulting services across the Midwest since 1994.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading font-bold text-5xl mb-8">Our Story</h2>
              <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p>
                  Founded in 1994, 123 Asbestos Inc began as a small family-owned business with a simple mission: to provide safe, reliable environmental consulting services to our community. Over three decades, we've grown into one of the Midwest's most trusted environmental consulting firms, serving residential, commercial, and industrial clients across eight states.
                </p>
                <p>
                  Our success is built on a foundation of technical expertise, unwavering commitment to safety, and genuine care for our clients. Every member of our team is EPA certified and undergoes continuous training to stay current with evolving regulations and best practices.
                </p>
                <p>
                  Today, we've completed over 5,000 projects, from small residential inspections to large-scale industrial abatement operations. Despite our growth, we've maintained the personalized service and attention to detail that defined our early years. When you work with 123 Asbestos Inc, you're not just hiring a contractor—you're partnering with a team that genuinely cares about your safety and success.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/nJmufiPMv9024nBQHRJbRa/sandbox/CqydHoQtgPZ0R9SZPd8q0C-img-5_1771190126000_na1fn_c2FmZXR5LWNlcnRpZmljYXRpb24tYWJzdHJhY3Q.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbkptdWZpUE12OTAyNG5CUUhSSmJSYS9zYW5kYm94L0NxeWRIb1F0Z1BaMFI5U1pQZDhxMEMtaW1nLTVfMTc3MTE5MDEyNjAwMF9uYTFmbl9jMkZtWlhSNUxXTmxjblJwWm1sallYUnBiMjR0WVdKemRISmhZM1EucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=LIL-yic4rQYNKDbHueS10bjyG3b-f9lvpgNO8Jcfmv89281n~a186qnOiL02TwNLZaXle3ZKhcSxhCuKcKZloTM3c9bzXEqE~nJ6etarn5DkcUZ62WD3aHa1anasBj2-BsU8LUkZOTEyGCaF03OtVrESwQnzUzp45fh7S~o6BQwNchlf0AV0RvUd6LQvOo-rdP8-iGL0t3LEZgKOxrZ442xRetNSK3SyM56TKshb1Gg9OXcxequVc7AcoMLGAAQSkULzemt4VlicUOmcbiC3BLv950xFv0EoZQ603WPWGTm3s~nNK364tjXyb~kfzIluae~hkAy3189q-ZIJvnELrg__"
                alt="Safety and certification"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-secondary">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-5xl mb-6">Our Core Values</h2>
            <p className="text-xl text-muted-foreground">
              These principles guide every decision we make and every project we undertake.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-2 text-center">
                  <CardContent className="p-8">
                    <div className="hexagon w-16 h-16 bg-primary mx-auto mb-6 flex items-center justify-center">
                      <Icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="font-heading font-bold text-xl mb-4">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications & Service Areas */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Certifications */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="hexagon w-12 h-12 bg-accent flex items-center justify-center">
                  <Award className="w-6 h-6 text-accent-foreground" />
                </div>
                <h2 className="font-heading font-bold text-4xl">Certifications & Licenses</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our team maintains the highest level of certifications and licenses required for environmental consulting services.
              </p>
              <div className="grid grid-cols-1 gap-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-secondary rounded-lg border-2 border-transparent hover:border-primary transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="font-medium">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Areas */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="hexagon w-12 h-12 bg-accent flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-accent-foreground" />
                </div>
                <h2 className="font-heading font-bold text-4xl">Service Areas</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We proudly serve clients across eight Midwestern states with the same level of quality and professionalism.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {serviceAreas.map((state, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-secondary rounded-lg border-2 border-transparent hover:border-primary transition-colors">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="font-medium">{state}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-primary text-primary-foreground rounded-lg">
                <p className="font-heading font-semibold text-lg mb-2">Need service outside these areas?</p>
                <p className="opacity-90">Contact us to discuss your project. We may be able to accommodate special requests.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent text-accent-foreground py-20">
        <div className="container text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">Work With a Trusted Partner</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Experience the difference that three decades of expertise and commitment to excellence can make.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 font-heading font-bold">
                Get Your Free Quote
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="bg-accent-foreground/10 text-accent-foreground border-accent-foreground/30 hover:bg-accent-foreground/20 font-heading font-semibold">
                View Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
