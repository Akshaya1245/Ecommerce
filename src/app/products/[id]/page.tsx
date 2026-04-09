"use client";

import { use, useState } from "react";
import Link from "next/link";
import { initialProducts } from "@/lib/seedData";
import { Star, ShoppingBag, Heart, ArrowLeft, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/store/cartSlice";
import { toggleWishlist } from "@/store/wishlistSlice";
import { RootState } from "@/store";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = parseInt(resolvedParams.id);
  const product = initialProducts[id];
  const [quantity, setQuantity] = useState(1);
  
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((item) => item.id === resolvedParams.id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
        <p className="text-muted-foreground mb-8">The product you are looking for does not exist or has been removed.</p>
        <Link href="/products">
          <Button>Back to Products</Button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, id: resolvedParams.id, quantity }));
    toast.success(`${product.title} added to cart!`);
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist({ ...product, id: resolvedParams.id }));
    toast.success(isInWishlist ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/products" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Product Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative aspect-square overflow-hidden rounded-3xl bg-muted"
        >
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="mb-8">
            <span className="text-primary font-bold uppercase tracking-widest text-xs">{product.category}</span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-2">{product.title}</h1>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="font-bold">{product.ratings.average}</span>
                <span className="text-muted-foreground">({product.ratings.count} reviews)</span>
              </div>
              <span className="h-4 w-px bg-border" />
              <span className="text-green-600 font-medium text-sm">In Stock ({product.stock})</span>
            </div>
            <p className="text-3xl font-bold mt-6">${product.price.toFixed(2)}</p>
          </div>

          <p className="text-muted-foreground leading-relaxed mb-8">
            {product.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center border rounded-full px-4 py-2">
                <button 
                  className="w-8 h-8 flex items-center justify-center hover:text-primary disabled:opacity-30"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button 
                  className="w-8 h-8 flex items-center justify-center hover:text-primary disabled:opacity-30"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
              <Button size="lg" className="flex-1 rounded-full py-6" onClick={handleAddToCart}>
                <ShoppingBag className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full w-14 h-14 p-0"
                onClick={handleToggleWishlist}
              >
                <Heart className={`h-5 w-5 ${isInWishlist ? "fill-red-500 text-red-500" : ""}`} />
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <Truck className="h-4 w-4 text-primary" />
                <span>Free shipping on orders over $150</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span>2 Year Extended Warranty</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <RefreshCw className="h-4 w-4 text-primary" />
                <span>30 Day Easy Returns</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
