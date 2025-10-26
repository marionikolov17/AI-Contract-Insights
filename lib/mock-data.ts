export interface Invoice {
  id: string
  vendor: string
  invoiceDate: string
  amount: number
  status: "OK" | "Needs Review" | "Over Budget"
  dueDate: string
  billingPeriod: string
  currency: string
  summary: string
  lineItems: LineItem[]
  issues: Issue[]
}

export interface LineItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export interface Issue {
  id: string
  severity: "high" | "medium" | "low"
  title: string
  description: string
}

export interface Contract {
  id: string
  vendor: string
  renewalDate: string
  monthlyCost: number
  status: "Active" | "Expiring Soon"
  startDate: string
  endDate: string
  terms: string
  keyClauses: string[]
  changeHistory: ChangeHistoryItem[]
  conflicts: string[]
}

export interface ChangeHistoryItem {
  id: string
  date: string
  change: string
  author: string
}

export const mockInvoices: Invoice[] = [
  {
    id: "INV-001",
    vendor: "CloudTech Solutions",
    invoiceDate: "2024-10-15",
    amount: 12500,
    status: "OK",
    dueDate: "2024-11-15",
    billingPeriod: "October 2024",
    currency: "USD",
    summary: "Monthly cloud infrastructure services including compute, storage, and networking resources.",
    lineItems: [
      { id: "1", description: "Compute instances", quantity: 10, unitPrice: 500, total: 5000 },
      { id: "2", description: "Storage (TB)", quantity: 50, unitPrice: 100, total: 5000 },
      { id: "3", description: "Network egress", quantity: 25, unitPrice: 100, total: 2500 },
    ],
    issues: [],
  },
  {
    id: "INV-002",
    vendor: "DataCore Analytics",
    invoiceDate: "2024-10-18",
    amount: 8750,
    status: "Needs Review",
    dueDate: "2024-11-18",
    billingPeriod: "October 2024",
    currency: "USD",
    summary: "Analytics platform subscription with additional user licenses and premium support.",
    lineItems: [
      { id: "1", description: "Platform subscription", quantity: 1, unitPrice: 5000, total: 5000 },
      { id: "2", description: "Additional users", quantity: 15, unitPrice: 200, total: 3000 },
      { id: "3", description: "Premium support", quantity: 1, unitPrice: 750, total: 750 },
    ],
    issues: [
      {
        id: "1",
        severity: "medium",
        title: "User count exceeds contract",
        description: "Invoice shows 15 additional users, but contract allows only 10 additional users.",
      },
    ],
  },
  {
    id: "INV-003",
    vendor: "SecureNet Services",
    invoiceDate: "2024-10-20",
    amount: 15200,
    status: "Over Budget",
    dueDate: "2024-11-20",
    billingPeriod: "October 2024",
    currency: "USD",
    summary: "Cybersecurity services including threat monitoring, incident response, and compliance auditing.",
    lineItems: [
      { id: "1", description: "24/7 threat monitoring", quantity: 1, unitPrice: 8000, total: 8000 },
      { id: "2", description: "Incident response", quantity: 3, unitPrice: 1500, total: 4500 },
      { id: "3", description: "Compliance audit", quantity: 1, unitPrice: 2700, total: 2700 },
    ],
    issues: [
      {
        id: "1",
        severity: "high",
        title: "Exceeds monthly budget",
        description: "Invoice amount of $15,200 exceeds contracted monthly rate of $12,000 by $3,200.",
      },
      {
        id: "2",
        severity: "medium",
        title: "Unplanned incident response charges",
        description: "3 incident response charges not covered under base contract.",
      },
    ],
  },
  {
    id: "INV-004",
    vendor: "DevTools Inc",
    invoiceDate: "2024-10-22",
    amount: 6800,
    status: "OK",
    dueDate: "2024-11-22",
    billingPeriod: "October 2024",
    currency: "USD",
    summary: "Development tools and CI/CD pipeline services for engineering team.",
    lineItems: [
      { id: "1", description: "Team licenses", quantity: 20, unitPrice: 250, total: 5000 },
      { id: "2", description: "CI/CD minutes", quantity: 1800, unitPrice: 1, total: 1800 },
    ],
    issues: [],
  },
  {
    id: "INV-005",
    vendor: "OfficeSpace Co",
    invoiceDate: "2024-10-25",
    amount: 22000,
    status: "OK",
    dueDate: "2024-11-25",
    billingPeriod: "November 2024",
    currency: "USD",
    summary: "Office space rental and utilities for headquarters location.",
    lineItems: [
      { id: "1", description: "Office rent", quantity: 1, unitPrice: 18000, total: 18000 },
      { id: "2", description: "Utilities", quantity: 1, unitPrice: 2500, total: 2500 },
      { id: "3", description: "Parking spaces", quantity: 15, unitPrice: 100, total: 1500 },
    ],
    issues: [],
  },
  {
    id: "INV-006",
    vendor: "MarketingHub Pro",
    invoiceDate: "2024-10-28",
    amount: 9500,
    status: "Needs Review",
    dueDate: "2024-11-28",
    billingPeriod: "October 2024",
    currency: "USD",
    summary: "Marketing automation platform with email campaigns and analytics.",
    lineItems: [
      { id: "1", description: "Platform subscription", quantity: 1, unitPrice: 7000, total: 7000 },
      { id: "2", description: "Email credits", quantity: 50000, unitPrice: 0.05, total: 2500 },
    ],
    issues: [
      {
        id: "1",
        severity: "low",
        title: "Email usage above estimate",
        description: "Email credits used exceed typical monthly average by 15%.",
      },
    ],
  },
]

export const mockContracts: Contract[] = [
  {
    id: "CON-001",
    vendor: "CloudTech Solutions",
    renewalDate: "2025-03-15",
    monthlyCost: 12000,
    status: "Active",
    startDate: "2024-03-15",
    endDate: "2025-03-15",
    terms:
      "Annual contract for cloud infrastructure services. Includes 10 compute instances, 50TB storage, and standard network egress. Overage charges apply for usage beyond contracted amounts. 30-day notice required for cancellation.",
    keyClauses: [
      "Service Level Agreement: 99.9% uptime guarantee",
      "Data retention: 90 days after contract termination",
      "Price lock: No price increases during contract term",
      "Auto-renewal: Contract auto-renews unless 30-day notice provided",
    ],
    changeHistory: [
      { id: "1", date: "2024-03-15", change: "Contract initiated", author: "John Smith" },
      { id: "2", date: "2024-06-20", change: "Added 2 compute instances", author: "Sarah Johnson" },
    ],
    conflicts: [],
  },
  {
    id: "CON-002",
    vendor: "DataCore Analytics",
    renewalDate: "2025-01-10",
    monthlyCost: 8000,
    status: "Expiring Soon",
    startDate: "2024-01-10",
    endDate: "2025-01-10",
    terms:
      "Annual subscription for analytics platform. Includes base platform for up to 50 users, with additional users charged at $200/month each. Maximum 10 additional users allowed. Premium support included.",
    keyClauses: [
      "User limit: Base 50 users, maximum 10 additional",
      "Support: 24/7 premium support with 2-hour response time",
      "Data export: Full data export available upon request",
      "Termination: 60-day notice required",
    ],
    changeHistory: [
      { id: "1", date: "2024-01-10", change: "Contract initiated", author: "Emily Davis" },
      { id: "2", date: "2024-07-15", change: "Upgraded to premium support", author: "Michael Brown" },
    ],
    conflicts: ["Recent invoice INV-002 shows 15 additional users, exceeding contract maximum of 10"],
  },
  {
    id: "CON-003",
    vendor: "SecureNet Services",
    renewalDate: "2025-06-01",
    monthlyCost: 12000,
    status: "Active",
    startDate: "2024-06-01",
    endDate: "2025-06-01",
    terms:
      "Annual cybersecurity services contract. Includes 24/7 threat monitoring, quarterly compliance audits, and up to 2 incident response events per year. Additional incident response charged at $1,500 per event.",
    keyClauses: [
      "Monitoring: 24/7 threat detection and alerting",
      "Incident response: 2 included events per year, $1,500 per additional event",
      "Compliance: Quarterly SOC 2 compliance audits",
      "Confidentiality: All security findings under NDA",
    ],
    changeHistory: [{ id: "1", date: "2024-06-01", change: "Contract initiated", author: "David Wilson" }],
    conflicts: [
      "Invoice INV-003 shows 3 incident response charges, exceeding 2 included events",
      "Total invoice amount exceeds contracted monthly rate",
    ],
  },
  {
    id: "CON-004",
    vendor: "DevTools Inc",
    renewalDate: "2025-04-20",
    monthlyCost: 6500,
    status: "Active",
    startDate: "2024-04-20",
    endDate: "2025-04-20",
    terms:
      "Annual development tools subscription. Includes licenses for up to 25 developers and 2,000 CI/CD minutes per month. Additional minutes charged at $1 per minute.",
    keyClauses: [
      "License count: Up to 25 developer seats",
      "CI/CD: 2,000 minutes included monthly",
      "Overage: $1 per additional CI/CD minute",
      "Updates: All product updates included",
    ],
    changeHistory: [{ id: "1", date: "2024-04-20", change: "Contract initiated", author: "Lisa Anderson" }],
    conflicts: [],
  },
  {
    id: "CON-005",
    vendor: "OfficeSpace Co",
    renewalDate: "2025-12-31",
    monthlyCost: 22000,
    status: "Active",
    startDate: "2023-01-01",
    endDate: "2025-12-31",
    terms:
      "Two-year office lease agreement. Includes 5,000 sq ft office space, utilities, and 15 parking spaces. Annual rent increase of 3% in year two. 90-day notice required for non-renewal.",
    keyClauses: [
      "Space: 5,000 sq ft at headquarters location",
      "Parking: 15 dedicated spaces included",
      "Utilities: Water, electricity, and HVAC included",
      "Rent increase: 3% annual increase",
    ],
    changeHistory: [
      { id: "1", date: "2023-01-01", change: "Contract initiated", author: "Robert Taylor" },
      { id: "2", date: "2024-01-01", change: "Year 2 rent increase applied", author: "Robert Taylor" },
    ],
    conflicts: [],
  },
  {
    id: "CON-006",
    vendor: "MarketingHub Pro",
    renewalDate: "2025-02-28",
    monthlyCost: 9000,
    status: "Active",
    startDate: "2024-02-28",
    endDate: "2025-02-28",
    terms:
      "Annual marketing automation platform subscription. Includes platform access, 40,000 email credits per month, and standard analytics. Additional email credits charged at $0.05 per email.",
    keyClauses: [
      "Email credits: 40,000 included monthly",
      "Overage: $0.05 per additional email",
      "Analytics: Standard reporting and dashboards",
      "Support: Business hours email support",
    ],
    changeHistory: [{ id: "1", date: "2024-02-28", change: "Contract initiated", author: "Jennifer Martinez" }],
    conflicts: [],
  },
]

export const mockChatResponses = [
  "Based on the invoice details, this charge appears to be within the contracted terms.",
  "The line item pricing matches the rates specified in the contract dated March 2024.",
  "This invoice includes overage charges that exceed the base contract amount.",
  "The vendor has applied the correct discount as per the negotiated terms.",
  "I notice this charge wasn't included in the original contract scope.",
  "The billing period aligns with the contract's monthly billing cycle.",
  "This amount represents a 15% increase compared to the previous invoice.",
  "The contract allows for up to 10 additional users, but this invoice shows 15.",
]

export function getRandomChatResponse(): string {
  return mockChatResponses[Math.floor(Math.random() * mockChatResponses.length)]
}
