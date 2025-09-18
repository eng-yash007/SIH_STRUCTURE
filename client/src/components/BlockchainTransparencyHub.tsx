import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Search, CheckCircle, Clock, Hash, Zap } from "lucide-react";

interface TransactionRecord {
  id: string;
  hash: string;
  timestamp: string;
  from: string;
  to: string;
  energy: number;
  value: number;
  status: 'verified' | 'pending';
}

// Mock blockchain data - todo: remove mock functionality  
const mockTransactions: TransactionRecord[] = [
  {
    id: "TXN-001",
    hash: "0x7a5f6b2c8d9e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c",
    timestamp: "2024-01-15 14:30:25",
    from: "Rajesh Kumar (DLF Phase 2)",
    to: "Priya Sharma (Sector 21)",
    energy: 4.5,
    value: 27.90,
    status: 'verified'
  },
  {
    id: "TXN-002", 
    hash: "0x3c8d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e",
    timestamp: "2024-01-15 13:15:42",
    from: "Amit Patel (Cyber City)",
    to: "Sunita Verma (Golf Course Road)",
    energy: 2.1,
    value: 12.18,
    status: 'verified'
  },
  {
    id: "TXN-003",
    hash: "0x9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b",
    timestamp: "2024-01-15 15:45:18",
    from: "Vikram Singh (MG Road)",
    to: "Neha Gupta (Sector 14)",
    energy: 3.2,
    value: 20.80,
    status: 'pending'
  }
];

export function BlockchainTransparencyHub() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState<TransactionRecord | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    
    // Simulate API call - todo: remove mock functionality
    setTimeout(() => {
      const result = mockTransactions.find(t => 
        t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.hash.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResult(result || null);
      setIsSearching(false);
    }, 1000);
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-green-500/10 rounded-full border border-green-500/20 mb-4">
            <Shield className="w-4 h-4 text-green-500 mr-2" />
            <span className="text-green-500 font-medium text-sm">BLOCKCHAIN SECURITY</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Blockchain Transparency Hub
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Every transaction, verified & secure. Search any transaction by ID or hash to see complete details on our immutable ledger.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Transaction Search */}
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="w-5 h-5 mr-2" />
                Transaction Lookup
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Search by Transaction ID or Hash
                  </label>
                  <div className="flex space-x-2 mt-2">
                    <Input
                      placeholder="Enter TXN-001 or 0x7a5f..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="font-mono"
                      data-testid="input-transaction-search"
                    />
                    <Button 
                      onClick={handleSearch}
                      disabled={isSearching || !searchQuery.trim()}
                      data-testid="button-search-transaction"
                    >
                      {isSearching ? (
                        <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Search className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>

                {searchResult && (
                  <Card className="bg-muted/50 border-green-500/20">
                    <CardContent className="p-4 space-y-3" data-testid="search-result">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm text-primary">{searchResult.id}</span>
                        <Badge variant={searchResult.status === 'verified' ? 'default' : 'secondary'}>
                          {searchResult.status === 'verified' ? (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          ) : (
                            <Clock className="w-3 h-3 mr-1" />
                          )}
                          {searchResult.status}
                        </Badge>
                      </div>
                      
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div><strong>Hash:</strong> {searchResult.hash}</div>
                        <div><strong>Timestamp:</strong> {searchResult.timestamp}</div>
                        <div><strong>From:</strong> {searchResult.from}</div>
                        <div><strong>To:</strong> {searchResult.to}</div>
                        <div><strong>Energy:</strong> {searchResult.energy} kWh</div>
                        <div><strong>Value:</strong> ₹{searchResult.value}</div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {searchQuery && !searchResult && !isSearching && (
                  <div className="text-center p-4 text-muted-foreground">
                    <Hash className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>No transaction found matching your search.</p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-medium mb-3">Try These Sample IDs:</h4>
                <div className="space-y-2">
                  {mockTransactions.slice(0, 2).map(tx => (
                    <button
                      key={tx.id}
                      onClick={() => setSearchQuery(tx.id)}
                      className="block w-full text-left p-2 rounded text-sm font-mono text-primary hover:bg-muted/50 transition-colors"
                      data-testid={`sample-id-${tx.id}`}
                    >
                      {tx.id}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions Ledger */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <Zap className="w-5 h-5 mr-2" />
                  Recent Transactions
                </span>
                <Badge variant="outline" className="text-green-600 border-green-600">
                  {mockTransactions.length} verified
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTransactions.map((tx, index) => (
                  <div 
                    key={tx.id}
                    className="flex items-start justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                    data-testid={`transaction-row-${index}`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-mono text-sm text-primary">{tx.id}</span>
                        {tx.status === 'verified' ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <Clock className="w-4 h-4 text-yellow-500" />
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground space-y-0.5">
                        <div>{tx.energy} kWh → ₹{tx.value}</div>
                        <div className="truncate">{tx.from} → {tx.to}</div>
                        <div>{tx.timestamp}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t text-center">
                <p className="text-xs text-muted-foreground">
                  All transactions are cryptographically secured and permanently recorded
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-green-500/10 to-blue-500/10 border-green-500/20">
            <CardContent className="p-6">
              <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Immutable Energy Passbook</h3>
              <p className="text-muted-foreground">
                Every energy transaction is recorded forever on our blockchain, providing complete transparency and trust in the system.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}