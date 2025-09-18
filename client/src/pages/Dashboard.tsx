import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EnergyDashboard } from "@/components/EnergyDashboard";
import { MarketplaceCard } from "@/components/MarketplaceCard";
import { TransactionHistory } from "@/components/TransactionHistory";
import { UserProfile } from "@/components/UserProfile";
import { Users, TrendingUp, Zap } from "lucide-react";

// Mock data - todo: remove mock functionality
const mockMarketplaceData = [
  {
    seller: { name: "Rajesh Kumar", rating: 4.8, location: "Sector 21, Gurgaon" },
    energy: { amount: 4.5, pricePerKwh: 6.20, totalPrice: 27.90 },
    timeRemaining: "2h 15m left",
    distance: "1.2 km away"
  },
  {
    seller: { name: "Anita Singh", rating: 4.9, location: "DLF Phase 2" },
    energy: { amount: 3.2, pricePerKwh: 5.90, totalPrice: 18.88 },
    timeRemaining: "1h 45m left", 
    distance: "0.8 km away"
  },
  {
    seller: { name: "Vikram Patel", rating: 4.7, location: "Cyber City" },
    energy: { amount: 6.1, pricePerKwh: 6.10, totalPrice: 37.21 },
    timeRemaining: "3h 30m left",
    distance: "2.1 km away"
  }
];

const mockCurrentUser = {
  name: "Priya Sharma",
  type: "prosumer" as const,
  rating: 4.9,
  location: "DLF Phase 3, Gurgaon", 
  joinDate: "March 2023",
  totalTransactions: 156,
  totalEnergyTraded: 2450,
  totalEarnings: 15680,
  solarCapacity: 8.5,
  achievements: [
    "Early Adopter",
    "Top Seller", 
    "Green Champion",
    "Trusted Trader"
  ]
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard" data-testid="tab-dashboard">
              <Zap className="mr-2 h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="marketplace" data-testid="tab-marketplace">
              <Users className="mr-2 h-4 w-4" />
              Marketplace
            </TabsTrigger>
            <TabsTrigger value="transactions" data-testid="tab-transactions">
              <TrendingUp className="mr-2 h-4 w-4" />
              Transactions
            </TabsTrigger>
            <TabsTrigger value="profile" data-testid="tab-profile">
              Profile
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Energy Dashboard</h1>
              <p className="text-muted-foreground">
                Monitor your solar generation, track consumption, and manage energy trading in real-time.
              </p>
            </div>
            <EnergyDashboard />
          </TabsContent>

          <TabsContent value="marketplace" className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Energy Marketplace</h1>
              <p className="text-muted-foreground">
                Buy clean energy directly from local prosumers in your community.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockMarketplaceData.map((item, index) => (
                <MarketplaceCard
                  key={index}
                  seller={item.seller}
                  energy={item.energy}
                  timeRemaining={item.timeRemaining}
                  distance={item.distance}
                />
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Want to Sell Your Energy?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  List your surplus energy on the marketplace and earn money from your solar investment.
                </p>
                <Button 
                  data-testid="button-list-energy"
                  onClick={() => console.log('List energy for sale triggered')}
                >
                  List Your Energy
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Transaction History</h1>
              <p className="text-muted-foreground">
                View all your energy trades with complete blockchain transparency.
              </p>
            </div>
            <TransactionHistory />
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">User Profile</h1>
              <p className="text-muted-foreground">
                Manage your account settings and view your energy trading statistics.
              </p>
            </div>
            <UserProfile user={mockCurrentUser} editable={true} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}