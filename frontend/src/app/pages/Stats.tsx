import { Trophy, TrendingUp, Users, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export function Stats() {
  const enrollmentData = [
    { year: "2026", kids: 185, teens: 142, adults: 98, total: 425 },
    { year: "2025", kids: 168, teens: 128, adults: 89, total: 385 },
    { year: "2024", kids: 152, teens: 115, adults: 78, total: 345 },
    { year: "2023", kids: 138, teens: 98, adults: 72, total: 308 },
    { year: "2022", kids: 125, teens: 85, adults: 65, total: 275 },
  ];

  const competitionHistory = [
    {
      year: "2026",
      tournament: "Maharashtra State Championship",
      gold: 15,
      silver: 12,
      bronze: 8,
      total: 35,
    },
    {
      year: "2026",
      tournament: "District Karate Cup",
      gold: 8,
      silver: 10,
      bronze: 6,
      total: 24,
    },
    {
      year: "2025",
      tournament: "National Inter-Academy Championship",
      gold: 12,
      silver: 9,
      bronze: 11,
      total: 32,
    },
    {
      year: "2025",
      tournament: "Mumbai Open Tournament",
      gold: 10,
      silver: 8,
      bronze: 7,
      total: 25,
    },
    {
      year: "2024",
      tournament: "Western Zone Championship",
      gold: 14,
      silver: 11,
      bronze: 9,
      total: 34,
    },
    {
      year: "2024",
      tournament: "State Level Competition",
      gold: 9,
      silver: 7,
      bronze: 5,
      total: 21,
    },
  ];

  const beltDistribution = [
    { belt: "White Belt", count: 125, percentage: 29 },
    { belt: "Yellow Belt", count: 98, percentage: 23 },
    { belt: "Orange Belt", count: 78, percentage: 18 },
    { belt: "Green Belt", count: 62, percentage: 15 },
    { belt: "Blue Belt", count: 38, percentage: 9 },
    { belt: "Brown Belt", count: 24, percentage: 6 },
  ];

  const topPerformers = [
    {
      name: "Rahul Sharma",
      belt: "Brown Belt",
      tournaments: 12,
      wins: 28,
      winRate: "85%",
    },
    {
      name: "Priya Patel",
      belt: "Blue Belt",
      tournaments: 10,
      wins: 24,
      winRate: "82%",
    },
    {
      name: "Aditya Kumar",
      belt: "Brown Belt",
      tournaments: 11,
      wins: 22,
      winRate: "78%",
    },
    {
      name: "Sneha Desai",
      belt: "Green Belt",
      tournaments: 9,
      wins: 19,
      winRate: "75%",
    },
    {
      name: "Arjun Singh",
      belt: "Blue Belt",
      tournaments: 8,
      wins: 18,
      winRate: "72%",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#8B0000] to-[#660000] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Stats & <span className="text-[#D4AF37]">Records</span>
            </h1>
            <p className="text-xl text-gray-200">
              Tracking excellence, celebrating achievements, and measuring growth
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-white py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { label: "Active Students", value: "425", icon: Users },
              { label: "Championships Won", value: "200+", icon: Trophy },
              { label: "Belt Promotions", value: "150+", icon: Award },
              { label: "Growth Rate", value: "+15%", icon: TrendingUp },
            ].map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <stat.icon className="w-10 h-10 text-[#8B0000] mx-auto mb-3" />
                  <div className="text-3xl font-bold text-[#8B0000] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="enrollment" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              <TabsTrigger value="enrollment">Enrollment</TabsTrigger>
              <TabsTrigger value="competitions">Competitions</TabsTrigger>
              <TabsTrigger value="belts">Belt Distribution</TabsTrigger>
              <TabsTrigger value="performers">Top Performers</TabsTrigger>
            </TabsList>

            {/* Enrollment Tab */}
            <TabsContent value="enrollment">
              <Card>
                <CardHeader>
                  <CardTitle>Student Enrollment History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="font-bold">Year</TableHead>
                          <TableHead className="text-right font-bold">
                            Kids (5-12)
                          </TableHead>
                          <TableHead className="text-right font-bold">
                            Teens (13-17)
                          </TableHead>
                          <TableHead className="text-right font-bold">
                            Adults (18+)
                          </TableHead>
                          <TableHead className="text-right font-bold">
                            Total
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {enrollmentData.map((row) => (
                          <TableRow key={row.year}>
                            <TableCell className="font-semibold">
                              {row.year}
                            </TableCell>
                            <TableCell className="text-right">{row.kids}</TableCell>
                            <TableCell className="text-right">{row.teens}</TableCell>
                            <TableCell className="text-right">{row.adults}</TableCell>
                            <TableCell className="text-right font-bold text-[#8B0000]">
                              {row.total}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="mt-6 p-4 bg-[#8B0000] text-white rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-gray-200 mb-1">
                          Growth (2022-2026)
                        </div>
                        <div className="text-2xl font-bold">+54.5%</div>
                      </div>
                      <TrendingUp className="w-12 h-12 text-[#D4AF37]" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Competitions Tab */}
            <TabsContent value="competitions">
              <Card>
                <CardHeader>
                  <CardTitle>Competition History & Medal Tally</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="font-bold">Year</TableHead>
                          <TableHead className="font-bold">Tournament</TableHead>
                          <TableHead className="text-center font-bold">
                            🥇 Gold
                          </TableHead>
                          <TableHead className="text-center font-bold">
                            🥈 Silver
                          </TableHead>
                          <TableHead className="text-center font-bold">
                            🥉 Bronze
                          </TableHead>
                          <TableHead className="text-center font-bold">
                            Total
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {competitionHistory.map((row, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-semibold">
                              {row.year}
                            </TableCell>
                            <TableCell>{row.tournament}</TableCell>
                            <TableCell className="text-center">{row.gold}</TableCell>
                            <TableCell className="text-center">{row.silver}</TableCell>
                            <TableCell className="text-center">{row.bronze}</TableCell>
                            <TableCell className="text-center font-bold text-[#8B0000]">
                              {row.total}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 bg-yellow-50 border-2 border-yellow-400 rounded-lg text-center">
                      <div className="text-3xl mb-1">🥇</div>
                      <div className="text-2xl font-bold text-yellow-600">68</div>
                      <div className="text-sm text-gray-600">Gold Medals</div>
                    </div>
                    <div className="p-4 bg-gray-50 border-2 border-gray-400 rounded-lg text-center">
                      <div className="text-3xl mb-1">🥈</div>
                      <div className="text-2xl font-bold text-gray-600">57</div>
                      <div className="text-sm text-gray-600">Silver Medals</div>
                    </div>
                    <div className="p-4 bg-orange-50 border-2 border-orange-400 rounded-lg text-center">
                      <div className="text-3xl mb-1">🥉</div>
                      <div className="text-2xl font-bold text-orange-600">46</div>
                      <div className="text-sm text-gray-600">Bronze Medals</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Belt Distribution Tab */}
            <TabsContent value="belts">
              <Card>
                <CardHeader>
                  <CardTitle>Current Belt Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {beltDistribution.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold">{item.belt}</span>
                          <span className="text-sm text-gray-600">
                            {item.count} students ({item.percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-[#8B0000] h-3 rounded-full transition-all"
                            style={{ width: `${item.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-gradient-to-br from-[#8B0000] to-[#660000] text-white rounded-xl">
                    <div className="text-center">
                      <Award className="w-16 h-16 text-[#D4AF37] mx-auto mb-4" />
                      <div className="text-4xl font-bold mb-2">150+</div>
                      <div className="text-lg text-gray-200">
                        Black Belt Students Graduated
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Top Performers Tab */}
            <TabsContent value="performers">
              <Card>
                <CardHeader>
                  <CardTitle>Top Competition Performers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="font-bold">Rank</TableHead>
                          <TableHead className="font-bold">Student Name</TableHead>
                          <TableHead className="font-bold">Belt Level</TableHead>
                          <TableHead className="text-center font-bold">
                            Tournaments
                          </TableHead>
                          <TableHead className="text-center font-bold">
                            Total Wins
                          </TableHead>
                          <TableHead className="text-center font-bold">
                            Win Rate
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {topPerformers.map((performer, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-bold">
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  index === 0
                                    ? "bg-yellow-400"
                                    : index === 1
                                    ? "bg-gray-300"
                                    : index === 2
                                    ? "bg-orange-400"
                                    : "bg-gray-200"
                                }`}
                              >
                                {index + 1}
                              </div>
                            </TableCell>
                            <TableCell className="font-semibold">
                              {performer.name}
                            </TableCell>
                            <TableCell>{performer.belt}</TableCell>
                            <TableCell className="text-center">
                              {performer.tournaments}
                            </TableCell>
                            <TableCell className="text-center">
                              {performer.wins}
                            </TableCell>
                            <TableCell className="text-center font-bold text-[#8B0000]">
                              {performer.winRate}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Be Part of Our <span className="text-[#8B0000]">Success</span>
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join MNKDA and contribute to our legacy of excellence
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/register" className="inline-block">
              <button className="px-8 py-4 bg-[#8B0000] text-white font-semibold rounded-lg hover:bg-[#660000] transition-colors">
                Join MNKDA
              </button>
            </a>
            
          </div>
        </div>
      </section>
    </div>
  );
}
