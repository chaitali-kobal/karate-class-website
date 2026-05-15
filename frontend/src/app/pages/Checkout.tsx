import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Separator } from "../components/ui/separator";
import { useCart } from "../context/CartContext";

const API = "http://localhost:5000/api";

export function Checkout() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "",
    phone: "", address: "", city: "", state: "", pincode: "",
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 2000 ? 0 : 100;
  const total = subtotal + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
    setErrors({ ...errors, [e.target.id]: "" });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone)) e.phone = "Valid 10-digit mobile required";
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.state.trim()) e.state = "Required";
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode)) e.pincode = "Valid 6-digit pincode required";
    return e;
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) { alert("Your cart is empty!"); return; }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

    setLoading(true);
    try {
      const res = await fetch(`${API}/orders/place`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: currentUser.id || null,
          first_name: form.firstName,
          last_name: form.lastName,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
          payment_method: "COD",
          subtotal,
          shipping,
          total,
          items: cart.map(item => ({
            product_id: item.product_id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            size: item.size,
          })),
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.error || "Failed to place order");
        return;
      }

      const data = await res.json();
      clearCart();
      alert(`Order placed successfully! Order ID: #${data.orderId}`);
      navigate("/store");

    } catch {
      alert("Network error — is your backend running?");
    } finally {
      setLoading(false);
    }
  };

  const ErrorMsg = ({ field }: { field: string }) =>
    errors[field] ? <p className="text-red-500 text-xs mt-1">{errors[field]}</p> : null;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-20 h-20 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add some products to your cart first</p>
          <Link to="/store/products">
            <Button className="bg-[#8B0000] hover:bg-[#660000]">Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#8B0000] to-[#660000] text-white py-8">
        <div className="container mx-auto px-4">
          <Link to="/store/products" className="inline-flex items-center gap-2 text-white hover:text-[#D4AF37] mb-4">
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
          <h1 className="text-3xl font-bold">Checkout</h1>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

            {/* Left — Forms */}
            <div className="lg:col-span-2 space-y-6">

              {/* Contact */}
              <Card>
                <CardHeader><CardTitle>Contact Information</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" placeholder="your.email@example.com" className="bg-white" value={form.email} onChange={handleChange} />
                      <ErrorMsg field="email" />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input id="phone" type="tel" placeholder="9876543210" maxLength={10} className="bg-white" value={form.phone} onChange={handleChange}
                        onKeyPress={(e) => { if (!/[0-9]/.test(e.key)) e.preventDefault(); }} />
                      <ErrorMsg field="phone" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping */}
              <Card>
                <CardHeader><CardTitle>Shipping Address</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" placeholder="First name" className="bg-white" value={form.firstName} onChange={handleChange}
                        onKeyPress={(e) => { if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault(); }} />
                      <ErrorMsg field="firstName" />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" placeholder="Last name" className="bg-white" value={form.lastName} onChange={handleChange}
                        onKeyPress={(e) => { if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault(); }} />
                      <ErrorMsg field="lastName" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="address">Address *</Label>
                    <Input id="address" placeholder="Street address" className="bg-white" value={form.address} onChange={handleChange} />
                    <ErrorMsg field="address" />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="city">City *</Label>
                      <Input id="city" placeholder="City" className="bg-white" value={form.city} onChange={handleChange}
                        onKeyPress={(e) => { if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault(); }} />
                      <ErrorMsg field="city" />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="state">State *</Label>
                      <Input id="state" placeholder="Maharashtra" className="bg-white" value={form.state} onChange={handleChange}
                        onKeyPress={(e) => { if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault(); }} />
                      <ErrorMsg field="state" />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="pincode">Pin Code *</Label>
                      <Input id="pincode" placeholder="400001" maxLength={6} className="bg-white" value={form.pincode} onChange={handleChange}
                        onKeyPress={(e) => { if (!/[0-9]/.test(e.key)) e.preventDefault(); }} />
                      <ErrorMsg field="pincode" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment */}
              <Card>
                <CardHeader><CardTitle>Payment Method</CardTitle></CardHeader>
                <CardContent>
                  <label className="flex items-center gap-3 p-4 border-2 rounded-lg bg-red-50">
                    <div className="flex-1">
                      <div className="font-semibold">Cash on Delivery</div>
                      <div className="text-sm text-gray-600">Pay when you receive (only COD available)</div>
                    </div>
                    <div className="text-2xl">💵</div>
                  </label>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mt-4">
                    <p className="text-sm text-blue-800">
                      <strong>Student Discount:</strong> MNKDA students get 15% off!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right — Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-4 space-y-6">

                {/* Cart Items */}
                <Card>
                  <CardHeader><CardTitle>Order Summary ({cart.length} item{cart.length > 1 ? 's' : ''})</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.product_id} className="flex gap-4">
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm mb-1">{item.name}</h4>
                          {item.size && <p className="text-xs text-gray-600 mb-1">Size: {item.size}</p>}
                          <div className="flex items-center gap-2 mb-1">
                            <button onClick={() => updateQuantity(item.product_id, item.quantity - 1)} className="w-6 h-6 border rounded text-sm hover:bg-gray-100">-</button>
                            <span className="text-sm font-medium">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.product_id, item.quantity + 1)} className="w-6 h-6 border rounded text-sm hover:bg-gray-100">+</button>
                          </div>
                          <p className="font-bold text-[#8B0000]">₹{item.price * item.quantity}</p>
                        </div>
                        <button onClick={() => removeFromCart(item.product_id)} className="text-gray-400 hover:text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Price Breakdown */}
                <Card>
                  <CardContent className="p-6 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Shipping</span>
                      <span className={`font-semibold ${shipping === 0 ? "text-green-600" : ""}`}>
                        {shipping === 0 ? "FREE" : `₹${shipping}`}
                      </span>
                    </div>
                    {shipping === 0 && (
                      <div className="text-xs text-green-600 bg-green-50 p-2 rounded">
                        🎉 Free shipping on orders above ₹2,000!
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between">
                      <span className="font-bold text-lg">Total</span>
                      <span className="font-bold text-xl text-[#8B0000]">₹{total}</span>
                    </div>
                    <Button
                      size="lg"
                      className="w-full bg-[#8B0000] hover:bg-[#660000]"
                      onClick={handlePlaceOrder}
                      disabled={loading}
                    >
                      {loading ? "Placing Order..." : "Place Order"}
                    </Button>
                    <p className="text-xs text-gray-600 text-center">
                      By placing your order, you agree to our terms and conditions
                    </p>
                  </CardContent>
                </Card>

              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
