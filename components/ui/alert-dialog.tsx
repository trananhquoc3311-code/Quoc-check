"use client"

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"
import { cn } from "@/lib/utils"

function AlertDialog({ ...props }: AlertDialogPrimitive.Root.Props) { return <AlertDialogPrimitive.Root {...props} /> }
function AlertDialogTrigger({ ...props }: AlertDialogPrimitive.Trigger.Props) { return <AlertDialogPrimitive.Trigger {...props} /> }
function AlertDialogPortal({ ...props }: AlertDialogPrimitive.Portal.Props) { return <AlertDialogPrimitive.Portal {...props} /> }
function AlertDialogOverlay({ className, ...props }: AlertDialogPrimitive.Backdrop.Props) { return <AlertDialogPrimitive.Backdrop className={cn("fixed inset-0 z-50 bg-black/50", className)} {...props} /> }
function AlertDialogContent({ className, ...props }: AlertDialogPrimitive.Popup.Props) {
  return <AlertDialogPortal><AlertDialogOverlay /><AlertDialogPrimitive.Popup className={cn("fixed top-1/2 left-1/2 z-50 grid w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border bg-background p-6 shadow-lg", className)} {...props} /></AlertDialogPortal>
}
function AlertDialogHeader({ className, ...props }: React.ComponentProps<"div">) { return <div className={cn("flex flex-col gap-2 text-center sm:text-left", className)} {...props} /> }
function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">) { return <div className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} /> }
function AlertDialogTitle({ className, ...props }: AlertDialogPrimitive.Title.Props) { return <AlertDialogPrimitive.Title className={cn("text-lg font-semibold", className)} {...props} /> }
function AlertDialogDescription({ className, ...props }: AlertDialogPrimitive.Description.Props) { return <AlertDialogPrimitive.Description className={cn("text-sm text-muted-foreground", className)} {...props} /> }
function AlertDialogCancel({ ...props }: AlertDialogPrimitive.Close.Props) { return <AlertDialogPrimitive.Close {...props} /> }
function AlertDialogAction({ ...props }: React.ComponentProps<"button">) { return <button type="button" {...props} /> }

export { AlertDialog, AlertDialogTrigger, AlertDialogPortal, AlertDialogOverlay, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction }
