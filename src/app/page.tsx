"use client";

import Link from "next/link";
import { ArrowRight, Star, ShoppingBag, ShieldCheck, Truck, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { initialProducts } from "@/lib/seedData";
import { motion } from "framer-motion";

export default function Home() {
  const featuredProducts = initialProducts.slice(0, 4);

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 z-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
              New Collection 2026
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight mb-6 mt-2">
              Elevate Your <span className="text-primary italic">Gravity.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Discover a meticulously curated collection of products designed to enhance your lifestyle. Where innovation meets timeless elegance.
            </p>
            <div className="flex gap-4">
              <Link href="/products">
                <Button size="lg" className="rounded-full px-8">
                  Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/categories">
                <Button size="lg" variant="outline" className="rounded-full px-8 bg-background/50 backdrop-blur-sm">
                  Categories
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Row */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-8 border-y">
          {[
            { icon: Truck, title: "Fast Shipping", desc: "Global delivery in 3-5 days" },
            { icon: ShieldCheck, title: "Secure Payment", desc: "100% encrypted transactions" },
            { icon: Clock, title: "24/7 Support", desc: "We are here for you anytime" },
            { icon: Star, title: "Premium Quality", desc: "Only the finest curated goods" }
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left">
              <feature.icon className="h-6 w-6 text-primary mb-3" />
              <h3 className="font-semibold text-sm">{feature.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Preview */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Popular Categories</h2>
            <p className="text-muted-foreground">Pick your style from our best sellers.</p>
          </div>
          <Link href="/categories" className="text-sm font-medium text-primary hover:underline flex items-center">
            View All <ArrowRight className="ml-1 h-3 w-3" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Electronics", img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=800&auto=format&fit=crop" },
            { name: "Fashion", img: "https://images.unsplash.com/photo-1445205170230-053b830c6050?q=80&w=800&auto=format&fit=crop" },
            { name: "Home", img: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=800&auto=format&fit=crop" }
          ].map((cat, i) => (
            <Link key={i} href={`/categories/${cat.name.toLowerCase()}`} className="group relative h-64 overflow-hidden rounded-2xl">
              <img 
                src={cat.img} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                alt={cat.name} 
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-xl font-bold text-white">{cat.name}</h3>
                <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                  Shop Category
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Featured Products</h2>
            <p className="text-muted-foreground">Handpicked excellence just for you.</p>
          </div>
          <Link href="/products" className="text-sm font-medium text-primary hover:underline flex items-center">
            All Products <ArrowRight className="ml-1 h-3 w-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted mb-4">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Button 
                  size="icon" 
                  className="absolute bottom-4 right-4 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                >
                  <ShoppingBag className="h-4 w-4" />
                </Button>
                {i === 0 && (
                  <span className="absolute top-4 left-4 py-1 px-3 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold uppercase tracking-widest">
                    Best Seller
                  </span>
                )}
              </div>
              <div>
                <Link href={`/products/${i}`} className="hover:text-primary transition-colors">
                  <h3 className="font-bold text-lg">{product.title}</h3>
                </Link>
                <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                  <Star className="h-3 w-3 fill-primary text-primary" />
                  <span>{product.ratings.average}</span>
                  <span>({product.ratings.count})</span>
                </div>
                <p className="text-primary font-bold mt-2">${product.price.toFixed(2)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4">
        <div className="rounded-3xl bg-primary py-16 px-8 text-center text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 h-64 w-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 h-64 w-64 bg-white/10 rounded-full blur-3xl" />
          
          <h2 className="text-4xl font-bold tracking-tighter mb-4">Join the Gravity Club</h2>
          <p className="text-primary-foreground/80 max-w-md mx-auto mb-8">
            Get early access to drops, exclusive discounts, and fashion insights directly in your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 rounded-full px-6 py-3 text-foreground focus:outline-none"
            />
            <Button variant="secondary" className="rounded-full px-8">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
