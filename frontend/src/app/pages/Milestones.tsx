import { Trophy, Award, Users, Target } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Milestones() {
  const milestones = [
    {
      year: "2026",
      title: "State Championship Gold",
      description:
        "MNKDA students swept the Maharashtra State Championship, securing 15 gold medals across various categories.",
      image: "/images/maheshsir.jpeg",
      icon: Trophy,
      color: "bg-[#D4AF37]",
    },
    {
      year: "2025",
      title: "50 New Black Belts",
      description:
        "Record-breaking year with 50 students achieving their black belt certification, the highest in academy history.",
      image: "/images/500students.jpeg",
      icon: Award,
      color: "bg-[#8B0000]",
    },
    {
      year: "2024",
      title: "500+ Active Students",
      description:
        "Reached a milestone of 500+ active students across all programs, making MNKDA Maharashtra's largest karate academy.",
      image: "/images/students.jpeg",
      icon: Users,
      color: "bg-[#D4AF37]",
    },
    {
      year: "2023",
      title: "National Tournament Victory",
      description:
        "Team MNKDA won the National Inter-Academy Championship, defeating 50+ academies from across India.",
      image: "/images/national.jpeg",
      icon: Trophy,
      color: "bg-[#8B0000]",
    },
    {
      year: "2022",
      title: "International Recognition",
      description:
        "MNKDA received accreditation from the World Karate Federation, recognizing our excellence in training.",
      image: "/images/isha.jpeg",
      icon: Award,
      color: "bg-[#D4AF37]",
    },
    {
      year: "2021",
      title: "Self Defense",
      description:
        "Opened our new 5,000 sq ft training facility with state-of-the-art equipment and dedicated competition space.",
      image: "/images/selfdefense.jpeg",
      icon: Target,
      color: "bg-[#8B0000]",
    },
  ];

  const achievements = [
    { label: "Championship Titles", value: "200+" },
    { label: "Black Belts Awarded", value: "150+" },
    { label: "International Medals", value: "45+" },
    { label: "Years of Excellence", value: "25+" },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#8B0000] to-[#660000] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              MNKDA Class <span className="text-[#D4AF37]">Milestones</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              A journey of dedication, achievement, and continuous growth.
              Celebrating our students' success and the academy's evolution.
            </p>
          </div>
        </div>
      </section>

      {/* Achievement Stats */}
      <section className="bg-white py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#8B0000] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our Journey of <span className="text-[#8B0000]">Excellence</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                From humble beginnings to becoming Maharashtra's premier karate
                academy
              </p>
            </div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row gap-8 items-center ${
                    index % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="w-full md:w-1/2">
                    <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                      <ImageWithFallback
                        src={milestone.image}
                        alt={milestone.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="w-full md:w-1/2">
                    <Card className="hover:shadow-xl transition-shadow">
                      <CardContent className="p-8">
                        <div className="flex items-start gap-4 mb-4">
                          <div
                            className={`w-16 h-16 ${milestone.color} rounded-xl flex items-center justify-center flex-shrink-0`}
                          >
                            <milestone.icon className="w-8 h-8 text-white" />
                          </div>
                          <div className="flex-1">
                            <div
                              className={`inline-block px-3 py-1 ${milestone.color} text-white rounded-full text-sm font-semibold mb-3`}
                            >
                              {milestone.year}
                            </div>
                            <h3 className="text-2xl font-bold mb-3">
                              {milestone.title}
                            </h3>
                          </div>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Highlights */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Recent <span className="text-[#8B0000]">Highlights</span>
              </h2>
              <p className="text-gray-600">
                Latest achievements from our students and academy
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "District Championship",
                  description: "25 students qualified for state level",
                  date: "February 2026",
                  icon: Trophy,
                },
                {
                  title: "Belt Ceremony",
                  description: "42 students advanced to new belt levels",
                  date: "January 2026",
                  icon: Award,
                },
                {
                  title: "New Students",
                  description: "Welcome to 35 new members this month",
                  date: "March 2026",
                  icon: Users,
                },
              ].map((highlight, index) => (
                <Card
                  key={index}
                  className="hover:shadow-xl transition-shadow border-2"
                >
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#8B0000] to-[#660000] rounded-full flex items-center justify-center mx-auto">
                      <highlight.icon className="w-8 h-8 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">{highlight.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {highlight.description}
                      </p>
                      <p className="text-xs text-[#8B0000] font-semibold">
                        {highlight.date}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[#8B0000] to-[#660000] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Be Part of Our Success Story
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Join MNKDA and write your own chapter in our journey of excellence
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/register" className="inline-block">
              <button className="px-8 py-4 bg-[#D4AF37] text-black font-semibold rounded-lg hover:bg-[#B8941F] transition-colors">
                Join MNKDA Today
              </button>
            </a>
            <a href="/stats" className="inline-block">
              <button className="px-8 py-4 bg-white text-[#8B0000] font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                View Stats & Records
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
