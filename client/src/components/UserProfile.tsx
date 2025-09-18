import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Zap, Calendar, Award, TrendingUp, Edit } from "lucide-react";

interface UserProfileProps {
  user: {
    name: string;
    avatar?: string;
    type: "prosumer" | "consumer";
    rating: number;
    location: string;
    joinDate: string;
    totalTransactions: number;
    totalEnergyTraded: number;
    totalEarnings: number;
    solarCapacity?: number;
    achievements: string[];
  };
  editable?: boolean;
}

export function UserProfile({ user, editable = false }: UserProfileProps) {
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-20 h-20">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <Badge variant={user.type === "prosumer" ? "default" : "secondary"}>
                  <Zap className="mr-1 h-3 w-3" />
                  {user.type === "prosumer" ? "Energy Producer" : "Energy Consumer"}
                </Badge>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{user.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>Joined {user.joinDate}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span className="text-lg font-semibold">{user.rating}</span>
              </div>
              {editable && (
                <Button 
                  variant="outline" 
                  size="icon"
                  data-testid="button-edit-profile"
                  onClick={() => console.log('Edit profile triggered')}
                >
                  <Edit className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user.totalTransactions}</div>
            <p className="text-xs text-muted-foreground">
              Successful trades
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Energy Traded</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user.totalEnergyTraded} kWh</div>
            <p className="text-xs text-muted-foreground">
              Total volume
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {user.type === "prosumer" ? "Total Earnings" : "Total Spent"}
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">₹{user.totalEarnings}</div>
            <p className="text-xs text-muted-foreground">
              All-time {user.type === "prosumer" ? "earnings" : "spending"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Solar Installation (for prosumers) */}
      {user.type === "prosumer" && user.solarCapacity && (
        <Card>
          <CardHeader>
            <CardTitle>Solar Installation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-chart-2">{user.solarCapacity} kW</div>
                <p className="text-sm text-muted-foreground">Installed capacity</p>
              </div>
              <Badge variant="secondary" className="bg-chart-2/10 text-chart-2">
                Active System
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5" />
            <span>Achievements</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {user.achievements.map((achievement, index) => (
              <Badge key={index} variant="secondary" className="bg-primary/10 text-primary">
                {achievement}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}