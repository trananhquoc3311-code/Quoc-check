"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CustomerForm } from "@/features/qlda/components/customer-form"
import { updateCustomer, type Customer, type CustomerInput } from "@/features/qlda/services/customer-service"

export function UpdateCustomerDialog({ customer, open, onOpenChange }: { customer: Customer | null; open: boolean; onOpenChange: (open: boolean) => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  if (!customer) return null
  const selectedCustomer = customer
  const initialValue: CustomerInput = { name: selectedCustomer.name, email: selectedCustomer.email, phone: selectedCustomer.phone, gender: selectedCustomer.gender, status: selectedCustomer.status, notes: selectedCustomer.notes }

  async function handleSubmit(value: CustomerInput) {
    setError(""); setIsSubmitting(true)
    try { await updateCustomer(selectedCustomer.id, value); onOpenChange(false) }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Không thể cập nhật khách hàng.") }
    finally { setIsSubmitting(false) }
  }

  return <Dialog open={open} onOpenChange={(nextOpen) => { if (!isSubmitting) onOpenChange(nextOpen) }}>
    <DialogContent>
      <DialogHeader><DialogTitle>Cập nhật khách hàng #{selectedCustomer.id}</DialogTitle><DialogDescription>Chỉnh sửa thông tin khách hàng.</DialogDescription></DialogHeader>
      <CustomerForm key={customer.id} initialValue={initialValue} submitLabel="Lưu thay đổi" isSubmitting={isSubmitting} error={error} onSubmit={handleSubmit} onCancel={() => onOpenChange(false)} />
    </DialogContent>
  </Dialog>
}
