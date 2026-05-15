import { Award, Trophy, Users, Globe, BookOpen, Heart } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function SenseiProfile() {
  const certifications = [
    {
      title: "10th Dan Black Belt",
      organization: "India Karate Association (IKA)",
      year: "2018",
      icon: Award,
    },
    {
      title: "International Instructor Certification",
      organization: "World Karate Federation",
      year: "2015",
      icon: Globe,
    },
    {
      title: "Self Defense Expert Certification",
      organization: "Mumbai Police Department",
      year: "2021",
      icon: BookOpen,
    },
  ];

  const achievements = [
    "National Karate Championship - Gold Medal (2010, 2012, 2014)",
    "Asian Karate Games - Silver Medal (2013)",
    "Trained over 150 black belt students",
    "Founded MNKDA Karate Academy in 2001",
    "International Kata Judge - World Championships",
    "Published 'The Way of Karate' training manual",
  ];

  const philosophy = [
    {
      title: "Discipline",
      description: "Building character through consistent practice and dedication",
      icon: Target,
    },
    {
      title: "Respect",
      description: "Honoring the traditions while embracing modern techniques",
      icon: Heart,
    },
    {
      title: "Excellence",
      description: "Pursuing continuous improvement in all aspects of life",
      icon: Trophy,
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#8B0000] to-[#660000] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-[3/4] max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl border-8 border-[#D4AF37]">
                <ImageWithFallback
                  src="/images/sensei.jpeg"
                  alt="Sensei Mahesh Navale"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-black px-8 py-3 rounded-full shadow-xl">
                <span className="font-bold text-lg">10th Dan Black Belt</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="inline-block px-4 py-2 bg-[#D4AF37] text-black rounded-full text-sm font-semibold mb-4">
                  Founder & Chief Instructor
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-3">
                  Sensei Mahesh Navale
                </h1>
                <p className="text-xl text-gray-200 mb-6">
                  Master Instructor • 10th Dan Black Belt • International Judge
                </p>
              </div>

              <p className="text-lg leading-relaxed text-gray-100">
                With over 30 years of karate experience and 25 years of teaching,
                Sensei Mahesh Navale has dedicated his life to the art of karate.
                His journey began at age 8, and through unwavering discipline and
                passion, he has become one of India's most respected karate
                instructors.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#D4AF37]">30+</div>
                  <div className="text-sm text-gray-200">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#D4AF37]">1000+</div>
                  <div className="text-sm text-gray-200">Students Trained</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#D4AF37]">150+</div>
                  <div className="text-sm text-gray-200">Black Belts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Certifications & <span className="text-[#8B0000]">Credentials</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Recognized internationally for excellence in martial arts instruction
              and competition
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {certifications.map((cert, index) => (
              <Card
                key={index}
                className="border-2 hover:shadow-xl transition-shadow"
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#8B0000] to-[#660000] rounded-full flex items-center justify-center mx-auto">
                    <cert.icon className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{cert.title}</h3>
                    <p className="text-sm text-gray-600 mb-1">
                      {cert.organization}
                    </p>
                    <p className="text-xs text-[#8B0000] font-semibold">
                      {cert.year}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                International <span className="text-[#8B0000]">Accolades</span>
              </h2>
              <p className="text-gray-600">
                A decorated career spanning championships and achievements
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm"
                >
                  <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                    <Trophy className="w-5 h-5 text-[#8B0000]" />
                  </div>
                  <p className="text-gray-700 pt-1.5">{achievement}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Core Teaching <span className="text-[#8B0000]">Philosophy</span>
              </h2>
              <p className="text-gray-600">
                The three pillars that guide every lesson at MNKDA
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {philosophy.map((pillar, index) => (
                <div
                  key={index}
                  className="text-center p-8 bg-gradient-to-br from-[#8B0000] to-[#660000] text-white rounded-2xl shadow-xl"
                >
                  <div className="w-20 h-20 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-6">
                    <pillar.icon className="w-10 h-10 text-[#8B0000]" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{pillar.title}</h3>
                  <p className="text-gray-200">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 bg-gradient-to-br from-gray-100 to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-6">
              <span className="text-7xl text-[#D4AF37]">"</span>
            </div>
            <blockquote className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 leading-relaxed">
              Karate is not just about fighting. It's about building character,
              discipline, and respect. Every student who walks through our doors
              leaves not just as a better martial artist, but as a better person.
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-16 bg-[#8B0000]"></div>
              <p className="text-lg font-semibold text-[#8B0000]">
                Sensei Mahesh Navale
              </p>
              <div className="h-px w-16 bg-[#8B0000]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-[#8B0000] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Train with the Best</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Learn from a world-class instructor with decades of experience and a
            passion for teaching
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/register" className="inline-block">
              <button className="px-8 py-4 bg-[#D4AF37] text-black font-semibold rounded-lg hover:bg-[#B8941F] transition-colors">
                Join MNKDA Today
              </button>
            </a>
            <a href="/portal" className="inline-block">
              <button className="px-8 py-4 bg-white text-[#8B0000] font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                Student Portal
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function Target({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
