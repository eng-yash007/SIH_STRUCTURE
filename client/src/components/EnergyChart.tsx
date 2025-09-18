import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

// Mock data - todo: remove mock functionality
const energyData = [
  { time: "06:00", generation: 0.5, consumption: 2.1 },
  { time: "08:00", generation: 3.2, consumption: 2.8 },
  { time: "10:00", generation: 6.1, consumption: 3.2 },
  { time: "12:00", generation: 8.5, consumption: 4.1 },
  { time: "14:00", generation: 9.2, consumption: 3.8 },
  { time: "16:00", generation: 7.8, consumption: 4.5 },
  { time: "18:00", generation: 4.1, consumption: 5.2 },
  { time: "20:00", generation: 1.2, consumption: 6.1 },
];

export function EnergyChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={energyData}>
          <defs>
            <linearGradient id="colorGeneration" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 12 }}
            className="text-muted-foreground"
          />
          <YAxis 
            tick={{ fontSize: 12 }}
            className="text-muted-foreground"
            label={{ value: 'kW', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '6px'
            }}
          />
          <Area
            type="monotone"
            dataKey="generation"
            stroke="hsl(var(--chart-2))"
            strokeWidth={2}
            fill="url(#colorGeneration)"
            name="Solar Generation (kW)"
          />
          <Area
            type="monotone"
            dataKey="consumption"
            stroke="hsl(var(--chart-3))"
            strokeWidth={2}
            fill="url(#colorConsumption)"
            name="Home Consumption (kW)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}