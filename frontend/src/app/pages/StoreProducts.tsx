import { useState } from "react";
import { Link } from "react-router";
import { ShoppingCart, Star, Filter } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

export function StoreProducts() {
  const [priceFilter, setPriceFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const products = [
    {
      id: 1,
      name: "Premium Karate Gi - Adult",
      category: "Uniforms",
      price: 2499,
      rating: 4.8,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1678804481549-91d137d0e70b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXJhdGUlMjBnaSUyMHVuaWZvcm0lMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzcyNDYwMTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: 2,
      name: "Kids Karate Uniform",
      category: "Uniforms",
      price: 1799,
      rating: 4.7,
      reviews: 203,
      image: "/images/kidswear.jpeg",
    },
    {
      id: 3,
      name: "White Belt",
      category: "Belts",
      price: 199,
      rating: 4.9,
      reviews: 567,
      image: "/images/whitebelt.jpeg",
    },
    {
      id: 4,
      name: "Colored Belt Set",
      category: "Belts",
      price: 349,
      rating: 4.8,
      reviews: 234,
      image: "/images/colorbelt.jpeg",
    },
    {
      id: 5,
      name: "Training Gloves Set",
      category: "Protective Gear",
      price: 899,
      rating: 4.6,
      reviews: 89,
      image: "/images/glove.jpeg",
    },
    {
      id: 6,
      name: "Protective Gear Set",
      category: "Protective Gear",
      price: 1799,
      rating: 4.7,
      reviews: 112,
      image: "/images/protectivegear.jpeg",
    },
    {
      id: 7,
      name: "Focus Mitts Pair",
      category: "Training Equipment",
      price: 699,
      rating: 4.5,
      reviews: 78,
      image: "/images/mitte.jpeg",
    },
    {
      id: 8,
      name: "Kick Shield",
      category: "Training Equipment",
      price: 1299,
      rating: 4.6,
      reviews: 95,
      image: "/images/kickshield.jpeg",
    },
    {
      id: 9,
      name: "MNKDA Gym Bag",
      category: "Accessories",
      price: 599,
      rating: 4.4,
      reviews: 145,
      image: "/images/mnkdabag.jpeg",
    },
    {
      id: 10,
      name: "Water Bottle",
      category: "Accessories",
      price: 249,
      rating: 4.3,
      reviews: 89,
      image: "/images/bottle.jpeg",
    },
    {
      id: 11,
      name: "Training T-Shirt",
      category: "Accessories",
      price: 399,
      rating: 4.5,
      reviews: 167,
      image: "/images/tshirt.jpeg",
    },
    {
      id: 12,
      name: "Head Guard",
      category: "Protective Gear",
      price: 799,
      rating: 4.7,
      reviews: 103,
      image: "/images/headguard.jpeg",
    },
  ];

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      categoryFilter === "all" || product.category === categoryFilter;

    let priceMatch = true;
    if (priceFilter === "under500") {
      priceMatch = product.price < 500;
    } else if (priceFilter === "500to1000") {
      priceMatch = product.price >= 500 && product.price < 1000;
    } else if (priceFilter === "1000to2000") {
      priceMatch = product.price >= 1000 && product.price < 2000;
    } else if (priceFilter === "above2000") {
      priceMatch = product.price >= 2000;
    }

    return categoryMatch && priceMatch;
  });

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#8B0000] to-[#660000] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">All Products</h1>
          <p className="text-gray-200">
            Browse our complete collection of karate equipment
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="bg-white p-4 rounded-lg shadow-sm mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <span className="font-semibold">Filters:</span>
              </div>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">
                    Category
                  </label>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Uniforms">Uniforms</SelectItem>
                      <SelectItem value="Belts">Belts</SelectItem>
                      <SelectItem value="Protective Gear">
                        Protective Gear
                      </SelectItem>
                      <SelectItem value="Training Equipment">
                        Training Equipment
                      </SelectItem>
                      <SelectItem value="Accessories">Accessories</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm text-gray-600 mb-2 block">
                    Price Range
                  </label>
                  <Select value={priceFilter} onValueChange={setPriceFilter}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="All Prices" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Prices</SelectItem>
                      <SelectItem value="under500">Under ₹500</SelectItem>
                      <SelectItem value="500to1000">₹500 - ₹1,000</SelectItem>
                      <SelectItem value="1000to2000">
                        ₹1,000 - ₹2,000
                      </SelectItem>
                      <SelectItem value="above2000">Above ₹2,000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="text-sm text-gray-600">
                {filteredProducts.length} products
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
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
                    <div className="text-xs text-gray-600 uppercase">
                      {product.category}
                    </div>
                    <h3 className="font-semibold">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold">
                          {product.rating}
                        </span>
                      </div>
                      <span className="text-xs text-gray-600">
                        ({product.reviews})
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xl font-bold text-[#8B0000]">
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

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No products found matching your filters
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setPriceFilter("all");
                  setCategoryFilter("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
