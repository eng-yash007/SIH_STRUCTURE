import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, XCircle } from "lucide-react";

interface Transaction {
  id: string;
  type: "buy" | "sell";
  counterparty: string;
  amount: number;
  pricePerKwh: number;
  totalValue: number;
  status: "completed" | "pending" | "failed";
  timestamp: string;
  blockchainHash: string;
}

// Mock data - todo: remove mock functionality
const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "sell",
    counterparty: "Rajesh Kumar",
    amount: 4.5,
    pricePerKwh: 6.20,
    totalValue: 27.90,
    status: "completed",
    timestamp: "2 hours ago",
    blockchainHash: "0x7a5f...92b3"
  },
  {
    id: "2", 
    type: "buy",
    counterparty: "Priya Sharma",
    amount: 2.1,
    pricePerKwh: 5.80,
    totalValue: 12.18,
    status: "completed",
    timestamp: "5 hours ago",
    blockchainHash: "0x3c8d...4ef2"
  },
  {
    id: "3",
    type: "sell",
    counterparty: "Amit Patel", 
    amount: 3.2,
    pricePerKwh: 6.50,
    totalValue: 20.80,
    status: "pending",
    timestamp: "1 hour ago",
    blockchainHash: "pending..."
  }
];

export function TransactionHistory() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        <Badge variant="secondary">
          {mockTransactions.length} transactions
        </Badge>
      </div>

      <div className="space-y-4">
        {mockTransactions.map((transaction) => (
          <Card key={transaction.id} className="hover-elevate">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === "sell" ? "bg-chart-2/20" : "bg-chart-3/20"
                  }`}>
                    {transaction.type === "sell" ? (
                      <ArrowUpRight className="w-5 h-5 text-chart-2" />
                    ) : (
                      <ArrowDownLeft className="w-5 h-5 text-chart-3" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">
                        {transaction.type === "sell" ? "Sold to" : "Bought from"} {transaction.counterparty}
                      </span>
                      {transaction.status === "completed" && (
                        <CheckCircle className="w-4 h-4 text-chart-2" />
                      )}
                      {transaction.status === "pending" && (
                        <Clock className="w-4 h-4 text-chart-3" />
                      )}
                      {transaction.status === "failed" && (
                        <XCircle className="w-4 h-4 text-destructive" />
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {transaction.amount} kWh @ ₹{transaction.pricePerKwh}/kWh
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">
                      Hash: {transaction.blockchainHash}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className={`text-lg font-bold font-mono ${
                    transaction.type === "sell" ? "text-chart-2" : "text-chart-3"
                  }`}>
                    {transaction.type === "sell" ? "+" : "-"}₹{transaction.totalValue.toFixed(2)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {transaction.timestamp}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}