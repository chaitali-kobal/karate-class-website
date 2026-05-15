import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Calendar, Award, BookOpen, Trophy, User, Target, Clock, DollarSign } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

const API = "http://localhost:5000/api";

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

interface Profile {
  belt_rank: string;
  belt_color: string;
  course: string;
  classes_attended: number;
  tournament_wins: number;
  attendance_rate: number;
  hours_trained: number;
  katas_learned: number;
  tournaments: number;
  next_belt_test: string;
  status: string;
  total_fees: number;
  fees_paid: number;
  fees_remaining: number;
  last_payment_date: string;
}

export function Portal() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [student, setStudent] = useState<Student | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("currentUser");
    if (!saved) { navigate("/login"); return; }
    const currentUser = JSON.parse(saved);
    if (currentUser.role !== "student") { navigate("/login"); return; }
    fetchData(currentUser.id);
  }, []);

  const fetchData = async (id: number) => {
    try {
      const res1 = await fetch(`${API}/auth/users/${id}`);
      if (!res1.ok) throw new Error("Failed to fetch student");
      const studentData = await res1.json();
      setStudent(studentData);

      const res2 = await fetch(`${API}/profiles/${id}`);
      if (res2.ok) {
        const profileData = await res2.json();
        setProfile(profileData);
      }
    } catch {
      alert("Could not load your profile. Is the backend running?");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  const upcomingClasses = [
    { day: "Monday",    time: "5:00 PM - 6:00 PM",  type: "Kata Training" },
    { day: "Wednesday", time: "5:00 PM - 6:00 PM",  type: "Kumite Practice" },
    { day: "Friday",    time: "5:00 PM - 6:00 PM",  type: "General Training" },
    { day: "Saturday",  time: "9:00 AM - 10:00 AM", type: "Competition Team" },
  ];

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500 text-lg">Loading your profile...</p>
    </div>
  );

  if (!student) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-red-500">Could not load profile. Please login again.</p>
    </div>
  );

  const feePercent = profile && profile.total_fees > 0
    ? Math.round((Number(profile.fees_paid) / Number(profile.total_fees)) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Top Navbar ── */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#8B0000] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">MNKDA</h1>
                <p className="text-xs text-gray-500">Karate and Dance Association</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-full">
                <div className="w-7 h-7 bg-[#8B0000] rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-800">{student.first_name} {student.last_name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-[#8B0000] text-white text-sm rounded-lg font-medium hover:bg-[#660000] transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="py-4 px-4">
        <div className="container mx-auto max-w-7xl">

          {/* Welcome Banner — reduced bottom margin */}
          <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] text-white rounded-xl p-6 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-0.5">
                  Welcome back, {student.first_name} {student.last_name}!
                </h1>
                <p className="text-gray-200 text-sm">Continue your karate journey</p>
              </div>
              {profile && (
                <div className="text-center hidden md:block">
                  <div
                    className="w-14 h-14 rounded-full border-4 border-white mx-auto mb-1"
                    style={{ backgroundColor: profile.belt_color || '#D1D5DB' }}
                  />
                  <p className="text-yellow-300 font-bold text-sm">{profile.belt_rank}</p>
                </div>
              )}
            </div>
          </div>

          {/* ── Tabs — */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>

            {/* Tab bar: auto-fit 5 columns, no forced grid-cols-6 */}
            <TabsList className="w-full grid grid-cols-5 mb-4 p-0 h-auto bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              {[
                { value: "dashboard",    icon: Target,      label: "Dashboard" },
                { value: "schedule",     icon: Calendar,    label: "Schedule" },
                { value: "progress",     icon: Award,       label: "Progress" },
                { value: "fees",         icon: DollarSign,  label: "Fees" },
                { value: "achievements", icon: Trophy,      label: "Achievements" },
              ].map(({ value, icon: Icon, label }) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="
                    flex-1 flex items-center justify-center gap-1.5
                    py-3 px-2 text-sm font-medium
                    text-gray-500 border-b-2 border-transparent
                    rounded-none transition-all
                    data-[state=active]:text-[#8B0000]
                    data-[state=active]:border-b-2
                    data-[state=active]:border-[#8B0000]
                    data-[state=active]:bg-red-50
                    hover:text-[#8B0000] hover:bg-red-50
                  "
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline">{label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* ── Dashboard Tab ── */}
            <TabsContent value="dashboard" className="space-y-4 mt-1">

              {/* Personal Info */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-[#8B0000]">Your Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      { label: 'Full Name',    value: `${student.first_name} ${student.last_name}` },
                      { label: 'Email',        value: student.email },
                      { label: 'Phone',        value: student.phone },
                      { label: 'Date of Birth',value: student.dob ? new Date(student.dob).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" }) : "N/A" },
                      { label: 'Gender',       value: student.gender },
                      { label: 'City & State', value: `${student.city}, ${student.state}` },
                    ].map(({ label, value }) => (
                      <div key={label} className="p-3 bg-red-50 rounded-lg border-l-4 border-[#8B0000]">
                        <p className="text-xs font-semibold uppercase tracking-widest text-[#8B0000] mb-1">{label}</p>
                        <p className="text-sm font-semibold text-gray-900">{value}</p>
                      </div>
                    ))}
                    <div className="p-3 bg-red-50 rounded-lg border-l-4 border-[#8B0000] md:col-span-2 lg:col-span-3">
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#8B0000] mb-1">Address</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {student.address}, {student.city}, {student.state} - {student.pincode}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Karate Stats */}
              <div className="grid md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-[#8B0000] text-base">
                      <Clock className="w-5 h-5" />Classes Attended
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold mb-1">{profile?.classes_attended || 0}</div>
                    <p className="text-sm text-gray-600">Total classes</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-[#8B0000] text-base">
                      <Award className="w-5 h-5" />Belt Rank
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3 mt-1">
                      <div
                        className="w-10 h-10 rounded-full border-2 border-gray-300"
                        style={{ backgroundColor: profile?.belt_color || '#D1D5DB' }}
                      />
                      <div>
                        <div className="text-lg font-bold text-[#8B0000]">{profile?.belt_rank || 'White Belt'}</div>
                        <p className="text-xs text-gray-500">{profile?.course || 'Not assigned'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-[#8B0000] text-base">
                      <Trophy className="w-5 h-5" />Tournament Wins
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold mb-1">{profile?.tournament_wins || 0}</div>
                    <p className="text-sm text-gray-600">Gold medals earned</p>
                  </CardContent>
                </Card>
              </div>

              {/* Upcoming Classes */}
              <Card>
                <CardHeader className="pb-2"><CardTitle>Upcoming Classes</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {upcomingClasses.map((cls, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-semibold">{cls.day}</div>
                          <div className="text-sm text-gray-600">{cls.type}</div>
                        </div>
                        <div className="text-sm text-[#8B0000] font-semibold">{cls.time}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* ── Schedule Tab ── */}
            <TabsContent value="schedule" className="mt-0">
              <Card>
                <CardHeader className="pb-2"><CardTitle>Weekly Class Schedule</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { day: "Monday",    classes: ["5:00 PM - Kata Training", "6:00 PM - Advanced Class"] },
                      { day: "Tuesday",   classes: ["5:00 PM - Kids Karate", "6:00 PM - Teen Program"] },
                      { day: "Wednesday", classes: ["5:00 PM - Kumite Practice", "6:00 PM - Competition Team"] },
                      { day: "Thursday",  classes: ["5:00 PM - Kids Karate", "6:00 PM - Adult Class"] },
                      { day: "Friday",    classes: ["5:00 PM - General Training", "6:00 PM - Open Practice"] },
                      { day: "Saturday",  classes: ["9:00 AM - Competition Team", "10:00 AM - Belt Testing"] },
                      { day: "Sunday",    classes: ["Closed - Rest Day"] },
                    ].map((schedule, index) => (
                      <div key={index} className="border-l-4 border-[#8B0000] pl-4 py-2">
                        <h3 className="font-semibold text-lg mb-1">{schedule.day}</h3>
                        <div className="space-y-0.5">
                          {schedule.classes.map((cls, idx) => (
                            <p key={idx} className="text-sm text-gray-600">{cls}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* ── Progress Tab ── */}
            <TabsContent value="progress" className="mt-0">
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2"><CardTitle>Belt Progression</CardTitle></CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {[
                        { belt: "White Belt",  color: "#D1D5DB" },
                        { belt: "Yellow Belt", color: "#EAB308" },
                        { belt: "Orange Belt", color: "#F97316" },
                        { belt: "Green Belt",  color: "#22C55E" },
                        { belt: "Blue Belt",   color: "#3B82F6" },
                        { belt: "Brown Belt",  color: "#92400E" },
                        { belt: "Black Belt",  color: "#111111" },
                      ].map((item) => {
                        const isCurrent = profile?.belt_rank === item.belt;
                        return (
                          <div
                            key={item.belt}
                            className={`flex items-center gap-4 p-3 rounded-lg ${isCurrent ? "bg-[#8B0000] text-white" : "bg-gray-50"}`}
                          >
                            <div
                              className="w-9 h-9 rounded-full border-2 border-gray-300 shrink-0"
                              style={{ backgroundColor: item.color }}
                            />
                            <div className="flex-1">
                              <div className={`font-semibold ${isCurrent ? "text-white" : "text-gray-900"}`}>{item.belt}</div>
                              {isCurrent && <div className="text-xs text-red-100">Current Rank</div>}
                            </div>
                            {isCurrent && (
                              <span className="text-xs bg-yellow-400 text-gray-900 px-2 py-1 rounded-full font-bold">YOU ARE HERE</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2"><CardTitle>Training Statistics</CardTitle></CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Classes',         value: profile?.classes_attended || 0 },
                        { label: 'Hours Trained',   value: profile?.hours_trained || 0 },
                        { label: 'Katas Learned',   value: profile?.katas_learned || 0 },
                        { label: 'Tournaments',     value: profile?.tournaments || 0 },
                        { label: 'Tournament Wins', value: profile?.tournament_wins || 0 },
                        { label: 'Attendance %',    value: `${profile?.attendance_rate || 0}%` },
                      ].map(({ label, value }) => (
                        <div key={label} className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-[#8B0000]">{value}</div>
                          <div className="text-sm text-gray-600">{label}</div>
                        </div>
                      ))}
                    </div>
                    {profile?.next_belt_test && (
                      <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-sm font-medium text-yellow-800">
                          🥋 Next Belt Test: {new Date(profile.next_belt_test).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* ── Fees Tab ── */}
            <TabsContent value="fees" className="mt-0">
              <div className="space-y-4">
                {profile ? (
                  <>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-white rounded-lg p-5 border-l-4 border-gray-400 shadow-sm">
                        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">Total Fees</p>
                        <p className="text-3xl font-bold text-gray-900">₹{Number(profile.total_fees).toLocaleString()}</p>
                      </div>
                      <div className="bg-white rounded-lg p-5 border-l-4 border-green-600 shadow-sm">
                        <p className="text-xs font-semibold uppercase tracking-widest text-green-600 mb-2">Amount Paid</p>
                        <p className="text-3xl font-bold text-green-600">₹{Number(profile.fees_paid).toLocaleString()}</p>
                      </div>
                      <div className="bg-white rounded-lg p-5 border-l-4 border-red-600 shadow-sm">
                        <p className="text-xs font-semibold uppercase tracking-widest text-red-600 mb-2">Amount Remaining</p>
                        <p className="text-3xl font-bold text-red-600">₹{Number(profile.fees_remaining).toLocaleString()}</p>
                      </div>
                    </div>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-[#8B0000]">Payment Progress</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="mb-2 flex justify-between text-sm font-medium">
                          <span className="text-gray-600">Paid</span>
                          <span className="text-[#8B0000] font-bold">{feePercent}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-4">
                          <div
                            className="bg-green-600 h-4 rounded-full transition-all duration-700"
                            style={{ width: `${feePercent}%` }}
                          />
                        </div>
                        <div className="mt-3 grid md:grid-cols-2 gap-3">
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 mb-1">Last Payment Date</p>
                            <p className="font-semibold text-gray-900">
                              {profile.last_payment_date
                                ? new Date(profile.last_payment_date).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })
                                : "No payment yet"}
                            </p>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-xs text-gray-500 mb-1">Payment Status</p>
                            <p className={`font-semibold ${Number(profile.fees_remaining) === 0 ? "text-green-600" : "text-orange-600"}`}>
                              {Number(profile.fees_remaining) === 0 ? "✅ Fully Paid" : "⏳ Pending"}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                ) : (
                  <Card>
                    <CardContent className="py-10 text-center">
                      <DollarSign className="w-14 h-14 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 text-lg">No fee information available yet</p>
                      <p className="text-gray-400 text-sm mt-1">Please contact admin to set up your profile</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* ── Achievements Tab ── */}
            <TabsContent value="achievements" className="mt-0">
              <Card>
                <CardHeader className="pb-2"><CardTitle>Your Achievements</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { title: "Registered Member",                  subtitle: "Welcome to MNKDA!",         icon: User },
                      { title: profile?.belt_rank || "White Belt",   subtitle: "Current Belt Rank",          icon: Award },
                      { title: `${profile?.tournament_wins || 0} Wins`, subtitle: "Tournament Victories",    icon: Trophy },
                      { title: `${profile?.classes_attended || 0} Classes`, subtitle: "Total Classes Attended", icon: Target },
                      { title: `${profile?.katas_learned || 0} Katas`,  subtitle: "Katas Learned",          icon: BookOpen },
                      { title: `${profile?.hours_trained || 0} Hours`,  subtitle: "Total Training Hours",   icon: Clock },
                    ].map((achievement, index) => {
                      const Icon = achievement.icon;
                      return (
                        <div
                          key={index}
                          className="text-center p-5 bg-gradient-to-br from-[#8B0000] to-[#660000] text-white rounded-xl"
                        >
                          <div className="w-14 h-14 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-3">
                            <Icon className="w-7 h-7 text-[#8B0000]" />
                          </div>
                          <h3 className="font-semibold text-base mb-0.5">{achievement.title}</h3>
                          <p className="text-sm text-red-200">{achievement.subtitle}</p>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

          </Tabs>
        </div>
      </div>
    </div>
  );
}


