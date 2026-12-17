import Link from "next/link"
import { IconMapPinOff } from "@/components/ui/icons"
import { LinkButton } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
      <IconMapPinOff className="size-10 text-muted-foreground" />
      <h1 className="text-display-section">Page not found</h1>
      <p className="text-body text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <LinkButton href="/" variant="primary">Go home</LinkButton>
    </div>
  )
}
