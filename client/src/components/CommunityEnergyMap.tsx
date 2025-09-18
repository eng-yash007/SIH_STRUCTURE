import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Zap, MapPin, Activity } from "lucide-react";

interface MapNode {
  id: string;
  x: number;
  y: number;
  type: 'seller' | 'buyer';
  energy: number;
  active: boolean;
}

interface Transaction {
  id: string;
  fromId: string;
  toId: string;
  progress: number;
}

export function CommunityEnergyMap() {
  const [nodes, setNodes] = useState<MapNode[]>([
    { id: '1', x: 20, y: 30, type: 'seller', energy: 5.2, active: true },
    { id: '2', x: 60, y: 25, type: 'buyer', energy: 2.1, active: true },
    { id: '3', x: 80, y: 60, type: 'seller', energy: 3.8, active: false },
    { id: '4', x: 30, y: 70, type: 'buyer', energy: 4.1, active: true },
    { id: '5', x: 70, y: 40, type: 'seller', energy: 6.3, active: true },
    { id: '6', x: 45, y: 55, type: 'buyer', energy: 1.9, active: false },
    { id: '7', x: 15, y: 80, type: 'seller', energy: 2.7, active: true },
    { id: '8', x: 85, y: 20, type: 'buyer', energy: 3.2, active: true }
  ]);
  
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState({
    activeSellers: 4,
    activeBuyers: 3,
    totalVolume: 28.3,
    activeTransactions: 2
  });

  // Simulate live transactions - todo: remove mock functionality
  useEffect(() => {
    const interval = setInterval(() => {
      // Capture current state for consistent snapshot computation
      setNodes(currentNodes => {
        setTransactions(currentTransactions => {
          // Compute everything from current state snapshot
          const nextNodes = currentNodes.map(node => ({
            ...node,
            active: Math.random() > 0.3
          }));

          let nextTransactions = currentTransactions.map(t => ({
            ...t,
            progress: Math.min(100, t.progress + 20)
          })).filter(t => t.progress < 100);

          // Create new transactions occasionally
          if (Math.random() > 0.7) {
            const sellers = nextNodes.filter(n => n.type === 'seller' && n.active);
            const buyers = nextNodes.filter(n => n.type === 'buyer' && n.active);
            
            if (sellers.length > 0 && buyers.length > 0) {
              const seller = sellers[Math.floor(Math.random() * sellers.length)];
              const buyer = buyers[Math.floor(Math.random() * buyers.length)];
              
              const newTransaction = {
                id: `${seller.id}-${buyer.id}-${Date.now()}`,
                fromId: seller.id,
                toId: buyer.id,
                progress: 0
              };
              
              nextTransactions = [...nextTransactions, newTransaction];
            }
          }

          // Compute stats from consistent snapshot
          const activeSellers = nextNodes.filter(n => n.type === 'seller' && n.active).length;
          const activeBuyers = nextNodes.filter(n => n.type === 'buyer' && n.active).length;
          
          const nextStats = {
            activeSellers,
            activeBuyers,
            totalVolume: Number((Math.random() * 50 + 20).toFixed(1)),
            activeTransactions: nextTransactions.length
          };

          // Schedule state updates synchronously to avoid nesting
          setTimeout(() => {
            setNodes(nextNodes);
            setStats(nextStats);
          }, 0);

          return nextTransactions;
        });
        
        return currentNodes;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []); // Empty dependency array for stable interval

  const getNodeFromId = (id: string) => nodes.find(n => n.id === id);

  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-green-500/10 rounded-full border border-green-500/20 mb-4">
            <Users className="w-4 h-4 text-green-500 mr-2" />
            <span className="text-green-500 font-medium text-sm">COMMUNITY NETWORK</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Community Energy Map
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch energy flow in real-time through your local community. Every green dot is a seller, every blue dot is a buyer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Live Network Stats */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-primary" />
                  Live Network Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Sellers</span>
                  <Badge variant="secondary" className="bg-green-500/10 text-green-600" data-testid="active-sellers-count">
                    {stats.activeSellers}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Buyers</span>
                  <Badge variant="secondary" className="bg-blue-500/10 text-blue-600" data-testid="active-buyers-count">
                    {stats.activeBuyers}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Volume</span>
                  <span className="font-mono font-bold text-primary" data-testid="total-volume">{stats.totalVolume} kWh</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Trades</span>
                  <Badge variant="outline" className="text-yellow-600 border-yellow-600" data-testid="active-trades-count">
                    {stats.activeTransactions}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Legend</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm">Energy Sellers</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse" />
                  <span className="text-sm">Energy Buyers</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-0.5 bg-yellow-400" />
                  <span className="text-sm">Live Transaction</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Interactive Map */}
          <Card className="lg:col-span-2 hover-elevate">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Community Energy Network
                </span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs text-muted-foreground">Live</span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div 
                className="relative w-full h-80 bg-gradient-to-br from-muted/30 to-muted/50 rounded-lg border"
                data-testid="energy-map"
              >
                {/* Map nodes */}
                {nodes.map(node => (
                  <div
                    key={node.id}
                    className={`absolute w-4 h-4 rounded-full transition-all duration-300 ${
                      node.active 
                        ? node.type === 'seller' 
                          ? 'bg-green-500 shadow-green-500/50 shadow-lg animate-pulse' 
                          : 'bg-blue-500 shadow-blue-500/50 shadow-lg animate-pulse'
                        : node.type === 'seller'
                          ? 'bg-green-500/30'
                          : 'bg-blue-500/30'
                    }`}
                    data-testid={`map-node-${node.id}`}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    title={`${node.type}: ${node.energy} kWh`}
                  />
                ))}

                {/* Transaction lines */}
                {transactions.filter(t => t.progress < 100).map(transaction => {
                  const fromNode = getNodeFromId(transaction.fromId);
                  const toNode = getNodeFromId(transaction.toId);
                  
                  if (!fromNode || !toNode) return null;

                  const dx = toNode.x - fromNode.x;
                  const dy = toNode.y - fromNode.y;
                  const length = Math.sqrt(dx * dx + dy * dy);
                  const angle = Math.atan2(dy, dx) * 180 / Math.PI;

                  return (
                    <div
                      key={transaction.id}
                      className="absolute h-0.5 bg-gradient-to-r from-yellow-400 to-orange-400 origin-left animate-pulse"
                      style={{
                        left: `${fromNode.x}%`,
                        top: `${fromNode.y}%`,
                        width: `${(length / 100) * (transaction.progress / 100)}%`,
                        transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                        transformOrigin: '0 50%'
                      }}
                      data-testid={`transaction-line-${transaction.id}`}
                    />
                  );
                })}

                {/* Geographic overlay */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 text-xs font-mono text-muted-foreground">
                    Gurgaon Energy Grid
                  </div>
                  <div className="absolute bottom-4 right-4 text-xs font-mono text-muted-foreground">
                    Live Network Activity
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}