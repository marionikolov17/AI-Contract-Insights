"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Contract } from "@/lib/mock-data"

interface ContractTabsProps {
  contract: Contract
}

export function ContractTabs({ contract }: ContractTabsProps) {
  return (
    <Tabs defaultValue="summary" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="summary">Summary</TabsTrigger>
        <TabsTrigger value="clauses">Key Clauses</TabsTrigger>
        <TabsTrigger value="history">Change History</TabsTrigger>
      </TabsList>

      <TabsContent value="summary">
        <Card>
          <CardHeader>
            <CardTitle>Contract Terms</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed">{contract.terms}</p>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="clauses">
        <Card>
          <CardHeader>
            <CardTitle>Key Clauses</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {contract.keyClauses.map((clause, index) => (
                <li key={index} className="flex gap-3">
                  <span className="text-primary font-medium">•</span>
                  <span className="text-sm leading-relaxed">{clause}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="history">
        <Card>
          <CardHeader>
            <CardTitle>Change History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {contract.changeHistory.map((item) => (
                <div key={item.id} className="border-l-2 border-primary pl-4">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium">{item.change}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">By {item.author}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
