import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CTACard() {
  return (
    <Card className="bg-primary text-primary-foreground hover:shadow-lg transition-shadow">
      <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6">
        <div>
          <h3 className="text-xl font-semibold mb-1">Review invoices now</h3>
          <p className="text-primary-foreground/80">Check for contract compliance and potential issues</p>
        </div>
        <Button asChild variant="secondary" size="lg" className="shrink-0">
          <Link href="/invoices">
            Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
