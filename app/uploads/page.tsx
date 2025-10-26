"use client"

import { useState } from "react"
import { Upload, FileText, FileCheck, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

interface UploadedFile {
  id: string
  fileName: string
  vendor: string
  type: "Invoice" | "Contract"
  status: "Processed"
  uploadedDate: string
  size: string
  amount?: number
  renewalPeriod?: string
  price?: number
}

const vendors = [
  "CloudTech Solutions",
  "DataCore Analytics",
  "SecureNet Services",
  "DevTools Inc",
  "OfficeSpace Co",
  "MarketingHub Pro",
]

export default function UploadsPage() {
  const [uploadHistory, setUploadHistory] = useState<UploadedFile[]>([
    {
      id: "UP-001",
      fileName: "invoice_cloudtech_oct2024.pdf",
      vendor: "CloudTech Solutions",
      type: "Invoice",
      status: "Processed",
      uploadedDate: "2024-10-15 09:23 AM",
      size: "245 KB",
      amount: 12500,
    },
    {
      id: "UP-002",
      fileName: "contract_datacore_2024.pdf",
      vendor: "DataCore Analytics",
      type: "Contract",
      status: "Processed",
      uploadedDate: "2024-10-10 02:15 PM",
      size: "1.2 MB",
      renewalPeriod: "Annual",
      price: 8000,
    },
  ])

  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false)
  const [isContractModalOpen, setIsContractModalOpen] = useState(false)
  const [showSuccessToast, setShowSuccessToast] = useState(false)

  // Invoice form state
  const [invoiceFileName, setInvoiceFileName] = useState("")
  const [invoiceVendor, setInvoiceVendor] = useState("")
  const [invoiceAmount, setInvoiceAmount] = useState("")

  // Contract form state
  const [contractFileName, setContractFileName] = useState("")
  const [contractVendor, setContractVendor] = useState("")
  const [contractRenewalPeriod, setContractRenewalPeriod] = useState("")
  const [contractPrice, setContractPrice] = useState("")

  const handleInvoiceUpload = () => {
    if (!invoiceFileName || !invoiceVendor || !invoiceAmount) return

    const newUpload: UploadedFile = {
      id: `UP-${String(uploadHistory.length + 1).padStart(3, "0")}`,
      fileName: invoiceFileName,
      vendor: invoiceVendor,
      type: "Invoice",
      status: "Processed",
      uploadedDate: new Date().toLocaleString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      size: `${Math.floor(Math.random() * 500 + 100)} KB`,
      amount: Number.parseFloat(invoiceAmount),
    }

    setUploadHistory([newUpload, ...uploadHistory])
    setIsInvoiceModalOpen(false)
    setShowSuccessToast(true)
    setTimeout(() => setShowSuccessToast(false), 3000)

    // Reset form
    setInvoiceFileName("")
    setInvoiceVendor("")
    setInvoiceAmount("")
  }

  const handleContractUpload = () => {
    if (!contractFileName || !contractVendor || !contractRenewalPeriod || !contractPrice) return

    const newUpload: UploadedFile = {
      id: `UP-${String(uploadHistory.length + 1).padStart(3, "0")}`,
      fileName: contractFileName,
      vendor: contractVendor,
      type: "Contract",
      status: "Processed",
      uploadedDate: new Date().toLocaleString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      size: `${Math.floor(Math.random() * 2000 + 500)} KB`,
      renewalPeriod: contractRenewalPeriod,
      price: Number.parseFloat(contractPrice),
    }

    setUploadHistory([newUpload, ...uploadHistory])
    setIsContractModalOpen(false)
    setShowSuccessToast(true)
    setTimeout(() => setShowSuccessToast(false), 3000)

    // Reset form
    setContractFileName("")
    setContractVendor("")
    setContractRenewalPeriod("")
    setContractPrice("")
  }

  const invoiceUploads = uploadHistory.filter((file) => file.type === "Invoice")
  const contractUploads = uploadHistory.filter((file) => file.type === "Contract")

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8">
      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2">
          <Card className="border-green-500 bg-green-50 dark:bg-green-950">
            <CardContent className="flex items-center gap-3 p-4">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
              <p className="text-sm font-medium text-green-900 dark:text-green-100">
                File uploaded and processed successfully!
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Uploads</h1>
        <p className="text-muted-foreground mt-2">Upload and manage your invoices and contracts</p>
      </div>

      <Tabs defaultValue="invoices" className="space-y-6">
        <TabsList>
          <TabsTrigger value="invoices" className="gap-2">
            <FileText className="h-4 w-4" />
            Invoices
          </TabsTrigger>
          <TabsTrigger value="contracts" className="gap-2">
            <FileCheck className="h-4 w-4" />
            Contracts
          </TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle>Invoice Uploads</CardTitle>
                  <CardDescription>Upload and track your invoice documents</CardDescription>
                </div>
                <Button onClick={() => setIsInvoiceModalOpen(true)} className="gap-2">
                  <Upload className="h-4 w-4" />
                  Upload Invoice
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-sm">File Name</th>
                      <th className="text-left py-3 px-4 font-medium text-sm">Vendor</th>
                      <th className="text-left py-3 px-4 font-medium text-sm">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-sm">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-sm">Uploaded</th>
                      <th className="text-left py-3 px-4 font-medium text-sm">Size</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceUploads.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-8 text-muted-foreground">
                          No invoices uploaded yet
                        </td>
                      </tr>
                    ) : (
                      invoiceUploads.map((file) => (
                        <tr key={file.id} className="border-b hover:bg-muted/50">
                          <td className="py-3 px-4 text-sm font-medium">{file.fileName}</td>
                          <td className="py-3 px-4 text-sm">{file.vendor}</td>
                          <td className="py-3 px-4 text-sm">${file.amount?.toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <Badge
                              variant="secondary"
                              className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                            >
                              {file.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-sm text-muted-foreground">{file.uploadedDate}</td>
                          <td className="py-3 px-4 text-sm text-muted-foreground">{file.size}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contracts" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle>Contract Uploads</CardTitle>
                  <CardDescription>Upload and track your contract documents</CardDescription>
                </div>
                <Button onClick={() => setIsContractModalOpen(true)} className="gap-2">
                  <Upload className="h-4 w-4" />
                  Upload Contract
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-sm">File Name</th>
                      <th className="text-left py-3 px-4 font-medium text-sm">Vendor</th>
                      <th className="text-left py-3 px-4 font-medium text-sm">Renewal Period</th>
                      <th className="text-left py-3 px-4 font-medium text-sm">Price</th>
                      <th className="text-left py-3 px-4 font-medium text-sm">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-sm">Uploaded</th>
                      <th className="text-left py-3 px-4 font-medium text-sm">Size</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contractUploads.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center py-8 text-muted-foreground">
                          No contracts uploaded yet
                        </td>
                      </tr>
                    ) : (
                      contractUploads.map((file) => (
                        <tr key={file.id} className="border-b hover:bg-muted/50">
                          <td className="py-3 px-4 text-sm font-medium">{file.fileName}</td>
                          <td className="py-3 px-4 text-sm">{file.vendor}</td>
                          <td className="py-3 px-4 text-sm">{file.renewalPeriod}</td>
                          <td className="py-3 px-4 text-sm">${file.price?.toLocaleString()}/mo</td>
                          <td className="py-3 px-4">
                            <Badge
                              variant="secondary"
                              className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                            >
                              {file.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-sm text-muted-foreground">{file.uploadedDate}</td>
                          <td className="py-3 px-4 text-sm text-muted-foreground">{file.size}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Invoice Upload Modal */}
      <Dialog open={isInvoiceModalOpen} onOpenChange={setIsInvoiceModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Upload Invoice</DialogTitle>
            <DialogDescription>Add a new invoice document to the system</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Mock File Picker */}
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
              <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
              <p className="text-sm font-medium mb-1">Click to select file or drag and drop</p>
              <p className="text-xs text-muted-foreground">PDF, PNG, JPG up to 10MB</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="invoice-filename">File Name</Label>
                <Input
                  id="invoice-filename"
                  placeholder="invoice_vendor_date.pdf"
                  value={invoiceFileName}
                  onChange={(e) => setInvoiceFileName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="invoice-vendor">Vendor</Label>
                <Select value={invoiceVendor} onValueChange={setInvoiceVendor}>
                  <SelectTrigger id="invoice-vendor">
                    <SelectValue placeholder="Select vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    {vendors.map((vendor) => (
                      <SelectItem key={vendor} value={vendor}>
                        {vendor}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="invoice-amount">Amount ($)</Label>
                <Input
                  id="invoice-amount"
                  type="number"
                  placeholder="12500"
                  value={invoiceAmount}
                  onChange={(e) => setInvoiceAmount(e.target.value)}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsInvoiceModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleInvoiceUpload} disabled={!invoiceFileName || !invoiceVendor || !invoiceAmount}>
              Confirm Upload
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Contract Upload Modal */}
      <Dialog open={isContractModalOpen} onOpenChange={setIsContractModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Upload Contract</DialogTitle>
            <DialogDescription>Add a new contract document to the system</DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Mock File Picker */}
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
              <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
              <p className="text-sm font-medium mb-1">Click to select file or drag and drop</p>
              <p className="text-xs text-muted-foreground">PDF, PNG, JPG up to 10MB</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="contract-filename">File Name</Label>
                <Input
                  id="contract-filename"
                  placeholder="contract_vendor_2024.pdf"
                  value={contractFileName}
                  onChange={(e) => setContractFileName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contract-vendor">Vendor</Label>
                <Select value={contractVendor} onValueChange={setContractVendor}>
                  <SelectTrigger id="contract-vendor">
                    <SelectValue placeholder="Select vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    {vendors.map((vendor) => (
                      <SelectItem key={vendor} value={vendor}>
                        {vendor}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contract-renewal">Renewal Period</Label>
                <Select value={contractRenewalPeriod} onValueChange={setContractRenewalPeriod}>
                  <SelectTrigger id="contract-renewal">
                    <SelectValue placeholder="Select renewal period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Quarterly">Quarterly</SelectItem>
                    <SelectItem value="Annual">Annual</SelectItem>
                    <SelectItem value="Biennial">Biennial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contract-price">Monthly Price ($)</Label>
                <Input
                  id="contract-price"
                  type="number"
                  placeholder="8000"
                  value={contractPrice}
                  onChange={(e) => setContractPrice(e.target.value)}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsContractModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleContractUpload}
              disabled={!contractFileName || !contractVendor || !contractRenewalPeriod || !contractPrice}
            >
              Confirm Upload
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
