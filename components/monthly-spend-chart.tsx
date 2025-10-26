"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

const mockData = [
  { month: "Jan", spend: 45000 },
  { month: "Feb", spend: 52000 },
  { month: "Mar", spend: 48000 },
  { month: "Apr", spend: 61000 },
  { month: "May", spend: 55000 },
  { month: "Jun", spend: 67000 },
  { month: "Jul", spend: 58000 },
  { month: "Aug", spend: 62000 },
  { month: "Sep", spend: 59000 },
  { month: "Oct", spend: 71000 },
  { month: "Nov", spend: 64000 },
  { month: "Dec", spend: 69000 },
]

export function MonthlySpendChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Spend</CardTitle>
        <CardDescription>Total invoice amounts by month for the current year</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={mockData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="month" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
            <YAxis
              className="text-xs"
              tick={{ fill: "hsl(var(--muted-foreground))" }}
              tickFormatter={(value) => `$${value / 1000}k`}
            />
            <Tooltip
              formatter={(value: number) => [`$${value.toLocaleString()}`, "Spend"]}
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "0.5rem",
              }}
            />
            <Bar dataKey="spend" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
