import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle } from "lucide-react"

interface ContractConflictsProps {
  conflicts: string[]
}

export function ContractConflicts({ conflicts }: ContractConflictsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Potential Conflicts with Invoices</CardTitle>
      </CardHeader>
      <CardContent>
        {conflicts.length === 0 ? (
          <p className="text-sm text-muted-foreground">No conflicts detected</p>
        ) : (
          <div className="space-y-4">
            {conflicts.map((conflict, index) => (
              <div key={index} className="flex gap-3">
                <AlertTriangle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed">{conflict}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
