import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { ShoppingCart, Star, ArrowLeft, Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { useCart } from "../context/CartContext";

const API = "http://localhost:5000/api";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  original_price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  in_stock: boolean;
}

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    setLoading(true);
    // Fetch clicked product
    fetch(`${API}/products/${id}`)
      .then(res => res.json())
      .then(data => { setProduct(data); setLoading(false); })
      .catch(() => setLoading(false));

    // Fetch all products for related section
    fetch(`${API}/products`)
      .then(res => res.json())
      .then(data => setAllProducts(data))
      .catch(() => {});
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      product_id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      size: selectedSize,
    });
    navigate("/store/checkout");
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading product...</div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center text-red-500">Product not found</div>;

  const sizes = ["S", "M", "L", "XL", "XXL"];

  const features = [
    "100% Cotton Blend - Breathable and comfortable",
    "Reinforced stitching at stress points",
    "Traditional Japanese cut for authentic fit",
    "Pre-shrunk fabric - maintains size after washing",
    "Available in multiple sizes",
  ];

  const specifications = {
    Material: "100% Cotton Blend",
    Weight: "350 GSM",
    Color: "White",
    Brand: "MNKDA Official",
    "Country of Origin": "India",
  };

  // Related products — same category, exclude current product, max 3
  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  // If not enough in same category, fill from other products
  const otherProducts = allProducts
    .filter(p => p.id !== product.id && !relatedProducts.find(r => r.id === p.id))
    .slice(0, 3 - relatedProducts.length);

  const finalRelated = [...relatedProducts, ...otherProducts];

  return (
    <div className="w-full">

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/store" className="text-gray-600 hover:text-[#8B0000]">Store</Link>
            <span className="text-gray-400">/</span>
            <Link to="/store/products" className="text-gray-600 hover:text-[#8B0000]">Products</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <Link to="/store/products" className="inline-flex items-center gap-2 text-[#8B0000] hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Products
          </Link>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl">

            {/* Image */}
            <div>
              <div className="aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-gray-100">
                <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                {product.in_stock && (
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-3">In Stock</span>
                )}
                <h1 className="text-3xl md:text-4xl font-bold mb-3">{product.name}</h1>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">{product.rating} ({product.reviews} reviews)</span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-[#8B0000]">₹{product.price}</span>
                {product.original_price && product.original_price > product.price && (
                  <>
                    <span className="text-xl text-gray-500 line-through">₹{product.original_price}</span>
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                      Save ₹{product.original_price - product.price}
                    </span>
                  </>
                )}
              </div>

              <div className="border-t border-b py-6 space-y-4">
                <p className="text-gray-700 leading-relaxed">{product.description}</p>

                {/* Size Selection */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Select Size</label>
                  <Select value={selectedSize} onValueChange={setSelectedSize}>
                    <SelectTrigger className="w-full bg-white"><SelectValue placeholder="Choose size" /></SelectTrigger>
                    <SelectContent>
                      {sizes.map(size => <SelectItem key={size} value={size}>{size}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Quantity</label>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 border rounded-lg hover:bg-gray-100">-</button>
                    <span className="w-12 text-center font-semibold">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 border rounded-lg hover:bg-gray-100">+</button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Button size="lg" className="w-full bg-[#8B0000] hover:bg-[#660000]" onClick={handleAddToCart}>
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart — ₹{product.price * quantity}
                </Button>
                <Button size="lg" variant="outline" className="w-full" onClick={handleAddToCart}>
                  Buy Now
                </Button>
              </div>

              {/* Features */}
              <div className="pt-6">
                <h3 className="font-bold text-lg mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl">
            <h2 className="text-2xl font-bold mb-6">Specifications</h2>
            <Card>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center py-3 border-b last:border-0">
                      <span className="font-semibold text-gray-700">{key}</span>
                      <span className="text-gray-600">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {finalRelated.length > 0 && (
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl">
              <h2 className="text-2xl font-bold mb-8">You May Also Like</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {finalRelated.map((item) => (
                  <Card key={item.id} className="hover:shadow-xl transition-shadow overflow-hidden">
                    {/* Click image → open that product detail */}
                    <Link to={`/store/product/${item.id}`}>
                      <div className="aspect-square bg-gray-200">
                        <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2">{item.name}</h3>
                        <span className="text-xl font-bold text-[#8B0000]">₹{item.price}</span>
                      </CardContent>
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
