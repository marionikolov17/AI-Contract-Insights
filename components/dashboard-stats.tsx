import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, FileCheck, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "Total Invoices",
    value: "247",
    icon: FileText,
    description: "Uploaded this year",
    iconColor: "text-primary",
  },
  {
    title: "Total Contracts",
    value: "42",
    icon: FileCheck,
    description: "Active contracts",
    iconColor: "text-accent",
  },
  {
    title: "Flagged Issues",
    value: "18",
    icon: AlertTriangle,
    description: "Require attention",
    iconColor: "text-destructive",
  },
]

export function DashboardStats() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.iconColor}`} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
