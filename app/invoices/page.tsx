"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { mockInvoices } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown } from "lucide-react"

type SortField = "vendor" | "amount"
type SortDirection = "asc" | "desc"

export default function InvoicesPage() {
  const [vendorFilter, setVendorFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [sortField, setSortField] = useState<SortField>("vendor")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

  const vendors = useMemo(() => {
    const uniqueVendors = Array.from(new Set(mockInvoices.map((inv) => inv.vendor)))
    return uniqueVendors.sort()
  }, [])

  const filteredAndSortedInvoices = useMemo(() => {
    let filtered = mockInvoices

    if (vendorFilter !== "all") {
      filtered = filtered.filter((inv) => inv.vendor === vendorFilter)
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((inv) => inv.status === statusFilter)
    }

    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0

      if (sortField === "vendor") {
        comparison = a.vendor.localeCompare(b.vendor)
      } else if (sortField === "amount") {
        comparison = a.amount - b.amount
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
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Invoices</h1>
        <p className="text-muted-foreground mt-1">Manage and review all invoices</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Filter invoices by vendor and status</CardDescription>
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
                <SelectItem value="OK">OK</SelectItem>
                <SelectItem value="Needs Review">Needs Review</SelectItem>
                <SelectItem value="Over Budget">Over Budget</SelectItem>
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
                  <th className="text-left p-4 font-medium">Invoice Date</th>
                  <th className="text-left p-4 font-medium">
                    <button onClick={() => toggleSort("amount")} className="flex items-center gap-2 hover:text-primary">
                      Amount
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedInvoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b hover:bg-muted/50 transition-colors">
                    <td className="p-4 font-medium">{invoice.vendor}</td>
                    <td className="p-4 text-muted-foreground">{invoice.invoiceDate}</td>
                    <td className="p-4 font-medium">${invoice.amount.toLocaleString()}</td>
                    <td className="p-4">
                      <Badge className={getStatusColor(invoice.status)}>{invoice.status}</Badge>
                    </td>
                    <td className="p-4">
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/invoices/${invoice.id}`}>Open</Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredAndSortedInvoices.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">No invoices found matching your filters</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
