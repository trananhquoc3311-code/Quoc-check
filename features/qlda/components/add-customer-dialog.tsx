"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CustomerForm, emptyCustomer } from "@/features/qlda/components/customer-form"
import { createCustomer, type CustomerInput } from "@/features/qlda/services/customer-service"

export function AddCustomerDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(value: CustomerInput) {
    setError(""); setIsSubmitting(true)
    try { await createCustomer(value); onOpenChange(false) }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Không thể tạo khách hàng.") }
    finally { setIsSubmitting(false) }
  }

  return <Dialog open={open} onOpenChange={(nextOpen) => { if (!isSubmitting) onOpenChange(nextOpen) }}>
    <DialogContent>
      <DialogHeader><DialogTitle>Thêm khách hàng</DialogTitle><DialogDescription>Nhập thông tin khách hàng mới.</DialogDescription></DialogHeader>
      <CustomerForm initialValue={emptyCustomer} submitLabel="Thêm khách hàng" isSubmitting={isSubmitting} error={error} onSubmit={handleSubmit} onCancel={() => onOpenChange(false)} />
    </DialogContent>
  </Dialog>
}

export function AddCustomerButton({ onClick }: { onClick: () => void }) { return <Button onClick={onClick}>Thêm khách hàng</Button> }
