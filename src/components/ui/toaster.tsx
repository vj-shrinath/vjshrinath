"use client"

import { CheckCircle2, AlertCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider duration={4500}>
      {toasts.map(function ({ id, title, description, action, variant, ...props }) {
        return (
          <Toast key={id} variant={variant} {...props}>
            <div className="flex items-start gap-3">
              {variant === "success" && (
                <CheckCircle2 className="h-4 w-4 text-[#4cc38a] mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              )}
              {variant === "destructive" && (
                <AlertCircle className="h-4 w-4 text-[#e5484d] mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              )}
              <div className="grid gap-1">
                {title && <ToastTitle className="text-sm font-medium text-[#eef0f5]">{title}</ToastTitle>}
                {description && (
                  <ToastDescription className="text-xs text-[#a3a9b8] leading-relaxed">{description}</ToastDescription>
                )}
              </div>
            </div>
            {action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
