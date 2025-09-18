import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EnergyChart } from "../EnergyChart";

export default function EnergyChartExample() {
  return (
    <div className="p-6">
      <Card>
        <CardHeader>
          <CardTitle>Energy Chart Example</CardTitle>
        </CardHeader>
        <CardContent>
          <EnergyChart />
        </CardContent>
      </Card>
    </div>
  );
}