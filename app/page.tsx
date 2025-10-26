import { DashboardStats } from "@/components/dashboard-stats"
import { MonthlySpendChart } from "@/components/monthly-spend-chart"
import { CTACard } from "@/components/cta-card"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your invoices and contracts</p>
      </div>

      <DashboardStats />
      <MonthlySpendChart />
      <CTACard />
    </div>
  )
}
