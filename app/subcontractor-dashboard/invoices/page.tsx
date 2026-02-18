import { InvoicesHeader } from "@/components/subcontractor/invoices-header"
import { InvoicesTable } from "@/components/subcontractor/invoices-table"
import { InvoicesStats } from "@/components/subcontractor/invoices-stats"
import { DashboardTopNav } from "@/components/subcontractor/dashboard-topnav"

export default function SubcontractorInvoicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardTopNav />
      <div className="flex-1">
        <InvoicesHeader />
        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">Finance & Payments</h1>
            <p className="text-muted-foreground">Manage finance, track payments, and generate reports</p>
          </div>
          <InvoicesStats />
          <div className="mt-8">
            <InvoicesTable />
          </div>
        </main>
      </div>
    </div>
  )
}
