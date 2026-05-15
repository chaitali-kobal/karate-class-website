import { Link } from "react-router";
import { ShoppingCart, ArrowRight, Star } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Store() {
  const featuredProducts = [
    {
      id: 1,
      name: "Premium Karate Gi",
      price: 2499,
      image: "https://images.unsplash.com/photo-1678804481549-91d137d0e70b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXJhdGUlMjBnaSUyMHVuaWZvcm0lMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzcyNDYwMTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.8,
      reviews: 156,
    },
    {
      id: 2,
      name: "Training Gloves Set",
      price: 899,
      image: "/images/glove.jpeg",
      rating: 4.6,
      reviews: 89,
    },
    {
      id: 3,
      name: "Belt Collection",
      price: 349,
      image: "/images/colorbelt.jpeg",
      rating: 4.9,
      reviews: 234,
    },
    {
      id: 4,
      name: "Protective Gear Set",
      price: 1799,
      image: "/images/protectivegear.jpeg",
      rating: 4.7,
      reviews: 112,
    },
  ];

  const categories = [
    { name: "Uniforms", count: 15, icon: "👘" },
    { name: "Belts", count: 8, icon: "🥋" },
    { name: "Protective Gear", count: 12, icon: "🛡️" },
    { name: "Training Equipment", count: 20, icon: "🥊" },
    { name: "Accessories", count: 25, icon: "🎽" },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#8B0000] to-[#660000] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              MNKDA Karate <span className="text-[#D4AF37]">Store</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Premium karate equipment and gear for students and practitioners
            </p>
            <Link to="/store/products">
              <Button
                size="lg"
                className="bg-[#D4AF37] text-black hover:bg-[#B8941F]"
              >
                Shop All Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-5xl mx-auto">
            {categories.map((category, index) => (
              <Link key={index} to="/store/products">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">{category.icon}</div>
                    <h3 className="font-semibold mb-1">{category.name}</h3>
                    <p className="text-xs text-gray-600">
                      {category.count} items
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="text-[#8B0000]">Products</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Top-rated equipment trusted by our students
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {featuredProducts.map((product) => (
              <Card
                key={product.id}
                className="hover:shadow-xl transition-shadow overflow-hidden"
              >
                <Link to={`/store/product/${product.id}`}>
                  <div className="aspect-square bg-gray-200">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4 space-y-3">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold">
                          {product.rating}
                        </span>
                      </div>
                      <span className="text-xs text-gray-600">
                        ({product.reviews} reviews)
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-[#8B0000]">
                        ₹{product.price}
                      </span>
                      <Button
                        size="sm"
                        className="bg-[#8B0000] hover:bg-[#660000]"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/store/products">
              <Button
                size="lg"
                variant="outline"
                className="border-[#8B0000] text-[#8B0000] hover:bg-[#8B0000] hover:text-white"
              >
                View All Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: "🚚",
                title: "Free Delivery",
                description: "On orders above ₹2,000",
              },
              {
                icon: "✅",
                title: "Quality Guaranteed",
                description: "Certified karate equipment",
              },
              {
                icon: "💳",
                title: "Secure Payment",
                description: "UPI, Cards, Net Banking",
              },
              {
                icon: "↩️",
                title: "Easy Returns",
                description: "30-day return policy",
              },
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h3 className="font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[#8B0000] to-[#660000] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Student Discount Available
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            MNKDA students get 15% off on all store purchases
          </p>
          <Link to="/login">
            <Button
              size="lg"
              className="bg-[#D4AF37] text-black hover:bg-[#B8941F]"
            >
              Login to Get Discount
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
