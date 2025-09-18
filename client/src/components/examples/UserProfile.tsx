import { UserProfile } from "../UserProfile";

export default function UserProfileExample() {
  const mockUser = {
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

  return (
    <div className="p-6 max-w-4xl">
      <UserProfile user={mockUser} editable={true} />
    </div>
  );
}