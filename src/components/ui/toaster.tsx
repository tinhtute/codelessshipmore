"use client"

import type { ReactNode } from "react"
import { createKumoToastManager, Toasty, type KumoToastVariant } from "@/components/ui/toasty"

const toastManager = createKumoToastManager()

type ToastOptions = {
  id?: string
  description?: ReactNode
  duration?: number
}

function notify(variant: KumoToastVariant, title: ReactNode, options: ToastOptions = {}) {
  return toastManager.add({
    id: options.id,
    title,
    description: options.description,
    variant,
    timeout: options.duration,
  })
}

export const toast = {
  success: (title: ReactNode, options?: ToastOptions) => notify("success", title, options),
  error: (title: ReactNode, options?: ToastOptions) => notify("error", title, options),
  warning: (title: ReactNode, options?: ToastOptions) => notify("warning", title, options),
  info: (title: ReactNode, options?: ToastOptions) => notify("info", title, options),
  message: (title: ReactNode, options?: ToastOptions) => notify("default", title, options),
}

export function Toaster() {
  return (
    <Toasty toastManager={toastManager}>
      <span className="hidden" />
    </Toasty>
  )
}
