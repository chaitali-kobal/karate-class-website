import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

// ── Validation Rules ──────────────────────────────────────────────────────────

const ONLY_LETTERS = /^[a-zA-Z\s]+$/;
const ONLY_NUMBERS = /^\d+$/;
const PHONE_REGEX  = /^[6-9]\d{9}$/;           // Indian mobile: starts 6-9, 10 digits
const EMAIL_REGEX  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PINCODE_REGEX = /^\d{6}$/;
const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

function getAge(dob: string): number {
  const today = new Date();
  const birthDate = new Date(dob);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
  return age;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function Register() {

  const navigate = useNavigate();
  const [showPassword, setShowPassword]       = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [gender, setGender]                   = useState("");
  const [loading, setLoading]                 = useState(false);

  // Individual field errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ── Field-level validators ────────────────────────────────────────────────

  const validate = (fields: Record<string, string>, gen: string): Record<string, string> => {
    const e: Record<string, string> = {};

    // 1. Character validation — names, city, state only letters
    if (!fields.firstName.trim())
      e.firstName = "First name is required.";
    else if (!ONLY_LETTERS.test(fields.firstName))
      e.firstName = "First name must contain only letters.";
    else if (fields.firstName.trim().length < 2)
      e.firstName = "First name must be at least 2 characters.";

    if (!fields.lastName.trim())
      e.lastName = "Last name is required.";
    else if (!ONLY_LETTERS.test(fields.lastName))
      e.lastName = "Last name must contain only letters.";

    if (!fields.city.trim())
      e.city = "City is required.";
    else if (!ONLY_LETTERS.test(fields.city))
      e.city = "City must contain only letters.";

    if (!fields.state.trim())
      e.state = "State is required.";
    else if (!ONLY_LETTERS.test(fields.state))
      e.state = "State must contain only letters.";

    // 2. Date validation — must be valid & age 5–100
    if (!fields.dob)
      e.dob = "Date of birth is required.";
    else {
      const age = getAge(fields.dob);
      if (new Date(fields.dob) > new Date())
        e.dob = "Date of birth cannot be in the future.";
      else if (age < 5)
        e.dob = "Student must be at least 5 years old.";
      else if (age > 100)
        e.dob = "Please enter a valid date of birth.";
    }

    // Gender
    if (!gen)
      e.gender = "Please select a gender.";

    // 3. Email validation
    if (!fields.email.trim())
      e.email = "Email is required.";
    else if (!EMAIL_REGEX.test(fields.email))
      e.email = "Please enter a valid email address.";

    // 4. Phone number validation — Indian 10-digit mobile
    if (!fields.phone.trim())
      e.phone = "Phone number is required.";
    else if (!ONLY_NUMBERS.test(fields.phone.replace(/\s/g, "")))
      e.phone = "Phone number must contain only digits.";
    else if (!PHONE_REGEX.test(fields.phone.replace(/\s/g, "")))
      e.phone = "Enter a valid 10-digit Indian mobile number.";

    // Address
    if (!fields.address.trim())
      e.address = "Address is required.";
    else if (fields.address.trim().length < 10)
      e.address = "Please enter a complete address (min 10 characters).";

    // Pincode — 6 digits only
    if (!fields.pincode.trim())
      e.pincode = "Pin code is required.";
    else if (!PINCODE_REGEX.test(fields.pincode))
      e.pincode = "Pin code must be exactly 6 digits.";

    // Password — min 8 chars, 1 uppercase, 1 number, 1 special char
    if (!fields.password)
      e.password = "Password is required.";
    else if (!PASSWORD_REGEX.test(fields.password))
      e.password = "Min 8 chars, 1 uppercase, 1 number, 1 special character (@$!%*?&).";

    // Confirm password
    if (!fields.confirmPassword)
      e.confirmPassword = "Please confirm your password.";
    else if (fields.password !== fields.confirmPassword)
      e.confirmPassword = "Passwords do not match.";

    return e;
  };

  // ── Submit ────────────────────────────────────────────────────────────────

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const fields = {
      firstName:       (document.getElementById("firstName")       as HTMLInputElement).value,
      lastName:        (document.getElementById("lastName")        as HTMLInputElement).value,
      dob:             (document.getElementById("dob")             as HTMLInputElement).value,
      email:           (document.getElementById("email")           as HTMLInputElement).value,
      phone:           (document.getElementById("phone")           as HTMLInputElement).value,
      address:         (document.getElementById("address")         as HTMLInputElement).value,
      city:            (document.getElementById("city")            as HTMLInputElement).value,
      state:           (document.getElementById("state")           as HTMLInputElement).value,
      pincode:         (document.getElementById("pincode")         as HTMLInputElement).value,
      password:        (document.getElementById("password")        as HTMLInputElement).value,
      confirmPassword: (document.getElementById("confirmPassword") as HTMLInputElement).value,
    };

    // Run all validations
    const validationErrors = validate(fields, gender);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return; // Stop if errors

    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: fields.firstName,
          lastName:  fields.lastName,
          dob:       fields.dob,
          gender:    gender,
          email:     fields.email,
          phone:     fields.phone,
          address:   fields.address,
          city:      fields.city,
          state:     fields.state,
          pincode:   fields.pincode,
          password:  fields.password,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        // 5. Duplicate email check — backend returns 400 if email exists
        if (data.error === "Email already registered") {
          setErrors({ email: "This email is already registered. Please login." });
        } else {
          alert(data.error || `Registration failed: ${response.status}`);
        }
        return;
      }

      alert("Registration Successful! Please login.");
      navigate("/login");

    } catch {
      alert("Network error — is your backend server running?");
    } finally {
      setLoading(false);
    }
  };

  // ── Helper: error message display ────────────────────────────────────────

  const ErrorMsg = ({ field }: { field: string }) =>
    errors[field] ? (
      <p className="text-red-600 text-xs mt-1">{errors[field]}</p>
    ) : null;

  const inputClass = (field: string) =>
    `bg-white ${errors[field] ? "border-red-500 focus:ring-red-500" : ""}`;

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="container mx-auto max-w-3xl">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-3">
            Join <span className="text-[#8B0000]">MNKDA</span>
          </h1>
          <p className="text-gray-600">Begin your karate journey today</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Student Registration</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>

              {/* ── Personal Information ── */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-[#8B0000]">Personal Information</h3>
                <div className="grid md:grid-cols-2 gap-4">

                  <div className="space-y-1">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" placeholder="Enter first name" className={inputClass("firstName")} />
                    <ErrorMsg field="firstName" />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" placeholder="Enter last name" className={inputClass("lastName")} />
                    <ErrorMsg field="lastName" />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="dob">Date of Birth *</Label>
                    <Input
                      id="dob"
                      type="date"
                      className={inputClass("dob")}
                      max={new Date().toISOString().split("T")[0]}
                    />
                    <ErrorMsg field="dob" />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="gender">Gender *</Label>
                    <Select onValueChange={(value) => {
                      setGender(value);
                      setErrors(prev => ({ ...prev, gender: "" }));
                    }}>
                      <SelectTrigger className={`bg-white ${errors.gender ? "border-red-500" : ""}`}>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <ErrorMsg field="gender" />
                  </div>

                </div>
              </div>

              {/* ── Contact Information ── */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-[#8B0000]">Contact Information</h3>
                <div className="grid md:grid-cols-2 gap-4">

                  <div className="space-y-1">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" className={inputClass("email")} />
                    <ErrorMsg field="email" />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="9876543210"
                      maxLength={10}
                      className={inputClass("phone")}
                      onKeyPress={(e) => {
                        if (!/[0-9]/.test(e.key)) e.preventDefault(); // Block non-numeric input
                      }}
                    />
                    <ErrorMsg field="phone" />
                  </div>

                  <div className="space-y-1 md:col-span-2">
                    <Label htmlFor="address">Address *</Label>
                    <Input id="address" placeholder="Street address" className={inputClass("address")} />
                    <ErrorMsg field="address" />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      placeholder="City"
                      className={inputClass("city")}
                      onKeyPress={(e) => {
                        if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault(); // Block numbers in city
                      }}
                    />
                    <ErrorMsg field="city" />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      placeholder="Maharashtra"
                      className={inputClass("state")}
                      onKeyPress={(e) => {
                        if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault(); // Block numbers in state
                      }}
                    />
                    <ErrorMsg field="state" />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="pincode">Pin Code *</Label>
                    <Input
                      id="pincode"
                      placeholder="400001"
                      maxLength={6}
                      className={inputClass("pincode")}
                      onKeyPress={(e) => {
                        if (!/[0-9]/.test(e.key)) e.preventDefault(); // Block non-numeric
                      }}
                    />
                    <ErrorMsg field="pincode" />
                  </div>

                </div>
              </div>

              {/* ── Account Setup ── */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-[#8B0000]">Account Setup</h3>
                <div className="grid md:grid-cols-2 gap-4">

                  <div className="space-y-1">
                    <Label htmlFor="password">Password *</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Min 8 chars, 1 uppercase, 1 number, 1 special"
                        className={`${inputClass("password")} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    <ErrorMsg field="password" />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="confirmPassword">Confirm Password *</Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm password"
                        className={`${inputClass("confirmPassword")} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    <ErrorMsg field="confirmPassword" />
                  </div>

                </div>
              </div>

              {/* ── Submit ── */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#8B0000] hover:bg-[#660000]"
                >
                  {loading ? "Registering..." : "Complete Registration"}
                </Button>
                <Link to="/login" className="flex-1">
                  <Button type="button" variant="outline" className="w-full">
                    Already have an account?
                  </Button>
                </Link>
              </div>

            </form>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
