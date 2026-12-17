"use client"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { IconCopy, IconClipboard } from "@/components/ui/icons"
import { useClipboard } from "@/hooks/use-clipboard"
import { toast } from "@/components/ui/toaster"

interface TextareaWithActionsProps {
    value: string
    onChange?: (value: string) => void
    readOnly?: boolean
    showPaste?: boolean
    placeholder?: string
    className?: string
    ariaLabel: string
}

export function TextareaWithActions({
    value,
    onChange,
    readOnly = false,
    showPaste = false,
    placeholder,
    className = "",
    ariaLabel
}: TextareaWithActionsProps) {
    const { copy } = useClipboard()

    const handleCopy = () => {
        copy(value)
    }

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText()
            if (!text) {
                toast.error("Clipboard is empty")
                return
            }
            onChange?.(text)
            toast.success("Pasted from clipboard")
        } catch (error) {
            toast.error("Clipboard access denied")
            console.error(error)
        }
    }

    return (
        <div className="relative h-full">
            <Textarea
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                readOnly={readOnly}
                placeholder={placeholder}
                className={`${readOnly ? "code-pane" : "code-pane-editable"} h-full resize-none pr-28 overflow-y-auto ${className}`}
                aria-label={ariaLabel}
            />
            <div className="absolute top-2 right-2 flex gap-2 z-10">
                {showPaste && !readOnly && (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePaste}
                        title="Paste from clipboard"
                    >
                        <IconClipboard data-icon="inline-start" className="h-4 w-4" />
                        Paste
                    </Button>
                )}
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopy}
                    title="Copy to clipboard"
                >
                    <IconCopy data-icon="inline-start" className="h-4 w-4" />
                    Copy
                </Button>
            </div>
        </div>
    )
}
