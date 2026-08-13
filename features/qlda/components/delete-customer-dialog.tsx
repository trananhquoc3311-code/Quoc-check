"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { deleteCustomer, type Customer } from "@/features/qlda/services/customer-service"

export function DeleteCustomerDialog({ customer, open, onOpenChange }: { customer: Customer | null; open: boolean; onOpenChange: (open: boolean) => void }) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState("")
  if (!customer) return null
  const selectedCustomer = customer

  async function handleDelete() {
    setError(""); setIsDeleting(true)
    try { await deleteCustomer(selectedCustomer.id); onOpenChange(false) }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Không thể xoá khách hàng.") }
    finally { setIsDeleting(false) }
  }

  return <AlertDialog open={open} onOpenChange={(nextOpen) => { if (!isDeleting) onOpenChange(nextOpen) }}>
    <AlertDialogContent>
      <AlertDialogHeader><AlertDialogTitle>Xoá khách hàng?</AlertDialogTitle><AlertDialogDescription>Thao tác này sẽ xoá vĩnh viễn khách hàng <strong>{selectedCustomer.name}</strong> (#{selectedCustomer.id}).</AlertDialogDescription></AlertDialogHeader>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <AlertDialogFooter>
        <AlertDialogCancel render={<Button variant="outline" disabled={isDeleting} />}>Hủy</AlertDialogCancel>
        <AlertDialogAction className="inline-flex h-8 items-center justify-center rounded-lg bg-destructive px-2.5 text-sm font-medium text-destructive-foreground disabled:pointer-events-none disabled:opacity-50" disabled={isDeleting} onClick={handleDelete}>{isDeleting ? "Đang xoá..." : "Xoá khách hàng"}</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
}
