import { notFound } from "next/navigation"
import { mockContracts } from "@/lib/mock-data"
import { ContractHeader } from "@/components/contract-header"
import { ContractTabs } from "@/components/contract-tabs"
import { ContractConflicts } from "@/components/contract-conflicts"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default async function ContractDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const contract = mockContracts.find((con) => con.id === id)

  if (!contract) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm">
        <Link href="/contracts">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to contracts
        </Link>
      </Button>

      <ContractHeader contract={contract} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ContractTabs contract={contract} />
        </div>

        <div>
          <ContractConflicts conflicts={contract.conflicts} />
        </div>
      </div>
    </div>
  )
}
