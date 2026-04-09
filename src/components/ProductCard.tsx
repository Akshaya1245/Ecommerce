"use client";

import Link from "next/link";
import { ShoppingBag, Star, Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/store/cartSlice";
import { toggleWishlist } from "@/store/wishlistSlice";
import { RootState } from "@/store";
import { toast } from "react-hot-toast";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    price: number;
    image: string;
    category: string;
    ratings: { average: number; count: number };
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(addToCart({ ...product, quantity: 1 }));
    toast.success(`${product.title} added to cart!`);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(toggleWishlist(product));
    toast.success(isInWishlist ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <div className="group relative">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <Button 
            size="icon" 
            variant="secondary" 
            className={cn("rounded-full bg-background/80 backdrop-blur-sm", isInWishlist && "text-red-500")}
            onClick={handleToggleWishlist}
          >
            <Heart className={cn("h-4 w-4", isInWishlist && "fill-current")} />
          </Button>
          <Button 
            size="icon" 
            variant="secondary" 
            className="rounded-full bg-background/80 backdrop-blur-sm"
            onClick={handleAddToCart}
          >
            <ShoppingBag className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex justify-between items-start">
          <div>
            <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">
              <h3 className="font-bold text-lg">{product.title}</h3>
            </Link>
            <p className="text-sm text-muted-foreground">{product.category}</p>
          </div>
          <p className="font-bold text-primary">${product.price.toFixed(2)}</p>
        </div>
        <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
          <Star className="h-3 w-3 fill-primary text-primary" />
          <span>{product.ratings.average}</span>
          <span>({product.ratings.count} reviews)</span>
        </div>
      </div>
    </div>
  );
}
