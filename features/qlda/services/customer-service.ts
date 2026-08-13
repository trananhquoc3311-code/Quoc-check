import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  runTransaction,
  updateDoc,
  type DocumentData,
  type Unsubscribe,
} from "firebase/firestore"

import { db } from "@/lib/firebase"

export const CUSTOMER_GENDERS = ["male", "female"] as const
export const CUSTOMER_STATUSES = ["pending", "active", "done", "lost"] as const

export type CustomerGender = (typeof CUSTOMER_GENDERS)[number]
export type CustomerStatus = (typeof CUSTOMER_STATUSES)[number]

export type Customer = {
  id: number
  name: string
  email: string
  phone: string
  gender: CustomerGender
  status: CustomerStatus
  notes: string
}

export type CustomerInput = Omit<Customer, "id">

const customersCollection = collection(db, "customers")
const counterReference = doc(db, "counters", "customers")

function isCustomerGender(value: unknown): value is CustomerGender {
  return typeof value === "string" && CUSTOMER_GENDERS.includes(value as CustomerGender)
}

function isCustomerStatus(value: unknown): value is CustomerStatus {
  return typeof value === "string" && CUSTOMER_STATUSES.includes(value as CustomerStatus)
}

function normalizeCustomer(id: number, data: DocumentData): Customer {
  return {
    id,
    name: typeof data.name === "string" ? data.name : "",
    email: typeof data.email === "string" ? data.email : "",
    phone: typeof data.phone === "string" ? data.phone : "",
    gender: isCustomerGender(data.gender) ? data.gender : "male",
    status: isCustomerStatus(data.status) ? data.status : "pending",
    notes: typeof data.notes === "string" ? data.notes : "",
  }
}

export function validateCustomerInput(input: CustomerInput) {
  const name = input.name.trim()
  const email = input.email.trim()
  const errors: Partial<Record<keyof CustomerInput, string>> = {}

  if (!name) errors.name = "Vui lòng nhập họ tên."
  if (!email) errors.email = "Vui lòng nhập email."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Email không hợp lệ."
  }

  return { errors, isValid: Object.keys(errors).length === 0 }
}

function normalizeInput(input: CustomerInput): CustomerInput {
  return {
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    gender: isCustomerGender(input.gender) ? input.gender : "male",
    status: isCustomerStatus(input.status) ? input.status : "pending",
    notes: input.notes.trim(),
  }
}

export function subscribeCustomers(
  onChange: (customers: Customer[]) => void,
  onError: (error: Error) => void
): Unsubscribe {
  return onSnapshot(
    customersCollection,
    (snapshot) => {
      const customers = snapshot.docs
        .map((item) => {
          const data = item.data()
          const id = typeof data.id === "number" ? data.id : Number(item.id)
          return Number.isFinite(id) ? normalizeCustomer(id, data) : null
        })
        .filter((customer): customer is Customer => customer !== null)
        .sort((a, b) => a.id - b.id)

      onChange(customers)
    },
    (error) => onError(error)
  )
}

export async function createCustomer(input: CustomerInput) {
  const customer = normalizeInput(input)
  const validation = validateCustomerInput(customer)
  if (!validation.isValid) throw new Error(Object.values(validation.errors)[0])

  await runTransaction(db, async (transaction) => {
    const counterSnapshot = await transaction.get(counterReference)
    const nextId = (counterSnapshot.data()?.lastId ?? 0) + 1
    const customerReference = doc(customersCollection, String(nextId))

    transaction.set(counterReference, { lastId: nextId }, { merge: true })
    transaction.set(customerReference, { id: nextId, ...customer })
  })
}

export async function updateCustomer(id: number, input: CustomerInput) {
  const customer = normalizeInput(input)
  const validation = validateCustomerInput(customer)
  if (!validation.isValid) throw new Error(Object.values(validation.errors)[0])

  await updateDoc(doc(customersCollection, String(id)), customer)
}

export async function deleteCustomer(id: number) {
  await deleteDoc(doc(customersCollection, String(id)))
}
