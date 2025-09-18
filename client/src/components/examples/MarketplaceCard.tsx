import { MarketplaceCard } from "../MarketplaceCard";

export default function MarketplaceCardExample() {
  const mockSeller = {
    name: "Rajesh Kumar",
    rating: 4.8,
    location: "Sector 21, Gurgaon"
  };
  
  const mockEnergy = {
    amount: 4.5,
    pricePerKwh: 6.20,
    totalPrice: 27.90
  };

  return (
    <div className="p-6">
      <div className="max-w-md">
        <MarketplaceCard 
          seller={mockSeller}
          energy={mockEnergy}
          timeRemaining="2h 15m left"
          distance="1.2 km away"
        />
      </div>
    </div>
  );
}