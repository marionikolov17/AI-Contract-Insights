"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { mockContracts } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown } from "lucide-react"

type SortField = "vendor" | "monthlyCost"
type SortDirection = "asc" | "desc"

export default function ContractsPage() {
  const [vendorFilter, setVendorFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [sortField, setSortField] = useState<SortField>("vendor")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

  const vendors = useMemo(() => {
    const uniqueVendors = Array.from(new Set(mockContracts.map((con) => con.vendor)))
    return uniqueVendors.sort()
  }, [])

  const filteredAndSortedContracts = useMemo(() => {
    let filtered = mockContracts

    if (vendorFilter !== "all") {
      filtered = filtered.filter((con) => con.vendor === vendorFilter)
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((con) => con.status === statusFilter)
    }

    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0

      if (sortField === "vendor") {
        comparison = a.vendor.localeCompare(b.vendor)
      } else if (sortField === "monthlyCost") {
        comparison = a.monthlyCost - b.monthlyCost
      }

      return sortDirection === "asc" ? comparison : -comparison
    })

    return sorted
  }, [vendorFilter, statusFilter, sortField, sortDirection])

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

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
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Contracts</h1>
        <p className="text-muted-foreground mt-1">Manage and review all contracts</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Filter contracts by vendor and status</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <label className="text-sm font-medium mb-2 block">Vendor</label>
            <Select value={vendorFilter} onValueChange={setVendorFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All vendors" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All vendors</SelectItem>
                {vendors.map((vendor) => (
                  <SelectItem key={vendor} value={vendor}>
                    {vendor}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 min-w-[200px]">
            <label className="text-sm font-medium mb-2 block">Status</label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Expiring Soon">Expiring Soon</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="text-left p-4 font-medium">
                    <button onClick={() => toggleSort("vendor")} className="flex items-center gap-2 hover:text-primary">
                      Vendor
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </th>
                  <th className="text-left p-4 font-medium">Renewal Date</th>
                  <th className="text-left p-4 font-medium">
                    <button
                      onClick={() => toggleSort("monthlyCost")}
                      className="flex items-center gap-2 hover:text-primary"
                    >
                      Monthly Cost
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedContracts.map((contract) => (
                  <tr key={contract.id} className="border-b hover:bg-muted/50 transition-colors">
                    <td className="p-4 font-medium">{contract.vendor}</td>
                    <td className="p-4 text-muted-foreground">{contract.renewalDate}</td>
                    <td className="p-4 font-medium">${contract.monthlyCost.toLocaleString()}</td>
                    <td className="p-4">
                      <Badge className={getStatusColor(contract.status)}>{contract.status}</Badge>
                    </td>
                    <td className="p-4">
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/contracts/${contract.id}`}>Open</Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredAndSortedContracts.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">No contracts found matching your filters</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
