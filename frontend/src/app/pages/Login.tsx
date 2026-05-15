import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, UserCircle, Shield } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const API = "http://localhost:5000/api";

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [error, setError] = useState("");
  const [adminError, setAdminError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ── Student Login ─────────────────────────────────────────
  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const email = (document.getElementById("student-email") as HTMLInputElement).value;
    const password = (document.getElementById("student-password") as HTMLInputElement).value;

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        setError("Invalid email or password");
        return;
      }

      const data = await response.json();

      // Save user to localStorage
      localStorage.setItem("currentUser", JSON.stringify({
        id: data.id,
        name: data.name,
        email: data.email,
        role: "student",
      }));

      navigate("/portal");

    } catch {
      setError("Network error — is your backend running?");
    } finally {
      setLoading(false);
    }
  };

  // ── Admin Login ───────────────────────────────────────────
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError("");

    const email = (document.getElementById("admin-email") as HTMLInputElement).value;
    const password = (document.getElementById("admin-password") as HTMLInputElement).value;

    if (!email || !password) {
      setAdminError("Please fill in all fields");
      return;
    }

    // Hardcoded admin credentials
    if (email === "admin@portal.com" && password === "admin123") {
      localStorage.setItem("currentUser", JSON.stringify({
        id: 0,
        name: "Admin",
        email: email,
        role: "admin",
      }));
      navigate("/admin");
    } else {
      setAdminError("Invalid admin credentials");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-3">
            Welcome to <span className="text-[#8B0000]">MNKDA</span>
          </h1>
          <p className="text-gray-600">Login to access your portal</p>
        </div>

        <Tabs defaultValue="student" className="max-w-md mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="student" className="flex items-center gap-2">
              <UserCircle className="w-4 h-4" />
              Student
            </TabsTrigger>
            <TabsTrigger value="admin" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Admin
            </TabsTrigger>
          </TabsList>

          {/* ── Student Tab ── */}
          <TabsContent value="student">
            <Card>
              <CardHeader>
                <CardTitle>Student Login</CardTitle>
                <CardDescription>
                  Access your training portal and progress
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleStudentLogin}>

                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                      {error}
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="student-email">Email</Label>
                    <Input
                      id="student-email"
                      type="email"
                      placeholder="student@example.com"
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="student-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="student-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className="bg-white pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span className="text-gray-600">Remember me</span>
                    </label>
                    <a href="#" className="text-[#8B0000] hover:underline">Forgot password?</a>
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#8B0000] hover:bg-[#660000]"
                  >
                    {loading ? "Signing in..." : "Sign In"}
                  </Button>

                  <p className="text-center text-sm text-gray-600">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-[#8B0000] font-semibold hover:underline">
                      Register here
                    </Link>
                  </p>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Admin Tab ── */}
          <TabsContent value="admin">
            <Card>
              <CardHeader>
                <CardTitle>Admin Login</CardTitle>
                <CardDescription>
                  Access administrative dashboard
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleAdminLogin}>

                  {adminError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                      {adminError}
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="admin-email">Admin Email</Label>
                    <Input
                      id="admin-email"
                      type="email"
                      placeholder="Enter Admin Name"
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="admin-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="admin-password"
                        type={showAdminPassword ? "text" : "password"}
                        placeholder="Enter Admin Password"
                        className="bg-white pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowAdminPassword(!showAdminPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      >
                        {showAdminPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#8B0000] hover:bg-[#660000]"
                  >
                    Sign In
                  </Button>

                  
                </form>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}
