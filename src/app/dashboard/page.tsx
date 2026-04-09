"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { User, Package, Settings, LogOut, ExternalLink, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";
import { useEffect } from "react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/dashboard");
    }
  }, [status, router]);

  if (status === "loading") {
    return <div className="container mx-auto px-4 py-32 text-center text-muted-foreground">Loading your profile...</div>;
  }

  if (!session) return null;

  // Mock Order Data
  const orders = [
    {
      id: "ORD-9283-X1",
      date: "Oct 12, 2026",
      status: "Delivered",
      total: 344.99,
      items: 2,
    },
    {
      id: "ORD-1102-Y2",
      date: "Oct 18, 2026",
      status: "Processing",
      total: 120.00,
      items: 1,
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 space-y-2">
          <Button variant="secondary" className="w-full justify-start gap-3 rounded-xl h-12">
            <User className="h-4 w-4" /> Profile
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl h-12">
            <Package className="h-4 w-4" /> My Orders
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl h-12">
            <Settings className="h-4 w-4" /> Settings
          </Button>
          <div className="pt-4 border-t">
            <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl h-12 text-destructive hover:text-destructive hover:bg-destructive/10">
              <LogOut className="h-4 w-4" /> Logout
            </Button>
          </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1 space-y-8">
          <header>
            <h1 className="text-4xl font-bold tracking-tight">Welcome back, {session.user?.name}</h1>
            <p className="text-muted-foreground mt-1 text-lg">Manage your orders and account settings.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Personal Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-xs text-muted-foreground">Name</label>
                  <p className="font-medium text-lg">{session.user?.name}</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Email</label>
                  <p className="font-medium">{session.user?.email}</p>
                </div>
                <Button size="sm" variant="outline" className="rounded-full">Edit Profile</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div className="bg-muted/50 p-4 rounded-2xl">
                  <p className="text-xs text-muted-foreground">Orders</p>
                  <p className="text-3xl font-bold mt-1">12</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-2xl">
                  <p className="text-xs text-muted-foreground">Wishlist</p>
                  <p className="text-3xl font-bold mt-1">4</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Recent Orders</h2>
              <Button variant="link" className="text-primary p-0 h-auto">View All Orders</Button>
            </div>

            <div className="space-y-4">
              {orders.map((order) => (
                <Card key={order.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col sm:flex-row items-center justify-between p-6 gap-6">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <Clock className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-bold">{order.id}</p>
                          <p className="text-sm text-muted-foreground">{order.date}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-12 text-center sm:text-left">
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Items</p>
                          <p className="font-medium">{order.items}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Status</p>
                          <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            order.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Total</p>
                          <p className="font-bold">{formatPrice(order.total)}</p>
                        </div>
                      </div>

                      <Button variant="ghost" size="icon" className="group">
                        <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
