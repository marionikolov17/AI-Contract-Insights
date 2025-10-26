"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Send, Loader2, FileText, FileCheck, ChevronUp, ChevronDown } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  sources?: ReferencedDocument[]
}

interface ReferencedDocument {
  id: string
  name: string
  type: "invoice" | "contract"
  status: string
  lastScanned: string
}

const starterMessages = [
  "Ask me about any uploaded invoice or contract.",
  "I can help identify billing inconsistencies.",
]

const mockRAGResponses = [
  {
    content:
      "Based on the CloudTech Solutions contract, the monthly cost is set at $12,000. The recent invoice INV-001 for $12,500 includes standard services plus network egress charges, which are within the contracted terms for overage usage.",
    sources: [
      {
        id: "CON-001",
        name: "CloudTech Solutions Contract",
        type: "contract" as const,
        status: "Active",
        lastScanned: "2024-10-26",
      },
      {
        id: "INV-001",
        name: "CloudTech Solutions Invoice",
        type: "invoice" as const,
        status: "OK",
        lastScanned: "2024-10-26",
      },
    ],
  },
  {
    content:
      "The DataCore Analytics invoice shows 15 additional users, but the contract CON-002 specifies a maximum of 10 additional users beyond the base 50. This represents a contract violation that needs review.",
    sources: [
      {
        id: "CON-002",
        name: "DataCore Analytics Contract",
        type: "contract" as const,
        status: "Expiring Soon",
        lastScanned: "2024-10-26",
      },
      {
        id: "INV-002",
        name: "DataCore Analytics Invoice",
        type: "invoice" as const,
        status: "Needs Review",
        lastScanned: "2024-10-26",
      },
    ],
  },
  {
    content:
      "SecureNet Services has charged for 3 incident response events in invoice INV-003, but the contract only includes 2 events per year. The additional event at $1,500 is correctly charged per the contract terms, though it contributes to the invoice exceeding the monthly budget.",
    sources: [
      {
        id: "CON-003",
        name: "SecureNet Services Contract",
        type: "contract" as const,
        status: "Active",
        lastScanned: "2024-10-26",
      },
      {
        id: "INV-003",
        name: "SecureNet Services Invoice",
        type: "invoice" as const,
        status: "Over Budget",
        lastScanned: "2024-10-26",
      },
    ],
  },
  {
    content:
      "All invoices for October 2024 have been processed. I found 2 invoices requiring review and 1 invoice over budget. The total spend for the month is $74,750 across 6 vendors.",
    sources: [
      {
        id: "INV-001",
        name: "CloudTech Solutions Invoice",
        type: "invoice" as const,
        status: "OK",
        lastScanned: "2024-10-26",
      },
      {
        id: "INV-002",
        name: "DataCore Analytics Invoice",
        type: "invoice" as const,
        status: "Needs Review",
        lastScanned: "2024-10-26",
      },
      {
        id: "INV-003",
        name: "SecureNet Services Invoice",
        type: "invoice" as const,
        status: "Over Budget",
        lastScanned: "2024-10-26",
      },
    ],
  },
]

function getRAGResponse(): { content: string; sources: ReferencedDocument[] } {
  const response = mockRAGResponses[Math.floor(Math.random() * mockRAGResponses.length)]
  return response
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "starter-1",
      role: "assistant",
      content: starterMessages[0],
    },
    {
      id: "starter-2",
      role: "assistant",
      content: starterMessages[1],
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [referencedDocs, setReferencedDocs] = useState<ReferencedDocument[]>([])
  const [showDocs, setShowDocs] = useState(false)

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate loading delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const { content, sources } = getRAGResponse()

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content,
      sources,
    }

    setMessages((prev) => [...prev, assistantMessage])
    setReferencedDocs(sources)
    setIsLoading(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)] gap-4 lg:gap-6">
      {/* Left column - Chat interface (70% on desktop, full width on mobile) */}
      <div className="flex-1 lg:flex-[7] flex flex-col min-h-0">
        <Card className="flex-1 flex flex-col">
          <CardHeader className="border-b px-4 py-3 lg:px-6 lg:py-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg lg:text-xl">Contract & Invoice Assistant</CardTitle>
                <p className="text-xs lg:text-sm text-muted-foreground">
                  Ask questions about your contracts and invoices
                </p>
              </div>
              {referencedDocs.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden bg-transparent"
                  onClick={() => setShowDocs(!showDocs)}
                >
                  {showDocs ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  <span className="ml-2">Sources ({referencedDocs.length})</span>
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col p-4 lg:p-6 min-h-0">
            {/* Message history */}
            <div className="flex-1 overflow-y-auto space-y-3 lg:space-y-4 mb-3 lg:mb-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`rounded-lg px-3 py-2 lg:px-4 lg:py-3 max-w-[90%] lg:max-w-[85%] ${
                      message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    {message.sources && message.sources.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-border/50">
                        <p className="text-xs font-medium mb-2 opacity-70">Sources:</p>
                        <div className="space-y-1">
                          {message.sources.map((source) => (
                            <div key={source.id} className="text-xs opacity-80 flex items-center gap-2">
                              {source.type === "invoice" ? (
                                <FileText className="h-3 w-3" />
                              ) : (
                                <FileCheck className="h-3 w-3" />
                              )}
                              <span>{source.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="rounded-lg px-3 py-2 lg:px-4 lg:py-3 bg-muted text-foreground flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm">Analyzing documents...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Chat input */}
            <div className="flex gap-2">
              <Input
                placeholder="Ask about vendors, contracts, or invoices..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                disabled={isLoading}
                className="flex-1 text-sm lg:text-base"
              />
              <Button onClick={handleSend} disabled={isLoading || !input.trim()} size="icon">
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div
        className={`${
          showDocs ? "flex" : "hidden"
        } lg:flex flex-[3] lg:min-h-0 max-h-[40vh] lg:max-h-none overflow-hidden`}
      >
        <Card className="flex-1 flex flex-col">
          <CardHeader className="border-b px-4 py-3 lg:px-6 lg:py-4 flex-shrink-0">
            <CardTitle className="text-lg lg:text-xl">Referenced Documents</CardTitle>
            <p className="text-xs lg:text-sm text-muted-foreground">Sources used in responses</p>
          </CardHeader>
          <CardContent className="p-4 lg:p-6 overflow-y-auto flex-1">
            {referencedDocs.length === 0 ? (
              <div className="text-center py-8 lg:py-12">
                <FileText className="h-10 w-10 lg:h-12 lg:w-12 mx-auto text-muted-foreground/50 mb-3" />
                <p className="text-sm text-muted-foreground">No documents referenced yet</p>
                <p className="text-xs text-muted-foreground mt-1">Ask a question to see sources</p>
              </div>
            ) : (
              <div className="space-y-3 lg:space-y-4">
                {referencedDocs.map((doc) => (
                  <Card key={doc.id} className="border-border/50 hover:border-border transition-colors">
                    <CardContent className="p-3 lg:p-4">
                      <div className="flex items-start gap-2 lg:gap-3">
                        <div className="mt-1">
                          {doc.type === "invoice" ? (
                            <FileText className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                          ) : (
                            <FileCheck className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium mb-1 truncate">{doc.name}</h4>
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <Badge
                              variant={
                                doc.status === "OK" || doc.status === "Active"
                                  ? "default"
                                  : doc.status === "Needs Review" || doc.status === "Expiring Soon"
                                    ? "secondary"
                                    : "destructive"
                              }
                              className="text-xs"
                            >
                              {doc.status}
                            </Badge>
                            <span className="text-xs text-muted-foreground capitalize">{doc.type}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Last scanned: {doc.lastScanned}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
