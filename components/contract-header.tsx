import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Contract } from "@/lib/mock-data"

interface ContractHeaderProps {
  contract: Contract
}

export function ContractHeader({ contract }: ContractHeaderProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-success text-success-foreground"
      case "Expiring Soon":
        return "bg-warning text-warning-foreground"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{contract.id}</h1>
          <p className="text-muted-foreground mt-1">{contract.vendor}</p>
        </div>
        <Badge className={getStatusColor(contract.status)}>{contract.status}</Badge>
      </div>

      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 p-6">
          <div>
            <p className="text-sm text-muted-foreground">Start Date</p>
            <p className="font-medium mt-1">{contract.startDate}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">End Date</p>
            <p className="font-medium mt-1">{contract.endDate}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Monthly Cost</p>
            <p className="font-medium mt-1">${contract.monthlyCost.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Renewal Date</p>
            <p className="font-medium mt-1">{contract.renewalDate}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
