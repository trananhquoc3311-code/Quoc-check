"use client"

import { useMemo } from "react"
import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table"
import { PencilIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Customer } from "@/features/qlda/services/customer-service"

const columnHelper = createColumnHelper<Customer>()

export function CustomersTable({ customers, isLoading, onEdit, onDelete }: { customers: Customer[]; isLoading: boolean; onEdit: (customer: Customer) => void; onDelete: (customer: Customer) => void }) {
  const columns = useMemo(() => [
    columnHelper.accessor("id", { header: "ID" }),
    columnHelper.accessor("name", { header: "Họ tên" }),
    columnHelper.accessor("email", { header: "Email" }),
    columnHelper.accessor("phone", { header: "Điện thoại", cell: (info) => info.getValue() || "—" }),
    columnHelper.accessor("gender", { header: "Giới tính", cell: (info) => info.getValue() === "male" ? "Nam" : "Nữ" }),
    columnHelper.accessor("status", { header: "Trạng thái" }),
    columnHelper.accessor("notes", { header: "Ghi chú", cell: (info) => <span className="line-clamp-2 max-w-48">{info.getValue() || "—"}</span> }),
    columnHelper.display({ id: "actions", header: "Thao tác", cell: (info) => <div className="flex gap-1"><Button variant="ghost" size="icon" aria-label={`Sửa ${info.row.original.name}`} onClick={() => onEdit(info.row.original)}><PencilIcon /></Button><Button variant="ghost" size="icon" aria-label={`Xoá ${info.row.original.name}`} onClick={() => onDelete(info.row.original)}><Trash2Icon /></Button></div> }),
  ], [onDelete, onEdit])
  const table = useReactTable({ data: customers, columns, getCoreRowModel: getCoreRowModel() })

  return <div className="overflow-x-auto rounded-lg border">
    <Table><TableHeader>{table.getHeaderGroups().map((group) => <TableRow key={group.id}>{group.headers.map((header) => <TableHead key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</TableHead>)}</TableRow>)}</TableHeader>
      <TableBody>{isLoading ? <TableRow><TableCell colSpan={columns.length} className="h-24 text-center">Đang tải khách hàng...</TableCell></TableRow> : table.getRowModel().rows.length === 0 ? <TableRow><TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">Chưa có khách hàng.</TableCell></TableRow> : table.getRowModel().rows.map((row) => <TableRow key={row.id}>{row.getVisibleCells().map((cell) => <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}</TableRow>)}</TableBody>
    </Table>
  </div>
}
