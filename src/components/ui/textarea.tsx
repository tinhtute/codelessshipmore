import { forwardRef } from "react"
import { InputArea, type InputAreaProps } from "@/components/ui/input-area"
import { cn } from "@/lib/utils"

export type TextareaProps = InputAreaProps

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, ...props }, ref) {
    return <InputArea ref={ref} className={cn("w-full", className)} {...props} />
  },
)
