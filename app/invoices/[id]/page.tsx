import { notFound } from "next/navigation"
import { mockInvoices } from "@/lib/mock-data"
import { InvoiceHeader } from "@/components/invoice-header"
import { InvoiceDetails } from "@/components/invoice-details"
import { InvoiceIssues } from "@/components/invoice-issues"
import { InvoiceChat } from "@/components/invoice-chat"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const invoice = mockInvoices.find((inv) => inv.id === id)

  if (!invoice) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm">
        <Link href="/invoices">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to invoices
        </Link>
      </Button>

      <InvoiceHeader invoice={invoice} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <InvoiceDetails invoice={invoice} />
        </div>

        <div className="space-y-6">
          <InvoiceIssues issues={invoice.issues} />
          <InvoiceChat />
        </div>
      </div>
    </div>
  )
}
