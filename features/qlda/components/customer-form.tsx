"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { DialogFooter } from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  CUSTOMER_GENDERS,
  CUSTOMER_STATUSES,
  validateCustomerInput,
  type CustomerInput,
} from "@/features/qlda/services/customer-service"

const emptyCustomer: CustomerInput = {
  name: "",
  email: "",
  phone: "",
  gender: "male",
  status: "pending",
  notes: "",
}

export function CustomerForm({
  initialValue = emptyCustomer,
  submitLabel,
  isSubmitting,
  error,
  onSubmit,
  onCancel,
}: {
  initialValue?: CustomerInput
  submitLabel: string
  isSubmitting: boolean
  error: string
  onSubmit: (value: CustomerInput) => Promise<void>
  onCancel: () => void
}) {
  const [value, setValue] = useState<CustomerInput>(() => ({ ...initialValue }))
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof CustomerInput, string>>>({})

  function updateField<Key extends keyof CustomerInput>(key: Key, fieldValue: CustomerInput[Key]) {
    setValue((current) => ({ ...current, [key]: fieldValue }))
    setFieldErrors((current) => ({ ...current, [key]: undefined }))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validation = validateCustomerInput(value)
    setFieldErrors(validation.errors)
    if (!validation.isValid) return
    await onSubmit(value)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="customer-name">Họ tên *</FieldLabel>
          <Input id="customer-name" value={value.name} onChange={(event) => updateField("name", event.target.value)} disabled={isSubmitting} />
          <FieldError>{fieldErrors.name}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="customer-email">Email *</FieldLabel>
          <Input id="customer-email" type="email" value={value.email} onChange={(event) => updateField("email", event.target.value)} disabled={isSubmitting} />
          <FieldError>{fieldErrors.email}</FieldError>
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="customer-phone">Số điện thoại</FieldLabel>
            <Input id="customer-phone" value={value.phone} onChange={(event) => updateField("phone", event.target.value)} disabled={isSubmitting} />
          </Field>
          <Field>
            <FieldLabel htmlFor="customer-gender">Giới tính</FieldLabel>
            <Select id="customer-gender" value={value.gender} onChange={(event) => updateField("gender", event.target.value as CustomerInput["gender"])} disabled={isSubmitting}>
              {CUSTOMER_GENDERS.map((gender) => <option key={gender} value={gender}>{gender === "male" ? "Nam" : "Nữ"}</option>)}
            </Select>
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor="customer-status">Trạng thái</FieldLabel>
          <Select id="customer-status" value={value.status} onChange={(event) => updateField("status", event.target.value as CustomerInput["status"])} disabled={isSubmitting}>
            {CUSTOMER_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
          </Select>
        </Field>
        <Field>
          <FieldLabel htmlFor="customer-notes">Ghi chú</FieldLabel>
          <Textarea id="customer-notes" value={value.notes} onChange={(event) => updateField("notes", event.target.value)} disabled={isSubmitting} />
        </Field>
      </FieldGroup>
      {error && <FieldError>{error}</FieldError>}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>Hủy</Button>
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Đang lưu..." : submitLabel}</Button>
      </DialogFooter>
    </form>
  )
}

export { emptyCustomer }
