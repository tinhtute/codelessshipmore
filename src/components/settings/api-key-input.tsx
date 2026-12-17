"use client"

import { useState } from "react"
import { IconEye, IconEyeOff } from "@/components/ui/icons"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface ApiKeyInputProps {
  id?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
  compact?: boolean
}

export function ApiKeyInput({
  id,
  value,
  onChange,
  placeholder = "Enter API key...",
  disabled = false,
  compact = false
}: ApiKeyInputProps) {
  const [showKey, setShowKey] = useState(false)

  const maskedValue = value ? "•".repeat(Math.min(value.length, 40)) : ""

  return (
    <div className="relative">
      <Input
        id={id}
        type={showKey ? "text" : "password"}
        value={showKey ? value : (value ? maskedValue : "")}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        aria-label="API key"
        className={`pr-10 font-mono text-sm ${compact ? 'h-8' : ''}`}
      />
      {value && (
        <Button
          type="button"
          variant="ghost"
          size="sm" shape="square"
          onClick={() => setShowKey(!showKey)}
          className="absolute right-1 top-1/2 -translate-y-1/2"
          disabled={disabled}
          aria-label={showKey ? "Hide API key" : "Show API key"}
        >
          {showKey ? (
            <IconEyeOff className="h-4 w-4" />
          ) : (
            <IconEye className="h-4 w-4" />
          )}
        </Button>
      )}
    </div>
  )
}
