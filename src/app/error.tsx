"use client"

import { useEffect } from "react"
import Link from "next/link"
import { IconAlertTriangle } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
      <IconAlertTriangle className="size-10 text-destructive" />
      <h1 className="text-display-section">Something went wrong</h1>
      <p className="text-body text-muted-foreground">
        An unexpected error interrupted this page. You can try again, or head back home.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => reset()}>Try again</Button>
        <Button variant="outline" asChild>
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </div>
  )
}
