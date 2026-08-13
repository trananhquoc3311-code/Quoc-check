"use client"

import { useEffect, useState } from "react"
import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { AddCustomerDialog } from "@/features/qlda/components/add-customer-dialog"
import { CustomersTable } from "@/features/qlda/components/customers-table"
import { DeleteCustomerDialog } from "@/features/qlda/components/delete-customer-dialog"
import { UpdateCustomerDialog } from "@/features/qlda/components/update-customer-dialog"
import { subscribeCustomers, type Customer } from "@/features/qlda/services/customer-service"

export default function QldaPage() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [addOpen, setAddOpen] = useState(false)
  const [editing, setEditing] = useState<Customer | null>(null)
  const [deleting, setDeleting] = useState<Customer | null>(null)

  useEffect(() => {
    return subscribeCustomers(
      (nextCustomers) => { setCustomers(nextCustomers); setError(""); setIsLoading(false) },
      (cause) => { setError(cause.message || "Không thể tải danh sách khách hàng."); setIsLoading(false) }
    )
  }, [])

  return <>
    <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" /><Separator orientation="vertical" className="mr-2 data-vertical:h-4" /><h1 className="font-semibold">Quản lý khách hàng</h1>
    </header>
    <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h2 className="text-2xl font-bold tracking-tight">Khách hàng</h2><p className="text-muted-foreground">Quản lý thông tin và trạng thái khách hàng.</p></div><Button onClick={() => setAddOpen(true)}><PlusIcon /> Thêm khách hàng</Button></div>
      {error && <div role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}
      <p className="text-sm text-muted-foreground">Tổng số: {customers.length} khách hàng</p>
      <CustomersTable customers={customers} isLoading={isLoading} onEdit={setEditing} onDelete={setDeleting} />
    </main>
    <AddCustomerDialog open={addOpen} onOpenChange={setAddOpen} />
    <UpdateCustomerDialog customer={editing} open={Boolean(editing)} onOpenChange={(open) => { if (!open) setEditing(null) }} />
    <DeleteCustomerDialog customer={deleting} open={Boolean(deleting)} onOpenChange={(open) => { if (!open) setDeleting(null) }} />
  </>
}
