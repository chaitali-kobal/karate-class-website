import { Link } from "react-router";
import { ArrowRight, Award, Users, Trophy, Target } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Home() {
  const programs = [
    {
      title: "Kids Karate",
      description: "Ages 5-12: Build confidence, discipline, and fitness",
      icon: Users,
      color: "bg-[#8B0000]",
    },
    {
      title: "Teen Programs",
      description: "Ages 13-17: Advanced techniques and competition training",
      icon: Target,
      color: "bg-[#D4AF37]",
    },
    {
      title: "Other Classes",
      description: "Self-defense, fitness, and personal growth",
      icon: Award,
      color: "bg-[#8B0000]",
    },
    {
      title: "Competition Team",
      description: "Elite training for tournaments and championships",
      icon: Trophy,
      color: "bg-[#D4AF37]",
    },
  ];

  const stats = [
    { label: "Active Students", value: "500+" },
    { label: "Years of Excellence", value: "25+" },
    { label: "Black Belts Trained", value: "150+" },
    { label: "Championship Wins", value: "200+" },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#8B0000] to-[#660000] text-white">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-[#D4AF37] text-black rounded-full text-sm font-semibold">
                Welcome to MNKDA
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Master the Art of Karate
              </h1>
              <p className="text-lg md:text-xl text-gray-200">
                Transform your life through discipline, strength, and
                traditional martial arts training at Maharashtra's premier
                karate academy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register">
                  <Button
                    size="lg"
                    className="bg-[#D4AF37] text-black hover:bg-[#B8941F] w-full sm:w-auto"
                  >
                    Join the Karate <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="/images/karate-training.jpeg"
                  alt="Karate Training"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[#8B0000] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-[#8B0000]">Programs</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover the perfect program for your age and skill level. Each
              class is designed to challenge and inspire.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-shadow duration-300"
              >
                <CardContent className="p-6 space-y-4">
                  <div
                    className={`w-14 h-14 ${program.color} rounded-lg flex items-center justify-center`}
                  >
                    <program.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">{program.title}</h3>
                  <p className="text-gray-600 text-sm">{program.description}</p>
                  <Link
                    to="/register"
                    className="inline-flex items-center text-[#8B0000] font-semibold text-sm hover:underline"
                  >
                    Learn More <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="/images/mnkda-dojo.jpeg"
                  alt="MNKDA Dojo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Why Choose <span className="text-[#8B0000]">MNKDA</span>?
              </h2>
              <p className="text-gray-700 leading-relaxed">
                For over 25 years, MNKDA has been Maharashtra's leading karate
                academy, dedicated to teaching authentic martial arts while
                building character and confidence in students of all ages.
              </p>
              <ul className="space-y-3">
                {[
                  "Certified black belt instructors",
                  "Traditional Budokan Karate methodology",
                  "Modern, well-equipped training facility",
                  "Competition preparation and support",
                  "Family-friendly environment",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#8B0000] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/sensei">
                <Button size="lg" className="bg-[#8B0000] hover:bg-[#660000]">
                  Meet Our Sensei
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#8B0000] to-[#660000] text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Join hundreds of students who have transformed their lives through
            karate. Start your free trial class today!
          </p>
          <Link to="/register">
            <Button
              size="lg"
              className="bg-[#D4AF37] text-black hover:bg-[#B8941F]"
            >
              Get Started Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
