import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Invoice } from "@/lib/mock-data"

interface InvoiceHeaderProps {
  invoice: Invoice
}

export function InvoiceHeader({ invoice }: InvoiceHeaderProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "OK":
        return "bg-success text-success-foreground"
      case "Needs Review":
        return "bg-warning text-warning-foreground"
      case "Over Budget":
        return "bg-destructive text-destructive-foreground"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{invoice.id}</h1>
          <p className="text-muted-foreground mt-1">{invoice.vendor}</p>
        </div>
        <Badge className={getStatusColor(invoice.status)}>{invoice.status}</Badge>
      </div>

      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 p-6">
          <div>
            <p className="text-sm text-muted-foreground">Billing Period</p>
            <p className="font-medium mt-1">{invoice.billingPeriod}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Amount</p>
            <p className="font-medium mt-1">
              {invoice.currency} ${invoice.amount.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Due Date</p>
            <p className="font-medium mt-1">{invoice.dueDate}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Invoice Date</p>
            <p className="font-medium mt-1">{invoice.invoiceDate}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
