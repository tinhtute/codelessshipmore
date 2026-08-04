import Link from "next/link"
import { IconMapPinOff } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
      <IconMapPinOff className="size-10 text-muted-foreground" />
      <h1 className="text-display-section">Page not found</h1>
      <p className="text-body text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Button asChild>
        <Link href="/">Go home</Link>
      </Button>
    </div>
  )
}
